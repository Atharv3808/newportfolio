import { CAPS, LINKS, PROJECTS } from '../data/content.js';

// Work: four project cards + capabilities grid (from data/content.js).
// Each card's animated art scene is the exact markup stored in
// PROJECTS[id].art — the same markup the project detail page shows.
const CARDS = [
  {
    id: 'botman',
    tagClass: 'st-lime',
    title: 'Botman',
    cat: <>Full-stack · RAG<br />Chatbot builder</>,
    desc: 'A builder for knowledge-grounded chatbots — upload a knowledge base, embedded for FAISS/ChromaDB vector search, and deploy a branded widget anywhere.',
  },
  {
    id: 'orchestration',
    tagClass: 'st-lime',
    title: 'AI Orchestration Platform',
    cat: <>AI Agents · Orchestration<br />Multi-step workflows</>,
    desc: 'A platform for managing LLMs, AI agents, tools and multi-step workflows — with APIs for execution, coordination and task routing.',
  },
  {
    id: 'ocr',
    tagClass: 'st-violet',
    title: 'AI OCR & Document Processing',
    cat: <>OCR · Document AI<br />Extraction pipeline</>,
    desc: 'Turns scanned documents into structured data — preprocessing, text recognition and structured extraction behind file-upload APIs.',
  },
  {
    id: 'surveillance',
    tagClass: 'st-amber',
    title: 'AI Examination Surveillance',
    cat: <>Computer Vision<br />Real-time monitoring</>,
    desc: 'Real-time examination monitoring with facial recognition, suspicious-behaviour detection, instant alerts and stored evidence.',
  },
];

export default function Work({ active, openProject }) {
  return (
    <section className={`view page ${active ? 'active' : ''}`} id="view-work">
        <div className="page-head">
          <p className="meta">WORK.01 / Selected projects</p>
          <h2>Work</h2>
          <span className="sticker st-lime head-sticker">SHIPPED, NOT SKETCHED</span>
          <p className="intro">Four production-minded AI systems — a <span className="hl">RAG chatbot builder</span>, an AI orchestration platform, an OCR document pipeline, and a computer-vision surveillance system. Each one built end-to-end: model, API, interface, deployment.</p>
        </div>

        <div className="cards">
          {CARDS.map((c) => (
            <button className="card reveal" key={c.id} onClick={() => openProject(c.id)}>
              <span className="frame" style={{ display: 'block' }}>
                <span className={`sticker ${c.tagClass} open-tag`}>&gt; OPEN</span>
                <span dangerouslySetInnerHTML={{ __html: PROJECTS[c.id].art }} />
              </span>
              <span className="card-meta"><h3>{c.title}</h3><span className="cat">{c.cat}</span></span>
              <p>{c.desc}</p>
            </button>
          ))}
        </div>

        <hr className="rule" />
        <p className="sec-kicker reveal">Capabilities — what I build with</p>
        <h3 className="sec-title reveal">The AI stack, <span className="hl">in production</span></h3>
        <div className="caps reveal" id="caps">
            {CAPS.map(([title, desc], i) => (
              <div className="cap" key={title}>
                <div className="n">/{String(i + 1).padStart(2, '0')}</div>
                <h4>{title}</h4>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        <p style={{ marginTop: '34px' }} className="reveal">More code on <a href={LINKS.github} target="_blank" rel="noopener" style={{ fontWeight: '700' }}>GitHub @Atharv3808 ↗</a> — 29 public repositories.</p>
      </section>
  );
}
