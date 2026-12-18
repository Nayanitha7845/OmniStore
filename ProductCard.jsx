
import { Link } from 'react-router-dom';
import './ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  return (
    <div className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-link"
      >
        <img
          src={product.thumbnail}
          alt={product.title}
        />

        <h3>{product.title}</h3>

        <p>{product.category}</p>

        <h4>${product.price}</h4>
      </Link>

      <button onClick={() => onAddToCart(product)}>
        Add to Cart
      </button>

    </div>
  );
}

export default ProductCard;
