import { BookOpen, GraduationCap, Plus, Users } from 'lucide-react'
import DashboardCards from '../components/DashboardCards.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import StudentTable from '../components/StudentTable.jsx'

function Dashboard({ metrics, recentStudents, hasDemoStudents, onAddStudent, onViewAll, onView, onEdit, onDelete }) {
  return (
    <>
      {hasDemoStudents && <DemoNotice />}
      <DashboardCards metrics={metrics} />
      <section className="dashboard-grid">
        <div className="panel recent-panel">
          <div className="panel-heading">
            <div>
              <h2>Recently registered</h2>
              <p>Latest additions to your student community</p>
            </div>
            <button type="button" className="text-button" onClick={onViewAll}>
              View all <span aria-hidden="true">→</span>
            </button>
          </div>
          {recentStudents.length ? (
            <div className="recent-list">
              {recentStudents.map((student) => (
                <button type="button" className="recent-row" key={student.id} onClick={() => onView(student)}>
                  <span className="avatar avatar-small">
                    {student.fullName.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
                  </span>
                  <span className="recent-info">
                    <strong>{student.fullName}</strong>
                    <span>{student.department}</span>
                  </span>
                  <span className="recent-date">
                    {new Date(student.createdAt).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="recent-empty">
              <span className="empty-icon"><GraduationCap size={22} /></span>
              <strong>Your student community starts here</strong>
              <span>Register your first student to see recent activity.</span>
              <button type="button" className="text-button" onClick={onAddStudent}>Register a student <span aria-hidden="true">→</span></button>
            </div>
          )}
        </div>
        <div className="panel welcome-panel">
          <div className="welcome-illustration" aria-hidden="true">
            <span className="illustration-orbit orbit-one" />
            <span className="illustration-orbit orbit-two" />
            <span className="illustration-cap"><GraduationCap size={38} strokeWidth={1.6} /></span>
            <span className="illustration-spark spark-one">✦</span>
            <span className="illustration-spark spark-two">✳</span>
          </div>
          <p className="eyebrow">STUDENTHUB WORKSPACE</p>
          <h2>Every student, one place.</h2>
          <p>Keep profiles organized, make updates with confidence, and build a clearer picture of your campus.</p>
          <div className="welcome-foot">
            <span><BookOpen size={15} /> Built for your campus</span>
            <span><Users size={15} /> {metrics.total} {metrics.total === 1 ? 'profile' : 'profiles'}</span>
          </div>
          <button type="button" className="button button-primary quick-add-button" onClick={onAddStudent}>
            <Plus size={15} /> Quick add student
          </button>
        </div>
      </section>
      <section className="panel table-panel">
        <div className="panel-heading table-panel-heading">
          <div>
            <h2>Student directory</h2>
            <p>A quick look at your registered students</p>
          </div>
          <button type="button" className="text-button" onClick={onViewAll}>
            Open directory <span aria-hidden="true">→</span>
          </button>
        </div>
        <StudentTable
          students={recentStudents.slice(0, 4)}
          hasFilters={false}
          onView={onView}
          onEdit={onEdit}
          onDelete={onDelete}
          onAddStudent={onAddStudent}
        />
      </section>
    </>
  )
}

export default Dashboard
