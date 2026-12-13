import { useState } from "react";
import {
  ArrowDown, ArrowUpRight, BriefcaseBusiness, Check, Code2, Download,
  ExternalLink, Github, Linkedin, Mail, Menu, Server, X, MapPin,
  Database, Cloud, Layers3, ShieldCheck, Workflow
} from "lucide-react";

const skills = [
  { title: "Programming", items: ["Java", "JavaScript", "TypeScript"] },
  { title: "Backend & APIs", items: ["Spring Boot", "Spring Security", "Spring Data JPA", "REST APIs", "Microservices"] },
  { title: "Frontend", items: ["React", "HTML5", "CSS3"] },
  { title: "Database", items: ["MySQL", "SQL", "Flyway"] },
  { title: "Testing & Quality", items: ["JUnit", "Postman", "Integration Testing", "SonarQube"] },
  { title: "Tools & Platforms", items: ["Git", "GitLab CI/CD", "Gradle", "Docker", "OpenShift", "Kibana", "Datadog", "Kafka"] }
];

const projects = [
  {
    number: "01",
    name: "Sivam Groups",
    type: "Full-stack e-commerce platform",
    description: "A construction-materials commerce platform with customer shopping flows and an administration portal. Built with a React and TypeScript frontend and a Spring Boot backend.",
    stack: ["React", "TypeScript", "Java", "Spring Boot", "MySQL", "JWT", "Flyway"],
    highlights: ["Customer authentication and role-based access", "Product, category and inventory management", "Cart, checkout and order workflows", "Reviews, enquiries and shipment updates"],
    status: "Development project",
    link: "https://github.com/akp2praveen/Sivam-groups"
  },
  {
    number: "02",
    name: "Enterprise API Modernization",
    type: "Professional engineering experience",
    description: "Enterprise application modernization work involving API migration, Java and Spring Boot upgrades, vulnerability remediation and integration validation. Details are intentionally generalized to protect employer and client confidentiality.",
    stack: ["Java", "Spring Boot", "REST", "SOAP", "Microservices", "MySQL", "Postman"],
    highlights: ["SOAP-to-REST migration activities", "Java and Spring Boot version modernization", "Security and dependency remediation", "API and integration testing"],
    status: "Professional experience",
    link: "https://www.hcltech.com/"
  },
  {
    number: "03",
    name: "Time Series Analysis",
    type: "Data analysis project",
    description: "A forecasting project exploring time-series techniques for trend analysis and prediction.",
    stack: ["Python", "Time Series", "ARIMA", "SARIMAX"],
    highlights: ["Time-series data exploration", "Forecasting model experimentation", "Model comparison and analysis"],
    status: "Academic / learning project",
    link: "https://github.com/akp2praveen/TimeSeriesAnalysis"
  }
];

