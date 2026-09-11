import { useEffect } from 'react'
import { createPortal } from 'react-dom'

// Generic centered popup shell: dim backdrop, click-outside or Escape to
// close, a close (x) button in the corner. Rendered via a portal straight
// into <body> — the nav bar uses backdrop-filter, which (like a transform)
// creates a new containing block for position:fixed descendants, so mounting
// inside it would pin `inset: 0` to the nav bar instead of the viewport.
function CenteredModal({ onClose, children }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onClose])

  return createPortal(
    <div className="centered-modal-overlay" onClick={onClose}>
      <div className="centered-modal-content" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="centered-modal-close" aria-label="Close" onClick={onClose}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}

export default CenteredModal
