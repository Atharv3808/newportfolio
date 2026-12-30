import { PROJECTS } from '../data/content.js';

// Project detail page. Content comes from PROJECTS in data/content.js;
// the designed "art" panel is stored there as an HTML string, exactly as
// in the built site, and rendered as-is.
export default function ProjectDetail({ active, projectId, go, openProject }) {
  const p = PROJECTS[projectId];
  const next = PROJECTS[p.next];
  return (
    <section className={`view page ${active ? 'active' : ''}`} id="view-project">
      <button className="back-btn" onClick={() => go('work')}>← Back to work</button>
      <div className="proj-head">
        <p className="meta" id="proj-kicker" style={{ marginTop: '30px' }}>{p.kicker}</p>
        <h2 id="proj-title">{p.title}</h2>
        <div className="proj-meta" id="proj-meta">
          {p.meta.map((m) => (
            <span className="sticker st-white" key={m}>{m}</span>
          ))}
        </div>
      </div>
      <div
        className="proj-visual"
        id="proj-visual"
        dangerouslySetInnerHTML={{ __html: p.art }}
      />
      <p
        id="proj-overview"
        style={{
          fontSize: 'clamp(16px,2vw,20px)',
          lineHeight: '1.8',
          maxWidth: '820px',
          margin: '40px 0 10px',
          textAlign: 'justify',
        }}
      >
        {p.overview}
      </p>
      <div id="proj-sections" style={{ marginTop: '30px' }}>
        {p.sections.map(([title, body], i) => (
          <div className="proj-sec" key={title}>
            <div className="n">0{i + 1}</div>
            <div>
              <h3>{title}</h3>
              {Array.isArray(body) ? (
                title === 'The stack' ? (
                  <div>
                    {body.map((x) => (
                      <span className="chip" key={x}>{x}</span>
                    ))}
                  </div>
                ) : (
                  <ul>
                    {body.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )
              ) : (
                <p>{body}</p>
              )}
            </div>
          </div>
        ))}
      </div>
      <button
        className="next-card"
        id="next-project"
        style={{ background: next.color, color: p.next === 'botman' ? '#FFFFFF' : undefined }}
        onClick={() => openProject(p.next)}
      >
        <span className="meta">Next project →</span>
        <span className="big" id="next-title" style={{ display: 'block' }}>{next.title} →</span>
      </button>
    </section>
  );
}
