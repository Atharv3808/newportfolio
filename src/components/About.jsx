import { CERTIFICATIONS, FOCUS_AREAS, PORTRAIT_URL, TOOLKIT } from '../data/content.js';

// About: portrait collage, bio, education, toolkit and certifications.
export default function About({ active }) {
  return (
    <section className={`view page ${active ? 'active' : ''}`} id="view-about">
        <div className="page-head">
          <p className="meta">ABOUT.03 / The human behind the models</p>
          <h2>About</h2>
          <span className="sticker st-lime head-sticker">Maharashtra, India</span>
        </div>
    
        <div className="about-grid">
          <div className="collage reveal">
            <span className="sticker st-lime">Open to full-time roles</span>
            
            <img className="main-photo" src={PORTRAIT_URL} alt="Portrait of Atharv Shinde" />
            <div className="note"><span className="note-prompt">&gt;_</span> "I build AI products, not AI demos."</div>
          </div>
          <div className="bio reveal">
            <h3>I build AI products, <span className="hl">not AI demos.</span></h3>
            <p>I'm Atharv Shridhar Shinde, a Computer Science Engineering graduate specialising in Python, Generative AI, NLP, LLM-powered applications and RAG systems. My work lives where models meet real users — systems that have to be fast, grounded and reliable, not just impressive in a notebook.</p>
            <p>Hands-on, that means building AI chatbots, document retrieval systems, AI orchestration workflows and REST APIs with Python and Django — a RAG chatbot builder businesses can deploy as a widget, a platform that coordinates LLMs, agents and tools, OCR pipelines that turn scanned paper into structured data, and computer-vision surveillance that watches examination halls in real time. Underneath it all: a strong foundation in embeddings, tokenization, prompt engineering, vector search and SQL.</p>
            <p className="meta" style={{ margin: '26px 0 12px' }}>Focus areas</p>
            <ul className="focus-list">
                {FOCUS_AREAS.map((f) => (
                  <li key={f}><span className="chip">{f}</span></li>
                ))}
              </ul>
            <div className="edu">
              <div>
                <p className="meta">Education</p>
                <h4 style={{ marginTop: '8px' }}>Sanjay Ghodawat University</h4>
                <p style={{ marginTop: '6px', fontSize: '14px' }}>B.Tech, Computer Science Engineering</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p className="meta">2022 — 2026</p>
                <p style={{ fontSize: '30px', fontWeight: '700', marginTop: '6px' }}>7.66<span style={{ fontSize: '15px' }}>/10 CGPA</span></p>
              </div>
            </div>
          </div>
        </div>
    
        <hr className="rule" />
        <p className="sec-kicker reveal">Toolkit — 47 tools, 7 modules</p>
        <h3 className="sec-title reveal">Everything in the <span className="hl">toolbox</span></h3>
        <div className="toolkit reveal" id="toolkit">
            {TOOLKIT.map(([cat, skills]) => (
              <div className="tool-cat" key={cat}>
                <h4>{cat}</h4>
                <div>
                  {skills.map((s) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
    
        <hr className="rule" />
        <p className="sec-kicker reveal">Certifications</p>
        <h3 className="sec-title reveal">Certified &amp; <span className="hl">verified</span></h3>
        <ul className="certs reveal">
            {CERTIFICATIONS.map(([name, issuer]) => (
              <li key={name}><span>{name}</span><span className="meta">{issuer}</span></li>
            ))}
          </ul>
      </section>
  );
}
