import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "易名堂 · 周易智慧起名",
    template: "%s | 易名堂",
  },
  description: "易名堂 — 融合周易智慧与现代文化的专业起名平台。宝宝起名、公司命名、店铺取名、网站命名，基于易经八卦、五行理论，为您甄选吉祥好名。",
  keywords: ["起名", "周易", "易经", "宝宝起名", "公司起名", "八字", "五行", "姓名测试"],
  authors: [{ name: "易名堂" }],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "易名堂",
  },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    title: "易名堂 · 周易智慧起名",
    description: "融合周易智慧与现代文化的专业起名平台",
    siteName: "易名堂",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#c8102e",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@300;400;500;600;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-rice-100 antialiased">
        {children}
      </body>
    </html>
  );
}
