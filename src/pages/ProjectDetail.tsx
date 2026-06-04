import { useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { allProjects } from './Projects'

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const project = useMemo(
    () => allProjects.find(p => p.id === Number(id)),
    [id]
  )

  const goBack = useCallback(() => navigate('/projects'), [navigate])

  if (!project) return (
    <div className="detail-wrap">
      <button className="detail-back" onClick={goBack}>← Back to Projects</button>
      <p style={{ color: 'var(--muted)' }}>Project not found.</p>
    </div>
  )

  return (
    <div className="detail-wrap">
      <button className="detail-back" onClick={goBack}>← Back to Projects</button>

      <div className="detail-hero" style={{ background: project.bg }}>
        <span style={{ fontSize: '5rem' }}>{project.emoji}</span>
      </div>

      <div className="project-tags" style={{ marginBottom: '1rem' }}>
        {project.tags.map((t, i) => (
          <span key={t} className={`tag ${project.tagColors[i]}`}>{t}</span>
        ))}
      </div>

      <h1 className="detail-title">{project.title}</h1>
      <p className="detail-desc">{project.desc}</p>
      <p className="detail-desc">
        This project was built with a focus on performance, scalability, and developer experience.
        The architecture follows clean code principles with a clear separation of concerns,
        comprehensive test coverage, and full CI/CD automation via GitHub Actions.
      </p>

      <div className="detail-meta">
        
        <span className="tag cyan">⭐ Featured Project</span>
      </div>

      <div className="detail-links">
        <a href={project.github} target="_blank" rel="noreferrer" className="link-github">
          ⬡ GitHub Repo
        </a>
        <a href={project.live} target="_blank" rel="noreferrer" className="link-live">
          ↗ Live Demo
        </a>
      </div>
    </div>
  )
}
