'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { Dictionary } from '@/content/types'
import type { ProjectId, ProjectMeta } from '@/lib/projects'
import s from './ProjectDialog.module.css'

type Props = {
  meta: ProjectMeta | null
  text: Dictionary['projects']['items'][ProjectId] | null
  labels: Dictionary['projects']['dialog']
  onClose: () => void
}

export default function ProjectDialog({ meta, text, labels, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [kind, setKind] = useState<'desktop' | 'mobile'>(() => (
    meta?.shots.some((sh) => sh.kind === 'desktop') ? 'desktop' : 'mobile'
  ))
  const mouseDownOnBackdrop = useRef(false)
  const isOpen = meta !== null

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen) {
      if (!dialog.open) dialog.showModal()
    } else if (dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  // The dialog is the single source of truth for closing: Esc fires the native
  // `close` event on its own, and the close button / backdrop click below call
  // dialog.close() instead of onClose() directly, so this listener is the only
  // place onClose runs and it never runs twice for the same close.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    const handleClose = () => onClose()
    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  if (!meta || !text) return <dialog ref={dialogRef} className={s.dialog} />

  const hasDesktop = meta.shots.some((sh) => sh.kind === 'desktop')
  const hasMobile = meta.shots.some((sh) => sh.kind === 'mobile')
  const shot = meta.shots.find((sh) => sh.kind === kind) ?? meta.shots[0]

  return (
    <dialog
      ref={dialogRef}
      className={s.dialog}
      aria-labelledby="project-dialog-title"
      onMouseDown={(e) => { mouseDownOnBackdrop.current = e.target === dialogRef.current }}
      onClick={(e) => {
        if (e.target === dialogRef.current && mouseDownOnBackdrop.current) dialogRef.current?.close()
        mouseDownOnBackdrop.current = false
      }}
    >
      <div className={s.panel}>
        <div className={s.header}>
          <h2 id="project-dialog-title" className={s.title}>
            <span className={s.dot} style={{ background: meta.color }} aria-hidden="true" />
            {text.name}
          </h2>
          <button type="button" className={s.close} aria-label={labels.close} onClick={() => dialogRef.current?.close()}>
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <div className={s.body}>
          <p className={s.detail}>{text.detail}</p>
          <p className={s.field}><strong>{labels.role}</strong>{text.role}</p>
          <p className={s.field}><strong>{labels.stack}</strong>{text.stack}</p>
          {shot && (
            <div className={s.shots}>
              {hasDesktop && hasMobile && (
                <div className={s.toggle} role="group" aria-label={labels.shotsLabel}>
                  <button type="button" aria-pressed={kind === 'desktop'} onClick={() => setKind('desktop')}>{labels.desktop}</button>
                  <button type="button" aria-pressed={kind === 'mobile'} onClick={() => setKind('mobile')}>{labels.mobile}</button>
                </div>
              )}
              <Image src={shot.src} width={shot.width} height={shot.height} alt={text.alt ?? ''} className={s.shotImg} />
            </div>
          )}
          {meta.url && (
            <a className={`${s.visit} underline-grow`} href={meta.url} target="_blank" rel="noopener noreferrer">{labels.visit}</a>
          )}
        </div>
      </div>
    </dialog>
  )
}
