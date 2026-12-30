import ProductList from '../components/ProductList';

export default function Favourites({ products, onAdd, onFavourite, favourites }) {
  const saved = products.filter(product => favourites.includes(product.id));
  return <section className="section"><h1>My Favourites</h1><ProductList products={saved} onAdd={onAdd} onFavourite={onFavourite} favourites={favourites}/></section>;
}
