import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const navigate = useNavigate();
  function submit(e) { e.preventDefault(); if (email === 'admin@rentalhunter.com' && password === 'admin123') { localStorage.setItem('rh_admin', 'yes'); navigate('/admin'); } else setError('Invalid admin login details.'); }
  return <main className="auth-page"><section className="auth-box"><h1>Admin Login</h1><p className="muted">Manage rental products and orders</p><form onSubmit={submit}><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required/><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required/>{error && <p className="error">{error}</p>}<button className="wide-button">Login as Admin</button></form><p className="auth-link"><Link to="/">Back to user login</Link></p></section></main>;
}
