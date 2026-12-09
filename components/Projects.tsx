'use client'
import { useEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import type { Dictionary, Lang } from '@/content/types'
import { PROJECTS, filterProjects, type ProjectId, type Shot, type Tag } from '@/lib/projects'
import { fill } from '@/lib/text'
import Reveal from './Reveal'
import ProjectDialog from './ProjectDialog'
import s from './Projects.module.css'

const FILTERS: (Tag | 'all')[] = ['all', 'payments', 'creators', 'blockchain']
const HOVER_QUERY = '(hover: hover) and (pointer: fine)'

export default function Projects({ lang, dict, ronda }: { lang: Lang; dict: Dictionary['projects']; ronda: Dictionary['ronda'] }) {
  const [tag, setTag] = useState<Tag | 'all'>('all')
  const [openId, setOpenId] = useState<ProjectId | null>(null)
  const rowRefs = useRef<Partial<Record<ProjectId, HTMLButtonElement | null>>>({})
  const filterRefs = useRef<Partial<Record<Tag | 'all', HTMLButtonElement | null>>>({})
  const lastOpenedId = useRef<ProjectId | null>(null)

  const [previewShot, setPreviewShot] = useState<Shot | null>(null)
  const [previewVisible, setPreviewVisible] = useState(false)
  const previewRef = useRef<HTMLDivElement>(null)
  const pointerRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number | null>(null)

  const list = useMemo(() => filterProjects(PROJECTS, tag).filter((p) => p.id !== 'ronda'), [tag])

  useEffect(() => {
    if (openId !== null) return
    const id = lastOpenedId.current
    if (!id) return
    lastOpenedId.current = null
    const rowEl = rowRefs.current[id]
    if (rowEl) {
      rowEl.focus()
    } else {
      filterRefs.current[tag]?.focus()
    }
  }, [openId, tag])

  useEffect(() => () => { if (rafRef.current !== null) cancelAnimationFrame(rafRef.current) }, [])

  const openProject = (id: ProjectId) => {
    lastOpenedId.current = id
    setOpenId(id)
  }
  const closeProject = () => setOpenId(null)

  const openMeta = openId ? (PROJECTS.find((p) => p.id === openId) ?? null) : null
  const openText = openId ? dict.items[openId] : null

  const supportsHoverPreview = () => typeof window !== 'undefined' && window.matchMedia(HOVER_QUERY).matches

  // Outer wrapper (previewRef) is always mounted and carries the position only
  // (translate3d, no transition), so it never has to wait for a render to exist.
  // Positioning it is split in two: an immediate, synchronous write for the very
  // first hover (so the preview never flashes at (0,0) while waiting for the
  // next frame) and an rAF-batched version for the continuous mousemove updates.
  const positionPreviewNow = () => {
    const el = previewRef.current
    if (el) el.style.transform = `translate3d(${pointerRef.current.x + 24}px, ${pointerRef.current.y + 24}px, 0)`
  }

  const movePreview = () => {
    if (rafRef.current !== null) return
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null
      positionPreviewNow()
    })
  }

  const handleRowEnter = (shot: Shot | undefined, e: MouseEvent) => {
    if (!supportsHoverPreview() || !shot) {
      setPreviewVisible(false)
      return
    }
    pointerRef.current = { x: e.clientX, y: e.clientY }
    positionPreviewNow()
    setPreviewShot(shot)
    setPreviewVisible(true)
  }
  const handleRowMove = (e: MouseEvent) => {
    pointerRef.current = { x: e.clientX, y: e.clientY }
    movePreview()
  }
  const handleRowLeave = () => setPreviewVisible(false)

  return (
    <section id="projects" className={s.projects} aria-labelledby="projects-title">
      <div className={`wrap ${s.titleWrap}`}>
        <Reveal as="h2" id="projects-title" className={s.title}>{dict.title}</Reveal>
      </div>

      <Reveal as="div" className={s.featuredBlock}>
        <div className={`wrap ${s.featuredGrid}`}>
          <div className={s.featuredCopy}>
            <h3 className={s.featuredName}>{dict.items.ronda.name}</h3>
            <p className={s.featuredSummary}>{dict.items.ronda.summary}</p>
            <p className={s.featuredProblem}>{ronda.problem}</p>
            <Link className={`${s.featuredCta} underline-grow`} href={`/${lang}/work/ronda/`}>{dict.featured.cta}</Link>
          </div>
          <div className={s.featuredShot}>
            <Image className={s.featuredImg} src="/ronda/kitchen.jpg" width={2000} height={1250} alt={ronda.alts.kitchen} />
          </div>
        </div>
      </Reveal>

      <div className={`wrap ${s.body}`}>
        <p className={s.intro}>{dict.intro}</p>

        <div className={s.filters} role="group" aria-label={dict.filtersLabel}>
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              ref={(el) => { filterRefs.current[f] = el }}
              aria-pressed={tag === f}
              className={s.filter}
              onClick={() => setTag(f)}
            >
              {dict.filters[f]}
            </button>
          ))}
        </div>
        <p className={s.count} aria-live="polite" data-testid="projects-count">{fill(dict.count, { n: String(list.length) })}</p>

        <div key={tag} className={s.list} onMouseLeave={handleRowLeave}>
          {list.map((p, i) => {
            const item = dict.items[p.id]
            const nameId = `project-name-${p.id}`
            const summaryId = `project-summary-${p.id}`
            return (
              <Reveal as="div" key={p.id} delay={i * 40}>
                <button
                  type="button"
                  ref={(el) => { rowRefs.current[p.id] = el }}
                  className={s.row}
                  onClick={() => openProject(p.id)}
                  onMouseEnter={(e) => handleRowEnter(p.shots[0], e)}
                  onMouseMove={handleRowMove}
                  aria-labelledby={nameId}
                  aria-describedby={summaryId}
                >
                  <span className={s.rowMain}>
                    <span className={s.dot} style={{ background: p.color }} aria-hidden="true" />
                    <span id={nameId} className={s.rowName}>{item.name}</span>
                  </span>
                  <span id={summaryId} className={s.rowSummary}>{item.summary}</span>
                  <span className={s.rowTags}>
                    {p.tags.map((t) => <span key={t}>{dict.filters[t]}</span>)}
                  </span>
                  <span className={s.rowArrow} aria-hidden="true">↗</span>
                </button>
              </Reveal>
            )
          })}
        </div>
      </div>

      {/* Always mounted so previewRef is never null on the very first hover;
          the opacity/scale fade lives on the inner element, not here, so this
          wrapper's position (translate3d) never gets caught in a transition. */}
      <div ref={previewRef} className={s.preview} aria-hidden="true" data-testid="project-preview">
        {previewShot && (
          <div className={previewVisible ? `${s.previewInner} ${s.previewVisible}` : s.previewInner}>
            <Image src={previewShot.src} width={previewShot.width} height={previewShot.height} alt="" className={s.previewImg} />
          </div>
        )}
      </div>

      <ProjectDialog key={openId ?? 'closed'} meta={openMeta} text={openText} labels={dict.dialog} onClose={closeProject} />
    </section>
  )
}
