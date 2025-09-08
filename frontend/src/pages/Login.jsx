
import React, {useState} from 'react';
import API from '../api';
import { useNavigate, Link } from 'react-router-dom';

export default function Login(){
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });


      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      const localCart = JSON.parse(localStorage.getItem('cart') || '[]');
      if (localCart.length) {
        for (const item of localCart) {
          await API.post(
            '/cart/add',
            { productId: item.product, qty: item.qty },
            { headers: { Authorization: `Bearer ${res.data.token}` } }
          );
        }
        localStorage.removeItem('cart');
      }

      nav('/');
    } catch (err) {
      console.error(err);
      alert('Login failed');
    }
  };

  return (
    <div className="auth">
      <h2>Login</h2>
      <form onSubmit={submit}>
        <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input required placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Login</button>
      </form>
      <p>Or <Link to="/signup">Signup</Link></p>
    </div>
  );
}
