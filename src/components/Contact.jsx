import { useState } from 'react';
import { email, socials, reasons } from '../data/content.js';
import { brandPath } from './TechIcons.jsx';
import { Arrow, ArrowUpRight } from './Icons.jsx';
import { useReveal } from '../hooks.js';

const Mark = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor"><path d={brandPath(name)} /></svg>
);

const Check = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3.2 3L13 4.5" /></svg>
);
const Alert = () => (
  <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><circle cx="8" cy="8" r="6.2" /><path d="M8 4.8v3.6M8 11.2v.01" /></svg>
);

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function MessageForm() {
  const [status, setStatus] = useState({ state: 'idle', msg: '' }); // idle | sending | ok | error

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get('botcheck')) return; // honeypot ticked: silently drop bot submissions
    const name = String(data.get('name') || '').trim();
    const from = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !from || !message) return setStatus({ state: 'error', msg: 'Please fill in your name, email and message.' });
    if (!EMAIL_RE.test(from)) return setStatus({ state: 'error', msg: 'That email address doesn’t look right.' });
    if (!ACCESS_KEY) return setStatus({ state: 'error', msg: `The form isn’t configured yet. Please email ${email} directly.` });

    setStatus({ state: 'sending', msg: '' });
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message from ${name}`,
          from_name: 'Dhairya Jain Portfolio',
          name, email: from, message,
          botcheck: false,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || `Request failed (${res.status})`);
      form.reset();
      setStatus({ state: 'ok', msg: 'Thanks! Your message is on its way. I’ll reply soon.' });
    } catch (err) {
      setStatus({ state: 'error', msg: `Couldn’t send your message (${err.message}). Please try again or email ${email}.` });
    }
  };

  const sending = status.state === 'sending';
  return (
    <form className={`msg-form is-${status.state}`} onSubmit={submit} noValidate aria-busy={sending}>
      <div className="msg-row">
        <label>Name<input name="name" type="text" autoComplete="name" required maxLength={100} readOnly={sending} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} readOnly={sending} /></label>
      </div>
      <label>Message<textarea name="message" rows={4} required maxLength={5000} readOnly={sending} /></label>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="msg-foot">
        <p className={`msg-status ${status.state}`} role="status" aria-live="polite">{status.msg && <span key={status.msg}>{status.state === 'ok' ? <Check /> : <Alert />}{status.msg}</span>}</p>
        <button type="submit" className="copy send" disabled={sending}>{sending ? 'Sending…' : 'Send message'} <Arrow /></button>
      </div>
    </form>
  );
}

export default function Contact() {
  const [ref, rv] = useReveal(0.1);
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
    <section className={`contact${rv}`} id="contact" aria-labelledby="contact-h" ref={ref}>
      <div className="contact-lead">
        <div data-r>
          <p className="status"><span className="pulse" aria-hidden="true" />Open to SWE &amp; ML internships</p>
          <h2 id="contact-h">Let’s <em>talk.</em></h2>
          <p className="contact-sub">Internships, projects, or a hackathon team that needs one more person.</p>
        </div>
        <div className="reasons">
          <h3 data-r style={{ '--r': 1 }}>Good reasons to reach out.</h3>
          <ol>
            {reasons.map((r, i) => (
              <li key={r.title} data-r style={{ '--r': i + 2 }}>
                <a className="reason" href={`mailto:${email}?subject=${encodeURIComponent(r.subject)}`}>
                  <span className="reason-no">{String(i + 1).padStart(2, '0')}</span>
                  <span className="reason-text"><b>{r.title}</b><span>{r.text}</span></span>
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="contact-panel" data-r style={{ '--r': 1 }}>
        <MessageForm />
        <div className="mail-card">
          <span className="mail-icon"><Mark name="Gmail" size={22} /></span>
          <a className="mail-addr" href={`mailto:${email}`}>{email}</a>
          <button type="button" className={`copy copy-mail${copied ? ' done' : ''}`} onClick={copy} aria-live="polite">
            <svg className="copy-ic" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <g className="ic-copy"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5V3A1.5 1.5 0 0 0 9 1.5H4A1.5 1.5 0 0 0 2.5 3v5A1.5 1.5 0 0 0 4 9.5h.5" /></g>
              <path className="ic-check" d="M3 8.5l3.2 3L13 4.5" pathLength="1" />
            </svg>
            <span>{copied ? 'Copied' : 'Copy'}</span>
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
