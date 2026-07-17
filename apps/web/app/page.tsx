import { KnowledgeWorkspace } from "@/components/knowledge-workspace";
import { sources } from "@/lib/knowledge/corpus";

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top">
          AfyaGuide <span>AI</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#workspace">Ask</a>
          <a href="#sources">Sources</a>
          <a href="#method">Method</a>
        </nav>
        <span className="status">
          <i /> MVP online
        </span>
      </header>
      <main id="top">
        <section className="hero">
          <p className="eyebrow">Evidence before fluency</p>
          <h1>
            WHO guidance,
            <br />
            <em>made inspectable.</em>
          </h1>
          <p className="lede">
            Create evidence-backed public-health briefings from a curated WHO
            corpus. Every finding shows its source, passage and execution path.
          </p>
          <div className="hero-metrics">
            <span>
              <strong>{sources.length}</strong> approved sources
            </span>
            <span>
              <strong>9</strong> reviewed passages
            </span>
            <span>
              <strong>0</strong> live-web calls
            </span>
          </div>
        </section>
        <section id="workspace">
          <KnowledgeWorkspace />
        </section>
        <section id="sources" className="section-block">
          <div className="section-heading">
            <p className="eyebrow">Corpus</p>
            <h2>
              Small by design.
              <br />
              Clear by default.
            </h2>
            <p>
              The MVP indexes a deliberately narrow set of official
              publications. It never implies coverage of all WHO material.
            </p>
          </div>
          <div className="source-grid">
            {sources.map((source, index) => (
              <article className="source-card" key={source.id}>
                <span className="source-number">0{index + 1}</span>
                <p>{source.publisher}</p>
                <h3>{source.title}</h3>
                <div className="tags">
                  {source.topics.slice(0, 3).map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </div>
                <a href={source.canonicalUrl} target="_blank" rel="noreferrer">
                  Open official publication ↗
                </a>
              </article>
            ))}
          </div>
        </section>
        <section id="method" className="section-block method">
          <div>
            <p className="eyebrow">Method</p>
            <h2>Bounded on purpose.</h2>
          </div>
          <ol>
            <li>
              <strong>01</strong>
              <span>Validate</span>
              <p>
                Block clinical and instruction-override requests before
                retrieval.
              </p>
            </li>
            <li>
              <strong>02</strong>
              <span>Retrieve</span>
              <p>Rank only reviewed passages from the approved corpus.</p>
            </li>
            <li>
              <strong>03</strong>
              <span>Synthesize</span>
              <p>
                Use Groq when configured, or a labelled deterministic evidence
                mode.
              </p>
            </li>
            <li>
              <strong>04</strong>
              <span>Verify</span>
              <p>
                Reject findings whose citation IDs were not retrieved in this
                request.
              </p>
            </li>
          </ol>
        </section>
      </main>
      <footer>
        <p>
          Independent student portfolio project · Not affiliated with or
          endorsed by WHO
        </p>
        <p>
          Not medical advice · Do not submit personal or patient information
        </p>
      </footer>
    </>
  );
}
