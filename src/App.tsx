import { useState } from "react";
import {
  ArrowUpRight, BriefcaseBusiness, Check, Code2, Download, Github,
  Linkedin, Mail, Menu, Server, X, MapPin, Database, Cloud, Layers3,
  ShieldCheck, Workflow, Brain, Atom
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
    description: "A full-stack e-commerce platform designed for a construction-materials business. The application brings product discovery, customer purchasing journeys and day-to-day administration into one system.",
    stack: ["React", "TypeScript", "Java", "Spring Boot", "MySQL", "JWT", "Flyway"],
    highlights: ["Customer registration, sign-in and role-based access", "Product, category and inventory administration", "Shopping cart, checkout and order management", "Product reviews, customer enquiries and shipment updates"],
    status: "Independent project"
  },
  {
    number: "02",
    name: "Enterprise API Modernization",
    type: "Professional engineering experience",
    description: "Enterprise application engineering focused on modernizing service integrations and maintaining reliable Java-based applications. Work includes migration from legacy SOAP services towards REST APIs, platform upgrades and application-quality improvements.",
    stack: ["Java", "Spring Boot", "REST", "SOAP", "Microservices", "MySQL", "Postman"],
    highlights: ["SOAP-to-REST API migration and integration support", "Java 17 to Java 25 and Spring Boot framework upgrade activities", "Security vulnerability and code-quality remediation", "API validation and integration testing"],
    status: "Professional experience"
  },
  {
    number: "03",
    name: "Time Series Analysis",
    type: "Data analysis & forecasting",
    description: "An analytical project exploring time-series data, identifying patterns and applying statistical forecasting approaches to understand trends and generate predictions.",
    stack: ["Python", "Time Series", "ARIMA", "SARIMAX"],
    highlights: ["Time-series data exploration and preparation", "ARIMA and SARIMAX forecasting experiments", "Model comparison and result analysis"],
    status: "Academic / learning project"
  }
];

const experience = [
  "Develop and maintain Java-based enterprise applications, contributing to reliable backend functionality.",
  "Contribute to service modernization, including migration from legacy SOAP integrations towards REST-based APIs.",
  "Work on Java and Spring Boot version upgrades, compatibility changes and application modernization.",
  "Resolve security vulnerabilities and code-quality findings while following established engineering practices.",
  "Validate APIs and support integration testing using tools such as Postman."
];

const learning = [
  {
    title: "Artificial Intelligence",
    icon: <Brain size={23} />,
    description: "Building foundational knowledge of AI concepts, generative AI capabilities and practical use cases. Currently strengthening understanding while preparing for the AWS AI Practitioner certification."
  },
  {
    title: "AWS Cloud",
    icon: <Cloud size={23} />,
    description: "Learning core cloud concepts, AWS services, security, architecture and cloud value propositions, with a focus on understanding how to design and run scalable applications."
  },
  {
    title: "React & Frontend Development",
    icon: <Atom size={23} />,
    description: "Continuously improving React and TypeScript skills by building responsive interfaces, reusable components, application state flows and API integrations."
  }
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
          {["About", "Skills", "Experience", "Projects", "Learning", "Contact"].map((item) =>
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
            <p className="hero-description">Software Engineer at HCLTech with hands-on experience in Java, Spring Boot, REST APIs and enterprise application modernization. I build backend services, work across system integrations and develop full-stack applications, with a strong interest in clean code, dependable systems and continuous learning.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View selected work <ArrowUpRight size={17} /></a>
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
            <div className="floating-card card-code"><Code2 size={17} /><span>Java engineering</span></div>
            <div className="floating-card card-api"><Server size={17} /><span>API development</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeading label="A LITTLE ABOUT ME" title="Engineering with purpose." />
          <div className="about-grid">
            <div className="about-photo"><img src="/about-img.jpg" alt="Praveen K" /></div>
            <div className="about-copy">
              <p className="lead">I’m a Software Engineer focused on building backend services, modernizing APIs and developing practical web applications.</p>
              <p>At HCLTech, I contribute to enterprise Java application development and maintenance, SOAP-to-REST migration activities, Java and Spring Boot upgrades, security remediation and API integration testing. This experience has helped me understand how to improve existing systems while maintaining reliability and quality.</p>
              <p>Outside my professional role, I independently develop full-stack applications using React, TypeScript, Java, Spring Boot and MySQL. I hold a degree in Computer Science from Vels University and continue to expand my skills in cloud computing, AI and frontend engineering.</p>
              <div className="about-facts">
                <div><MapPin size={17} /><span>Chennai, India</span></div>
                <div><BriefcaseBusiness size={17} /><span>Software Engineer · HCLTech</span></div>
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
            <p className="experience-intro">Contributing to enterprise software development and modernization, with a focus on Java technologies, API integrations and application quality.</p>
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
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block" id="learning">
          <SectionHeading label="CONTINUOUS LEARNING" title="Growing with every project." />
          <div className="learning-grid">
            {learning.map((item) => <article className="learning-panel" key={item.title}>
              <div className="learning-icon">{item.icon}</div>
              <div><h3>{item.title}</h3><p>{item.description}</p></div>
            </article>)}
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
