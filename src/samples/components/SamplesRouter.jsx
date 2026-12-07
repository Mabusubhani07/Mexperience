import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Lenis from 'lenis'
import '../samples.css'
import '../designs/designs.css'
import '../demos/demos.css'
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

const Design01 = lazy(() => import('../designs/Design01PortfolioDeck'))
const Design02 = lazy(() => import('../designs/Design02MotionReel'))
const Design03 = lazy(() => import('../designs/Design03EditorialDossier'))
const Design04 = lazy(() => import('../designs/Design04BrandSystem'))
const Design05 = lazy(() => import('../designs/Design05ClientProposal'))
const Design06 = lazy(() => import('../designs/Design06StoryboardStudio'))

const Demo01 = lazy(() => import('../demos/Demo01TicketBooking'))
const Demo02 = lazy(() => import('../demos/Demo02ResortBooking'))
const Demo03 = lazy(() => import('../demos/Demo03PortfolioBuilder'))
const Demo04 = lazy(() => import('../demos/Demo04Ecommerce'))
const Demo05 = lazy(() => import('../demos/Demo05RealEstate'))
const Demo06 = lazy(() => import('../demos/Demo06Restaurant'))
const Demo07 = lazy(() => import('../demos/Demo07Travel'))
const Demo08 = lazy(() => import('../demos/Demo08Education'))
const Demo09 = lazy(() => import('../demos/Demo09Automotive'))
const Demo10 = lazy(() => import('../demos/Demo10Events'))
const Demo11 = lazy(() => import('../demos/Demo11Jewelry'))
const Demo12 = lazy(() => import('../demos/Demo12Fitness'))
const Camp01 = lazy(() => import('../demos/Campaign01Sportswear'))
const Camp02 = lazy(() => import('../demos/Campaign02Cola'))
const Camp03 = lazy(() => import('../demos/Campaign03Snacks'))
const Camp06 = lazy(() => import('../demos/Campaign06Perfume'))
const Camp11 = lazy(() => import('../demos/Campaign11Technology'))
const Camp12 = lazy(() => import('../demos/Campaign12Fashion'))
const MotionFilmStudio = lazy(() => import('../films/MotionFilmStudio'))

const DEMO_MAP = {
  sportswear: Camp01,
  cola: Camp02,
  snacks: Camp03,
  perfume: Camp06,
  technology: Camp11,
  fashion: Camp12,
  'ticket-booking': Demo01,
  'resort-booking': Demo02,
  'portfolio-builder': Demo03,
  ecommerce: Demo04,
  'real-estate': Demo05,
  restaurant: Demo06,
  travel: Demo07,
  education: Demo08,
  automotive: Demo09,
  events: Demo10,
  jewelry: Demo11,
  fitness: Demo12,
}

const DESIGN_MAP = {
  'portfolio-deck': Design01,
  'motion-reel': Design02,
  'editorial-dossier': Design03,
  'brand-system': Design04,
  'client-proposal': Design05,
  'storyboard-studio': Design06,
}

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
  const demoSlug =
    pathname.startsWith('/samples/') && !isGalleryRoot
      ? pathname.replace('/samples/', '').replace(/\/+$/, '')
      : ''
  const slug = pathname.startsWith('/experience/')
    ? pathname.replace('/experience/', '').replace(/\/+$/, '')
    : ''
  const designSlug = pathname.startsWith('/design/')
    ? pathname.replace('/design/', '').replace(/\/+$/, '')
    : ''
  const filmSlug = pathname.startsWith('/film/')
    ? pathname.replace('/film/', '').replace(/\/+$/, '')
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

  const ActiveDemo = demoSlug ? DEMO_MAP[demoSlug] : null
  const ActiveWorld = slug ? WORLD_MAP[slug] : null
  const ActiveDesign = designSlug ? DESIGN_MAP[designSlug] : null
  const ActivePage = ActiveDemo || ActiveDesign || ActiveWorld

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
          {filmSlug ? (
            <Suspense fallback={<ExperienceLoading />}>
              <MotionFilmStudio key={filmSlug} slug={filmSlug} onNavigatePath={onNavigatePath} />
            </Suspense>
          ) : ActivePage ? (
            <Suspense fallback={<ExperienceLoading />}>
              <ActivePage onNavigatePath={onNavigatePath} />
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
