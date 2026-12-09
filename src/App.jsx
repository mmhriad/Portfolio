import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import Navbar from './components/Navbar'
import { navRoutes } from './data'
import Footer from './components/Footer'
import { ProjectModal } from './components/ProjectViews'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import WorkPage from './pages/WorkPage'
import StackPage from './pages/StackPage'
import ExperiencePage from './pages/ExperiencePage'
import AwardsPage from './pages/AwardsPage'
import ContactPage from './pages/ContactPage'

const VALID_ROUTES = new Set(navRoutes.map((r) => r.id))

function readHashRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase()
  return VALID_ROUTES.has(hash) ? hash : 'home'
}

export default function App() {
  const [route, setRoute] = useState(readHashRoute)
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const onHash = () => setRoute(readHashRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const lenis = new Lenis({ anchors: true })
    let frame
    const raf = (t) => {
      lenis.raf(t)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  const navigate = (next) => {
    const target = VALID_ROUTES.has(next) ? next : 'home'
    setRoute(target)
    window.location.hash = target === 'home' ? '' : `#${target}`
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen overflow-x-clip bg-void text-ink">
      {/* Background architectural grid & subtle cyan radial ambiance */}
      <div className="bg-grid-canvas bg-grid-mask pointer-events-none fixed inset-0 z-0" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(34,211,238,0.09),transparent)]"
      />

      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar route={route} onNavigate={navigate} />

        <main className="flex-1">
          {route === 'home' && (
            <HomePage onNavigate={navigate} onOpenProject={setSelectedProject} />
          )}
          {route === 'about' && <AboutPage onNavigate={navigate} />}
          {route === 'projects' && <WorkPage onOpenProject={setSelectedProject} />}
          {route === 'stack' && <StackPage />}
          {route === 'experience' && <ExperiencePage />}
          {route === 'awards' && <AwardsPage />}
          {route === 'contact' && <ContactPage />}
        </main>

        <Footer onNavigate={navigate} />
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
