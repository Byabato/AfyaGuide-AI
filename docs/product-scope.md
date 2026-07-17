# Product scope

## Product statement

AfyaGuide AI helps public-health knowledge workers create evidence-backed briefings from a curated collection of public WHO guidance. It provides passage-level citations, visible tool traces, and explicit abstention when the indexed sources do not support an answer.

## Primary user

The primary user is a staff member preparing an internal briefing. The product is not intended for patients, doctors making clinical decisions, or general consumers seeking medical advice.

## Scope classification

Every proposed feature must receive exactly one classification before implementation:

- **Supported:** required for the initial release and permitted to implement now.
- **Later:** potentially valuable, but deliberately deferred until after v1. It must not be implemented in the initial release without a scope decision that updates this document.
- **Excluded:** conflicts with the intended use, safety boundary, corpus policy, or engineering constraints. It must not be implemented unless the product contract is formally revised.

When a feature is ambiguous, treat it as **later** until a documented decision classifies it otherwise. A feature that enables a non-goal is **excluded**, even if it is not named explicitly below.

## Supported in v1

The product supports requests to:

1. Explain guidance found in the indexed corpus.
2. Summarize a topic using the indexed corpus.
3. Compare publications in the indexed corpus.
4. Produce a short, evidence-backed internal briefing.
5. Identify which indexed source and passage support a claim.
6. Explain what the indexed corpus does not cover.

All substantive source-based claims must have passage-level citations. The interface must expose a concise trace of retrieval/tool activity. If the indexed sources do not support an answer, the system must abstain and explain the evidence gap rather than fill it with general model knowledge.

<<<<<<< HEAD
The following enabling capabilities are also supported because they are required to deliver and assess those requests:

- controlled ingestion of an approved public WHO corpus;
- semantic and lexical retrieval over stable passage identifiers;
- one bounded agent with `search_knowledge` and `get_passages` tools;
- deterministic input, tool-argument, output, and citation validation;
- a live public deployment with per-visitor and global daily quotas;
- a provider boundary supporting hosted Groq inference and local Ollama inference;
- a versioned evaluation dataset and reproducible evaluation report; and
- anonymous operational measurements limited to reliability, latency, usage, and safety outcomes.

## Later

- Additional curated public-health publishers or document collections.
- Multilingual questions and answers.
- User-selected source filters beyond the initial interface.
- Markdown export of generated briefings.
- A justified multi-agent workflow for tasks with distinct permissions or long-running responsibilities.

These are candidates, not promises. Moving one into v1 requires a scope update and evidence that it does not weaken the delivery schedule or safety boundary.
=======
## Later

No later features are committed for v1. Candidates may be recorded here only after product review. Likely candidates include broader curated public-health corpora or multilingual output, but neither is approved for implementation.
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0

## Excluded from v1

- Medical diagnosis.
- Treatment recommendations.
- Patient-specific advice.
- Live web research.
- User uploads.
- Private WHO documents.
- Conversation memory across requests.
- Authentication or user accounts.
- General-purpose chat.
- Multiple-agent architectures.
- Multilingual output.

<<<<<<< HEAD
## V1 delivery constraints

- The hosted experience is live, not a prerecorded substitute.
- Mandatory infrastructure and inference spend must remain zero.
- Public limits are part of the product design, not hidden provider errors.
- Ingestion is an offline administrative workflow and is never exposed to public users.
- The application stores no raw IP address and no conversation history.
- The UI may show operational tool events, but never hidden chain-of-thought.
- The model may use only evidence returned from the current request's approved tools.

=======
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
## Content and corpus boundary

The system answers only from a curated, versioned collection of public WHO guidance. Inclusion in the corpus is an editorial action, not an end-user action. The application must make the corpus boundary visible and must not imply that it searches all WHO material or the live web.

## Response contract

A valid response must:

- answer one of the supported request types;
- distinguish source-backed statements from system explanation;
- cite the supporting publication and passage for substantive claims;
- show a useful, human-readable tool/retrieval trace without exposing hidden reasoning;
- state when sources conflict, are ambiguous, or do not cover the request; and
- include or link to the public disclaimer.

A response must not infer clinical advice, invent a citation, conceal a retrieval failure, or answer from uncited model knowledge when corpus evidence is required.

<<<<<<< HEAD
## Change control

A proposed feature is accepted only after its classification, user value, failure modes, data requirements, evaluation method, and zero-cost operational impact are recorded. Changes to an excluded boundary require updating this contract and, where relevant, adding or superseding an architecture decision record.

=======
>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
## Acceptance gate

Phase 1 is complete when:

- every proposed feature can be classified using the supported/later/excluded rules;
- the public disclaimer is present in `README.md` and `responsible-ai.md`; and
- the project can be explained using the one-sentence product statement above.
<<<<<<< HEAD
=======

>>>>>>> 9e06586e4265356c67d716b2a1412dcb4ab4fed0
