export type Lang = 'en' | 'es'
export const LANGS: Lang[] = ['en', 'es']
export const isLang = (v: string): v is Lang => (LANGS as string[]).includes(v)

import type { ProjectId, Tag } from '@/lib/projects'

export type Dictionary = {
  meta: { title: string; description: string; rondaTitle: string; rondaDescription: string }
  nav: {
    home: string; languages: Record<Lang, string>; languageLabel: string
    sections: { projects: string; experience: string; process: string; contact: string }
    cta: string; openMenu: string; closeMenu: string; menuLabel: string
    social: { github: string; linkedin: string; email: string }
    cv: string; available: string
    theme: { toDark: string; toLight: string }
  }
  hero: { title: string; lead: string; email: string }
  experience: {
    title: string
    items: { org: string; role: string; period: string; body: string; countTo?: number }[]
  }
  ronda: { title: string; summary: string; problem: string; cta: string; alts: { join: string; menu: string; pay: string; kitchen: string } }
  projects: {
    title: string; intro: string
    filters: Record<'all' | Tag, string>; filtersLabel: string; count: string
    featured: { cta: string }
    dialog: { role: string; stack: string; visit: string; close: string; desktop: string; mobile: string; shotsLabel: string }
    items: Record<ProjectId, { name: string; summary: string; detail: string; role: string; stack: string; alt?: string }>
  }
  process: { title: string; steps: { title: string; body: string }[] }
  stack: { title: string; groups: { name: string; items: string[] }[] }
  contact: { title: string; body: string; emailLabel: string; whatsappLabel: string; whatsappText: string }
  caseStudy: { back: string; title: string; lead: string; sections: { title: string; paragraphs: string[] }[]; stack: string; repo: string }
  footer: { rights: string }
}
