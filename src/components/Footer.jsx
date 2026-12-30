import { ArrowUpRight, Download } from 'lucide-react'
import { navLinks, profile } from '../data/resume'
import { scrollToSelector } from '../lib/scroll'
import { Brand } from './Header'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Brand
              light
              onClick={() => scrollToSelector('#top')}
              aria-label="Kenaz Torres — back to top"
            />
            <p>
              Full-stack developer &amp; automation specialist turning messy operations
              into fast websites, connected CRMs, and workflows that run themselves.
            </p>
            <span className="footer__status">
              <i aria-hidden="true" />
              {profile.availability} · {profile.basedShort}
            </span>
          </div>

          <div className="footer__cols">
            <div className="footer__col">
              <span className="footer__label">Explore</span>
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault()
                    scrollToSelector(link.href)
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="footer__col">
              <span className="footer__label">Elsewhere</span>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
                <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a href={`mailto:${profile.email}`}>
                Email
                <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a href={profile.website} target="_blank" rel="noreferrer">
                worksken.vercel.app
                <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a href={profile.resume} download={profile.resumeDownloadName}>
                Résumé (PDF)
                <Download size={14} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>© 2026 Kenaz Jezer Torres. All rights reserved.</span>
          <span>Built with React, GSAP, Locomotive Scroll &amp; Framer Motion.</span>
        </div>
      </div>
    </footer>
  )
}
