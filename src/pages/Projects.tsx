import { useMemo, useCallback, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export const allProjects = [
  {
    id: 1,
    title: 'ShopWave — E-Commerce Platform',
    tech: 'React',
    tags: ['React', 'Node.js', 'Stripe'],
    tagColors: ['', 'cyan', 'pink'],
    emoji: '🛒',
    bg: 'linear-gradient(135deg, #1a1a3e, #2d1b69)',
    desc: 'A full-featured e-commerce platform with real-time inventory, Stripe payments, cart management, and an admin dashboard. Handles 10k+ daily transactions.',
    github: 'https://github.com',
    live: 'https://mern-intergration-z6uq.vercel.app/',
  },
  {
    id: 2,
    title: 'college event Management system',
    tech: 'javascript',
    tags: ['javascript', 'React', 'WebSockets'],
    tagColors: ['', '', 'cyan'],
    emoji: '📋',
    bg: 'linear-gradient(135deg, #0d2137, #0a3d62)',
    desc: 'A Jira-like project management tool with drag-and-drop boards, real-time collaboration via WebSockets, and team analytics. Used by 500+ teams.',
    github: 'https://github.com',
    live: 'https://college-event-management-system-l4u.vercel.app/',
  },
  { 
    id: 3,
    title: 'AI Career Path Recommendation system',
    tech: 'flask',
    tags: ['python', 'machine learning', 'flask'],
    tagColors: ['', 'cyan', 'pink'],
    emoji: '📊',
    bg: 'linear-gradient(135deg, #0f2027, #203a43)',
    desc: 'An AI-powered career path recommendation system that analyzes user skills and preferences to suggest optimal career trajectories. Built with Flask and scikit-learn, achieving 85% accuracy in user satisfaction surveys.',
    github: 'https://github.com',
    live: 'https://career-path-recommendation-ten.vercel.app/',
  }
  
  
  
]

const filters = ['All', 'React', 'TypeScript', 'Node.js', 'AWS']

export default function Projects() {
  const [active, setActive] = useState('All')
  const navigate = useNavigate()

  const filtered = useMemo(
    () => active === 'All' ? allProjects : allProjects.filter(p => p.tech === active),
    [active]
  )

  const handleFilter = useCallback((f: string) => () => setActive(f), [])

  const goToDetail = useCallback(
    (id: number) => () => navigate(`/projects/${id}`),
    [navigate]
  )

  return (
    <div className="section-wrap">
      <div className="projects-header">
        <span className="badge">✦ My Work</span>
        <h1 className="projects-title">
          Featured <span className="grad">Projects</span>
        </h1>
        <p className="projects-sub">
          A selection of real-world projects I've built — from SaaS platforms to open-source tools.
        </p>
      </div>

      <div className="filter-bar">
        {filters.map(f => (
          <button key={f} className={`filter-btn ${active === f ? 'active' : ''}`} onClick={handleFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <div className="projects-grid">
        {filtered.map(p => (
          <div key={p.id} className="project-card" onClick={goToDetail(p.id)}>
            <div className="project-thumb" style={{ background: p.bg }}>
              <span style={{ position: 'relative', zIndex: 1 }}>{p.emoji}</span>
            </div>
            <div className="project-body">
              <div className="project-tags">
                {p.tags.map((t, i) => (
                  <span key={t} className={`tag ${p.tagColors[i]}`}>{t}</span>
                ))}
              </div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
            <div className="project-footer">
              <span className="project-arrow">→</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
