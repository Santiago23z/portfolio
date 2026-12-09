import { expect, it } from 'vitest'
import { PROJECTS, filterProjects } from './projects'

it('has the 8 projects in display order', () => {
  expect(PROJECTS.map((p) => p.id)).toEqual(['ronda', 'touchup', 'dealcustody', 'obsesion', 'invierte', 'sharpods', 'dermafeet', 'creators'])
})
it('all returns every project', () => {
  expect(filterProjects(PROJECTS, 'all')).toHaveLength(8)
})
it('filters by tag, keeping order', () => {
  expect(filterProjects(PROJECTS, 'blockchain').map((p) => p.id)).toEqual(['dealcustody', 'invierte'])
  expect(filterProjects(PROJECTS, 'creators').map((p) => p.id)).toEqual(['touchup', 'obsesion', 'sharpods', 'creators'])
  expect(filterProjects(PROJECTS, 'payments').map((p) => p.id)).toEqual(['ronda', 'touchup', 'dealcustody', 'obsesion', 'dermafeet'])
})
it('never ships a forbidden name', () => {
  expect(JSON.stringify(PROJECTS).toLowerCase()).not.toContain('feelfree')
})
