
import { useState, useEffect } from 'react';

import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom';

import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import SearchBar from './components/SearchBar';
import Footer from './components/Footer';

import ProductDetail from './components/ProductDetail';
import NotFound from './components/NotFound';
import Checkout from './components/Checkout';
import OrderSuccess from './components/OrderSuccess';

import {
  CartProvider,
  useCart
} from './context/CartContext';


function Home({ products, loading, error, searchTerm, setSearchTerm }) {

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <>
      <h1 style={{ textAlign: 'center' }}>
        Welcome to OmniStore
      </h1>

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <ProductGrid products={filteredProducts} />
    </>
  );
}


function AppContent() {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const { cart } = useCart();

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        const response = await fetch(
          'https://dummyjson.com/products?limit=30'
        );

        if (!response.ok) {
          throw new Error(
            'Unable to load products. Please try again.'
          );
        }

        const data = await response.json();

        setProducts(data.products);

      } catch (err) {

        setError(err.message);

      } finally {

        setLoading(false);

      }
    };

    fetchProducts();

  }, []);


  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );


  return (
    <>
      <Header />

      <Routes>

        <Route
          path="/"
          element={
            <Home
              products={products}
              loading={loading}
              error={error}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
            />
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetail />}
        />

        <Route
          path="/checkout"
          element={<Checkout />}
        />

        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />

        <Route
          path="*"
          element={<NotFound />}
        />

      </Routes>

      <Cart />

      <Footer />
    </>
  );
}


function App() {

  return (
    <CartProvider>

      <BrowserRouter>
        <AppContent />
      </BrowserRouter>

    </CartProvider>
  );
}

export default App;
