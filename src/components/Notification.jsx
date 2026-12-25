import { CheckCircle2, XCircle } from 'lucide-react'

function Notification({ message, type }) {
  const Icon = type === 'error' ? XCircle : CheckCircle2
  return (
    <div className={`toast toast-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      <Icon size={18} />
      <span>{message}</span>
    </div>
  )
}

export default Notification
