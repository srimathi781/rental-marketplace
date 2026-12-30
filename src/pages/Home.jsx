import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';

export default function Home({ products, onAdd, onFavourite, favourites }) {
  return <><section className="welcome"><h1>Welcome to Rental Hunter</h1><p>Find useful things and rent them for a week.</p><div className="category-links"><Link to="/electronics">Electronics</Link><Link to="/fashion">Fashion</Link><Link to="/jewellery">Jewellery</Link><Link to="/furniture">Furniture</Link></div></section>
    <section className="section"><div className="section-heading"><h2>Available products</h2><p className="muted">Choose a product to see more details.</p></div><ProductList products={products} onAdd={onAdd} onFavourite={onFavourite} favourites={favourites}/></section></>;
}
