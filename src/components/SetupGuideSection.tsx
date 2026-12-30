import { useState } from 'react'
import { Check, Copy } from 'lucide-react'
import type { ResolvedSequenceInfo } from '../types/sequence'
import './SetupGuideSection.css'

interface SetupGuideSectionProps {
  sequence: ResolvedSequenceInfo
  scrollDistanceVh: number
  scalingMode: string
  smoothness: number
  blendAdjacentFrames: boolean
}

export function SetupGuideSection({
  sequence,
  scrollDistanceVh,
  scalingMode,
  smoothness,
  blendAdjacentFrames,
}: SetupGuideSectionProps) {
  const [copied, setCopied] = useState(false)

  const snippet = `// src/config/sequence.config.ts
export const SEQUENCE_CONFIG = {
  autoDetectFrames: true,          // Scans /public/frames/ automatically
  frameDirectory: '${sequence.directory}',

  // Optional manual overrides (keep null to auto-detect)
  totalFrames: null,               // Current: ${sequence.totalFrames}
  filenamePrefix: null,            // Current: '${sequence.prefix}'
  extension: null,                 // Current: '${sequence.extension}'
  numberPadding: null,             // Current: ${sequence.padding}
  startIndex: null,                // Current: ${sequence.startIndex}

  // Playback & visual tuning
  scrollDistanceVh: ${scrollDistanceVh},
  scalingMode: '${scalingMode}',          // 'contain' | 'smart' | 'cover'
  smoothness: ${smoothness.toFixed(2)},
  blendAdjacentFrames: ${blendAdjacentFrames},
}`

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(snippet)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  }

  return (
    <section id="setup" className="setup-section" aria-labelledby="setup-heading">
      <div className="container">
        <div className="setup-grid">
          <div>
            <p className="mono-label">Configuration</p>
            <h2 id="setup-heading" className="setup-title">
              Swap the frames, keep the <span className="serif-italic">motion.</span>
            </h2>
            <p className="setup-copy">
              A built-in Vite plugin inspects <code>/public/frames/</code>, sorts every image
              numerically, reads its native resolution, and generates a manifest automatically.
            </p>

            <ol className="setup-steps">
              <li className="setup-step">
                <span className="setup-step-num">01</span>
                <span>
                  Drop sequential <code>.jpg</code>, <code>.png</code>, <code>.webp</code>, or{' '}
                  <code>.avif</code> images into <code>public/frames/</code>.
                </span>
              </li>
              <li className="setup-step">
                <span className="setup-step-num">02</span>
                <span>
                  Filenames like <code>{sequence.prefix}001.{sequence.extension}</code> through{' '}
                  <code>
                    {sequence.prefix}
                    {String(sequence.totalFrames).padStart(sequence.padding, '0')}.
                    {sequence.extension}
                  </code>{' '}
                  are detected and sorted numerically without renaming.
                </span>
              </li>
              <li className="setup-step">
                <span className="setup-step-num">03</span>
                <span>
                  Adjust scroll distance, scaling mode, smoothness, or manual overrides inside{' '}
                  <code>src/config/sequence.config.ts</code>.
                </span>
              </li>
            </ol>
          </div>

          <div className="code-panel">
            <div className="code-panel-bar">
              <span className="code-panel-path">src/config/sequence.config.ts</span>
              <button
                id="copy-config-btn"
                type="button"
                className="code-copy-btn"
                onClick={() => void handleCopy()}
              >
                {copied ? (
                  <>
                    <Check size={12} strokeWidth={1.8} />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} strokeWidth={1.6} />
                    Copy
                  </>
                )}
              </button>
            </div>
            <pre className="code-block">
              <code>{snippet}</code>
            </pre>
          </div>
        </div>
      </div>
    </section>
  )
}
