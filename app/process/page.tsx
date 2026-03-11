export default function ProcessPage() {
  return (
    <div className="space-y-8">
      <section className="card">
        <h1 className="section-title">동의 절차 안내</h1>
        <p className="section-subtitle">
          아래 순서를 보면서 천천히 따라오시면 됩니다.
        </p>
        <ol className="space-y-2 text-body-xl text-slate-800">
          <li>1. 주민 동의 확보</li>
          <li>2. 사업 후보지 신청</li>
          <li>3. 사업지 선정</li>
          <li>4. 사업 추진</li>
        </ol>
      </section>
    </div>
  );
}

