import Link from "next/link";
import { CATEGORIES, SITE_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <header className="flex flex-col items-center justify-center px-4 pt-24 pb-16 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          貼るだけで、
          <span className="text-[#a78bfa]">プロの文章</span>に。
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-white/70">
          {SITE_NAME}は、AIが6カテゴリで日本語文章を分析・改善するツールです。
          品質スコアで可視化し、改善前後のdiff表示で変更点を明確にします。
        </p>
        <div className="mt-10 flex gap-4">
          <Link
            href="/editor"
            className="cursor-pointer rounded-lg bg-[#a78bfa] px-8 py-3 text-lg font-semibold text-black transition-all duration-200 hover:bg-[#c4b5fd]"
          >
            無料で試す
          </Link>
        </div>
        <p className="mt-4 text-sm text-white/50">
          登録不要 / 1日3回まで無料 / 1,000文字まで
        </p>
      </header>

      {/* Categories */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <h2 className="mb-12 text-center text-2xl font-bold sm:text-3xl">
          6カテゴリの<span className="text-[#a78bfa]">包括的</span>な文章改善
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/check/${cat.slug}`}
              className="cursor-pointer rounded-xl border border-white/10 bg-white/5 p-6 transition-all duration-200 hover:border-[#a78bfa]/30 hover:bg-white/10"
            >
              <h3 className="text-lg font-semibold">{cat.name}</h3>
              <p className="mt-2 text-sm text-white/70">{cat.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="mb-12 text-center text-2xl font-bold sm:text-3xl">
          使い方
        </h2>
        <div className="space-y-8">
          {[
            {
              step: "1",
              title: "テキストを貼り付ける",
              desc: "改善したい文章をエディタに貼り付けるか直接入力します。",
            },
            {
              step: "2",
              title: "AIが6カテゴリで分析",
              desc: "敬語・読みやすさ・冗長表現・トーン・表現力・論理構成を同時チェック。",
            },
            {
              step: "3",
              title: "スコアと改善案を確認",
              desc: "品質スコア（0-100）と改善前後のdiff表示で変更点を一目で把握。",
            },
          ].map((item) => (
            <div key={item.step} className="flex gap-6">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#a78bfa]/30 text-lg font-bold text-[#a78bfa]">
                {item.step}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-white/70">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 text-center">
        <Link
          href="/editor"
          className="cursor-pointer rounded-lg bg-[#a78bfa] px-8 py-3 text-lg font-semibold text-black transition-all duration-200 hover:bg-[#c4b5fd]"
        >
          今すぐ文章を改善する
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-4 py-8 text-center text-sm text-white/50">
        <p>&copy; 2026 {SITE_NAME}. All rights reserved.</p>
      </footer>
    </div>
  );
}
