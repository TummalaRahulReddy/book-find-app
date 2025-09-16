import { useState } from 'react';
import './index.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;

    setLoading(true);
    setError(null);

    const API_URL = `https://openlibrary.org/search.json?q=${encodeURIComponent(searchTerm)}`;

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch data from Open Library API.');
      }
      const data = await response.json();
      setBooks(data.docs);
    } catch (err) {
      setError('An error occurred. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-finder-app">
      <header>
        <h1>Book Finder 📖</h1>
        <p>Search by title, author, or subject.</p>
      </header>

      <form onSubmit={searchBooks}>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="e.g., Dune, Frank Herbert, Artificial Intelligence"
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="loading">Loading...</p>}
      {error && <p className="error">{error}</p>}

      <div className="results-container">
        {books.length > 0 ? (
          books.map((book) => (
            <div key={book.key} className="book-card">
              {book.cover_i && (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                  alt={`${book.title} cover`}
                />
              )}
              <h3>{book.title}</h3>
              <p>by {book.author_name ? book.author_name.join(', ') : 'Unknown Author'}</p>
              <p>Published: {book.first_publish_year || 'Unknown'}</p>
            </div>
          ))
        ) : (
          !loading && !error && <p>Start searching for a book!</p>
        )}
      </div>
    </div>
  );
}

export default App;