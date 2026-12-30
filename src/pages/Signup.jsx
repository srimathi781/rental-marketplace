import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState(''); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const navigate = useNavigate();
  function submit(e) {
    e.preventDefault(); const users = JSON.parse(localStorage.getItem('rh_users') || '[]');
    if (users.some(user => user.email === email)) return alert('This email is already registered.');
    const user = { name, email, password }; localStorage.setItem('rh_users', JSON.stringify([...users, user])); localStorage.setItem('rh_user', JSON.stringify(user)); navigate('/home');
  }
  return <main className="auth-page"><section className="auth-box"><h1>Create account</h1><p className="muted">Sign up to rent products</p>
    <form onSubmit={submit}><label>Name</label><input value={name} onChange={e => setName(e.target.value)} required placeholder="Your name"/><label>Email</label><input type="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="Email address"/><label>Password</label><input type="password" minLength="4" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Create password"/><button className="wide-button">Sign up</button></form>
    <p className="auth-link">Already registered? <Link to="/">Login</Link></p>
  </section></main>;
}
