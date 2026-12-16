import { useState } from 'react'
import {
  ArrowUpRight, Linkedin, Mail, Download, Menu, X,
  Code2, Database, Server, Layers, BriefcaseBusiness, GraduationCap,
  Terminal, Sparkles
} from 'lucide-react'

const profile = {
  name: 'Kothola Ganesh',
  role: 'Software Engineer',
  location: 'Bangalore, India',
  phone: '+91 7093135422',
  email: 'krishnaganesha30@gmail.com',
  linkedin: 'https://www.linkedin.com/in/kothola-ganesh-820a78171',
  github:'https://github.com/kotholaganesh',
  experience: '5+',
  summary: 'Results-driven Software Engineer with 5+ years of hands-on experience in designing, developing, and deploying high-performance web applications using Java, Spring Boot, Microservices, and front-end frameworks. Experienced in scalable systems, Redis optimization, automation testing, CI/CD, Agile/Scrum, and production support.'
}

const skills = [
  { group: 'Backend', icon: Server, items: ['Java 8v/11v/17v', 'Spring Boot', 'REST APIs', 'Microservices'] },
  { group: 'Frontend', icon: Layers, items: ['ReactJS', 'JavaScript', 'JSF', 'HTML', 'CSS', 'XHTML'] },
  { group: 'Database & Data', icon: Database, items: ['MySQL', 'Oracle', 'MongoDB', 'Redis', 'Native SQL', 'Data Structures'] },
  { group: 'Tools & Practices', icon: Code2, items: ['Agentic/Gen AI','Selenium', 'TestNG', 'Github/Jenkins', 'Maven/Gradle', 'SonarQube', 'Agile Scrum'] },
]

const projects = [
  {
    number: '01',
    name: 'Enterprise Correction',
    type: 'FedEx Shipment Platform',
    description: 'Built enterprise applications to manage error shipments, automate correction and rating processes, and improve shipment accuracy and revenue.',
    stack: ['Java', 'Spring Boot', 'Microservices', 'Redis', 'ActiveMQ'],
  },
  {
    number: '02',
    name: 'Benefit Group Entity',
    type: 'Healthcare Data Pipeline',
    description: 'Developed Java and Spring Boot modules for ETL processing from CBM ATR tables to a MongoDB Data Lake, including recon, routing, carrier lock, and downstream modules.',
    stack: ['Java', 'Spring Boot', 'MongoDB', 'REST APIs', 'ETL'],
  },
  {
    number: '03',
    name: 'Automation & RAG',
    type: 'Testing & AI Solutions',
    description: 'Delivered CI-integrated Selenium/TestNG regression suites and a Spring AI RAG application for faster, context-aware information retrieval.',
    stack: ['Selenium', 'TestNG', 'Jenkins', 'Spring AI', 'LLMs'],
  }
]

