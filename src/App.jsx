import { useState } from 'react';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import { setTypingSound } from './typingSound.js';

export default function App() {
  const [sound, setSound] = useState(false);
  const toggleSound = () => {
    const next = !sound;
    setTypingSound(next);
    setSound(next);
  };
  return (
    <main className="page">
      <Hero sound={sound} onToggleSound={toggleSound} />
      <Work />
      <About />
      <Skills />
      <Achievements />
      <Contact />
    </main>
  );
}
