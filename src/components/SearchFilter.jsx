import { Filter, RotateCcw } from 'lucide-react'
import { DEPARTMENTS, STUDY_YEARS } from './studentOptions.js'

function SearchFilter({ department, year, gender, hasSearch, onDepartmentChange, onYearChange, onGenderChange, onClear, resultCount, totalCount }) {
  const hasFilters = Boolean(department || year || gender || hasSearch)

  return (
    <div className="filter-toolbar">
      <div className="filter-title"><span className="filter-icon"><Filter size={16} /></span><span>Filter students</span><span className="filter-total">{resultCount} of {totalCount}</span></div>
      <div className="filter-controls">
        <label className="filter-select-label">
          <span className="sr-only">Filter by department</span>
          <select value={department} onChange={(event) => onDepartmentChange(event.target.value)}>
            <option value="">All departments</option>
            {DEPARTMENTS.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
        <label className="filter-select-label">
          <span className="sr-only">Filter by gender</span>
          <select value={gender} onChange={(event) => onGenderChange(event.target.value)}>
            <option value="">All genders</option>
            <option>Female</option>
            <option>Male</option>
            <option>Other</option>
            <option>Prefer not to say</option>
          </select>
        </label>
        <label className="filter-select-label">
          <span className="sr-only">Filter by year of study</span>
          <select value={year} onChange={(event) => onYearChange(event.target.value)}>
            <option value="">All study years</option>
            {STUDY_YEARS.map((item) => <option value={item} key={item}>{item}</option>)}
          </select>
        </label>
        {hasFilters && <button type="button" className="clear-filters" onClick={onClear}><RotateCcw size={14} /> Clear filters</button>}
      </div>
    </div>
  )
}

export default SearchFilter
