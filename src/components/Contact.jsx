import { LINKS } from '../data/content.js';

// Contact: statement, email/socials and the POST /hire-me card.
export default function Contact({ active }) {
  return (
    <section className={`view page ${active ? 'active' : ''}`} id="view-contact">
        <div className="page-head">
          <p className="meta">CONTACT.04 / Say hello</p>
          <h2>Contact</h2>
          <span className="sticker st-lime head-sticker">Open to full-time AI roles</span>
        </div>
    
        <div className="contact-grid">
          <div className="contact-left reveal">
            <p className="statement">Let's build <span className="hl">something real.</span></p>
            <p style={{ lineHeight: '1.8', marginTop: '22px', maxWidth: '52ch', textAlign: 'justify' }}>Have an AI product to ship, a role to fill, or an idea that needs an engineer who thinks in systems? My inbox is open.</p>
            <a className="email-link" href={`mailto:${LINKS.email}`}>atharvshinde3808@gmail.com ↗</a>
            <nav className="socials" aria-label="Social links">
              <a href={LINKS.github} target="_blank" rel="noopener">GitHub — @Atharv3808 ↗</a>
              <a href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn — atharv-shinde5 ↗</a>
              <a href={LINKS.resume} target="_blank" rel="noopener">Resume — PDF ↗</a>
            </nav>
          </div>
    
          <aside className="receipt reveal" aria-label="Summary — API response card">
            <div className="receipt-head"><span>POST /hire-me</span><span className="status-pill">200 OK</span></div>
            <p className="sub">// atharv_shinde.json</p>
            <hr className="dash" />
            <div className="row"><span>"role":</span><b>"AI Developer"</b></div>
            <div className="row"><span>"speciality":</span><b>"GenAI / Agents / RAG"</b></div>
            <div className="row"><span>"also_ships":</span><b>"OCR · Vision · APIs"</b></div>
            <div className="row"><span>"location":</span><b>"Maharashtra, IN"</b></div>
            <div className="row"><span>"status":</span><b>"open to full-time"</b></div>
            <div className="row"><span>"hackathons":</span><b>"Shark Hunt 2.0 ★ 1st"</b></div>
            <hr className="dash" />
            <div className="row total"><span>"total":</span><b>"let's talk"</b></div>
            <div className="blocks" aria-hidden="true">▓▓▓▓▓▓▓▓░░</div>
            <p className="thanks">// thank you — come build!</p>
          </aside>
        </div>
      </section>
  );
}
