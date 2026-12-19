import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Backdrop from './components/Backdrop.jsx';

export default function App() {
  return (
    <>
    <Backdrop />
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
