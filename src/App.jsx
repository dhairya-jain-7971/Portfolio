import { useState } from 'react';
import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Backdrop from './components/Backdrop.jsx';
import Navigation from './components/Navigation.jsx';

export default function App() {
  const [light, setLight] = useState(() => document.documentElement.dataset.theme === 'light');
  return (
    <>
    <Backdrop />
    <Navigation light={light} onChange={setLight} />
    <main>
      <Hero />
      <Work />
      <About />
      <Skills />
      <Achievements />
      <Contact />
    </main>
    </>
  );
}
