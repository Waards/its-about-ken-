import { useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react'
import { profile } from '../data/resume'
import { PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

function GitHubIcon({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 2.9-.39c.98 0 1.97.13 2.9.39 2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.43-2.69 5.41-5.25 5.69.41.36.78 1.06.78 2.14 0 1.54-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  )
}

function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.top = '-1000px'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  document.body.removeChild(area)
  return ok
}

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => () => window.clearTimeout(timerRef.current), [])

  const copyEmail = async () => {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(profile.email)
        ok = true
      }
    } catch {
      ok = false
    }
    if (!ok) ok = fallbackCopy(profile.email)

    if (ok) {
      setCopied(true)
      window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 2200)
    }
  }

  return (
    <section id="contact" className="section contact">
      <div
        className="contact__decor contact__decor--star"
        data-scroll
        data-scroll-speed="0.1"
        aria-hidden="true"
      >
        <PixelIcon name="star" size={132} />
      </div>

      <div className="container contact__grid">
        <div className="contact__copy">
          <div className="section-top section-top--contact">
            <span className="section-label">
              <i aria-hidden="true" />
              06 / Next mission
            </span>
            <span className="section-top__note">Open to freelance &amp; full-time</span>
          </div>

          <SplitHeading
            className="contact__title"
            lines={['Got a messy system', 'or a bold idea?']}
          />

          <Reveal delay={0.06}>
            <p className="contact__lead">
              Let&apos;s turn it into something fast, connected, and running without
              you babysitting it. Tell me what&apos;s slowing your team down — I&apos;ll
              tell you how I&apos;d fix it.
            </p>
          </Reveal>

          <Reveal className="contact__actions" delay={0.1}>
            <a
              className="btn btn--lg btn--ink-on-lime"
              href={`mailto:${profile.email}?subject=${encodeURIComponent('Project inquiry — let’s build something')}`}
            >
              Start a conversation
              <ArrowUpRight size={18} strokeWidth={2.4} aria-hidden="true" />
            </a>
            <a
              className="btn btn--lg btn--outline"
              href={profile.resume}
              download={profile.resumeDownloadName}
            >
              Download résumé
              <Download size={17} strokeWidth={2.2} aria-hidden="true" />
            </a>
          </Reveal>

          <div className="contact__pixels" aria-hidden="true">
            <PixelIcon name="bolt" size={26} />
            <span />
            <PixelIcon name="heart" size={24} />
            <span />
            <PixelIcon name="star" size={26} />
            <em>INSERT COIN · LET&apos;S BUILD</em>
          </div>
        </div>

        <Reveal className="contact-card-wrap" delay={0.12} y={32}>
          <div className="contact-card">
            <div className="contact-card__head">
              <span className="contact-card__status">
                <i aria-hidden="true" />
                AVAILABLE FOR WORK
              </span>
              <span>ID: KT—2026</span>
            </div>

            <div className="contact-card__list">
              <div className="contact-row">
                <span className="contact-row__icon">
                  <Mail size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <small>Email</small>
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
                <button
                  type="button"
                  className={`copy-btn ${copied ? 'is-copied' : ''}`}
                  onClick={copyEmail}
                  aria-label={copied ? 'Email address copied' : 'Copy email address'}
                >
                  {copied ? (
                    <Check size={15} strokeWidth={2.4} aria-hidden="true" />
                  ) : (
                    <Copy size={15} strokeWidth={2.2} aria-hidden="true" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                className="contact-row contact-row--link"
                href={profile.phoneHref}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-row__icon">
                  <Phone size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <small>WhatsApp</small>
                  <span>{profile.phoneDisplay}</span>
                </div>
                <ArrowUpRight
                  className="contact-row__go"
                  size={18}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>

              <div className="contact-row">
                <span className="contact-row__icon">
                  <MapPin size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <small>Based in</small>
                  <span>{profile.location}</span>
                </div>
              </div>

              <a
                className="contact-row contact-row--link"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <span className="contact-row__icon">
                  <GitHubIcon size={18} />
                </span>
                <div className="contact-row__body">
                  <small>GitHub</small>
                  <span>github.com/Waards</span>
                </div>
                <ArrowUpRight
                  className="contact-row__go"
                  size={18}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>

              <a
                className="contact-row contact-row--link"
                href={profile.resume}
                download={profile.resumeDownloadName}
              >
                <span className="contact-row__icon">
                  <Download size={18} strokeWidth={2} aria-hidden="true" />
                </span>
                <div className="contact-row__body">
                  <small>Résumé</small>
                  <span>{profile.resumeDownloadName}</span>
                </div>
                <ArrowUpRight
                  className="contact-row__go"
                  size={18}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
              </a>
            </div>

            <div className="contact-card__foot">
              <span>Usually replies within a day</span>
              <span>PH · UTC+8</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
