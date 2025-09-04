import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const About = () => (
  <ThemeContext.Consumer>
    {value => {
      const {isDarkTheme} = value
      return (
        <div>
          <Navbar />
          <div className={!isDarkTheme ? 'home' : 'home-dark'}>
            <img
              src={
                !isDarkTheme
                  ? 'https://assets.ccbp.in/frontend/react-js/about-light-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/about-dark-img.png'
              }
              alt="about"
              className="home-img"
            />
            <h1>About</h1>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default About
