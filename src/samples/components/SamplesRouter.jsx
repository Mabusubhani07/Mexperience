import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import '../samples.css'
import TheatreOpening from './TheatreOpening'
import SamplesGallery from '../SamplesGallery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const Exp01 = lazy(() => import('../experiences/Exp01GrandEntrance'))
const Exp02 = lazy(() => import('../experiences/Exp02Object001'))
const Exp03 = lazy(() => import('../experiences/Exp03TypeObsession'))
const Exp04 = lazy(() => import('../experiences/Exp04AtelierArchitecture'))
const Exp05 = lazy(() => import('../experiences/Exp05BeyondOrbit'))
const Exp06 = lazy(() => import('../experiences/Exp06Sensory'))
const Exp07 = lazy(() => import('../experiences/Exp07Frequency'))
const Exp08 = lazy(() => import('../experiences/Exp08Velocity'))
const Exp09 = lazy(() => import('../experiences/Exp09DeepBlue'))
const Exp10 = lazy(() => import('../experiences/Exp10InfiniteGallery'))

const EXPERIENCE_MAP = {
  'grand-entrance': Exp01,
  'object-001': Exp02,
  'type-obsession': Exp03,
  atelier: Exp04,
  'beyond-orbit': Exp05,
  sensory: Exp06,
  frequency: Exp07,
  velocity: Exp08,
  'deep-blue': Exp09,
  'infinite-gallery': Exp10,
}

function ExperienceLoading() {
  return (
    <div className="mxs-loader" role="status" aria-live="polite">
      <div className="mxs-loader__ring" />
      <span>PREPARING DIGITAL EXPERIENCE...</span>
    </div>
  )
}

export default function SamplesRouter({ pathname, onNavigatePath }) {
  const prefersReduced = useReducedMotion()
  const isGalleryRoot = pathname === '/samples' || pathname === '/samples/'
  const slug = pathname.startsWith('/experience/')
    ? pathname.replace('/experience/', '').replace(/\/+$/, '')
    : ''

  const [showCurtain, setShowCurtain] = useState(() => {
    if (!isGalleryRoot) return false
    try {
      return window.sessionStorage.getItem('mxs-curtain-seen') !== '1'
    } catch {
      return true
    }
  })

  // Smooth Lenis scrolling inside Samples & Experiences
  useEffect(() => {
    if (prefersReduced) return
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      wheelMultiplier: 0.95,
    })

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [prefersReduced, pathname])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  const handleCurtainDone = useCallback(() => {
    setShowCurtain(false)
    try {
      window.sessionStorage.setItem('mxs-curtain-seen', '1')
    } catch {
      // ignore storage failure
    }
  }, [])

  const handleReplayCurtain = useCallback(() => {
    setShowCurtain(true)
  }, [])

  const ActiveExperience = slug ? EXPERIENCE_MAP[slug] : null

  return (
    <div className="mxs-root">
      <AnimatePresence>
        {isGalleryRoot && showCurtain ? <TheatreOpening onComplete={handleCurtainDone} /> : null}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.42, ease: [0.19, 1, 0.22, 1] }}
        >
          {ActiveExperience ? (
            <Suspense fallback={<ExperienceLoading />}>
              <ActiveExperience onNavigatePath={onNavigatePath} />
            </Suspense>
          ) : (
            <SamplesGallery
              onNavigatePath={onNavigatePath}
              onReplayCurtain={handleReplayCurtain}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
