import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Product', href: '#features' },
  { label: 'Workflow', href: '#workflow' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Articles', href: '#articles' },
  { label: 'FAQ', href: '#faq' },
]

const navMotion = {
  hidden: { y: -24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.45, ease: 'easeOut' } },
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const headerRef = useRef(null)

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace('#', ''))

    const updateScrollState = () => {
      setScrolled(window.scrollY > 24)
      const current = sectionIds.reduce((currentId, sectionId) => {
        const section = document.getElementById(sectionId)
        if (!section) return currentId
        const top = section.getBoundingClientRect().top
        return top <= 140 ? sectionId : currentId
      }, 'home')
      setActiveSection(current)
    }

    updateScrollState()
    window.addEventListener('scroll', updateScrollState, { passive: true })
    return () => window.removeEventListener('scroll', updateScrollState)
  }, [])

  return (
    <>
      <div className={`topbar ${scrolled ? 'topbar-scrolled' : ''}`}>
        <p>Weekly insights on automation, AI workflows, and real builds. No fluff, just what works.</p>
      </div>
      <motion.header
        ref={headerRef}
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        aria-label="Primary navigation"
        initial="hidden"
        animate="visible"
        variants={navMotion}
      >
        <a className="brand" href="#home">
          <span className="brand-mark" aria-hidden="true"></span>
          <span>Armory</span>
        </a>

        <button
          type="button"
          className={`nav-toggle ${menuOpen ? 'open' : ''}`}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="primary-navigation" className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={activeSection === item.href.replace('#', '') ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="nav-action" href="#pricing">
          Launch app
        </a>
      </motion.header>
    </>
  )
}
