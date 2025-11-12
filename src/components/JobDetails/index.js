import {Link} from 'react-router-dom'
import {FaStar, FaShoppingBag} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'

import './index.css'

const JobDetails = props => {
  const {jobDetails} = props
  const {
    id,
    title,
    companyLogoUrl,
    employmentType,
    jobDescription,
    packagePerAnnum,
    rating,
    location,
  } = jobDetails
  return (
    <Link to={`/jobs/${id}`} className="job-link">
      <li className="jobs-details-container">
        <div className="item-container">
          <div className="logo-role-container">
            <img
              src={companyLogoUrl}
              alt="company logo"
              className="company-logo"
            />
            <div className="title-ranting-container">
              <h1 className="job-title">{title}</h1>
              <div className="rating-container">
                <FaStar className="rating-icon" />
                <p className="rating-text">{rating}</p>
              </div>
            </div>
          </div>
          <div className="location-jobtype-salary-container">
            <div className="location-jobtype-container">
              <div className="types-container">
                <IoLocationSharp className="location-icon" />
                <p className="text">{location}</p>
              </div>
              <div className="types-container">
                <FaShoppingBag className="location-icon" />
                <p className="text">{employmentType}</p>
              </div>
            </div>
            <p className="text">{packagePerAnnum}</p>
          </div>
          <hr className="horizondal-line" />
          <h2 className="job-title">Description</h2>
          <p className="text">{jobDescription}</p>
        </div>
      </li>
    </Link>
  )
}

export default JobDetails
