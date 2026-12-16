import type { Metadata } from "next";
import "./globals.css";
import { Barlow_Condensed } from "next/font/google";
import Header from "@/components/Header";
import ScrollToTop from "@/components/ScrollToTop";
import { Analytics } from "@vercel/analytics/next";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://vercel.app"),
  title: "한상헌 | 프론트엔드 개발자 포트폴리오",
  description:
    "React, Next.js, TypeScript 기반의 웹 서비스를 구축하는 10년 차 프론트엔드 개발자 한상헌의 포트폴리오입니다.",
  keywords: [
    "프론트엔드 개발자",
    "한상헌",
    "React",
    "Next.js",
    "TypeScript",
    "웹 퍼블리셔",
    "포트폴리오",
  ],
  openGraph: {
    title: "한상헌 | Frontend Developer Portfolio",
    description:
      "사용자 중심의 UI/UX와 퍼포먼스를 설계하는 프론트엔드 개발자 포트폴리오",
    url: "https://vercel.app",
    siteName: "HAHN.DEV",
    locale: "ko_KR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={barlowCondensed.variable}>
      <body className="antialiased overflow-x-hidden">
        <Header />
        <div className="pt-16">{children}</div>
        <ScrollToTop />
        <Analytics />
      </body>
    </html>
  );
}
