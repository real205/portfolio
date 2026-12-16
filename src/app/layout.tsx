import type { Metadata } from "next";
import "./globals.css";
import { Barlow_Condensed } from "next/font/google";
import Header from "@/components/Header";

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio website",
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
      </body>
    </html>
  );
}
