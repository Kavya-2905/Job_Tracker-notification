import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Nav.css'

const NAV_ITEMS = [
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/saved', label: 'Saved' },
  { path: '/digest', label: 'Digest' },
  { path: '/settings', label: 'Settings' },
  { path: '/proof', label: 'Proof' },
]

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="kn-tracker-nav">
      <NavLink to="/" className="kn-tracker-nav__brand">
        Job Notification Tracker
      </NavLink>

      <button
        type="button"
        className="kn-tracker-nav__toggle"
        aria-expanded={menuOpen}
        aria-controls="kn-tracker-nav-menu"
        onClick={() => setMenuOpen((o) => !o)}
      >
        <span className="kn-tracker-nav__toggle-icon" aria-hidden />
      </button>

      <nav
        id="kn-tracker-nav-menu"
        className={`kn-tracker-nav__menu ${menuOpen ? 'kn-tracker-nav__menu--open' : ''}`}
      >
        {NAV_ITEMS.map(({ path, label }) => (
          <NavLink
            key={path}
            to={path}
            className={({ isActive }) =>
              `kn-tracker-nav__link ${isActive ? 'kn-tracker-nav__link--active' : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
