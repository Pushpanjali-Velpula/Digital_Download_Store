import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './BookCard.css';

const BookCard = ({ book }) => {
  const { addToCart, cart, purchasedBooks } = useCart();
  const isInCart = cart.some((item) => item.id === book.id);
  const isPurchased = purchasedBooks.some((item) => item.id === book.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart(book);
  };

  return (
    <div className="book-card">
      <Link to={`/book/${book.id}`} className="book-link">
        <div className="book-cover">
          <img src={book.cover} alt={book.title} />
          {isPurchased && <div className="owned-badge">✓ Owned</div>}
        </div>
        <div className="book-info">
          <h3 className="book-title">{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <div className="book-meta">
            <span className="book-genre">{book.genre}</span>
            <span className="book-pages">{book.pages} pages</span>
          </div>
          <div className="book-footer">
            <span className="book-price">${book.price.toFixed(2)}</span>
            {!isPurchased && (
              <button
                className={`add-to-cart-btn ${isInCart ? 'in-cart' : ''}`}
                onClick={handleAddToCart}
                disabled={isInCart}
              >
                {isInCart ? 'In Cart' : 'Add to Cart'}
              </button>
            )}
            {isPurchased && (
              <span className="purchased-label">Purchased</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default BookCard;