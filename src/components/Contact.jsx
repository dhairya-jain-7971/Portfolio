import { email, socials, resume } from '../data/content.js';
import { ArrowUpRight } from './Icons.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-h">
      <h2 id="contact-h">Let’s <em>talk.</em></h2>
      <p className="contact-sub">Internships, projects, or a hackathon team that needs one more person.</p>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <ul className="contact-links">
        <li><a href={resume} download>Resume (PDF)</a></li>
        {socials.map(s => (
          <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight /></a></li>
        ))}
      </ul>
    </section>
  );
}
