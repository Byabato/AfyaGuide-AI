# ADR 001: Use a single-agent architecture

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

V1 has a narrow workflow: interpret a supported briefing request, retrieve from a curated corpus, synthesize an answer, cite passages, and abstain when evidence is insufficient. Multiple agents would add orchestration, latency, observability, and failure modes without a demonstrated product need.

## Decision

Use one application agent with explicit retrieval and citation tools. The agent may perform multiple deterministic tool calls, but it must not delegate tasks to autonomous peer or specialist agents.

## Consequences

- Tool traces and failures are easier to understand and expose.
- Evaluation can focus on one end-to-end policy and response contract.
- Hosting and operational complexity remain low.
- Specialized multi-agent workflows are excluded from v1 and require a new ADR and product-scope revision.

