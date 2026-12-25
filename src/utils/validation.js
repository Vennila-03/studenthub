const EMAIL_PATTERN = /^[A-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?\.)+[A-Z]{2,63}$/i

export function normalizeEmail(email) {
  return String(email || '').trim().toLowerCase()
}

export function isValidEmail(email) {
  const normalizedEmail = normalizeEmail(email)
  if (normalizedEmail.length > 254 || !EMAIL_PATTERN.test(normalizedEmail)) return false
  return normalizedEmail.slice(0, normalizedEmail.lastIndexOf('@')).length <= 64
}

export function validateStudent(values, students, editingStudentId) {
  const errors = {}
  const requiredFields = {
    fullName: 'Full name',
    email: 'Email address',
    phone: 'Phone number',
    gender: 'Gender',
    dateOfBirth: 'Date of birth',
    department: 'Department',
    year: 'Year of study',
    collegeName: 'College name',
    address: 'Address',
  }

  Object.entries(requiredFields).forEach(([field, label]) => {
    if (!String(values[field] || '').trim()) errors[field] = `${label} is required.`
  })

  const email = normalizeEmail(values.email)
  if (email && !isValidEmail(email)) {
    errors.email = 'Enter a valid email address.'
  } else if (email && students.some((student) => (
    normalizeEmail(student.email) === email && student.id !== editingStudentId
  ))) {
    errors.email = 'This email address is already registered.'
  }

  const phone = String(values.phone || '').trim()
  const phoneDigits = phone.replace(/\D/g, '')
  if (phone && (!/^\+?[\d\s().-]{7,20}$/.test(phone) || phoneDigits.length < 7)) {
    errors.phone = 'Enter a valid phone number with at least 7 digits.'
  }

  if (values.dateOfBirth && new Date(`${values.dateOfBirth}T00:00:00`) > new Date()) {
    errors.dateOfBirth = 'Date of birth cannot be in the future.'
  }

  return errors
}
