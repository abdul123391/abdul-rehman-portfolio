export interface FrameLoadCallbacks {
  onProgress: (loaded: number, total: number) => void
  onFirstFrame?: (image: HTMLImageElement) => void
  onComplete?: (images: (HTMLImageElement | null)[]) => void
  onError?: (message: string) => void
}

export interface FrameCache {
  images: (HTMLImageElement | null)[]
  getNearestLoaded: (index: number) => HTMLImageElement | null
  cancel: () => void
}

function loadSingleImage(url: string, signal: AbortSignal): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve(null)
      return
    }

    const img = new Image()
    img.decoding = 'async'

    const cleanup = () => {
      img.onload = null
      img.onerror = null
    }

    const onAbort = () => {
      cleanup()
      img.src = ''
      resolve(null)
    }

    signal.addEventListener('abort', onAbort, { once: true })

    img.onload = () => {
      cleanup()
      signal.removeEventListener('abort', onAbort)
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => resolve(img))
          .catch(() => resolve(img))
      } else {
        resolve(img)
      }
    }

    img.onerror = () => {
      cleanup()
      signal.removeEventListener('abort', onAbort)
      resolve(null)
    }

    img.src = url
  })
}

/**
 * Generates an optimal loading order:
 *   1. First frame (index 0) immediately for instant initial paint.
 *   2. Evenly distributed keyframes so fast scrubbing always hits real images.
 *   3. Remaining intermediate frames in numerical order.
 */
function buildPriorityQueue(total: number): number[] {
  if (total <= 0) return []
  const queue: number[] = []
  const seen = new Set<number>()

  const push = (idx: number) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx)
      queue.push(idx)
    }
  }

  // Stage 1: anchor frames
  push(0)
  push(total - 1)

  // Stage 2: evenly spaced keyframes
  const stride = Math.max(2, Math.floor(total / 8))
  for (let i = stride; i < total; i += stride) {
    push(i)
  }

  // Stage 3: fill in remaining sequence
  for (let i = 0; i < total; i++) {
    push(i)
  }

  return queue
}

/**
 * Intelligently preloads the image sequence with bounded concurrency,
 * off-thread image decoding, and nearest-frame fallback to eliminate blank flashes.
 */
export function preloadFrameSequence(
  urls: string[],
  callbacks: FrameLoadCallbacks,
  concurrency = 6,
): FrameCache {
  const total = urls.length
  const images: (HTMLImageElement | null)[] = new Array(total).fill(null)
  const controller = new AbortController()
  let loadedCount = 0
  let failedCount = 0

  const getNearestLoaded = (targetIndex: number): HTMLImageElement | null => {
    const clamped = Math.max(0, Math.min(total - 1, Math.round(targetIndex)))
    if (images[clamped]) return images[clamped]

    // Spiral outward from targetIndex to find the closest decoded image
    for (let offset = 1; offset < total; offset++) {
      const prev = clamped - offset
      if (prev >= 0 && images[prev]) return images[prev]
      const next = clamped + offset
      if (next < total && images[next]) return images[next]
    }
    return null
  }

  const run = async () => {
    if (total === 0) {
      callbacks.onError?.('No image frames were found in /public/frames/.')
      return
    }

    const queue = buildPriorityQueue(total)

    // Load frame 0 first so the user sees the opening frame immediately
    const firstIndex = queue.shift()!
    const firstImg = await loadSingleImage(urls[firstIndex], controller.signal)
    if (controller.signal.aborted) return

    if (firstImg) {
      images[firstIndex] = firstImg
      loadedCount++
      callbacks.onFirstFrame?.(firstImg)
    } else {
      failedCount++
    }
    callbacks.onProgress(loadedCount + failedCount, total)

    // Load remaining frames via a small concurrent worker pool
    let cursor = 0
    const workerCount = Math.min(concurrency, queue.length)
    const workers = Array.from({ length: workerCount }, async () => {
      while (!controller.signal.aborted) {
        const currentPos = cursor++
        if (currentPos >= queue.length) break

        const frameIdx = queue[currentPos]
        const img = await loadSingleImage(urls[frameIdx], controller.signal)
        if (controller.signal.aborted) break

        if (img) {
          images[frameIdx] = img
          loadedCount++
        } else {
          failedCount++
        }
        callbacks.onProgress(loadedCount + failedCount, total)
      }
    })

    await Promise.all(workers)
    if (controller.signal.aborted) return

    if (loadedCount === 0) {
      callbacks.onError?.(
        'Could not load any frames from /public/frames/. Check file names and extensions.',
      )
      return
    }

    callbacks.onComplete?.(images)
  }

  void run()

  return {
    images,
    getNearestLoaded,
    cancel: () => controller.abort(),
  }
}

/**
 * Samples the 4 outer corners of a frame to compute a seamless darkroom
 * backdrop tone that hides any subtle letterbox transition on non-16:9 screens.
 */
export function sampleFrameEdgeColor(image: HTMLImageElement, fallback = '#070101'): string {
  try {
    const sampleSize = 16
    const offscreen = document.createElement('canvas')
    offscreen.width = sampleSize
    offscreen.height = sampleSize
    const ctx = offscreen.getContext('2d', { willReadFrequently: true })
    if (!ctx) return fallback

    ctx.drawImage(image, 0, 0, sampleSize, sampleSize)
    const coords: [number, number][] = [
      [0, 0],
      [sampleSize - 1, 0],
      [0, sampleSize - 1],
      [sampleSize - 1, sampleSize - 1],
    ]

    let r = 0
    let g = 0
    let b = 0
    for (const [x, y] of coords) {
      const pixel = ctx.getImageData(x, y, 1, 1).data
      r += pixel[0]
      g += pixel[1]
      b += pixel[2]
    }
    r = Math.round(r / coords.length)
    g = Math.round(g / coords.length)
    b = Math.round(b / coords.length)

    return `rgb(${r}, ${g}, ${b})`
  } catch {
    return fallback
  }
}
