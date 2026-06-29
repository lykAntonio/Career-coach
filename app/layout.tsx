import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { AppBackground } from "@/components/ui/AppBackground";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AI PM Career Agent",
  description: "面向转行 AI 产品经理求职者的智能求职决策工具",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${inter.variable} font-sans antialiased`}>
        <AppBackground />
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
