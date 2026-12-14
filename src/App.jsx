import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AuthProvider } from './context/AuthContext'
import { useAuth } from './context/useAuth'
import AuthModal from './components/AuthModal'
import AdminDashboard from './components/AdminDashboard'
import CustomCursor from './components/CustomCursor'
import CinematicIntro from './components/CinematicIntro'
import FilmAtmosphere from './components/FilmAtmosphere'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ServicesSection from './components/ServicesSection'
import PortfolioSection from './components/PortfolioSection'
import ProcessSection from './components/ProcessSection'
import ExperimentalSection from './components/ExperimentalSection'
import WhySection from './components/WhySection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import ServiceModal from './components/ServiceModal'
import ProjectModal from './components/ProjectModal'
import { NAV_LINKS, SERVICES_DATA } from './data/studioData'

const ShowcaseRouter = lazy(() => import('./showcase/ShowcaseRouter'))

const INTRO_SEEN_KEY = 'maab_intro_seen_for'

const isShowcaseRoute = (path) => path.startsWith('/samples')
const isAdminRoute = (path) => path.startsWith('/admin')

const CATEGORY_TO_SERVICE = {
  'Writing & Editorial': SERVICES_DATA[2].title,
  'Books & Stories': SERVICES_DATA[1].title,
  Photography: SERVICES_DATA[3].title,
  'Video Editing': SERVICES_DATA[4].title,
  'Short Films': SERVICES_DATA[5].title,
  Cinematography: SERVICES_DATA[6].title,
  'Creative Direction': SERVICES_DATA[7].title,
}

function hasSeenIntroThisSession(userId) {
  if (!userId || typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(INTRO_SEEN_KEY) === userId
  } catch {
    return false
  }
}

function markIntroSeenThisSession(userId) {
  if (!userId || typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, userId)
  } catch {
    // Ignore private-mode storage errors
  }
}