const experience = [
  {
    role: 'Full Stack Developer',
    company: 'FedEx ACC, Hyderabad',
    period: 'August 2023 – August 2025 ',
    points: [
      'Developed shipment error correction and rating applications that improved shipment accuracy and revenue.',
      'Built modular Spring Boot microservices and integrated ActiveMQ Artemis for asynchronous messaging.',
      'Implemented Redis caching and distributed locking to improve processing performance and data consistency.',
      'Built role-based XHTML and JavaScript interfaces for Supervisor, Basic, and Read-Only FedEx operations.',
      'Led backend modules for User Administration, Dashboards, and real-time reporting.',
      'Automated daily Selenium/TestNG regression and production health checks through Jenkins pipelines.',
      'Delivered a Spring AI RAG application and participated in Agile Scrum, PI/PE ceremonies, demos, and support.'
    ]
  },
  {
    role: 'Programmer Analyst',
    company: 'Cognizant, Chennai',
    period: 'February 2021 – July 2023',
    points: [
      'Built Java and Spring Boot modules for healthcare ETL flows from CBM ATR tables to MongoDB Data Lake.',
      'Developed Transform, Recon, OTL, Error Collection, Downstream, Carrier Lock, Router, and REST modules.',
      'Resolved production defects on the Truprovider healthcare claims platform and improved reliability.',
      'Automated report generation, streamlined client communication, and strengthened test coverage with SonarQube.'
    ]
  }
]

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  const navItems = [
    ['About', '#about'], ['Skills', '#skills'], ['Experience', '#experience'],
    ['Projects', '#projects'], ['Contact', '#contact']
  ]

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">KG</span><span>{profile.name}</span></a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={closeMenu}>{label}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse" /> OPEN TO GREAT OPPORTUNITIES</div>
            <p className="hero-kicker">Hello, I'm</p>
            <h1>{profile.name}<br /><span> {profile.role}</span></h1>
            <p className="hero-description">{profile.summary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href="/resume.pdf" download><Download size={16} /> Download resume</a>
            </div>
            <div className="social-links">
              <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
              <a href={profile.github} target="_blank" rel="noreferrer"><Code2 size={18} /> GitHub</a>
              <a href={`mailto:${profile.email}`}><Mail size={18} /> Email</a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="code-card">
              <div className="code-top"><div className="window-dots"><i /><i /><i /></div><span>developer.java</span><Terminal size={15} /></div>
              <pre><code><span className="code-purple">public class</span> <span className="code-yellow">Developer</span> {'{'}{'\n'}
  <span className="code-purple">private final</span> String focus = <span className="code-green">"Building"</span>;{'\n'}
  <span className="code-purple">private final</span> String stack = {'{'}{'\n'}
    <span className="code-green">"Java"</span>, <span className="code-green">"Spring Boot"</span>,{'\n'}
    <span className="code-green">"Microservices"</span>, <span className="code-green">"Redis"</span>{'\n'}
  {'}'};{'\n\n'}
  <span className="code-purple">public</span> String create() {'{'}{'\n'}
    <span className="code-purple">return</span> <span className="code-green">"Impactful software."</span>;{'\n'}
  {'}'}{'\n'}{'}'}</code></pre>
              <div className="code-footer"><span><span className="pulse" /> Available for collaboration</span><span>● Java</span></div>
            </div>
            <div className="floating-chip chip-top"><Sparkles size={15} /> Clean code. Real impact.</div>
            <div className="floating-chip chip-bottom"><span className="chip-number">{profile.experience}</span><span>Years of<br />experience</span></div>
          </div>
          <a className="scroll-cue" href="#about">SCROLL TO EXPLORE <span /></a>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionHeading eyebrow="01 / ABOUT ME" title="A little about my journey" text="A developer focused on building useful, dependable digital experiences." />
          <div className="about-grid">
            <div className="about-copy">
              <h3>Turning complex problems into <span>simple solutions.</span></h3>
              <p>{profile.summary}</p>
              <p>My approach combines thoughtful backend engineering, practical frontend development, and continuous learning. I value readable code, collaboration, and software that solves real problems.</p>
              <a className="text-link" href={`mailto:${profile.email}`}>Get in touch <ArrowUpRight size={16} /></a>
            </div>
            <div className="stats-grid">
              <div className="stat-card"><strong>{profile.experience}</strong><span>Years experience</span></div>
              <div className="stat-card"><strong>Full</strong><span>Stack development</span></div>
              <div className="stat-card"><strong>API</strong><span>Backend engineering</span></div>
              <div className="stat-card"><strong>∞</strong><span>Curiosity to learn</span></div>
            </div>
          </div>
        </section>

        <section className="section-wrap" id="skills">
          <SectionHeading eyebrow="02 / TOOLKIT" title="Technologies I work with" text="The tools and technologies I use to design, develop, and deliver applications." />
          <div className="skills-grid">
            {skills.map(({ group, icon: Icon, items }) => <article className="skill-card" key={group}>
              <div className="skill-icon"><Icon size={21} /></div><h3>{group}</h3>
              <div className="tag-list">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap" id="experience">
          <SectionHeading eyebrow="03 / EXPERIENCE" title="Where I've made an impact" text="Enterprise delivery across logistics and healthcare, from backend platforms to automated testing." />
          <div className="timeline">
            {experience.map((job, index) => <article className="timeline-item" key={job.company}>
              <div className="timeline-marker"><BriefcaseBusiness size={17} /></div>
              <div className="timeline-content">
                <div className="experience-top"><div><h3>{job.role}</h3><p className="company">{job.company}</p></div><span className="period">{job.period}</span></div>
                <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              </div>
            </article>)}
          </div>
          <div className="education-note"><GraduationCap size={19} /><span><strong>Education</strong> — B.Tech in Computer Science and Engineering, Sri Krishna Deva Raya University, 2016–2020 · 71%<br />Intermediate (MPC), Sri Krishna Reddy Siddhartha Jr. College · 95%</span></div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="04 / SELECTED WORK" title="Projects & impact" text="Real enterprise work spanning shipment correction, healthcare data pipelines, automation, and AI." />
          <div className="projects-grid">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-top"><span className="project-number">{project.number}</span><span className="project-type">{project.type}</span></div>
              <div className="project-art"><div className="project-art-inner"><Code2 size={36} /><span>{project.name}</span></div></div>
              <h3>{project.name}</h3><p>{project.description}</p>
              <div className="tag-list">{project.stack.map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
              <div className="project-links"><span>Enterprise project</span></div>
            </article>)}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="05 / CONTACT" title="Have a project in mind?" text="I'm always happy to connect with developers, teams, and people building interesting things." />
            <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email} <ArrowUpRight size={24} /></a>
            <div className="contact-bottom">
              <span><span className="pulse" /> Based in {profile.location}</span>
              <div className="social-links"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /></a></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">KG</span>{profile.name}</a><span>Designed & built with care · {new Date().getFullYear()}</span><a href="#home">Back to top ↑</a></footer>
    </>
  )
}

export default App
