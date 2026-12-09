'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LANGS, type Dictionary, type Lang } from '@/content/types'
import { switchLangPath } from '@/lib/i18n'
import { cvHref } from '@/lib/cv'
import ThemeToggle from './ThemeToggle'
import s from './Header.module.css'

const SECTIONS = ['projects', 'experience', 'process', 'contact'] as const
type Section = (typeof SECTIONS)[number]

const GITHUB_URL = 'https://github.com/Santiago23z'
const LINKEDIN_URL = 'https://linkedin.com/in/santiago-zapata-alvarez-b3625528a'
const EMAIL_HREF = 'mailto:santizapataalvares@gmail.com'

// Decorative, aria-hidden icons: the link text stays the accessible name.
function GithubIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}
function LinkedinIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
      <path d="M14.82 0H1.18C.53 0 0 .53 0 1.18v13.64C0 15.47.53 16 1.18 16h13.64c.65 0 1.18-.53 1.18-1.18V1.18C16 .53 15.47 0 14.82 0zM4.75 13.4H2.4V6.13h2.35v7.27zm-1.17-8.27a1.36 1.36 0 110-2.72 1.36 1.36 0 010 2.72zm10.42 8.27h-2.35V9.9c0-.83-.02-1.9-1.16-1.9-1.16 0-1.34.9-1.34 1.84v3.56H6.8V6.13h2.26v.99h.03c.31-.59 1.08-1.21 2.22-1.21 2.38 0 2.82 1.56 2.82 3.59v3.9z" />
    </svg>
  )
}
function MailIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3">
      <rect x="1.75" y="4" width="12.5" height="8" rx="0.75" />
      <path d="M2 4.5l6 4.5 6-4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <path d="M8 1.5v8M8 9.5l-3-3M8 9.5l3-3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M2.5 11v2a1 1 0 001 1h9a1 1 0 001-1v-2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function Header({ lang, nav }: { lang: Lang; nav: Dictionary['nav'] }) {
  const pathname = usePathname() ?? `/${lang}/`
  const isHome = pathname === `/${lang}/` || pathname === `/${lang}`
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<Section | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const sidebarLinkRefs = useRef<Partial<Record<Section, HTMLAnchorElement | null>>>({})
  const [indicator, setIndicator] = useState<{ top: number; height: number } | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!isHome) return
    const els = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => el !== null)
    if (els.length === 0) return
    const intersecting = new Set<Section>()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as Section
          if (entry.isIntersecting) intersecting.add(id)
          else intersecting.delete(id)
        }
        const current = SECTIONS.find((id) => intersecting.has(id))
        setActive(current ?? null)
      },
      { rootMargin: '-40% 0px -55% 0px' },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [isHome])

  useEffect(() => {
    if (!menuOpen) return
    document.body.style.overflow = 'hidden'
    firstLinkRef.current?.focus()

    const mq = window.matchMedia('(min-width: 1024px)')
    const onResize = () => {
      if (mq.matches) closeMenu()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu()
        return
      }
      if (e.key !== 'Tab') return
      const panel = panelRef.current
      if (!panel) return
      const focusable = Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'))
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    mq.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      document.removeEventListener('keydown', onKey)
      mq.removeEventListener('change', onResize)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [menuOpen])

  useEffect(() => {
    const updateIndicator = () => {
      const el = active ? sidebarLinkRefs.current[active] : null
      setIndicator(el ? { top: el.offsetTop, height: el.offsetHeight } : null)
    }
    updateIndicator()
    window.addEventListener('resize', updateIndicator)
    return () => window.removeEventListener('resize', updateIndicator)
  }, [active])

  function closeMenu() {
    setMenuOpen(false)
    menuButtonRef.current?.focus()
  }

  const sectionHref = (id: Section) => (isHome ? `#${id}` : `/${lang}/#${id}`)
  const contactHref = sectionHref('contact')

  return (
    <>
      <header className={s.header} data-scrolled={scrolled ? 'true' : undefined}>
        <div className={`wrap ${s.bar}`}>
          <Link href={`/${lang}/`} className={s.name}>{nav.home}</Link>
          <div className={s.actions}>
            <nav aria-label={nav.languageLabel} className={s.langs}>
              {LANGS.map((l) => (
                <Link key={l} href={switchLangPath(pathname, l)} hrefLang={l} lang={l}
                  aria-current={l === lang ? 'true' : undefined} aria-label={nav.languages[l]}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </nav>
            <ThemeToggle labels={nav.theme} />
            <button type="button" ref={menuButtonRef} className={s.menuButton}
              aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={nav.openMenu}
              onClick={() => setMenuOpen(true)}>
              <span aria-hidden="true">☰</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <div id="mobile-menu" ref={panelRef} role="dialog" aria-modal="true" aria-label={nav.menuLabel} className={s.panel}>
            <div className={`wrap ${s.panelBar}`}>
              <span className={s.name}>{nav.home}</span>
              <button type="button" className={s.closeButton} aria-label={nav.closeMenu} onClick={closeMenu}>
                <span aria-hidden="true">✕</span>
              </button>
            </div>
            <nav aria-label="Primary" className={s.panelNav}>
              {SECTIONS.map((id, i) => (
                <Link key={id} href={sectionHref(id)} onClick={closeMenu}
                  ref={i === 0 ? firstLinkRef : undefined}>
                  {nav.sections[id]}
                </Link>
              ))}
            </nav>
            <Link href={contactHref} className={s.cta} onClick={closeMenu}>{nav.cta}</Link>
            <nav aria-label={nav.languageLabel} className={s.panelLangs}>
              {LANGS.map((l) => (
                <Link key={l} href={switchLangPath(pathname, l)} hrefLang={l} lang={l}
                  aria-current={l === lang ? 'true' : undefined} aria-label={nav.languages[l]} onClick={closeMenu}>
                  {l.toUpperCase()}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      <div className={s.sidebar}>
        <Link href={`/${lang}/`} className={s.sidebarName} style={{ animationDelay: '0ms' }}>{nav.home}</Link>

        <span className={s.badge} style={{ animationDelay: '60ms' }}>
          <span className={s.badgeDot} aria-hidden="true" data-testid="availability-dot" />
          {nav.available}
        </span>

        <nav aria-label="Primary" className={s.sidebarNav}>
          {indicator !== null && (
            <span className={s.indicator} style={{ transform: `translateY(${indicator.top}px)`, height: `${indicator.height}px` }} aria-hidden="true" />
          )}
          {SECTIONS.map((id, i) => (
            <Link
              key={id}
              href={sectionHref(id)}
              ref={(el) => { sidebarLinkRefs.current[id] = el }}
              aria-current={isHome && active === id ? 'true' : undefined}
              style={{ animationDelay: `${120 + i * 50}ms` }}
            >
              {nav.sections[id]}
            </Link>
          ))}
        </nav>

        <a className={s.sidebarCv} href={cvHref(lang)} download style={{ animationDelay: `${120 + SECTIONS.length * 50}ms` }}>
          <DownloadIcon /> {nav.cv}
        </a>

        <Link href={contactHref} className={s.sidebarCta} style={{ animationDelay: `${170 + SECTIONS.length * 50}ms` }}>
          <span className={s.sidebarCtaLabel}>{nav.cta}</span>
        </Link>

        <div className={s.sidebarUtility} style={{ animationDelay: `${220 + SECTIONS.length * 50}ms` }}>
          <nav aria-label={nav.languageLabel} className={s.sidebarLangs}>
            {LANGS.map((l) => (
              <Link key={l} href={switchLangPath(pathname, l)} hrefLang={l} lang={l}
                aria-current={l === lang ? 'true' : undefined} aria-label={nav.languages[l]}>
                {l.toUpperCase()}
              </Link>
            ))}
          </nav>
          <ThemeToggle labels={nav.theme} />
        </div>

        <div className={s.sidebarFoot} style={{ animationDelay: `${270 + SECTIONS.length * 50}ms` }}>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer"><GithubIcon /> {nav.social.github}</a>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer"><LinkedinIcon /> {nav.social.linkedin}</a>
          <a href={EMAIL_HREF}><MailIcon /> {nav.social.email}</a>
        </div>
      </div>
    </>
  )
}
