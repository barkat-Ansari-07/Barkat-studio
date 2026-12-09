
import Image from "next/image";

const skillCards = [
  { name: "SEO", description: "Search engine optimization and keyword research.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700" },
  { name: "Google Ads", description: "Paid search advertising and campaign planning.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700" },
  { name: "Meta Ads", description: "Facebook and Instagram advertising.", image: "/meta-ads.png" },
  { name: "Social Media Marketing", description: "Social media content and brand growth.", image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=700" },
  { name: "WordPress", description: "Website creation and content management.", image: "/wordpress.png" },
  { name: "Shopify", description: "E-commerce stores and online selling.", image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700" },
  { name: "HTML & CSS", description: "The building blocks of modern websites.", image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=700" },
  { name: "React & Next.js", description: "Modern frontend web development.", image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=700" },
  { name: "Git & GitHub", description: "Code management and version control.", image: "https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=700" },
  { name: "Google Analytics", description: "Website traffic and performance insights.", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700" },
  { name: "Google Tag Manager", description: "Website tags and tracking setup.", image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=700" },
];

const marqueeSkills = [
  "SEO", "GOOGLE ADS", "META ADS", "WORDPRESS", "SHOPIFY",
  "SOCIAL MEDIA", "REACT", "NEXT.JS", "GOOGLE ANALYTICS", "GTM",
];

const services = [
  {
    number: "01", icon: "⌕", title: "Search Engine Optimization",
    description: "Keyword research, on-page SEO, content optimization and website improvements to build search visibility.",
    tags: ["Keyword Research", "On-page SEO"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700",
  },
  {
    number: "02", icon: "↗", title: "Digital Advertising",
    description: "Learning and practicing campaign setup, audience targeting and advertising fundamentals.",
    tags: ["Google Ads", "Meta Ads"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
  },
  {
    number: "03", icon: "⌘", title: "Website Development",
    description: "Responsive website layouts and modern web experiences using current web technologies.",
    tags: ["WordPress", "Next.js"],
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=700",
  },
  {
    number: "04", icon: "◎", title: "Social Media Marketing",
    description: "Social media page setup, content planning and organic growth strategies.",
    tags: ["Content Planning", "Social Media"],
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=700",
  },
];

const projects = [
  {
    number: "01", category: "WEBSITE", title: "Dazzling Skill",
    description: "A digital skills and learning website associated with digital marketing and web development.",
    link: "https://dazzlingskill.com", linkText: "Visit Website", mark: "DS",
  },
  {
    number: "02", category: "SEO & BLOGGING", title: "SEO Learning Blog",
    description: "A practical blogging project exploring SEO concepts, content writing and search optimization.",
    link: "https://barkatali2026.blogspot.com/2026/11/seo-search-engine-optimization.html",
    linkText: "Read Blog", mark: "SEO",
  },
  {
    number: "03", category: "SOCIAL MEDIA", title: "Digital Skills Academy",
    description: "A Facebook page created to practice digital branding, page setup and social media content.",
    link: "https://www.facebook.com/profile.php?id=61590951398578",
    linkText: "View Facebook Page", mark: "DSA",
  },
];

export default function Home() {
  return (
    <main>
      
{/* NAVIGATION */}
<header className="site-header">
  <nav className="navbar">
    <a href="#home" className="logo">
      <Image
        src="/barkat.png"
        alt="Barkat Studio Logo"
        width={150}
        height={70}
        priority
        className="brand-logo"
      />
      <span className="logo-divider" />
      <span className="logo-caption">DIGITAL<br />CREATIVE STUDIO</span>
    </a>

    <div className="nav-links">
      <a href="#home" className="nav-link active">Home</a>
      <a href="#about" className="nav-link">About</a>
      <a href="#services" className="nav-link">Services</a>
      <a href="#projects" className="nav-link">Projects</a>
      <a href="#skills" className="nav-link">Skills</a>
      <a href="#contact" className="nav-link">Contact</a>
    </div>

    <a href="#contact" className="nav-cta">
      Let's Talk <span>↗</span>
    </a>
  </nav>
</header>


      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-dot" />
            DIGITAL MARKETING & WEB DEVELOPMENT
          </div>

          <p className="hero-intro">Hello, I&apos;m Barkat Ansari</p>

          <h1>
            I build digital<br />
            experiences that<br />
            <span>make an impact.</span>
          </h1>

          <p className="hero-description">
            I&apos;m learning and building in digital marketing and web
            development, with a focus on creating useful online experiences
            and growing through practical projects.
          </p>

          <div className="hero-buttons">
            <a href="#services" className="button button-primary">Explore Services <span>↗</span></a>
            <a href="#about" className="button button-outline">More About Me</a>
          </div>

          <div className="hero-bottom-note">
            <span className="note-star">✳</span>
            <span>Curious mind. Practical learning. Continuous growth.</span>
          </div>
        </div>

        <div className="hero-art">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-blue-shape" />
          <div className="art-soft-glow" />

          <div className="portrait-panel">
            <div className="portrait-panel-top">
              <span>CREATIVE MINDSET</span>
              <span className="panel-mark">✳</span>
            </div>
          </div>

          <div className="portrait-image-wrap">
            <Image
              src="/profile.png"
              alt="Portrait of Barkat Ansari"
              fill
              priority
              sizes="(max-width: 700px) 82vw, 470px"
              className="portrait-image"
            />
          </div>

          <div className="portrait-caption">
            <span className="caption-line" />
            <span>Digital Marketing & Web</span>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-icon">✦</span>
            <span><strong>Creative</strong><small>Ideas & Strategy</small></span>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-icon blue-icon">↗</span>
            <span><strong>Always Learning</strong><small>Growing every day</small></span>
          </div>

          <div className="art-small-dot dot-one" />
          <div className="art-small-dot dot-two" />
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills-strip" id="skills">
        <div className="skills-strip-inner">
          <div className="strip-heading">
            <span className="strip-line" />
            <p>TOOLS & TECHNOLOGIES</p>
          </div>

          <div className="skills-marquee">
            <div className="marquee-track">
              {[1, 2].map((group) => (
                <div className="marquee-content" key={group}>
                  {marqueeSkills.map((item, index) => (
                    <span className="marquee-item" key={`${group}-${index}`}>
                      <span className="marquee-star">✳</span>{item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          <div className="skill-card-grid">
            {skillCards.map((skill) => (
              <article className="skill-card" key={skill.name}>
                <div className="skill-card-image">
                  <img src={skill.image} alt={skill.name} loading="lazy" />
                  <span className="skill-image-overlay" />
                  <span className="skill-image-label">SKILL / TOOL</span>
                </div>
                <div className="skill-card-content">
                  <h3>{skill.name}</h3>
                  <p>{skill.description}</p>
                  <span className="skill-card-arrow">Explore ↗</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section about-section" id="about">
        <div className="section-kicker">01 / ABOUT ME</div>

        <div className="about-grid">
          <div className="about-heading">
            <p className="small-overline">A LITTLE INTRODUCTION</p>
            <h2 className="section-title">
              Learning today.<br />
              <span>Building tomorrow.</span>
            </h2>
            <div className="about-heading-line" />
            <p className="about-side-note">A journey of learning, creating and growing.</p>
          </div>

          <div className="about-description">
            <div className="about-card-top">
              <span className="about-card-icon">✦</span>
              <span>MY JOURNEY</span>
              <span className="about-card-number">01 / 01</span>
            </div>

            <p>
              I&apos;m Barkat Ansari, an aspiring digital marketer and
              web development enthusiast. I&apos;m currently pursuing my
              graduation while learning digital marketing and developing
              practical skills.
            </p>
            <p>
              My learning journey includes SEO, Google Ads, Meta Ads,
              social media marketing, WordPress and modern web technologies.
              I enjoy exploring new tools and applying what I learn through
              practice projects.
            </p>
            <p>
              My goal is to keep improving my skills, build meaningful
              digital experiences and grow through real-world opportunities.
            </p>
            <a href="#contact" className="about-link">Let&apos;s Connect <span>↗</span></a>
          </div>
        </div>

        <div className="highlight-heading">
          <div>
            <span className="small-overline">HOW I GROW</span>
            <h3>My Learning Process</h3>
          </div>
          <p>Small steps. Consistent progress.</p>
        </div>

        <div className="learning-path-label">
          <span className="path-pulse" />
          MY GROWTH JOURNEY
          <span className="path-line" />
        </div>

        <div className="highlight-grid">
          <article className="highlight-card">
            <div className="highlight-card-top">
              <span className="highlight-icon">✦</span>
              <span className="highlight-number">01</span>
            </div>
            <span className="highlight-label">STEP ONE</span>
            <h3>Learn</h3>
            <p>Build strong foundations by exploring digital tools, concepts and modern technologies.</p>
            <div className="highlight-bottom"><span>BUILD KNOWLEDGE</span><span>↗</span></div>
          </article>

          <article className="highlight-card highlight-featured">
            <div className="highlight-card-top">
              <span className="highlight-icon">↗</span>
              <span className="highlight-number">02</span>
            </div>
            <span className="highlight-label">STEP TWO</span>
            <h3>Practice</h3>
            <p>Apply what I learn through personal projects, experiments and practical work.</p>
            <div className="highlight-bottom"><span>GAIN EXPERIENCE</span><span>↗</span></div>
          </article>

          <article className="highlight-card">
            <div className="highlight-card-top">
              <span className="highlight-icon">✧</span>
              <span className="highlight-number">03</span>
            </div>
            <span className="highlight-label">STEP THREE</span>
            <h3>Improve</h3>
            <p>Learn from mistakes, explore better methods and keep developing my skills.</p>
            <div className="highlight-bottom"><span>KEEP GROWING</span><span>↗</span></div>
          </article>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section" id="services">
        <div className="section services-inner">
          <div className="section-kicker">02 / WHAT I&apos;M LEARNING & DOING</div>

          <div className="services-heading">
            <div>
              <p className="small-overline">MY AREAS OF FOCUS</p>
              <h2 className="section-title">Skills into<br /><span>digital solutions.</span></h2>
            </div>
            <p className="services-heading-copy">
              Explore the areas I&apos;m developing through learning,
              experimentation and practical work.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-card-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>
                <div className="service-card-image">
                  <img src={service.image} alt={service.title} loading="lazy" />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <div className="service-tags">
                  {service.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
                <a href="#contact" className="service-link">Discuss a project <span>↗</span></a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section projects-section" id="projects">
        <div className="section-kicker">03 / SELECTED WORK</div>

        <div className="services-heading">
          <div>
            <p className="small-overline">MY PRACTICAL WORK</p>
            <h2 className="section-title">Projects & <span>experiments.</span></h2>
          </div>
          <p className="services-heading-copy">A selection of learning projects and practical work.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span>{project.category}</span>
                <span>{project.number}</span>
              </div>
              <div className="project-visual">
                <span className="project-visual-mark">{project.mark}</span>
                <span className="project-visual-text">BARKAT STUDIO</span>
              </div>
              <div className="project-card-content">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                  {project.linkText} <span>↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <div className="contact-heading">
            <span className="contact-tag">GET IN TOUCH</span>
            <h2>Let&apos;s Work <span>Together.</span></h2>
            <p>
              Have a project in mind or looking for digital marketing
              and web development support? Let&apos;s connect and discuss
              how we can work together.
            </p>
          </div>

          <div className="contact-content">
            <div className="contact-info">
              <h3>Contact Information</h3>
              <p>Feel free to reach out through any of the following platforms. I&apos;ll be happy to connect with you.</p>

              <a className="contact-item" href="mailto:barkatansari320@gmail.com">
                <span className="contact-icon">✉</span>
                <span><small>Email Me</small><strong>barkatansari320@gmail.com</strong></span>
              </a>

              <a className="contact-item" href="https://wa.me/917571008354" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">☏</span>
                <span><small>WhatsApp</small><strong>+91 75710 08354</strong></span>
              </a>

              <a className="contact-item" href="https://www.linkedin.com/in/barkat-ansari-3056b9434/" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">in</span>
                <span><small>LinkedIn</small><strong>Connect professionally</strong></span>
              </a>

              <a className="contact-item" href="https://www.facebook.com/profile.php?id=61590951398578" target="_blank" rel="noopener noreferrer">
                <span className="contact-icon">f</span>
                <span><small>Facebook</small><strong>Visit my profile</strong></span>
              </a>
            </div>

            <div className="contact-message">
              <span className="contact-tag">LET&apos;S CONNECT</span>
              <h3>Have a project?</h3>
              <p>
                Whether you need help with SEO, social media marketing,
                paid advertising or website development, let&apos;s discuss
                your requirements.
              </p>
              <a
                className="contact-main-button"
                href="https://wa.me/917571008354?text=Hello%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
                target="_blank"
                rel="noopener noreferrer"
              >
                Start a Conversation <span>↗</span>
              </a>
              <div className="contact-availability">
                <span className="availability-dot" />
                Available for project discussions
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo footer-logo">Barkat<span>Studio</span><i>.</i></a>
        <p>© 2026 Barkat Studio. Built with care.</p>
        <div className="footer-socials">
          <a href="https://www.linkedin.com/in/barkat-ansari-3056b9434/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://www.facebook.com/profile.php?id=61590951398578" target="_blank" rel="noopener noreferrer">Facebook</a>
        </div>
        <a href="#home" className="back-to-top">Back to top ↑</a>
      </footer>
    </main>
  );
}
