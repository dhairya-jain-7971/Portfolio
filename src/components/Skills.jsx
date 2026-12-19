import { skills } from '../data/content.js';

const keyOf = (k) => k
  .replace(/&/g, 'and').replace(/\//g, ' ')
  .split(/\s+/).filter(Boolean)
  .map((w, i) => (i ? w[0].toUpperCase() + w.slice(1) : w.toLowerCase()))
  .join('');

// Skills written out as a small JS module, so the section reads like code.
export default function Skills() {
  const lines = [
    <><span className="tk-kw">export const</span> <span className="tk-var">skills</span> <span className="tk-p">=</span> <span className="tk-p">{'{'}</span></>,
    ...skills.map(s => (
      <>
        {'  '}<span className="tk-key">{keyOf(s.k)}</span><span className="tk-p">: [</span>
        {s.items.map((it, i) => (
          <span key={it}><span className="tk-str">'{it}'</span>{i < s.items.length - 1 && <span className="tk-p">, </span>}</span>
        ))}
        <span className="tk-p">],</span>
      </>
    )),
    <><span className="tk-p">{'}'};</span></>,
  ];
  return (
    <section className="skills ivory" id="skills" aria-labelledby="skills-h">
      <h2 id="skills-h" className="section-title">Skills</h2>
      <figure className="editor">
        <figcaption className="editor-tab"><span className="dot" aria-hidden="true" />skills.js</figcaption>
        <pre className="editor-code" aria-label="Skills, grouped by category">
          {lines.map((l, i) => (
            <span className="ln" key={i}><span className="ln-no" aria-hidden="true">{i + 1}</span><code>{l}</code></span>
          ))}
        </pre>
      </figure>
    </section>
  );
}
