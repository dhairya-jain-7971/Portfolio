import { email, socials, resume } from '../data/content.js';

export default function Contact() {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-h">
      <div className="stack-16">
        <h2 id="contact-h" className="h-lg">Let’s talk.</h2>
        <p className="t-lg muted prose">Internships, projects, or a hackathon team that needs one more person.</p>
      </div>
      <a className="mail" href={`mailto:${email}`}>{email}</a>
      <nav aria-label="Profile links">
        <ul className="contact-links">
          <li><a href={resume} download>Resume (PDF)</a></li>
          {socials.map(s => (
            <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
