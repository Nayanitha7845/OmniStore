import './ProductCard.css';
function ProductCard({ product }) {
  return (
    <div className="product-card">

      <img
        src={product.image}
        alt={product.title}
      />

      <h3>{product.title}</h3>

      <p>{product.category}</p>

      <h4>
        {product.price.toLocaleString('en-IN', {
          style: 'currency',
          currency: 'INR'
        })}
      </h4>

      <button>Add to Cart</button>

    </div>
  );
}

export default ProductCard;
