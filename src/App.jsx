import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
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

const SamplesRouter = lazy(() => import('./samples/components/SamplesRouter'))

const CATEGORY_TO_SERVICE = {
  'Writing & Editorial': SERVICES_DATA[2].title,
  'Books & Stories': SERVICES_DATA[1].title,
  Photography: SERVICES_DATA[3].title,
  'Video Editing': SERVICES_DATA[4].title,
  'Short Films': SERVICES_DATA[5].title,
  Cinematography: SERVICES_DATA[6].title,
  'Creative Direction': SERVICES_DATA[7].title,
}

const isSamplesRoute = (path) =>
  path.startsWith('/samples') ||
  path.startsWith('/experience/') ||
  path.startsWith('/design/') ||
  path.startsWith('/film/')

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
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

  // Track active navigation link on the main Mexperience Studio home page
  useEffect(() => {
    if (isSamplesRoute(pathname)) return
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

  const inSamples = isSamplesRoute(pathname)

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />

      {inSamples ? (
        <Suspense
          fallback={
            <div
              style={{
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                background: '#0c0a0d',
                color: '#f6f1ea',
                fontFamily: 'var(--font-display)',
                letterSpacing: '0.2em',
                fontSize: '0.78rem',
              }}
            >
              LOADING M EXPERIENCE STUDIO...
            </div>
          }
        >
          <SamplesRouter pathname={pathname} onNavigatePath={navigatePath} />
        </Suspense>
      ) : (
        <>
          <FilmAtmosphere />

          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            onOpenSamples={() => navigatePath('/samples')}
          />

          <main id="main-content">
            <HeroSection onNavigate={handleNavigate} />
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
            onOpenSamples={() => navigatePath('/samples')}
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
