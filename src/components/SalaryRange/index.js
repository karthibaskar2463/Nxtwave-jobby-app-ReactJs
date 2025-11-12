import './index.css'

const SalarayRange = props => {
  const {eachRange, onSelectRange} = props
  const {salaryRangeId, label} = eachRange
  const selectRange = () => {
    onSelectRange(salaryRangeId)
  }

  return (
    <li className="salary-range-item" onClick={selectRange}>
      <input
        type="radio"
        value={salaryRangeId}
        id={salaryRangeId}
        name="salary"
      />
      <label htmlFor={salaryRangeId}>{label}</label>
    </li>
  )
}

export default SalarayRange
