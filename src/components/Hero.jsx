import { lazy, Suspense, useRef, useState } from 'react';
import { resume, email } from '../data/content.js';

const CharacterScene = lazy(() => import('./CharacterScene.jsx'));

export default function Hero({ sound, onToggleSound }) {
  const zoomRef = useRef(() => {});
  const [live, setLive] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, s: 1 });
  const onMove = (e) => {
    if (live) return;
    const r = e.currentTarget.getBoundingClientRect();
    setTilt(t => ({ ...t, y: +(((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2), x: +(-((e.clientY - r.top) / r.height - 0.5) * 7).toFixed(2) }));
  };
  const zoom = (f) => {
    if (live) { zoomRef.current(f); return; }
    setTilt(t => ({ ...t, s: Math.min(1.3, Math.max(0.85, +(t.s + (f < 1 ? 0.1 : -0.1)).toFixed(2))) }));
  };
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
        <div className="stage-view" onMouseMove={onMove} onMouseLeave={() => setTilt(t => ({ ...t, x: 0, y: 0 }))}>
          {live ? (
            <Suspense fallback={<div className="scene-loading mono">Loading 3D…</div>}>
              <CharacterScene zoomRef={zoomRef} />
            </Suspense>
          ) : (
            <img
              className="portrait" src="portrait.jpg" width="896" height="1200" draggable="false"
              alt="Stylised 3D portrait of Dhairya Jain with round glasses and a white football jersey with teal shoulder stripes, seated at a desk with a laptop and a steaming mug"
              style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.s})` }}
            />
          )}
        </div>
        <div className="stage-bar">
          <span className="mono muted">{live ? 'Drag to rotate' : 'Move to tilt'}</span>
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
              <span className="mono">{live ? 'Portrait' : 'Live 3D'}</span>
            </button>
            <button type="button" className="ctl icon" aria-label="Zoom in" onClick={() => zoom(0.8)}>+</button>
            <button type="button" className="ctl icon" aria-label="Zoom out" onClick={() => zoom(1.25)}>−</button>
          </div>
        </div>
      </div>
    </header>
  );
}
