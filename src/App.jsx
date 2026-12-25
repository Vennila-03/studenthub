import { useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import AddStudent from './pages/AddStudent.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Students from './pages/Students.jsx'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import StudentDetails from './components/StudentDetails.jsx'
import ConfirmDialog from './components/ConfirmDialog.jsx'
import Notification from './components/Notification.jsx'
import useStudents from './hooks/useStudents.js'
import './App.css'

function App() {
  const { students, storageError, nextStudentId, addStudent, updateStudent, deleteStudent } = useStudents()
  const [activePage, setActivePage] = useState('overview')
  const [returnPage, setReturnPage] = useState('overview')
  const [search, setSearch] = useState('')
  const [department, setDepartment] = useState('')
  const [year, setYear] = useState('')
  const [gender, setGender] = useState('')
  const [modal, setModal] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (!toast) return undefined
    const timeout = window.setTimeout(() => setToast(null), 3600)
    return () => window.clearTimeout(timeout)
  }, [toast])

  const filteredStudents = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase()
    return students
      .filter((student) => {
        const matchesSearch = !normalizedSearch
          || [student.fullName, student.id, student.email].some((value) => value.toLowerCase().includes(normalizedSearch))
        return matchesSearch
          && (!department || student.department === department)
          && (!year || student.year === year)
          && (!gender || student.gender === gender)
      })
      .sort((first, second) => second.createdAt.localeCompare(first.createdAt))
  }, [students, search, department, year, gender])

  const metrics = useMemo(() => ({
    total: students.length,
    male: students.filter((student) => student.gender === 'Male').length,
    female: students.filter((student) => student.gender === 'Female').length,
    departments: new Set(students.map((student) => student.department).filter(Boolean)).size,
  }), [students])

  const recentStudents = useMemo(
    () => [...students].sort((first, second) => second.createdAt.localeCompare(first.createdAt)).slice(0, 5),
    [students],
  )

  function showToast(message, type = 'success') {
    setToast({ message, type, id: Date.now() })
  }

  function openCreateForm() {
    setReturnPage(activePage === 'add' ? returnPage : activePage)
    setModal({ type: 'form', student: null })
    setActivePage('add')
    setMobileMenuOpen(false)
  }

  function closeForm() {
    setModal(null)
    setActivePage(returnPage)
  }

  function openEditForm(student) {
    setReturnPage(activePage === 'add' ? returnPage : activePage)
    setModal({ type: 'form', student })
    setActivePage('add')
  }

  function saveStudent(values) {
    try {
      if (modal.student) {
        updateStudent(modal.student.id, values)
        showToast(`${values.fullName}’s details have been updated.`)
      } else {
        addStudent(values)
        showToast(`${values.fullName} has been registered successfully.`)
      }
      setModal(null)
      setActivePage(returnPage)
      return ''
    } catch (error) {
      showToast(error.message || 'The student record could not be saved.', 'error')
      return error.message || 'The student record could not be saved.'
    }
  }

  function removeStudent() {
    const student = modal.student
    try {
      deleteStudent(student.id)
      setModal(null)
      showToast(`${student.fullName}’s record has been deleted.`)
    } catch (error) {
      showToast(error.message || 'The student record could not be deleted.', 'error')
    }
  }

  function changePage(page) {
    if (page === 'add') {
      openCreateForm()
      return
    }
    setActivePage(page)
    setModal(null)
    setMobileMenuOpen(false)
  }

  function clearFilters() {
    setSearch('')
    setDepartment('')
    setYear('')
    setGender('')
  }

  const contentPage = activePage === 'add' ? returnPage : activePage

  return (
    <div className="app-shell">
      {mobileMenuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      <Sidebar
        activePage={activePage}
        onNavigate={changePage}
        mobileOpen={mobileMenuOpen}
        studentCount={students.length}
      />
      <main className="main-content">
        <Header
          activePage={activePage}
          search={search}
          onSearchChange={(value) => {
            setSearch(value)
            if (value.trim()) {
              setActivePage('students')
              setModal(null)
            }
          }}
          onOpenMenu={() => setMobileMenuOpen((open) => !open)}
          onAddStudent={openCreateForm}
        />
        <div className="page-content">
          <section className="page-heading">
            <div>
              <p className="eyebrow">{contentPage === 'overview' ? 'CAMPUS AT A GLANCE' : 'STUDENT DIRECTORY'}</p>
              <h1>{contentPage === 'overview' ? 'Welcome to StudentHub' : 'All students'}</h1>
              <p className="page-subtitle">
                {contentPage === 'overview'
                  ? 'Manage student records efficiently from one place.'
                  : 'Manage student records, keep details up to date, and find anyone in seconds.'}
              </p>
            </div>
            <button type="button" className="button button-primary heading-add" onClick={openCreateForm}>
              <Plus size={17} strokeWidth={2.2} />
              Add student
            </button>
          </section>

          {storageError && <div className="storage-warning" role="status">{storageError}</div>}

          {contentPage === 'overview' ? (
            <Dashboard
              metrics={metrics}
              recentStudents={recentStudents}
              hasDemoStudents={students.some((student) => student.isDemo)}
              onAddStudent={openCreateForm}
              onViewAll={() => changePage('students')}
              onView={(student) => setModal({ type: 'details', student })}
              onEdit={openEditForm}
              onDelete={(student) => setModal({ type: 'delete', student })}
            />
          ) : (
            <Students
              students={students}
              filteredStudents={filteredStudents}
              search={search}
              department={department}
              year={year}
              gender={gender}
              hasDemoStudents={students.some((student) => student.isDemo)}
              onDepartmentChange={setDepartment}
              onYearChange={setYear}
              onGenderChange={setGender}
              onClearFilters={clearFilters}
              onView={(student) => setModal({ type: 'details', student })}
              onEdit={openEditForm}
              onDelete={(student) => setModal({ type: 'delete', student })}
              onAddStudent={openCreateForm}
            />
          )}
        </div>
        <footer className="page-footer">
          <span><span className="footer-dot" /> Student records are saved in this browser</span>
          <span>StudentHub <span aria-hidden="true">·</span> 2026</span>
        </footer>
      </main>

      {modal?.type === 'form' && (
        <AddStudent
          student={modal.student}
          studentId={modal.student?.id || nextStudentId}
          students={students}
          onSave={saveStudent}
          onClose={closeForm}
        />
      )}
      {modal?.type === 'details' && (
        <StudentDetails
          student={modal.student}
          onClose={() => setModal(null)}
          onEdit={openEditForm}
        />
      )}
      {modal?.type === 'delete' && (
        <ConfirmDialog
          student={modal.student}
          onCancel={() => setModal(null)}
          onConfirm={removeStudent}
        />
      )}
      {toast && <Notification key={toast.id} message={toast.message} type={toast.type} />}
    </div>
  )
}

export default App
