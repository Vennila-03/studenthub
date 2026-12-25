import { BadgeInfo } from 'lucide-react'

function DemoNotice() {
  return (
    <aside className="demo-notice" role="note">
      <BadgeInfo size={16} aria-hidden="true" />
      <span>These are fictional demo student records, provided for demonstration only.</span>
    </aside>
  )
}

export default DemoNotice
