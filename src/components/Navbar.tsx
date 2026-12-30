import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, SlidersHorizontal, X } from 'lucide-react'
import './Navbar.css'

interface NavbarProps {
  brandName: string
  settingsOpen: boolean
  onToggleSettings: () => void
  onNavigateTop: () => void
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#sequence' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

export function Navbar({
  brandName,
  settingsOpen,
  onToggleSettings,
  onNavigateTop,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  const handleNavClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    event.preventDefault()
    setMobileOpen(false)

    if (id === 'home') {
      onNavigateTop()
      return
    }

    const target = document.querySelector(href)
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    target?.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <>
      <header className={`navbar${scrolled ? ' is-scrolled' : ''}${mobileOpen ? ' is-menu-open' : ''}`}>
        <nav className="navbar-inner" aria-label="Primary navigation">
          <a
            href="#sequence"
            id="nav-brand-link"
            className="navbar-brand"
            onClick={(e) => handleNavClick(e, '#sequence', 'home')}
          >
            <span className="navbar-brand-mark" aria-hidden="true" />
            <span>{brandName}</span>
          </a>

          <ul className="navbar-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  id={`nav-${item.id}-link`}
                  className="navbar-link"
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-actions">
            <button
              id="nav-settings-toggle"
              type="button"
              className="navbar-icon-btn"
              aria-expanded={settingsOpen}
              aria-controls="sequence-settings-drawer"
              aria-label="Sequence playback controls"
              title="Sequence controls"
              onClick={() => {
                setMobileOpen(false)
                onToggleSettings()
              }}
            >
              <SlidersHorizontal size={14} strokeWidth={1.6} aria-hidden="true" />
            </button>

            <button
              id="nav-mobile-toggle"
              type="button"
              className="navbar-icon-btn navbar-mobile-toggle"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? (
                <X size={16} strokeWidth={1.6} aria-hidden="true" />
              ) : (
                <Menu size={16} strokeWidth={1.6} aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-nav-menu"
        className={`mobile-menu${mobileOpen ? ' is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <ul className="mobile-menu-list">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                className="mobile-menu-link"
                onClick={(e) => handleNavClick(e, item.href, item.id)}
              >
                <span>{item.label}</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
