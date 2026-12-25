import { useState } from 'react'
import { loadStudents, saveStudents } from '../utils/storage.js'
import { isValidEmail, normalizeEmail } from '../utils/validation.js'

function createStudentId(students) {
  const year = new Date().getFullYear()
  const usedIds = new Set(students.map((student) => student.id))
  let sequence = 1
  let id = `SH-${year}-${String(sequence).padStart(4, '0')}`

  while (usedIds.has(id)) {
    sequence += 1
    id = `SH-${year}-${String(sequence).padStart(4, '0')}`
  }

  return id
}

function useStudents() {
  const [initialData] = useState(loadStudents)
  const [students, setStudents] = useState(initialData.students)
  const [storageError, setStorageError] = useState(initialData.error)
  const [storageBlocked, setStorageBlocked] = useState(Boolean(initialData.error))

  function commit(nextStudents) {
    if (storageBlocked) {
      throw new Error('Student changes were not saved because the existing saved data could not be loaded.')
    }

    try {
      saveStudents(nextStudents)
    } catch (error) {
      console.error('Unable to save student records.', error)
      setStorageError('Changes could not be saved to this browser. Check available storage and try again.')
      setStorageBlocked(true)
      throw new Error('Student changes could not be saved.', { cause: error })
    }

    setStudents(nextStudents)
    setStorageError('')
    setStorageBlocked(false)
  }

  function addStudent(values) {
    const email = normalizeEmail(values.email)
    if (!isValidEmail(email)) {
      throw new Error('Enter a valid email address.')
    }
    if (students.some((student) => normalizeEmail(student.email) === email)) {
      throw new Error('This email address is already registered.')
    }

    const now = new Date().toISOString()
    const student = {
      ...values,
      id: createStudentId(students),
      email,
      createdAt: now,
      updatedAt: now,
    }
    commit([student, ...students])
    return student
  }

  function updateStudent(id, values) {
    const email = normalizeEmail(values.email)
    if (!isValidEmail(email)) {
      throw new Error('Enter a valid email address.')
    }
    if (students.some((student) => normalizeEmail(student.email) === email && student.id !== id)) {
      throw new Error('This email address is already registered.')
    }

    const nextStudents = students.map((student) => (
      student.id === id
        ? { ...student, ...values, email, updatedAt: new Date().toISOString() }
        : student
    ))

    if (!students.some((student) => student.id === id)) {
      throw new Error('This student record no longer exists.')
    }

    commit(nextStudents)
  }

  function deleteStudent(id) {
    commit(students.filter((student) => student.id !== id))
  }

  return {
    students,
    storageError,
    nextStudentId: createStudentId(students),
    addStudent,
    updateStudent,
    deleteStudent,
  }
}

export default useStudents
