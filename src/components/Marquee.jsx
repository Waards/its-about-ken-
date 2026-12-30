import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { marqueeItems } from '../data/resume'
import { PixelIcon } from './PixelArt'

export default function Marquee() {
  const trackRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const tween = gsap.to(trackRef.current, {
      xPercent: -50,
      duration: 34,
      ease: 'none',
      repeat: -1,
    })

    return () => tween.kill()
  }, [])

  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" ref={trackRef}>
        {[0, 1].map((copy) => (
          <div className="marquee__group" key={copy}>
            {marqueeItems.map((item) => (
              <span className="marquee__item" key={`${copy}-${item}`}>
                <span>{item}</span>
                <PixelIcon name="star" size={13} />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
