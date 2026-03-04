"use client";

import { useState } from "react";
import { TONES, FREE_CHAR_LIMIT, CATEGORIES } from "@/lib/constants";
import type { ToneId } from "@/lib/constants";
import type { AnalyzeResponse } from "@/lib/types";

export function EditorClient() {
  const [text, setText] = useState("");
  const [tone, setTone] = useState<ToneId>("formal");
  const [result, setResult] = useState<AnalyzeResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const charCount = text.length;

  async function handleAnalyze() {
    if (!text.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text, tone }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "分析に失敗しました");
      }
      const data: AnalyzeResponse = await res.json();
      setResult(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Input */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <div className="flex gap-2">
            {TONES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTone(t.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-sm transition-all duration-200 ${
                  tone === t.id
                    ? "bg-[#a78bfa] text-black"
                    : "border border-white/10 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>
          <span
            className={`text-sm ${charCount > FREE_CHAR_LIMIT ? "text-red-400" : "text-white/50"}`}
          >
            {charCount} / {FREE_CHAR_LIMIT}
          </span>
        </div>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="改善したい文章をここに入力またはペーストしてください..."
          className="h-80 w-full resize-none rounded-xl border border-white/10 bg-white/5 p-4 text-white placeholder-white/30 outline-none transition-all duration-200 focus:border-[#a78bfa]/50"
        />
        <button
          onClick={handleAnalyze}
          disabled={loading || !text.trim() || charCount > FREE_CHAR_LIMIT}
          className="mt-4 w-full cursor-pointer rounded-lg bg-[#a78bfa] py-3 text-lg font-semibold text-black transition-all duration-200 hover:bg-[#c4b5fd] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {loading ? "分析中..." : "分析する"}
        </button>
        {error && (
          <p className="mt-3 text-sm text-red-400">{error}</p>
        )}
      </div>

      {/* Result */}
      <div>
        {result ? (
          <div className="space-y-6">
            {/* Overall Score */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 text-center">
              <p className="text-sm text-white/50">品質スコア</p>
              <p className="text-5xl font-bold text-[#a78bfa]">
                {result.overallScore}
              </p>
              <p className="mt-2 text-sm text-white/70">{result.summary}</p>
            </div>

            {/* Category Scores */}
            <div className="space-y-3">
              {result.categories.map((cat) => {
                const catInfo = CATEGORIES.find((c) => c.id === cat.categoryId);
                return (
                  <div
                    key={cat.categoryId}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="mb-2 flex items-center justify-between">
                      <span className="font-semibold">
                        {catInfo?.name ?? cat.categoryId}
                      </span>
                      <span className="text-[#a78bfa]">{cat.score}点</span>
                    </div>
                    <div className="h-2 rounded-full bg-white/10">
                      <div
                        className="h-2 rounded-full bg-[#a78bfa] transition-all duration-500"
                        style={{ width: `${cat.score}%` }}
                      />
                    </div>
                    {cat.issues.length > 0 && (
                      <ul className="mt-3 space-y-2">
                        {cat.issues.map((issue, i) => (
                          <li key={i} className="text-sm">
                            <span className="text-red-400 line-through">
                              {issue.original}
                            </span>
                            {" → "}
                            <span className="text-green-400">
                              {issue.suggestion}
                            </span>
                            <p className="text-white/50">{issue.reason}</p>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Improved Text */}
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="font-semibold">改善後のテキスト</h3>
                <button
                  onClick={() =>
                    navigator.clipboard.writeText(result.improvedText)
                  }
                  className="cursor-pointer rounded-lg border border-white/10 px-3 py-1 text-sm text-white/70 transition-all duration-200 hover:bg-white/10"
                >
                  コピー
                </button>
              </div>
              <p className="whitespace-pre-wrap text-white/90">
                {result.improvedText}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex h-80 items-center justify-center rounded-xl border border-dashed border-white/10 text-white/30">
            分析結果がここに表示されます
          </div>
        )}
      </div>
    </div>
  );
}
