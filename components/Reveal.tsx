'use client'
import { createElement, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import s from './Reveal.module.css'

type RevealTag = 'div' | 'span' | 'li' | 'h1' | 'h2'

type Props = {
  as?: RevealTag
  delay?: number
  className?: string
  style?: CSSProperties
  id?: string
  children: ReactNode
}

// Fades/slides children in once, the first time they cross into the viewport.
// Respects prefers-reduced-motion (shows content immediately) and degrades to
// fully visible when JavaScript never runs (see Reveal.module.css).
export default function Reveal({ as = 'div', delay = 0, className = '', style, id, children }: Props) {
  const ref = useRef<HTMLElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return createElement(
    as,
    {
      ref,
      id,
      className: `${s.reveal} ${visible ? s.visible : ''} ${className}`.trim(),
      // Exposed for consumers that animate their own children (e.g. staggered
      // words or a drawn line) keyed off this attribute instead of Reveal's own fade.
      'data-revealed': visible ? '' : undefined,
      style: delay ? { ...style, transitionDelay: `${delay}ms` } : style,
    },
    children,
  )
}
