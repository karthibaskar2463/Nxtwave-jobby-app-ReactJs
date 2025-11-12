import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="header-container">
      <Link to="/" className="link-item">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="logo-image"
        />
      </Link>
      <ul className="navigate-item-container">
        <Link to="/" className="link-item">
          <li className="items">Home</li>
        </Link>
        <Link to="/jobs" className="link-item">
          <li className="items">Jobs</li>
        </Link>
      </ul>
      <button type="button" className="logout-btn" onClick={onLogout}>
        Logout
      </button>
    </nav>
  )
}

export default withRouter(Header)
