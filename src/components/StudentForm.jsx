import { useState } from 'react'
import { AlertCircle, X } from 'lucide-react'
import { DEPARTMENTS, STUDY_YEARS } from './studentOptions.js'
import { validateStudent } from '../utils/validation.js'

const EMPTY_FIELDS = {
  fullName: '',
  email: '',
  phone: '',
  gender: '',
  dateOfBirth: '',
  department: '',
  year: '',
  collegeName: '',
  address: '',
}

function StudentForm({ student, studentId, students, onSave, onClose }) {
  const [values, setValues] = useState(student ? { ...student } : EMPTY_FIELDS)
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '', form: '' }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const nextErrors = validateStudent(values, students, student?.id)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return
    const saveError = onSave({
      ...values,
      fullName: values.fullName.trim(),
      email: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      collegeName: values.collegeName.trim(),
      address: values.address.trim(),
    })
    if (saveError) setErrors({ form: saveError })
  }

  function fieldClass(name) {
    return `form-field${errors[name] ? ' form-field-error' : ''}`
  }

  function fieldError(name) {
    return errors[name] && <span className="field-error"><AlertCircle size={13} />{errors[name]}</span>
  }

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="modal form-modal" role="dialog" aria-modal="true" aria-labelledby="student-form-title">
        <div className="modal-header">
          <div>
            <p className="eyebrow">{student ? 'UPDATE STUDENT RECORD' : 'NEW STUDENT'}</p>
            <h2 id="student-form-title">{student ? 'Edit student details' : 'Register a student'}</h2>
            <p>{student ? 'Make changes to this student’s profile.' : 'Add a new student to your campus directory.'}</p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close form"><X size={19} /></button>
        </div>
        <form className="student-form" onSubmit={handleSubmit} noValidate>
          <div className="form-section-label">PERSONAL INFORMATION</div>
          <label className={fieldClass('fullName')}>
            <span>Full name <b>*</b></span>
            <input name="fullName" value={values.fullName} onChange={updateField} placeholder="e.g. Jordan Williams" autoFocus />
            {fieldError('fullName')}
          </label>
          <div className="form-two-col">
            <label className="form-field form-field-readonly">
              <span>Student ID</span>
              <input value={student?.id || studentId} readOnly aria-readonly="true" />
              <small>Automatically generated</small>
            </label>
            <label className={fieldClass('email')}>
              <span>Email address <b>*</b></span>
              <input name="email" type="email" value={values.email} onChange={updateField} placeholder="student@university.edu" autoComplete="email" />
              {fieldError('email')}
            </label>
          </div>
          <div className="form-two-col">
            <label className={fieldClass('phone')}>
              <span>Phone number <b>*</b></span>
              <input name="phone" type="tel" value={values.phone} onChange={updateField} placeholder="+1 (555) 000-0000" autoComplete="tel" />
              {fieldError('phone')}
            </label>
            <label className={fieldClass('gender')}>
              <span>Gender <b>*</b></span>
              <select name="gender" value={values.gender} onChange={updateField}>
                <option value="">Select gender</option>
                <option>Female</option><option>Male</option><option>Other</option><option>Prefer not to say</option>
              </select>
              {fieldError('gender')}
            </label>
          </div>
          <label className={fieldClass('dateOfBirth')}>
            <span>Date of birth <b>*</b></span>
            <input name="dateOfBirth" type="date" value={values.dateOfBirth} onChange={updateField} max={new Date().toISOString().slice(0, 10)} />
            {fieldError('dateOfBirth')}
          </label>

          <div className="form-section-label form-section-spaced">ACADEMIC INFORMATION</div>
          <div className="form-two-col">
            <label className={fieldClass('department')}>
              <span>Department <b>*</b></span>
              <select name="department" value={values.department} onChange={updateField}>
                <option value="">Select department</option>
                {DEPARTMENTS.map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
              {fieldError('department')}
            </label>
            <label className={fieldClass('year')}>
              <span>Year of study <b>*</b></span>
              <select name="year" value={values.year} onChange={updateField}>
                <option value="">Select year</option>
                {STUDY_YEARS.map((item) => <option value={item} key={item}>{item}</option>)}
              </select>
              {fieldError('year')}
            </label>
          </div>
          <label className={fieldClass('collegeName')}>
            <span>College name <b>*</b></span>
            <input name="collegeName" value={values.collegeName} onChange={updateField} placeholder="e.g. Northview Institute of Technology" />
            {fieldError('collegeName')}
          </label>
          <label className={fieldClass('address')}>
            <span>Address <b>*</b></span>
            <textarea name="address" value={values.address} onChange={updateField} placeholder="Street address, city, state" rows="2" />
            {fieldError('address')}
          </label>
          {errors.form && <div className="form-error-summary" role="alert">{errors.form}</div>}
          <div className="form-actions">
            <button type="button" className="button button-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="button button-primary">{student ? 'Save changes' : 'Register student'}</button>
          </div>
        </form>
      </section>
    </div>
  )
}

export default StudentForm
