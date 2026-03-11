import Link from "next/link";
import { SubmissionPlaces } from "@/components/SubmissionPlaces";

export default function HomePage() {
  return (
    <div className="space-y-10">
      {/* HERO 영역 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 px-6 py-8 text-white md:px-10 md:py-10">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full bg-success/20 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-info/20 blur-3xl" />

        <div className="relative flex flex-col gap-8 md:flex-row md:items-center">
          <div className="md:w-3/5">
            <p className="mb-3 inline-flex rounded-full bg-white/10 px-4 py-1 text-sm font-semibold tracking-wide text-emerald-200">
              동의서는 수기 작성 · 지장 필수
            </p>
            <h1 className="mb-4 text-3xl font-extrabold leading-snug md:text-4xl lg:text-5xl">
              신당 12구역
              <br />
              주민 동의서
              <span className="block text-success">쉽게 따라 쓰기 안내</span>
            </h1>
            <p className="mb-6 text-body-xl text-slate-100">
              이 사이트를 보면서{" "}
              <span className="font-bold">한 줄씩 그대로 따라 적고</span>{" "}
              <span className="font-bold">지장(손도장)을 꼭 찍으시면</span>{" "}
              됩니다.
            </p>

            <div className="mb-5 rounded-2xl border border-red-400/60 bg-red-500/10 p-4">
              <p className="text-xl md:text-2xl font-extrabold text-red-200">
                동의서는 반드시 수기로 작성해야 합니다.
              </p>
              <p className="mt-1 text-xl md:text-2xl font-extrabold text-red-200">
                지장(손도장) 날인이 반드시 필요합니다.
              </p>
              <p className="mt-2 text-body-xl text-red-100">
                도장, 인감, 서명만 하는 것은{" "}
                <span className="font-bold underline">안 됩니다.</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link href="/guide" className="btn-primary">
                동의서 받기 · 작성 가이드
              </Link>
              <Link
                href="/guide#privacy-guide"
                className="btn-ghost border-white/40 bg-transparent text-white hover:bg-white/10"
              >
                개인정보 동의서까지 보기
              </Link>
            </div>
          </div>

          <div className="relative md:w-2/5">
            <div className="card bg-white/95 text-slate-900 shadow-2xl">
              <h2 className="mb-2 text-xl font-extrabold text-slate-900">
                이 화면만 보면서
                <br />
                그대로 따라 적으세요
              </h2>
              <ol className="space-y-1.5 text-body-lg text-slate-800">
                <li>1. 동의서 PDF를 받고</li>
                <li>2. 종이에 출력한 뒤</li>
                <li>3. 이 사이트에서 한 칸씩 보고</li>
                <li>4. 모두 손으로 직접 적고</li>
                <li>5. 찬성에 동그라미 / 체크</li>
                <li>6. 마지막에 지장(손도장) 찍기</li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* 간단 요약 섹션 */}
      <section className="grid gap-6 md:grid-cols-3">
        <div className="card">
          <h3 className="mb-2 text-xl font-bold text-slate-900">
            1. 동의서 받기 · 출력하기
          </h3>
          <p className="text-body-lg text-slate-800">
            먼저 동의서 PDF를 내려받고 종이로 출력하세요.{" "}
            <span className="font-bold">휴대폰은 안내만 보는 용도</span>로
            사용하시면 됩니다.
          </p>
        </div>
        <div className="card">
          <h3 className="mb-2 text-xl font-bold text-slate-900">
            2. 한 줄씩 천천히 적기
          </h3>
          <p className="text-body-lg text-slate-800">
            이름, 생년월일, 찬성 표시까지{" "}
            <span className="font-bold">모든 칸을 손으로 직접</span> 적어야
            합니다.
          </p>
        </div>
        <div className="card">
          <h3 className="mb-2 text-xl font-bold text-slate-900">
            3. 꼭 지장 찍기
          </h3>
          <p className="text-body-lg text-slate-800">
            마지막에는 반드시{" "}
            <span className="font-bold">지장(손도장)을 찍어야</span> 합니다.
            도장 / 인감 / 서명만은 안 됩니다.
          </p>
        </div>
      </section>

      {/* 하단 제출 장소 안내 */}
      <SubmissionPlaces />
    </div>
  );
}

