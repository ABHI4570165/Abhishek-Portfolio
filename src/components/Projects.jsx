
const Projects = () => {
  const projects = [
  {
    id: 1,
    title: "Sales Savvy | Full-Stack E-Commerce Platform ",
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
    description: "This is a frontend-only, fully responsive landing page for Omnifood built with HTML, CSS, and JavaScript that adapts seamlessly to all device sizes. It focuses entirely on the visual interface and layout, meaning no actual backend operations",
    techStack: ["HTML5", "CSS3", "java Script"],
    demo: "https://food-application-mocha.vercel.app/",
    source: "https://github.com/ABHI4570165/Food-Application.git",
    image: "/foodApp.png"
  },
  {
    id: 4,
    title: "Rock Paper Scissor Game",
    description: "A web-based Rock-Paper-Scissors game that allows users to play against the computer. The game features a simple and intuitive interface, score tracking, and responsive design for an engaging user experience.",
    techStack: ["HTML5", "CSS3", "java Script"],
    demo: "https://rock-paper-scissor-six-vert.vercel.app/",
    source: "https://github.com/ABHI4570165/rock-paper-scissor.git",
    image: "/rock-paper-scissor.png"
  }
];

  return (
    <section id="projects" className="container">
      <h2 className="section-title">PROJECTS</h2>
      
      <div className="projects-container">
        {projects.map((project) => (
          <div key={project.id} className="project-card">
            
            <img 
              src={project.image} 
              className="project-image" 
              alt={project.title} 
            />
            
            <h3>{project.title}</h3>

            <p className="project-desc">
              {project.description}
            </p>
            
            {/* Tech Stack Tags */}
            <div className="project-tags">
              {project.techStack?.map((t, i) => (
                <span key={i} className="tag">{t}</span>
              ))}
            </div>
            
            {/* Buttons */}
            <div className="project-btn-row">
              <a 
                href={project.demo} 
                target="_blank" 
                rel="noreferrer" 
                className="small-btn"
              >
                Live Demo
              </a>
              <a 
                href={project.source} 
                target="_blank" 
                rel="noreferrer" 
                className="small-btn"
              >
                Source Code
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;