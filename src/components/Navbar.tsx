import { useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const links = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Projects', path: '/projects' },
  { label: 'Achievements', path: '/achievements' },
  { label: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()

  const handleNav = useCallback(
    (path: string) => () => navigate(path),
    [navigate]
  )

  return (
    <nav className="navbar">
      <span className="navbar-logo" onClick={handleNav('/')} style={{ cursor: 'pointer' }}>
       
      </span>
      <div className="navbar-links">
        {links.map(({ label, path }) => (
          <button
            key={path}
            onClick={handleNav(path)}
            className={location.pathname === path ? 'active' : ''}
          >
            {label}
          </button>
        ))}
        <button className="navbar-cta" onClick={handleNav('/contact')}>
          Hire Me
        </button>
      </div>
    </nav>
  )
}
