import { useState } from 'react';

export default function MyOrders() {
  const user = JSON.parse(localStorage.getItem('rh_user') || '{}');
  const [orders, setOrders] = useState(() => JSON.parse(localStorage.getItem('rh_orders') || '[]').filter(order => order.email === user.email));
  window.addEventListener('storage', () => setOrders(JSON.parse(localStorage.getItem('rh_orders') || '[]').filter(order => order.email === user.email)));
  return <section className="section"><h1>My Orders</h1>{orders.length === 0 ? <p className="empty">You have not placed any orders.</p> : orders.map(order => <article className="order-card" key={order.id}><div className="order-top"><b>Order #{order.id}</b><span className={`status ${order.status.toLowerCase()}`}>{order.status}</span></div><p>{order.items.map(item => `${item.name} × ${item.quantity}`).join(', ')}</p><p><b>Total:</b> ₹{order.total} / week</p><p className="muted">{order.date}</p></article>)}</section>;
}
