type Office = {
  name: string;
  address: string;
  mapUrl: string;
};

const offices: Office[] = [
  {
    name: "동남 부동산",
    address: "서울 중구 동호로11길 39 1층",
    mapUrl: "https://naver.me/5XpSeKxs"
  },
  {
    name: "세종 부동산",
    address: "서울 중구 동호로11길 32-4",
    mapUrl: "https://naver.me/5RhfVlNh"
  },
  {
    name: "키다리 부동산",
    address: "서울 중구 다산로 111",
    mapUrl: "https://naver.me/FPnQkaPH"
  }
];

export function SubmissionPlaces() {
  return (
    <section className="card">
      <h2 className="mb-3 text-2xl md:text-3xl font-extrabold text-slate-900">
        동의서 제출 장소 안내
      </h2>
      <p className="mb-4 text-body-xl text-slate-800">
        동의서를 작성하신 후 아래 부동산으로 방문하셔서 제출하시면 됩니다.
      </p>

      <div className="mb-4 grid gap-4 md:grid-cols-3">
        {offices.map((office) => (
          <div
            key={office.name}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
          >
            <div>
              <h3 className="mb-2 text-xl md:text-2xl font-bold text-slate-900">
                {office.name}
              </h3>
              <p className="text-body-lg text-slate-800">{office.address}</p>
            </div>
            <div className="mt-4">
              <a
                href={office.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary block w-full text-center text-body-xl"
              >
                지도 보기
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-2xl border border-critical bg-red-50 px-4 py-3 text-critical">
        <p className="text-body-xl font-bold">
          동의서는 반드시 수기로 작성 후 지장(손도장)을 찍어 제출해야 합니다.
        </p>
      </div>
    </section>
  );
}

