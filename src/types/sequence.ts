export type ImageScalingMode = 'contain' | 'cover' | 'smart'

export type OverlayPlacement =
  | 'right-center'
  | 'left-center'
  | 'bottom-left'
  | 'bottom-right'
  | 'bottom-split'
  | 'top-left'

export interface OverlayCta {
  label: string
  href: string
  variant: 'primary' | 'secondary'
}

export interface ScrollOverlayChapter {
  id: string
  /** Small uppercase index label above headline, e.g. "01" */
  index: string
  eyebrow: string
  headline: string
  /** Optional italic serif accent word/phrase rendered cleanly alongside the headline */
  headlineAccent?: string
  /** Optional subtitle line rendered beneath the main heading */
  subtitle?: string
  description: string
  /** Optional interactive CTA buttons (rendered inside the overlay with pointer-events enabled) */
  ctas?: OverlayCta[]
  /** Scroll progress range (0.0 to 1.0) where this overlay fades in, holds, and exits */
  range: {
    fadeInStart: number
    fullStart: number
    fullEnd: number
    fadeOutEnd: number
  }
  /** Positioned intentionally inside the negative space of the frames */
  placement: OverlayPlacement
  /** Optional semantic h1 flag (keep true on exactly one chapter) */
  isHero?: boolean
}

export interface SequenceConfig {
  /** Use auto-detected filenames from /public/frames/ via Vite plugin (recommended). */
  autoDetectFrames: boolean

  /** Folder URL path serving the frames (relative to public/). */
  frameDirectory: string

  /**
   * Manual override settings — used when `autoDetectFrames` is set to `false`
   * OR when explicit values are provided below instead of `null`.
   */
  totalFrames: number | null
  filenamePrefix: string | null
  extension: string | null
  /** Zero-padding width, e.g. 3 produces "001", "002", ... "040". */
  numberPadding: number | null
  /** First numeric frame index (usually 1 or 0). */
  startIndex: number | null

  /**
   * Scroll distance expressed as viewport height percentage.
   * Example: 360 means the pinned sequence spans 3.6 full screens of scrolling.
   */
  scrollDistanceVh: number

  /**
   * Scaling behavior inside the full-screen canvas:
   * - 'contain': preserves 100% of the image with zero cropping & zero distortion (default)
   * - 'cover':   fills the entire viewport edge-to-edge while preserving aspect ratio
   * - 'smart':   fills close-ratio desktop viewports cleanly, avoids heavy cropping on narrow screens
   */
  scalingMode: ImageScalingMode

  /**
   * Interpolation damping applied in the requestAnimationFrame loop (0.04 = ultra-lush,
   * 0.14 = crisp & cinema-tight, 1.0 = instant snap with zero lag).
   */
  smoothness: number

  /**
   * Soft optical cross-fade between adjacent frames for fractional scroll positions.
   * Makes 40-frame sequences look silky-fluid during slow deliberate scrolls.
   */
  blendAdjacentFrames: boolean

  /** Background fill color behind the canvas (automatically blended with sampled frame edge tone). */
  backdropColor: string

  /** Editorial wordmark and copy. */
  brandName: string
  studyTitle: string
  studySubtitle: string

  /** Optional subtle text overlays synced to scroll progress in frame negative space. */
  overlays: ScrollOverlayChapter[]
}

export interface ResolvedSequenceInfo {
  directory: string
  urls: string[]
  filenames: string[]
  totalFrames: number
  prefix: string
  extension: string
  padding: number
  startIndex: number
  width: number
  height: number
  totalBytes: number
  autoDetected: boolean
}

export interface LoaderState {
  status: 'loading' | 'ready' | 'error'
  progress: number
  loadedCount: number
  totalCount: number
  firstFrameReady: boolean
  errorMessage: string | null
}
