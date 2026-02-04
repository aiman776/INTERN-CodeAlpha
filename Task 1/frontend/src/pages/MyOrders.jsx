import './myOrders.css';
import { useEffect, useState } from 'react';
import API from "../services/api";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders/my');
        setOrders(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching orders:", err);
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) return <p className="loading">Loading orders...</p>;
  if (orders.length === 0) return <p className="no-orders">You have no orders yet.</p>;

  return (
    <div className="my-orders-page">
      <div className="hero-section-con">
        <h1 className="hero-title-con">My Orders</h1>
      </div>

      <div className="orders-container">
        {orders.map(order => (
          <div className="order-box" key={order._id}>
            <p><strong>Order ID:</strong> {order._id}</p>
            <p><strong>Status:</strong> {order.status}</p>
            <p><strong>Total Price:</strong> ${order.totalPrice}</p>
            <p><strong>Items:</strong></p>
            <ul>
              {order.orderItems.map(item => (
                <li key={item.product}>
                  {item.name || "Product"} - Qty: {item.quantity} - ${item.price * item.quantity}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyOrders;
