import type { Dictionary } from '@/content/types'
import Reveal from './Reveal'
import s from './Contact.module.css'

export default function Contact({ dict }: { dict: Dictionary['contact'] }) {
  const wa = `https://wa.me/573044543485?text=${encodeURIComponent(dict.whatsappText)}`
  return (
    <section id="contact" className={`wrap ${s.contact}`} aria-labelledby="contact-title">
      <Reveal as="h2" id="contact-title" className={s.title}>{dict.title}</Reveal>
      <p className={s.body}>{dict.body}</p>
      <ul className={s.links}>
        <li><a className={`${s.big} underline-grow`} href="mailto:santizapataalvares@gmail.com">{dict.emailLabel}</a></li>
        <li><a className={`${s.big} underline-grow`} href={wa} target="_blank" rel="noopener noreferrer">{dict.whatsappLabel}</a></li>
        <li className={s.small}>
          <a className="underline-grow" href="https://github.com/Santiago23z" target="_blank" rel="noopener noreferrer">GitHub</a>{' '}
          <a className="underline-grow" href="https://linkedin.com/in/santiago-zapata-alvarez-b3625528a" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </li>
      </ul>
    </section>
  )
}
