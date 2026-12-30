import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { ImageScalingMode, ResolvedSequenceInfo, ScrollOverlayChapter } from '../types/sequence'
import { sampleFrameEdgeColor, type FrameCache } from '../utils/frameLoader'
import { formatFrameNumber } from '../utils/frameSorting'
import './ScrollSequenceCanvas.css'

gsap.registerPlugin(ScrollTrigger)

interface ScrollSequenceCanvasProps {
  sequence: ResolvedSequenceInfo
  frameCacheRef: React.MutableRefObject<FrameCache | null>
  overlays: ScrollOverlayChapter[]
  scrollDistanceVh: number
  scalingMode: ImageScalingMode
  smoothness: number
  blendAdjacentFrames: boolean
  backdropColor: string
  firstFrameReady: boolean
  onRegisterScrollToFrame?: (fn: (frameIndex: number) => void) => void
  onFrameChange?: (frameIndex: number, progress: number) => void
}

/**
 * Computes normalized 0..1 opacity for a chapter overlay based on scroll progress.
 */
function computeOverlayOpacity(progress: number, chapter: ScrollOverlayChapter): number {
  const { fadeInStart, fullStart, fullEnd, fadeOutEnd } = chapter.range
  if (progress < fadeInStart || progress > fadeOutEnd) return 0

  if (progress >= fullStart && progress <= fullEnd) return 1

  if (progress < fullStart) {
    const span = Math.max(0.0001, fullStart - fadeInStart)
    const t = (progress - fadeInStart) / span
    return t * t * (3 - 2 * t) // smoothstep
  }

  const span = Math.max(0.0001, fadeOutEnd - fullEnd)
  const t = 1 - (progress - fullEnd) / span
  return t * t * (3 - 2 * t)
}

/**
 * Resolves exact draw rectangle preserving original image aspect ratio.
 * Zero stretching ever occurs.
 */
function computeDrawRect(
  imgWidth: number,
  imgHeight: number,
  viewWidth: number,
  viewHeight: number,
  mode: ImageScalingMode,
) {
  const imgRatio = imgWidth / imgHeight
  const viewRatio = viewWidth / viewHeight

  let effectiveMode: 'contain' | 'cover' = mode === 'cover' ? 'cover' : 'contain'

  if (mode === 'smart') {
    // Allow subtle full-bleed cover only when aspect ratio mismatch stays gentle
    const ratioDelta = Math.max(imgRatio / viewRatio, viewRatio / imgRatio)
    effectiveMode = ratioDelta <= 1.38 ? 'cover' : 'contain'
  }

  let drawWidth = viewWidth
  let drawHeight = viewHeight

  if (effectiveMode === 'cover') {
    if (viewRatio > imgRatio) {
      drawWidth = viewWidth
      drawHeight = viewWidth / imgRatio
    } else {
      drawHeight = viewHeight
      drawWidth = viewHeight * imgRatio
    }
  } else {
    if (viewRatio > imgRatio) {
      drawHeight = viewHeight
      drawWidth = viewHeight * imgRatio
    } else {
      drawWidth = viewWidth
      drawHeight = viewWidth / imgRatio
    }
  }

  const offsetX = (viewWidth - drawWidth) / 2
  const offsetY = (viewHeight - drawHeight) / 2

  return { offsetX, offsetY, drawWidth, drawHeight, effectiveMode }
}

/**
 * Paints delicate edge feathering only where letterbox margins exist, so the
 * frame dissolves seamlessly into the darkroom canvas with no hard box edge.
 */
