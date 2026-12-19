import { useEffect, useState } from 'react';
import {
  profile,
  experience,
  projects,
  awsSkills,
  devopsTools,
  certifications,
  education,
} from './data/portfolioData';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact', isCta: true },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const sections = document.querySelectorAll('main section[id]');
    const onScroll = () => {
      const scrollPos = window.scrollY + 120;
      let current = 'about';
      sections.forEach((section) => {
        if (section.offsetTop <= scrollPos) {
          current = section.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div className="bg-grid" aria-hidden="true" />
      <div className="bg-glow bg-glow-1" aria-hidden="true" />
      <div className="bg-glow bg-glow-2" aria-hidden="true" />

      <header className="site-header" id="top">
        <div className="container nav-container">
          <a href="#top" className="brand">
            <span className="brand-prompt">&gt;_</span>
            <span className="brand-name">shaima</span>
            <span className="brand-cursor" />
          </a>

          <button
            className="nav-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>

          <nav className={`nav-links ${menuOpen ? 'open' : ''}`}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${item.isCta ? 'nav-cta' : ''} ${
                  activeSection === item.id ? 'active' : ''
                }`.trim()}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section className="hero" id="about">
          <div className="container hero-grid">
            <div className="hero-content reveal">
              <div className="status-pill">
                <span className="status-dot" />
                <span>{profile.status}</span>
              </div>

              <h1 className="hero-title">
                Hi, I&apos;m <span className="text-gradient">{profile.name}</span>.
                <span className="hero-subtitle">{profile.role}</span>
              </h1>

              <p className="hero-description">{profile.summary}</p>

              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  <span>View Projects</span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>GitHub</span>
                </a>

                <a href={`mailto:${profile.email}`} className="btn btn-ghost">
                  <span>Email Me</span>
                </a>
              </div>

              <div className="hero-meta">
                <div className="meta-item">
                  <span className="meta-label">Location</span>
                  <span className="meta-value">{profile.location}</span>
                </div>
                <div className="meta-item">
                  <span className="meta-label">Focus</span>
                  <span className="meta-value">{profile.focus}</span>
                </div>
              </div>
            </div>

            <div className="hero-terminal reveal">
              <div className="terminal-card">
                <div className="terminal-header">
                  <div className="terminal-dots">
                    <span className="dot red" />
                    <span className="dot yellow" />
                    <span className="dot green" />
                  </div>
                  <span className="terminal-title">shaima@aws-devops:~</span>
                </div>
                <div className="terminal-body">
                  <div className="term-line">
                    <span className="prompt">$</span> whoami
                  </div>
                  <div className="term-output">shaima — AWS DevOps Engineer</div>
                  <div className="term-line">
                    <span className="prompt">$</span> cat stack.yaml
                  </div>
                  <div className="term-output code-block">
                    <span className="key">cloud:</span> [EC2, S3, VPC, IAM, RDS, ECS, Lambda]
                    {'\n'}
                    <span className="key">iac:</span> [Terraform, Ansible, CloudFormation]
                    {'\n'}
                    <span className="key">cicd:</span> [Jenkins, GitHub Actions, Docker, Maven]
                    {'\n'}
                    <span className="key">orchestration:</span> [Kubernetes, Elastic Beanstalk]
                    {'\n'}
                    <span className="key">observability:</span> [CloudWatch, Prometheus, Grafana]
                  </div>
                  <div className="term-line">
                    <span className="prompt">$</span> terraform apply -auto-approve
                  </div>
                  <div className="term-output success">
                    Apply complete! Infrastructure ready &amp; monitored.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section className="section" id="experience">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">01 / Experience</span>
              <h2 className="section-title">Professional Experience</h2>
            </div>

            <div className="timeline">
              {experience.map((item) => (
                <article className="timeline-item reveal" key={item.title}>
                  <div className="timeline-marker" />
                  <div className="card experience-card">
                    <div className="card-top">
                      <div>
                        <h3 className="card-title">{item.title}</h3>
                        <p className="card-company">{item.company}</p>
                      </div>
                      <span className="date-badge">{item.period}</span>
                    </div>
                    <ul className="bullet-list">
                      {item.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section className="section" id="projects">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">02 / Projects</span>
              <h2 className="section-title">Featured Cloud &amp; DevOps Projects</h2>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="card project-card reveal" key={project.title}>
                  <div className="project-top">
                    <span className="project-type">{project.type}</span>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="icon-link"
                      aria-label="View on GitHub"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" y1="14" x2="21" y2="3" />
                      </svg>
                    </a>
                  </div>
                  <h3 className="card-title">{project.title}</h3>
                  <ul className="bullet-list">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span className="tech-tag" key={tag}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="section" id="skills">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">03 / Technical Stack</span>
              <h2 className="section-title">Skills &amp; Certifications</h2>
            </div>

            <div className="skills-grid">
              <div className="card skill-card reveal">
                <h3 className="skill-heading">Amazon Web Services</h3>
                <div className="pill-group">
                  {awsSkills.map((skill) => (
                    <span className="skill-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card skill-card reveal">
                <h3 className="skill-heading">DevOps &amp; Automation Tools</h3>
                <div className="pill-group">
                  {devopsTools.map((tool) => (
                    <span className="skill-pill" key={tool}>
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card skill-card reveal">
                <h3 className="skill-heading">Certifications &amp; Short Courses</h3>
                <ul className="cert-list">
                  {certifications.map((cert) => (
                    <li key={cert.name}>
                      <span className="cert-name">{cert.name}</span>
                      <span className="cert-org">{cert.org}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="section" id="education">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">04 / Education</span>
              <h2 className="section-title">Educational Background</h2>
            </div>

            <div className="edu-grid">
              {education.map((edu) => (
                <article className="card edu-card reveal" key={edu.degree}>
                  <span className="date-badge">{edu.period}</span>
                  <h3 className="card-title">{edu.degree}</h3>
                  <p className="card-company">{edu.school}</p>
                  <p className="edu-note">{edu.note}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="contact">
          <div className="container">
            <div className="card contact-card reveal">
              <div className="contact-info">
                <span className="section-tag">05 / Connect</span>
                <h2 className="section-title">Let&apos;s Build Resilient Infrastructure</h2>
                <p className="contact-desc">
                  Looking for an AWS DevOps Engineer ready to automate deployments, manage cloud
                  infrastructure, and streamline CI/CD workflows? Reach out directly.
                </p>
              </div>

              <div className="contact-links">
                <a href={`mailto:${profile.email}`} className="contact-item">
                  <span className="contact-label">Email</span>
                  <span className="contact-value">{profile.email}</span>
                </a>

                <a href="tel:+917989986687" className="contact-item">
                  <span className="contact-label">Phone</span>
                  <span className="contact-value">{profile.phone}</span>
                </a>

                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item"
                >
                  <span className="contact-label">GitHub</span>
                  <span className="contact-value">{profile.githubHandle}</span>
                </a>

                <div className="contact-item static">
                  <span className="contact-label">Location</span>
                  <span className="contact-value">{profile.location}</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            &copy; {new Date().getFullYear()} {profile.name}. Built with React &amp; Vite.
          </p>
          <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            {profile.githubHandle}
          </a>
        </div>
      </footer>
    </>
  );
}
