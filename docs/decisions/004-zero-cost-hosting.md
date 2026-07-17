# ADR 004: Design v1 for zero-cost hosting

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

The initial product must be demonstrable without a paid hosting commitment. This constrains runtime, storage, background processing, traffic, and external services.

## Decision

Deploy a live public v1 using Vercel Hobby for the Next.js application, Supabase Free for Postgres, pgvector, and embedding execution, and Groq Free with `openai/gpt-oss-120b` for hosted generation and tool calling. Keep inference behind a provider interface with Ollama as the local zero-cost path.

The public application uses explicit per-visitor and global daily request limits, bounded input/output sizes, and bounded tool rounds. Reaching a free-tier limit must produce an honest availability message; it must not silently submit a request to another provider or present a recorded response as live. No credit card, custom domain, paid observability product, or recurring infrastructure charge is required.

## Consequences

- Resource limits and cold starts are acceptable for the initial demonstration.
- Corpus ingestion should happen offline or during controlled builds rather than as an always-on background service.
- Scale, uptime guarantees, authentication, and high-volume workloads are not v1 commitments.
- Provider availability and actual account quotas must be verified before implementation and recorded with a verification date.
- A provider change must preserve the agent, safety, citation, and evaluation contracts and requires an updated evaluation run.
- A proposal that introduces mandatory hosting cost is not supported until this ADR is superseded and funding is approved.
