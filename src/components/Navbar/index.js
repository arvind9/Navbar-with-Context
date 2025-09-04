import {Link} from 'react-router-dom'
import ThemeContext from '../../context/ThemeContext'
import './index.css'

const Navbar = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme, toggleTheme} = value

      const onChangeTheme = () => {
        toggleTheme()
      }

      return (
        <div className={!isDarkTheme ? 'bg-nav-light' : 'bg-nav-dark'}>
          <img
            src={
              !isDarkTheme
                ? 'https://assets.ccbp.in/frontend/react-js/website-logo-light-theme-img.png'
                : 'https://assets.ccbp.in/frontend/react-js/website-logo-dark-theme-img.png'
            }
            alt="website logo"
            className="bg-nav-logo"
          />
          <ul className="home-about">
            <li>
              <Link to="/" className={!isDarkTheme ? 'link' : 'link-dark'}>
                <p>Home</p>
              </Link>
            </li>
            <li>
              <Link to="/about" className={!isDarkTheme ? 'link' : 'link-dark'}>
                <p>About</p>
              </Link>
            </li>
          </ul>
          <button
            type="button"
            onClick={onChangeTheme}
            className="button"
            data-testid="theme"
          >
            <img
              src={
                !isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/dark-theme-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/light-theme-img.png'
              }
              alt="theme"
              className="bg-nav-img"
            />
          </button>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Navbar
