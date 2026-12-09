import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getDictionary } from '@/content'
import { isLang } from '@/content/types'
import s from './page.module.css'

type Props = { params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const d = getDictionary(lang)
  return {
    title: d.meta.rondaTitle,
    description: d.meta.rondaDescription,
    alternates: { languages: { en: '/en/work/ronda/', es: '/es/work/ronda/', 'x-default': '/en/work/ronda/' } },
    openGraph: {
      title: d.meta.rondaTitle,
      description: d.meta.rondaDescription,
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: d.meta.rondaTitle }],
      locale: lang === 'es' ? 'es_CO' : 'en_US',
      type: 'website',
    },
  }
}

export default async function RondaCase({ params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const d = getDictionary(lang)
  const c = d.caseStudy
  return (
    <main className={`wrap ${s.page}`}>
      <Link href={`/${lang}/`} className={s.back}>{c.back}</Link>
      <h1 className={s.title}>{c.title}</h1>
      <p className={s.lead}>{c.lead}</p>
      {c.sections.map((section, i) => (
        <section key={section.title} className={s.section}>
          <h2 className={s.h2}>{section.title}</h2>
          {section.paragraphs.map((p) => <p key={p} className={s.p}>{p}</p>)}
          {i === 1 && (
            <div className={s.shots}>
              <Image src="/ronda/phone-join.jpg" width={780} height={1328} alt={d.ronda.alts.join} />
              <Image src="/ronda/phone-menu.jpg" width={780} height={1328} alt={d.ronda.alts.menu} />
              <Image src="/ronda/phone-pay.jpg" width={780} height={1328} alt={d.ronda.alts.pay} />
            </div>
          )}
          {i === 2 && <Image className={s.wide} src="/ronda/kitchen.jpg" width={2000} height={1250} alt={d.ronda.alts.kitchen} />}
        </section>
      ))}
      <p className={s.stack}>{c.stack}</p>
      <a className={s.repo} href="https://github.com/Santiago23z/smart-group-tab" target="_blank" rel="noopener noreferrer">{c.repo}</a>
    </main>
  )
}
