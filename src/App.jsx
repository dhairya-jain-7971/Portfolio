import Hero from './components/Hero.jsx';
import Work from './components/Work.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Achievements from './components/Achievements.jsx';
import Contact from './components/Contact.jsx';
import Backdrop from './components/Backdrop.jsx';
import ThemeToggle from './components/ThemeToggle.jsx';

export default function App() {
  return (
    <>
    <Backdrop />
    <ThemeToggle />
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
