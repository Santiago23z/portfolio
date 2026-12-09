export type Tag = 'payments' | 'creators' | 'blockchain'
export type ProjectId = 'ronda' | 'sharpods' | 'touchup' | 'obsesion' | 'dealcustody' | 'invierte' | 'dermafeet' | 'creators'
export type Shot = { src: string; width: number; height: number; kind: 'desktop' | 'mobile' }
export type ProjectMeta = { id: ProjectId; color: string; ink: string; tags: Tag[]; url?: string; shots: Shot[] }

export const PROJECTS: ProjectMeta[] = [
  { id: 'ronda', color: '#E8914A', ink: '#14211F', tags: ['payments'], shots: [
    { src: '/ronda/phone-join.jpg', width: 780, height: 1328, kind: 'mobile' },
    { src: '/ronda/phone-menu.jpg', width: 780, height: 1328, kind: 'mobile' },
    { src: '/ronda/phone-pay.jpg', width: 780, height: 1328, kind: 'mobile' },
    { src: '/ronda/kitchen.jpg', width: 2000, height: 1250, kind: 'desktop' },
  ] },
  { id: 'touchup', color: '#1E6BFF', ink: '#FFFFFF', tags: ['payments', 'creators'], url: 'https://landing.touchup.vip', shots: [
    { src: '/projects/touchup-desktop.jpg', width: 1440, height: 900, kind: 'desktop' },
    { src: '/projects/touchup-mobile.jpg', width: 390, height: 844, kind: 'mobile' },
  ] },
  { id: 'dealcustody', color: '#0F2A4A', ink: '#FFFFFF', tags: ['payments', 'blockchain'], url: 'https://dealcustody.com', shots: [
    { src: '/projects/dealcustody-desktop.jpg', width: 1440, height: 900, kind: 'desktop' },
    { src: '/projects/dealcustody-mobile.jpg', width: 390, height: 844, kind: 'mobile' },
  ] },
  { id: 'obsesion', color: '#3F70E0', ink: '#FFFFFF', tags: ['payments', 'creators'], shots: [] },
  { id: 'invierte', color: '#F2A93B', ink: '#14211F', tags: ['blockchain'], url: 'https://colombiainvierte.com', shots: [
    { src: '/projects/invierte-mobile.jpg', width: 390, height: 844, kind: 'mobile' },
  ] },
  { id: 'sharpods', color: '#B776DD', ink: '#14211F', tags: ['creators'], shots: [] },
  { id: 'dermafeet', color: '#0E7C86', ink: '#FFFFFF', tags: ['payments'], shots: [] },
  { id: 'creators', color: '#CB4D29', ink: '#FFFFFF', tags: ['creators'], shots: [] },
]

export function filterProjects(list: ProjectMeta[], tag: Tag | 'all'): ProjectMeta[] {
  return tag === 'all' ? list : list.filter((p) => p.tags.includes(tag))
}
