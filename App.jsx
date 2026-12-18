
import { useState } from 'react';

import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import Footer from './components/Footer';

import products from './data/products';

function App() {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Add product to cart
  const addToCart = (product) => {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Remove product from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Search products
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate cart count
  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div>
      <Header cartCount={cartCount} />

      <h1 style={{ textAlign: 'center' }}>
        Welcome to OmniStore
      </h1>

      <p style={{ textAlign: 'center' }}>
        Your One-Stop Online Shopping Store
      </p>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <ProductGrid
        products={filteredProducts}
        onAddToCart={addToCart}
      />

      <Cart
        cart={cart}
        onRemove={removeFromCart}
      />

      <Footer />
    </div>
  );
}

export default App;
