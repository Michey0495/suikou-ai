import type { Metadata } from "next";
import { EditorClient } from "@/components/editor-client";

export const metadata: Metadata = {
  title: "文章を改善する",
  description:
    "テキストを貼り付けて、AIが6カテゴリで文章を分析・改善。品質スコアで可視化。",
};

export default function EditorPage() {
  return (
    <div className="min-h-screen px-4 py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-2xl font-bold">文章を改善する</h1>
        <p className="mb-8 text-white/70">
          テキストを入力またはペーストして「分析する」をクリック
        </p>
        <EditorClient />
      </div>
    </div>
  );
}
