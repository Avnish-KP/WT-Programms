
import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (!aboutSection) return;

      const aboutTop = aboutSection.getBoundingClientRect().top;
      const isDark = aboutTop <= window.innerHeight * 0.5;

      document.documentElement.style.setProperty(
        '--page-bg',
        isDark ? '#000000' : '#ffffff'
      );
      document.documentElement.style.setProperty(
        '--text-color',
        isDark ? '#ffffff' : '#1d1d1f'
      );
      document.documentElement.style.setProperty(
        '--muted-color',
        isDark ? '#cccccc' : '#777777'
      );
      document.documentElement.style.setProperty(
        '--scroll-progress',
        isDark ? '1' : '0'
      );
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navItems = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Experience', id: 'experience' },
    { name: 'Skills', id: 'skills' },
    { name: 'Projects', id: 'projects' },
    { name: 'Contact', id: 'contact' },
  ];

  const skills = [
    { name: 'Kotlin', category: 'Android Development' },
    { name: 'Android Studio', category: 'Development Environment' },
    { name: 'PHP', category: 'Backend Development' },
    { name: 'MySQL', category: 'Database Management' },
    { name: 'Java', category: 'Programming' },
    { name: 'Figma', category: 'UI/UX Design' },
    { name: 'Canva', category: 'Creative Design' },
    { name: 'SQL', category: 'Database' },
  ];

  const experiences = [
    {
      role: 'Project Manager',
      company: 'Votiko Solutions',
      period: 'June 2026 – Present',
      type: 'Remote',
      points: [
        'Manage client relationships, project requirements and end-to-end project delivery.',
        'Coordinate team activities, delegate tasks and monitor project progress.',
        'Support timely project execution through regular follow-ups and team coordination.',
      ],
    },
    {
      role: 'Digital Marketing Executive',
      company: 'Votiko Solutions',
      period: 'June 2025 – November 2026',
      type: 'Hybrid',
      points: [
        'Built and managed a client e-commerce store using the GoHighLevel (GHL) store builder.',
        'Configured CRM processes and automation workflows to support lead management and customer communication.',
        'Updated website events and content using WordPress.',
        'Designed email templates, banners and marketing creatives using Canva.',
        'Prepared KPI reports and worked with Core365 and Aurora Solar to process and verify solar-related data.',
      ],
    },
  ];

  const projects = [
    {
      number: '01',
      symbol: '✦',
      title: 'Dynamic Pharmacy E-Commerce App',
      description:
        'An Android e-commerce application with user registration, login, product browsing, search, cart management, order placement, OTP verification and profile management. Includes an admin panel for managing products, categories, brands, users and orders.',
      technologies: 'Kotlin · Android Studio · PHP · MySQL',
      color: 'project-purple',
    },
    {
      number: '02',
      symbol: '◈',
      title: 'Cake Shop Admin Panel',
      description:
        'An Android application designed to manage cake shop operations, including products, categories, orders and customer information. Supports CRUD operations for desserts, flavours and order details.',
      technologies: 'Kotlin · Android Studio',
      color: 'project-blue',
    },
    {
      number: '03',
      symbol: '◎',
      title: 'Personal Portfolio Website',
      description:
        'A responsive single-page portfolio built to present my professional background, technical skills, academic projects and contact information with an interactive interface.',
      technologies: 'ReactJS · JavaScript · HTML · CSS',
      color: 'project-pink',
    },
  ];

  const linkedinUrl = 'https://www.linkedin.com/in/avnish-pochawala/';
  const email = 'kpochawala60@gmail.com';
  const phone = '8980567163';

  return (
    <div className="portfolio">
      <header className="navbar">
        <a href="#home" className="logo">
        Avnish<span className="logo-dot">.</span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
            >
              {item.name}
            </a>
          ))}
        </nav>
      </header>

      <main>
        {/* Home Section */}
        <section id="home" className="section hero">
          <div className="hero-content">
            <div className="availability">
              Open to learning and opportunities
            </div>

            <p className="eyebrow">HELLO, I'M AVNISH</p>

            <h1>
              Creating with
              <br />
              <span>purpose & passion.</span>
            </h1>

           <h2>Aspiring Software Developer · FY MCA Student</h2>

           <p className="hero-description">
           Driven by curiosity and inspired by innovation, I’m an aspiring
           software developer pursuing MCA, with interests in Android
           development, web technologies, and UI/UX design. I enjoy exploring
           new technologies, solving problems, and turning ideas into
           practical digital solutions.
           </p>

           <blockquote className="hero-quote">
           “The best way to predict the future is to invent it.”
           <span>— Alan Kay</span>
          </blockquote>

            <div className="hero-buttons">
              <a href="#projects" className="glass-btn">
                Explore my projects
              </a>

              <a href="#contact" className="text-button">
                Let's connect ↗
              </a>
            </div>

            <div className="social-links">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="linkedin-link"
                aria-label="Visit my LinkedIn profile"
              >
                <span className="linkedin-icon">in</span>
                <span>Connect on LinkedIn</span>
              </a>
            </div>

            <div className="scroll-hint">
              <span className="scroll-line"></span>
              Scroll to explore
            </div>
          </div>

          <div className="hero-art">
            <div className="art-orbit orbit-one"></div>
            <div className="art-orbit orbit-two"></div>
            <div className="art-orbit orbit-three"></div>

            <div className="art-glass-card">
              <div className="art-symbol">✳</div>
              <p>THINK</p>
              <h3>Imagine.</h3>
              <h3>Create.</h3>
              <h3>Innovate.</h3>
              <span className="art-caption">
                A little creativity goes a long way.
              </span>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section about-section">
          <div className="section-heading">
            <p className="eyebrow">A LITTLE INTRODUCTION</p>
            <h2>Behind the <span>ideas.</span></h2>
            <p>Getting to know the person behind the screen.</p>
          </div>

          <div className="about-layout">
            <div className="about-main glass-panel">
              <span className="card-symbol">✦</span>
              <h3>Hello, I'm Avnish.</h3>

              <p>
  At the intersection of technology, creativity, and innovation,
  pursuing a Master of Computer Applications (MCA) at Mumbai
  University, following a Bachelor of Computer Applications
  (BCA) from Veer Narmad South Gujarat University.
