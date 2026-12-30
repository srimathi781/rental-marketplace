import { useState } from 'react';
import ProductList from '../components/ProductList';

export default function CategoryPage({ title, products, onAdd, onFavourite, favourites }) {
  const [sort, setSort] = useState('default');
  const shown = [...products].sort((a,b) => sort === 'low' ? a.price-b.price : sort === 'high' ? b.price-a.price : 0);
  return <section className="section"><div className="section-heading category-heading"><div><h1>{title}</h1><p className="muted">Products available for weekly rental.</p></div><label className="sort-label">Sort price <select value={sort} onChange={e => setSort(e.target.value)}><option value="default">Default</option><option value="low">Low to high</option><option value="high">High to low</option></select></label></div><ProductList products={shown} onAdd={onAdd} onFavourite={onFavourite} favourites={favourites}/></section>;
}