function drawSeamlessEdgeFeathers(
  ctx: CanvasRenderingContext2D,
  rect: { offsetX: number; offsetY: number; drawWidth: number; drawHeight: number },
  viewWidth: number,
  viewHeight: number,
  fillColor: string,
) {
  const { offsetX, offsetY, drawWidth, drawHeight } = rect
  const hasHorizontalBars = offsetX > 1
  const hasVerticalBars = offsetY > 1

  if (hasHorizontalBars) {
    const feather = Math.min(72, drawWidth * 0.085)

    const leftGrad = ctx.createLinearGradient(offsetX, 0, offsetX + feather, 0)
    leftGrad.addColorStop(0, fillColor)
    leftGrad.addColorStop(1, 'rgba(7, 1, 1, 0)')
    ctx.fillStyle = leftGrad
    ctx.fillRect(offsetX, offsetY, feather, drawHeight)

    const rightEdge = offsetX + drawWidth
    const rightGrad = ctx.createLinearGradient(rightEdge, 0, rightEdge - feather, 0)
    rightGrad.addColorStop(0, fillColor)
    rightGrad.addColorStop(1, 'rgba(7, 1, 1, 0)')
    ctx.fillStyle = rightGrad
    ctx.fillRect(rightEdge - feather, offsetY, feather, drawHeight)
  }

  if (hasVerticalBars) {
    const feather = Math.min(64, drawHeight * 0.1)

    const topGrad = ctx.createLinearGradient(0, offsetY, 0, offsetY + feather)
    topGrad.addColorStop(0, fillColor)
    topGrad.addColorStop(1, 'rgba(7, 1, 1, 0)')
    ctx.fillStyle = topGrad
    ctx.fillRect(0, offsetY, viewWidth, feather)

    const bottomEdge = offsetY + drawHeight
    const bottomGrad = ctx.createLinearGradient(0, bottomEdge, 0, bottomEdge - feather)
    bottomGrad.addColorStop(0, fillColor)
    bottomGrad.addColorStop(1, 'rgba(7, 1, 1, 0)')
    ctx.fillStyle = bottomGrad
    ctx.fillRect(0, bottomEdge - feather, viewWidth, feather)
  }

  // Keep canvas bounds strictly tidy on sub-pixel edges
  void viewHeight
}

