import { lazy, Suspense, useEffect } from 'react'
import ShowcaseHub from './ShowcaseHub'
import './showcase.css'

const Site01 = lazy(() => import('./sites/Site01MountainForge'))
const Site02 = lazy(() => import('./sites/Site02PrismOptics'))
const Site03 = lazy(() => import('./sites/Site03DesertOdyssey'))
const Site04 = lazy(() => import('./sites/Site04MonsoonNoir'))
const Site05 = lazy(() => import('./sites/Site05InfiniteCorridor'))
const Site06 = lazy(() => import('./sites/Site06CelestialOrbit'))

const SITE_MAP = {
  'mountain-forge': Site01,
  'prism-optics': Site02,
  'desert-odyssey': Site03,
  'monsoon-noir': Site04,
  'infinite-corridor': Site05,
  'celestial-orbit': Site06,
}

export default function ShowcaseRouter({ pathname, onNavigatePath }) {
  const slug = pathname.startsWith('/showcase/')
    ? pathname.replace('/showcase/', '').replace(/\/+$/, '')
    : ''

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const ActiveSite = slug ? SITE_MAP[slug] : null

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
          LOADING CINEMA VFX STAGE...
        </div>
      }
    >
      {ActiveSite ? (
        <ActiveSite onNavigatePath={onNavigatePath} />
      ) : (
        <ShowcaseHub onNavigatePath={onNavigatePath} />
      )}
    </Suspense>
  )
}
