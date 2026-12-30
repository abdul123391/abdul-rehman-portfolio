import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SEQUENCE_CONFIG } from './config/sequence.config'
import type { ImageScalingMode, LoaderState } from './types/sequence'
import { resolveSequenceInfo } from './utils/frameSorting'
import { preloadFrameSequence, type FrameCache } from './utils/frameLoader'
import { useScrollReveal } from './hooks/useScrollReveal'
import { Loader } from './components/Loader'
import { Navbar } from './components/Navbar'
import { ScrollSequenceCanvas } from './components/ScrollSequenceCanvas'
import { SequenceSettingsDrawer } from './components/SequenceSettingsDrawer'
import { AboutSection } from './components/portfolio/AboutSection'
import { EducationSection } from './components/portfolio/EducationSection'
import { FeaturedProjectSection } from './components/portfolio/FeaturedProjectSection'
import { ProjectsSection } from './components/portfolio/ProjectsSection'
import { SkillsSection } from './components/portfolio/SkillsSection'
import { ExperienceSection } from './components/portfolio/ExperienceSection'
import { EcommerceSection } from './components/portfolio/EcommerceSection'
import { CareerDirectionSection } from './components/portfolio/CareerDirectionSection'
import { ContactSection } from './components/portfolio/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const sequence = useMemo(() => resolveSequenceInfo(SEQUENCE_CONFIG), [])
  const frameCacheRef = useRef<FrameCache | null>(null)
  const scrollToFrameRef = useRef<((frameIndex: number) => void) | null>(null)

  const [loaderState, setLoaderState] = useState<LoaderState>({
    status: 'loading',
    progress: 0,
    loadedCount: 0,
    totalCount: sequence.totalFrames,
    firstFrameReady: false,
    errorMessage: null,
  })
  const [loaderVisible, setLoaderVisible] = useState(true)

  // Live tunable controls initialized directly from SEQUENCE_CONFIG
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [scrollDistanceVh, setScrollDistanceVh] = useState(SEQUENCE_CONFIG.scrollDistanceVh)
  const [scalingMode, setScalingMode] = useState<ImageScalingMode>(SEQUENCE_CONFIG.scalingMode)
  const [smoothness, setSmoothness] = useState(SEQUENCE_CONFIG.smoothness)
  const [blendAdjacentFrames, setBlendAdjacentFrames] = useState(
    SEQUENCE_CONFIG.blendAdjacentFrames,
  )
  const [activeFrame, setActiveFrame] = useState(0)

  // Lightweight IntersectionObserver reveal animations for portfolio sections
  useScrollReveal()

  // Lock page scroll while preloader covers viewport so user always lands on frame 001
  useEffect(() => {
    const root = document.documentElement
    if (loaderVisible) {
      root.classList.add('is-locked')
    } else {
      root.classList.remove('is-locked')
    }
    return () => {
      root.classList.remove('is-locked')
    }
  }, [loaderVisible])

  // Intelligent 3-stage frame preloader (unchanged)
  useEffect(() => {
    let revealTimer: number | undefined

    const cache = preloadFrameSequence(sequence.urls, {
      onProgress: (loaded, total) => {
        const progress = total > 0 ? (loaded / total) * 100 : 0
        setLoaderState((prev) => ({
          ...prev,
          progress,
          loadedCount: loaded,
          totalCount: total,
        }))
      },
      onFirstFrame: () => {
        setLoaderState((prev) => ({
          ...prev,
          firstFrameReady: true,
        }))
      },
      onComplete: () => {
        setLoaderState((prev) => ({
          ...prev,
          status: 'ready',
          progress: 100,
        }))
        revealTimer = window.setTimeout(() => {
          setLoaderVisible(false)
        }, 320)
      },
      onError: (message) => {
        setLoaderState((prev) => ({
          ...prev,
          status: 'error',
          errorMessage: message,
        }))
      },
    })

    frameCacheRef.current = cache

    return () => {
      if (revealTimer !== undefined) {
        window.clearTimeout(revealTimer)
      }
      cache.cancel()
      frameCacheRef.current = null
    }
  }, [sequence.urls])

  const handleRegisterScrollToFrame = useCallback((fn: (frameIndex: number) => void) => {
    scrollToFrameRef.current = fn
  }, [])

  const handleJumpToFrame = useCallback((frameIndex: number) => {
    scrollToFrameRef.current?.(frameIndex)
  }, [])

  const handleNavigateTop = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    })
  }, [])

  const handleFrameChange = useCallback((frameIndex: number) => {
    setActiveFrame(frameIndex)
  }, [])

  const handleResetSettings = useCallback(() => {
    setScrollDistanceVh(SEQUENCE_CONFIG.scrollDistanceVh)
    setScalingMode(SEQUENCE_CONFIG.scalingMode)
    setSmoothness(SEQUENCE_CONFIG.smoothness)
    setBlendAdjacentFrames(SEQUENCE_CONFIG.blendAdjacentFrames)
  }, [])

  // Allow Escape key to close the controls drawer cleanly
  useEffect(() => {
    if (!settingsOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSettingsOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [settingsOpen])

  return (
    <>
      <Loader
        brandName={SEQUENCE_CONFIG.brandName}
        state={loaderState}
        visible={loaderVisible}
      />

      <Navbar
        brandName={SEQUENCE_CONFIG.brandName}
        settingsOpen={settingsOpen}
        onToggleSettings={() => setSettingsOpen((prev) => !prev)}
        onNavigateTop={handleNavigateTop}
      />

      <SequenceSettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        scrollDistanceVh={scrollDistanceVh}
        onScrollDistanceChange={setScrollDistanceVh}
        scalingMode={scalingMode}
        onScalingModeChange={setScalingMode}
        smoothness={smoothness}
        onSmoothnessChange={setSmoothness}
        blendAdjacentFrames={blendAdjacentFrames}
        onBlendChange={setBlendAdjacentFrames}
        activeFrame={activeFrame}
        totalFrames={sequence.totalFrames}
        onJumpToFrame={handleJumpToFrame}
        onReset={handleResetSettings}
      />

      <main className="app-main">
        {/* 1. Existing cinematic scroll-controlled frame sequence (protected & isolated) */}
        <ScrollSequenceCanvas
          sequence={sequence}
          frameCacheRef={frameCacheRef}
          overlays={SEQUENCE_CONFIG.overlays}
          scrollDistanceVh={scrollDistanceVh}
          scalingMode={scalingMode}
          smoothness={smoothness}
          blendAdjacentFrames={blendAdjacentFrames}
          backdropColor={SEQUENCE_CONFIG.backdropColor}
          firstFrameReady={loaderState.firstFrameReady}
          onRegisterScrollToFrame={handleRegisterScrollToFrame}
          onFrameChange={handleFrameChange}
        />

        {/* 2–10. Complete integrated portfolio sections outside the pinned stage */}
        <AboutSection />
        <EducationSection />
        <FeaturedProjectSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceSection />
        <EcommerceSection />
        <CareerDirectionSection />
        <ContactSection />
      </main>

      {/* 11. Minimal footer */}
      <Footer
        brandName={SEQUENCE_CONFIG.brandName}
        totalFrames={sequence.totalFrames}
        onBackToTop={handleNavigateTop}
      />
    </>
  )
}
