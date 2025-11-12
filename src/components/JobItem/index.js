import {FaStar, FaShoppingBag, FaExternalLinkAlt} from 'react-icons/fa'
import {IoLocationSharp} from 'react-icons/io5'

import './index.css'

const JobItem = props => {
  const {jobDetailsItemList} = props
  const {
    title,
    companyLogoUrl,
    companyWebsiteUrl,
    employmentType,
    jobDescription,
    packagePerAnnum,
    rating,
    location,
    lifeAtCompany,
    skills,
  } = jobDetailsItemList
  const companyDescription = lifeAtCompany.description
  const companyImageUrl = lifeAtCompany.image_url

  const getSkills = skill => {
    const {name, imageUrl} = skill
    return (
      <li key={name} className="skill-item-container">
        <img src={imageUrl} alt={name} className="skill-image" />
        <h1 className="skill-heading">{name}</h1>
      </li>
    )
  }
  return (
    <div className="jobdetails-item-container">
      <div className="logo-title-rating-container">
        <img
          src={companyLogoUrl}
          alt="job details company logo"
          className="company-logo-image"
        />
        <div className="title-rating-container">
          <h1 className="job-title">{title}</h1>
          <div className="rating-container">
            <FaStar className="star-icon" />
            <p className="rating-count">{rating}</p>
          </div>
        </div>
      </div>
      <div className="location-jobtype-salary-container">
        <div className="location-jobType-container">
          <div className="types-container">
            <IoLocationSharp className="icons" />
            <p className="text">{location}</p>
          </div>
          <div className="types-container">
            <FaShoppingBag className="icons" />
            <p className="text">{employmentType}</p>
          </div>
        </div>
        <p className="text">{packagePerAnnum}</p>
      </div>
      <hr className="horizondal-line" />
      <div className="discription-heading-link-container">
        <h2 className="job-title">Description</h2>
        <div className="navigation-container ">
          <button type="button" className="link-btn">
            <a href={companyWebsiteUrl}>Visit</a>
          </button>
          <FaExternalLinkAlt className="navi-icons" />
        </div>
      </div>
      <p className="job-description">{jobDescription}</p>
      <h1 className="skills-heading">Skills</h1>
      <ul className="skills-container">
        {skills.map(eachSkill => getSkills(eachSkill))}
      </ul>
      <h1 className="job-title  company-description">Life At Company</h1>
      <div className="life-at-company-container">
        <p className="job-description">{companyDescription}</p>
        <img
          src={companyImageUrl}
          alt="life at company"
          className="company-image"
        />
      </div>
    </div>
  )
}

export default JobItem
