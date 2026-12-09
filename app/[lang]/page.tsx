import { notFound } from 'next/navigation'
import { getDictionary } from '@/content'
import { isLang } from '@/content/types'
import Hero from '@/components/Hero'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Process from '@/components/Process'
import Stack from '@/components/Stack'
import Contact from '@/components/Contact'

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const d = getDictionary(lang)
  return (
    <main>
      <Hero lang={lang} dict={d.hero} cvLabel={d.nav.cv} />
      <Projects lang={lang} dict={d.projects} ronda={d.ronda} />
      <Experience lang={lang} dict={d.experience} cvLabel={d.nav.cv} />
      <Process dict={d.process} />
      <Stack dict={d.stack} />
      <Contact dict={d.contact} />
    </main>
  )
}
