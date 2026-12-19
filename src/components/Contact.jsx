import { email, socials, resume } from '../data/content.js';

export default function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap">
        <h2 className="contact-title">Let’s talk.</h2>
        <p className="contact-sub">Internships, projects, or a hackathon team that needs one more person.</p>
        <a className="mail" href={`mailto:${email}`}>{email}</a>
        <ul className="contact-links">
          <li><a href={resume} download>Resume (PDF)</a></li>
          {socials.map(s => (
            <li key={s.key}><a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
