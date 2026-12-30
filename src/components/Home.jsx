import { useEffect, useRef, useState } from 'react';
import RaceCar from './RaceCar.jsx';
import { LINKS, PORTRAIT_URL } from '../data/content.js';

const ROLES = ['AI ENGINEER /', 'GENAI / AGENTS /', 'RAG / OCR / VISION /'];

// Home / index: header, hero note, the four chamfered bands and footer.
// The typewriter role line starts when the loader exits (startTypewriter).
export default function Home({ active, go, startTypewriter }) {
  const [typed, setTyped] = useState('');
  const started = useRef(false);

  useEffect(() => {
    if (!startTypewriter || started.current) return;
    started.current = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTyped('AI ENGINEER / GENAI / AGENTS');
      return;
    }
    let ri = 0, ci = 0, deleting = false, timer;
    const tick = () => {
      const word = ROLES[ri];
      ci += deleting ? -1 : 1;
      setTyped(word.slice(0, ci));
      let delay = deleting ? 34 : 68;
      if (!deleting && ci === word.length) { delay = 1500; deleting = true; }
      else if (deleting && ci === 0) { deleting = false; ri = (ri + 1) % ROLES.length; delay = 320; }
      timer = setTimeout(tick, delay);
    };
    tick();
    return () => clearTimeout(timer);
  }, [startTypewriter]);

  return (
    <section className={`view ${active ? 'active' : ''}`} id="view-home">
      <header className="topstrip">
        <div className="name">Atharv Shinde</div>
        <div className="role"><span id="typewriter">{typed}</span><span className="cursor"></span></div>
        <div className="spacer"></div>
        <span className="sticker st-lime open-badge">● Open to work</span>
        <div className="index-badge">PORTFOLIO_INDEX<br />v2.0 — 2026</div>
      </header>
    
      <div className="hero-note">
        <h1>Building AI systems that <span className="hl">solve real-world problems.</span></h1>
        <p className="log-note">// not demos — products people actually use ↓</p>
      </div>
    
      <nav className="bands" aria-label="Portfolio sections">
        <button className="band left b-work" onClick={() => go('work')} aria-label="01 Work">
          <svg className="shape" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0,46 L140,46 L215,10 L430,10 L430,24 L472,24 L472,10 L640,10 L715,46 L1440,46 L1440,240 L0,240 Z" fill="#6C4CF1"/></svg>
          <span className="deco" style={{ left: '1.2vw', bottom: '60px' }}>
            <svg className="graph-deco" viewBox="0 0 132 96" aria-hidden="true"><g stroke="#FFFFFF" strokeWidth="2" opacity=".75"><path d="M18 70 L46 34 L78 52 L112 20 M46 34 L86 82 L78 52 M18 70 L58 84 L86 82 M112 20 L104 62 L78 52" fill="none"/></g><g stroke="#171733" strokeWidth="2"><circle cx="18" cy="70" r="7" fill="#C8F04B"/><circle cx="46" cy="34" r="9" fill="#FFFFFF"/><circle cx="78" cy="52" r="7" fill="#FFB43A"/><circle cx="112" cy="20" r="8" fill="#22B8A6"/><circle cx="58" cy="84" r="6" fill="#FFFFFF"/><circle cx="86" cy="82" r="7" fill="#C8F04B"/><circle cx="104" cy="62" r="6" fill="#FFFFFF"/></g></svg>
          </span>
          <span className="band-inner"><span className="col"><span className="band-title"><span className="num">[01]</span><span className="word">Work<span className="blk"></span></span></span><span className="band-sub">RAG · Agents · OCR · Vision</span></span></span>
          <span className="deco" style={{ right: '12vw', top: '58px' }}><span className="sticker st-white" style={{ transform: 'rotate(5deg)', display: 'inline-block' }}>STATUS: SHIPPED</span></span>
        </button>
    
        <button className="band right b-exp" onClick={() => go('experience')} aria-label="02 Experience">
          <svg className="shape" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0,46 L725,46 L800,10 L1010,10 L1010,24 L1052,24 L1052,10 L1225,10 L1300,46 L1440,46 L1440,240 L0,240 Z" fill="#C8F04B"/></svg>
          <span className="band-inner"><span className="col"><span className="band-title"><span className="num">[02]</span><span className="word">Experience<span className="blk"></span></span></span><span className="band-sub">Next Innovations · Markytics AI</span></span></span>
          <span className="deco" style={{ left: '9vw', bottom: '46px' }}><span className="sticker st-violet" style={{ transform: 'rotate(-5deg)', display: 'inline-block' }}>PROCESSING −70%</span></span>
        </button>
    
        <button className="band left b-about" onClick={() => go('about')} aria-label="03 About">
          <svg className="shape" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0,46 L140,46 L215,10 L520,10 L520,24 L562,24 L562,10 L640,10 L715,46 L1440,46 L1440,240 L0,240 Z" fill="#22B8A6"/></svg>
          <span className="band-inner"><span className="col"><span className="band-title"><span className="num">[03]</span><span className="word">About<span className="blk"></span></span></span><span className="band-sub">AI products, not AI demos</span></span></span>
          <span className="deco photo-deco"><img className="band-photo" src={PORTRAIT_URL} alt="Portrait of Atharv Shinde" /></span>
          <span className="deco f1-deco" aria-hidden="true"><span className="f1-drive" style={{ display: 'block' }}><span className="f1-bob" style={{ display: 'block' }}>
            <RaceCar variant="Home" />
          </span></span></span>
          <span className="deco" style={{ left: '44vw', top: '62px' }}><span className="sticker st-lime" style={{ transform: 'rotate(-4deg)', display: 'inline-block' }}>★ SHARK HUNT 2.0 — 1ST</span></span>
        </button>
    
        <button className="band right b-contact" onClick={() => go('contact')} aria-label="04 Contact">
          <svg className="shape" viewBox="0 0 1440 240" preserveAspectRatio="none" aria-hidden="true"><path d="M0,46 L725,46 L800,10 L900,10 L900,24 L942,24 L942,10 L1225,10 L1300,46 L1440,46 L1440,240 L0,240 Z" fill="#FFB43A"/></svg>
          <span className="band-inner"><span className="col"><span className="band-title"><span className="num">[04]</span><span className="word">Contact<span className="blk"></span></span></span><span className="band-sub">Let's build something real</span></span></span>
          <span className="deco" style={{ left: '10vw', bottom: '30px' }}><span className="sticker st-white" style={{ transform: 'rotate(4deg)', display: 'inline-block' }}>&gt;_ SAY HELLO</span></span>
        </button>
      </nav>
    
      <footer className="home-foot">
        <span className="meta" style={{ padding: '8px 0' }}>Maharashtra — India</span>
        <span>
          <a className="meta" href={LINKS.github} target="_blank" rel="noopener">GitHub ↗</a>&nbsp;&nbsp;
          <a className="meta" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>&nbsp;&nbsp;
          <a className="meta" href={LINKS.resume} target="_blank" rel="noopener">Resume ↗</a>
        </span>
      </footer>
    </section>
  );
}
