import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Download } from 'lucide-react'
import {
  categoryIcons,
  categoryLabels,
  experience,
  experienceFilters,
} from '../data/experience'
import { profile } from '../data/resume'
import { requestScrollRefresh } from '../lib/scroll'
import { PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

const EASE = [0.22, 1, 0.36, 1]

export default function Experience() {
  const [activeFilter, setActiveFilter] = useState('all')
  const reduceMotion = useReducedMotion()

  const counts = useMemo(() => {
    const base = { all: experience.length }
    experience.forEach((job) => {
      base[job.category] = (base[job.category] || 0) + 1
    })
    return base
  }, [])

  const numbered = useMemo(
    () => experience.map((job, index) => ({ ...job, num: String(index + 1).padStart(2, '0') })),
    [],
  )

  const visible =
    activeFilter === 'all'
      ? numbered
      : numbered.filter((job) => job.category === activeFilter)

  const activeLabel =
    experienceFilters.find((filter) => filter.id === activeFilter)?.label || 'All roles'

  const handleFilter = (id) => {
    if (id === activeFilter) return
    setActiveFilter(id)
    requestScrollRefresh(650)
  }

  return (
    <section id="experience" className="section experience">
      <div className="container">
        <div className="experience__top">
          <div className="experience__heading">
            <span className="section-label section-label--lime">
              <i aria-hidden="true" />
              04 / Career log
            </span>
            <SplitHeading
              className="experience__title"
              lines={[
                'Every level',
                <span className="experience__hl" key="unlocked">
                  unlocked.
                </span>,
              ]}
            />
          </div>

          <Reveal className="hud" delay={0.1}>
            <div className="hud__bar">
              <span className="hud__bar-title">
                <i aria-hidden="true" />
                SAVE FILE 01
              </span>
              <span>KENAZ.SAV</span>
            </div>
            <dl className="hud__rows">
              <div>
                <dt>PLAYER</dt>
                <dd>Kenaz Torres</dd>
              </div>
              <div>
                <dt>CLASS</dt>
                <dd>Full-stack + automation</dd>
              </div>
              <div>
                <dt>CHAPTERS</dt>
                <dd>10 roles · 2019 → 2026</dd>
              </div>
              <div>
                <dt>RUN MODE</dt>
                <dd>Remote · worldwide</dd>
              </div>
            </dl>
            <div className="hud__bars" aria-hidden="true">
              {Array.from({ length: 18 }).map((_, index) => (
                <span key={index} />
              ))}
            </div>
          </Reveal>
        </div>

        <div className="experience__controls">
          <Reveal className="experience__blurb">
            <p>
              From freelance sites in 2019 to full-stack builds, GHL systems, and
              leading a technical audit — every role added a new move. Filter the log
              to see how it all stacks up.
            </p>
          </Reveal>

          <Reveal className="filters-wrap" delay={0.08}>
            <div className="filters" role="group" aria-label="Filter experience by focus">
              {experienceFilters.map((filter) => {
                const isActive = activeFilter === filter.id
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={`filter ${isActive ? 'is-active' : ''}`}
                    onClick={() => handleFilter(filter.id)}
                    aria-pressed={isActive}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="experience-filter-bg"
                        className="filter__bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      />
                    )}
                    <span className="filter__label">{filter.label}</span>
                    <span className="filter__count">{counts[filter.id] || 0}</span>
                  </button>
                )
              })}
            </div>
          </Reveal>
        </div>

        <p className="sr-only" role="status">
          Showing {visible.length} {activeLabel.toLowerCase()}
        </p>

        <motion.div layout className="experience__list">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((job, index) => (
              <motion.article
                layout
                key={job.id}
                className={`job job--${job.category}`}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.5,
                    ease: EASE,
                    delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.24),
                  },
                }}
                exit={
                  reduceMotion
                    ? { opacity: 0, transition: { duration: 0.1 } }
                    : { opacity: 0, y: -12, transition: { duration: 0.2, ease: 'easeIn' } }
                }
                transition={{ layout: { duration: 0.45, ease: EASE } }}
              >
                <div className="job__rail" aria-hidden="true">
                  <span className="job__num">{job.num}</span>
                  <span className="job__icon">
                    <PixelIcon name={categoryIcons[job.category]} size={20} />
                  </span>
                </div>

                <div className="job__main">
                  <div className="job__top">
                    <div className="job__heading">
                      <span className="job__date">{job.date}</span>
                      <h3 className="job__role">{job.role}</h3>
                      <p className="job__meta">
                        <strong>{job.company}</strong>
                        <span aria-hidden="true">·</span>
                        {job.meta}
                      </p>
                    </div>
                    <span className="job__badge">
                      <PixelIcon name={categoryIcons[job.category]} size={11} />
                      {categoryLabels[job.category]}
                    </span>
                  </div>

                  <ul className="job__bullets">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>
                        <span className="job__bullet" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="experience__foot">
          <p>Prefer the one-page version?</p>
          <a
            className="btn btn--sm btn--lime"
            href={profile.resume}
            download={profile.resumeDownloadName}
          >
            Download résumé
            <Download size={15} strokeWidth={2.3} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  )
}
