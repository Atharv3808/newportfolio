import { LINKS } from '../data/content.js';

export default function Footer() {
  return (
    <footer className="foot">
        <span className="meta" style={{ padding: '6px 0' }}>© 2026 Atharv Shinde</span>
        <span className="meta" style={{ padding: '6px 0' }}>Maharashtra — India</span>
        <span>
          <a className="meta" href={LINKS.github} target="_blank" rel="noopener">GitHub ↗</a>&nbsp;&nbsp;
          <a className="meta" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn ↗</a>&nbsp;&nbsp;
          <a className="meta" href={`mailto:${LINKS.email}`}>Email ↗</a>
        </span>
      </footer>
  );
}
