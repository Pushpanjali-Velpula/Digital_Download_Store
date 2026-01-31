import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { books } from '../utils/mockData';
import './BookDetails.css';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, cart, purchasedBooks } = useCart();
  
  const book = books.find((b) => b.id === parseInt(id));
  
  if (!book) {
    return (
      <div className="container">
        <p>Book not found.</p>
      </div>
    );
  }

  const isInCart = cart.some((item) => item.id === book.id);
  const isPurchased = purchasedBooks.some((item) => item.id === book.id);

  const handleAddToCart = () => {
    addToCart(book);
    navigate('/cart');
  };

  return (
    <div className="book-details">
      <div className="container">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        
        <div className="details-grid">
          <div className="book-cover-large">
            <img src={book.cover} alt={book.title} />
          </div>
          
          <div className="book-details-info">
            <h1>{book.title}</h1>
            <h2 className="author">by {book.author}</h2>
            
            <div className="book-meta-details">
              <span className="genre-tag">{book.genre}</span>
              <span>{book.pages} pages</span>
              <span>Published: {book.publishedYear}</span>
            </div>

            <p className="description">{book.description}</p>

            <div className="formats">
              <strong>Available Formats:</strong>
              <div className="format-tags">
                {book.formats.map((format) => (
                  <span key={format} className="format-tag">{format}</span>
                ))}
              </div>
            </div>

            <div className="price-section">
              <span className="price-large">${book.price.toFixed(2)}</span>
              {isPurchased ? (
                <button className="purchased-btn" disabled>
                  ✓ Already Owned
                </button>
              ) : isInCart ? (
                <button className="in-cart-btn" onClick={() => navigate('/cart')}>
                  Go to Cart
                </button>
              ) : (
                <button className="buy-btn" onClick={handleAddToCart}>
                  Add to Cart
                </button>
              )}
            </div>

            <div className="features">
              <div className="feature">✓ DRM-Free</div>
              <div className="feature">✓ Instant Download</div>
              <div className="feature">✓ Read on Any Device</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;