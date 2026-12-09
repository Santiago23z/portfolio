'use client'
import { useEffect, useRef, type MouseEvent } from 'react'
import Image from 'next/image'
import type { Dictionary, Lang } from '@/content/types'
import { cvHref } from '@/lib/cv'
import s from './Hero.module.css'

type Props = { lang: Lang; dict: Dictionary['hero']; cvLabel: string }

const PARALLAX_QUERY = '(hover: hover) and (pointer: fine)'
// Depth per layer: the back shot barely moves, the front one moves the most.
const DEPTHS = { back: 6, mid: 10, front: 16 }

export default function Hero({ lang, dict, cvLabel }: Props) {
  const words = dict.title.split(' ')
  const leadDelay = words.length * 60
  const ctasDelay = leadDelay + 80

  const collageRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLDivElement>(null)
  const midRef = useRef<HTMLDivElement>(null)
  const frontRef = useRef<HTMLDivElement>(null)
  const rafRef = useRef<number | null>(null)
  const pointerRef = useRef({ x: 0, y: 0 })

  useEffect(() => () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current) }, [])

  const supportsParallax = () =>
    typeof window !== 'undefined' &&
    window.matchMedia(PARALLAX_QUERY).matches &&
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const applyParallax = () => {
    rafRef.current = null
    const { x, y } = pointerRef.current
    if (backRef.current) backRef.current.style.transform = `translate3d(${x * DEPTHS.back}px, ${y * DEPTHS.back}px, 0)`
    if (midRef.current) midRef.current.style.transform = `translate3d(${x * DEPTHS.mid}px, ${y * DEPTHS.mid}px, 0)`
    if (frontRef.current) frontRef.current.style.transform = `translate3d(${x * DEPTHS.front}px, ${y * DEPTHS.front}px, 0)`
  }

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!supportsParallax()) return
    const rect = collageRef.current?.getBoundingClientRect()
    if (!rect) return
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width - 0.5,
      y: (e.clientY - rect.top) / rect.height - 0.5,
    }
    if (rafRef.current === null) rafRef.current = requestAnimationFrame(applyParallax)
  }

  const handleMouseLeave = () => {
    pointerRef.current = { x: 0, y: 0 }
    if (rafRef.current === null) rafRef.current = requestAnimationFrame(applyParallax)
  }

  return (
    <section className={`wrap ${s.hero}`}>
      <div className={s.copy}>
        <h1 className={s.title}>
          <span className={s.titleWords}>
            {words.map((word, i) => (
              <span key={i} className={s.word} style={{ animationDelay: `${i * 60}ms` }}>
                {word}&nbsp;
              </span>
            ))}
          </span>
        </h1>
        <p className={s.lead} style={{ animationDelay: `${leadDelay}ms` }}>{dict.lead}</p>
        <div className={s.ctas} style={{ animationDelay: `${ctasDelay}ms` }}>
          <a className={s.primary} href="mailto:santizapataalvares@gmail.com">{dict.email}</a>
          <a className={s.secondary} href={cvHref(lang)} download>{cvLabel}</a>
        </div>
      </div>
      <div ref={collageRef} className={s.collage} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
        <div className={`${s.shotWrap} ${s.shotBack}`} style={{ animationDelay: `${ctasDelay + 40}ms` }}>
          <div className={s.float}>
            <div ref={backRef} className={s.parallax}>
              <Image className={s.shotImg} src="/projects/dealcustody-desktop.jpg" width={1440} height={900} alt="" priority />
            </div>
          </div>
        </div>
        <div className={`${s.shotWrap} ${s.shotMid}`} style={{ animationDelay: `${ctasDelay + 100}ms` }}>
          <div className={s.floatDelayed}>
            <div ref={midRef} className={s.parallax}>
              <Image className={s.shotImg} src="/projects/touchup-desktop.jpg" width={1440} height={900} alt="" />
            </div>
          </div>
        </div>
        <div className={`${s.shotWrap} ${s.shotFront}`} style={{ animationDelay: `${ctasDelay + 160}ms` }}>
          <div className={s.floatMore}>
            <div ref={frontRef} className={s.parallax}>
              <Image className={s.shotImg} src="/ronda/phone-pay.jpg" width={780} height={1328} alt="" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
