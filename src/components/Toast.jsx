import { CheckCircle2, XCircle } from 'lucide-react'

function Toast({ message, type }) {
  const Icon = type === 'error' ? XCircle : CheckCircle2
  return <div className={`toast toast-${type}`} role="status"><Icon size={18} /><span>{message}</span></div>
}

export default Toast
