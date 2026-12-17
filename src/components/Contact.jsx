import { useState } from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaRegCopy, FaCheck } from 'react-icons/fa';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = "abhishekys165@gmail.com";

  const handleCopy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="section-head reveal">
          <span className="section-index">05</span>
          <h2 className="section-title">Contact</h2>
        </div>

        <h3 className="contact-big reveal">Feel free<br /><span className="gradient-text">to reach out.</span></h3>

        <div className="contact-list reveal">
          <div className="contact-item">
            <FaEnvelope className="contact-icon" />
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=abhishekys165@gmail.com" target="_blank" rel="noreferrer">
              {email}
            </a>
            <button onClick={handleCopy} className="copy-btn" title="Copy Email" aria-label="Copy email">
              {copied ? <FaCheck /> : <FaRegCopy />}
            </button>
            {copied && <span className="copy-feedback">Copied!</span>}
          </div>

          <div className="contact-item">
            <FaLinkedin className="contact-icon" />
            <a href="https://linkedin.com/in/abhishek-y-s-928515275" target="_blank" rel="noreferrer">
              linkedin.com/in/abhishek-y-s
            </a>
          </div>

          <div className="contact-item">
            <FaGithub className="contact-icon" />
            <a href="https://github.com/ABHI4570165" target="_blank" rel="noreferrer">
              github.com/ABHI4570165
            </a>
          </div>
        </div>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Abhishek Y S</span>
        <a href="#home">Back to top ↑</a>
      </footer>
    </section>
  );
};

export default Contact;
