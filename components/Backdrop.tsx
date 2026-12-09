import s from './Backdrop.module.css'

// Decorative translucent shapes drifting behind the page content.
export default function Backdrop() {
  return (
    <div className={s.backdrop} aria-hidden="true" data-testid="backdrop">
      <span className={`${s.shape} ${s.ring} ${s.a}`} />
      <span className={`${s.shape} ${s.disc} ${s.b}`} />
      <span className={`${s.shape} ${s.square} ${s.c}`} />
      <span className={`${s.shape} ${s.pill} ${s.d}`} />
      <span className={`${s.shape} ${s.ring} ${s.e}`} />
      <span className={`${s.shape} ${s.disc} ${s.f}`} />
    </div>
  )
}
