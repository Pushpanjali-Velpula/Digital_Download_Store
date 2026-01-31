import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const { cart } = useCart();

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <span className="logo-icon">📚</span>
          <span className="logo-text">BookVault</span>
        </Link>
        
        <nav className="nav">
          <Link to="/" className="nav-link">Browse</Link>
          <Link to="/library" className="nav-link">My Library</Link>
          <Link to="/cart" className="nav-link cart-link">
            🛒 Cart
            {cart.length > 0 && (
              <span className="cart-badge">{cart.length}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;