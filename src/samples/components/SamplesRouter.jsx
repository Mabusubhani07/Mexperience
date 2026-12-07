import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import '../samples.css'
import TheatreOpening from './TheatreOpening'
import SamplesGallery from '../SamplesGallery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const World01 = lazy(() => import('../experiences/World01HauntedMansion'))
const World02 = lazy(() => import('../experiences/World02Orbital'))
const World03 = lazy(() => import('../experiences/World03LostKingdom'))
const World04 = lazy(() => import('../experiences/World04Aquaria'))
const World05 = lazy(() => import('../experiences/World05NeonCity2099'))
const World06 = lazy(() => import('../experiences/World06BotanicalWorld'))
const World07 = lazy(() => import('../experiences/World07GrandHotel'))
const World08 = lazy(() => import('../experiences/World08HumanBody'))
const World09 = lazy(() => import('../experiences/World09TimeMachine'))
const World10 = lazy(() => import('../experiences/World10CulinaryExperience'))
const World11 = lazy(() => import('../experiences/World11RacingWorld'))
const World12 = lazy(() => import('../experiences/World12Dreamscape'))

const WORLD_MAP = {
  'haunted-mansion': World01,
  orbital: World02,
  'lost-kingdom': World03,
  aquaria: World04,
  'neon-city-2099': World05,
  'botanical-world': World06,
  'grand-hotel': World07,
  'human-body': World08,
  'time-machine': World09,
  'culinary-experience': World10,
  'racing-world': World11,
  dreamscape: World12,
}

function ExperienceLoading() {
  return (
    <div className="mxs-loader" role="status" aria-live="polite">
      <div className="mxs-loader__ring" />
      <span>ENTERING M EXPERIENCE STUDIO WORLD...</span>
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

  useEffect(() => {
    if (prefersReduced) return
    const lenis = new Lenis({
      duration: 1.0,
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

  const ActiveWorld = slug ? WORLD_MAP[slug] : null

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
          transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] }}
        >
          {ActiveWorld ? (
            <Suspense fallback={<ExperienceLoading />}>
              <ActiveWorld onNavigatePath={onNavigatePath} />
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
