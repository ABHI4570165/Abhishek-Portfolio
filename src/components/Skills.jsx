import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaGitAlt, FaGithub, FaDatabase, FaLinux } from "react-icons/fa";
import {
  SiBootstrap, SiMysql, SiPostman, SiVercel, SiEclipseide, SiTypescript, SiNextdotjs, SiTailwindcss,
  SiNodedotjs, SiExpress, SiNestjs, SiSocketdotio, SiWebrtc, SiMongodb, SiPostgresql, SiRedis, SiPrisma,
  SiDocker, SiGithubactions, SiJest,
} from "react-icons/si";
import { BiLogoSpringBoot } from "react-icons/bi";
import { VscVscode } from "react-icons/vsc";
import Tilt from "./Tilt";

// Each skill is laid out as an element of a "periodic table"
const skillsData = [
  {
    title: "Frontend",
    group: "fe",
    items: [
      { symbol: "Ht", name: "HTML5", icon: <FaHtml5 /> },
      { symbol: "Cs", name: "CSS3", icon: <FaCss3Alt /> },
      { symbol: "Js", name: "JavaScript", icon: <FaJs /> },
      { symbol: "Ts", name: "TypeScript", icon: <SiTypescript /> },
      { symbol: "Re", name: "React.js", icon: <FaReact /> },
      { symbol: "Nx", name: "Next.js", icon: <SiNextdotjs /> },
      { symbol: "Tw", name: "Tailwind CSS", icon: <SiTailwindcss /> },
      { symbol: "Bs", name: "Bootstrap", icon: <SiBootstrap /> },
    ]
  },
  {
    title: "Backend",
    group: "be",
    items: [
      { symbol: "Ja", name: "Java", icon: <FaJava /> },
      { symbol: "Cj", name: "Core Java", icon: <FaJava /> },
      { symbol: "Je", name: "J2EE", icon: <BiLogoSpringBoot /> },
      { symbol: "Sb", name: "Spring Boot", icon: <BiLogoSpringBoot /> },
      { symbol: "No", name: "Node.js", icon: <SiNodedotjs /> },
      { symbol: "Ex", name: "Express", icon: <SiExpress /> },
      { symbol: "Ns", name: "NestJS", icon: <SiNestjs /> },
      { symbol: "Io", name: "Socket.IO", icon: <SiSocketdotio /> },
      { symbol: "Wr", name: "WebRTC", icon: <SiWebrtc /> },
    ]
  },
  {
    title: "Data",
    group: "db",
    items: [
      { symbol: "My", name: "MySQL", icon: <SiMysql /> },
      { symbol: "Mg", name: "MongoDB", icon: <SiMongodb /> },
      { symbol: "Pg", name: "PostgreSQL", icon: <SiPostgresql /> },
      { symbol: "Rd", name: "Redis", icon: <SiRedis /> },
      { symbol: "Pr", name: "Prisma", icon: <SiPrisma /> },
      { symbol: "Jd", name: "JDBC", icon: <FaDatabase /> },
      { symbol: "Sq", name: "SQL", icon: <FaDatabase /> },
    ]
  },
  {
    title: "Tools & DevOps",
    group: "tl",
    items: [
      { symbol: "Gt", name: "Git", icon: <FaGitAlt /> },
      { symbol: "Gh", name: "GitHub", icon: <FaGithub /> },
      { symbol: "Dk", name: "Docker", icon: <SiDocker /> },
      { symbol: "Ga", name: "GitHub Actions", icon: <SiGithubactions /> },
      { symbol: "Lx", name: "Linux", icon: <FaLinux /> },
      { symbol: "Jt", name: "Jest", icon: <SiJest /> },
      { symbol: "Vs", name: "VS Code", icon: <VscVscode /> },
      { symbol: "Pm", name: "Postman", icon: <SiPostman /> },
      { symbol: "Vc", name: "Vercel", icon: <SiVercel /> },
      { symbol: "Ec", name: "Eclipse", icon: <SiEclipseide /> },
    ]
  }
];

// Give every skill a running "atomic number" across all categories
let counter = 0;
skillsData.forEach((c) => c.items.forEach((s) => { s.atomic = ++counter; }));

const Skills = () => {

  return (
    <section id="skills" className="skills container">
      <div className="section-head reveal">
        <span className="section-index">03</span>
        <h2 className="section-title">Periodic Table of Skills</h2>
      </div>

      <div className="ptable">
        {skillsData.map((category) => (
          <div key={category.title} className="ptable-row reveal">
            <div className="ptable-label">
              <span className={`legend-swatch ${category.group}`} />
              {category.title}
            </div>
            <div className="ptable-cells">
              {category.items.map((skill) => {
                return (
                  <Tilt key={skill.name} className={`element ${category.group}`} max={18}>
                    <span className="el-num">{skill.atomic}</span>
                    <span className="el-icon">{skill.icon}</span>
                    <span className="el-symbol">{skill.symbol}</span>
                    <span className="el-name">{skill.name}</span>
                  </Tilt>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
