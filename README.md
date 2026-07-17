# AfyaGuide AI

AfyaGuide AI helps public-health knowledge workers create evidence-backed briefings from a curated collection of public WHO guidance. It provides passage-level citations, visible tool traces, and explicit abstention when the indexed sources do not support an answer.

## Intended use

AfyaGuide AI is for staff preparing internal public-health briefings. It supports explaining and summarizing guidance, comparing publications, producing short briefings, identifying evidence for a claim, and describing gaps in the indexed corpus.

> **Public disclaimer:** AfyaGuide AI is an independent student portfolio project. It is not affiliated with, endorsed by, or an official product of the World Health Organization. It is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to a curated collection of public WHO guidance, may be incomplete or outdated, and must be checked against the cited source passages before use. Do not enter personal, confidential, or patient information.

## Product status

The current phase defines the product and engineering contract before implementation. The planned v1 is a live, public, zero-cost deployment using one bounded knowledge agent, hybrid retrieval, and deterministic citation validation. No application code has been implemented yet.

## V1 decision summary

| Area               | Decision                                                  |
| ------------------ | --------------------------------------------------------- |
| Intended user      | Public-health staff member preparing an internal briefing |
| Knowledge boundary | Curated, versioned public WHO publications only           |
| Agent design       | One bounded agent; no agent-to-agent delegation           |
| Retrieval          | Hybrid semantic and lexical search                        |
| Evidence           | Passage-level citations resolved from stored metadata     |
| Hosted inference   | Groq Free with `openai/gpt-oss-120b`                      |
| Local portability  | Ollama provider adapter                                   |
| Data platform      | Supabase Free Postgres, pgvector, and Edge embeddings     |
| Web hosting        | Vercel Hobby                                              |
| Public capacity    | Strict per-visitor and global daily live-request limits   |
| Required spend     | Zero; no payment method is part of the design             |

## Engineering contract

- [Product scope](docs/product-scope.md)
- [Responsible AI](docs/responsible-ai.md)
- [ADR 001: Single-agent architecture](docs/decisions/001-single-agent.md)
- [ADR 002: Hybrid retrieval](docs/decisions/002-hybrid-retrieval.md)
- [ADR 003: No user uploads](docs/decisions/003-no-user-uploads.md)
- [ADR 004: Zero-cost hosting](docs/decisions/004-zero-cost-hosting.md)

Every proposed feature must be classified as **supported**, **later**, or **excluded** before implementation. See the classification rules in the product scope. A feature is not accepted merely because a model or framework makes it easy to add.

## Repository scaffold

The repository now contains a working vertical-slice MVP: a reviewed local WHO
corpus, bounded retrieval, policy checks, request-scoped citation validation,
API routes, and an evidence-first browser interface. It runs without credentials
in a clearly labelled deterministic evidence mode. When `LLM_PROVIDER=groq` and
`GROQ_API_KEY` are configured, the same pipeline uses GPT-OSS 120B for synthesis.

The current MVP deliberately uses a versioned in-repository index so it remains
runnable without Docker or cloud credentials. Supabase ingestion, pgvector
retrieval, public quotas, and the full evaluation harness remain subsequent
implementation phases; they are not presented as completed work.

### Prerequisites

- Node.js 20 or newer
- pnpm 10.15.1 through Corepack
- Python 3.12–3.14
- [uv](https://docs.astral.sh/uv/)
- Docker only when running the local Supabase stack

### Install and verify

```text
pnpm install --frozen-lockfile
uv sync --frozen
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

Copy `.env.example` to a local `.env` file only when running services. Environment
files are ignored by Git. The production server validates required server-side
configuration at startup, while tests use explicit mock values.

For the credential-free MVP, start the application with `pnpm dev`; it defaults
to deterministic evidence synthesis. To test hosted generation, set
`LLM_PROVIDER=groq`, `GROQ_API_KEY`, and `GROQ_MODEL=openai/gpt-oss-120b` in an
ignored local environment file.

### MVP API

| Endpoint                 | Purpose                                            |
| ------------------------ | -------------------------------------------------- |
| `GET /api/v1/health`     | Report corpus and active inference mode            |
| `GET /api/v1/sources`    | List approved source metadata                      |
| `POST /api/v1/questions` | Validate, retrieve, synthesize, and cite an answer |

### Command surface

| Command            | Purpose                                 |
| ------------------ | --------------------------------------- |
| `pnpm dev`         | Start the Next.js development server    |
| `pnpm build`       | Build the production web application    |
| `pnpm lint`        | Run ESLint and Ruff                     |
| `pnpm typecheck`   | Run strict TypeScript checks            |
| `pnpm test`        | Run Vitest and Pytest                   |
| `pnpm test:e2e`    | Run Playwright browser tests            |
| `pnpm db:start`    | Start local Supabase; requires Docker   |
| `pnpm db:migrate`  | Apply local Supabase migrations         |
| `pnpm ingest`      | Run the ingestion command surface       |
| `pnpm eval`        | Run the evaluation command surface      |
| `pnpm eval:report` | Generate the evaluation-report artifact |
