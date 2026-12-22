import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks';
import '../portrait.css';

// Cache the glyphs so the pointer only repaints a small patch of the portrait.
function drawAscii(image, canvas) {
  const cols = 144, rows = 108;
  const cw = canvas.width / cols, ch = canvas.height / rows;
  const sample = document.createElement('canvas');
  sample.width = cols;
  sample.height = rows;
  const small = sample.getContext('2d');
  const ctx = canvas.getContext('2d');
  if (!small || !ctx) return null;
  small.imageSmoothingQuality = 'high';
  small.drawImage(image, 0, 0, cols, rows);
  const pixels = small.getImageData(0, 0, cols, rows).data;
  const luma = new Float32Array(cols * rows);
  for (let i = 0; i < luma.length; i++) {
    const p = i * 4;
    luma[i] = .299 * pixels[p] + .587 * pixels[p+1] + .114 * pixels[p+2];
  }
  // Average brightness around a cell, ignoring the white backdrop so edges don't darken.
  const localMean = i => {
    const cx = i % cols, cy = Math.floor(i / cols);
    let sum = 0, count = 0;
    for (let y = Math.max(0, cy-6); y <= Math.min(rows-1, cy+6); y++) {
      for (let x = Math.max(0, cx-8); x <= Math.min(cols-1, cx+8); x++) {
        const l = luma[y * cols + x];
        if (l < 249) { sum += l; count++; }
      }
    }
    return sum / count;
  };
  const ramp = ' .:-=+*x#%@';
  const glyphs = [];
  ctx.fillStyle = '#0e1110';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 14px monospace';
  for (let i = 0; i < cols * rows; i++) {
    const l = luma[i];
    // Leave the white backdrop empty instead of filling it with dense glyphs.
    if (l < 17 || l >= 249) continue;
    // Boost each cell against its surroundings so the eyes, nose and mouth stand out from the skin.
    // Cells touching the backdrop are blended with white, so they get no boost.
    const edge = [i-1, i+1, i-cols, i+cols].some(n => luma[n] >= 249);
    const detail = edge ? 0 : (l - localMean(i)) / 255;
    const tone = Math.pow(l / 255, .7) + detail * 1.2;
    const value = Math.max(.06, Math.min(1, tone)) * Math.min(1, (249 - l) / 40);
    const char = ramp[Math.floor(value * (ramp.length - 1))];
    ctx.fillStyle = 'rgb(' + [25 + 153*value, 52 + 203*value, 45 + 174*value].join(',') + ')';
    const x = (i % cols + .5) * cw, y = (Math.floor(i / cols) + .5) * ch;
    ctx.fillText(char, x, y);
    glyphs[i] = { char, x, y };
  }
  const base = document.createElement('canvas');
  base.width = canvas.width;
  base.height = canvas.height;
  base.getContext('2d').drawImage(canvas, 0, 0);
  let last;
  return (x, y) => {
    if (last) ctx.drawImage(base, ...last, ...last);
    last = null;
    if (x == null) return;
    const radius = 150;
    last = [Math.floor(x)-170, Math.floor(y)-170, 340, 340];
    for (let row = Math.max(0, Math.floor((y-radius)/ch)); row < Math.min(rows, (y+radius)/ch); row++) {
      for (let col = Math.max(0, Math.floor((x-radius)/cw)); col < Math.min(cols, (x+radius)/cw); col++) {
        const g = glyphs[row * cols + col];
        if (!g) continue;
        const d = Math.hypot(g.x-x, g.y-y);
        if (d >= radius) continue;
        const weight = (1-d/radius) ** 2;
        ctx.fillStyle = `rgba(199,255,236,${weight})`;
        ctx.fillText(weight > .55 ? '+' : g.char, g.x, g.y - 5*weight);
      }
    }
  };
}

export default function Portrait() {
  const canvas = useRef(null);
  const paint = useRef(null);
  const frame = useRef(0);
  const reduce = useReducedMotion();
  const reset = () => {
    cancelAnimationFrame(frame.current);
    paint.current?.();
  };
  useEffect(() => reset, [reduce]);
  const reactToPointer = event => {
    if (reduce || event.pointerType === 'touch' || !paint.current) return;
    const { left, top, width, height } = canvas.current.getBoundingClientRect();
    const x = (event.clientX-left)/width, y = (event.clientY-top)/height;
    if (x*100 < split || Math.hypot(x-.5, y-.5) > .5) return reset();
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => paint.current(x*canvas.current.width, y*canvas.current.height));
  };
  const [ready, setReady] = useState(false);
  const [split, setSplit] = useState(52);
  return <figure className="portrait" style={{'--split':split+'%'}}>
    <div className="scanner" onPointerMove={reactToPointer} onPointerLeave={reset} onPointerCancel={reset}>
      <div className="portrait-art">
        <img src="profile.webp" alt="Illustrated portrait of Dhairya Jain" width="2048" height="2048"
          fetchpriority="high" onLoad={e=>{
            paint.current = drawAscii(e.currentTarget,canvas.current);
            setReady(Boolean(paint.current));
          }}/>
        <canvas width="1296" height="1296" ref={canvas} hidden={!ready} aria-hidden="true"/>
      </div>
      {ready && <>
        <input aria-label="Show more of the original portrait or ASCII art" type="range"
          min="0" max="100" value={split} aria-valuetext={split+'% portrait, '+(100-split)+'% ASCII'}
          onChange={e=>setSplit(e.target.valueAsNumber)}/>
        <span className="divider" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M13 11l-5 5 5 5m6-10 5 5-5 5"/>
          </svg>
        </span>
      </>}
    </div>
    {ready && <figcaption>
      <button onClick={()=>setSplit(100)} aria-pressed={split===100}>Portrait</button>
      <button onClick={()=>setSplit(52)} aria-label="Reset split view" aria-pressed={split>0 && split<100}>
        <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" fill="currentColor"><path fillRule="evenodd" d="M1 2h16v14H1zM3 4v10h5V4zm8 0v2h4V4zm0 4v2h4V8zm0 4v2h4v-2z"/></svg>
      </button>
      <button onClick={()=>setSplit(0)} aria-pressed={split===0}>ASCII</button>
    </figcaption>}
  </figure>
}

