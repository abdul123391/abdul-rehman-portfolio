import { useMemo } from 'react'
import type { ResolvedSequenceInfo } from '../types/sequence'
import { formatBytes, formatFrameNumber } from '../utils/frameSorting'
import './FrameStudySection.css'

interface FrameStudySectionProps {
  sequence: ResolvedSequenceInfo
  activeFrame: number
  onSelectFrame: (frameIndex: number) => void
}

function getAspectLabel(width: number, height: number): string {
  if (!width || !height) return '—'
  const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
  const divisor = gcd(width, height)
  return `${width / divisor} : ${height / divisor}`
}

export function FrameStudySection({
  sequence,
  activeFrame,
  onSelectFrame,
}: FrameStudySectionProps) {
  const sampleIndices = useMemo(() => {
    const count = sequence.totalFrames
    if (count <= 6) {
      return Array.from({ length: count }, (_, i) => i)
    }
    return Array.from({ length: 6 }, (_, step) =>
      Math.round((step / 5) * (count - 1)),
    )
  }, [sequence.totalFrames])

  const aspectRatio = getAspectLabel(sequence.width, sequence.height)

  return (
    <section id="study" className="study-section" aria-labelledby="study-heading">
      <div className="container">
        <div className="study-header">
          <div>
            <p className="mono-label">Frame Study</p>
            <h2 id="study-heading" className="study-title">
              Precision playback, driven purely by <span className="serif-italic">scroll.</span>
            </h2>
          </div>
          <p className="study-intro">
            Every photograph from your sequence is preserved at its original resolution and
            aspect ratio. Rather than compressing frames into a video stream, each scroll tick
            addresses the exact decoded canvas frame in forward or reverse.
          </p>
        </div>

        <div className="study-specs" role="list" aria-label="Detected sequence specifications">
          <div className="study-spec" role="listitem">
            <p className="mono-label">Detected Frames</p>
            <p className="study-spec-value">{sequence.totalFrames}</p>
            <p className="study-spec-note">
              {sequence.autoDetected ? 'Auto-sorted numerically' : 'Manual override'}
            </p>
          </div>

          <div className="study-spec" role="listitem">
            <p className="mono-label">Native Resolution</p>
            <p className="study-spec-value">
              {sequence.width} × {sequence.height}
            </p>
            <p className="study-spec-note">Exact {aspectRatio} aspect ratio</p>
          </div>

          <div className="study-spec" role="listitem">
            <p className="mono-label">Sequence Prefix</p>
            <p className="study-spec-value" style={{ fontSize: 'clamp(1rem, 1.55vw, 1.25rem)' }}>
              {sequence.prefix || '—'}
            </p>
            <p className="study-spec-note">
              .{sequence.extension} · {sequence.padding}-digit padding
            </p>
          </div>

          <div className="study-spec" role="listitem">
            <p className="mono-label">Payload Weight</p>
            <p className="study-spec-value">{formatBytes(sequence.totalBytes)}</p>
            <p className="study-spec-note">Pre-decoded in memory</p>
          </div>
        </div>

        <div className="contact-sheet-header">
          <p className="mono-label">Contact Sheet — Key Frames</p>
          <p className="contact-sheet-hint">Select any frame to return to that exact scroll point.</p>
        </div>

        <div className="contact-sheet-grid">
          {sampleIndices.map((frameIdx) => {
            const url = sequence.urls[frameIdx]
            const pct =
              sequence.totalFrames > 1
                ? Math.round((frameIdx / (sequence.totalFrames - 1)) * 100)
                : 0
            const isActive = Math.abs(activeFrame - frameIdx) <= 2

            return (
              <button
                key={frameIdx}
                id={`contact-frame-${frameIdx + 1}`}
                type="button"
                className={`contact-frame${isActive ? ' is-active' : ''}`}
                onClick={() => onSelectFrame(frameIdx)}
                aria-label={`Jump to frame ${frameIdx + 1} (${pct}% scroll progress)`}
              >
                <div className="contact-frame-media">
                  <img
                    src={url}
                    alt={`Uploaded sequence frame ${formatFrameNumber(frameIdx + 1, sequence.totalFrames)}`}
                    className="contact-frame-img"
                    loading="lazy"
                  />
                </div>
                <div className="contact-frame-meta">
                  <span>F{formatFrameNumber(frameIdx + 1, sequence.totalFrames)}</span>
                  <span>{String(pct).padStart(3, '0')}%</span>
                </div>
              </button>
            )
          })}
        </div>

        <div className="study-notes">
          <article>
            <p className="study-note-index">01</p>
            <h3 className="study-note-title">Direct ScrollTrigger Pinning</h3>
            <p className="study-note-body">
              The viewport remains anchored with GSAP ScrollTrigger while scroll progress maps
              linearly across all {sequence.totalFrames} frames. Stopping anywhere locks the exact
              image; reversing scroll rewinds identically.
            </p>
          </article>

          <article>
            <p className="study-note-index">02</p>
            <h3 className="study-note-title">DPR-Aware Canvas Engine</h3>
            <p className="study-note-body">
              HTML5 Canvas scales cleanly to high-DPI displays (capped at 2× pixel ratio for
              steady mobile performance) with seamless edge feathering matched dynamically to your
              sequence’s corner tone.
            </p>
          </article>

          <article>
            <p className="study-note-index">03</p>
            <h3 className="study-note-title">Zero-Flicker Preloading</h3>
            <p className="study-note-body">
              Anchor frames decode first, followed by evenly spaced keyframes and a concurrent
              worker pool. Nearest-loaded fallback ensures scrolling never flashes blank, even on
              throttled connections.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
