import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { CATEGORIES, SITE_NAME } from "@/lib/constants";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) return {};

  return {
    title: `${category.name} - AIで${category.name}をチェック`,
    description: `${category.description} 推敲AIの${category.name}チェック機能で、あなたの文章を改善しましょう。無料で利用可能。`,
  };
}

export default async function CheckCategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <div className="min-h-screen px-4 py-16">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-block text-sm text-white/50 transition-all duration-200 hover:text-white/70"
        >
          ← トップへ戻る
        </Link>

        <h1 className="text-3xl font-bold sm:text-4xl">
          <span className="text-[#a78bfa]">{category.name}</span>チェック
        </h1>
        <p className="mt-4 text-lg text-white/70">{category.description}</p>

        <div className="mt-12 rounded-xl border border-white/10 bg-white/5 p-8">
          <h2 className="mb-4 text-xl font-semibold">
            {SITE_NAME}の{category.name}チェックとは？
          </h2>
          <p className="text-white/70">
            {SITE_NAME}は、AIが日本語文章を6つのカテゴリで包括的に分析・改善するツールです。
            {category.name}チェックでは、{category.description.replace(
              /。$/,
              ""
            )}
            。テキストを貼り付けるだけで、即座にAIが分析し、具体的な改善案を提示します。
          </p>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/editor"
            className="cursor-pointer rounded-lg bg-[#a78bfa] px-8 py-3 text-lg font-semibold text-black transition-all duration-200 hover:bg-[#c4b5fd]"
          >
            今すぐ{category.name}をチェックする
          </Link>
          <p className="mt-4 text-sm text-white/50">
            登録不要 / 無料で利用可能
          </p>
        </div>
      </div>
    </div>
  );
}
