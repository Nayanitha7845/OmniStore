
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error('Product not found!');
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="status-message">Loading product details...</h2>;
  }

  if (error || !product) {
    return (
      <div className="status-message">
        <h2>{error || 'Product not found!'}</h2>
        <Link to="/">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-detail">

      <div className="product-images">
        {product.images?.map((image, index) => (
          <img
            key={index}
            src={image}
            alt={`${product.title} ${index + 1}`}
          />
        ))}
      </div>

      <div className="product-info">
        <h1>{product.title}</h1>

        <p>Category: {product.category}</p>

        <h2>${product.price}</h2>

        <p>{product.description}</p>

        <p>⭐ Rating: {product.rating}</p>

        <p>Brand: {product.brand || 'Not available'}</p>

        <p>Stock: {product.stock}</p>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>

        <br />

        <Link to="/" className="back-link">
          ← Back to Products
        </Link>
      </div>

    </div>
  );
}

export default ProductDetail;
