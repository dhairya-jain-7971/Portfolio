import { useState } from 'react';
import { email, socials } from '../data/content.js';
import { brandPath } from './TechIcons.jsx';
import { ArrowUpRight } from './Icons.jsx';

const Mark = ({ name, size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" fill="currentColor"><path d={brandPath(name)} /></svg>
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
    <form className="msg-form" onSubmit={submit} noValidate>
      <div className="msg-row">
        <label>Name<input name="name" type="text" autoComplete="name" required maxLength={100} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={150} /></label>
      </div>
      <label>Message<textarea name="message" rows={4} required maxLength={5000} /></label>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="msg-foot">
        <p className={`msg-status ${status.state}`} role="status" aria-live="polite">{status.msg}</p>
        <button type="submit" className="copy" disabled={sending}>{sending ? 'Sending…' : 'Send message'}</button>
      </div>
    </form>
  );
}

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
        <MessageForm />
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
