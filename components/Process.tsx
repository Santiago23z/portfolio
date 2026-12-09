import type { Dictionary } from '@/content/types'
import Reveal from './Reveal'
import s from './Process.module.css'

export default function Process({ dict }: { dict: Dictionary['process'] }) {
  return (
    <section id="process" className={`wrap ${s.process}`} aria-labelledby="process-title">
      <Reveal as="h2" id="process-title" className={s.title}>{dict.title}</Reveal>
      <ol className={s.steps}>
        {dict.steps.map((step, i) => (
          <Reveal as="li" key={step.title} delay={i * 60} className={s.step}>
            <h3 className={s.stepTitle}>{step.title}</h3>
            <p className={s.body}>{step.body}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
