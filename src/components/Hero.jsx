import { lazy, Suspense } from 'react';
import { resume, email } from '../data/content.js';

const CharacterScene = lazy(() => import('./CharacterScene.jsx'));

export default function Hero({ sound, onToggleSound }) {
  return (
    <header className="hero" id="home">
      <div className="hero-copy">
        <p className="eyebrow-line">Third-year CS student · Solapur, India</p>
        <h1>Dhairya Jain</h1>
        <p className="statement">
          I build software for the cases where things go wrong: no network, untrusted input,
          a model that guesses.
        </p>
        <p className="sub">
          Full-stack and machine learning. Currently looking for a software engineering or ML internship.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#work">See the work</a>
          <a className="btn" href={resume} download>Resume (PDF)</a>
          <a className="link-arrow" href={`mailto:${email}`}>Email me</a>
        </div>
      </div>

      <div className="hero-stage">
        <Suspense fallback={<div className="scene-loading">Loading 3D…</div>}>
          <CharacterScene />
        </Suspense>
        <p className="stage-hint">Drag to rotate</p>
        <button
          className={`sound-btn${sound ? ' on' : ''}`}
          onClick={onToggleSound}
          aria-pressed={sound}
          aria-label={sound ? 'Turn typing sound off' : 'Turn typing sound on'}
        >
          <span className="eq" aria-hidden="true"><i /><i /><i /><i /></span>
          <span>{sound ? 'Typing sound on' : 'Typing sound off'}</span>
        </button>
      </div>
    </header>
  );
}
