# アーキテクチャ設計書 - 推敲AI

## 設計思想

- MVP優先: 最小限の価値ある製品を素早く提供
- AI-First: AIエージェントにも公開する前提で設計
- SEO-Driven: 各改善カテゴリが独立したSEOランディングページ

## ページ構成・ルーティング

| パス | 種別 | 説明 |
|------|------|------|
| `/` | Static | トップページ（Hero, カテゴリ一覧, 使い方, CTA） |
| `/editor` | Static + Client | 文章エディタ（入力 → 分析 → 結果表示） |
| `/check/[slug]` | SSG | カテゴリ別SEOランディングページ（6ページ） |
| `/api/analyze` | API | 文章分析エンドポイント |
| `/api/mcp` | API | MCP Server（JSON-RPC 2.0） |

## コンポーネント設計

```
layout.tsx (Server Component)
├── page.tsx - トップページ (Server Component)
├── editor/page.tsx - エディタページ (Server Component)
│   └── EditorClient - エディタUI (Client Component)
│       ├── テキスト入力エリア
│       ├── トーン選択
│       ├── 分析ボタン
│       └── 結果表示
│           ├── 総合スコア
│           ├── カテゴリ別スコア + 指摘リスト
│           └── 改善後テキスト + コピーボタン
└── check/[slug]/page.tsx - SEOページ (Server Component)
```

## データフロー

```
ユーザー入力
  ↓
EditorClient (Client Component)
  ↓ POST /api/analyze
API Route
  ↓ Claude API (Haiku/Sonnet)
AnalyzeResponse
  ↓
EditorClient (結果表示)
```

## API設計

### POST /api/analyze

リクエスト:
```json
{
  "text": "分析対象テキスト",
  "tone": "formal" | "semi-casual" | "casual"
}
```

レスポンス:
```json
{
  "overallScore": 72,
  "categories": [
    {
      "categoryId": "keigo",
      "score": 80,
      "issues": [
        {
          "original": "見れます",
          "suggestion": "ご覧いただけます",
          "reason": "ら抜き言葉の修正",
          "position": { "start": 0, "end": 3 }
        }
      ],
      "improved": "改善後テキスト"
    }
  ],
  "improvedText": "全カテゴリ統合の改善テキスト",
  "summary": "改善の概要"
}
```

### MCP Server (POST /api/mcp)

JSON-RPC 2.0準拠。提供ツール:

| ツール名 | 説明 |
|----------|------|
| `analyze_text` | テキストを6カテゴリで分析し、スコアと改善案を返す |

リクエスト例:
```json
{
  "jsonrpc": "2.0",
  "id": 1,
  "method": "tools/call",
  "params": {
    "name": "analyze_text",
    "arguments": {
      "text": "分析したいテキスト",
      "tone": "formal"
    }
  }
}
```

### A2A Agent Card (/.well-known/agent.json)

推敲AIの能力を外部AIエージェントに公開するAgent-to-Agent連携カード。

## デザインシステム

- 背景: `#000000`（純黒）
- アクセント: `#a78bfa`（violet-400）
- テキスト: `text-white`, `text-white/70`
- カード: `bg-white/5 border border-white/10`
- ホバー: `cursor-pointer transition-all duration-200`
- フォント: 16px以上, line-height 1.75

## 今後の拡張（v2）

- ユーザー認証（Google/メール）
- 改善履歴保存
- PDF出力
- Stripe決済（Pro/Business）
- Chrome拡張
- カスタムルール設定
