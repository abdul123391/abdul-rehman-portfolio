import { ArrowUp } from 'lucide-react'
import './Footer.css'

interface FooterProps {
  brandName: string
  totalFrames: number
  onBackToTop: () => void
}

const FOOTER_LINKS = [
  { label: 'Home', href: '#sequence', isTop: true },
  { label: 'About', href: '#about', isTop: false },
  { label: 'Projects', href: '#projects', isTop: false },
  { label: 'Skills', href: '#skills', isTop: false },
  { label: 'Experience', href: '#experience', isTop: false },
  { label: 'Contact', href: '#contact', isTop: false },
]

export function Footer({ brandName, totalFrames, onBackToTop }: FooterProps) {
  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isTop: boolean,
  ) => {
    event.preventDefault()
    if (isTop) {
      onBackToTop()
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
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-brand-dot" aria-hidden="true" />
            <span>{brandName}</span>
          </div>

          <button
            id="footer-back-to-top"
            type="button"
            className="footer-back-top"
            onClick={onBackToTop}
          >
            <ArrowUp size={13} strokeWidth={1.6} aria-hidden="true" />
            <span>Back to top</span>
          </button>
        </div>

        <div className="footer-bottom">
          <span>
            Electrical Engineering &amp; Technology Portfolio · Pakistan · {totalFrames}-frame
            hero
          </span>
          <nav className="footer-nav" aria-label="Footer navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href, link.isTop)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
