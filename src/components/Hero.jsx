import { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';

const Hero = () => {
  // Drop a video at public/hero.mp4 to use it as the background.
  // If it's missing, the animated grid/orbs background is shown instead.
  const [hasVideo, setHasVideo] = useState(true);

  return (
    <section id="home" className="hero">

      <div className="hero-bg">
        {hasVideo && (
          <video
            className="hero-video"
            src="/hero.mp4"
            autoPlay
            muted
            loop
            playsInline
            onError={() => setHasVideo(false)}
          />
        )}
        <div className="orb orb-orange" />
        <div className="orb orb-purple" />
        <div className="orb orb-blue" />
        <div className="hero-grid" />
        <div className="hero-grain" />
        <div className="hero-vignette" />
      </div>

      <div className="hero-inner">
        <div className="hero-text">
          <p className="hero-kicker">
            <span className="dot" /> Full Stack Developer
            <a href="#work" className="hero-live">2 products live in production →</a>
          </p>

          <h1 className="hero-name">
            <span className="line"><span className="gradient-text">ABHISHEK</span></span>
            <span className="line outline"><span>Y S</span></span>
          </h1>

          <p className="hero-desc">
            I am a motivated Full Stack Developer with hands-on experience in developing end-to-end web applications using modern frontend and backend technologies. I have a strong understanding of REST APIs, databases, and responsive UI design. I am a quick learner, proactive problem solver, and eager to contribute to scalable, real-world projects.
          </p>

          <div className="btn-container">
            <a href="#contact" className="btn btn-primary">Contact Me</a>
            <a href="#work" className="btn btn-outline">My Work</a>
          </div>

          <div className="hero-socials">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhishekys165@gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><FaEnvelope /></a>
            <a href="https://linkedin.com/in/abhishek-y-s-928515275" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            <a href="https://github.com/ABHI4570165" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
          </div>
        </div>

        {/* 3D gyroscope: three rings spinning on different axes around a glowing core */}
        <div className="gyro" aria-hidden="true">
          <div className="gyro-spin">
            <span className="ring ring-1" />
            <span className="ring ring-2" />
            <span className="ring ring-3" />
            <span className="gyro-core" />
          </div>
        </div>
      </div>

      <a href="#about" className="scroll-cue" aria-label="Scroll down">
        <span>Scroll</span>
        <i />
      </a>
    </section>
  );
};

export default Hero;
