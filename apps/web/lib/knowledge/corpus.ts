import type { Passage, Source } from "./types";

export const sources: Source[] = [
  {
    id: "who-ai-ethics-2021",
    title: "Ethics and governance of artificial intelligence for health",
    publisher: "World Health Organization",
    publicationDate: "2021-06-28",
    canonicalUrl: "https://www.who.int/publications/i/item/9789240029200",
    topics: ["responsible AI", "ethics", "governance"],
    reasonForInclusion:
      "WHO's foundational principles for ethical AI in health.",
  },
  {
    id: "who-lmm-guidance-2024",
    title:
      "Ethics and governance of artificial intelligence for health: guidance on large multi-modal models",
    publisher: "World Health Organization",
    publicationDate: "2024-01-18",
    canonicalUrl: "https://www.who.int/publications/i/item/9789240084759",
    topics: ["generative AI", "large multimodal models", "governance"],
    reasonForInclusion:
      "Applies WHO's ethical framework to generative and multimodal models.",
  },
  {
    id: "who-europe-data-governance-2025",
    title: "Health data governance in the age of artificial intelligence",
    publisher: "WHO Regional Office for Europe",
    publicationDate: "2025-03-20",
    canonicalUrl:
      "https://www.who.int/europe/publications/i/item/WHO-EURO-2025-11462-51234-78079",
    topics: ["health data", "privacy", "equity", "governance"],
    reasonForInclusion:
      "Connects trustworthy AI with data quality, privacy, equity and human rights.",
  },
  {
    id: "who-europe-readiness-2025",
    title:
      "Artificial intelligence is reshaping health systems: state of readiness across the WHO European Region",
    publisher: "WHO Regional Office for Europe",
    publicationDate: "2025-11-19",
    canonicalUrl:
      "https://www.who.int/europe/publications/i/item/WHO-EURO-2025-12707-52481-81028",
    topics: ["readiness", "health systems", "governance", "workforce"],
    reasonForInclusion:
      "Provides regional evidence about adoption, governance and readiness gaps.",
  },
];

export const passages: Passage[] = [
  {
    id: "ethics-principles-1",
    sourceId: "who-ai-ethics-2021",
    section: "Six principles for ethical AI",
    text: "WHO identifies six consensus principles: protect autonomy; promote human well-being, human safety and the public interest; ensure transparency, explainability and intelligibility; foster responsibility and accountability; ensure inclusiveness and equity; and promote AI that is responsive and sustainable.",
  },
  {
    id: "ethics-accountability-1",
    sourceId: "who-ai-ethics-2021",
    section: "Responsibility and accountability",
    text: "Humans require clear responsibility for decisions made with artificial intelligence. Appropriate mechanisms should allow questioning and redress for individuals and groups adversely affected by decisions based on algorithms.",
  },
  {
    id: "lmm-defined-tasks-1",
    sourceId: "who-lmm-guidance-2024",
    section: "Recommendations for developers",
    text: "Large multimodal models should be designed to perform well-defined tasks with the accuracy and reliability necessary to improve health-system capacity and advance patient interests. Developers should consider foreseeable secondary outcomes.",
  },
  {
    id: "lmm-stakeholders-1",
    sourceId: "who-lmm-guidance-2024",
    section: "Inclusive design",
    text: "Potential users and direct and indirect stakeholders, including health professionals, patients and researchers, should be engaged from early stages through structured, inclusive and transparent design processes.",
  },
  {
    id: "lmm-audit-1",
    sourceId: "who-lmm-guidance-2024",
    section: "Governance and oversight",
    text: "Large-scale deployments should be subject to post-release auditing and impact assessment, including data-protection and human-rights impacts, with outcomes examined for different groups of users.",
  },
  {
    id: "data-quality-1",
    sourceId: "who-europe-data-governance-2025",
    section: "Data quality and trustworthy AI",
    text: "Effective health-data governance supports interoperability, data quality and evidence-informed decisions. For AI, governance should help ensure data are ethically sourced, representative and assessed for bias.",
  },
  {
    id: "data-rights-1",
    sourceId: "who-europe-data-governance-2025",
    section: "Rights and safeguards",
    text: "Health-data governance must safeguard privacy while supporting responsible use. Gender, equity and human-rights considerations are necessary when data are used to develop and operate AI systems.",
  },
  {
    id: "readiness-scope-1",
    sourceId: "who-europe-readiness-2025",
    section: "Regional assessment",
    text: "The regional assessment examines national strategies, governance models, legal and ethical frameworks, workforce readiness, data governance, stakeholder engagement and the uptake of AI applications across health systems.",
  },
  {
    id: "readiness-people-1",
    sourceId: "who-europe-readiness-2025",
    section: "People-centred implementation",
    text: "Coherent AI adoption in health systems requires ethical and people-centred approaches alongside technical capability, governance, workforce readiness and stakeholder participation.",
  },
];

export function sourceById(id: string): Source {
  const source = sources.find((item) => item.id === id);
  if (!source) throw new Error(`Unknown source: ${id}`);
  return source;
}
