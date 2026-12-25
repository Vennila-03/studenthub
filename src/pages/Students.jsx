import SearchFilter from '../components/SearchFilter.jsx'
import DemoNotice from '../components/DemoNotice.jsx'
import StudentTable from '../components/StudentTable.jsx'

function Students({
  students,
  filteredStudents,
  search,
  department,
  year,
  gender,
  hasDemoStudents,
  onDepartmentChange,
  onYearChange,
  onGenderChange,
  onClearFilters,
  onView,
  onEdit,
  onDelete,
  onAddStudent,
}) {
  const hasFilters = Boolean(search || department || year || gender)

  return (
    <section className="panel directory-panel">
      {hasDemoStudents && <DemoNotice />}
      <SearchFilter
        search={search}
        hasSearch={Boolean(search)}
        department={department}
        year={year}
        gender={gender}
        onDepartmentChange={onDepartmentChange}
        onYearChange={onYearChange}
        onGenderChange={onGenderChange}
        onClear={onClearFilters}
        resultCount={filteredStudents.length}
        totalCount={students.length}
      />
      <StudentTable
        students={filteredStudents}
        hasFilters={hasFilters}
        onView={onView}
        onEdit={onEdit}
        onDelete={onDelete}
        onAddStudent={onAddStudent}
      />
    </section>
  )
}

export default Students
