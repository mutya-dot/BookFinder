import './Cards.css'

const Cards = ({ bookData }) => {
  return (
    <div className="cards-container">
      {bookData?.map((book, index) => (
        <div className="card" key={book.key || index}>
          <img
            src={
              book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : 'https://placehold.co/210x250/334155/e2e8f0?text=No+Cover'
            }
            alt={book.title}
          />
          <div className="card-info">
            <h2>{book.title}</h2>
            <p>{book.author_name ? book.author_name[0] : 'Unknown Author'}</p>
            {book.first_publish_year && (
              <p>Year: {book.first_publish_year}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default Cards