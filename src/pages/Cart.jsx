import { Link } from 'react-router-dom';

export default function Cart({ cart, onRemove, onQuantity }) {
  const total = cart.reduce((sum,item) => sum + item.price * item.quantity, 0);
  return <section className="section"><h1>My Cart</h1>{cart.length === 0 ? <p className="empty">Your cart is empty. <Link to="/home">Browse products</Link></p> : <><div className="cart-list">{cart.map(item => <div className="cart-row" key={item.id}><img src={item.image} alt={item.name}/><div className="cart-name"><b>{item.name}</b><span className="muted">₹{item.price} / week</span></div><input aria-label="Quantity" type="number" min="1" value={item.quantity} onChange={e => onQuantity(item.id, Math.max(1, Number(e.target.value)))}/><b>₹{item.price * item.quantity}</b><button className="danger-button" onClick={() => onRemove(item.id)}>Remove</button></div>)}</div><div className="total-row"><h2>Total: ₹{total} / week</h2><Link className="button-link" to="/checkout">Continue to payment</Link></div></>}</section>;
}
