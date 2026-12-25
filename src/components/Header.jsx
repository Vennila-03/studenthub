import { Menu, Search } from 'lucide-react'

function Header({ activePage, search, onSearchChange, onOpenMenu, onAddStudent }) {
  return (
    <header className="topbar">
      <button type="button" className="mobile-menu-button icon-button" onClick={onOpenMenu} aria-label="Toggle navigation">
        <Menu size={20} />
      </button>
      <div className="breadcrumb"><span>Workspace</span><span className="breadcrumb-slash">/</span><strong>{activePage === 'overview' ? 'Dashboard' : activePage === 'add' ? 'Add student' : 'Students'}</strong></div>
      <label className="global-search">
        <Search size={16} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search students..."
          aria-label="Search students by name, ID, or email"
        />
      </label>
      <div className="topbar-actions">
        <button type="button" className="header-add-button" onClick={onAddStudent}>Add student</button>
        <span className="header-account-label">Workspace admin</span>
        <span className="avatar header-avatar" aria-label="Alex Morgan">AM</span>
      </div>
    </header>
  )
}

export default Header
