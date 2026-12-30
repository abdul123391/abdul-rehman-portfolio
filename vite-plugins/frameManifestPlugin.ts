import fs from 'node:fs'
import path from 'node:path'
import type { Plugin } from 'vite'

const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif'])
const VIRTUAL_MODULE_ID = 'virtual:frame-manifest'
const RESOLVED_VIRTUAL_MODULE_ID = '\0' + VIRTUAL_MODULE_ID

export interface FrameManifest {
  directory: string
  files: string[]
  count: number
  prefix: string
  extension: string
  padding: number
  startIndex: number
  width: number | null
  height: number | null
  totalBytes: number
  generatedAt: string
}

function naturalNumericSort(a: string, b: string): number {
  const re = /(\d+|\D+)/g
  const aParts = a.match(re) ?? [a]
  const bParts = b.match(re) ?? [b]
  const len = Math.min(aParts.length, bParts.length)

  for (let i = 0; i < len; i++) {
    const ap = aParts[i]
    const bp = bParts[i]
    if (ap === bp) continue

    const aIsNum = /^\d+$/.test(ap)
    const bIsNum = /^\d+$/.test(bp)
    if (aIsNum && bIsNum) {
      const diff = Number(ap) - Number(bp)
      if (diff !== 0) return diff
      return ap.length - bp.length
    }
    return ap.localeCompare(bp)
  }

  return aParts.length - bParts.length
}

function detectImageDimensions(filePath: string): { width: number | null; height: number | null } {
  try {
    const buffer = fs.readFileSync(filePath)
    const ext = path.extname(filePath).toLowerCase()

    // PNG header: IHDR at byte 16
    if (ext === '.png' && buffer.length >= 24) {
      return {
        width: buffer.readUInt32BE(16),
        height: buffer.readUInt32BE(20),
      }
    }

    // JPEG SOF0 / SOF1 / SOF2 marker
    if ((ext === '.jpg' || ext === '.jpeg') && buffer.length > 4 && buffer[0] === 0xff && buffer[1] === 0xd8) {
      let offset = 2
      while (offset < buffer.length - 9) {
        if (buffer[offset] !== 0xff) {
          offset++
          continue
        }
        while (offset < buffer.length && buffer[offset] === 0xff) offset++
        const marker = buffer[offset++]
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          const height = buffer.readUInt16BE(offset + 3)
          const width = buffer.readUInt16BE(offset + 5)
          return { width, height }
        }
        if (offset + 2 > buffer.length) break
        const segmentLength = buffer.readUInt16BE(offset)
        if (segmentLength < 2) break
        offset += segmentLength
      }
    }

    // WebP VP8 / VP8L / VP8X
    if (ext === '.webp' && buffer.length >= 30 && buffer.toString('ascii', 0, 4) === 'RIFF') {
      const chunk = buffer.toString('ascii', 12, 16)
      if (chunk === 'VP8X') {
        const width = 1 + buffer.readUIntLE(24, 3)
        const height = 1 + buffer.readUIntLE(27, 3)
        return { width, height }
      }
      if (chunk === 'VP8L') {
        const bits = buffer.readUInt32LE(21)
        const width = (bits & 0x3fff) + 1
        const height = ((bits >> 14) & 0x3fff) + 1
        return { width, height }
      }
      if (chunk === 'VP8 ') {
        const width = buffer.readUInt16LE(26) & 0x3fff
        const height = buffer.readUInt16LE(28) & 0x3fff
        return { width, height }
      }
    }
  } catch {
    // Gracefully fall back if a header cannot be inspected
  }
  return { width: null, height: null }
}

function parseFrameMetadata(files: string[]) {
  if (files.length === 0) {
    return { prefix: 'ezgif-frame-', extension: 'jpg', padding: 3, startIndex: 1 }
  }
  const first = files[0]
  const match = first.match(/^(.*?)(\d+)\.([a-zA-Z0-9]+)$/)
  if (!match) {
    const ext = path.extname(first).replace(/^\./, '')
    return { prefix: '', extension: ext || 'jpg', padding: 0, startIndex: 1 }
  }
  return {
    prefix: match[1],
    padding: match[2].length,
    startIndex: Number(match[2]),
    extension: match[3].toLowerCase(),
  }
}

export function scanFramesDirectory(rootDir: string, framesRelDir = 'public/frames'): FrameManifest {
  const framesAbsDir = path.resolve(rootDir, framesRelDir)
  let files: string[] = []
  let totalBytes = 0

  if (fs.existsSync(framesAbsDir)) {
    const entries = fs.readdirSync(framesAbsDir, { withFileTypes: true })
    files = entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => SUPPORTED_EXTENSIONS.has(path.extname(name).toLowerCase()))
      .sort(naturalNumericSort)

    for (const name of files) {
      try {
        totalBytes += fs.statSync(path.join(framesAbsDir, name)).size
      } catch {
        // ignore unreadable files
      }
    }
  }

  const meta = parseFrameMetadata(files)
  const dimensions = files.length > 0
    ? detectImageDimensions(path.join(framesAbsDir, files[0]))
    : { width: null, height: null }

  return {
    directory: '/' + framesRelDir.replace(/^public\/?/, '').replace(/^\/+|\/+$/g, ''),
    files,
    count: files.length,
    prefix: meta.prefix,
    extension: meta.extension,
    padding: meta.padding,
    startIndex: meta.startIndex,
    width: dimensions.width,
    height: dimensions.height,
    totalBytes,
    generatedAt: new Date().toISOString(),
  }
}

export function frameManifestPlugin(framesRelDir = 'public/frames'): Plugin {
  let rootDir = process.cwd()

  const writeManifestFile = (manifest: FrameManifest) => {
    const framesAbsDir = path.resolve(rootDir, framesRelDir)
    if (!fs.existsSync(framesAbsDir)) return
    const target = path.join(framesAbsDir, 'manifest.json')
    try {
      fs.writeFileSync(target, JSON.stringify(manifest, null, 2) + '\n', 'utf-8')
    } catch {
      // ignore if read-only
    }
  }

  return {
    name: 'vite-plugin-frame-manifest',
    configResolved(config) {
      rootDir = config.root
    },
    buildStart() {
      const manifest = scanFramesDirectory(rootDir, framesRelDir)
      writeManifestFile(manifest)
    },
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID
      }
      return null
    },
    load(id) {
      if (id === RESOLVED_VIRTUAL_MODULE_ID) {
        const manifest = scanFramesDirectory(rootDir, framesRelDir)
        writeManifestFile(manifest)
        return `export const frameManifest = ${JSON.stringify(manifest)};\nexport default frameManifest;`
      }
      return null
    },
    configureServer(server) {
      const framesAbsDir = path.resolve(rootDir, framesRelDir)
      server.watcher.add(framesAbsDir)

      const refresh = (changedPath: string) => {
        if (!changedPath.startsWith(framesAbsDir)) return
        if (path.basename(changedPath) === 'manifest.json') return
        const ext = path.extname(changedPath).toLowerCase()
        if (!SUPPORTED_EXTENSIONS.has(ext)) return

        const manifest = scanFramesDirectory(rootDir, framesRelDir)
        writeManifestFile(manifest)
        const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID)
        if (mod) {
          server.moduleGraph.invalidateModule(mod)
        }
        server.ws.send({ type: 'full-reload' })
      }

      server.watcher.on('add', refresh)
      server.watcher.on('unlink', refresh)
    },
  }
}
