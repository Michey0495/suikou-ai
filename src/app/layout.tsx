import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "推敲AI - AI日本語文章改善ツール",
    template: "%s | 推敲AI",
  },
  description:
    "テキストを貼り付けるだけで、敬語修正・読みやすさ向上・冗長表現削除・トーン変換など6カテゴリでAIが文章を改善。品質スコアで可視化。無料で使える日本語Grammarly。",
  keywords: [
    "文章校正",
    "AI文章改善",
    "日本語校正",
    "敬語チェック",
    "文章リライト",
    "推敲ツール",
    "文章チェック",
    "無料校正ツール",
  ],
  metadataBase: new URL("https://suikou.ezoai.jp"),
  openGraph: {
    title: "推敲AI - AI日本語文章改善ツール",
    description:
      "貼るだけで、プロの文章に。6カテゴリのAI分析で文章品質を可視化・改善。",
    url: "https://suikou.ezoai.jp",
    siteName: "推敲AI",
    locale: "ja_JP",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "推敲AI - AI日本語文章改善ツール",
    description:
      "貼るだけで、プロの文章に。6カテゴリのAI分析で文章品質を可視化・改善。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
