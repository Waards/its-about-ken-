import { educationFacts, skillGroups } from '../data/resume'
import { PixelIcon } from './PixelArt'
import { Reveal, SplitHeading } from './Reveal'

export default function Skills() {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-top">
          <span className="section-label">
            <i aria-hidden="true" />
            05 / The toolkit
          </span>
          <span className="section-top__note">Tools change. Thinking transfers.</span>
        </div>

        <div className="skills__intro">
          <SplitHeading
            className="skills__title"
            lines={[
              'A full pipeline',
              <>
                in one <span className="hl">toolkit.</span>
              </>,
            ]}
          />
          <Reveal className="skills__intro-text" delay={0.08}>
            <p>
              Five toolboxes I reach into depending on the build — the front end, the
              data, the automations, and the people around them. No buzzword padding;
              just tools I&apos;ve actually shipped with.
            </p>
            <span className="skills__micro">FRONTEND → BACKEND → AUTOMATION → OPS</span>
          </Reveal>
          <div
            className="skills__decor"
            data-scroll
            data-scroll-speed="0.1"
            aria-hidden="true"
          >
            <PixelIcon name="star" size={62} />
          </div>
        </div>

        <div className="skills__bento">
          {skillGroups.map((group, index) => (
            <Reveal
              key={group.id}
              className={`skill-wrap skill-wrap--${group.id}`}
              delay={(index % 3) * 0.06}
              y={28}
            >
              <article className={`skill-card skill-card--${group.id}`}>
                <div className="skill-card__top">
                  <span className="skill-card__icon">
                    <PixelIcon name={group.icon} size={22} />
                  </span>
                  <span className="skill-card__index">{group.index} / 05</span>
                </div>

                <h3 className="skill-card__title">{group.title}</h3>
                <p className="skill-card__blurb">{group.blurb}</p>

                <ul className="skill-card__tags" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="education" delay={0.08}>
          {educationFacts.map((fact) => (
            <div className="education__item" key={fact.label}>
              <span className="education__icon" aria-hidden="true">
                <PixelIcon name={fact.icon} size={18} />
              </span>
              <div>
                <span className="education__label">{fact.label}</span>
                <strong>{fact.title}</strong>
                <p>{fact.detail}</p>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
