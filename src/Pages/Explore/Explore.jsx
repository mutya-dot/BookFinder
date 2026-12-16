import { useState, useEffect } from 'react'
import axios from 'axios'
import Cards from '../../Components/Cards'
import './Explore.css'

function Explore() {
  const [data, setData] = useState([])
  const [search, setSearch] = useState('harry potter')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const fetchData = async (keyword = search) => {
    const query = keyword.trim()
    if (!query) return

    setLoading(true)
    setError('')

    try {
      const apiResponse = await axios.get(
        `https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=12`
      )
      setData(apiResponse.data.docs || [])
    } catch (err) {
      console.error('Error fetching data:', err)
      setError('Failed to load books. Please check your connection and try again.')
      setData([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData('harry potter')
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    fetchData(search)
  }

  return (
    <div className="explore-container">
      <h1>Explore Books</h1>
      <p>
        Search for your favorite books and discover
        interesting stories.
      </p>

      <form className="search-box" onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search books by title or author..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="status-text">Loading books...</p>}
      {!loading && error && <p className="error-text">{error}</p>}
      {!loading && !error && data.length === 0 && (
        <p className="status-text">No books found.</p>
      )}
      {!loading && !error && data.length > 0 && (
        <Cards bookData={data} />
      )}
    </div>
  )
}

export default Explore