const experience = [
  "Contribute to Java-based application development and maintenance in an enterprise environment.",
  "Work on API modernization and migration activities involving SOAP and REST services.",
  "Support Java and Spring Boot framework upgrades and compatibility improvements.",
  "Address security vulnerabilities and code-quality findings.",
  "Perform API validation and integration testing using tools such as Postman."
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>PK<span>.</span></a>
        <button className="menu-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {["About", "Skills", "Experience", "Projects", "Contact"].map((item) =>
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          )}
          <a className="nav-resume" href="/PRAVEEN%20K_resume_May.pdf" target="_blank" rel="noreferrer">Resume <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER · CHENNAI, INDIA</div>
            <p className="hero-greeting">Hello, I'm</p>
            <h1>Praveen <span>K.</span></h1>
            <h2>Building reliable software<br /><span className="gradient-text">from APIs to applications.</span></h2>
            <p className="hero-description">Software Engineer focused on Java, Spring Boot, REST APIs and full-stack application development. I enjoy solving practical engineering problems and turning ideas into dependable software.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-quiet" href="/PRAVEEN%20K_resume_May.pdf" target="_blank" rel="noreferrer"><Download size={17} /> View resume</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/akp2praveen" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://www.linkedin.com/in/praveen-k-7049321a9/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="mailto:akp2praveen@gmail.com" aria-label="Email"><Mail /></a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-frame"><img src="/pic_coat.jpg" alt="Portrait of Praveen K" /></div>
            <div className="floating-card card-code"><Code2 size={17} /><span>Clean code</span></div>
            <div className="floating-card card-api"><Server size={17} /><span>API development</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </div>
          <a className="scroll-cue" href="#about"><ArrowDown size={15} /> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading label="A LITTLE ABOUT ME" title="Engineering with purpose." />
          <div className="about-grid">
            <div className="about-photo"><img src="/about-img.jpg" alt="Praveen K" /></div>
            <div className="about-copy">
              <p className="lead">I’m a software engineer who enjoys building backend services, integrating systems and creating useful web applications.</p>
              <p>My professional work has exposed me to enterprise application maintenance, API modernization, framework upgrades and integration testing. Alongside that experience, I build independent projects to strengthen my end-to-end product development skills.</p>
              <p>I graduated in Computer Science from Vels University and continue to learn across backend engineering, cloud technologies and modern frontend development.</p>
              <div className="about-facts">
                <div><MapPin size={17} /><span>Chennai, India</span></div>
                <div><BriefcaseBusiness size={17} /><span>Software Engineer at HCLTech</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section-block section-tinted" id="skills">
          <div className="section-wrap">
            <SectionHeading label="MY TOOLKIT" title="Technologies I work with." />
            <div className="skills-grid">
              {skills.map((group, index) => <article className="skill-card" key={group.title}>
                <div className="skill-icon">{[<Code2 />, <Server />, <Layers3 />, <Database />, <ShieldCheck />, <Cloud />][index]}</div>
                <h3>{group.title}</h3>
                <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="experience">
          <SectionHeading label="CAREER JOURNEY" title="Professional experience." />
          <article className="experience-card">
            <div className="experience-top">
              <div><span className="timeline-label">NOV 2024 — PRESENT</span><h3>Software Engineer</h3><p className="company">HCLTech · Chennai, India</p></div>
              <div className="company-mark">HCL<span>Tech</span></div>
            </div>
            <p className="experience-intro">Working on enterprise software development and modernization, with a focus on Java technologies, APIs and application quality.</p>
            <ul className="check-list">{experience.map((item) => <li key={item}><Check size={16} />{item}</li>)}</ul>
            <p className="confidential-note">Project details are summarized at a high level to respect employer and client confidentiality.</p>
          </article>
        </section>

        <section className="section-block section-tinted" id="projects">
          <div className="section-wrap">
            <SectionHeading label="SELECTED WORK" title="Projects & engineering work." />
            <div className="projects-grid">
              {projects.map((project) => <article className="project-card" key={project.number}>
                <div className="project-topline"><span>{project.number} / 03</span><span className="project-status">{project.status}</span></div>
                <div className="project-symbol">{project.number === "01" ? <Workflow /> : project.number === "02" ? <Server /> : <Database />}</div>
                <p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
                <div className="project-highlights">{project.highlights.map((item) => <span key={item}><Check size={14} />{item}</span>)}</div>
                <div className="project-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                <a className="project-link" href={project.link} target="_blank" rel="noreferrer">Explore project <ExternalLink size={16} /></a>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="learning">
          <SectionHeading label="CONTINUOUS LEARNING" title="Always building, always learning." />
          <div className="learning-panel">
            <div className="learning-icon"><Cloud size={25} /></div>
            <div><h3>Cloud & AI fundamentals</h3><p>Continuing to strengthen my knowledge of AWS cloud concepts and practical AI technologies. Certifications will be listed here once completed.</p></div>
          </div>
        </section>

        <section className="section-wrap contact-section section-block" id="contact">
          <SectionHeading label="LET'S CONNECT" title="Have a project or opportunity?" />
          <p className="contact-intro">I'm interested in connecting with engineering teams, discussing software projects and exploring opportunities to build meaningful products.</p>
          <div className="contact-actions">
            <a className="button button-primary" href="mailto:akp2praveen@gmail.com">Get in touch <Mail size={17} /></a>
            <a className="button button-outline" href="https://www.linkedin.com/in/praveen-k-7049321a9/" target="_blank" rel="noreferrer">Connect on LinkedIn <ArrowUpRight size={17} /></a>
          </div>
          <div className="contact-social"><a href="https://github.com/akp2praveen" target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a><a href="https://www.linkedin.com/in/praveen-k-7049321a9/" target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a><a href="mailto:akp2praveen@gmail.com"><Mail size={17} /> Email</a></div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home">PK<span>.</span></a><p>Designed & built by Praveen K · © {new Date().getFullYear()}</p><a href="#home" className="back-top" aria-label="Back to top"><ArrowUpRight size={18} /></a></footer>
    </>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return <div className="section-heading"><p>{label}</p><h2>{title}</h2></div>;
}

export default App;