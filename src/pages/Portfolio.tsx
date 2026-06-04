import { useMemo, useCallback, useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import profilePhoto from '../assets/photo.jpg'
import cppCertificate from '../assets/certificates/cpp-certificate.jpeg'
import Ctraining from '../assets/certificates/c-training.jpeg'
import ccertificate from '../assets/certificates/c-certificate.jpeg'
import sqlhackerrank from '../assets/certificates/sql-hackerrank.jpeg'
import pythontraining from '../assets/certificates/python-training.jpeg'
import oraclejava from '../assets/certificates/oracle-java.jpeg'
import merninternship from '../assets/certificates/mern-internship.jpeg'
import javanptel from '../assets/certificates/java-nptel.jpeg'
import designthinking from '../assets/certificates/design-thinking.jpeg'
import cpptraining from '../assets/certificates/cpp-training.jpeg'

/* ── TYPEWRITER HOOK ── */
function useTypewriter(words: string[], speed = 100, pause = 1800) {
  const [text, setText] = useState('')
  const [wordIdx, setWordIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  useEffect(() => {
    const current = words[wordIdx % words.length]
    const timeout = setTimeout(() => {
      if (!deleting) {
        setText(current.slice(0, text.length + 1))
        if (text.length + 1 === current.length) setTimeout(() => setDeleting(true), pause)
      } else {
        setText(current.slice(0, text.length - 1))
        if (text.length - 1 === 0) { setDeleting(false); setWordIdx(i => i + 1) }
      }
    }, deleting ? speed / 2 : speed)
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIdx, words, speed, pause])
  return text
}

/* ── SCROLL REVEAL HOOK ── */
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); observer.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    document.querySelectorAll('.reveal, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

/* ── DATA ── */
const techStack = ['Python', 'React', 'Machine Learning', 'Node.js', 'MySQL', 'Java', 'C++', 'Data Analysis']

const rawSkills = [
  { name: 'Python', level: 85 }, { name: 'Machine Learning', level: 78 },
  { name: 'React / Next.js', level: 82 }, { name: 'Data Analysis', level: 80 },
  { name: 'Node.js / Express', level: 75 }, 
  { name: 'SQL / MySQL', level: 78 }
]

const timeline = [
  { icon: '🎓', title: 'B.Tech — AI & Data Science ',  desc: 'Pursuing B.Tech in AIDS. Studying Python, Statistics for DS, DBMS, Data Structures and core AI subjects.' },
  { icon: '🤖', title: 'AI & ML — Learning',  desc: 'Completed ML, Deep Learning & Neural Networks via Coursera. Built projects: house price prediction, sentiment analysis.' },
  { icon: '🌐', title: 'Full Stack — Personal Projects', desc: 'Self-taught React, Node.js, MySQL. Built student result management system & personal portfolio.' },
  { icon: '📊', title: 'Data Science Exploration', desc: 'Exploring Pandas, NumPy, Matplotlib, Seaborn. EDA projects on Kaggle real-world datasets.' },
]

const services = [
  { icon: '🤖', title: 'AI & Machine Learning', desc: 'ML models for classification, regression & prediction using Python, Scikit-learn, TensorFlow.' },
  { icon: '🌐', title: 'Full Stack Development', desc: 'End-to-end web apps using React frontend and Node.js + MySQL backend.' },
  { icon: '📊', title: 'Data Science & Analytics', desc: 'Data analysis, visualizations & insights using Pandas, NumPy, Matplotlib.' },
]

const coursework = ['Python Programming', 'DSA', 'Statistics for DS', 'DBMS', 'Machine Learning', 'Big Data Analytics', 'Web Technologies', 'Data Visualization']

const allProjects = [
  { id: 1, title: 'ShopWave — E-Commerce Platform', tech: 'React', tags: ['React', 'Node.js', 'Stripe'], tagColors: ['', 'cyan', 'pink'], emoji: '🛒', bg: 'linear-gradient(135deg,#1a1a3e,#2d1b69)', desc: 'Full-featured e-commerce with real-time inventory, Stripe payments, cart management & admin dashboard.', github: 'https://github.com', live: 'https://mern-intergration-z6uq.vercel.app/' },
  { id: 2, title: 'College Event Management', tech: 'javascript', tags: ['JavaScript', 'React', 'MySQL'], tagColors: ['', '', 'cyan'], emoji: '📋', bg: 'linear-gradient(135deg,#0d2137,#0a3d62)', desc: 'Drag-and-drop event boards, real-time collaboration, team analytics for college management.', github: 'https://github.com', live: 'https://college-event-management-system-l4u.vercel.app/' },
  { id: 3, title: 'AI career path recommendation system', tech: 'flask', tags: ['Python', 'Machine Learning', 'Flask'], tagColors: ['', 'cyan', 'pink'], emoji: '🔍', bg: 'linear-gradient(135deg,#0f2027,#203a43)', desc: 'AI-powered system to recommend optimal career paths based on user skills and preferences.', github: 'https://github.com', live: 'https://career-path-recommendation-ten.vercel.app/' },
]
const certificates = [
  { id: 1, title: 'C Programming Training', issuer: 'IIT Bombay Spoken Tutorial', img: Ctraining },
  { id: 2, title: 'C++ Programming Certificate', issuer: 'IIT Bombay Spoken Tutorial', img: cppCertificate },
  { id: 3, title: 'Programming in Java', issuer: 'NPTEL Elite', img: javanptel },
  { id: 4, title: 'C++ Training', issuer: 'IIT Bombay Spoken Tutorial', img: cpptraining },
  { id: 5, title: 'Design Thinking — A Primer', issuer: 'NPTEL Elite', img: designthinking },
  { id: 6, title: 'MERN Stack Internship', issuer: 'Better Tomorrow', img: merninternship },
  { id: 7, title: 'Oracle Java Badge', issuer: 'Oracle', img: oraclejava },
  { id: 8, title: 'Python Training', issuer: 'IIT Bombay Spoken Tutorial', img: pythontraining },
  { id: 9, title: 'SQL Intermediate', issuer: 'HackerRank', img: sqlhackerrank },
  { id: 10, title: 'C Programming', issuer: 'SoloLearn', img: ccertificate },
]

const skillCategories = [
  {
    icon: '🧠',
    title: 'AI & Machine Learning',
    skills: ['Python', 'TensorFlow', 'Keras', 'Scikit-learn', 'NumPy', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    icon: '🌐',
    title: 'Frontend Development',
    skills: ['React.js', 'JavaScript', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    icon: '⚙️',
    title: 'Backend Development',
    skills: ['Node.js', 'Express.js', 'REST API', 'JWT Auth'],
  },
  {
    icon: '🗄️',
    title: 'Database',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL', 'SQL'],
  },
  {
    icon: '🛠️',
    title: 'Tools & DevOps',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma', 'Power BI'],
  },
  {
    icon: '💻',
    title: 'Programming Languages',
    skills: ['Python', 'JavaScript', 'Java', 'C', 'C++', 'SQL'],
  },
]

const contactInfo = [
  { icon: '📩', label: 'Email', value: 'monisha.m2024aids@sece.ac.in', link: 'mailto:monisha.m2024aids@sece.ac.in' },
  { icon: '💼', label: 'LinkedIn', value: 'linkedin.com/in/monisha-m', link: 'https://www.linkedin.com/in/monisha-m-2a7855333' },
  { icon: '🐙', label: 'GitHub', value: 'github.com/Monisha384', link: 'https://github.com/Monisha384' },
  { icon: '💻', label: 'LeetCode', value: 'leetcode.com/moni12_m', link: 'https://leetcode.com/u/moni12_m/' },
]

/* ══════════════════════════════════════════
   MAIN PORTFOLIO COMPONENT
══════════════════════════════════════════ */
export default function Portfolio() {
  const navigate = useNavigate()
  const typed = useTypewriter(['AI Engineer', 'Full Stack Developer', 'Data Analyst', 'B.Tech AIDS Student'],)
  useScrollReveal()

  const skills = useMemo(() => [...rawSkills].sort((a, b) => b.level - a.level), [])
  const [activeFilter, setActiveFilter] = useState('All')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [sent, setSent] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [lightbox, setLightbox] = useState<string | null>(null)

  const filters = useMemo(() => ['All', 'React', 'javascript', 'Node.js'], [])
  const filtered = useMemo(() => activeFilter === 'All' ? allProjects : allProjects.filter(p => p.tech === activeFilter), [activeFilter])

  const handleFilter = useCallback((f: string) => () => setActiveFilter(f), [])
  const goToDetail = useCallback((id: number) => () => navigate(`/projects/${id}`), [navigate])
  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value })), [])
  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault(); setSent(true)
    setForm({ name: '', email: '', subject: '', message: '' })
  }, [])

  const scrollTo = useCallback((id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  /* active section tracker */
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'achievements', 'contact']
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id) }),
      { threshold: 0.4 }
    )
    sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])

  /* particles */
  const canvasRef = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = canvasRef.current; if (!canvas) return
    const ctx = canvas.getContext('2d')!
    canvas.width = window.innerWidth; canvas.height = window.innerHeight
    const particles = Array.from({ length: 60 }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.5,
      dx: (Math.random() - 0.5) * 0.4, dy: (Math.random() - 0.5) * 0.4,
      o: Math.random() * 0.5 + 0.1,
    }))
    let raf: number
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(167,139,250,${p.o})`; ctx.fill()
        p.x += p.dx; p.y += p.dy
        if (p.x < 0 || p.x > canvas.width) p.dx *= -1
        if (p.y < 0 || p.y > canvas.height) p.dy *= -1
      })
      raf = requestAnimationFrame(draw)
    }
    draw()
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  const navLinks = [
    { label: 'Home', id: 'home' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Achievements', id: 'achievements' },
    { label: 'Contact', id: 'contact' },
  ]

  return (
    <>
      <canvas ref={canvasRef} className="particles-canvas" />

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <span className="navbar-logo" onClick={() => scrollTo('home')}></span>
        <div className="navbar-links">
          {navLinks.map(({ label, id }) => (
            <button key={id} onClick={() => scrollTo(id)} className={activeSection === id ? 'active' : ''}>
              {label}
            </button>
          ))}
          <button className="navbar-cta" onClick={() => scrollTo('contact')}>Hire Me</button>
        </div>
        {/* mobile dots */}
        <div className="nav-dots">
          {navLinks.map(({ id }) => (
            <span key={id} className={`nav-dot ${activeSection === id ? 'active' : ''}`} onClick={() => scrollTo(id)} />
          ))}
        </div>
      </nav>

      {/* ══════════════════════════════
          SECTION 1 — HOME
      ══════════════════════════════ */}
      <section id="home" className="sp-section home-section">
        <div className="home-inner">
          <div className="home-left reveal">
            <h1 className="home-title"><span className="grad">Monisha M</span></h1>
            <h2 className="typewriter-wrap">
              <span className="typewriter-text">{typed}</span>
              <span className="cursor">|</span>
            </h2>
            <p className="home-role">
              Currently pursuing <strong>B.Tech in Artificial Intelligence & Data Science</strong> — with a strong interest in Full Stack Development and Software Engineering. Skilled in React, Node.js, JavaScript, MySQL, C++, Java, and Python, with experience building web applications and academic projects. Passionate about creating efficient, user-friendly 
              solutions and eager to contribute technical skills, creativity, and a growth mindset to real-world challenges.
            </p>
            <div className="tech-pills">
              {techStack.map(t => <span key={t} className="pill">{t}</span>)}
            </div>
            <div className="home-stats">
              
              <div className="stat-item"><span className="stat-num">10+</span><span className="stat-label">Certificates</span></div>
              <div className="stat-item"><span className="stat-num">4+</span><span className="stat-label">Projects</span></div>
              <div className="stat-item"><span className="stat-num">3</span><span className="stat-label">Domains</span></div>
            </div>
            <div className="home-actions">
              <button className="btn" onClick={() => scrollTo('projects')}>View My Work →</button>
              <button className="btn btn-ghost" onClick={() => scrollTo('contact')}>Connect With Me</button>
            </div>
          </div>
          <div className="home-right reveal reveal-right">
            <div className="avatar-wrap">
              <div className="avatar-ring" />
              <div className="avatar-ring-inner" />
              <div className="avatar-img"><img src={profilePhoto} alt="Monisha" /></div>
              
            </div>
          </div>
        </div>
        <a className="scroll-down" onClick={() => scrollTo('about')}>
        </a>
      </section>

      {/* ══════════════════════════════
          SECTION 2 — ABOUT
      ══════════════════════════════ */}
      <section id="about" className="sp-section">
        <div className="section-wrap">
          <div className="section-header reveal">
            <span className="badge">✦ About Me</span>
            <h2 className="section-title">Turning data into <span className="grad">intelligence</span></h2>
            <p className="section-sub">Passionate AIDS student building at the intersection of AI, data & web.</p>
          </div>

          <div className="about-grid">
            <div className="reveal">
              <div className="about-bio">
                <p>Hey! I'm <strong>Monisha</strong> — a passionate B.Tech student specializing in <strong>Artificial Intelligence & Data Science </strong> I have practical experience working with technologies such as React, JavaScript, Node.js, MySQL, C++, Java, and Python. Through academic projects, certifications, and continuous learning, I have developed technical skills that enable me to design and build efficient, user-friendly applications.
                I am passionate about exploring new technologies, enhancing my development skills, and taking on challenges that contribute to both personal and professional growth. My goal is to build innovative software solutions and establish a successful career in the technology industry.</p>
              </div>
              <div style={{ marginTop: '1.5rem' }}>
                <p className="sub-label">Key Coursework</p>
                <div className="tech-pills" style={{ gap: '0.4rem', marginTop: '0.6rem' }}>
                  {coursework.map(c => <span key={c} className="pill">{c}</span>)}
                </div>
              </div>
              <div className="skills-section">
                <p className="sub-label">Technical Skills</p>
                <div className="skills-grid">
                  {skills.map(({ name, level }) => (
                    <div key={name} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{name}</span>
                        <span className="skill-pct">{level}%</span>
                      </div>
                      <div className="skill-bar"><div className="skill-fill" style={{ width: `${level}%` }} /></div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="reveal reveal-right">
              <p className="sub-label">Education & Journey</p>
              <div className="timeline">
                {timeline.map((item, i) => (
                  <div key={i} className="timeline-item">
                    <div className="timeline-dot">{item.icon}</div>
                    <div className="timeline-content">
                      <h4>{item.title}</h4>
                      
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="services-grid" style={{ marginTop: '3rem' }}>
            {services.map((s, i) => (
              <div key={i} className="service-card reveal" style={{ animationDelay: `${i * 0.15}s` }}>
                <div className="service-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SECTION 3 — SKILLS
      ══════════════════════════════ */}
      <section id="skills" className="sp-section sp-alt">
        <div className="section-wrap">
          <div className="section-header reveal">
            <span className="badge">✦ My Skills</span>
            <h2 className="section-title">Technical <span className="grad">Expertise</span></h2>
            <p className="section-sub">Technologies and tools I work with to build intelligent systems.</p>
          </div>

          <div className="skills-category-grid">
            {skillCategories.map((cat, ci) => (
              <div key={ci} className="skill-category-card reveal" style={{ animationDelay: `${ci * 0.1}s` }}>
                <div className="skill-category-header">
                  <span className="skill-category-icon">{cat.icon}</span>
                  <h3 className="skill-category-title">{cat.title}</h3>
                </div>
                <div className="skill-tags-wrap">
                  {cat.skills.map((s, si) => (
                    <span key={si} className="skill-tag">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="skills-bar-wrap reveal" style={{ marginTop: '4rem' }}>
            <h3 className="skills-bar-title">Proficiency Levels</h3>
            <div className="skills-grid" style={{ marginTop: '1.5rem' }}>
              {skills.map(({ name, level }) => (
                <div key={name} className="skill-item">
                  <div className="skill-header">
                    <span className="skill-name">{name}</span>
                    <span className="skill-pct">{level}%</span>
                  </div>
                  <div className="skill-bar"><div className="skill-fill" style={{ width: `${level}%` }} /></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SECTION 4 — PROJECTS
      ══════════════════════════════ */}
      <section id="projects" className="sp-section sp-alt">
        <div className="section-wrap">
          <div className="section-header reveal">
            <span className="badge">✦ My Work</span>
            <h2 className="section-title">Featured <span className="grad">Projects</span></h2>
            <p className="section-sub">Real-world projects built with modern technologies.</p>
          </div>

          <div className="filter-bar reveal">
            {filters.map(f => (
              <button key={f} className={`filter-btn ${activeFilter === f ? 'active' : ''}`} onClick={handleFilter(f)}>{f}</button>
            ))}
          </div>

          <div className="projects-grid">
            {filtered.map((p, i) => (
              <div key={p.id} className="project-card reveal" style={{ animationDelay: `${i * 0.1}s` }} onClick={goToDetail(p.id)}>
                <div className="project-thumb" style={{ background: p.bg }}>
                  <span style={{ position: 'relative', zIndex: 1, fontSize: '3.5rem' }}>{p.emoji}</span>
                </div>
                <div className="project-body">
                  <div className="project-tags">
                    {p.tags.map((t, ti) => <span key={t} className={`tag ${p.tagColors[ti]}`}>{t}</span>)}
                  </div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
                <div className="project-footer">
                  <a href={p.live} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()} className="proj-link">Live →</a>
                  <span className="project-arrow">View Details →</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SECTION 4 — ACHIEVEMENTS
      ══════════════════════════════ */}
      <section id="achievements" className="sp-section">
        <div className="section-wrap">
          <div className="section-header reveal">
            <span className="badge">✦ Certifications</span>
            <h2 className="section-title">My <span className="grad">Achievements</span></h2>
            <p className="section-sub">Professional certifications that validate my skills.</p>
          </div>
          <div className="certificate-grid">
            {certificates.map((cert, i) => (
              <div key={cert.id} className="certificate-card reveal" style={{ animationDelay: `${i * 0.08}s` }} onClick={() => setLightbox(cert.img)}>
                <div className="certificate-thumb">
                  <img src={cert.img} alt={cert.title} className="certificate-image" />
                  <div className="cert-overlay"><span>🔍 View</span></div>
                </div>
                <div className="certificate-body">
                  <h3>{cert.title}</h3>
                  <p>{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          SECTION 5 — CONTACT
      ══════════════════════════════ */}
      <section id="contact" className="sp-section sp-alt">
        <div className="section-wrap">
          <div className="section-header reveal">
            <span className="badge">✦ Get In Touch</span>
            <h2 className="section-title">Let's build something <span className="grad">amazing</span></h2>
            <p className="section-sub">Open to opportunities, collaborations, and conversations.</p>
          </div>
          <div className="contact-grid">
            <div className="reveal">
              <p className="about-bio" style={{ marginBottom: '1.5rem' }}>
                I'm currently open to new opportunities — internships, freelance projects, or just a chat about AI & tech. My inbox is always open!
              </p>
              <div className="contact-info">
                {contactInfo.map(item => (
                  <a key={item.label} href={item.link} target="_blank" rel="noreferrer" className="contact-item">
                    <div className="contact-icon">{item.icon}</div>
                    <div className="contact-item-text">
                      <span className="contact-item-label">{item.label}</span>
                      <span className="contact-item-value">{item.value}</span>
                    </div>
                    <span className="contact-arrow">→</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="contact-form-card reveal reveal-right">
              {sent ? (
                <div className="success-msg">
                  <span className="success-icon">🎉</span>
                  <h3>Message Sent!</h3>
                  <p>Thanks for reaching out. I'll get back to you within 24 hours.</p>
                  <button className="btn" onClick={() => setSent(false)}>Send Another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div className="form-row">
                    <div className="form-group"><label>Full Name</label><input name="name" placeholder="Your Name" value={form.name} onChange={handleChange} required /></div>
                    <div className="form-group"><label>Email</label><input name="email" type="email" placeholder="your@email.com" value={form.email} onChange={handleChange} required /></div>
                  </div>
                  <div className="form-group"><label>Subject</label><input name="subject" placeholder="Project / Internship / Collaboration" value={form.subject} onChange={handleChange} required /></div>
                  <div className="form-group"><label>Message</label><textarea name="message" placeholder="Tell me more..." rows={5} value={form.message} onChange={handleChange} required /></div>
                  <button type="submit" className="form-submit">Send Message →</button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Monisha M</p>
        <div className="footer-dots">
          {navLinks.map(({ id, label }) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
      </footer>

      {/* ── LIGHTBOX ── */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <div className="lightbox-inner" onClick={e => e.stopPropagation()}>
            <button className="lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <img src={lightbox} alt="Certificate" />
          </div>
        </div>
      )}

      {/* ── SCROLL TO TOP ── */}
      <button className="scroll-top" onClick={() => scrollTo('home')} title="Back to top">↑</button>
    </>
  )
}
