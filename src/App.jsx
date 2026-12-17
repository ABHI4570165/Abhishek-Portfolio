import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import IdCard from './components/IdCard';
import Featured from './components/Featured';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './index.css';

function App() {
  // Fade-in elements with the "reveal" class as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <IdCard />
      <Featured />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
