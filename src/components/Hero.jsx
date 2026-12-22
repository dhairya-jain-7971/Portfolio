import { useEffect, useState } from 'react';
import { resume } from '../data/content.js';
import Portrait from './Portrait.jsx';
import DotField from './DotField.jsx';

const ist = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', second: '2-digit',
});

function LocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(tick);
  }, []);
  const time = ist.format(now);
  const hour = Number(time.slice(0, 2));
  return <time className="local-time" dateTime={now.toISOString()}>
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
      {hour >= 6 && hour < 18
        ? <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></>
        : <path d="M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z"/>}
    </svg>{time} IST
  </time>;
}

export default function Hero() {
  return (
    <header className="hero ink" id="home">
      <DotField />
      <div className="hero-id">
        <Portrait />
        <h1 className="hero-name"><span>Dhairya</span> <em>Jain</em></h1>
      </div>
      <div className="hero-side">
        <p className="hero-lede">I build software for the cases where things go wrong<span>.</span></p>
        <p className="hero-sub">Offline-first apps, multilingual voice systems and AI agents with spending limits.</p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">Explore work <span aria-hidden="true">↓</span></a>
          <a className="btn btn-line" href={resume} download onClick={event => {
            if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
              event.currentTarget.querySelector('svg').animate([
                { transform: 'translateY(0)' }, { transform: 'translateY(5px)', offset: .38 },
                { transform: 'translateY(-2px)', offset: .72 }, { transform: 'translateY(0)' }
              ], { duration: 480, easing: 'ease-in-out' });
            }
          }}>Resume <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M8 1v10m-4-4 4 4 4-4M2 14h12"/></svg></a>
        </div>
      </div>
      <dl className="hero-facts">
        <div><dt>Studying</dt><dd>BTech CSE, third year</dd></div>
        <div><dt>Based in</dt><dd className="location">Solapur, India <LocalTime /></dd></div>
        <div><dt>CGPA</dt><dd>9.24</dd></div>
        <div><dt>Availability</dt><dd>Open to internships</dd></div>
      </dl>
    </header>
  );
}
