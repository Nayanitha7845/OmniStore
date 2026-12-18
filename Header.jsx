import './Header.css';

function Header({ cartCount }) {
  return (
    <header className="header">
      <h1 className="logo">🛍️ OmniStore</h1>

      <div className="cart">
        🛒 Cart <span>{cartCount}</span>
      </div>
    </header>
  );
}

export default Header;