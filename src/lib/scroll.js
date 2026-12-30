let scrollInstance = null
let isLocked = false
let refreshTimer = null

export function setScrollInstance(instance) {
  scrollInstance = instance
  isLocked = false
  document.documentElement.classList.remove('is-menu-open')
}

export function scrollToSelector(selector) {
  const isTop = !selector || selector === '#top' || selector === 'top'

  if (isTop) {
    if (scrollInstance?.lenisInstance) {
      scrollInstance.scrollTo(0, { duration: 1.15 })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    return
  }

  const target = document.querySelector(selector)
  if (!target) return

  if (scrollInstance?.lenisInstance) {
    scrollInstance.scrollTo(target, { offset: -72, duration: 1.25 })
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export function setScrollLocked(locked) {
  if (isLocked === locked) return
  isLocked = locked
  document.documentElement.classList.toggle('is-menu-open', locked)

  if (!scrollInstance) return
  if (locked) scrollInstance.stop()
  else scrollInstance.start()
}

export function requestScrollRefresh(delay = 0) {
  window.clearTimeout(refreshTimer)
  refreshTimer = window.setTimeout(() => {
    scrollInstance?.resize?.()
    window.dispatchEvent(new Event('app:refresh-scroll'))
  }, delay)
}
