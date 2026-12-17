import { useEffect, useRef, useState } from 'react';
import Tilt from './Tilt';

const projects = [
  {
    id: 1,
    title: "Sales Savvy | Full-Stack E-Commerce Platform",
    description: "Developed a secure full-stack e-commerce platform using Spring Boot and MySQL, featuring role-based access, Google OAuth 2.0 authentication, and Razorpay payment integration. The responsive UI supports comprehensive product catalog management, real-time cart updates, and detailed user order tracking.",
    techStack: ["React 19", "Spring Boot 4", "MySQL", "Razorpay API", "Google OAuth 2.0"],
    demo: "https://drive.google.com/file/d/1roneNT5C9ZPWC9NEDGJydSZcoVa8tJ8R/view?usp=drivesdk",
    source: "https://github.com/ABHI4570165/Sales-Savvy.git",
    image: "/Sales.png"
  },
  {
    id: 2,
    title: "Smart Conference Hall Booking System",
    description: "A full-featured conference hall booking system built with React.js, Tailwind CSS, Context API & LocalStorage. Role-based auth, smart conflict detection, admin dashboard & analytics — no backend required.",
    techStack: ["React.js", "React Router DOM", "Context API", "Tailwind CSS", "PostCSS", "LocalStorage", "Lucide React"],
    demo: "https://conference-hall-booking-system-abhi.vercel.app/",
    source: "https://github.com/ABHI4570165/Conference-Hall-Booking-System",
    image: "/Conference.png"
  },
  {
    id: 3,
    title: "Food App",
    description: "This is a frontend-only, fully responsive landing page for Omnifood built with HTML, CSS, and JavaScript that adapts seamlessly to all device sizes. It focuses entirely on the visual interface and layout, meaning no actual backend operations.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://food-application-mocha.vercel.app/",
    source: "https://github.com/ABHI4570165/Food-Application.git",
    image: "/foodApp.png"
  },
  {
    id: 4,
    title: "Rock Paper Scissor Game",
    description: "A web-based Rock-Paper-Scissors game that allows users to play against the computer. The game features a simple and intuitive interface, score tracking, and responsive design for an engaging user experience.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://rock-paper-scissor-six-vert.vercel.app/",
    source: "https://github.com/ABHI4570165/rock-paper-scissor.git",
    image: "/rock-paper-scissor.png"
  }
];

// Vertical scroll drives a sideways-moving track (desktop).
// On small screens the track becomes a normal swipeable row.
const Projects = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const [offset, setOffset] = useState(0);
  const [height, setHeight] = useState('auto');

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');

    const measure = () => {
      if (!desktop.matches || !trackRef.current) {
        setHeight('auto');
        setOffset(0);
        return;
      }
      const distance = trackRef.current.scrollWidth - window.innerWidth;
      setHeight(`${window.innerHeight + distance}px`);
    };

    const onScroll = () => {
      if (!desktop.matches || !sectionRef.current || !trackRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const distance = trackRef.current.scrollWidth - window.innerWidth;
      const progress = Math.min(Math.max(-rect.top, 0), distance);
      setOffset(progress);
    };

    measure();
    onScroll();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="projects" className="projects" ref={sectionRef} style={{ height }}>
      <div className="projects-sticky">
        <div className="projects-track" ref={trackRef} style={{ transform: `translateX(${-offset}px)` }}>

          <div className="projects-intro">
            <span className="section-index">04</span>
            <h2 className="section-title">Side Projects</h2>
            <p>Scroll to explore →</p>
          </div>

          {projects.map((project, i) => (
            <Tilt as="article" key={project.id} className="project-card" max={8}>
              <span className="project-num">{String(i + 1).padStart(2, '0')}</span>
              <div className="project-image-wrap">
                <img src={project.image} className="project-image" alt={project.title} />
              </div>
              <h3>{project.title}</h3>
              <p className="project-desc">{project.description}</p>
              <div className="project-tags">
                {project.techStack.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
              <div className="project-btn-row">
                <a href={project.demo} target="_blank" rel="noreferrer" className="small-btn solid">Live Demo</a>
                <a href={project.source} target="_blank" rel="noreferrer" className="small-btn">Source Code</a>
              </div>
            </Tilt>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
