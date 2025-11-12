import {FaStar, FaShoppingBag} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'

import './index.css'

const SimilarJobs = props => {
  const {similarJobsList} = props
  const getSimilarJobs = jobDetails => {
    const {
      title,
      companyLogoUrl,
      employmentType,
      jobDescription,
      rating,
      location,
    } = jobDetails
    return (
      <li className="similar-job-item">
        <div className="logo-heading-rating-container">
          <img
            src={companyLogoUrl}
            alt="similar job company logo"
            className="company-logo"
          />
          <div className="heading-rating-container">
            <h1 className="similar-job-headings">{title}</h1>
            <div className="rating-container">
              <FaStar className="star-icon" />
              <p className="text">{rating}</p>
            </div>
          </div>
        </div>
        <h1 className="similar-job-description-heading">Description</h1>
        <p className="similar-job-description">{jobDescription}</p>
        <div className="location-jobtype-container">
          <div className="info-container">
            <IoLocationSharp className="icons" />
            <p className="text">{location}</p>
          </div>
          <div className="info-container">
            <FaShoppingBag className="icons" />
            <p className="text">{employmentType}</p>
          </div>
        </div>
      </li>
    )
  }
  return (
    <div className="similar-job-container">
      <h1 className="similar-job-heading">Similar jobs</h1>
      <ul className="similar-job-item-container">
        {similarJobsList.map(eachJob => getSimilarJobs(eachJob))}
      </ul>
    </div>
  )
}

export default SimilarJobs
