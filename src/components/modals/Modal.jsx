import { useEffect } from 'react'
import Icon from '../../lib/Icon.jsx'

/** Shared modal shell: backdrop click, Escape and the close button all dismiss. */
export default function Modal({ label, onClose, children }) {
  useEffect(() => {
    const esc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', esc)
    return () => document.removeEventListener('keydown', esc)
  }, [onClose])

  return (
    <div
      className="modal-backdrop"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal" role="dialog" aria-modal="true" aria-label={label}>
        <button type="button" className="modal-close" aria-label="Close" onClick={onClose}>
          <Icon name="x" size={21} />
        </button>
        {children}
      </div>
    </div>
  )
}
