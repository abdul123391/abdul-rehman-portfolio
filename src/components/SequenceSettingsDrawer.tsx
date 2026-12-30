import { RotateCcw, X } from 'lucide-react'
import type { ImageScalingMode } from '../types/sequence'
import { formatFrameNumber } from '../utils/frameSorting'
import './SequenceSettingsDrawer.css'

interface SequenceSettingsDrawerProps {
  open: boolean
  onClose: () => void
  scrollDistanceVh: number
  onScrollDistanceChange: (value: number) => void
  scalingMode: ImageScalingMode
  onScalingModeChange: (mode: ImageScalingMode) => void
  smoothness: number
  onSmoothnessChange: (value: number) => void
  blendAdjacentFrames: boolean
  onBlendChange: (enabled: boolean) => void
  activeFrame: number
  totalFrames: number
  onJumpToFrame: (frameIndex: number) => void
  onReset: () => void
}

const SCALING_OPTIONS: { value: ImageScalingMode; label: string }[] = [
  { value: 'contain', label: 'Contain' },
  { value: 'smart', label: 'Smart' },
  { value: 'cover', label: 'Cover' },
]

export function SequenceSettingsDrawer({
  open,
  onClose,
  scrollDistanceVh,
  onScrollDistanceChange,
  scalingMode,
  onScalingModeChange,
  smoothness,
  onSmoothnessChange,
  blendAdjacentFrames,
  onBlendChange,
  activeFrame,
  totalFrames,
  onJumpToFrame,
  onReset,
}: SequenceSettingsDrawerProps) {
  return (
    <aside
      id="sequence-settings-drawer"
      className={`settings-drawer${open ? ' is-open' : ''}`}
      aria-label="Sequence playback controls"
      aria-hidden={!open}
    >
      <div className="settings-header">
        <span className="settings-title">Sequence Controls</span>
        <button
          id="settings-close-btn"
          type="button"
          className="settings-close"
          onClick={onClose}
          aria-label="Close controls"
        >
          <X size={14} strokeWidth={1.6} />
        </button>
      </div>

      <div className="settings-group">
        <div className="settings-label-row">
          <label htmlFor="setting-frame-jump" className="settings-label">
            Scrub to frame
          </label>
          <span className="settings-value">
            {formatFrameNumber(activeFrame + 1, totalFrames)} / {formatFrameNumber(totalFrames, totalFrames)}
          </span>
        </div>
        <input
          id="setting-frame-jump"
          className="settings-range"
          type="range"
          min={0}
          max={Math.max(0, totalFrames - 1)}
          step={1}
          value={Math.min(activeFrame, Math.max(0, totalFrames - 1))}
          onChange={(e) => onJumpToFrame(Number(e.target.value))}
        />
      </div>

      <div className="settings-group">
        <span className="settings-label">Image scaling</span>
        <div className="settings-segmented" role="group" aria-label="Image scaling mode">
          {SCALING_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              id={`setting-scale-${opt.value}`}
              type="button"
              className={`settings-seg-btn${scalingMode === opt.value ? ' is-active' : ''}`}
              aria-pressed={scalingMode === opt.value}
              onClick={() => onScalingModeChange(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="settings-group">
        <div className="settings-label-row">
          <label htmlFor="setting-scroll-distance" className="settings-label">
            Scroll distance
          </label>
          <span className="settings-value">{scrollDistanceVh}vh</span>
        </div>
        <input
          id="setting-scroll-distance"
          className="settings-range"
          type="range"
          min={180}
          max={600}
          step={20}
          value={scrollDistanceVh}
          onChange={(e) => onScrollDistanceChange(Number(e.target.value))}
        />
      </div>

      <div className="settings-group">
        <div className="settings-label-row">
          <label htmlFor="setting-smoothness" className="settings-label">
            Smoothness damping
          </label>
          <span className="settings-value">{smoothness.toFixed(2)}</span>
        </div>
        <input
          id="setting-smoothness"
          className="settings-range"
          type="range"
          min={0.04}
          max={1}
          step={0.02}
          value={smoothness}
          onChange={(e) => onSmoothnessChange(Number(e.target.value))}
        />
      </div>

      <div className="settings-group">
        <div className="settings-toggle-row">
          <span className="settings-label">Frame cross-blend</span>
          <button
            id="setting-blend-toggle"
            type="button"
            className={`settings-switch${blendAdjacentFrames ? ' is-on' : ''}`}
            role="switch"
            aria-checked={blendAdjacentFrames}
            aria-label="Toggle adjacent frame cross-blending"
            onClick={() => onBlendChange(!blendAdjacentFrames)}
          >
            <span className="settings-switch-thumb" />
          </button>
        </div>
      </div>

      <div className="settings-footer">
        <span>Live · No reload</span>
        <button
          id="setting-reset-btn"
          type="button"
          className="settings-reset"
          onClick={onReset}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
        >
          <RotateCcw size={11} strokeWidth={1.6} />
          Reset
        </button>
      </div>
    </aside>
  )
}
