import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Cart from './pages/Cart';
import './styles.css';

function App(){
  const user = JSON.parse(localStorage.getItem('user')||'null');
  return (
    <BrowserRouter>
      <header className="nav">
        <Link to="/" className="brand">Shoply</Link>
        <nav>
          <Link to="/cart">Cart</Link>
          {user ? <span className="muted">Hi, {user.name}</span> : <Link to="/login">Login</Link>}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/login" element={<Login/>} />
        <Route path="/signup" element={<Signup/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </BrowserRouter>
  )
}

createRoot(document.getElementById('root')).render(<App />);
