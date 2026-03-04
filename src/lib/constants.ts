export const SITE_NAME = "推敲AI";
export const SITE_URL = "https://suikou.ezoai.jp";
export const SITE_DESCRIPTION =
  "テキストを貼り付けるだけで、敬語修正・読みやすさ向上・冗長表現削除・トーン変換など6カテゴリでAIが文章を改善。";

export const FREE_DAILY_LIMIT = 3;
export const FREE_CHAR_LIMIT = 1000;
export const PRO_CHAR_LIMIT = 5000;

export const CATEGORIES = [
  {
    id: "keigo",
    name: "敬語修正",
    description: "尊敬語・謙譲語・丁寧語の誤用を検出し、適切な敬語表現に修正します。",
    slug: "keigo",
  },
  {
    id: "readability",
    name: "読みやすさ",
    description:
      "一文の長さ、漢字比率、接続詞の使い方を最適化し、読みやすい文章にします。",
    slug: "readability",
  },
  {
    id: "redundancy",
    name: "冗長表現削除",
    description: "不要な繰り返し、回りくどい表現を簡潔にまとめます。",
    slug: "redundancy",
  },
  {
    id: "tone",
    name: "トーン変換",
    description:
      "フォーマル・ややカジュアル・カジュアルの3段階でトーンを変換します。",
    slug: "tone",
  },
  {
    id: "expression",
    name: "表現の豊かさ",
    description: "単調な表現をバリエーション豊かな語彙に置き換え、文章に彩りを加えます。",
    slug: "expression",
  },
  {
    id: "logic",
    name: "論理構成",
    description: "段落間の論理的なつながり、主張と根拠の整合性をチェックします。",
    slug: "logic",
  },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const TONES = [
  { id: "formal", name: "フォーマル" },
  { id: "semi-casual", name: "ややカジュアル" },
  { id: "casual", name: "カジュアル" },
] as const;

export type ToneId = (typeof TONES)[number]["id"];
