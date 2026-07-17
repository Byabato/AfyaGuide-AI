import { NextResponse } from "next/server";
import { sources } from "@/lib/knowledge/corpus";

export function GET() {
  return NextResponse.json({
    sources,
    count: sources.length,
    corpusVersion: "mvp-2026-07-17",
  });
}
