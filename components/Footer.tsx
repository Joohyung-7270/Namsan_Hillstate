export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <p className="text-sm md:text-base text-slate-600">
          이 사이트는 신당 12구역 공공도심복합개발{" "}
          <span className="font-semibold">동의서 작성 안내 전용</span>입니다.
        </p>
        <div className="text-xs md:text-sm text-slate-500">
          동의서는 반드시 수기로 작성 · 지장(손도장) 필수 · 도장/인감/서명만은
          안 됩니다.
        </div>
      </div>
    </footer>
  );
}

