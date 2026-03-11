"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "홈" },
  { href: "/guide", label: "동의서 받기 · 작성 가이드" },
  { href: "/submit", label: "제출 방법" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "문의하기" }
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-2.5 md:py-3">
        <div className="flex items-center justify-between gap-4">
          <Link href="/" className="flex flex-col cursor-pointer">
            <span className="text-lg md:text-2xl font-extrabold text-slate-900">
              신당 12구역 동의서 안내
            </span>
            <span className="text-[11px] md:text-xs font-medium tracking-wide text-slate-600">
              동의서는 수기 작성 · 지장(손도장) 필수 · 도장/인감/서명만은 안 됩니다
            </span>
          </Link>
          {/* 데스크톱용 GNB */}
          <nav className="hidden items-center gap-1 rounded-full bg-slate-100 px-1 py-1 text-sm md:flex md:text-base">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap rounded-full px-3 py-1.5 font-semibold ${
                    active
                    ? "bg-slate-900 text-white"
                    : "text-slate-800 hover:bg-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        {/* 모바일용 하단 탭 형태 GNB */}
        <nav className="mt-2 flex gap-2 overflow-x-auto pb-1 md:hidden">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`min-w-[120px] flex-1 rounded-xl px-3 py-2 text-center text-sm font-semibold ${
                  active
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

