import ThemeContext from '../../context/ThemeContext'
import Navbar from '../Navbar'
import './index.css'

const Home = () => (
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
                  ? 'https://assets.ccbp.in/frontend/react-js/home-light-img.png'
                  : 'https://assets.ccbp.in/frontend/react-js/home-dark-img.png'
              }
              alt="home"
              className="home-img"
            />
            <h1>Home</h1>
          </div>
        </div>
      )
    }}
  </ThemeContext.Consumer>
)

export default Home
