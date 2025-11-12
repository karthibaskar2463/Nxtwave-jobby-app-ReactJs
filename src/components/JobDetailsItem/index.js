import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import 'react-loader-spinner/dist/loader/css/react-spinner-loader.css'
import Header from '../Header'
import JobItem from '../JobItem'
import SimilarJobs from '../SimilarJobs'

import './index.css'

const ApiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProcess: 'IN_PROCESS',
}

class JobDetailsItem extends Component {
  state = {
    status: ApiStatusConstants.initial,
    jobDetailsItemList: {},
    similarJobsList: [],
  }

  componentDidMount() {
    this.getJobDetailsList()
  }

  getJobDetailsList = async () => {
    this.setState({status: ApiStatusConstants.inProcess})
    const token = Cookies.get('jwt_token')
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
    const {match} = this.props
    const {id} = match.params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    console.log(data)
    if (response.ok) {
      const updatedData = {
        companyLogoUrl: data.job_details.company_logo_url,
        companyWebsiteUrl: data.job_details.company_website_url,
        employmentType: data.job_details.employment_type,
        jobDescription: data.job_details.job_description,
        id: data.job_details.id,
        location: data.job_details.location,
        packagePerAnnum: data.job_details.package_per_annum,
        rating: data.job_details.rating,
        title: data.job_details.title,
        lifeAtCompany: data.job_details.life_at_company,
        skills: data.job_details.skills.map(eachSkill => ({
          name: eachSkill.name,
          imageUrl: eachSkill.image_url,
        })),
      }
      const updatedSimilarJobData = data.similar_jobs.map(eachJob => ({
        companyLogoUrl: eachJob.company_logo_url,
        employmentType: eachJob.employment_type,
        jobDescription: eachJob.job_description,
        id: eachJob.id,
        location: eachJob.location,
        rating: eachJob.rating,
        title: eachJob.title,
      }))
      this.setState({
        jobDetailsItemList: updatedData,
        similarJobsList: updatedSimilarJobData,
        status: ApiStatusConstants.success,
      })
    } else {
      this.setState({
        status: ApiStatusConstants.failure,
      })
    }
  }

  renderLoaderView = () => (
    <div className="loader-view-container">
      <div className="loader-container" data-testid="loader">
        <Loader type="ThreeDots" color="#ffffff" height="30" width="30" />
      </div>
    </div>
  )

  onRetry = () => this.getJobDetailsList

  renderFailureView = () => (
    <div className="failure-view-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button type="button" onClick={this.onRetry} className="retry-btn">
        Retry
      </button>
    </div>
  )

  getJobDetails = () => {
    const {status, similarJobsList, jobDetailsItemList} = this.state
    switch (status) {
      case ApiStatusConstants.inProcess:
        return this.renderLoaderView()
      case ApiStatusConstants.success:
        return (
          <>
            <JobItem
              key={jobDetailsItemList.id}
              jobDetailsItemList={jobDetailsItemList}
              similarJobsList={similarJobsList}
            />
            <SimilarJobs
              key={similarJobsList.id}
              similarJobsList={similarJobsList}
            />
          </>
        )
      case ApiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="jobdetails-bg-container">{this.getJobDetails()}</div>
      </>
    )
  }
}

export default JobDetailsItem
