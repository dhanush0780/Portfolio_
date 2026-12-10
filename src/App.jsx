
import React from "react";
import "./App.css";

const projects = [
  {
    number: "01",
    title: "AI Resume Analyzer",
    category: "AI / Machine Learning",
    description:
      "An AI-powered resume analyzer that allows users to upload their resumes, analyzes their content using AI API integration, and generates an ATS-style score.",
    tech: ["Python", "Flask", "Gemini API", "HTML", "CSS"],
    github: "#",
  },
  {
    number: "02",
    title: "Assignment Tracker",
    category: "Full Stack Development",
    description:
      "A productivity platform that helps students manage assignments, set reminders, and track submission deadlines efficiently.",
    tech: ["React", "Supabase", "JavaScript"],
    github: "https://github.com/dhanush0780/Assignment-Tracker",
  },
  {
    number: "03",
    title: "Subscription Box Management",
    category: "Web Development",
    description:
      "A subscription management platform where users can explore and purchase subscription boxes based on their personal interests.",
    tech: ["React", "Supabase", "JavaScript"],
    github: "#",
  },
  {
    number: "04",
    title: "IPL Ticket Booking",
    category: "Web Development",
    description:
      "A web-based IPL ticket booking platform that allows users to explore matches and book tickets for their favourite teams.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/dhanush0780/IPL-BOOKING-SITE",
  },
  {
    number: "05",
    title: "College Fest Pass Booking",
    category: "Web Development",
    description:
      "A college fest website where users can explore events, view programs, and book passes for college activities.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/dhanush0780/College_fest-",
  },
];

const skills = [
  "Python",
  "Artificial Intelligence",
  "AI API Integration",
  "HTML5",
  "CSS3",
  "JavaScript",
  "React.js",
  "Flask",
  "Supabase",
  "Git & GitHub",
];

function App() {
  return (
    <div className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">
          D<span>.</span>T
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact" className="nav-contact">
            Contact ↗
          </a>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero section" id="home">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              COMPUTER SCIENCE ENGINEERING STUDENT
            </div>

            <p className="hero-intro">Hello, I'm</p>

            <h1>
              Dhanush <span>T.</span>
            </h1>

            <h2>
              Building ideas with <span>AI & Technology.</span>
            </h2>

            <p className="hero-description">
              An aspiring AI/ML Engineer and Full Stack Developer passionate
              about building intelligent applications and solving real-world
              problems through technology.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work ↗
              </a>
              <a href="#contact" className="secondary-btn">
                Get In Touch
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/dhanush0780"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <span>/</span>
              <a href="mailto:Dhanushtd16@gmail.com">Email ↗</a>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <span>PROFILE.EXE</span>
                <span className="live-dot"></span>
              </div>

              <div className="code-symbol">{"</>"}</div>
              <h3>AI / ML</h3>
              <p>Turning concepts into intelligent solutions.</p>

              <div className="visual-bottom">
                <span>PYTHON</span>
                <span>REACT</span>
                <span>AI</span>
              </div>
            </div>

            <div className="floating-tag tag-one">01 — INNOVATE</div>
            <div className="floating-tag tag-two">02 — BUILD</div>
          </div>

          <div className="scroll-indicator">
            <span></span> SCROLL TO EXPLORE
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about-section" id="about">
          <div className="section-heading">
            <span className="section-number">01 / ABOUT ME</span>
            <h2>Curious mind. <span>Creative builder.</span></h2>
          </div>

          <div className="about-grid">
            <div className="about-main">
              <p className="about-lead">
                I'm a Computer Science Engineering student specializing in
                Artificial Intelligence and Machine Learning at Reva
                University, currently pursuing my third semester.
              </p>

              <p className="muted-text">
                I enjoy exploring how technology can solve everyday problems.
                My interests include artificial intelligence, machine
                learning, full-stack development, and integrating AI into
                practical applications.
              </p>

              <p className="muted-text">
                Through my projects, I continuously work on improving my
                development skills, experimenting with new technologies, and
                turning ideas into functional products.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-card">
                <h3>05<span>+</span></h3>
                <p>Projects Built</p>
              </div>
              <div className="stat-card">
                <h3>AI<span>/</span>ML</h3>
                <p>Specialization</p>
              </div>
              <div className="stat-card">
                <h3>03</h3>
                <p>Current Semester</p>
              </div>
            </div>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="section" id="education">
          <div className="section-heading">
            <span className="section-number">02 / EDUCATION</span>
            <h2>My <span>academic journey.</span></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-year">UNDERGRADUATE</span>
                <h3>Reva University</h3>
                <p>
                  B.Tech — Computer Science Engineering
                  <br />
                  Specialization: Artificial Intelligence & Machine Learning
                </p>
                <span className="timeline-status">Currently studying · 3rd Semester</span>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-year">UNDERGRADUATE · FIRST YEAR</span>
                <h3>Jain University</h3>
                <p>Completed first year of undergraduate studies.</p>
              </div>
            </div>

            <div className="timeline-item">
              <span className="timeline-dot"></span>
              <div>
                <span className="timeline-year">HIGHER SECONDARY</span>
                <h3>Narayana Co. — Kasturi Nagar</h3>
                <p>11th and 12th Standard</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <span className="section-number">03 / TECH STACK</span>
            <h2>Technologies I <span>work with.</span></h2>
          </div>

          <p className="muted-text skills-description">
            Tools and technologies I use to build applications and explore
            intelligent solutions.
          </p>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card" key={skill}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{skill}</span>
                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section" id="projects">
          <div className="section-heading">
            <span className="section-number">04 / SELECTED WORK</span>
            <h2>Things I've <span>built.</span></h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="tech-stack">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <div className="project-footer">
                  {project.github !== "#" ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View on GitHub ↗
                    </a>
                  ) : (
                    <span className="private-project">
                      Project details available on request
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section contact-section" id="contact">
          <span className="section-number">05 / GET IN TOUCH</span>

          <h2>
            Have an idea?
            <br />
            Let's <span>build something.</span>
          </h2>

          <p>
            Interested in technology, AI, collaboration, or exciting
            opportunities? Feel free to reach out.
          </p>

          <a
            href="mailto:Dhanushtd16@gmail.com"
            className="primary-btn contact-btn"
          >
            Dhanushtd16@gmail.com ↗
          </a>

          <div className="contact-socials">
            <a
              href="https://github.com/dhanush0780"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
            <a href="mailto:Dhanushtd16@gmail.com">Email ↗</a>
          </div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">D<span>.</span>T</a>
        <p>Designed & Built by Dhanush T © 2026</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
