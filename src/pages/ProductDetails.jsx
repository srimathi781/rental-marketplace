import { Link, useParams } from 'react-router-dom';

export default function ProductDetails({ products, onAdd, onFavourite, favourites }) {
  const { id } = useParams(); const product = products.find(item => item.id === Number(id));
  if (!product) return <div className="section"><h2>Product not found</h2><Link to="/home">Back to home</Link></div>;
  return <section className="detail-page"><img src={product.image} alt={product.name}/><div><p className="muted">{product.category}</p><h1>{product.name}</h1><p>{product.description}</p><p className="price">₹{product.price} <span>₹{product.oldPrice}</span> <small>/ week</small></p><button onClick={() => onAdd(product)}>Add to cart</button> <button className="outline-button" onClick={() => onFavourite(product)}>{favourites.includes(product.id) ? '♥ Saved' : '♡ Add to favourites'}</button><p className="muted">Rental price is for one week.</p></div></section>;
}
