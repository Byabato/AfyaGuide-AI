import { passages, sourceById } from "./corpus";
import type { RankedPassage } from "./types";

const stopWords = new Set([
  "a",
  "an",
  "and",
  "are",
  "for",
  "from",
  "how",
  "in",
  "is",
  "of",
  "on",
  "the",
  "to",
  "what",
  "with",
]);
const conceptGroups = [
  ["accountability", "responsibility", "redress", "oversight"],
  ["privacy", "data", "confidentiality", "governance"],
  ["fairness", "equity", "inclusive", "inclusiveness", "bias"],
  ["explainability", "transparency", "intelligibility"],
  ["evaluation", "audit", "assessment", "testing"],
  ["staff", "workforce", "people", "stakeholder", "users"],
];

function tokens(value: string): Set<string> {
  return new Set(
    value
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, " ")
      .split(/\s+/)
      .filter((token) => token.length > 2 && !stopWords.has(token)),
  );
}

function expand(input: Set<string>): Set<string> {
  const output = new Set(input);
  for (const group of conceptGroups) {
    if (group.some((word) => input.has(word)))
      group.forEach((word) => output.add(word));
  }
  return output;
}

export function searchKnowledge(query: string, topK = 6): RankedPassage[] {
  const queryTokens = expand(tokens(query));
  return passages
    .map((passage) => {
      const source = sourceById(passage.sourceId);
      const candidate = tokens(
        `${source.title} ${source.topics.join(" ")} ${passage.section} ${passage.text}`,
      );
      let overlap = 0;
      for (const token of queryTokens) if (candidate.has(token)) overlap += 1;
      const coverage = queryTokens.size ? overlap / queryTokens.size : 0;
      const phraseBonus = passage.text
        .toLowerCase()
        .includes(query.toLowerCase())
        ? 0.25
        : 0;
      return {
        ...passage,
        source,
        score: coverage + phraseBonus,
        citationId: "",
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, Math.min(topK, 8))
    .map((item, index) => ({ ...item, citationId: `S${index + 1}` }));
}
