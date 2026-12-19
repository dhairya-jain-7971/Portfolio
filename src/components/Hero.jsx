import { resume, email } from '../data/content.js';
import { Arrow } from './Icons.jsx';
import DotField from './DotField.jsx';

export default function Hero() {
  return (
    <header className="hero ink" id="home">
      <DotField />
      <div className="hero-id">
        <img className="hero-avatar" src="profile.webp" alt="Illustrated avatar of Dhairya Jain" width="560" height="560" fetchpriority="high" />
        <h1 className="hero-name"><span>Dhairya</span> <em>Jain</em></h1>
      </div>
      <div className="hero-side">
        <p className="hero-lede">I build software for the cases where things go wrong: no network, untrusted input, a model that guesses.</p>
        <p className="hero-sub">Software engineering and machine learning, from offline-first apps to agent systems with real guardrails.</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">Explore work</a>
          <a className="btn btn-line" href={resume} download>Resume</a>
        </div>
        <a className="text-link" href={`mailto:${email}`}>{email} <Arrow /></a>
      </div>
      <dl className="hero-facts">
        <div><dt>Studying</dt><dd>BTech CSE, third year</dd></div>
        <div><dt>Based in</dt><dd>Solapur, India</dd></div>
        <div><dt>CGPA</dt><dd>9.24</dd></div>
        <div><dt>Open to</dt><dd>SWE &amp; ML internships</dd></div>
      </dl>
    </header>
  );
}
