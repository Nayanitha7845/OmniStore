
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">

      <Link
        to={`/product/${product.id}`}
        style={{
          textDecoration: 'none',
          color: 'inherit'
        }}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
        />

        <h3>{product.title}</h3>

        <p>{product.category}</p>

        <h4>${product.price}</h4>
      </Link>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
