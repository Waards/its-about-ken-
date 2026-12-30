import { principles } from '../data/cases'
import { PixelAvatar, PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-top">
          <span className="section-label">
            <i aria-hidden="true" />
            01 / About
          </span>
          <span className="section-top__note">The human behind the stack</span>
        </div>

        <div className="about__grid">
          <div className="about__left">
            <div className="about__heading-wrap">
              <SplitHeading
                className="about__title"
                lines={[
                  "Engineer's eye.",
                  "Operator's brain.",
                  <>
                    Builder&apos;s <span className="hl">hands.</span>
                  </>,
                ]}
              />
              <div
                className="about__decor"
                data-scroll
                data-scroll-speed="0.1"
                aria-hidden="true"
              >
                <PixelIcon name="star" size={74} />
              </div>
            </div>

            <Reveal className="about__card-reveal" delay={0.1}>
              <aside className="player-card" aria-label="Kenaz Torres at a glance">
                <div className="player-card__head">
                  <span className="player-card__avatar">
                    <PixelAvatar size={44} />
                  </span>
                  <div className="player-card__id">
                    <span className="player-card__name">KENAZ.TORRES</span>
                    <span className="player-card__sub">PLAYER CARD · EST. 2019</span>
                  </div>
                  <span className="player-card__xp">XP 5+</span>
                </div>

                <dl className="player-card__rows">
                  <div>
                    <dt>BASE</dt>
                    <dd>Silang, Cavite PH · UTC+8</dd>
                  </div>
                  <div>
                    <dt>CLASS</dt>
                    <dd>Full-stack + automation</dd>
                  </div>
                  <div>
                    <dt>MODE</dt>
                    <dd>Remote-first · worldwide</dd>
                  </div>
                </dl>

                <div className="player-card__foot">
                  <span className="player-card__hp">
                    <i aria-hidden="true" />
                    AVAILABLE FOR NEW QUESTS
                  </span>
                  <span className="player-card__build">v2026.1</span>
                </div>
              </aside>
            </Reveal>
          </div>

          <div className="about__right">
            <Reveal>
              <p className="about__lead">
                I&apos;m Kenaz — a full-stack developer and automation specialist who
                actually likes the messy parts: the broken sync, the manual handoff,
                the page that should load faster.
              </p>
            </Reveal>

            <div className="about__body">
              <Reveal delay={0.06}>
                <p>
                  Over the last 5+ years, I&apos;ve shipped responsive web apps with
                  React, Vue, and PHP, built GoHighLevel funnels and n8n workflows, and
                  led a technical audit that restored a live website-to-CRM pipeline.
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <p>
                  I&apos;ve also hired and coordinated teams, managed executive
                  calendars, and handled HIPAA-compliant patient workflows. That mix
                  lets me move between code, operations, and people without losing the
                  plot.
                </p>
              </Reveal>
            </div>

            <div className="principles">
              <span className="principles__label">HOW I WORK</span>
              {principles.map((principle, index) => (
                <Reveal
                  key={principle.index}
                  className="principle"
                  delay={index * 0.06}
                >
                  <span className="principle__num">{principle.index}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
