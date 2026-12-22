import { Fragment } from 'react';
import { about } from '../data/content.js';

const icons = {
  edu: <path d="M10 2h4v2h4v2h4v2h2v2h-2v7h-2v-6h-2v2h-4v2h-4v-2H6v-2H2v-1H0V8h2V6h4V4h4zM4 14h2v2h4v2h4v-2h4v-2h1v5h-3v2H8v-2H4z"/>,
  star: <path d="M10 1h4v4h2v3h7v4h-3v2h-3v3h2v6h-3v-2h-3v-2h-2v2H8v2H5v-6h2v-3H4v-2H1V8h7V5h2z"/>,
  chat: <path fillRule="evenodd" d="M1 2h16v2h2v10h-2v2H9v2H6v2H3v-4H1zm3 3v8h12V5zm2 3h2v2H6zm5 0h2v2h-2zm10 1h2v11h-2v3h-2v-2h-3v-2h-5v-2h8v-2h2z"/>,
  people: <path d="M4 4h6v2h1v5H9v1H5v-1H3V6h1zM14 4h6v2h1v5h-2v1h-4v-1h-2V6h1zM3 14h8v2h2v5H1v-5h2zM13 14h8v2h2v5h-8v-6h-2z"/>,
  user: <path fill="currentColor" fillRule="evenodd" d="M8 1h8v2h2v8h-2v2H8v-2H6V3h2zm1 3v6h6V4zM5 15h14v2h3v6H2v-6h3zm0 3v3h14v-3z"/>,
  shield: <path fill="currentColor" fillRule="evenodd" d="M10 1h4v2h6v2h2v9h-2v3h-2v2h-3v2h-2v2h-2v-2H9v-2H6v-2H4v-3H2V5h2V3h6zm0 4H5v9h2v2h2v2h2v1h2v-1h2v-2h2v-2h2V5h-5V4h-4zm4 3h3v2h-2v2h-2v2h-3v-2H8v-2h3v1h1V9h2z"/>,
  chip: <path stroke="currentColor" strokeWidth="2.5" fill="none" d="M5 5h14v14H5zM8 1v4m8-4v4M8 19v4m8-4v4M1 8h4m-4 8h4M19 8h4m-4 8h4M10 10h4v4h-4z"/>,
  code: <path fill="none" stroke="currentColor" strokeWidth="2.5" d="M7 6v2H5v2H3v4h2v2h2v2M17 6v2h2v2h2v4h-2v2h-2v2M14 2v5h-2v10h-2v5"/>,
};

const steps = {
  'Offline': 'M2 9Q10 2 18 5M7 14q3-3 7-2M14 19l2 2m-3-5h-2M3 3l26 26M24 8l6 4M21 14l4 3',
  'Queued': 'M4 5h24v6H4zM4 15h24v6H4zM4 25h24v3H4zM8 8h3m-3 10h3',
  'Synced': 'M8 24H7a6 6 0 0 1 0-12 9 9 0 0 1 18 1 6 6 0 0 1 0 12h-3M10 19l5 5 8-9',
  'AI agent': 'M4 9h24v18H4zM16 9V3m-2 0h4M10 15v4m12-4v4M1 14v8m30-8v8M12 23h8',
  'Policy check': 'M6 4h20v24H6zM10 10h12m-12 6h12M10 22h7',
  'Decision': 'M5 17l7 7L28 7',
  'React': 'M2 5h28v22H2zM2 11h28M6 8h2m2 0h2M12 15l-4 4 4 4m8-8 4 4-4 4',
  'API': 'M5 5h22v9H5zM5 18h22v9H5zM9 10h3M9 23h3',
  'Database': 'M4 7a12 4 0 1 0 24 0 12 4 0 1 0-24 0v18a12 4 0 0 0 24 0V7M4 16a12 4 0 0 0 24 0',
};

function Workflow({ labels }) {
  return (
    <div className="about-flow">
      {labels.map((label, i) => (
        <Fragment key={label}>
          {i > 0 && <span className="about-wire" aria-hidden="true" />}
          <span className="about-step">
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d={steps[label]} />
            </svg>
            {label}
          </span>
        </Fragment>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section className="about ink" id="about" aria-labelledby="about-h">
      <div className="about-intro">
        <h2 id="about-h">
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">{icons.user}</svg>
          About me
        </h2>
        <blockquote>“{about.quote} <em>{about.emphasis}</em>”</blockquote>
        <p>{about.text}</p>
        <div className="about-open">Open to SWE and ML internships</div>
      </div>
      <div className="about-topics">
        {about.pillars.map(({ title, icon, text, labels }, i) => (
          <details name="about-topic" key={title} open={i === 0}>
            <summary>
              <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">{icons[icon]}</svg>
              {title}
            </summary>
            <p>{text}</p>
            <Workflow labels={labels} />
          </details>
        ))}
      </div>
      <dl className="about-facts">
        {about.facts.map(({ k, v, icon, detail }) => (
          <div key={k}>
            <dt>
              <svg width="23" height="23" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{icons[icon]}</svg>
              {k}
            </dt>
            <dd>{v}{detail && <small>{detail}</small>}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
