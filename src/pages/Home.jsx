import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import { books } from '../utils/mockData';
import './Home.css';

const Home = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchTerm(search);
    }
  }, [searchParams]);

  const genres = ['All', ...new Set(books.map((book) => book.genre))];

  const handleSearch = (term) => {
    setSearchTerm(term);
    if (term) {
      setSearchParams({ search: term });
    } else {
      setSearchParams({});
    }
  };

  const filteredBooks = books.filter((book) => {
    const matchesGenre = selectedGenre === 'All' || book.genre === selectedGenre;
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.genre.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesGenre && matchesSearch;
  });

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Discover Your Next Great Read</h1>
          <p>Download DRM-free eBooks instantly. Read anywhere, anytime.</p>
        </div>
      </section>

      <div className="container">
        <SearchBar onSearch={handleSearch} initialValue={searchTerm} />
        
        <div className="filters">
          <div className="genre-filters">
            {genres.map((genre) => (
              <button
                key={genre}
                className={`genre-btn ${selectedGenre === genre ? 'active' : ''}`}
                onClick={() => setSelectedGenre(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {searchTerm && (
          <div className="search-results-info">
            Found {filteredBooks.length} {filteredBooks.length === 1 ? 'book' : 'books'} for "{searchTerm}"
          </div>
        )}

        <div className="books-grid">
          {filteredBooks.length > 0 ? (
            filteredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))
          ) : (
            <div className="no-results">
              <p>No books found for "{searchTerm}"</p>
              <button 
                className="clear-search-btn"
                onClick={() => handleSearch('')}
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;