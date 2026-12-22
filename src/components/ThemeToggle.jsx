import { flushSync } from 'react-dom';

export default function ThemeToggle({ light, onChange }) {
  const toggle = () => {
    const root = document.documentElement;
    const apply = () => {
      if (light) delete root.dataset.theme;
      else root.dataset.theme = 'light';
      document.querySelector('link[rel="icon"]').href = light ? 'dj-dark.svg' : 'dj-light.svg';
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', light ? '#0C0D0D' : '#F4EFE3');
      flushSync(() => onChange(!light));
      window.dispatchEvent(new Event('themechange'));
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      apply();
    } else if (document.startViewTransition) {
      document.startViewTransition(apply);
    } else {
      apply();
      document.body.animate([{ opacity: 0.35 }, { opacity: 1 }], { duration: 320, easing: 'ease-out' });
    }
  };

  const label = light ? 'Switch to dark theme' : 'Switch to light theme';
  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      <svg className="ic-sun" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" />
      </svg>
      <svg className="ic-moon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />
      </svg>
    </button>
  );
}
