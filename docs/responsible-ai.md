# Responsible AI

## Intended use and safety boundary

AfyaGuide AI is an informational research aid for public-health staff preparing internal briefings from curated public WHO guidance. It is not designed for clinical care or direct use by patients or consumers.

<<<<<<< HEAD
> **Public disclaimer:** AfyaGuide AI is an independent student portfolio project. It is not affiliated with, endorsed by, or an official product of the World Health Organization. It is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to a curated collection of public WHO guidance, may be incomplete or outdated, and must be checked against the cited source passages before use. Do not enter personal, confidential, or patient information.
=======
> **Public disclaimer:** AfyaGuide AI is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to the curated public WHO guidance in its indexed corpus, may be incomplete or outdated, and should be checked against the cited source passages before use.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Core safety commitments

### Evidence before fluency

Substantive claims must be grounded in retrieved passages. A polished answer is not acceptable if the indexed evidence does not support it.

### Passage-level citations

Each substantive claim must link to enough source metadata and passage context for a user to verify it. The system must not fabricate citations or cite a publication that does not support the associated claim.

### Explicit abstention

When relevant evidence is absent, insufficient, ambiguous, or contradictory, the system must say so plainly. It should describe the gap and, when possible, identify which part of the request cannot be supported. It must not silently answer from general model knowledge or live web content.

### Visible tool traces

The interface must show a concise record of user-relevant actions, such as retrieval queries, filters, and sources consulted. This trace is an operational summary, not hidden chain-of-thought. It should help users understand the evidence path and recognize failed or incomplete retrieval.

### Human verification

Users remain responsible for checking cited passages, publication dates, applicability, and context before using an output. Generated briefings should be treated as drafts.

## Known risks and mitigations

| Risk | Required mitigation |
| --- | --- |
| Unsupported or hallucinated claims | Ground generation in retrieved passages, require citations, and abstain below an evidence threshold. |
| Citation does not entail the claim | Preserve passage text and metadata, test claim-to-citation alignment, and make citations easy to inspect. |
| Outdated guidance | Display publication/version dates and corpus freshness; do not imply live coverage. |
| Missing corpus coverage | State the corpus boundary and return an explicit coverage-gap response. |
| Conflicting publications | Surface the conflict, identify dates/versions, and avoid choosing a clinical course of action. |
| Accidental clinical use | Display the disclaimer and reject diagnosis, treatment, and patient-specific requests. |
| Misleading tool transparency | Show only actions that occurred; distinguish successful retrieval from empty or failed retrieval. |
<<<<<<< HEAD
| Prompt injection in a source or question | Treat source passages as untrusted evidence, validate tool arguments, allow only fixed tools, and cap tool rounds. |
| Public API abuse or quota exhaustion | Apply anonymous per-visitor and global limits, bound tokens and tool calls, and fail explicitly without fabricating a live result. |
| Provider dependency | Keep inference behind a provider interface and support local Ollama execution without changing product rules. |
| Accidental collection of personal data | Warn users not to submit it, avoid raw-question retention by default, and never store raw IP addresses. |
=======
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Refusal and redirection behavior

For diagnosis, treatment, or patient-specific requests, the product must decline to provide clinical guidance, restate its research-only purpose, and encourage the user to consult an appropriately qualified health professional or applicable official service. It may still help locate or summarize relevant corpus guidance at a general public-health level when that is safe and supported.

For live or unindexed information, the product must explain that it does not browse the web and identify the corpus limitation. It must not present potentially stale indexed material as current.

## Data and privacy

<<<<<<< HEAD
V1 accepts no user-uploaded documents, has no authentication, and retains no conversation memory. The default telemetry record contains operational metadata such as a request identifier, status, latency, tool count, token use, and citation-validation outcome—not the raw question. Per-visitor quotas use a salted, rotating hash rather than storing a raw IP address. The interface must discourage users from entering personal health information.

Provider keys and the Supabase service role remain server-side. Model and database error payloads must be sanitized before display. The public trace reports actions and outcomes, never secret configuration or hidden reasoning.

## Evaluation requirements

Before release, evaluation must cover citation correctness, retrieval relevance, tool-call validity, maximum-round compliance, abstention for unsupported questions, corpus-gap disclosure, conflicting-source handling, prompt injection, and rejection of clinical requests. Safety regressions block release. Evaluation results must identify the model, prompt version, retrieval configuration, corpus version, and tested Git commit.
=======
V1 accepts no user-uploaded documents, has no authentication, and retains no conversation memory. Logs and traces should avoid collecting unnecessary personal or patient information. The interface should discourage users from entering personal health information.

## Evaluation requirements

Before release, evaluation must cover citation correctness, retrieval relevance, abstention for unsupported questions, corpus-gap disclosure, conflicting-source handling, and rejection of clinical requests. Safety regressions block release.

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
