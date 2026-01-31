import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container">
          <h2>Your cart is empty</h2>
          <p>Discover great books to add to your collection!</p>
          <Link to="/" className="browse-btn">Browse Books</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="container">
        <h1>Shopping Cart</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cart.map((book) => (
              <div key={book.id} className="cart-item">
                <img src={book.cover} alt={book.title} className="cart-item-cover" />
                <div className="cart-item-details">
                  <h3>{book.title}</h3>
                  <p className="cart-item-author">{book.author}</p>
                  <p className="cart-item-format">
                    Formats: {book.formats.join(', ')}
                  </p>
                </div>
                <div className="cart-item-price">
                  ${book.price.toFixed(2)}
                </div>
                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(book.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal ({cart.length} {cart.length === 1 ? 'item' : 'items'})</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <button
              className="checkout-btn"
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </button>
            <Link to="/" className="continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;