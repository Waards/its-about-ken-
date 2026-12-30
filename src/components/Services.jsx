import { motion, useReducedMotion } from 'framer-motion'
import { Download } from 'lucide-react'
import { profile, services } from '../data/resume'
import { PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

export default function Services() {
  const reduceMotion = useReducedMotion()

  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="section-top">
          <span className="section-label">
            <i aria-hidden="true" />
            02 / What I do
          </span>
          <span className="section-top__note">Strategy → build → automate</span>
        </div>

        <div className="services__intro">
          <SplitHeading
            className="services__title"
            lines={[
              'Your whole pipeline,',
              <>
                under <span className="hl">one roof.</span>
              </>,
            ]}
          />
          <Reveal className="services__intro-text" delay={0.08}>
            <p>
              From the first wireframe to the CRM notification, I build the pieces and
              connect them — so your website doesn&apos;t just look good, it pulls its
              weight.
            </p>
            <span className="services__micro">BUILD → CONNECT → AUTOMATE</span>
          </Reveal>
          <div
            className="services__decor"
            data-scroll
            data-scroll-speed="0.1"
            aria-hidden="true"
          >
            <PixelIcon name="bolt" size={68} />
          </div>
        </div>

        <div className="services__grid">
          {services.map((service, index) => (
            <Reveal
              key={service.id}
              className="service-wrap"
              delay={(index % 2) * 0.08 + Math.floor(index / 2) * 0.05}
            >
              <motion.article
                className={`service-card service-card--${service.tone}`}
                whileHover={reduceMotion ? undefined : { y: -6 }}
                transition={{ type: 'spring', stiffness: 320, damping: 24 }}
              >
                <div className="service-card__top">
                  <span className="service-card__icon">
                    <PixelIcon name={service.icon} size={26} />
                  </span>
                  <span className="service-card__index">{service.index} / 04</span>
                </div>

                <h3>{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>

                <ul className="service-card__tags" aria-label={`${service.title} toolkit`}>
                  {service.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </motion.article>
            </Reveal>
          ))}
        </div>

        <Reveal className="services__extra" delay={0.08}>
          <span className="services__extra-icon" aria-hidden="true">
            <PixelIcon name="heart" size={22} />
          </span>
          <p>
            <strong>Beyond the build:</strong> recruiting &amp; interviewing,
            onboarding, contracts, team coordination, executive support, and
            HIPAA-compliant admin — all in the same toolkit.
          </p>
          <a
            className="text-link"
            href={profile.resume}
            download={profile.resumeDownloadName}
          >
            See the full résumé
            <Download size={15} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
