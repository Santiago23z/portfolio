'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { Dictionary, Lang } from '@/content/types'
import { cvHref } from '@/lib/cv'
import Reveal from './Reveal'
import s from './Experience.module.css'

// Counts up from 0 to `to` once it scrolls into view (1.2s), formatted per
// locale (comma vs. dot thousands separator). The initial value is `to`
// itself (not 0): that is what gets server-rendered/exported into the static
// HTML, so the real number is what shows up without JS or before hydration,
// never a misleading "0". Only once the element actually enters the viewport
// (and motion isn't reduced) does the client drop it to 0 and animate back up.
// Screen readers always get the final value via a sr-only span; the animated
// digits are aria-hidden so they are never announced mid-count.
function Counter({ to, lang }: { to: number; lang: Lang }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(to)
  const tickRafRef = useRef<number | null>(null)
  const format = (n: number) => new Intl.NumberFormat(lang === 'es' ? 'es-CO' : 'en-US').format(Math.round(n))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setValue(0)
        const duration = 1200
        const start = performance.now()
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration)
          setValue(to * progress)
          if (progress < 1) tickRafRef.current = requestAnimationFrame(tick)
          else tickRafRef.current = null
        }
        tickRafRef.current = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      if (tickRafRef.current !== null) cancelAnimationFrame(tickRafRef.current)
    }
  }, [to])

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format(value)}</span>
      <span className={s.srOnly}>{format(to)}</span>
    </span>
  )
}

// Splits body text around the "{count}" placeholder and drops an animated
// Counter in between; items without a countTo just render their body as-is.
function renderBody(item: Dictionary['experience']['items'][number], lang: Lang): ReactNode {
  if (item.countTo === undefined) return item.body
  const [before, after] = item.body.split('{count}')
  return (
    <>
      {before}
      <Counter to={item.countTo} lang={lang} />
      {after}
    </>
  )
}

export default function Experience({ lang, dict, cvLabel }: { lang: Lang; dict: Dictionary['experience']; cvLabel: string }) {
  const railRef = useRef<HTMLDivElement>(null)
  const fillRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (fillRef.current) fillRef.current.style.transform = 'scaleY(1)'
      return
    }
    const update = () => {
      rafRef.current = null
      const rail = railRef.current
      const fill = fillRef.current
      if (!rail || !fill) return
      const rect = rail.getBoundingClientRect()
      const scrolled = window.innerHeight * 0.8 - rect.top
      const progress = rect.height > 0 ? Math.min(1, Math.max(0, scrolled / rect.height)) : 0
      fill.style.transform = `scaleY(${progress})`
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
    <section id="experience" className={`wrap ${s.experience}`} aria-labelledby="experience-title">
      <Reveal as="h2" id="experience-title" className={s.title}>{dict.title}</Reveal>
      <div className={s.timelineWrap}>
        <div ref={railRef} className={s.rail} aria-hidden="true">
          <div ref={fillRef} className={s.railFill} />
        </div>
        <ol className={s.timeline}>
          {dict.items.map((item, i) => (
            <Reveal as="li" key={item.org} delay={i * 60} className={s.item}>
              <span className={s.dot} aria-hidden="true" />
              <h3 className={s.heading}>
                <span className={s.org}>{item.org}</span> · {item.role} · <span className={s.period}>{item.period}</span>
              </h3>
              {item.body && <p className={s.body}>{renderBody(item, lang)}</p>}
            </Reveal>
          ))}
        </ol>
      </div>
      <a className={`${s.cv} underline-grow`} href={cvHref(lang)} download>{cvLabel}</a>
    </section>
  )
}
