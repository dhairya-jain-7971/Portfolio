import { lazy, Suspense, useCallback, useRef, useState } from 'react';
import { resume, email } from '../data/content.js';
import { Arrow } from './Icons.jsx';

const PortraitScene = lazy(() => import('./PortraitScene.jsx'));
const CharacterModel = lazy(() => import('./CharacterModel.jsx'));

export default function Hero({ sound, onToggleSound }) {
  const zoomRef = useRef(() => {});
  const [noModel, setNoModel] = useState(false);
  const onModelError = useCallback(() => setNoModel(true), []);
  return (
    <header className="hero ink" id="home">
      <div className="hero-copy">
        <h1 className="hero-name"><span>Dhairya</span> <em>Jain</em></h1>
        <p className="hero-lede">I build software for the cases where things go wrong: no network, untrusted input, a model that guesses.</p>
        <p className="hero-sub">Software engineering and machine learning, from offline-first apps to agent systems with real guardrails.</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">Explore work</a>
          <a className="btn btn-line" href={resume} download>Resume</a>
          <a className="text-link" href={`mailto:${email}`}>{email} <Arrow /></a>
        </div>
        <dl className="hero-facts">
          <div><dt>Studying</dt><dd>BTech CSE, third year</dd></div>
          <div><dt>Based in</dt><dd>Solapur, India</dd></div>
          <div><dt>Open to</dt><dd>SWE &amp; ML internships</dd></div>
        </dl>
      </div>

      <div className="hero-stage">
        <p className="stage-quote">“What you trynna stalk 👀”</p>
        <div className="stage-view">
          <Suspense fallback={<div className="scene-loading">Loading 3D…</div>}>
            {noModel ? <PortraitScene zoomRef={zoomRef} /> : <CharacterModel zoomRef={zoomRef} onError={onModelError} />}
          </Suspense>
        </div>
        <div className="stage-bar">
          <span className="stage-hint">Drag to turn · double-click to reset</span>
          <div className="stage-ctl">
            <button type="button" className={`ctl sound${sound ? ' on' : ''}`} onClick={onToggleSound} aria-pressed={sound}>
              <span className="eq" aria-hidden="true"><i /><i /><i /></span>
              <span>{sound ? 'Typing sound on' : 'Typing sound off'}</span>
            </button>
            <button type="button" className="ctl icon" aria-label="Zoom in" onClick={() => zoomRef.current(0.8)}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d="M8 3v10M3 8h10" /></svg>
            </button>
            <button type="button" className="ctl icon" aria-label="Zoom out" onClick={() => zoomRef.current(1.25)}>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" stroke="currentColor" strokeWidth="1.5"><path d="M3 8h10" /></svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
