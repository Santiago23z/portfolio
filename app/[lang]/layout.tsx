import type { Metadata, Viewport } from 'next'
import { Schibsted_Grotesk } from 'next/font/google'
import { notFound } from 'next/navigation'
import '../globals.css'
import { getDictionary } from '@/content'
import { LANGS, isLang } from '@/content/types'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import ProgressBar from '@/components/ProgressBar'
import Backdrop from '@/components/Backdrop'

const font = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap' })

export const dynamicParams = false
export const generateStaticParams = () => LANGS.map((lang) => ({ lang }))

// Default/light color; the inline theme script in <head> below updates this
// tag's content to match the actual theme (stored choice or system
// preference) before paint, and ThemeToggle keeps it in sync after that.
export const viewport: Viewport = { themeColor: '#FAFAF9' }

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> }

export async function generateMetadata({ params }: Omit<Props, 'children'>): Promise<Metadata> {
  const { lang } = await params
  if (!isLang(lang)) return {}
  const d = getDictionary(lang)
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://santiago-zapata.vercel.app'),
    title: d.meta.title,
    description: d.meta.description,
    alternates: { languages: { en: '/en/', es: '/es/', 'x-default': '/en/' } },
    openGraph: {
      title: d.meta.title,
      description: d.meta.description,
      images: [{ url: `/og-${lang}.png`, width: 1200, height: 630, alt: d.meta.title }],
      locale: lang === 'es' ? 'es_CO' : 'en_US',
      type: 'website',
    },
  }
}

export default async function LangLayout({ children, params }: Props) {
  const { lang } = await params
  if (!isLang(lang)) notFound()
  const d = getDictionary(lang)
  // suppressHydrationWarning: the theme script in <head> sets data-theme on
  // <html> (and the same script adds the "js" class, see below) before React
  // hydrates, which would otherwise be reported (and reverted) as a hydration
  // mismatch. A `next/script` with strategy="beforeInteractive" is NOT used
  // for either of these: it is only guaranteed to run before hydration, not
  // before first paint. For the theme that let a light/dark flash through in
  // testing; for the "js" class it ran late enough that already-painted,
  // visible content (Reveal's no-JS fallback) would flip to hidden only to
  // reappear once an IntersectionObserver fired. A plain <script> placed
  // directly in <head> runs synchronously while the browser parses the HTML,
  // before anything is painted (see the Next.js "Preventing flash before
  // hydration" guide).
  return (
    <html lang={lang} className={font.className} data-theme="light" suppressHydrationWarning>
      <head>
        <script
          // Keep these hex values in sync with --paper in app/globals.css.
          // Marks JS as available first (Reveal's hidden-until-shown state and
          // the CSS entrance keyframes in Hero/Header key off html.js) so that,
          // without JS, the class is simply never added and everything stays visible.
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{document.documentElement.classList.add('js');var s=localStorage.getItem('theme');var t=s==='light'||s==='dark'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);var m=document.querySelector('meta[name=\"theme-color\"]');if(m)m.setAttribute('content',t==='dark'?'#0F1113':'#FAFAF9')}catch(e){}})()",
          }}
        />
      </head>
      <body>
        <Backdrop />
        <ProgressBar />
        <Header lang={lang} nav={d.nav} />
        {children}
        <Footer text={d.footer.rights} />
      </body>
    </html>
  )
}
