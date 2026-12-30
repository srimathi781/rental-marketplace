import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState('');
  const navigate = useNavigate();
  function submit(e) {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('rh_users') || '[]');
    const user = users.find(item => item.email === email && item.password === password);
    if (!user) return setError('Email or password is incorrect. Please sign up first.');
    localStorage.setItem('rh_user', JSON.stringify(user)); navigate('/home');
  }
  return <main className="auth-page"><section className="auth-box"><h1>Rental Hunter</h1><p className="muted">Login to continue</p>
    <form onSubmit={submit}><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Enter email"/><label>Password</label><input type="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Enter password"/>
    {error && <p className="error">{error}</p>}<button className="wide-button">Login</button></form>
    <p className="auth-link">New user? <Link to="/signup">Create an account</Link></p><p className="auth-link"><Link to="/admin-login">Admin login</Link></p>
  </section></main>;
}
