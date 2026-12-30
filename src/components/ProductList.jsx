import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd, onFavourite, favourites }) {
  if (!products.length) return <p className="empty">No products found.</p>;
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} onFavourite={onFavourite} favourite={favourites.includes(product.id)} />)}</div>;
}
