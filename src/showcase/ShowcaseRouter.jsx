import { useEffect } from 'react'
import { SHOWCASE_BY_SLUG } from './showcaseData'
import ShowcaseHub from './ShowcaseHub'
import StandaloneSampleFrame from './StandaloneSampleFrame'
import './showcase.css'

export default function ShowcaseRouter({ pathname, onNavigatePath }) {
  const slug = pathname.startsWith('/samples/')
    ? pathname.replace('/samples/', '').replace(/\/+$/, '')
    : ''

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const resolvedSlug =
    slug === 'summit' || slug === 'mountain-forge'
      ? 'thalia'
      : slug === 'kova'
        ? 'depot'
        : slug === 'velva'
          ? 'folio'
          : slug === 'gulmarg'
            ? 'malabar'
            : slug
  const sample = resolvedSlug ? SHOWCASE_BY_SLUG[resolvedSlug] : null

  if (sample && sample.standaloneUrl) {
    return <StandaloneSampleFrame sample={sample} onNavigatePath={onNavigatePath} />
  }

  return <ShowcaseHub onNavigatePath={onNavigatePath} />
}
