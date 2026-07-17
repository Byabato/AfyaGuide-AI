export type AnswerStatus =
  | "answered"
  | "partially_answered"
  | "insufficient_evidence"
  | "blocked_by_policy";

export type Source = {
  id: string;
  title: string;
  publisher: string;
  publicationDate: string;
  canonicalUrl: string;
  topics: string[];
  reasonForInclusion: string;
};

export type Passage = {
  id: string;
  sourceId: string;
  section: string;
  text: string;
};

export type RankedPassage = Passage & {
  score: number;
  citationId: string;
  source: Source;
};

export type Finding = { claim: string; citations: string[] };

export type Answer = {
  requestId: string;
  answerStatus: AnswerStatus;
  summary: string;
  findings: Finding[];
  limitations: string[];
  followUpQuestions: string[];
  citations: RankedPassage[];
  trace: Array<{ label: string; detail: string; durationMs: number }>;
  usage: {
    provider: "deterministic" | "groq";
    model: string;
    latencyMs: number;
    toolCalls: number;
  };
};
