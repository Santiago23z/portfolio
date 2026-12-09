'use client'
import { useEffect } from 'react'

export default function Root() {
  useEffect(() => {
    const target = navigator.language.toLowerCase().startsWith('es') ? '/es/' : '/en/'
    window.location.replace(target)
  }, [])
  return (
    <main className="wrap" style={{ paddingBlock: '4rem' }}>
      <p><a href="/en/">English</a> / <a href="/es/">Español</a></p>
    </main>
  )
}
