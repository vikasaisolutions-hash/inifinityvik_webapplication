import './App.css'

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

const sanitizeText = (value: string) => {
  const trimmed = value.trim()
  return trimmed.length > 0 ? escapeHtml(trimmed) : ''
}

const services = [
  {
    title: 'Generative AI Development',
    description:
      'Custom AI experiences powered by modern language models and intelligent workflows.',
  },
  {
    title: 'AI Agent Development',
    description:
      'Autonomous agents built to assist teams, automate operations, and improve decision-making.',
  },
  {
    title: 'Enterprise Automation',
    description:
      'Connected systems that reduce friction and accelerate business execution.',
  },
  {
    title: 'Hybrid Secure Interview Platforms',
    description:
      'Trusted hiring infrastructure designed to reduce fraud and strengthen remote interviews.',
  },
  {
    title: 'Workflow Intelligence',
    description:
      'Operational visibility with adaptive workflows that help teams move faster.',
  },
  {
    title: 'Cloud-Native Software Engineering',
    description:
      'Scalable applications engineered for resilience, speed, and long-term growth.',
  },
  {
    title: 'Java, Spring Boot & Microservices',
    description:
      'Modern enterprise backends built for performance, reliability, and distributed systems.',
  },
  {
    title: 'Enterprise Web & Backend Development',
    description:
      'Digital products and internal platforms shaped for business clarity and usability.',
  },
  {
    title: 'Scalable Product Engineering',
    description:
      'Future-ready software products built to expand with your business.',
  },
  {
    title: 'Quantum AI Research',
    description:
      'Exploring next-generation computing and AI innovation for the future of enterprise systems.',
  },
]

const highlights = [
  'AI-First Engineering',
  'Enterprise-Grade Security',
  'Scalable Cloud Architecture',
  'Human + AI Workflow Design',
]

const reasons = [
  {
    title: 'AI + Engineering Expertise',
    text: 'Combining modern AI innovation with enterprise-grade software engineering.',
  },
  {
    title: 'Future-Focused Solutions',
    text: 'Designed for long-term scalability and evolving digital ecosystems.',
  },
  {
    title: 'Enterprise Security Mindset',
    text: 'Built with reliability, compliance, and operational trust in mind.',
  },
  {
    title: 'Human-Centered Technology',
    text: 'Creating systems that simplify complexity for real business users.',
  },
]

const industries = [
  'IT & Software',
  'Telecom',
  'Banking & Finance',
  'EdTech',
  'Recruitment & Staffing',
  'Healthcare',
  'Enterprise SaaS',
  'Consulting & Services',
]

const process = [
  ['01 Discovery', 'Understanding business goals and operational challenges.'],
  ['02 Strategy', 'Designing scalable AI and software architecture.'],
  ['03 Development', 'Building secure, cloud-native, enterprise-grade solutions.'],
  ['04 Deployment', 'Launching reliable systems with continuous optimization.'],
]

