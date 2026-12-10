import type { Metadata } from "next";
import "tdesign-react/dist/tdesign.min.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "招商工作台 · 会员空间平台",
  description: "招商顾问登录后的默认工作台：待办卡片、本月指标、线索漏斗与今日参观。",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body className="t-body">{children}</body>
    </html>
  );
}
