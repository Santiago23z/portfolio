import s from './Footer.module.css'
export default function Footer({ text }: { text: string }) {
  return <footer className={`wrap ${s.footer}`}>© {new Date().getFullYear()} {text}</footer>
}
