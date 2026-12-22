import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks';

// Page-wide living background: slow aurora glows plus a dot grid lit by a spotlight that
// follows the pointer. Pure CSS animation; the pointer only updates two custom properties.
export default function Backdrop() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (reduce) return;
    let raf = 0, x = window.innerWidth / 2, y = window.innerHeight / 3;
    const onMove = (e) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty('--mx', `${x}px`);
        el.style.setProperty('--my', `${y}px`);
        el.classList.add('lit');
      });
    };
    const onLeave = () => el.classList.remove('lit');
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => { window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave); cancelAnimationFrame(raf); };
  }, [reduce]);
  return (
    <div className="backdrop" ref={ref} aria-hidden="true">
      <span className="aura aura-1" />
      <span className="aura aura-2" />
      <span className="aura aura-3" />
      <span className="spot-glow" />
      <span className="spot-grid" />
    </div>
  );
}
