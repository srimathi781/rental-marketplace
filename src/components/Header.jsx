import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem('rh_user');
    navigate('/');
  }
  return <header className="header">
    <Link className="brand" to="/home">Rental Hunter</Link>
    <nav>
      <Link to="/home">Home</Link><Link to="/electronics">Electronics</Link><Link to="/fashion">Fashion</Link><Link to="/jewellery">Jewellery</Link>
      <Link to="/favourites">Favourites</Link><Link to="/cart">Cart</Link>
      <button className="small-button" onClick={logout}>Logout</button>
    </nav>
  </header>;
}