function SignedInStudio({ user, logActivity }) {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )

  // Play the cinematic intro strictly ONCE after login (never on /admin, /samples, or page reloads)
  const [showIntro, setShowIntro] = useState(() => {
    const path = typeof window !== 'undefined' ? window.location.pathname : '/'
    if (isShowcaseRoute(path) || isAdminRoute(path)) return false
    if (hasSeenIntroThisSession(user.id)) return false
    markIntroSeenThisSession(user.id)
    return true
  })

  const [heroReady, setHeroReady] = useState(() => !showIntro)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedService, setSelectedService] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [enquiryService, setEnquiryService] = useState(SERVICES_DATA[0].title)
  const loggedSectionsRef = useRef(new Set())

  const navigatePath = useCallback((nextPath) => {
    if (typeof window === 'undefined') return
    if (window.location.pathname !== nextPath) {
      window.history.pushState({}, '', nextPath)
    }
    setPathname(nextPath)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const handleNavigate = useCallback((sectionId) => {
    const el = document.getElementById(sectionId)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  const handleEnquireFromService = useCallback(
    (serviceTitle) => {
      setSelectedService(null)
      setEnquiryService(serviceTitle)
      window.setTimeout(() => handleNavigate('contact'), 120)
    },
    [handleNavigate]
  )

  const handleEnquireFromProject = useCallback(
    (category) => {
      setSelectedProject(null)
      setEnquiryService(CATEGORY_TO_SERVICE[category] || SERVICES_DATA[7].title)
      window.setTimeout(() => handleNavigate('contact'), 120)
    },
    [handleNavigate]
  )

  // Only attach scroll observer after intro completes so scrolling stays 60fps smooth
  useEffect(() => {
    if (showIntro || isShowcaseRoute(pathname) || isAdminRoute(pathname)) return undefined
    const ids = NAV_LINKS.map((l) => l.id)
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        const nextId = visible[0]?.target?.id
        if (nextId) {
          setActiveSection((prev) => (prev === nextId ? prev : nextId))
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [pathname, showIntro])

  const handleIntroRevealStart = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    markIntroSeenThisSession(user.id)
    document.documentElement.style.overflow = ''
    document.body.style.overflow = ''
    setHeroReady(true)
    setShowIntro(false)
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh()
    })
  }, [user.id])

  // Log route / sample visits once per navigation
  useEffect(() => {
    if (isAdminRoute(pathname)) return
    const isSample = isShowcaseRoute(pathname)
    logActivity({
      eventType: isSample ? 'sample_view' : 'page_view',
      pagePath: pathname,
      detail: isSample ? `Opened ${pathname}` : 'Viewed studio homepage',
    })
  }, [pathname, logActivity])

  // Debounced & deduplicated section logging so scrolling never causes network/render jank
  useEffect(() => {
    if (showIntro || isShowcaseRoute(pathname) || isAdminRoute(pathname) || !activeSection) {
      return undefined
    }
    if (loggedSectionsRef.current.has(activeSection)) return undefined

    const timer = window.setTimeout(() => {
      loggedSectionsRef.current.add(activeSection)
      logActivity({
        eventType: 'section_view',
        pagePath: `/#${activeSection}`,
        detail: `Viewed ${activeSection} section`,
      })
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [pathname, activeSection, showIntro, logActivity])

  const inShowcase = isShowcaseRoute(pathname)
  const inAdmin = isAdminRoute(pathname)

  return (
    <>
      <CustomCursor />

      {inAdmin ? (
        <AdminDashboard onBackHome={() => navigatePath('/')} />
      ) : inShowcase ? (
        <Suspense
          fallback={
            <div
              style={{
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                background: '#050609',
                color: '#f5c869',
                fontFamily: '"Space Grotesk", sans-serif',
                letterSpacing: '0.2em',
              }}
            >
              LOADING SAMPLES...
            </div>
          }
        >
          <ShowcaseRouter pathname={pathname} onNavigatePath={navigatePath} />
        </Suspense>
      ) : (
        <>
          {showIntro ? (
            <CinematicIntro
              onRevealStart={handleIntroRevealStart}
              onComplete={handleIntroComplete}
            />
          ) : null}

          <FilmAtmosphere />

          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onOpenShowcase={() => navigatePath('/samples')}
            onOpenAdmin={() => navigatePath('/admin')}
          />

          <main id="main-content">
            <HeroSection onNavigate={handleNavigate} introReady={heroReady} />
            {!showIntro ? (
              <>
                <AboutSection />
                <ServicesSection onSelectService={setSelectedService} />
                <PortfolioSection onSelectProject={setSelectedProject} />
                <ProcessSection />
                <ExperimentalSection />
                <WhySection />
                <ContactSection
                  selectedService={enquiryService}
                  onServiceChange={setEnquiryService}
                />
              </>
            ) : null}
          </main>

          {!showIntro ? (
            <Footer
              onNavigate={handleNavigate}
              onOpenShowcase={() => navigatePath('/samples')}
            />
          ) : null}

          <ServiceModal
            service={selectedService}
            onClose={() => setSelectedService(null)}
            onEnquire={handleEnquireFromService}
          />

          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onEnquire={handleEnquireFromProject}
          />
        </>
      )}
    </>
  )
}

function AppContent() {
  const { user, loading, logActivity } = useAuth()

  if (loading) {
    return (
      <div
        style={{
          minHeight: '100svh',
          display: 'grid',
          placeItems: 'center',
          background: 'var(--bg)',
          color: 'var(--text)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="mx-wordmark__emblem" aria-hidden="true">
            M
          </span>
          <span className="mx-wordmark__text">
            <span className="mx-wordmark__primary">MAAB</span>
            <span className="mx-wordmark__sub">Tech Studio</span>
          </span>
        </div>
      </div>
    )
  }

  // Gate entry: require real sign-in BEFORE playing the cinematic intro or entering the studio
  if (!user) {
    return <AuthModal fullPage />
  }

  // Keyed by user.id so a fresh sign-in gets a clean studio mount & single intro play
  return <SignedInStudio key={user.id} user={user} logActivity={logActivity} />
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </MotionConfig>
  )
}
