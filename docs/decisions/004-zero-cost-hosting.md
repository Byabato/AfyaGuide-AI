# ADR 004: Design v1 for zero-cost hosting

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

The initial product must be demonstrable without a paid hosting commitment. This constrains runtime, storage, background processing, traffic, and external services.

## Decision

Design and deploy v1 within free hosting and service tiers, with no required paid infrastructure. Prefer a small prebuilt corpus index, stateless request handling, minimal dependencies, and services that can be replaced or self-hosted. Any model or API cost must be optional, user-supplied, grant-covered, or replaceable by a zero-cost path; the deployed baseline must not incur mandatory recurring charges.

## Consequences

- Resource limits and cold starts are acceptable for the initial demonstration.
- Corpus ingestion should happen offline or during controlled builds rather than as an always-on background service.
- Scale, uptime guarantees, authentication, and high-volume workloads are not v1 commitments.
- A proposal that introduces mandatory hosting cost is not supported until this ADR is superseded and funding is approved.
