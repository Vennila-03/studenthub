import StudentForm from '../components/StudentForm.jsx'

function AddStudent({ student, studentId, students, onSave, onClose }) {
  return (
    <StudentForm
      student={student}
      studentId={studentId}
      students={students}
      onSave={onSave}
      onClose={onClose}
    />
  )
}

export default AddStudent
