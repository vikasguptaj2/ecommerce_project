
import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [priceMax, setPriceMax] = useState('');

  const fetch = async () => {
    try {
      const q = new URLSearchParams();
      if (category) q.set('category', category);
      if (search) q.set('search', search);
      if (priceMax) q.set('priceMax', priceMax);

      const res = await API.get('/products?' + q.toString());
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error(err);
      setProducts([]);
    }
  };

  useEffect(() => { fetch(); }, []);

  const addToCart = async (id) => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        await API.post(
          '/cart/add',
          { productId: id, qty: 1 },
          { headers: { Authorization: `Bearer ${token}` } }   // ✅ FIX
        );
        alert('Added to cart (server-side).');
      } catch (err) {
        console.error(err);
        alert('Failed to add to cart. Please login again.');
      }
    } else {

      const cart = JSON.parse(localStorage.getItem('cart') || '[]');
      const idx = cart.findIndex(c => c.product === id);
      if (idx > -1) cart[idx].qty++;
      else cart.push({ product: id, qty: 1 });
      localStorage.setItem('cart', JSON.stringify(cart));
      alert('Added to cart (local).');
    }
  };

  return (
    <>
      <aside className="filters">
        <div className="filter-row">
          <h3>Filters</h3>
          <input placeholder="Search" value={search} onChange={e => setSearch(e.target.value)} />
          <input placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
          <input placeholder="Max price" value={priceMax} onChange={e => setPriceMax(e.target.value)} type="number" />
          <button onClick={fetch}>Apply</button>
        </div>
      </aside>
      
      <div className="container">
        <main className="grid">
          {Array.isArray(products) && products.map(p => (
            <div className="card" key={p._id || p.id}>
              <img src={p.image || 'https://via.placeholder.com/150'} alt={p.title} />
              <h4>{p.title}</h4>
              <p>₹{p.price}</p>
              <p className="muted">{p.category}</p>
              <button onClick={() => addToCart(p._id || p.id)}>Add to cart</button>
            </div>
          ))}
        </main>
      </div>
    </>
  );
}
