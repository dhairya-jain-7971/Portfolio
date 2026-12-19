import { email, socials } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Let’s <em>talk.</em></h2>
      <p className="contact-sub">Internships, projects, or a hackathon team that needs one more person.</p>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <ul className="contact-links">
        {socials.map(s => (
          <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight /></a></li>
        ))}
      </ul>
    </section>
  );
}
