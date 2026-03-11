"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { consentHighlights } from "./highlights";
import { privacyHighlights } from "../privacy-guide/highlights";
import { SubmissionPlaces } from "@/components/SubmissionPlaces";

const PdfGuideViewer = dynamic(
  () =>
    import("@/components/PdfGuideViewer").then((mod) => ({ default: mod.PdfGuideViewer })),
  { ssr: false }
);

export default function GuidePage() {
  const [highlightInstruction, setHighlightInstruction] = useState(false);

  return (
    <div className="space-y-8">
      {/* 1. 동의서 PDF 다운로드 섹션 */}
      <section id="download" className="card">
        <h1 className="mb-3 text-2xl md:text-3xl font-extrabold text-slate-900">
          동의서 PDF 다운로드
        </h1>
        <p className="mb-4 text-body-xl text-slate-800">
          먼저 동의서 PDF를 내려받고, 출력해서 종이로 준비해 주세요.
        </p>

        <div className="danger-banner mb-4">
          <div className="danger-banner-title">
            동의서는 반드시 수기로 작성해야 합니다
          </div>
          <ul className="danger-banner-list">
            <li>모든 칸은 손으로 직접 적으세요.</li>
            <li>지장(손도장)을 꼭 찍으세요.</li>
            <li>도장 / 인감 / 서명만 하는 것은 안 됩니다.</li>
          </ul>
        </div>

        <div className="mb-3 flex flex-wrap items-center gap-3">
          <a
            href="/pdf/consent-form.pdf"
            download
            className="btn-primary inline-flex"
            onClick={() => setHighlightInstruction(true)}
          >
            동의서 PDF 내려받기
          </a>
          <span className="rounded-xl bg-yellow-100 px-3 py-1 text-body-lg font-extrabold text-slate-900">
            다운로드 받고, 프린터기로 출력하면 됩니다.
          </span>
        </div>

        <p className="text-body-lg text-slate-700">
          내려받은 PDF를 출력한 뒤,{" "}
          <span className="rounded-xl bg-yellow-100 px-3 py-1 font-extrabold text-slate-900">
            아래 작성 가이드를 보면서 한 칸씩 천천히 따라 적으시면 됩니다.
          </span>
        </p>
      </section>

      {/* 2. 작성 가이드 상단 타이틀 + 경고 */}
      <section className="card border-l-4 border-critical bg-red-50/60">
        <p className="mb-1 text-sm font-semibold tracking-wide text-critical">
          동의서 작성 전 꼭 읽어주세요
        </p>
        <h2 className="mb-3 text-2xl md:text-3xl font-extrabold text-slate-900">
          동의서는 반드시 수기로 작성해야 합니다
          <br />
          지장(손도장) 날인이 반드시 필요합니다
        </h2>
        <p className="mb-4 text-body-xl text-slate-800">
          아래에서 동의서의 어느 칸에 무엇을 쓸지 차례대로 확인하시면 됩니다.
        </p>

        <div className="grid gap-4 md:grid-cols-[2fr,3fr]">
          <div className="rounded-2xl bg-white/90 p-4">
            <h3 className="mb-2 text-xl font-bold text-critical">
              매우 중요한 약속
            </h3>
            <ul className="space-y-1.5 text-body-lg text-slate-800">
              <li>1. 모든 항목은 직접 손으로 작성합니다.</li>
              <li>2. 이름과 동의자 이름은 꼭 자필로 적습니다.</li>
              <li>3. 찬성에 동그라미 또는 체크 표시를 합니다.</li>
              <li>4. 마지막에 지장(손도장)을 꼭 찍습니다.</li>
              <li>5. 도장 / 인감 / 서명만 하는 것은 안 됩니다.</li>
            </ul>
          </div>
          <div className="flex flex-col justify-between gap-3 md:items-end">
            <Link href="#checklist" className="btn-ghost">
              제출 전 체크리스트 보기
            </Link>
            <p className="text-sm text-slate-600">
              휴대폰 화면으로 이 페이지를 보면서, 출력한 종이에 그대로 따라
              적으시면 가장 편합니다.
            </p>
          </div>
        </div>
      </section>

      {/* 3. 메인 동의서 PDF 인터랙티브 가이드 */}
      <section className="card">
        <PdfGuideViewer
          file="/pdf/consent-form.pdf"
          highlights={consentHighlights}
          initialSelectedId="fingerprint"
          page={1}
          sectionTitle="동의서 PDF 보기 (1페이지)"
          cropBottomFrom={0.52}
          highlightInstruction={highlightInstruction}
        />
      </section>

      {/* 4. 개인정보 수집 및 이용 동의서 작성 가이드 */}
      <section id="privacy-guide" className="card">
        <h2 className="mb-2 text-2xl md:text-3xl font-extrabold text-slate-900">
          개인정보 수집 및 이용 동의서 작성 안내
        </h2>
        <p className="mb-3 text-body-xl text-slate-800">
          메인 동의서와 함께 작성하는{" "}
          <span className="font-bold">개인정보 동의서</span>도{" "}
          <span className="font-bold">
            예에 동그라미, 성명 기입, 지장(손도장) 찍기
          </span>
          가 꼭 필요합니다.
        </p>
        <div className="danger-banner mb-4">
          <div className="danger-banner-title">
            개인정보 동의서도 지장이 꼭 필요합니다
          </div>
          <ul className="danger-banner-list">
            <li>‘예’에 동그라미 하세요.</li>
            <li>성명 칸에 본인 이름을 적으세요.</li>
            <li>지장(손도장)을 꼭 찍으세요.</li>
            <li>도장 / 인감만 찍으면 안 됩니다.</li>
          </ul>
        </div>
        <PdfGuideViewer
          file="/pdf/consent-form.pdf"
          highlights={privacyHighlights}
          initialSelectedId="privacyFingerprint"
          page={2}
          sectionTitle="개인정보 동의서 PDF 보기 (2페이지)"
          cropBottomFrom={0.54}
          forceTooltipLeft
          maxHeight="960px"
        />
        <div className="mt-4 rounded-2xl bg-slate-100 p-4">
          <h3 className="mb-2 text-xl font-bold text-slate-900">
            개인정보 동의서 핵심 정리
          </h3>
          <ul className="space-y-1.5 text-body-lg text-slate-800">
            <li>1. 동의 여부는 반드시 ‘예’에 동그라미 하세요.</li>
            <li>2. 성명 칸에 본인 이름을 적으세요.</li>
            <li>3. 지장(손도장)을 꼭 찍으세요.</li>
            <li>4. 메인 동의서와 같은 사람 기준으로 작성하세요.</li>
          </ul>
        </div>
      </section>

      {/* 5. 자주 하는 실수 (체크리스트 내용 통합) */}
      <section id="checklist" className="card">
        <h2 className="section-title">자주 하는 실수</h2>
        <p className="section-subtitle">
          아래와 같이 쓰면 안 됩니다. 제출 전에 한 번 더 확인해 주세요.
        </p>
        <ul className="space-y-2 text-body-xl text-slate-800">
          <li>□ 도장을 찍는 경우</li>
          <li>□ 인감을 사용하는 경우</li>
          <li>□ 서명만 하고 지장을 안 찍는 경우</li>
          <li>□ 찬성 표시를 안 하는 경우</li>
          <li>□ 이름만 쓰고 생년월일(주민등록번호 / 법인등록번호)을 안 적는 경우</li>
          <li>□ 소유권 현황에 지번과 면적을 적지 않는 경우</li>
          <li>□ 공유지분이 아닌데 공유지분 표시를 하는 경우</li>
          <li>□ 개인정보 수집 및 이용 동의서에 예 표시, 성명, 지장을 안 하는 경우</li>
          <li>□ 신분증 앞뒷면을 복사하지 않은 경우</li>
        </ul>
      </section>

      {/* 6. 제출 장소 안내 */}
      <SubmissionPlaces />
    </div>
  );
}
