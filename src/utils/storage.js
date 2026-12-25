import { createDemoStudents } from './demoStudents.js'

export const STORAGE_KEY = 'studenthub_students'
const LEGACY_STORAGE_KEY = 'studenthub.students.v1'

function parseStudentRecords(serialized) {
  const records = JSON.parse(serialized)
  if (!Array.isArray(records)) throw new Error('Stored student data must be a list.')

  return records.map((student) => {
    if (
      !student
      || typeof student !== 'object'
      || typeof student.id !== 'string'
      || typeof student.fullName !== 'string'
      || typeof student.email !== 'string'
      || typeof student.createdAt !== 'string'
    ) {
      throw new Error('Stored student data contains an invalid record.')
    }

    return {
      ...student,
      collegeName: typeof student.collegeName === 'string' ? student.collegeName : '',
    }
  })
}

export function loadStudents() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored !== null) {
      return { students: parseStudentRecords(stored), error: '' }
    }

    const legacyStored = window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (legacyStored !== null) {
      const students = parseStudentRecords(legacyStored)
      saveStudents(students)
      return { students, error: '' }
    }

    const demoStudents = createDemoStudents()
    saveStudents(demoStudents)
    return { students: demoStudents, error: '' }
  } catch (error) {
    console.error('Unable to load saved student records.', error)
    return {
      students: [],
      error: 'Saved student data could not be read. The stored value was left unchanged.',
    }
  }
}

export function saveStudents(students) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(students))
}
