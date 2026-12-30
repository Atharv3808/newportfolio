import { EXPERIENCE, STATS } from '../data/content.js';

// Experience: stat cards, roles and recognition. Stats/roles live in data/content.js.
export default function Experience({ active }) {
  return (
    <section className={`view page ${active ? 'active' : ''}`} id="view-experience">
        <div className="page-head">
          <p className="meta">EXP.02 / Career so far</p>
          <h2>Experience</h2>
          <span className="sticker st-violet head-sticker">Production &gt; prototypes</span>
          <p className="intro">Shipping <span className="hl">production AI systems</span> — backend automation, speech-to-text and NLP calling solutions, and AI SaaS solution platforms, built with Python and Django.</p>
        </div>
    
        <div className="stats reveal" aria-label="Career highlights">
            {STATS.map((s) => (
              <div className={`stat ${s.cls}`} key={s.val + s.desc}>
                <span className="val">{s.val}</span>
                <span className="desc">{s.desc}</span>
              </div>
            ))}
          </div>
    
          <div style={{ marginTop: '56px' }}>
          {EXPERIENCE.map((job, i) => (
              <article
                className="job reveal"
                key={job.org}
                style={i === EXPERIENCE.length - 1 ? { borderBottom: '1.5px solid var(--ink)' } : undefined}
              >
                <div className="when">
                  {job.when}
                  {job.current && (
                    <>
                      <br />
                      <span className="sticker st-lime" style={{ marginTop: '12px' }}>Current role</span>
                    </>
                  )}
                </div>
                <div>
                  <h3>{job.role}</h3>
                  <p className="org">{job.org}</p>
                  {job.bullets ? (
                    <ul className="job-bullets">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{job.summary}</p>
                  )}
                  <div className="tech">
                    {job.tech.map((t) => (
                      <span className="chip" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
    
        <hr className="rule" />
        <p className="sec-kicker reveal">Recognition</p>
        <h3 className="sec-title reveal">Proof of <span className="hl">shipping</span></h3>
        <ul className="certs reveal">
          <li><span>★ Winner — Shark Hunt 2.0</span><span className="meta">AI application development</span></li>
          <li><span>Hackathon Organiser</span><span className="meta">GDSC / GDG</span></li>
        </ul>
      </section>
  );
}
