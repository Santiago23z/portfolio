import type { Dictionary } from '@/content/types'
import Reveal from './Reveal'
import s from './Stack.module.css'

export default function Stack({ dict }: { dict: Dictionary['stack'] }) {
  return (
    <section className={`wrap ${s.stack}`} aria-labelledby="stack-title">
      <Reveal as="h2" id="stack-title" className={s.title}>{dict.title}</Reveal>
      <dl className={s.list}>
        {dict.groups.map((g, i) => (
          <Reveal as="div" key={g.name} delay={i * 50} className={s.row}>
            <dt>{g.name}</dt>
            <dd className={s.chips}>
              {g.items.map((item) => <span key={item} className={s.chip}>{item}</span>)}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  )
}
