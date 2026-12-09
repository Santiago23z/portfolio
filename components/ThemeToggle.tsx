'use client'
import { useSyncExternalStore } from 'react'
import s from './ThemeToggle.module.css'

type Labels = { toDark: string; toLight: string }

function SunIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" className={s.sun}>
      <circle cx="8" cy="8" r="3.2" />
      <path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.3 3.3l1.1 1.1M11.6 11.6l1.1 1.1M3.3 12.7l1.1-1.1M11.6 4.4l1.1-1.1" />
    </svg>
  )
}
function MoonIcon() {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" className={s.moon}>
      <path d="M13.2 10.1A6 6 0 017 1.8a6.4 6.4 0 101 12.4 6 6 0 015.2-4.1z" />
    </svg>
  )
}

// The icon swap itself is CSS-driven off [data-theme] on <html> (see
// ThemeToggle.module.css), which the inline script in <head> already sets
// before paint. Two of these buttons exist at once (sidebar + mobile top
// bar); document.documentElement's [data-theme] attribute is their single
// source of truth, read through useSyncExternalStore with a MutationObserver
// so both instances re-render in sync whenever either one (or anything else)
// changes it, instead of each tracking its own local, independently-stale copy.
function getSnapshot() {
  return typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark'
}
// Matches the server-rendered default (`data-theme="light"` on the root
// <html>, see the root layout) so hydration never reports a mismatch; the
// inline theme script in <head> may have already set the real value on the
// live DOM before React hydrates, and useSyncExternalStore re-renders with
// getSnapshot()'s real value right after.
function getServerSnapshot() {
  return false
}
function subscribe(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export default function ThemeToggle({ labels }: { labels: Labels }) {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  const toggle = () => {
    const current = document.documentElement.getAttribute('data-theme') === 'dark'
    const next = current ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      window.localStorage.setItem('theme', next)
    } catch {
      // Storage can be unavailable (private browsing, quota, disabled); the
      // theme still applies for this visit, it just won't persist.
    }
    // Next re-injects its own <meta name="theme-color"> on hydration, so two
    // can end up in the document; update all of them, not just the first.
    document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
      meta.setAttribute('content', next === 'dark' ? '#0F1113' : '#FAFAF9')
    })
  }

  return (
    <button type="button" className={s.toggle} onClick={toggle}
      aria-label={isDark ? labels.toLight : labels.toDark} data-testid="theme-toggle">
      <SunIcon />
      <MoonIcon />
    </button>
  )
}
