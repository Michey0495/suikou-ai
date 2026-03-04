# 推敲AI (suikou-ai)

AI-powered日本語文章品質改善ツール。テキストを貼り付けるだけで、6カテゴリでAIが包括的に文章を改善。

## 概要

「Grammarlyが英語を変えたように、推敲AIが日本語を変える。」

- 品質スコア（0-100）で文章品質を可視化
- 6カテゴリ同時チェック: 敬語修正 / 読みやすさ / 冗長表現削除 / トーン変換 / 表現の豊かさ / 論理構成
- 改善前後のdiff表示
- 登録不要で無料利用可能

## 技術スタック

- Next.js 15 (App Router)
- TypeScript (strict)
- Tailwind CSS
- Claude API (Haiku for free / Sonnet for premium)
- Vercel (hosting)

## セットアップ

```bash
npm install
npm run dev
```

環境変数（`.env.local`）:
```
ANTHROPIC_API_KEY=sk-ant-...
```

API keyが未設定の場合、デモモードで動作します。

## ディレクトリ構成

```
src/
├── app/
│   ├── page.tsx              # トップページ
│   ├── editor/page.tsx       # エディタページ
│   ├── check/[slug]/page.tsx # SEOランディングページ
│   ├── api/
│   │   ├── analyze/route.ts  # 文章分析API
│   │   └── mcp/route.ts      # MCP Server
│   └── layout.tsx            # ルートレイアウト
├── components/
│   └── editor-client.tsx     # エディタUIコンポーネント
└── lib/
    ├── constants.ts          # 定数定義
    └── types.ts              # 型定義
```

## AI公開チャネル

- MCP Server: `POST /api/mcp`
- Agent Card: `/.well-known/agent.json`
- LLMs.txt: `/llms.txt`
- robots.txt: `/robots.txt`

## デプロイ

```bash
vercel
```

ドメイン: suikou.ezoai.jp