export function ScrollSequenceCanvas({
  sequence,
  frameCacheRef,
  overlays,
  scrollDistanceVh,
  scalingMode,
  smoothness,
  blendAdjacentFrames,
  backdropColor,
  firstFrameReady,
  onRegisterScrollToFrame,
  onFrameChange,
}: ScrollSequenceCanvasProps) {
  const stageRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const overlayRefs = useRef<(HTMLDivElement | null)[]>([])
  const scrollIndicatorRef = useRef<HTMLDivElement | null>(null)
  const frameNumberRef = useRef<HTMLSpanElement | null>(null)
  const barFillRef = useRef<HTMLSpanElement | null>(null)
  const railFillRef = useRef<HTMLDivElement | null>(null)
  const percentRef = useRef<HTMLSpanElement | null>(null)

  const targetProgressRef = useRef(0)
  const displayedProgressRef = useRef(0)
  const lastDrawnKeyRef = useRef<string>('')
  const sampledEdgeColorRef = useRef<string>(backdropColor)
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null)
  const lastReportedFrameRef = useRef<number>(-1)
  const reducedMotionRef = useRef(false)

  // Live setting refs so rAF loop never needs to tear down ScrollTrigger on slider changes
  const scalingModeRef = useRef(scalingMode)
  const smoothnessRef = useRef(smoothness)
  const blendRef = useRef(blendAdjacentFrames)
  const backdropRef = useRef(backdropColor)
  const onFrameChangeRef = useRef(onFrameChange)

  useEffect(() => {
    scalingModeRef.current = scalingMode
    lastDrawnKeyRef.current = ''
  }, [scalingMode])

  useEffect(() => {
    smoothnessRef.current = smoothness
  }, [smoothness])

  useEffect(() => {
    blendRef.current = blendAdjacentFrames
    lastDrawnKeyRef.current = ''
  }, [blendAdjacentFrames])

  useEffect(() => {
    backdropRef.current = backdropColor
    sampledEdgeColorRef.current = backdropColor
    lastDrawnKeyRef.current = ''
  }, [backdropColor])

  useEffect(() => {
    onFrameChangeRef.current = onFrameChange
  }, [onFrameChange])

  // Sample edge color once first frame finishes decoding so letterbox bars disappear
  useEffect(() => {
    if (!firstFrameReady) return
    const firstImg = frameCacheRef.current?.images[0]
    if (firstImg) {
      sampledEdgeColorRef.current = sampleFrameEdgeColor(firstImg, backdropRef.current)
      lastDrawnKeyRef.current = ''
    }
  }, [firstFrameReady, frameCacheRef])

  // Core ScrollTrigger + DPR Canvas + rAF interpolation engine
  useEffect(() => {
    const stage = stageRef.current
    const canvas = canvasRef.current
    if (!stage || !canvas) return

    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    reducedMotionRef.current = motionQuery.matches
    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches
    }
    motionQuery.addEventListener('change', handleMotionChange)

    const totalFrames = Math.max(1, sequence.totalFrames)
    const maxIndex = totalFrames - 1

    let viewWidth = window.innerWidth
    let viewHeight = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let disposed = false

    const syncCanvasSize = (force = false) => {
      const rect = canvas.getBoundingClientRect()
      const nextWidth = Math.max(1, Math.round(rect.width))
      const nextHeight = Math.max(1, Math.round(rect.height))
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
      const backingWidth = Math.round(nextWidth * nextDpr)
      const backingHeight = Math.round(nextHeight * nextDpr)

      if (
        force ||
        canvas.width !== backingWidth ||
        canvas.height !== backingHeight ||
        viewWidth !== nextWidth ||
        viewHeight !== nextHeight ||
        dpr !== nextDpr
      ) {
        viewWidth = nextWidth
        viewHeight = nextHeight
        dpr = nextDpr
        canvas.width = backingWidth
        canvas.height = backingHeight
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.imageSmoothingEnabled = true
        ctx.imageSmoothingQuality = 'high'
        lastDrawnKeyRef.current = ''
      }
    }

    const paintFrame = (progress: number, isSettled: boolean) => {
      const cache = frameCacheRef.current
      if (!cache) return

      // Ensure backing buffer always matches CSS box before computing aspect ratio
      syncCanvasSize(false)

      const clampedProgress = Math.max(0, Math.min(1, progress))
      const floatFrame = clampedProgress * maxIndex
      const activeFrame = Math.round(floatFrame)
      const lowerIdx = isSettled ? activeFrame : Math.floor(floatFrame)
      const upperIdx = isSettled ? activeFrame : Math.min(maxIndex, lowerIdx + 1)
      const fraction = isSettled ? 0 : floatFrame - lowerIdx

      const lowerImg = cache.getNearestLoaded(lowerIdx)
      if (!lowerImg) return

      const upperImg =
        !isSettled && blendRef.current && fraction > 0.02 && lowerIdx !== upperIdx
          ? cache.images[upperIdx]
          : null

      const drawKey = `${lowerIdx}:${upperIdx}:${Math.round(fraction * 100)}:${
        lowerImg.src
      }:${upperImg ? upperImg.src : ''}:${viewWidth}x${viewHeight}:${scalingModeRef.current}:${
        blendRef.current ? 1 : 0
      }:${isSettled ? 1 : 0}`

      if (drawKey !== lastDrawnKeyRef.current) {
        lastDrawnKeyRef.current = drawKey

        const bg = sampledEdgeColorRef.current || backdropRef.current
        ctx.globalAlpha = 1
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, viewWidth, viewHeight)

        const rect = computeDrawRect(
          lowerImg.naturalWidth || sequence.width,
          lowerImg.naturalHeight || sequence.height,
          viewWidth,
          viewHeight,
          scalingModeRef.current,
        )

        ctx.drawImage(lowerImg, rect.offsetX, rect.offsetY, rect.drawWidth, rect.drawHeight)

        if (upperImg && upperImg !== lowerImg) {
          ctx.globalAlpha = fraction
          ctx.drawImage(upperImg, rect.offsetX, rect.offsetY, rect.drawWidth, rect.drawHeight)
          ctx.globalAlpha = 1
        }

        if (rect.effectiveMode === 'contain') {
          drawSeamlessEdgeFeathers(ctx, rect, viewWidth, viewHeight, bg)
        }
      }

      // Direct DOM updates for silky 60fps HUD & overlays (zero React re-renders!)
      if (frameNumberRef.current) {
        frameNumberRef.current.textContent = formatFrameNumber(activeFrame + 1, totalFrames)
      }
      if (barFillRef.current) {
        barFillRef.current.style.transform = `scaleX(${clampedProgress})`
      }
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${clampedProgress})`
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${String(Math.round(clampedProgress * 100)).padStart(3, '0')}%`
      }

      if (scrollIndicatorRef.current) {
        const indicatorOpacity = Math.max(0, 1 - clampedProgress / 0.065)
        const indicatorShift = reducedMotionRef.current ? 0 : clampedProgress * 90
        scrollIndicatorRef.current.style.opacity = String(indicatorOpacity)
        scrollIndicatorRef.current.style.transform = `translate3d(-50%, ${indicatorShift}px, 0)`
      }

      const isMobile = viewWidth <= 767
      overlays.forEach((chapter, idx) => {
        const el = overlayRefs.current[idx]
        if (!el) return
        const opacity = computeOverlayOpacity(clampedProgress, chapter)
        el.style.opacity = opacity.toFixed(3)
        el.style.visibility = opacity > 0.005 ? 'visible' : 'hidden'
        if (chapter.ctas && chapter.ctas.length > 0) {
          el.style.pointerEvents = opacity > 0.18 ? 'auto' : 'none'
        }

        const driftY = reducedMotionRef.current ? 0 : (1 - opacity) * 18
        if (!isMobile && (chapter.placement === 'right-center' || chapter.placement === 'left-center')) {
          el.style.transform = `translate3d(0, calc(-50% + ${driftY.toFixed(1)}px), 0)`
        } else {
          el.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0)`
        }
      })

      if (activeFrame !== lastReportedFrameRef.current) {
        lastReportedFrameRef.current = activeFrame
        onFrameChangeRef.current?.(activeFrame, clampedProgress)
      }
    }

    const tick = () => {
      if (disposed) return

      const target = targetProgressRef.current
      const current = displayedProgressRef.current
      const delta = target - current

      const damping = reducedMotionRef.current
        ? 1
        : Math.max(0.03, Math.min(1, smoothnessRef.current))

      const isSettled = Math.abs(delta) < 0.0018 || damping >= 1
      if (isSettled) {
        displayedProgressRef.current = target
      } else {
        displayedProgressRef.current = current + delta * damping
      }

      paintFrame(displayedProgressRef.current, isSettled)
      rafId = window.requestAnimationFrame(tick)
    }

    syncCanvasSize(true)

    // GSAP ScrollTrigger binds the entire sequence directly to scroll progress
    const st = ScrollTrigger.create({
      id: 'frame-sequence-pin',
      trigger: stage,
      start: 'top top',
      end: () => `+=${Math.round(window.innerHeight * (scrollDistanceVh / 100))}`,
      pin: true,
      scrub: true,
      anticipatePin: 1,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        targetProgressRef.current = self.progress
      },
    })
    scrollTriggerRef.current = st

    // Expose programmatic jump-to-frame helper (moves real window scroll position!)
    onRegisterScrollToFrame?.((frameIndex: number) => {
      const clamped = Math.max(0, Math.min(maxIndex, frameIndex))
      const ratio = maxIndex > 0 ? clamped / maxIndex : 0
      const scrollY = st.start + (st.end - st.start) * ratio
      window.scrollTo({
        top: scrollY,
        behavior: reducedMotionRef.current ? 'auto' : 'smooth',
      })
    })

    // Sync immediately on mount so first frame displays on load
    targetProgressRef.current = st.progress
    displayedProgressRef.current = st.progress
    paintFrame(displayedProgressRef.current, true)

    const onResizeOrRefresh = () => {
      syncCanvasSize(false)
      paintFrame(displayedProgressRef.current, true)
    }

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(onResizeOrRefresh)
        : null
    resizeObserver?.observe(canvas)

    window.addEventListener('resize', onResizeOrRefresh)
    ScrollTrigger.addEventListener('refresh', onResizeOrRefresh)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      disposed = true
      window.cancelAnimationFrame(rafId)
      resizeObserver?.disconnect()
      window.removeEventListener('resize', onResizeOrRefresh)
      ScrollTrigger.removeEventListener('refresh', onResizeOrRefresh)
      motionQuery.removeEventListener('change', handleMotionChange)
      st.kill()
      scrollTriggerRef.current = null
    }
  }, [sequence, frameCacheRef, overlays, scrollDistanceVh, onRegisterScrollToFrame])

  return (
    <section
      id="sequence"
      className="sequence-section"
      aria-label="Interactive scroll-controlled image sequence"
    >
      <div ref={stageRef} className="sequence-stage">
        <canvas
          ref={canvasRef}
          className="sequence-canvas"
          role="img"
          aria-label="Portrait turning smoothly from side profile to front-facing gaze across 40 sequential frames as you scroll"
        />

        <div className="sequence-vignette" aria-hidden="true" />

        <div className="sequence-overlays">
          {overlays.map((chapter, idx) => {
            const HeadingTag = chapter.isHero ? 'h1' : 'h2'
            return (
              <div
                key={chapter.id}
                ref={(el) => {
                  overlayRefs.current[idx] = el
                }}
                className={`sequence-overlay sequence-overlay--${chapter.placement}`}
              >
                {chapter.placement === 'bottom-split' ? (
                  <>
                    <div className="overlay-split-left">
                      <div className="overlay-eyebrow">
                        <span className="overlay-eyebrow-index">{chapter.index}</span>
                        <span className="overlay-eyebrow-rule" aria-hidden="true" />
                        <span>{chapter.eyebrow}</span>
                      </div>
                      <HeadingTag className="overlay-title">
                        {chapter.headline}{' '}
                        {chapter.headlineAccent && (
                          <span className="serif-italic">{chapter.headlineAccent}</span>
                        )}
                      </HeadingTag>
                    </div>
                    <p className="overlay-description">{chapter.description}</p>
                  </>
                ) : (
                  <>
                    <div className="overlay-eyebrow">
                      <span className="overlay-eyebrow-index">{chapter.index}</span>
                      <span className="overlay-eyebrow-rule" aria-hidden="true" />
                      <span>{chapter.eyebrow}</span>
                    </div>
                    <HeadingTag className="overlay-title">
                      {chapter.headline}{' '}
                      {chapter.headlineAccent && (
                        <span className="serif-italic">{chapter.headlineAccent}</span>
                      )}
                    </HeadingTag>
                    {chapter.subtitle && (
                      <p className="overlay-subtitle">{chapter.subtitle}</p>
                    )}
                    <p className="overlay-description">{chapter.description}</p>
                    {chapter.ctas && chapter.ctas.length > 0 && (
                      <div className="overlay-ctas">
                        {chapter.ctas.map((cta) => (
                          <a
                            key={cta.href}
                            id={`hero-cta-${cta.href.replace('#', '')}`}
                            href={cta.href}
                            className={`overlay-cta overlay-cta--${cta.variant}`}
                            onClick={(e) => {
                              if (cta.href.startsWith('#')) {
                                e.preventDefault()
                                const target = document.querySelector(cta.href)
                                const prefersReduced = window.matchMedia(
                                  '(prefers-reduced-motion: reduce)',
                                ).matches
                                target?.scrollIntoView({
                                  behavior: prefersReduced ? 'auto' : 'smooth',
                                  block: 'start',
                                })
                              }
                            }}
                          >
                            {cta.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            )
          })}
        </div>

        {/* Right-edge hairline progress rail */}
        <div className="sequence-progress-rail" aria-hidden="true">
          <div ref={railFillRef} className="sequence-progress-rail-fill" />
        </div>

        {/* Animated "Scroll to explore" indicator (fades smoothly once scroll begins) */}
        <div ref={scrollIndicatorRef} className="scroll-indicator" aria-hidden="true">
          <span className="scroll-indicator-label">Scroll to explore</span>
          <span className="scroll-indicator-track">
            <span className="scroll-indicator-pulse" />
          </span>
        </div>

        {/* Whisper-quiet live frame counter */}
        <div className="sequence-hud-bottom" aria-hidden="true">
          <div className="frame-readout">
            <span ref={frameNumberRef} className="frame-readout-current">
              {formatFrameNumber(1, sequence.totalFrames)}
            </span>
            <span className="frame-readout-bar">
              <span ref={barFillRef} className="frame-readout-bar-fill" />
            </span>
            <span>{formatFrameNumber(sequence.totalFrames, sequence.totalFrames)}</span>
          </div>

          <span ref={percentRef} className="scroll-direction-badge">
            000%
          </span>
        </div>
      </div>

      <div className="sequence-exit-fade" aria-hidden="true" />
    </section>
  )
}
