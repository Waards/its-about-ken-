import { ArrowUpRight } from 'lucide-react'
import { caseStudies } from '../data/cases'
import { profile } from '../data/resume'
import { AscendVisual, CiananVisual, HokalashVisual } from './CaseVisuals'
import { PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

const visuals = {
  ascend: AscendVisual,
  cianan: CiananVisual,
  hokalash: HokalashVisual,
}

const visualLabels = {
  ascend:
    'Illustration of a lead flow monitor showing the Base44 website connected to GoHighLevel and Kixie plus n8n, all marked restored.',
  cianan:
    'Illustration of the CIANAN admin dashboard with a weighted attendance chart and stock movement rows.',
  hokalash:
    'Illustration of the Hokalash skincare storefront with a GoHighLevel and n8n workflow card.',
}

function CaseCard({ item }) {
  const Visual = visuals[item.id]

  return (
    <article className={`case case--${item.id}`}>
      <Reveal className="case__visual-wrap" y={30} amount={0.12}>
        <div
          className={`case__visual case__visual--${item.id}`}
          role="img"
          aria-label={visualLabels[item.id]}
          data-parallax-scope
        >
          <Visual />
        </div>
      </Reveal>

      <div className="case__content">
        <Reveal>
          <div className="case__meta">
            <span className="case__num">CASE_{item.number}</span>
            <span className="case__cat">{item.category}</span>
            <span className="case__year">{item.year}</span>
          </div>
        </Reveal>

        <Reveal delay={0.04}>
          <h3 className="case__title">
            {item.titleLines.map((line) => (
              <span className="case__title-line" key={line}>
                {line}
              </span>
            ))}
          </h3>
        </Reveal>

        <Reveal delay={0.07}>
          <p className="case__summary">{item.summary}</p>
        </Reveal>

        <Reveal delay={0.09}>
          <p className="case__extra">{item.extra}</p>
        </Reveal>

        <Reveal delay={0.11}>
          <ul className="case__deliverables" aria-label="What was delivered">
            {item.deliverables.map((deliverable) => (
              <li key={deliverable}>
                <PixelIcon name="check" size={12} />
                {deliverable}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.13}>
          <a
            className="case__link"
            href={`mailto:${profile.email}?subject=${encodeURIComponent(item.mailSubject)}`}
          >
            Discuss a build like this
            <ArrowUpRight size={17} strokeWidth={2.3} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </article>
  )
}

export default function Work() {
  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="section-top">
          <span className="section-label">
            <i aria-hidden="true" />
            03 / Selected work
          </span>
          <span className="section-top__note">Case files · 01 — 03</span>
        </div>

        <div className="work__intro">
          <SplitHeading
            className="work__title"
            lines={[
              'Work that',
              <>
                had to <span className="hl hl--coral">work.</span>
              </>,
            ]}
          />
          <Reveal className="work__intro-text" delay={0.08}>
            <p>
              A few builds I&apos;m proud of — not just because they launched, but
              because they fixed something real: a lead flow that had stopped, an HR
              and inventory process stuck in spreadsheets, a funnel that ended at the
              click.
            </p>
            <span className="work__micro">REAL BRIEFS · REAL SYSTEMS · IN PRODUCTION</span>
          </Reveal>
        </div>

        <div className="work__list">
          {caseStudies.map((item) => (
            <CaseCard key={item.id} item={item} />
          ))}
        </div>

        <Reveal className="work__foot">
          <p>More builds, experiments, and works-in-progress live on GitHub.</p>
          <a
            className="text-link"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            Visit github.com/Waards
            <ArrowUpRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
