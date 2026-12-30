import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 520, damping: 38, mass: 0.35 })
  const springY = useSpring(y, { stiffness: 520, damping: 38, mass: 0.35 })

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateEnabled = () => {
      const next = finePointer.matches && !reduceMotion.matches
      setEnabled(next)
      document.documentElement.classList.toggle('has-custom-cursor', next)
    }

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      const target = event.target
      if (target instanceof Element) {
        setHovering(Boolean(target.closest('a, button, [data-cursor="hover"]')))
      }
    }

    updateEnabled()
    finePointer.addEventListener('change', updateEnabled)
    reduceMotion.addEventListener('change', updateEnabled)
    window.addEventListener('pointermove', onMove, { passive: true })

    return () => {
      finePointer.removeEventListener('change', updateEnabled)
      reduceMotion.removeEventListener('change', updateEnabled)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.classList.remove('has-custom-cursor')
    }
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div
      className={`cursor ${hovering ? 'is-hovering' : ''}`}
      style={{ x: springX, y: springY }}
      animate={{ scale: hovering ? 1.75 : 1 }}
      transition={{ type: 'spring', stiffness: 360, damping: 26 }}
      aria-hidden="true"
    />
  )
}