function App() {
  const safeContactEmail = sanitizeText('hello@infinityvik.com')
  const safeTitle = sanitizeText('AI-Powered Software Engineering & Secure Interview Solutions')

  return (
    <div className="page-shell" data-security="zero-trust">
      <header className="topbar">
        <a className="brand" href="#hero">
          <span className="brand-mark">I</span>
          <span>Infinityvik</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#hero">Home</a>
          <a href="#product">Product</a>
          <a href="#services">Services</a>
          <a href="#product">Interview Room</a>
          <a href="#services">Docs</a>
          <a href="#innovation">Innovation</a>
          <a href="#contact">Contact</a>
          <a href="#contact">Help</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="hero">
          <div className="hero-copy">
            <p className="eyebrow">Next-Generation Technology Company</p>
            <h1 dangerouslySetInnerHTML={{ __html: safeTitle }} />
            <p className="hero-text">
              We help enterprises build scalable AI-driven platforms, intelligent automation systems,
              and hybrid secure interview infrastructure designed for modern hiring.
            </p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#contact">
                Book a Demo
              </a>
              <a className="btn btn-secondary" href="#services">
                Explore Solutions
              </a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>40+</strong>
                <span>AI & software engagements</span>
              </div>
              <div>
                <strong>24/7</strong>
                <span>Secure platform operations</span>
              </div>
              <div>
                <strong>100%</strong>
                <span>Enterprise-grade focus</span>
              </div>
            </div>
          </div>

          <div className="hero-visual" aria-label="Futuristic AI dashboard preview">
            <div className="glass-card card-main">
              <div className="card-top">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
              <div className="card-body">
                <div className="panel panel-large">
                  <p>Secure Interview Intelligence</p>
                  <strong>98.6% Trust Score</strong>
                </div>
                <div className="panel-row">
                  <div className="panel">
                    <p>Agents Active</p>
                    <strong>24</strong>
                  </div>
                  <div className="panel">
                    <p>Automation</p>
                    <strong>87%</strong>
                  </div>
                </div>
                <div className="chart">
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section intro-grid">
          <div>
            <p className="eyebrow">Company Introduction</p>
            <h2>Engineering the Next Era of Intelligent Software</h2>
            <p>
              Infinityvik develops AI-powered enterprise solutions, scalable software platforms, and
              secure hybrid interview systems that help organizations hire smarter, automate
              operations, and accelerate digital transformation.
            </p>
          </div>
          <div className="highlight-grid">
            {highlights.map((item) => (
              <div className="highlight-card" key={item}>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <p className="eyebrow">Services</p>
            <h2>Capabilities Built for Modern Enterprise Growth</h2>
          </div>
          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section featured" id="product">
          <div className="featured-copy">
            <p className="eyebrow">Featured Product</p>
            <h2>Reinventing Trust in Remote Hiring</h2>
            <p>
              Our Hybrid Secure Interview Platform combines physical verification, AI monitoring,
              identity validation, and controlled interview environments to create a more trusting
              hiring process.
            </p>
            <ul className="feature-list">
              <li>Identity Verification</li>
              <li>AI-Assisted Fraud Detection</li>
              <li>Controlled Interview Rooms</li>
              <li>Remote Interview Management</li>
              <li>Voice & Face Validation</li>
              <li>Enterprise Monitoring Dashboard</li>
            </ul>
            <div className="cta-row compact">
              <a className="btn btn-primary" href="#contact">
                Request Product Demo
              </a>
              <button className="btn btn-secondary disabled" type="button" disabled>
                Book Interview Room
              </button>
            </div>
          </div>
          <div className="mockup-card">
            <div className="mockup-header">Secure Hiring Suite</div>
            <div className="mockup-body">
              <div className="mockup-panel large">
                <p>Candidate Identity</p>
                <strong>Verified</strong>
              </div>
              <div className="mockup-panel">
                <p>Fraud Risk</p>
                <strong>Low</strong>
              </div>
              <div className="mockup-panel">
                <p>Interview Room</p>
                <strong>Locked</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Why Infinityvik</p>
            <h2>Why Businesses Choose Infinityvik</h2>
          </div>
          <div className="reason-grid">
            {reasons.map((reason) => (
              <article className="reason-card" key={reason.title}>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Industries We Support</p>
            <h2>Serving High-Impact Business Teams Worldwide</h2>
          </div>
          <div className="industry-grid">
            {industries.map((industry) => (
              <div className="industry-pill" key={industry}>
                {industry}
              </div>
            ))}
          </div>
        </section>

        <section className="section" id="process">
          <div className="section-heading">
            <p className="eyebrow">Process</p>
            <h2>From Vision to Intelligent Execution</h2>
          </div>
          <div className="process-grid">
            {process.map(([step, detail]) => (
              <article className="process-card" key={step}>
                <p className="process-step">{step}</p>
                <h3>{detail}</h3>
              </article>
            ))}
          </div>
        </section>

        <section className="section future-section" id="innovation">
          <div className="section-heading">
            <p className="eyebrow">Future Innovation</p>
            <h2>Intelligent Hiring</h2>
            <p>
              Building next-generation hybrid hiring infrastructure powered by AI, identity
              verification, secure interview environments, and fraud prevention systems for trusted
              recruitment experiences.
            </p>
          </div>

          <div className="innovation-grid">
            <article className="innovation-card">
              <h3>Artificial Intelligence</h3>
              <p>
                Developing intelligent AI-driven platforms that automate workflows, enhance
                decision-making, and transform enterprise operations through adaptive software
                systems.
              </p>
            </article>
            <article className="innovation-card">
              <h3>Agentic AI</h3>
              <p>
                Creating autonomous AI agents capable of reasoning, planning, task execution, and
                intelligent collaboration across modern business ecosystems.
              </p>
            </article>
            <article className="innovation-card">
              <h3>Quantum Computing Research</h3>
              <p>
                Exploring the convergence of Quantum Computing and AI to solve future large-scale
                computational and optimization challenges beyond traditional systems.
              </p>
            </article>
          </div>

          <div className="vision-box">
            <h3>Vision Statement</h3>
            <p>
              Building intelligent systems that connect AI, automation, secure digital
              infrastructure, and next-generation computing for the future of enterprise
              innovation.
            </p>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">Let’s Build the Future Together</p>
          <h2>Transform Bold Ideas into Scalable Digital Products</h2>
          <p>
            Whether you are building intelligent enterprise software, AI-driven workflows, or secure
            hiring systems, Infinityvik helps turn vision into measurable impact.
          </p>
        </div>
        <div className="footer-actions">
          <a className="btn btn-primary" href={`mailto:${safeContactEmail}`}>
            Schedule Consultation
          </a>
          <a className="btn btn-secondary" href={`mailto:${safeContactEmail}`}>
            Contact Us
          </a>
        </div>
        <div className="footer-links">
          <a href={`mailto:${safeContactEmail}`}>Email</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms</a>
        </div>
      </footer>
    </div>
  )
}

export default App
