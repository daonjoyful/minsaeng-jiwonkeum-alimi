import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "2026 민생지원금 4차 알리미",
  description: "지역별 민생지원금 지급액과 신청 기간을 확인하세요.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko-KR">
      <body>{children}</body>
    </html>
  );
}

