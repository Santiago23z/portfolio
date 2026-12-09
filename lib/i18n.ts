import { isLang, type Lang } from '@/content/types'

export function switchLangPath(pathname: string, target: Lang): string {
  const parts = pathname.split('/').filter(Boolean)
  if (parts.length === 0 || !isLang(parts[0])) return `/${target}/`
  parts[0] = target
  return `/${parts.join('/')}/`
}
