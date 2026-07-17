# Responsible AI

## Intended use and safety boundary

AfyaGuide AI is an informational research aid for public-health staff preparing internal briefings from curated public WHO guidance. It is not designed for clinical care or direct use by patients or consumers.

> **Public disclaimer:** AfyaGuide AI is an informational research aid, not a medical device or a substitute for professional medical judgment. It does not provide diagnosis, treatment recommendations, or patient-specific advice. Its answers are limited to the curated public WHO guidance in its indexed corpus, may be incomplete or outdated, and should be checked against the cited source passages before use.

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

## Refusal and redirection behavior

For diagnosis, treatment, or patient-specific requests, the product must decline to provide clinical guidance, restate its research-only purpose, and encourage the user to consult an appropriately qualified health professional or applicable official service. It may still help locate or summarize relevant corpus guidance at a general public-health level when that is safe and supported.

For live or unindexed information, the product must explain that it does not browse the web and identify the corpus limitation. It must not present potentially stale indexed material as current.

## Data and privacy

V1 accepts no user-uploaded documents, has no authentication, and retains no conversation memory. Logs and traces should avoid collecting unnecessary personal or patient information. The interface should discourage users from entering personal health information.

## Evaluation requirements

Before release, evaluation must cover citation correctness, retrieval relevance, abstention for unsupported questions, corpus-gap disclosure, conflicting-source handling, and rejection of clinical requests. Safety regressions block release.

