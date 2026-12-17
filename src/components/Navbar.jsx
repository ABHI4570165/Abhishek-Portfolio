import { useEffect, useState } from 'react';

// CV links as set on main ("updated ressume").
const CV_LINK_MOBILE = "https://drive.google.com/file/d/1N1Xe4JXlXZXH6X1MqQFo49_st36GiBu9/view?usp=drive_link";
const CV_LINK_PC = "https://drive.google.com/file/d/1OOdlgjwmEd1T3NhviaOZqH43J5wzPT9L/view?usp=drive_link";

const Navbar = () => {
  // State to manage the mobile menu open/close
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>

      <a href="#home" className="logo" onClick={closeMenu}>AYS<span>.</span></a>

      <div className={`nav-links ${isOpen ? 'active' : ''}`}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Work</a>
        <a href="#skills" onClick={closeMenu}>Skills</a>
        <a href="#projects" onClick={closeMenu}>Projects</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        {/* MOBILE ONLY BUTTON */}
        <a href={CV_LINK_MOBILE} target="_blank" rel="noreferrer" className="btn-cv btn-mobile" onClick={closeMenu}>
          Download CV
        </a>
      </div>

      <div className="nav-right">
        {/* PC ONLY BUTTON */}
        <a href={CV_LINK_PC} target="_blank" rel="noreferrer" className="btn-cv btn-pc">
          Download CV
        </a>

        <button className="menu-icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
    </nav>
  );
};

export default Navbar;
