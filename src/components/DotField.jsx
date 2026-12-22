import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks';

// A quiet field of dots behind the hero. Dots near the cursor drift away and light up in the accent colour;
// a slow wave moves across the rest. Static under reduced motion, paused when offscreen.
export default function DotField() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w = 0, h = 0, dpr = 1, dots = [], raf = 0;
    const mouse = { x: -9999, y: -9999, tx: -9999, ty: -9999 };
    // dot colours follow the theme variables
    let accent = '101,184,166', fg = '236,234,227';
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue('--teal-rgb').trim() || accent;
      fg = cs.getPropertyValue('--ivory-rgb').trim() || fg;
      if (reduce) draw(0);
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const GAP = window.innerWidth < 700 ? 24 : 30;
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) dots.push({ x, y });
      if (reduce) draw(0);
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.12; mouse.y += (mouse.ty - mouse.y) * 0.12;
      for (const d of dots) {
        const dx = d.x - mouse.x, dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        const near = Math.max(0, 1 - dist / 180);
        const wave = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(d.x * 0.008 + d.y * 0.004 - t * 0.0009);
        const push = near * near * 14;
        const px = d.x + (dist ? (dx / dist) * push : 0), py = d.y + (dist ? (dy / dist) * push : 0);
        const a = 0.07 + wave * 0.1 + near * 0.75;
        ctx.fillStyle = near > 0.05 ? `rgba(${accent},${a})` : `rgba(${fg},${a * 0.9})`;
        ctx.beginPath(); ctx.arc(px, py, 1.1 + near * 1.3, 0, Math.PI * 2); ctx.fill();
      }
    };
    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
    const onMove = (e) => { const r = canvas.getBoundingClientRect(); mouse.tx = e.clientX - r.left; mouse.ty = e.clientY - r.top; };
    const onLeave = () => { mouse.tx = -9999; mouse.ty = -9999; };

    build();
    readColors();
    window.addEventListener('themechange', readColors);
    const ro = new ResizeObserver(build); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) raf = requestAnimationFrame(loop);
    });
    if (!reduce) {
      io.observe(canvas);
      window.addEventListener('pointermove', onMove, { passive: true });
      document.addEventListener('pointerleave', onLeave);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      window.removeEventListener('themechange', readColors);
      window.removeEventListener('pointermove', onMove); document.removeEventListener('pointerleave', onLeave);
    };
  }, [reduce]);
  return <canvas className="dotfield" ref={ref} aria-hidden="true" />;
}
