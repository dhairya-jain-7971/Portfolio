import { lazy, Suspense } from 'react';
import { resume } from '../data/content.js';

const CharacterScene = lazy(() => import('./CharacterScene.jsx'));

export default function Hero({ sound, onToggleSound }) {
  return (
    <header className="hero dark" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="status"><span className="dot" aria-hidden="true" /> Open to internships</p>
          <h1>Dhairya Jain</h1>
          <p className="headline">Software that keeps working when things <em>go wrong</em>.</p>
          <p className="intro">
            Third-year CS student at Walchand Institute of Technology, Solapur. I build full-stack and
            machine learning systems, from an offline voice app for health workers to a payment agent
            that can’t be trusted with the money. Looking for a software engineering or ML internship.
          </p>
          <div className="actions">
            <a className="btn btn-coral" href="#work">Explore my work</a>
            <a className="btn btn-line" href={resume} download>Download resume</a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="arch" aria-hidden="true">
            <span className="sun" />
            <svg className="rings" viewBox="0 0 400 400"><circle cx="200" cy="200" r="150" /><circle cx="200" cy="200" r="190" /></svg>
          </div>
          <Suspense fallback={<div className="scene-loading">Loading 3D…</div>}>
            <CharacterScene />
          </Suspense>
          <p className="stage-hint">Drag to rotate · pinch or use +/− to zoom</p>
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
      </div>
    </header>
  );
}