</p>

<p>
   Passionate about Android development using Kotlin, web
  development with PHP and MySQL, and graphic design and UI/UX
  design using Figma. Guided by Steve Jobs' belief that
  "Design is not just what it looks like and feels like.
  Design is how it works." Professional experience in project
  coordination, CRM workflows, and digital marketing operations
  further complements my technical and creative interests.
</p>

<p className="about-quote">
  "Want your users to fall in love with your designs?
  Fall in love with your users."
  <span>— Dana Chisnell</span>
</p>
            </div>

            <div className="about-side">
              <div className="info-card glass-panel">
                <span>01 / EDUCATION</span>
                <h3>Master of Computer Applications</h3>
                <p>Currently pursuing FY MCA · Mumbai University</p>
              </div>

              <div className="info-card glass-panel">
                <span>02 / BACKGROUND</span>
                <h3>Bachelor of Computer Applications</h3>
                <p>Veer Narmad South Gujarat University · 2022–2025</p>
              </div>

              <div className="info-card glass-panel">
                <span>03 / INTERESTS</span>
                <h3>Development & Design</h3>
                <p>Android apps, web technologies and UI/UX</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="section experience-section">
          <div className="section-heading">
            <p className="eyebrow">MY PROFESSIONAL JOURNEY</p>
            <h2>Work <span>experience.</span></h2>
            <p>Experience, responsibilities and lessons along the way.</p>
          </div>

          <div className="experience-list">
            {experiences.map((job, index) => (
              <article className="experience-card glass-panel" key={job.role}>
                <div className="experience-top">
                  <div>
                    <span className="experience-index">
                      EXPERIENCE / 0{index + 1}
                    </span>
                    <h3>{job.role}</h3>
                    <p className="experience-company">{job.company}</p>
                  </div>

                  <span className="experience-type">{job.type}</span>
                </div>

                <p className="experience-period">{job.period}</p>

                <ul>
                  {job.points.map((point, pointIndex) => (
                    <li key={pointIndex}>{point}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="section skills-section">
          <div className="section-heading">
            <p className="eyebrow">MY TOOLKIT</p>
            <h2>Skills & <span>technologies.</span></h2>
            <p>Technologies and tools I have worked with or explored.</p>
          </div>

          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill-card glass-panel" key={skill.name}>
                <span className="skill-index">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.category}</p>
                </div>

                <span className="skill-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="section projects-section">
          <div className="section-heading">
            <p className="eyebrow">A FEW THINGS I'VE BUILT</p>
            <h2>Selected <span>projects.</span></h2>
            <p>Academic projects and work from my learning journey.</p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article
                className={`project-card glass-panel ${project.color}`}
                key={project.number}
              >
                <div className="project-top">
                  <span className="project-number">
                    PROJECT / {project.number}
                  </span>
                  <span className="project-symbol">{project.symbol}</span>
                </div>

                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <div className="project-bottom">
                  <span>{project.technologies}</span>
                  <span className="project-arrow">↗</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="section contact-section">
          <div className="contact-card glass-panel">
            <p className="eyebrow">HAVE SOMETHING IN MIND?</p>

            <h2>
              Let's make
              <br />
              something <span>great.</span>
            </h2>

            <p>
              I would love to connect about software development,
              interesting projects, learning opportunities or
              professional collaborations.
            </p>

            <a href={`mailto:${email}`} className="glass-btn">
              Get in touch
            </a>

            <div className="contact-details">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="linkedin-link"
              >
                <span className="linkedin-icon">in</span>
              </a>
            </div>

            
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <a href="#home" className="footer-logo">Avnish.</a>
        <p>Designed with curiosity and creativity.</p>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;
