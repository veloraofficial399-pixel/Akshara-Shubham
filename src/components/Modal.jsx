import { useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function Modal({ label, onClose, children }) {
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    document.documentElement.classList.add('modal-open')
    return () => {
      document.removeEventListener('keydown', key)
      document.documentElement.classList.remove('modal-open')
    }
  }, [onClose])
  return createPortal(
    <div className="modal" role="dialog" aria-modal="true" aria-label={label} onClick={onClose}>
      <div className="modal-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-x" onClick={onClose} aria-label="Close" autoFocus>
          ×
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
