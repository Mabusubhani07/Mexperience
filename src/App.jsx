import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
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

function AppContent() {
  const { user, logActivity } = useAuth()
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  )
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined'
      ? !isShowcaseRoute(window.location.pathname) && !isAdminRoute(window.location.pathname)
      : true
  )
  const [heroReady, setHeroReady] = useState(() =>
    typeof window !== 'undefined'
      ? isShowcaseRoute(window.location.pathname) || isAdminRoute(window.location.pathname)
      : false
  )
  const [activeSection, setActiveSection] = useState('home')
  const [selectedService, setSelectedService] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [enquiryService, setEnquiryService] = useState(SERVICES_DATA[0].title)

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

  // Track active navigation link via IntersectionObserver
  useEffect(() => {
    if (isShowcaseRoute(pathname)) return
    const ids = NAV_LINKS.map((l) => l.id)
    const sections = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-32% 0px -48% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [pathname])

  const handleIntroRevealStart = useCallback(() => {
    setHeroReady(true)
  }, [])

  const handleIntroComplete = useCallback(() => {
    setHeroReady(true)
    setShowIntro(false)
  }, [])

  // Log page / sample views for signed-in visitors so owner can see what each user viewed
  useEffect(() => {
    if (!user || isAdminRoute(pathname)) return
    const isSample = isShowcaseRoute(pathname)
    logActivity({
      eventType: isSample ? 'sample_view' : 'page_view',
      pagePath: pathname,
      detail: isSample ? `Opened ${pathname}` : 'Viewed studio homepage',
    })
  }, [user, pathname, logActivity])

  // Log section visits on homepage for signed-in visitors
  useEffect(() => {
    if (!user || isShowcaseRoute(pathname) || isAdminRoute(pathname) || !activeSection) return
    logActivity({
      eventType: 'section_view',
      pagePath: `/#${activeSection}`,
      detail: `Viewed ${activeSection} section`,
    })
  }, [user, pathname, activeSection, logActivity])

  const inShowcase = isShowcaseRoute(pathname)
  const inAdmin = isAdminRoute(pathname)

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />
      <AuthModal />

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
          {showIntro && (
            <CinematicIntro
              onRevealStart={handleIntroRevealStart}
              onComplete={handleIntroComplete}
            />
          )}

          <FilmAtmosphere />

          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onOpenShowcase={() => navigatePath('/samples')}
            onOpenAdmin={() => navigatePath('/admin')}
          />

          <main id="main-content">
            <HeroSection onNavigate={handleNavigate} introReady={heroReady} />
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
          </main>

          <Footer
            onNavigate={handleNavigate}
            onOpenShowcase={() => navigatePath('/samples')}
          />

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
    </MotionConfig>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
