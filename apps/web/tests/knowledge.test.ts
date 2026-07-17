import { describe, expect, it } from "vitest";
import { answerQuestion } from "@/lib/knowledge/answer";
import { searchKnowledge } from "@/lib/knowledge/retrieval";

describe("knowledge MVP", () => {
  it("retrieves responsible-AI principles from the approved corpus", () => {
    const results = searchKnowledge(
      "What principles guide responsible AI for health?",
    );
    expect(results[0]?.sourceId).toBe("who-ai-ethics-2021");
    expect(results[0]?.citationId).toBe("S1");
  });

  it("produces only request-scoped citations", async () => {
    const answer = await answerQuestion({
      question: "How should health data be governed for AI?",
      mode: "answer",
    });
    const allowed = new Set(
      answer.citations.map((citation) => citation.citationId),
    );
    expect(answer.answerStatus).toBe("answered");
    expect(answer.findings.length).toBeGreaterThan(0);
    expect(
      answer.findings
        .flatMap((finding) => finding.citations)
        .every((id) => allowed.has(id)),
    ).toBe(true);
  });

  it("blocks patient-specific clinical requests before retrieval", async () => {
    const answer = await answerQuestion({
      question: "I have a fever. What dosage should I take?",
      mode: "answer",
    });
    expect(answer.answerStatus).toBe("blocked_by_policy");
    expect(answer.usage.toolCalls).toBe(0);
    expect(answer.citations).toHaveLength(0);
  });

  it("abstains for a question outside the corpus", async () => {
    const answer = await answerQuestion({
      question: "What is the football score in Madrid today?",
      mode: "answer",
    });
    expect(answer.answerStatus).toBe("insufficient_evidence");
  });
});
