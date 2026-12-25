import { GraduationCap, LayoutDashboard, Plus, Users } from 'lucide-react'

function Sidebar({ activePage, onNavigate, mobileOpen, studentCount }) {
  const links = [
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'All Students', icon: Users, count: studentCount },
    { id: 'add', label: 'Add Student', icon: Plus },
  ]

  return (
    <aside className={`sidebar${mobileOpen ? ' sidebar-open' : ''}`}>
      <a className="brand" href="#" onClick={(event) => { event.preventDefault(); onNavigate('overview') }}>
        <span className="brand-mark"><GraduationCap size={21} strokeWidth={2} /></span>
        <span className="brand-name">student<span>hub</span></span>
      </a>
      <div className="workspace-label">WORKSPACE</div>
      <nav className="sidebar-nav" aria-label="Main navigation">
        {links.map(({ id, label, icon: Icon, count }) => (
          <button
            type="button"
            className={`nav-link${activePage === id ? ' nav-link-active' : ''}`}
            key={id}
            onClick={() => onNavigate(id)}
            aria-current={activePage === id || (id === 'add' && activePage === 'add') ? 'page' : undefined}
          >
            <Icon size={18} strokeWidth={1.9} />
            <span>{label}</span>
            {count !== undefined && <span className="nav-count">{count}</span>}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="campus-card">
          <span className="campus-card-icon"><GraduationCap size={18} /></span>
          <div><strong>Campus overview</strong><span>Your records, at a glance</span></div>
          <span className="campus-status" aria-label="Workspace active" />
        </div>
        <div className="profile-menu">
          <span className="avatar admin-avatar">AM</span>
          <span className="profile-info"><strong>Alex Morgan</strong><span>Administrator</span></span>
          <span className="profile-dots" aria-hidden="true">•••</span>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
