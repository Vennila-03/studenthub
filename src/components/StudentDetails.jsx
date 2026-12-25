import { BookOpen, CalendarDays, GraduationCap, Mail, MapPin, Pencil, Phone, School, UserRound, X } from 'lucide-react'

function StudentDetails({ student, onClose, onEdit }) {
  const initials = student.fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
  const fields = [
    { label: 'Email address', value: student.email, icon: Mail },
    { label: 'Phone number', value: student.phone, icon: Phone },
    { label: 'Date of birth', value: new Date(`${student.dateOfBirth}T00:00:00`).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' }), icon: CalendarDays },
    { label: 'Gender', value: student.gender, icon: UserRound },
    { label: 'Department', value: student.department, icon: GraduationCap },
    { label: 'Year of study', value: student.year, icon: BookOpen },
    { label: 'College name', value: student.collegeName || 'Not provided', icon: School },
    { label: 'Address', value: student.address, icon: MapPin, full: true },
  ]

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="modal details-modal" role="dialog" aria-modal="true" aria-labelledby="student-details-title">
        <div className="modal-header details-header">
          <div>
            <p className="eyebrow">STUDENT PROFILE</p>
            <h2 id="student-details-title">Student details</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close profile"><X size={19} /></button>
        </div>
        <div className="profile-hero">
          <span className={`avatar profile-avatar avatar-${student.gender.toLowerCase().replaceAll(' ', '-')}`}>{initials}</span>
          <h3>{student.fullName}</h3>
          <span className="profile-student-id">{student.id}</span>
          {student.isDemo && <span className="demo-record-pill">Fictional demo record</span>}
          <span className="profile-department">{student.department}</span>
        </div>
        <div className="detail-grid">
          {fields.map(({ label, value, icon: Icon, full }) => (
            <div className={`detail-item${full ? ' detail-item-full' : ''}`} key={label}>
              <span className="detail-icon"><Icon size={16} /></span>
              <div><span className="detail-label">{label}</span><strong>{value}</strong></div>
            </div>
          ))}
        </div>
        <div className="profile-meta">Registered {new Date(student.createdAt).toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' })}</div>
        <div className="form-actions detail-actions">
          <button type="button" className="button button-secondary" onClick={onClose}>Back</button>
          <button type="button" className="button button-primary" onClick={() => onEdit(student)}><Pencil size={15} /> Edit profile</button>
        </div>
      </section>
    </div>
  )
}

export default StudentDetails
