import { expect, it } from 'vitest'
import { fill } from './text'

it('replaces every placeholder', () => {
  expect(fill('{name} is paying {amount}.', { name: 'Ana', amount: '$62.00' })).toBe('Ana is paying $62.00.')
})
it('leaves unknown placeholders untouched', () => {
  expect(fill('Hi {who}', {})).toBe('Hi {who}')
})
