import './checkout.css';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

const Checkout = () => {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCart(storedCart);

    const totalPrice = storedCart.reduce((sum, i) => sum + i.price * i.quantity, 0);
    setTotal(totalPrice);
  }, []);

  // Place order
  const placeOrder = async () => {
    try {
      await API.post('/orders', {
        orderItems: cart.map(i => ({
          product: i.productId,
          quantity: i.quantity,
          price: i.price
        })),
        totalPrice: total
      });

      localStorage.removeItem('cart');
      alert('Order placed successfully!');
      navigate('/my-orders');
    } catch (err) {
      console.error('Error placing order:', err);
      alert('Failed to place order. Please try again.');
    }
  };

  if (cart.length === 0) return <p className="empty-cart">Your cart is empty!</p>;

  return (
    <div className="checkout-page">
      <div className="hero-section-con">
        <h1 className="hero-title-con">Checkout</h1>
      </div>

      <div className="checkout-container">
        <h2>Order Summary</h2>

        <div className="checkout-items">
          {cart.map(item => (
            <div key={item.productId} className="checkout-item">
              <p><strong>{item.name}</strong></p>
              <p>Qty: {item.quantity}</p>
              <p>Subtotal: ${item.price * item.quantity}</p>
            </div>
          ))}
        </div>

        <div className="checkout-summary">
          <h2>Total: ${total}</h2>
          <button className="confirm-order-btn" onClick={placeOrder}>
            Confirm Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
