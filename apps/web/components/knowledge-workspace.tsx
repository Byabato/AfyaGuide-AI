"use client";

import { useState } from "react";
import type { Answer } from "@/lib/knowledge/types";

const examples = [
  "What principles guide responsible AI for health?",
  "Compare WHO guidance on accountability and data governance.",
  "Create a short briefing on trustworthy AI implementation.",
];

export function KnowledgeWorkspace() {
  const [question, setQuestion] = useState(examples[0]);
  const [mode, setMode] = useState("answer");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setAnswer(null);
    try {
      const response = await fetch("/api/v1/questions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question, mode }),
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || "Request failed.");
      setAnswer(body);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Request failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="workspace">
      <div className="workspace-intro">
        <p className="eyebrow">Knowledge workspace</p>
        <h2>Ask the indexed evidence.</h2>
        <p>
          Try a governance, comparison or briefing request. AfyaGuide will
          abstain when its limited corpus cannot support the answer.
        </p>
      </div>
      <form onSubmit={submit} className="ask-panel">
        <div className="mode-tabs" aria-label="Answer format">
          {["answer", "compare", "brief"].map((item) => (
            <button
              type="button"
              aria-pressed={mode === item}
              onClick={() => setMode(item)}
              key={item}
            >
              {item}
            </button>
          ))}
        </div>
        <label htmlFor="question">Your question</label>
        <textarea
          id="question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={600}
          rows={4}
        />
        <div className="form-footer">
          <span>{question.length}/600 · Public sources only</span>
          <button
            className="submit"
            disabled={loading || question.trim().length < 3}
          >
            {loading ? "Reviewing evidence…" : "Ask AfyaGuide →"}
          </button>
        </div>
        <div className="examples">
          {examples.map((example) => (
            <button
              type="button"
              onClick={() => setQuestion(example)}
              key={example}
            >
              {example}
            </button>
          ))}
        </div>
      </form>
      {error && (
        <div className="error" role="alert">
          {error}
        </div>
      )}
      {answer && <Result answer={answer} />}
    </div>
  );
}

function Result({ answer }: { answer: Answer }) {
  return (
    <article className="result" aria-live="polite">
      <header>
        <div>
          <span className={`answer-status ${answer.answerStatus}`}>
            {answer.answerStatus.replaceAll("_", " ")}
          </span>
          <h2>{answer.summary}</h2>
        </div>
        <div className="provider">
          <span>Provider</span>
          <strong>{answer.usage.provider}</strong>
          <small>{answer.usage.model}</small>
        </div>
      </header>
      {answer.findings.length > 0 && (
        <div className="findings">
          <h3>Evidence-backed findings</h3>
          {answer.findings.map((finding, index) => (
            <section key={`${finding.claim}-${index}`}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <p>
                {finding.claim}{" "}
                {finding.citations.map((citation) => (
                  <a href={`#citation-${citation}`} key={citation}>
                    [{citation}]
                  </a>
                ))}
              </p>
            </section>
          ))}
        </div>
      )}
      {answer.limitations.length > 0 && (
        <aside className="limitations">
          <strong>Evidence boundary</strong>
          {answer.limitations.map((item) => (
            <p key={item}>{item}</p>
          ))}
        </aside>
      )}
      {answer.citations.length > 0 && (
        <div className="citations">
          <h3>Source passages</h3>
          {answer.citations.map((citation) => (
            <details
              id={`citation-${citation.citationId}`}
              key={citation.citationId}
            >
              <summary>
                <strong>[{citation.citationId}]</strong>
                <span>{citation.source.title}</span>
                <small>{citation.section}</small>
              </summary>
              <blockquote>{citation.text}</blockquote>
              <a
                href={citation.source.canonicalUrl}
                target="_blank"
                rel="noreferrer"
              >
                View official source ↗
              </a>
            </details>
          ))}
        </div>
      )}
      <details className="trace">
        <summary>How this answer was produced</summary>
        {answer.trace.map((step, index) => (
          <div key={step.label}>
            <span>{index + 1}</span>
            <p>
              <strong>{step.label}</strong>
              <small>{step.detail}</small>
            </p>
            <time>{step.durationMs} ms</time>
          </div>
        ))}
        <p className="trace-meta">
          {answer.usage.toolCalls} tool call · {answer.usage.latencyMs} ms total
          · request {answer.requestId.slice(0, 8)}
        </p>
      </details>
    </article>
  );
}
