import { SubmissionPlaces } from "@/components/SubmissionPlaces";

export default function SubmitPage() {
  return (
    <div className="space-y-8">
      <section className="card">
        <h1 className="section-title">제출 방법 안내</h1>
        <p className="section-subtitle">
          동의서를 모두 작성하고 지장을 찍으셨다면, 아래 안내에 따라 제출해
          주세요.
        </p>
        <ol className="mb-4 space-y-2 text-body-xl text-slate-800">
          <li>1. 동의서 모든 칸을 손으로 작성합니다.</li>
          <li>2. 찬성에 동그라미 또는 체크 표시를 합니다.</li>
          <li>3. 마지막에 지장(손도장)을 찍습니다.</li>
          <li>4. 신분증을 앞면과 뒷면 모두 복사합니다.</li>
          <li>5. 아래 부동산 접수처 중 한 곳으로 가져갑니다.</li>
        </ol>
        <p className="text-body-lg text-slate-700">
          제출 전에는{" "}
          <span className="font-bold">
            모든 칸을 손으로 적었는지, 찬성 표시를 했는지, 지장을 찍었는지
          </span>{" "}
          꼭 한 번 더 확인해 주세요.
        </p>
      </section>

      <SubmissionPlaces />
    </div>
  );
}

