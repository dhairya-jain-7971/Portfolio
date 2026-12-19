import { useState } from 'react';
import { email, socials } from '../data/content.js';
import { brandPath } from './TechIcons.jsx';
import { ArrowUpRight } from './Icons.jsx';

const Mark = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor"><path d={brandPath(name)} /></svg>
);

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <div className="contact-lead">
        <p className="status"><span className="pulse" aria-hidden="true" />Open to SWE &amp; ML internships</p>
        <h2 id="contact-h">Let’s <em>talk.</em></h2>
        <p className="contact-sub">Internships, projects, or a hackathon team that needs one more person.</p>
      </div>

      <div className="contact-panel">
        <div className="mail-card">
          <span className="mail-icon"><Mark name="Gmail" size={22} /></span>
          <a className="mail-addr" href={`mailto:${email}`}>{email}</a>
          <button type="button" className={`copy${copied ? ' done' : ''}`} onClick={copy} aria-live="polite">
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
        <ul className="social-grid">
          {socials.map(s => (
            <li key={s.key}>
              <a className="social" href={s.href} target="_blank" rel="noopener noreferrer">
                <span className="social-icon"><Mark name={s.label} /></span>
                <span className="social-text"><b>{s.label}</b><span>{s.handle}</span></span>
                <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
