import { AlertTriangle, X } from 'lucide-react'

function ConfirmDialog({ student, onCancel, onConfirm }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onCancel() }}>
      <section className="modal confirm-modal" role="alertdialog" aria-modal="true" aria-labelledby="delete-title" aria-describedby="delete-description">
        <button type="button" className="modal-close confirm-close" onClick={onCancel} aria-label="Close dialog"><X size={19} /></button>
        <span className="confirm-icon"><AlertTriangle size={22} /></span>
        <h2 id="delete-title">Delete student record?</h2>
        <p id="delete-description">You’re about to permanently delete <strong>{student.fullName}</strong> ({student.id}). This action cannot be undone.</p>
        <div className="confirm-actions">
          <button type="button" className="button button-secondary" onClick={onCancel}>Keep record</button>
          <button type="button" className="button button-danger" onClick={onConfirm}>Delete student</button>
        </div>
      </section>
    </div>
  )
}

export default ConfirmDialog
