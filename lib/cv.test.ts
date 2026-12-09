import { expect, it } from 'vitest'
import { cvHref } from './cv'

it('builds the per-language CV path', () => {
  expect(cvHref('en')).toBe('/cv/santiago-zapata-cv-en.pdf')
  expect(cvHref('es')).toBe('/cv/santiago-zapata-cv-es.pdf')
})
