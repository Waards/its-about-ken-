import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import { profile } from '../data/resume'
import { scrollToSelector } from '../lib/scroll'
import { PixelIcon } from './PixelArt'

function TiltCard({ children, className = '', max = 4.5 }) {
  const ref = useRef(null)
  const reduceMotion = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 170, damping: 20, mass: 0.5 })
  const rotateY = useSpring(0, { stiffness: 170, damping: 20, mass: 0.5 })

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === 'touch' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateY.set(px * max * 2)
    rotateX.set(-py * max * 2)
  }

  const resetTilt = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

      tl.from('.hero__eyebrow > *', {
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
      })
        .from(
          '.hero__title .line-inner',
          { yPercent: 116, rotate: 2.5, duration: 1.05, stagger: 0.085 },
          '-=0.28',
        )
        .from('.hero__lead', { y: 22, opacity: 0, duration: 0.65 }, '-=0.58')
        .from(
          '.hero__actions > *',
          { y: 16, opacity: 0, duration: 0.55, stagger: 0.09 },
          '-=0.42',
        )
        .from(
          '.hero__proof > div',
          { y: 14, opacity: 0, duration: 0.5, stagger: 0.08 },
          '-=0.38',
        )
        .from(
          '.hero-stage',
          { opacity: 0, y: 42, scale: 0.97, duration: 0.95, ease: 'power3.out' },
          0.2,
        )
        .from(
          '.console-tilt',
          { opacity: 0, y: 26, duration: 0.85, ease: 'power3.out' },
          0.3,
        )
        .from(
          '.float-card',
          {
            opacity: 0,
            scale: 0.7,
            y: 18,
            duration: 0.55,
            stagger: 0.12,
            ease: 'back.out(1.7)',
          },
          '-=0.55',
        )
        .from(
          '.pixel-sprite',
          {
            opacity: 0,
            scale: 0.3,
            rotate: -30,
            duration: 0.5,
            stagger: 0.1,
            ease: 'back.out(2)',
          },
          '-=0.5',
        )
    }, root)

    return () => ctx.revert()
  }, [])

  const goToWork = (event) => {
    event.preventDefault()
    scrollToSelector('#work')
  }

  return (
    <section className="hero" id="top" ref={root}>
      <div className="container hero__container">
        <div className="hero__grid">
          <div className="hero__copy">
            <div className="hero__eyebrow">
              <span className="status-pill">
                <i className="status-pill__dot" aria-hidden="true" />
                Open to freelance &amp; full-time
              </span>
              <span className="hero__based">
                <i aria-hidden="true" />
                Silang, Cavite · PH
              </span>
            </div>

            <h1
              className="hero__title"
              aria-label="Websites that ship. Systems that scale."
            >
              <span className="line" aria-hidden="true">
                <span className="line-inner">Websites</span>
              </span>
              <span className="line" aria-hidden="true">
                <span className="line-inner">
                  that{' '}
                  <span className="hero__ship">
                    ship<span className="hero__period">.</span>
                  </span>
                  <span className="hero__spark">
                    <PixelIcon name="star" />
                  </span>
                </span>
              </span>
              <span className="line" aria-hidden="true">
                <span className="line-inner">Systems</span>
              </span>
              <span className="line" aria-hidden="true">
                <span className="line-inner">
                  that{' '}
                  <span className="hero__scale">
                    scale<span className="hero__period">.</span>
                  </span>
                </span>
              </span>
            </h1>

            <p className="hero__lead">
              I&apos;m <strong>Kenaz</strong> — a full-stack developer and automation
              specialist with 5+ years turning messy operations into fast websites,
              connected CRMs, and workflows that run themselves.
            </p>

            <div className="hero__actions">
              <a className="btn btn--primary btn--lg" href="#work" onClick={goToWork}>
                Explore my work
                <ArrowDown size={18} strokeWidth={2.3} aria-hidden="true" />
              </a>
              <a
                className="btn btn--outline btn--lg"
                href={profile.resume}
                download={profile.resumeDownloadName}
              >
                Download résumé
                <Download size={17} strokeWidth={2.2} aria-hidden="true" />
              </a>
            </div>

            <dl className="hero__proof" aria-label="Quick facts">
              <div>
                <dt>5+ yrs</dt>
                <dd>building for the web</dd>
              </div>
              <div>
                <dt>Full-stack</dt>
                <dd>+ CRM &amp; AI automation</dd>
              </div>
              <div>
                <dt>Remote</dt>
                <dd>PH-based, worldwide</dd>
              </div>
            </dl>
          </div>

          <div className="hero-stage" aria-label="Lead pipeline illustration">
            <div
              className="hero-orb-wrap"
              data-scroll
              data-scroll-speed="0.35"
              aria-hidden="true"
            >
              <div className="hero-orb">
                <span className="hero-orb__dither" />
              </div>
            </div>

            <div className="console-wrap">
              <TiltCard className="console-tilt">
                <div className="console">
                  <div className="console__bar">
                    <span className="console__dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="console__path">kenaz://lead-pipeline</span>
                    <span className="console__live">
                      <i aria-hidden="true" /> LIVE
                    </span>
                  </div>

                  <div className="console__body">
                    <div className="console__prompt">
                      <span className="console__prompt-mark">&gt;_</span>{' '}
                      pipeline --status
                    </div>

                    <div className="flow">
                      <div className="flow-node">
                        <span className="flow-node__icon flow-node__icon--lime">
                          <PixelIcon name="code" size={22} />
                        </span>
                        <div className="flow-node__copy">
                          <span className="flow-node__tag">01 / Capture</span>
                          <strong>Website form</strong>
                          <small>New lead · just now</small>
                        </div>
                        <span className="flow-node__status">200 OK</span>
                      </div>

                      <div className="flow-link" aria-hidden="true">
                        <span className="flow-link__line">
                          <i />
                        </span>
                        <span className="flow-link__label">Base44 webhook</span>
                      </div>

                      <div className="flow-node">
                        <span className="flow-node__icon flow-node__icon--violet">
                          <PixelIcon name="database" size={22} />
                        </span>
                        <div className="flow-node__copy">
                          <span className="flow-node__tag">02 / Sync</span>
                          <strong>GoHighLevel CRM</strong>
                          <small>Contact created · tagged “hot”</small>
                        </div>
                        <span className="flow-node__status">SYNCED</span>
                      </div>

                      <div className="flow-link" aria-hidden="true">
                        <span className="flow-link__line">
                          <i className="flow-link__dot--delay" />
                        </span>
                        <span className="flow-link__label">n8n + AI</span>
                      </div>

                      <div className="flow-node">
                        <span className="flow-node__icon flow-node__icon--coral">
                          <PixelIcon name="bot" size={22} />
                        </span>
                        <div className="flow-node__copy">
                          <span className="flow-node__tag">03 / Automate</span>
                          <strong>Follow-up queued</strong>
                          <small>SMS + nurture sequence</small>
                        </div>
                        <span className="flow-node__status">SENT</span>
                      </div>
                    </div>

                    <div className="console__footer">
                      <span className="console__ok">
                        <PixelIcon name="check" size={13} />
                        ALL SYSTEMS SYNCED
                      </span>
                      <span className="console__ver">v2026.1</span>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            <div
              className="hero-float-wrap hero-float-wrap--xp"
              data-scroll
              data-scroll-speed="0.9"
              aria-hidden="true"
            >
              <div className="float-card float-card--xp">
                <PixelIcon name="star" size={22} />
                <div>
                  <strong>5+</strong>
                  <span>YEARS SHIPPING</span>
                </div>
              </div>
            </div>

            <div
              className="hero-float-wrap hero-float-wrap--sync"
              data-scroll
              data-scroll-speed="0.6"
              aria-hidden="true"
            >
              <div className="float-card float-card--sync">
                <span className="float-card__check">
                  <PixelIcon name="check" size={18} />
                </span>
                <div>
                  <small>LEAD FLOW</small>
                  <strong>Restored &amp; live</strong>
                </div>
              </div>
            </div>

            <div
              className="hero-pixel-wrap hero-pixel-wrap--bolt"
              data-scroll
              data-scroll-speed="1.2"
              aria-hidden="true"
            >
              <span className="pixel-sprite pixel-sprite--bolt">
                <PixelIcon name="bolt" size={40} />
              </span>
            </div>

            <div
              className="hero-pixel-wrap hero-pixel-wrap--star"
              data-scroll
              data-scroll-speed="0.5"
              aria-hidden="true"
            >
              <span className="pixel-sprite pixel-sprite--star">
                <PixelIcon name="star" size={28} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
