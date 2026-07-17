# ADR 003: Do not accept user uploads

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

User uploads would expand the trust boundary to unknown formats, private or copyrighted material, personal health information, malware, and content that has not passed corpus curation. They would also make provenance and coverage claims harder to communicate.

## Decision

V1 accepts no user-uploaded files, pasted documents, or arbitrary source URLs. Corpus additions are made only through a controlled offline editorial and ingestion process for allowlisted public WHO guidance. Private WHO documents and end-user-triggered ingestion are excluded.

## Consequences

- The corpus remains curated, public, and auditable.
- Upload storage, parsing, scanning, permissions, and deletion flows are unnecessary in v1.
- Users cannot analyze their own documents in the product.
- Adding uploads later requires a product-scope revision, privacy and security review, and a new ADR.
