"use client";

import { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import type { HighlightItem } from "./PdfHighlightTypes";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

type Props = {
  file: string;
  highlights: HighlightItem[];
  initialSelectedId?: string;
  page?: number;
  sectionTitle?: string;
  /** 이 값(y, 0~1)보다 아래 영역은 가려서 보여줍니다 (옵션) */
  cropBottomFrom?: number;
  /** true 이면 툴팁을 항상 왼쪽으로만 띄웁니다 (옵션) */
  forceTooltipLeft?: boolean;
  /** PDF 뷰어 최대 높이 (예: '650px'). 기본: min(85vh, 900px) */
  maxHeight?: string;
  /** 상단 안내 문구를 강조해서 보여줄지 여부 */
  highlightInstruction?: boolean;
};

const scaleSteps = [1.0, 1.25, 1.5, 1.75, 2.0];

export function PdfGuideViewer({
  file,
  highlights,
  initialSelectedId,
  page = 1,
  sectionTitle = "동의서 PDF",
  cropBottomFrom,
  forceTooltipLeft,
  maxHeight,
  highlightInstruction
}: Props) {
  const [scaleIndex, setScaleIndex] = useState(2); // 기본 1.5배
  const [selectedId, setSelectedId] = useState<string | null>(
    initialSelectedId ?? highlights[0]?.id ?? null
  );

  const selected = highlights.find((h) => h.id === selectedId) ?? highlights[0];
  const currentIndex = selected
    ? highlights.findIndex((h) => h.id === selected.id)
    : 0;
  const isLast = highlights.length > 0 && currentIndex === highlights.length - 1;

  const goPrev = () => {
    if (!highlights.length) return;
    const nextIndex = (currentIndex - 1 + highlights.length) % highlights.length;
    setSelectedId(highlights[nextIndex].id);
  };

  const goNext = () => {
    if (!highlights.length) return;
    const nextIndex = (currentIndex + 1) % highlights.length;
    setSelectedId(highlights[nextIndex].id);
  };

  const scale = scaleSteps[scaleIndex];

  const colorForPriority = (priority: HighlightItem["priority"]) => {
    if (priority === "critical") return "bg-red-500/30 border-2 border-red-600";
    if (priority === "warning") return "bg-amber-400/25 border-2 border-amber-500";
    return "bg-blue-400/20 border-2 border-blue-500";
  };

  return (
    <div className="flex w-full flex-col gap-6">
      {/* 상단: 확대/축소 + 안내 문구 */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-body-lg font-semibold text-slate-700">
          {highlightInstruction ? (
            <span className="rounded-xl bg-yellow-100 px-3 py-1 font-extrabold text-slate-900">
              아래 PDF에서 숫자가 적힌 칸을 눌러보세요. 작성 방법이 나옵니다.
            </span>
          ) : (
            <>
              아래 PDF에서 <span className="text-slate-900">숫자가 적힌 칸</span>을
              눌러보세요. 작성 방법이 나옵니다.
            </>
          )}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setScaleIndex((i) => Math.max(0, i - 1))}
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-xl font-bold text-slate-700 shadow-sm hover:bg-slate-50 active:bg-slate-100"
            aria-label="축소"
          >
            −
          </button>
          <span className="min-w-[4.5rem] text-center text-body-lg font-semibold text-slate-800">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={() =>
              setScaleIndex((i) => Math.min(scaleSteps.length - 1, i + 1))
            }
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-300 bg-white text-xl font-bold text-slate-700 shadow-sm hover:bg-slate-50 active:bg-slate-100"
            aria-label="확대"
          >
            +
          </button>
        </div>
      </div>

      {/* PDF 영역: 전체 너비, 크게 표시 (내부 스크롤 가능) */}
      <div className="w-full overflow-hidden rounded-2xl border-2 border-slate-200 bg-slate-100 shadow-inner">
        <div
          className="overflow-auto"
          style={
            cropBottomFrom != null
              ? { maxHeight: maxHeight ?? "960px" }
              : { maxHeight: maxHeight ?? "min(85vh, 900px)" }
          }
        >
          <div className="flex min-h-[400px] justify-center p-4 sm:p-6">
            <Document
              file={file}
              loading={
                <div className="flex min-h-[400px] items-center justify-center text-body-xl text-slate-600">
                  PDF를 불러오는 중입니다...
                </div>
              }
            >
              <div
                className="relative inline-block shadow-lg"
                onClick={(e) => {
                  // 디버그: PDF 위에서 클릭한 위치를 0~1 좌표로 찍어줍니다.
                  const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
                  const x = (e.clientX - rect.left) / rect.width;
                  const y = (e.clientY - rect.top) / rect.height;
                  // 콘솔에 highlight 템플릿 형식으로 출력
                  // eslint-disable-next-line no-console
                  console.log(
                    "PDF click (normalized):",
                    {
                      x: Number(x.toFixed(3)),
                      y: Number(y.toFixed(3))
                    },
                    "// use in highlights: x, y"
                  );
                }}
              >
                <Page
                  pageNumber={page}
                  scale={scale}
                  renderTextLayer={false}
                  className="rounded-lg"
                />
                {highlights
                  .filter((h) => h.page === page)
                  .map((h) => {
                    const isActive = h.id === selected?.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => setSelectedId(h.id)}
                        className={`absolute inset-0 flex items-start justify-start rounded-sm transition-all ${
                          isActive
                            ? "ring-4 ring-slate-900 ring-offset-2"
                            : "hover:opacity-90"
                        } ${colorForPriority(h.priority)}`}
                        style={{
                          left: `${h.x * 100}%`,
                          top: `${h.y * 100}%`,
                          width: `${h.width * 100}%`,
                          height: `${h.height * 100}%`
                        }}
                      >
                        <span className="rounded-full bg-slate-900 px-2.5 py-1 text-sm font-bold text-white shadow-md">
                          {h.label}
                        </span>
                        {isActive && (
                          <div
                            className={`pointer-events-none absolute -top-2 z-20 w-64 max-w-xs border-2 border-slate-700 bg-white text-left text-sm shadow-2xl sm:w-72 ${
                              forceTooltipLeft
                                ? "right-full mr-2"
                                : h.x > 0.5
                                ? "right-full mr-2"
                                : "left-full ml-2"
                            }`}
                          >
                            <div className="mb-1 text-xs font-extrabold uppercase tracking-wide text-slate-900">
                              {h.title}
                            </div>
                            {h.id === "area" ? (
                              <div className="mb-1 text-sm leading-snug text-slate-900">
                                <div>이 칸에는 반드시</div>
                                <div className="mt-1">
                                  <span className="rounded-md bg-yellow-100 px-1.5 py-0.5 font-extrabold text-slate-900">
                                    서울시 중구 신당동 432번지 일대
                                  </span>
                                </div>
                                <div className="mt-1">
                                  라고 자필로 정확히 적어 주세요.
                                </div>
                              </div>
                            ) : (
                              <p className="mb-1 text-sm leading-snug text-slate-900">
                                {h.description}
                              </p>
                            )}
                            {h.extraTips && h.extraTips.length > 0 && (
                              <ul className="mb-1 list-disc space-y-0.5 pl-4 text-xs text-slate-700">
                                {h.extraTips.map((tip) => (
                                  <li key={tip}>{tip}</li>
                                ))}
                              </ul>
                            )}
                            <div className="mt-2 flex justify-end gap-1">
                              {!isLast && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    goPrev();
                                  }}
                                  className="pointer-events-auto rounded-full bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-800"
                                >
                                  이전
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  if (isLast) {
                                    setSelectedId(null);
                                  } else {
                                    goNext();
                                  }
                                }}
                                className="pointer-events-auto rounded-full bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white"
                              >
                                {isLast ? "완료" : "다음"}
                              </button>
                            </div>
                          </div>
                        )}
                      </button>
                    );
                  })}
                {typeof cropBottomFrom === "number" && (
                  <div
                    className="pointer-events-none absolute left-0 right-0 bg-slate-100"
                    style={{
                      top: `${cropBottomFrom * 100}%`,
                      bottom: 0
                    }}
                  />
                )}
              </div>
            </Document>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-slate-500">
        휴대폰에서는 두 손가락으로 화면을 벌리면 더 크게 볼 수 있습니다.
      </p>
    </div>
  );
}
