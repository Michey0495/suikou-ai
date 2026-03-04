import { NextRequest, NextResponse } from "next/server";
import { FREE_CHAR_LIMIT } from "@/lib/constants";
import type { AnalyzeRequest, AnalyzeResponse } from "@/lib/types";

export async function POST(request: NextRequest) {
  try {
    const body: AnalyzeRequest = await request.json();

    if (!body.text || body.text.trim().length === 0) {
      return NextResponse.json(
        { error: "テキストを入力してください" },
        { status: 400 }
      );
    }

    if (body.text.length > FREE_CHAR_LIMIT) {
      return NextResponse.json(
        { error: `テキストは${FREE_CHAR_LIMIT}文字以内にしてください` },
        { status: 400 }
      );
    }

    // TODO: Implement rate limiting (3/day for free tier)
    // TODO: Integrate Claude API for actual analysis

    const result = await analyzeText(body.text, body.tone);
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "サーバーエラーが発生しました" },
      { status: 500 }
    );
  }
}

async function analyzeText(
  text: string,
  tone: string
): Promise<AnalyzeResponse> {
  // Placeholder: Claude API integration will go here
  // For now, return a mock response structure
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    // Return mock data when no API key is configured
    return {
      overallScore: 72,
      categories: [
        {
          categoryId: "keigo",
          score: 80,
          issues: [
            {
              original: "見れます",
              suggestion: "ご覧いただけます",
              reason: "「見れます」は「ら抜き言葉」です。丁寧な表現に修正しました。",
              position: { start: 0, end: 3 },
            },
          ],
          improved: text,
        },
        {
          categoryId: "readability",
          score: 70,
          issues: [],
          improved: text,
        },
        {
          categoryId: "redundancy",
          score: 75,
          issues: [],
          improved: text,
        },
        {
          categoryId: "tone",
          score: 65,
          issues: [],
          improved: text,
        },
        {
          categoryId: "expression",
          score: 68,
          issues: [],
          improved: text,
        },
        {
          categoryId: "logic",
          score: 74,
          issues: [],
          improved: text,
        },
      ],
      improvedText: text,
      summary: `文章の品質は概ね良好です。トーン「${tone}」に合わせた改善案を提示しています。（デモモード）`,
    };
  }

  // Real Claude API call
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 4096,
      messages: [
        {
          role: "user",
          content: buildPrompt(text, tone),
        },
      ],
    }),
  });

  if (!response.ok) {
    throw new Error("AI分析に失敗しました");
  }

  const aiResponse = await response.json();
  const content = aiResponse.content[0]?.text;

  try {
    const parsed = JSON.parse(content);
    return parsed as AnalyzeResponse;
  } catch {
    throw new Error("AI応答の解析に失敗しました");
  }
}

function buildPrompt(text: string, tone: string): string {
  const toneMap: Record<string, string> = {
    formal: "フォーマル（ビジネス・公式文書向け）",
    "semi-casual": "ややカジュアル（社内メール・ブログ向け）",
    casual: "カジュアル（SNS・チャット向け）",
  };

  return `あなたは日本語文章の品質改善の専門家です。以下のテキストを6つのカテゴリで分析し、改善してください。

ターゲットトーン: ${toneMap[tone] || "フォーマル"}

入力テキスト:
"""
${text}
"""

以下のJSON形式で回答してください（JSON以外のテキストは含めないでください）:
{
  "overallScore": <0-100の総合スコア>,
  "categories": [
    {
      "categoryId": "keigo",
      "score": <0-100>,
      "issues": [{"original": "問題箇所", "suggestion": "改善案", "reason": "理由", "position": {"start": 0, "end": 0}}],
      "improved": "改善後テキスト"
    },
    {"categoryId": "readability", "score": <0-100>, "issues": [...], "improved": "..."},
    {"categoryId": "redundancy", "score": <0-100>, "issues": [...], "improved": "..."},
    {"categoryId": "tone", "score": <0-100>, "issues": [...], "improved": "..."},
    {"categoryId": "expression", "score": <0-100>, "issues": [...], "improved": "..."},
    {"categoryId": "logic", "score": <0-100>, "issues": [...], "improved": "..."}
  ],
  "improvedText": "全カテゴリの改善を統合した最終テキスト",
  "summary": "改善の概要（1-2文）"
}`;
}
