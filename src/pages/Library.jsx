import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Library.css';

const Library = () => {
  const { purchasedBooks } = useCart();
  const [searchParams] = useSearchParams();
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (searchParams.get('success') === 'true') {
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 5000);
    }
  }, [searchParams]);

  const handleDownload = (book, format) => {
    // Simulate download
    alert(`Downloading ${book.title} in ${format} format...`);
  };

  if (purchasedBooks.length === 0) {
    return (
      <div className="library-empty">
        <div className="container">
          <h2>Your Library is Empty</h2>
          <p>Purchase books to build your digital collection!</p>
          <Link to="/" className="browse-btn">Browse Books</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="library">
      <div className="container">
        {showSuccess && (
          <div className="success-banner">
            ✓ Purchase successful! Your books are now available in your library.
          </div>
        )}

        <h1>My Library</h1>
        <p className="library-subtitle">
          {purchasedBooks.length} {purchasedBooks.length === 1 ? 'book' : 'books'} in your collection
        </p>

        <div className="library-grid">
          {purchasedBooks.map((book) => (
            <div key={book.id} className="library-item">
              <div className="library-cover">
                <img src={book.cover} alt={book.title} />
              </div>
              <div className="library-info">
                <h3>{book.title}</h3>
                <p className="library-author">{book.author}</p>
                <div className="download-section">
                  <p className="download-label">Download:</p>
                  <div className="download-buttons">
                    {book.formats.map((format) => (
                      <button
                        key={format}
                        className="download-btn"
                        onClick={() => handleDownload(book, format)}
                      >
                        📥 {format}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Library;