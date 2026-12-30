import { motion, useReducedMotion } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1]

export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 26,
  duration = 0.7,
  once = true,
  amount = 0.18,
}) {
  const reduceMotion = useReducedMotion()

  if (reduceMotion) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

export function SplitHeading({ as: Tag = 'h2', lines = [], className = '' }) {
  return (
    <Tag className={`split-heading ${className}`} data-reveal-heading>
      {lines.map((line, index) => (
        <span className="reveal-line" key={index}>
          <span className="reveal-line__inner">
            {index > 0 ? ' ' : null}
            {line}
          </span>
        </span>
      ))}
    </Tag>
  )
}
