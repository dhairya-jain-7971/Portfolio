import { about } from '../data/content.js';
import Reveal from './Reveal.jsx';

const Col = ({ title, items }) => (
  <div className="about-col">
    <h3>{title}</h3>
    <ul>{items.map(i => <li key={i}>{i}</li>)}</ul>
  </div>
);

export default function About() {
  return (
    <section className="section dark charcoal" id="about">
      <div className="wrap about-grid">
        <Reveal as="blockquote" className="pull">{about.quote}</Reveal>
        <Reveal className="about-cols">
          <Col title="Academic background" items={about.academic} />
          <Col title="Engineering interests" items={about.interests} />
          <Col title="Outside the editor" items={about.outside} />
        </Reveal>
      </div>
    </section>
  );
}
