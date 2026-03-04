import { NextRequest, NextResponse } from "next/server";

// MCP Server endpoint - JSON-RPC 2.0 compatible
// This provides tool definitions for AI agents to interact with 推敲AI

const TOOLS = [
  {
    name: "analyze_text",
    description:
      "日本語テキストを6カテゴリ（敬語修正・読みやすさ・冗長表現削除・トーン変換・表現の豊かさ・論理構成）で分析し、品質スコアと改善案を返します。",
    inputSchema: {
      type: "object",
      properties: {
        text: {
          type: "string",
          description: "分析対象の日本語テキスト（最大1,000文字）",
        },
        tone: {
          type: "string",
          enum: ["formal", "semi-casual", "casual"],
          description:
            "目標トーン。formal=フォーマル, semi-casual=ややカジュアル, casual=カジュアル",
          default: "formal",
        },
      },
      required: ["text"],
    },
  },
];

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // JSON-RPC 2.0 handling
    if (body.method === "tools/list") {
      return NextResponse.json({
        jsonrpc: "2.0",
        id: body.id,
        result: { tools: TOOLS },
      });
    }

    if (body.method === "tools/call") {
      const { name, arguments: args } = body.params;

      if (name === "analyze_text") {
        // Forward to analyze endpoint
        const analyzeResponse = await fetch(
          new URL("/api/analyze", request.url),
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              text: args.text,
              tone: args.tone || "formal",
            }),
          }
        );

        const result = await analyzeResponse.json();
        return NextResponse.json({
          jsonrpc: "2.0",
          id: body.id,
          result: { content: [{ type: "text", text: JSON.stringify(result) }] },
        });
      }

      return NextResponse.json({
        jsonrpc: "2.0",
        id: body.id,
        error: { code: -32601, message: `Unknown tool: ${name}` },
      });
    }

    return NextResponse.json({
      jsonrpc: "2.0",
      id: body.id,
      error: { code: -32601, message: `Unknown method: ${body.method}` },
    });
  } catch {
    return NextResponse.json(
      {
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" },
      },
      { status: 400 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    name: "suikou-ai",
    version: "1.0.0",
    description:
      "推敲AI - AI-powered日本語文章品質改善ツール。テキストを分析し、6カテゴリで改善案を提示します。",
    tools: TOOLS,
  });
}
