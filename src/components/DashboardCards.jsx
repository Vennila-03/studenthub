import { Building2, UserRound, Users } from 'lucide-react'

function DashboardCards({ metrics }) {
  const cards = [
    { label: 'Total students', value: metrics.total, hint: 'Registered student records', icon: Users, tone: 'plum', trend: 'All records' },
    { label: 'Male students', value: metrics.male, hint: 'Across all departments', icon: UserRound, tone: 'blue', trend: metrics.total ? `${Math.round((metrics.male / metrics.total) * 100)}% of students` : 'No records yet' },
    { label: 'Female students', value: metrics.female, hint: 'Across all departments', icon: UserRound, tone: 'rose', trend: metrics.total ? `${Math.round((metrics.female / metrics.total) * 100)}% of students` : 'No records yet' },
    { label: 'Departments', value: metrics.departments, hint: 'With registered students', icon: Building2, tone: 'green', trend: `${metrics.departments} active` },
  ]

  return (
    <section className="metrics-grid" aria-label="Student statistics">
      {cards.map(({ label, value, hint, icon: Icon, tone, trend }) => (
        <article className="metric-card" key={label}>
          <div className="metric-top">
            <span className="metric-label">{label}</span>
            <span className={`metric-icon metric-icon-${tone}`}><Icon size={18} strokeWidth={1.8} /></span>
          </div>
          <div className="metric-value">{value.toLocaleString()}</div>
          <div className="metric-foot">
            <span>{hint}</span>
            <span className={`metric-trend metric-trend-${tone}`}>{trend}</span>
          </div>
        </article>
      ))}
    </section>
  )
}

export default DashboardCards
