import { lazy, Suspense, useRef, useState } from 'react';
import { resume, email } from '../data/content.js';

const CharacterScene = lazy(() => import('./CharacterScene.jsx'));
const PortraitScene = lazy(() => import('./PortraitScene.jsx'));

export default function Hero({ sound, onToggleSound }) {
  const zoomRef = useRef(() => {});
  const [live, setLive] = useState(false);
  const zoom = (f) => zoomRef.current(f);
  return (
    <header className="hero" id="home">
      <div className="hero-copy">
        <div className="stack-24">
          <p className="t-sm muted">Third-year CS student · Solapur, India</p>
          <h1>Dhairya <em>Jain</em></h1>
          <p className="t-lg prose">I build software for the cases where things go wrong: no network, untrusted input, a model that guesses.</p>
          <p className="t-md muted prose">Full-stack and machine learning. Currently looking for a software engineering or ML internship.</p>
        </div>
        <div className="actions">
          <a className="btn btn-primary" href="#work">See the work</a>
          <a className="btn btn-secondary" href={resume} download>Resume (PDF)</a>
          <a className="link-arrow" href={`mailto:${email}`}>Email me <span aria-hidden="true">→</span></a>
        </div>
      </div>

      <div className="stage">
        <div className="stage-top mono">
          <span>THREE.JS · INTERACTIVE</span>
          <span>“What you trynna stalk 👀”</span>
        </div>
        <div className="stage-view">
          <Suspense fallback={<div className="scene-loading mono">Loading 3D…</div>}>
            {live ? <CharacterScene key="scene" zoomRef={zoomRef} /> : <PortraitScene key="portrait" zoomRef={zoomRef} />}
          </Suspense>
        </div>
        <div className="stage-bar">
          <span className="mono muted">Drag to rotate · double-click to reset</span>
          <div className="stage-ctl">
            <button
              type="button"
              className={`ctl sound${sound ? ' on' : ''}`}
              onClick={onToggleSound}
              aria-pressed={sound}
            >
              <span className="eq" aria-hidden="true"><i /><i /><i /></span>
              <span className="mono">{sound ? 'Typing sound on' : 'Typing sound off'}</span>
            </button>
            <button type="button" className="ctl" aria-pressed={live} onClick={() => setLive(v => !v)}>
              <span className="mono">{live ? 'Portrait' : 'Typing scene'}</span>
            </button>
            <button type="button" className="ctl icon" aria-label="Zoom in" onClick={() => zoom(0.8)}>+</button>
            <button type="button" className="ctl icon" aria-label="Zoom out" onClick={() => zoom(1.25)}>−</button>
          </div>
        </div>
      </div>
    </header>
  );
}
