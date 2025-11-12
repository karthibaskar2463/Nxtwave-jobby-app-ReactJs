import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import Header from '../Header'
import Profile from '../Profile'
import EmploymentType from '../EmploymentType'
import SalaryRange from '../SalaryRange'
import JobDetails from '../JobDetails'

import './index.css'

const profileApiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProcess: 'IN_PROCESS',
}

const jobsApiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProcess: 'IN_PROCESS',
  noResult: 'NO_Result',
}

class Jobs extends Component {
  state = {
    profileStatus: profileApiStatusConstants.initial,
    profileDetails: {},
    searchInput: '',
    jobsTypeList: [],
    salaryRange: '',
    jobsStatus: jobsApiStatusConstants.initial,
    jobsDetailsList: [],
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsDetails()
  }

  getJobsDetails = async () => {
    this.setState({jobsStatus: jobsApiStatusConstants.inProcess})
    const {salaryRange, jobsTypeList, searchInput} = this.state
    const stringJobs = jobsTypeList.join(',')
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${stringJobs}&minimum_package=${salaryRange}&search=${searchInput}`
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (data.total === 0) {
      this.setState({jobsStatus: jobsApiStatusConstants.noResult})
    } else if (response.ok) {
      const updatedData = data.jobs.map(eachJobs => ({
        companyLogoUrl: eachJobs.company_logo_url,
        employmentType: eachJobs.employment_type,
        jobDescription: eachJobs.job_description,
        id: eachJobs.id,
        location: eachJobs.location,
        packagePerAnnum: eachJobs.package_per_annum,
        rating: eachJobs.rating,
        title: eachJobs.title,
      }))
      this.setState({
        jobsDetailsList: updatedData,
        jobsStatus: jobsApiStatusConstants.success,
      })
    } else {
      this.setState({jobsStatus: jobsApiStatusConstants.failure})
    }
  }

  getProfileDetails = async () => {
    this.setState({profileStatus: profileApiStatusConstants.inProcess})
    const url = 'https://apis.ccbp.in/profile'
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const response = await fetch(url, options)
    const data = await response.json()
    const fetchedData = data.profile_details
    const updatedData = {
      profileImageUrl: fetchedData.profile_image_url,
      name: fetchedData.name,
      shortBio: fetchedData.short_bio,
    }
    if (response.ok) {
      this.setState({
        profileDetails: updatedData,
        profileStatus: profileApiStatusConstants.success,
      })
    } else {
      this.setState({profileStatus: profileApiStatusConstants.failure})
    }
  }

  renderProfileLoaderView = () => (
    <div className='loader-container' data-testid='loader'>
      <Loader type='ThreeDots' color='#ffffff' height='30' width='30' />
    </div>
  )

  onReloadProfile = () => this.getProfileDetails()

  renderProfileFailureView = () => (
    <button type='button' onClick={this.onReloadProfile}>
      Retry
    </button>
  )

  getProfile = () => {
    const {profileStatus, profileDetails} = this.state
    switch (profileStatus) {
      case profileApiStatusConstants.inProcess:
        return this.renderProfileLoaderView()
      case profileApiStatusConstants.success:
        return <Profile profileDetails={profileDetails} />
      case profileApiStatusConstants.failure:
        return this.renderProfileFailureView()
      default:
        return null
    }
  }

  onSelectJobsType = id => {
    const {jobsTypeList} = this.state
    if (jobsTypeList.includes(id)) {
      const updatedList = jobsTypeList.filter(eachType => eachType !== id)
      this.setState({jobsTypeList: updatedList}, this.getJobsDetails)
    } else {
      const updatedData = [...jobsTypeList, id]
      this.setState({jobsTypeList: updatedData}, this.getJobsDetails)
    }
  }

  onSelectRange = id => {
    this.setState({salaryRange: id}, this.getJobsDetails)
  }

  onSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  onClickSearchInput = () => this.getJobsDetails()

  renderProfileFailureImage = () => (
    <div className='profile-failure-image-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='profile-failure-image'
      />
      <button type='button' onClick={this.onReloadProfile}>
        Retry
      </button>
    </div>
  )

  onReloadJobs = () => this.getJobsDetails()

  renderJobsFailureView = () => (
    <div className='profile-failure-image-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/failure-img.png'
        alt='failure view'
        className='profile-failure-image'
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type='button' onClick={this.onReloadJobs}>
        Retry
      </button>
    </div>
  )

  renderNoResultView = () => (
    <div className='no-result-view-container'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/no-jobs-img.png'
        alt='no jobs'
        className='no-job-image'
      />
      <h1 className='no-jobs-heading'>No Jobs Found</h1>
      <p className='no-jobs-description'>
        We could not find any jobs. Try anathor filter.
      </p>
    </div>
  )

  renderJobsLoaderView = () => (
    <div className='jobs-loader-container'>
      <div className='loader-container' data-testid='loader'>
        <Loader type='ThreeDots' color='#ffffff' height='50' width='50' />
      </div>
    </div>
  )

  renderJobsSuccessView = () => {
    const {jobsDetailsList} = this.state
    return (
      <ul className='jobs-details-list-container'>
        {jobsDetailsList.map(eachList => (
          <JobDetails key={eachList.id} jobDetails={eachList} />
        ))}
      </ul>
    )
  }

  renderJobsDetailsList = () => {
    const {jobsStatus} = this.state
    switch (jobsStatus) {
      case jobsApiStatusConstants.inProcess:
        return this.renderJobsLoaderView()
      case jobsApiStatusConstants.noResult:
        return this.renderNoResultView()
      case jobsApiStatusConstants.success:
        return this.renderJobsSuccessView()
      case jobsApiStatusConstants.failure:
        return this.renderJobsFailureView()
      default:
        return null
    }
  }

  render() {
    const {employmentTypesList, salaryRangesList} = this.props
    const {profileStatus} = this.state
    return (
      <>
        <Header />
        <div className='job-page-container'>
          <div className='profile-jobs-container'>
            <div className='profile-filter-container'>
              <div className='profile-image-container'>{this.getProfile()}</div>
              <hr className='horizondai-line' />
              <div className='type-of-employment-container'>
                <h1 className='employment-heading'>Type of Employment</h1>
                <ul className='employment-list-item'>
                  {employmentTypesList.map(eachType => (
                    <EmploymentType
                      key={eachType.employmentTypeId}
                      employmentType={eachType}
                      onSelectJobsType={this.onSelectJobsType}
                    />
                  ))}
                </ul>
              </div>
              <hr className='horizondai-line' />
              <div className='salary-range-container'>
                <h2 className='employment-heading'>Salary Range</h2>
                <ul className='employment-list-item'>
                  {salaryRangesList.map(eachRange => (
                    <SalaryRange
                      key={eachRange.salaryRangeId}
                      eachRange={eachRange}
                      onSelectRange={this.onSelectRange}
                    />
                  ))}
                </ul>
              </div>
            </div>
            <div className='jobs-container'>
              <div className='search-container'>
                <input
                  type='search'
                  placeholder='Search'
                  className='input-search-box'
                  onChange={this.onSearchInput}
                />
                <button
                  type='button'
                  data-testid='searchButton'
                  className='search-btn'
                  onClick={this.onClickSearchInput}
                >
                  <BsSearch className='search-icon' />
                </button>
              </div>
              {profileStatus === profileApiStatusConstants.failure
                ? this.renderProfileFailureImage()
                : this.renderJobsDetailsList()}
            </div>
          </div>
        </div>
      </>
    )
  }
}

export default Jobs
