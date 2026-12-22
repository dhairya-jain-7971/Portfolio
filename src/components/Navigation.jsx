import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ThemeToggle from './ThemeToggle.jsx';
import '../navigation.css';

const links = ['work', 'about', 'skills', 'contact'];

export default function Navigation({ light, onChange }) {
  const [floating, setFloating] = useState(false);
  const [active, setActive] = useState('home');
  const indicator = useRef(null);
  const previousLink = useRef(null);

  useLayoutEffect(() => {
    // The active link owns the pill. Only the slide needs measurements.
    const pill = indicator.current;
    const from = previousLink.current;
    previousLink.current = pill?.parentElement;
    if (!pill || !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const start = from.getBoundingClientRect();
    const end = pill.getBoundingClientRect();
    const dx = start.left - end.left + (start.width - end.width) / 2;
    const slide = pill.animate([
      { transform: `translateX(${dx}px) scaleX(${start.width / end.width})` },
      { transform: 'none' },
    ], { duration: 320, easing: 'cubic-bezier(.22,1,.36,1)' });
    return () => slide.cancel();
  }, [active, floating]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('main > section[id]'))
      .filter(section => links.includes(section.id));
    let frame;
    const update = () => {
      frame = null;
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter(el => el.getBoundingClientRect().top <= window.innerHeight * .32).pop();
      setActive(atEnd ? 'contact' : current?.id || 'home');
      // Separate thresholds keep a slight scroll reversal from toggling the bar twice.
      setFloating(previous => window.scrollY > (previous ? 8 : 28));
    };
    const schedule = () => {
      if (frame == null) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.querySelector('main'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scrollend', update);
    window.addEventListener('resize', schedule);
    update();
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scrollend', update);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const reflect = event => {
    if (!floating || event.pointerType === 'touch') return;
    const bar = event.currentTarget;
    bar.style.setProperty('--shine', (event.clientX - bar.getBoundingClientRect().left) + 'px');
  };

  return (
    <nav className={floating ? 'site-nav floating' : 'site-nav'} aria-label="Main" onPointerMove={reflect}>
      <span className="nav-title">dhairya.dev</span>
      <a className="nav-logo" href="#home" aria-label="Dhairya Jain home" aria-current={active === 'home' ? 'location' : undefined}>
        <svg viewBox="0 0 29 16" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M0 0H10V2H12V4H14V12H12V14H10V16H0ZM4 4V12H9V10H10V6H9V4Z"/>
          <path d="M17 0H29V13H27V15H25V16H19V15H17V13H15V9H19V12H25V4H17Z"/>
        </svg>
      </a>
      <div className="nav-links">
        {links.map(id => (
          <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
            {floating && active === id && <span ref={indicator} className="nav-indicator" aria-hidden="true" />}
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </div>
      <ThemeToggle light={light} onChange={onChange} />
    </nav>
  );
}
