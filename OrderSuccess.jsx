
import { Link, useLocation } from 'react-router-dom';
import './OrderSuccess.css';

function OrderSuccess() {
  const location = useLocation();

  const orderNumber =
    location.state?.orderNumber || 'ORD-DEMO';

  return (
    <div className="success-container">
      <div className="success-card">

        <div className="success-icon">✓</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for shopping with OmniStore.
        </p>

        <div className="order-number">
          <h3>Your Order Number</h3>
          <h2>{orderNumber}</h2>
        </div>

        <p className="success-message">
          Your practice order has been confirmed.
        </p>

        <Link to="/" className="home-button">
          Continue Shopping
        </Link>

      </div>
    </div>
  );
}

export default OrderSuccess;
