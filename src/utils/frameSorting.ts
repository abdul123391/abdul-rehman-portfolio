import frameManifest from 'virtual:frame-manifest'
import type { ResolvedSequenceInfo, SequenceConfig } from '../types/sequence'

/**
 * Natural numeric comparator so `frame-2.jpg` sorts before `frame-10.jpg`.
 */
export function naturalNumericSort(a: string, b: string): number {
  const tokenRe = /(\d+|\D+)/g
  const aParts = a.match(tokenRe) ?? [a]
  const bParts = b.match(tokenRe) ?? [b]
  const limit = Math.min(aParts.length, bParts.length)

  for (let i = 0; i < limit; i++) {
    const ap = aParts[i]
    const bp = bParts[i]
    if (ap === bp) continue

    const aNum = /^\d+$/.test(ap)
    const bNum = /^\d+$/.test(bp)
    if (aNum && bNum) {
      const diff = Number(ap) - Number(bp)
      if (diff !== 0) return diff
      return ap.length - bp.length
    }
    return ap.localeCompare(bp)
  }

  return aParts.length - bParts.length
}

function buildUrl(dir: string, filename: string): string {
  const cleanDir = dir.replace(/\/+$/, '')
  return `${cleanDir}/${filename}`
}

function buildManualFilenames(
  prefix: string,
  extension: string,
  totalFrames: number,
  padding: number,
  startIndex: number,
): string[] {
  const ext = extension.replace(/^\./, '')
  const names: string[] = []
  for (let i = 0; i < totalFrames; i++) {
    const index = String(startIndex + i).padStart(padding, '0')
    names.push(`${prefix}${index}.${ext}`)
  }
  return names
}

/**
 * Resolves the active ordered frame list by combining the auto-detected
 * build-time manifest (`public/frames/`) with any manual overrides set in
 * `src/config/sequence.config.ts`.
 */
export function resolveSequenceInfo(config: SequenceConfig): ResolvedSequenceInfo {
  const hasManualPattern =
    config.totalFrames !== null ||
    config.filenamePrefix !== null ||
    config.extension !== null ||
    config.numberPadding !== null ||
    config.startIndex !== null

  const useAutoManifest =
    config.autoDetectFrames && !hasManualPattern && frameManifest.files.length > 0

  if (useAutoManifest) {
    const sorted = [...frameManifest.files].sort(naturalNumericSort)
    const directory = config.frameDirectory || frameManifest.directory
    return {
      directory,
      filenames: sorted,
      urls: sorted.map((name) => buildUrl(directory, name)),
      totalFrames: sorted.length,
      prefix: frameManifest.prefix,
      extension: frameManifest.extension,
      padding: frameManifest.padding,
      startIndex: frameManifest.startIndex,
      width: frameManifest.width ?? 1280,
      height: frameManifest.height ?? 720,
      totalBytes: frameManifest.totalBytes,
      autoDetected: true,
    }
  }

  // Fallback or explicit manual configuration
  const prefix = config.filenamePrefix ?? frameManifest.prefix ?? 'ezgif-frame-'
  const extension = (config.extension ?? frameManifest.extension ?? 'jpg').replace(/^\./, '')
  const padding = config.numberPadding ?? frameManifest.padding ?? 3
  const startIndex = config.startIndex ?? frameManifest.startIndex ?? 1
  const totalFrames = config.totalFrames ?? Math.max(frameManifest.count, 1)
  const directory = config.frameDirectory || frameManifest.directory || '/frames'

  const filenames = buildManualFilenames(prefix, extension, totalFrames, padding, startIndex)
  return {
    directory,
    filenames,
    urls: filenames.map((name) => buildUrl(directory, name)),
    totalFrames,
    prefix,
    extension,
    padding,
    startIndex,
    width: frameManifest.width ?? 1280,
    height: frameManifest.height ?? 720,
    totalBytes: frameManifest.totalBytes,
    autoDetected: false,
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '—'
  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(0)} KB`
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

export function formatFrameNumber(index: number, total: number): string {
  const digits = Math.max(2, String(total).length)
  return String(index).padStart(digits, '0')
}
