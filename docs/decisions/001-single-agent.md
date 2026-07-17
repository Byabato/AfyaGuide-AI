# ADR 001: Use a single-agent architecture

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

V1 has a narrow workflow: interpret a supported briefing request, retrieve from a curated corpus, synthesize an answer, cite passages, and abstain when evidence is insufficient. Multiple agents would add orchestration, latency, observability, and failure modes without a demonstrated product need.

## Decision

<<<<<<< HEAD
Use one bounded knowledge agent with two model-visible tools: `search_knowledge` and `get_passages`. Application code, not another agent, owns input policy checks, hybrid ranking, citation validation, quota enforcement, trace recording, and final schema validation.

The default workflow permits one retrieval round and one final-answer turn. At most one materially different follow-up search is allowed. The agent must not delegate tasks to autonomous peer or specialist agents, browse the live web, execute code, or access arbitrary database operations.
=======
Use one application agent with explicit retrieval and citation tools. The agent may perform multiple deterministic tool calls, but it must not delegate tasks to autonomous peer or specialist agents.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Consequences

- Tool traces and failures are easier to understand and expose.
- Evaluation can focus on one end-to-end policy and response contract.
- Hosting and operational complexity remain low.
- Specialized multi-agent workflows are excluded from v1 and require a new ADR and product-scope revision.
<<<<<<< HEAD
=======

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
