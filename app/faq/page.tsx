export default function FaqPage() {
  return (
    <div className="space-y-8">
      <section className="card">
        <h1 className="section-title">자주 묻는 질문 (FAQ)</h1>
        <div className="space-y-4 text-body-xl text-slate-800">
          <div>
            <p className="font-bold">Q. 동의서는 어디서 받나요?</p>
            <p className="mt-1">
              A. 상단 메뉴의 &quot;동의서 다운로드&quot; 페이지에서 PDF를 받을 수
              있습니다.
            </p>
          </div>
          <div>
            <p className="font-bold">Q. 동의서는 어떻게 작성하나요?</p>
            <p className="mt-1">
              A. &quot;동의서 작성 가이드&quot; 페이지를 참고하여 서면에 직접
              손으로 작성해 주세요.
            </p>
          </div>
          <div>
            <p className="font-bold">
              Q. 서명만 하고 지장을 안 찍어도 되나요?
            </p>
            <p className="mt-1">
              A. 안 됩니다. 반드시 지장(손도장)을 찍어야 합니다. 도장 / 인감 /
              서명만 하는 것은 인정되지 않습니다.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

