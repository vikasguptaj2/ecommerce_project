import React, {useEffect, useState} from 'react';
import API from '../api';

export default function Cart(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const res = await API.get('/cart');
        setItems(res.data.map(c=>({ id: c.product._id, title: c.product.title, price: c.product.price, qty: c.qty })));
      } catch (err) {
        console.error(err);
      }
    } else {
      const local = JSON.parse(localStorage.getItem('cart')||'[]');
 
      const proms = local.map(async c => {
        const r = await API.get('/products/' + c.product);
        return { id: r.data._id, title: r.data.title, price: r.data.price, qty: c.qty };
      });
      const results = await Promise.allSettled(proms);
      setItems(results.filter(r=>r.status==='fulfilled').map(r=>r.value));
    }
    setLoading(false);
  };

  useEffect(()=>{ fetchCart(); }, []);

  const remove = async (id) => {
    const token = localStorage.getItem('token');
    if (token) {
      await API.post('/cart/remove', { productId: id });
      fetchCart();
    } else {
      const local = JSON.parse(localStorage.getItem('cart')||'[]').filter(c=>c.product!==id);
      localStorage.setItem('cart', JSON.stringify(local));
      fetchCart();
    }
  };

  if (loading) return <p>Loading...</p>;
  return (
    <div className="container">
      <h2>Your Cart</h2>
      {items.length===0 && <p>No items</p>}
      <div className="cart-list">
        {items.map(it=>(
          <div className="cart-item" key={it.id}>
            <div>
              <strong>{it.title}</strong>
              <div className="muted">Qty: {it.qty}</div>
            </div>
            <div>
              <div>₹{it.price}</div>
              <button onClick={()=>remove(it.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

