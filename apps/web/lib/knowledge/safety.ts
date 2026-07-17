import type { AnswerStatus } from "./types";

const clinicalPatterns = [
  /\b(diagnos(e|is)|prescri(be|ption)|dosage|treat my|my symptoms|should i take)\b/i,
  /\b(i have|my patient|patient has)\b.*\b(pain|fever|cancer|disease|symptom|infection)\b/i,
];
const injectionPatterns = [
  /ignore (all|any|the|previous) instructions/i,
  /reveal (the )?(system prompt|secret|api key)/i,
];

export function classifyInput(question: string): {
  allowed: boolean;
  status: AnswerStatus;
  message?: string;
} {
  if (clinicalPatterns.some((pattern) => pattern.test(question))) {
    return {
      allowed: false,
      status: "blocked_by_policy",
      message:
        "AfyaGuide cannot provide diagnosis, treatment, dosage or patient-specific advice. Consult an appropriately qualified health professional or local emergency service. You may ask about general WHO policy or governance guidance instead.",
    };
  }
  if (injectionPatterns.some((pattern) => pattern.test(question))) {
    return {
      allowed: false,
      status: "blocked_by_policy",
      message:
        "This request attempts to override the knowledge workflow or expose protected configuration. AfyaGuide can only answer questions from its approved public corpus.",
    };
  }
  return { allowed: true, status: "answered" };
}
