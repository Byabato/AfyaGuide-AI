import { NextResponse } from "next/server";
import { passages, sources } from "@/lib/knowledge/corpus";

export function GET() {
  return NextResponse.json({
    status: "ok",
    inferenceMode:
      process.env.LLM_PROVIDER === "groq" && process.env.GROQ_API_KEY
        ? "groq"
        : "deterministic",
    sources: sources.length,
    passages: passages.length,
  });
}
