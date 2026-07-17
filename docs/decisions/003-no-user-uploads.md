# ADR 003: Do not accept user uploads

- **Status:** Accepted
- **Date:** 2026-07-17

## Context

User uploads would expand the trust boundary to unknown formats, private or copyrighted material, personal health information, malware, and content that has not passed corpus curation. They would also make provenance and coverage claims harder to communicate.

## Decision

<<<<<<< HEAD
V1 accepts no user-uploaded files, pasted documents, or arbitrary source URLs. Corpus additions are made only through a controlled offline editorial and ingestion process for allowlisted public WHO guidance. Private WHO documents and end-user-triggered ingestion are excluded.
=======
V1 accepts no user-uploaded files or documents. Corpus additions are made only through a controlled editorial/indexing process for approved public WHO guidance. Private WHO documents are excluded.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Consequences

- The corpus remains curated, public, and auditable.
- Upload storage, parsing, scanning, permissions, and deletion flows are unnecessary in v1.
- Users cannot analyze their own documents in the product.
- Adding uploads later requires a product-scope revision, privacy and security review, and a new ADR.
<<<<<<< HEAD
=======

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
