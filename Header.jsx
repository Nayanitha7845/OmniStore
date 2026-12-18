
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Header.css';

function Header() {
  const { cart } = useCart();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <header className="header">
      <Link to="/" className="logo">
        OmniStore
      </Link>

      <nav>
        <Link to="/">Home</Link>

        <Link to="/checkout">
          Checkout ({cartCount})
        </Link>
      </nav>
    </header>
  );
}

export default Header;
