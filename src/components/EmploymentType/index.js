import './index.css'

const EmploymentType = props => {
  const {employmentType, onSelectJobsType} = props
  const {employmentTypeId, label} = employmentType
  const selectType = () => {
    onSelectJobsType(employmentTypeId)
  }

  return (
    <li className="employment-type-item">
      <input
        type="checkbox"
        id={employmentTypeId}
        value={employmentTypeId}
        className="check-box"
        onClick={selectType}
      />
      <label htmlFor={employmentTypeId}>{label}</label>
    </li>
  )
}

export default EmploymentType
