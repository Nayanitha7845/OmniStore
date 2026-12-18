
import './Header.css';

function Header() {
  return (
    <header className="header">
      <h1 className="logo">🛍️ OmniStore</h1>

      <div className="cart">
        🛒 Cart <span>0</span>
      </div>
    </header>
  );
}

export default Header;
