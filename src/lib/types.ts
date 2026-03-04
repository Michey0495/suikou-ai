import type { CategoryId, ToneId } from "./constants";

export interface AnalyzeRequest {
  text: string;
  tone: ToneId;
}

export interface CategoryResult {
  categoryId: CategoryId;
  score: number; // 0-100
  issues: Issue[];
  improved: string;
}

export interface Issue {
  original: string;
  suggestion: string;
  reason: string;
  position: {
    start: number;
    end: number;
  };
}

export interface AnalyzeResponse {
  overallScore: number; // 0-100
  categories: CategoryResult[];
  improvedText: string;
  summary: string;
}
