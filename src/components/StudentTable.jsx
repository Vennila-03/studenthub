import { Eye, MoreHorizontal, Pencil, Plus, Trash2, Users } from 'lucide-react'
import { useState } from 'react'

function initials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function StudentTable({ students, hasFilters, onView, onEdit, onDelete, onAddStudent }) {
  const [openMenuId, setOpenMenuId] = useState(null)

  if (!students.length) {
    return (
      <div className="empty-state">
        <span className="empty-state-icon"><Users size={23} strokeWidth={1.7} /></span>
        <h3>{hasFilters ? 'No matching students' : 'No students registered yet'}</h3>
        <p>{hasFilters ? 'Try adjusting your search or clearing the filters.' : 'Your directory is ready. Add a student to get started.'}</p>
        {hasFilters ? (
          <span className="empty-hint">Update the search above or choose a different filter.</span>
        ) : (
          <button type="button" className="button button-primary" onClick={onAddStudent}><Plus size={16} /> Add your first student</button>
        )}
      </div>
    )
  }

  return (
    <div className="table-scroll">
      <table className="student-table">
        <thead>
          <tr>
            <th>Student name</th>
            <th>Student ID</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Department</th>
            <th>Year</th>
            <th>Gender</th>
            <th className="table-actions-heading"><span className="sr-only">Actions</span></th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>
                <button type="button" className="student-name-cell" onClick={() => onView(student)}>
                  <span className={`avatar student-avatar avatar-${student.gender.toLowerCase().replaceAll(' ', '-')}`}>{initials(student.fullName)}</span>
                  <span className="student-cell-info">
                    <strong>{student.fullName}</strong>
                    {student.isDemo && <span className="demo-record-label">Fictional demo</span>}
                  </span>
                </button>
              </td>
              <td><span className="student-id">{student.id}</span></td>
              <td><span className="student-id">{student.email}</span></td>
              <td><span className="student-id">{student.phone}</span></td>
              <td><span className="department-cell">{student.department}</span></td>
              <td><span className="year-pill">{student.year}</span></td>
              <td><span className={`gender-pill gender-${student.gender.toLowerCase()}`}><span />{student.gender}</span></td>
              <td className="row-action-cell">
                <div className="row-actions">
                  <button type="button" className="row-icon-button" aria-label={`View ${student.fullName}`} title="View profile" onClick={() => onView(student)}><Eye size={16} /></button>
                  <button type="button" className="row-icon-button" aria-label={`Edit ${student.fullName}`} title="Edit student" onClick={() => onEdit(student)}><Pencil size={15} /></button>
                  <div className="more-wrap">
                    <button type="button" className="row-icon-button more-button" aria-label={`More actions for ${student.fullName}`} aria-expanded={openMenuId === student.id} onClick={() => setOpenMenuId((openId) => openId === student.id ? null : student.id)}><MoreHorizontal size={17} /></button>
                    {openMenuId === student.id && (
                      <div className="row-menu">
                        <button type="button" onClick={() => { setOpenMenuId(null); onDelete(student) }}><Trash2 size={14} /> Delete record</button>
                      </div>
                    )}
                  </div>
                </div>
                <div className="mobile-actions-wrap">
                  <button
                    type="button"
                    className="mobile-row-menu"
                    aria-label={`More actions for ${student.fullName}`}
                    aria-expanded={openMenuId === `mobile-${student.id}`}
                    onClick={() => setOpenMenuId((openId) => openId === `mobile-${student.id}` ? null : `mobile-${student.id}`)}
                  ><MoreHorizontal size={17} /></button>
                  {openMenuId === `mobile-${student.id}` && (
                    <div className="row-menu mobile-actions-menu">
                      <button type="button" onClick={() => { setOpenMenuId(null); onView(student) }}><Eye size={14} /> View profile</button>
                      <button type="button" onClick={() => { setOpenMenuId(null); onEdit(student) }}><Pencil size={14} /> Edit student</button>
                      <button type="button" onClick={() => { setOpenMenuId(null); onDelete(student) }}><Trash2 size={14} /> Delete record</button>
                    </div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default StudentTable
