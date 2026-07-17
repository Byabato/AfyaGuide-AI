# AfyaGuide AI

<<<<<<< HEAD
AfyaGuide AI helps public-health knowledge workers create evidence-backed briefings from a curated collection of public WHO guidance. It provides passage-level citations, visible tool traces, and explicit abstention when the indexed sources do not support an answer.
=======
AfyaGuide AI helps public-health knowledge workers create evidence-backed briefings from a curated collection of public WHO guidance, with passage-level citations, visible tool traces, and explicit abstention when the indexed sources do not support an answer.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Intended use

AfyaGuide AI is for staff preparing internal public-health briefings. It supports explaining and summarizing guidance, comparing publications, producing short briefings, identifying evidence for a claim, and describing gaps in the indexed corpus.

<<<<<<< HEAD
> **Public disclaimer:** AfyaGuide AI is an independent student portfolio project. It is not affiliated with, endorsed by, or an official product of the World Health Organization. It is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to a curated collection of public WHO guidance, may be incomplete or outdated, and must be checked against the cited source passages before use. Do not enter personal, confidential, or patient information.

## Product status

The current phase defines the product and engineering contract before implementation. The planned v1 is a live, public, zero-cost deployment using one bounded knowledge agent, hybrid retrieval, and deterministic citation validation. No application code has been implemented yet.

## V1 decision summary

| Area | Decision |
| --- | --- |
| Intended user | Public-health staff member preparing an internal briefing |
| Knowledge boundary | Curated, versioned public WHO publications only |
| Agent design | One bounded agent; no agent-to-agent delegation |
| Retrieval | Hybrid semantic and lexical search |
| Evidence | Passage-level citations resolved from stored metadata |
| Hosted inference | Groq Free with `openai/gpt-oss-120b` |
| Local portability | Ollama provider adapter |
| Data platform | Supabase Free Postgres, pgvector, and Edge embeddings |
| Web hosting | Vercel Hobby |
| Public capacity | Strict per-visitor and global daily live-request limits |
| Required spend | Zero; no payment method is part of the design |

## Engineering contract
=======
> **Public disclaimer:** AfyaGuide AI is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to the curated public WHO guidance in its indexed corpus, may be incomplete or outdated, and should be checked against the cited source passages before use.

## Product status

Phase 1 defines the product and engineering contract before implementation:
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

- [Product scope](docs/product-scope.md)
- [Responsible AI](docs/responsible-ai.md)
- [ADR 001: Single-agent architecture](docs/decisions/001-single-agent.md)
- [ADR 002: Hybrid retrieval](docs/decisions/002-hybrid-retrieval.md)
- [ADR 003: No user uploads](docs/decisions/003-no-user-uploads.md)
- [ADR 004: Zero-cost hosting](docs/decisions/004-zero-cost-hosting.md)

<<<<<<< HEAD
Every proposed feature must be classified as **supported**, **later**, or **excluded** before implementation. See the classification rules in the product scope. A feature is not accepted merely because a model or framework makes it easy to add.
=======
Every proposed feature must be classified as **supported**, **later**, or **excluded** before implementation. See the classification rules in the product scope.

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
