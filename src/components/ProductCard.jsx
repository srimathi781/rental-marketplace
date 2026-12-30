import { Link } from 'react-router-dom';

export default function ProductCard({ product, onAdd, onFavourite, favourite }) {
  return <article className="product-card">
    <Link to={`/product/${product.id}`}><img src={product.image} alt={product.name} /></Link>
    <div className="product-info">
      <h3>{product.name}</h3><p className="muted">{product.category}</p>
      <p className="price">₹{product.price} <span>₹{product.oldPrice}</span> <small>/ week</small></p>
      <div className="card-actions"><button onClick={() => onAdd(product)}>Add to cart</button><button className="outline-button" onClick={() => onFavourite(product)}>{favourite ? '♥ Saved' : '♡ Favourite'}</button></div>
    </div>
  </article>;
}
