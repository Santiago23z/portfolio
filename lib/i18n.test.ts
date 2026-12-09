import { expect, it } from 'vitest'
import { switchLangPath } from './i18n'

it('swaps the language segment and keeps the rest', () => {
  expect(switchLangPath('/en/', 'es')).toBe('/es/')
  expect(switchLangPath('/en/work/ronda/', 'es')).toBe('/es/work/ronda/')
  expect(switchLangPath('/es/work/ronda', 'en')).toBe('/en/work/ronda/')
})
it('falls back to the language home for unknown paths', () => {
  expect(switchLangPath('/', 'es')).toBe('/es/')
})
