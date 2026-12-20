import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, MotionConfig, motion } from 'framer-motion'
import Lenis from 'lenis'
import { studentProfile, projects, reflectionData } from './data/portfolioData'
import Preloader from './components/Preloader'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Lightbox from './components/Lightbox'
import PrintDocument from './components/PrintDocument'
import WonderBackdrop from './components/WonderBackdrop'
import IntroPage from './pages/IntroPage'
import ProjectsPage from './pages/ProjectsPage'
import ReflectionPage from './pages/ReflectionPage'

const PAGE_ORDER = { intro: 0, projects: 1, reflection: 2 }

function parseHash() {
  if (typeof window === 'undefined') return { page: 'intro', projectId: null }
  const raw = window.location.hash.replace(/^#\/?/, '')
  if (raw.startsWith('projects/')) {
    const pid = raw.slice('projects/'.length)
    if (projects.some((p) => p.id === pid)) {
      return { page: 'projects', projectId: pid }
    }
    return { page: 'projects', projectId: null }
  }
  if (raw === 'projects' || raw === 'reflection' || raw === 'intro') {
    return { page: raw, projectId: null }
  }
  return { page: 'intro', projectId: null }
}

export default function App() {
  const initial = parseHash()
  const [activePage, setActivePage] = useState(initial.page)
  const [direction, setDirection] = useState(1)
  const [selectedProjectId, setSelectedProjectId] = useState(initial.projectId)
  const [lightboxItem, setLightboxItem] = useState(null)
  const lenisRef = useRef(null)

  // Keep URL hash in sync so every page and assignment (01-06) has a direct shareable URL
  useEffect(() => {
    const nextHash =
      activePage === 'projects' && selectedProjectId
        ? `#projects/${selectedProjectId}`
        : `#${activePage}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
  }, [activePage, selectedProjectId])

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash()
      setActivePage(parsed.page)
      setSelectedProjectId(parsed.projectId)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // Smooth scroll with Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: false })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleNavigate = (targetPage) => {
    if (targetPage === activePage) {
      if (targetPage === 'projects' && selectedProjectId) {
        setSelectedProjectId(null)
        scrollToTop()
      }
      return
    }
    setDirection(PAGE_ORDER[targetPage] >= PAGE_ORDER[activePage] ? 1 : -1)
    setActivePage(targetPage)
    if (targetPage !== 'projects') {
      setSelectedProjectId(null)
    }
    scrollToTop()
  }

  const handleOpenProject = (projectId) => {
    setDirection(1)
    setActivePage('projects')
    setSelectedProjectId(projectId)
    scrollToTop()
  }

  const handleSelectProjectInPage = (projectId) => {
    setSelectedProjectId(projectId)
    scrollToTop()
  }

  const handleExportPdf = () => {
    window.print()
  }

  const pageVariants = {
    enter: (dir) => ({
      opacity: 0,
      y: dir > 0 ? 14 : -14,
      filter: 'blur(8px)',
    }),
    center: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.45, ease: [0.645, 0.045, 0.355, 1] },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir > 0 ? -10 : 10,
      filter: 'blur(6px)',
      transition: { duration: 0.3, ease: [0.645, 0.045, 0.355, 1] },
    }),
  }

  return (
    <MotionConfig reducedMotion="user">
      {/* Interactive Screen App */}
      <div className="screen-only-app bg-wonder-paper relative min-h-screen text-[#444444]">
        <div className="wonder-grain" aria-hidden="true" />
        <WonderBackdrop />
        <Preloader />
        <CustomCursor />

        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onExportPdf={handleExportPdf}
          studentProfile={studentProfile}
        />

        <main className="relative z-10 min-h-[calc(100vh-140px)]">
          <LayoutGroup>
            <AnimatePresence mode="wait" custom={direction}>
              {activePage === 'intro' && (
                <motion.div
                  key="page-intro"
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <IntroPage
                    profile={studentProfile}
                    projects={projects}
                    onStartJourney={() => handleNavigate('projects')}
                    onOpenProject={handleOpenProject}
                  />
                </motion.div>
              )}

              {activePage === 'projects' && (
                <motion.div
                  key="page-projects"
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <ProjectsPage
                    projects={projects}
                    selectedProjectId={selectedProjectId}
                    onSelectProject={handleSelectProjectInPage}
                    onOpenLightbox={setLightboxItem}
                    onGoToReflection={() => handleNavigate('reflection')}
                  />
                </motion.div>
              )}

              {activePage === 'reflection' && (
                <motion.div
                  key="page-reflection"
                  custom={direction}
                  variants={pageVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                >
                  <ReflectionPage
                    reflection={reflectionData}
                    profile={studentProfile}
                    onBackToProjects={() => handleNavigate('projects')}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </LayoutGroup>
        </main>

        {/* Editorial Monograph Footer */}
        <footer className="no-print relative z-10 border-t border-[#776250]/15 bg-[#FBF8F3]/75 backdrop-blur-[2px]">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-7 font-mono text-[11px] text-[#6E6257] sm:flex-row sm:items-center sm:px-8">
            <p className="flex items-center gap-2">
              <span className="text-[#D9BD8A]">✦</span>
              <span>
                © 2026 <strong className="font-editorial text-sm font-semibold text-[#2B2520]">{studentProfile.fullName}</strong> · MSV{' '}
                {studentProfile.studentId} · {studentProfile.major}
              </span>
            </p>
            <p className="text-[#776250]/85">
              {studentProfile.course} · {studentProfile.faculty}
            </p>
          </div>
        </footer>

        <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>

      {/* Archival Print / PDF Export View (All 3 sections + 6 projects) */}
      <PrintDocument
        profile={studentProfile}
        projects={projects}
        reflection={reflectionData}
      />
    </MotionConfig>
  )
}
