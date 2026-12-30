import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import LocomotiveScroll from 'locomotive-scroll'
import About from './components/About'
import BackToTop from './components/BackToTop'
import Contact from './components/Contact'
import Cursor from './components/Cursor'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Skills from './components/Skills'
import Work from './components/Work'
import { setScrollInstance } from './lib/scroll'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    ScrollTrigger.config({ ignoreMobileResize: true })

    const locomotive = new LocomotiveScroll({
      lenisOptions: {
        lerp: reduceMotion ? 1 : 0.095,
        smoothWheel: !reduceMotion,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.65,
        syncTouch: false,
      },
    })

    setScrollInstance(locomotive)

    const lenis = locomotive.lenisInstance
    const onLenisScroll = () => ScrollTrigger.update()
    const onRefreshRequest = () => ScrollTrigger.refresh()

    lenis?.on('scroll', onLenisScroll)
    window.addEventListener('app:refresh-scroll', onRefreshRequest)

    return () => {
      lenis?.off('scroll', onLenisScroll)
      window.removeEventListener('app:refresh-scroll', onRefreshRequest)
      setScrollInstance(null)
      locomotive.destroy()
    }
  }, [])

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const ctx = gsap.context(() => {
      // Headline lines rise into place as each section enters the viewport.
      gsap.utils.toArray('[data-reveal-heading]').forEach((heading) => {
        const lines = heading.querySelectorAll('.reveal-line__inner')
        if (!lines.length) return

        gsap.fromTo(
          lines,
          { yPercent: 114, rotate: 2 },
          {
            yPercent: 0,
            rotate: 0,
            duration: 1.05,
            ease: 'power4.out',
            stagger: 0.085,
            scrollTrigger: {
              trigger: heading,
              start: 'top 85%',
              once: true,
            },
          },
        )
      })

      // Subtle scroll-scrubbed parallax inside the case-study mockups.
      gsap.utils.toArray('[data-gsap-parallax]').forEach((element) => {
        const amount = Number.parseFloat(element.dataset.gsapParallax || '0.08')
        if (!amount) return

        const scope = element.closest('[data-parallax-scope]') || element
        gsap.fromTo(
          element,
          { yPercent: -amount * 100 },
          {
            yPercent: amount * 100,
            ease: 'none',
            scrollTrigger: {
              trigger: scope,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.8,
            },
          },
        )
      })
    })

    let cancelled = false
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh()
    }

    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    const refreshTimer = window.setTimeout(refresh, 700)

    return () => {
      cancelled = true
      window.clearTimeout(refreshTimer)
      window.removeEventListener('load', refresh)
      ctx.revert()
    }
  }, [])

  return (
    <div className="app">
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Services />
        <Work />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <div className="noise" aria-hidden="true" />
    </div>
  )
}
