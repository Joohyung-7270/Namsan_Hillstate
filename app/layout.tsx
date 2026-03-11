import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "신당 12구역 동의서 작성 안내",
  description:
    "신당 12구역 공공도심복합개발 주민 동의서와 개인정보 동의서를 수기로 정확히 작성하고 지장을 찍을 수 있도록 돕는 안내 사이트입니다."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-slate-50 text-slate-900">
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <div className="mx-auto max-w-6xl px-4 py-6 md:py-8">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}

