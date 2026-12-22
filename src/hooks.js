import { useEffect, useRef, useState } from 'react';

export function useReducedMotion() {
  const [query] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)'));
  const [reduce, setReduce] = useState(query.matches);
  useEffect(() => {
    const update = () => setReduce(query.matches);
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, [query]);
  return reduce;
}

// Reveal once when scrolled into view. Content is visible by default; the class only arms the
// animation after mount, so nothing stays hidden if JS or IntersectionObserver is unavailable.
export function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [state, setState] = useState('idle');
  useEffect(() => {
    const el = ref.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // already on screen: leave it alone
    setState('armed');
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setState('in'); io.disconnect(); } }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, state === 'idle' ? '' : state === 'armed' ? ' rv' : ' rv rv-in'];
}

// ' is-live' while the element is on screen, so looping visuals pause when scrolled away.
export function useLive(threshold = 0.2) {
  const ref = useRef(null);
  const [live, setLive] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) return setLive(true);
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, live ? ' is-live' : ''];
}
