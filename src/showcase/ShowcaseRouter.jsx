import { lazy, Suspense, useEffect } from 'react'
import { SHOWCASE_BY_SLUG } from './showcaseData'
import ShowcaseHub from './ShowcaseHub'
import StandaloneSampleFrame from './StandaloneSampleFrame'
import './showcase.css'

const Site01 = lazy(() => import('./sites/Site01MountainForge'))

export default function ShowcaseRouter({ pathname, onNavigatePath }) {
  const slug = pathname.startsWith('/samples/')
    ? pathname.replace('/samples/', '').replace(/\/+$/, '')
    : ''

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const sample = slug ? SHOWCASE_BY_SLUG[slug] : null

  if (sample && sample.standaloneUrl) {
    return <StandaloneSampleFrame sample={sample} onNavigatePath={onNavigatePath} />
  }

  if (slug === 'summit' || slug === 'mountain-forge') {
    return (
      <Suspense
        fallback={
          <div
            style={{
              minHeight: '100vh',
              background: '#050609',
              color: '#f5c869',
              display: 'grid',
              placeItems: 'center',
              fontFamily: '"Space Grotesk", sans-serif',
              letterSpacing: '0.2em',
              fontSize: '0.82rem',
            }}
          >
            LOADING SAMPLE WEBSITE...
          </div>
        }
      >
        <Site01 onNavigatePath={onNavigatePath} />
      </Suspense>
    )
  }

  return <ShowcaseHub onNavigatePath={onNavigatePath} />
}
