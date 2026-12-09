'use client'
import { useEffect, useRef } from 'react'
import s from './ProgressBar.module.css'

// Scroll progress line at the top of the page, driven by rAF so scroll stays smooth.
// Hidden entirely under prefers-reduced-motion instead of jumping without easing.
export default function ProgressBar() {
  const barRef = useRef<HTMLDivElement>(null)
  const railBarRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const update = () => {
      rafRef.current = null
      const doc = document.documentElement
      const max = doc.scrollHeight - doc.clientHeight
      const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (barRef.current) barRef.current.style.transform = `scaleX(${ratio})`
      if (railBarRef.current) railBarRef.current.style.transform = `scaleY(${ratio})`
    }
    const onScroll = () => {
      if (rafRef.current !== null) return
      rafRef.current = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <>
      {/* Top bar: shown under 1024px. At >= 1024px it is replaced by the
          sidebar's vertical rail below (see ProgressBar.module.css). */}
      <div className={s.track} aria-hidden="true">
        <div ref={barRef} className={s.bar} />
      </div>
      {/* Vertical rail on the sidebar's right edge, desktop only. */}
      <div className={s.rail} aria-hidden="true">
        <div ref={railBarRef} className={s.railBar} />
      </div>
    </>
  )
}
