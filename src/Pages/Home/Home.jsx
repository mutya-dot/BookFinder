import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  return (
    <div className="home-container">
      <h1>Welcome to BookFinder</h1>
      <p>
        Discover books, explore authors, and find
        your next favorite read.
      </p>
      <Link to="/explore" className="home-btn">
        Explore Books
      </Link>
    </div>
  )
}

export default Home