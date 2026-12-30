import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Download, X } from 'lucide-react'
import { headerLinks, navLinks, profile } from '../data/resume'
import { scrollToSelector, setScrollLocked } from '../lib/scroll'
import { PixelIcon } from './PixelArt'

export function Brand({ light = false, onClick, as = 'a', ...rest }) {
  const classes = `brand ${light ? 'brand--light' : ''}`
  const content = (
    <>
      <span className="brand__mark" aria-hidden="true">
        K
      </span>
      <span className="brand__text">
        kenaz<span>.torres</span>
      </span>
    </>
  )

  if (as === 'button') {
    return (
      <button type="button" className={classes} onClick={onClick} {...rest}>
        {content}
      </button>
    )
  }

  return (
    <a
      href="#top"
      className={classes}
      onClick={(event) => {
        event.preventDefault()
        onClick?.()
      }}
      {...rest}
    >
      {content}
    </a>
  )
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const menuRef = useRef(null)
  const closeBtnRef = useRef(null)
  const lastFocusedRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const ids = headerLinks.map((link) => link.href.slice(1))
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return undefined

    lastFocusedRef.current = document.activeElement
    setScrollLocked(true)
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 120)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab' || !menuRef.current) return
      const focusable = menuRef.current.querySelectorAll(
        'a[href], button:not([disabled])',
      )
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const onResize = () => {
      if (window.innerWidth > 1060) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)

    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
      setScrollLocked(false)
      if (lastFocusedRef.current instanceof HTMLElement) {
        lastFocusedRef.current.focus({ preventScroll: true })
      }
    }
  }, [menuOpen])

  const handleNavClick = useCallback((event, href) => {
    event.preventDefault()
    scrollToSelector(href)
  }, [])

  const closeMenuAndGo = useCallback((href) => {
    setMenuOpen(false)
    window.setTimeout(() => scrollToSelector(href), 80)
  }, [])

  return (
    <>
      <header className={`header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="header__inner container">
          <Brand onClick={() => scrollToSelector('#top')} aria-label="Kenaz Torres — back to top" />

          <nav className="header__nav" aria-label="Primary">
            {headerLinks.map((link) => {
              const id = link.href.slice(1)
              const isActive = activeSection === id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`nav-link ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(event) => handleNavClick(event, link.href)}
                >
                  <span className="nav-link__dot" aria-hidden="true" />
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="header__actions">
            <a
              className="btn btn--sm btn--ghost header__resume"
              href={profile.resume}
              download={profile.resumeDownloadName}
            >
              <Download size={15} strokeWidth={2.2} aria-hidden="true" />
              Résumé
            </a>
            <button
              type="button"
              className="btn btn--sm btn--primary header__talk"
              onClick={() => scrollToSelector('#contact')}
              data-cursor="hover"
            >
              Let&apos;s talk
              <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
            </button>
          </div>

          <button
            type="button"
            className="menu-btn"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label="Open navigation menu"
          >
            <span>Menu</span>
            <span className="menu-btn__grid" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="site-menu"
            ref={menuRef}
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            data-lenis-prevent
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="menu__pixel menu__pixel--star" aria-hidden="true">
              <PixelIcon name="star" size={260} />
            </div>
            <div className="menu__pixel menu__pixel--bolt" aria-hidden="true">
              <PixelIcon name="bolt" size={150} />
            </div>

            <div className="menu__inner container">
              <div className="menu__top">
                <Brand light as="button" onClick={() => closeMenuAndGo('#top')} aria-label="Kenaz Torres — back to top" />
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="menu__close"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>Close</span>
                  <X size={19} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>

              <nav className="menu__nav" aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    className="menu__link"
                    onClick={(event) => {
                      event.preventDefault()
                      closeMenuAndGo(link.href)
                    }}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        delay: 0.2 + index * 0.055,
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                      },
                    }}
                    exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  >
                    <span className="menu__link-num">0{index + 1}</span>
                    <span className="menu__link-label">{link.label}</span>
                    <ArrowUpRight className="menu__link-arrow" size={26} strokeWidth={2} aria-hidden="true" />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                className="menu__foot"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.58, duration: 0.45 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
              >
                <div className="menu__foot-contact">
                  <span className="menu__foot-label">Say hello</span>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <div className="menu__foot-links">
                  <a href={profile.github} target="_blank" rel="noreferrer">
                    GitHub <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                  <a href={profile.resume} download={profile.resumeDownloadName}>
                    Résumé <Download size={15} aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
