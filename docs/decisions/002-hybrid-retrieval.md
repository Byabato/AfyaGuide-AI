# ADR 002: Use hybrid retrieval

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

WHO guidance contains exact terms, acronyms, titles, and publication language that benefit from lexical search, as well as conceptually related passages that benefit from semantic search. Either method alone can miss useful evidence.

## Decision

Retrieve passages using both lexical and semantic signals, then combine and rank the candidates before generation. Preserve publication and passage metadata through the pipeline so every generated citation can resolve to the supporting text.

Retrieval must be limited to the curated, versioned corpus. It must not call live web search. Low-confidence or empty retrieval must trigger abstention rather than generation from model knowledge.

## Consequences

- Exact terminology and semantic similarity both influence recall.
- Ranking and evidence thresholds require explicit evaluation.
- The index must support stable passage identifiers and source metadata.
- Additional infrastructure must remain compatible with the zero-cost hosting constraint.

