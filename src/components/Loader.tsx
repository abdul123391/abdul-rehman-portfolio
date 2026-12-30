import type { LoaderState } from '../types/sequence'
import './Loader.css'

interface LoaderProps {
  brandName: string
  state: LoaderState
  visible: boolean
}

export function Loader({ brandName, state, visible }: LoaderProps) {
  const clampedPercent = Math.max(0, Math.min(100, Math.round(state.progress)))

  return (
    <div
      className={`loader-screen${visible ? '' : ' is-hidden'}`}
      role="status"
      aria-live="polite"
      aria-hidden={!visible}
    >
      <div className="loader-inner">
        <div className="loader-top">
          <span className="loader-brand">{brandName}</span>
          <div className="loader-percent" aria-label={`Loading ${clampedPercent} percent`}>
            {clampedPercent}
            <span>%</span>
          </div>
        </div>

        <div className="loader-track" aria-hidden="true">
          <div
            className="loader-fill"
            style={{ transform: `scaleX(${clampedPercent / 100})` }}
          />
        </div>

        <div className="loader-meta">
          <span>{state.status === 'error' ? 'Load error' : 'Preparing sequence'}</span>
          <span>
            {state.loadedCount} / {state.totalCount || '—'} frames
          </span>
        </div>

        {state.errorMessage && <p className="loader-error">{state.errorMessage}</p>}
      </div>
    </div>
  )
}
