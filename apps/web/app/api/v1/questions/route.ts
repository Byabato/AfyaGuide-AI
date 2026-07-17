import { NextResponse } from "next/server";
import { ZodError } from "zod";
import { answerQuestion } from "@/lib/knowledge/answer";

export async function POST(request: Request) {
  try {
    const result = await answerQuestion(await request.json());
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof ZodError)
      return NextResponse.json(
        {
          error:
            "Question must contain 3–600 characters and use a supported mode.",
        },
        { status: 400 },
      );
    console.error("Question request failed", error);
    return NextResponse.json(
      { error: "The knowledge service is temporarily unavailable." },
      { status: 503 },
    );
  }
}
