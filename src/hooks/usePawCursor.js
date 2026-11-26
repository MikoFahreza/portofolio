import { useEffect, useCallback, useRef } from 'react'

/**
 * Renders small paw prints following the cursor.
 * Disabled on touch devices and when prefers-reduced-motion is set.
 * Returns { enabled, toggle } so users can disable it.
 */
export default function usePawCursor() {
  const enabledRef = useRef(true)

  const createPaw = useCallback((x, y) => {
    const paw = document.createElement('div')
    paw.className = 'paw-trail'
    paw.setAttribute('aria-hidden', 'true')
    paw.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="color:var(--color-accent);opacity:0.45">
      <ellipse cx="12" cy="17" rx="5" ry="6"/>
      <circle cx="6" cy="8" r="3"/>
      <circle cx="12" cy="5" r="3"/>
      <circle cx="18" cy="8" r="3"/>
    </svg>`
    paw.style.left = `${x - 8}px`
    paw.style.top = `${y - 8}px`
    document.body.appendChild(paw)
    setTimeout(() => paw.remove(), 800)
  }, [])

  useEffect(() => {
    // Disable on touch devices
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (isTouch || prefersReduced) {
      enabledRef.current = false
      return
    }

    let lastTime = 0
    const handleMove = (e) => {
      if (!enabledRef.current) return
      const now = Date.now()
      if (now - lastTime < 120) return // throttle
      lastTime = now
      createPaw(e.clientX, e.clientY)
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [createPaw])

  return {
    get enabled() { return enabledRef.current },
    toggle: () => { enabledRef.current = !enabledRef.current },
  }
}
