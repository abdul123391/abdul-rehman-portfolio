/// <reference types="vite/client" />

declare module 'virtual:frame-manifest' {
  export interface FrameManifestData {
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

  export const frameManifest: FrameManifestData
  export default frameManifest
}
