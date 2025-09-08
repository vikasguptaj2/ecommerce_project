import React, {useState} from 'react';
import API from '../api';
import { useNavigate } from 'react-router-dom';

export default function Signup(){
  const [name,setName]=useState('');
  const [email,setEmail]=useState('');
  const [password,setPassword]=useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/signup', { name, email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      nav('/');
    } catch (err) {
      alert('Signup failed');
    }
  };

  return (
    <div className="auth">
      <h2>Signup</h2>
      <form onSubmit={submit}>
        <input required placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
        <input required placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input required placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button>Signup</button>
      </form>
    </div>
  );
}
