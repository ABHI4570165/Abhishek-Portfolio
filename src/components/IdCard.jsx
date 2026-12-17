import { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub } from 'react-icons/fa';
import Tilt from './Tilt';

const IdCard = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <section id="about" className="about container">
      <div className="section-head reveal">
        <span className="section-index">01</span>
        <h2 className="section-title">About</h2>
      </div>

      <div className="about-wrap">
        <div className="id-stage reveal">
          {/* Lanyard */}
          <div className="lanyard"><span /></div>

          <Tilt className="id-tilt" max={10}>
          <div
            className={`id-card ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped(!flipped)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && setFlipped(!flipped)}
            aria-label="Flip ID card"
          >
            {/* FRONT */}
            <div className="id-face id-front">
              <div className="id-top">
                <span className="id-hole" />
                <span className="id-org">DEVELOPER ID</span>
              </div>
              <img src="/photo-portrait.webp" alt="Abhishek Y S" className="id-photo" width="130" height="160" />
              <h3 className="id-name">ABHISHEK Y S</h3>
              <p className="id-role">Full Stack Developer</p>
              <div className="id-fields">
                <div><span>Frontend</span><b>React · Next.js</b></div>
                <div><span>Backend</span><b>Node · NestJS · Java</b></div>
                <div><span>Database</span><b>Mongo · Postgres</b></div>
              </div>
              <div className="id-barcode" />
              <p className="id-hint">Tap to flip ↻</p>
            </div>

            {/* BACK */}
            <div className="id-face id-back">
              <div className="id-top">
                <span className="id-hole" />
                <span className="id-org">CONTACT</span>
              </div>
              <div className="id-back-links">
                <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhishekys165@gmail.com" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                  <FaEnvelope /> abhishekys165@gmail.com
                </a>
                <a href="https://linkedin.com/in/abhishek-y-s-928515275" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                  <FaLinkedin /> abhishek-y-s
                </a>
                <a href="https://github.com/ABHI4570165" target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>
                  <FaGithub /> ABHI4570165
                </a>
              </div>
              <a
                href="https://drive.google.com/uc?export=download&id=1N1Xe4JXlXZXH6X1MqQFo49_st36GiBu9"
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary id-cv"
                onClick={(e) => e.stopPropagation()}
              >
                Download CV
              </a>
              <p className="id-hint">Tap to flip ↻</p>
            </div>
          </div>
          </Tilt>
        </div>

        <div className="about-text reveal">
          <p className="about-lead">
            Full Stack Developer building end-to-end web applications.
          </p>
          <p>
            Hands-on with modern frontend and backend technologies, with a strong understanding of REST APIs, databases, and responsive UI design.
          </p>
          <p>
            I've shipped two products to production on my own, from design to deployment: <a href="#arivu" className="about-link">Arivu</a>, a campus-hiring platform with live webcam proctoring and self-hosted AI reports, and <a href="#nudireach" className="about-link">NudiReach</a>, a WhatsApp and Instagram CRM built on Meta's official APIs.
          </p>
          <p>
            A quick learner and proactive problem solver, eager to contribute to scalable, real-world projects.
          </p>
        </div>
      </div>
    </section>
  );
};

export default IdCard;
