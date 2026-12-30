import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Checkout({ cart, clearCart }) {
  const [method, setMethod] = useState('UPI demo'); const navigate = useNavigate();
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  function placeOrder() { if (!cart.length) return; const orders = JSON.parse(localStorage.getItem('rh_orders') || '[]'); const user = JSON.parse(localStorage.getItem('rh_user') || '{}'); const order = { id: Date.now(), customer: user.name || user.email, email: user.email || '', items: cart, total, method, status: 'Pending', date: new Date().toLocaleDateString() }; localStorage.setItem('rh_orders', JSON.stringify([...orders, order])); clearCart(); alert('Order placed. Waiting for admin approval.'); navigate('/my-orders'); }
  return <section className="section narrow-section"><h1>Payment</h1>{!cart.length ? <p>Your cart is empty.</p> : <><p>Items in your order: {cart.length}</p><h2>Total: ₹{total}</h2><label>Payment method</label><select value={method} onChange={e => setMethod(e.target.value)}><option>UPI demo</option><option>Cash on delivery (demo)</option><option>Card demo</option></select><p className="muted">Demo payment only. No real money will be charged.</p><button className="wide-button" onClick={placeOrder}>Place order</button></>}</section>;
}
