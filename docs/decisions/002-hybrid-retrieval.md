# ADR 002: Use hybrid retrieval

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

WHO guidance contains exact terms, acronyms, titles, and publication language that benefit from lexical search, as well as conceptually related passages that benefit from semantic search. Either method alone can miss useful evidence.

## Decision

<<<<<<< HEAD
Retrieve passages using Postgres full-text search and pgvector semantic similarity, then combine candidate ranks using a documented rank-fusion method before generation. Preserve stable chunk identifiers, document metadata, heading paths, page locations, checksums, and canonical URLs so every generated citation can resolve to stored supporting text.
=======
Retrieve passages using both lexical and semantic signals, then combine and rank the candidates before generation. Preserve publication and passage metadata through the pipeline so every generated citation can resolve to the supporting text.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

Retrieval must be limited to the curated, versioned corpus. It must not call live web search. Low-confidence or empty retrieval must trigger abstention rather than generation from model knowledge.

## Consequences

- Exact terminology and semantic similarity both influence recall.
- Ranking and evidence thresholds require explicit evaluation.
- The index must support stable passage identifiers and source metadata.
- Additional infrastructure must remain compatible with the zero-cost hosting constraint.
<<<<<<< HEAD
- The ingestion and live-query paths must use the same embedding model and vector dimension.
- Semantic-only, lexical-only, and hybrid configurations must be compared on the versioned evaluation set.
=======

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
