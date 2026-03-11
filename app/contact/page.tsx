export default function ContactPage() {
  return (
    <div className="space-y-8">
      <section className="card">
        <h1 className="section-title">문의하기</h1>
        <p className="section-subtitle">
          동의서 작성이 어려우시면 아래 연락처로 문의해 주세요.
        </p>
        <div className="space-y-2 text-body-xl text-slate-800">
          <p>
            <span className="font-bold">문의 전화</span> : 010-4920-5555
          </p>
          <p>
            <span className="font-bold">운영 시간</span> : 평일 09:00 ~ 18:00
          </p>
        </div>
      </section>
    </div>
  );
}

