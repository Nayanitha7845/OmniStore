
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Footer from './components/Footer';
import products from './data/products';

function App() {
  return (
    <div>
      <Header />

      <h1 style={{ textAlign: 'center' }}>
        Welcome to OmniStore
      </h1>

      <p style={{ textAlign: 'center' }}>
        Your One-Stop Online Shopping Store
      </p>

      <ProductGrid products={products} />

      <Footer />
    </div>
  );
}

export default App;
