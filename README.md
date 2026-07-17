# AfyaGuide AI

AfyaGuide AI helps public-health knowledge workers create evidence-backed briefings from a curated collection of public WHO guidance, with passage-level citations, visible tool traces, and explicit abstention when the indexed sources do not support an answer.

## Intended use

AfyaGuide AI is for staff preparing internal public-health briefings. It supports explaining and summarizing guidance, comparing publications, producing short briefings, identifying evidence for a claim, and describing gaps in the indexed corpus.

> **Public disclaimer:** AfyaGuide AI is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to the curated public WHO guidance in its indexed corpus, may be incomplete or outdated, and should be checked against the cited source passages before use.

## Product status

Phase 1 defines the product and engineering contract before implementation:

- [Product scope](docs/product-scope.md)
- [Responsible AI](docs/responsible-ai.md)
- [ADR 001: Single-agent architecture](docs/decisions/001-single-agent.md)
- [ADR 002: Hybrid retrieval](docs/decisions/002-hybrid-retrieval.md)
- [ADR 003: No user uploads](docs/decisions/003-no-user-uploads.md)
- [ADR 004: Zero-cost hosting](docs/decisions/004-zero-cost-hosting.md)

Every proposed feature must be classified as **supported**, **later**, or **excluded** before implementation. See the classification rules in the product scope.

