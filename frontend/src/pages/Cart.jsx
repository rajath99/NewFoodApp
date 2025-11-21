// import React, { useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// export default function Cart(){
//   const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));
//   const nav = useNavigate();
//   useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(cart)); },[cart]);
//   const total = cart.reduce((s,i)=> s + i.price*i.qty,0);
//   return (
//     <div style={{padding:16}}>
//       <h3>Cart</h3>
//       {cart.map(item=> (
//         <div key={item.food} style={{display:'flex',justifyContent:'space-between'}}>
//           <div>{item.name} x {item.qty}</div>
//           <div>₹ {item.price*item.qty}</div>
//         </div>
//       ))}
//       <div style={{marginTop:12}}>Total: ₹ {total}</div>
//       <button onClick={()=> nav('/checkout')}>Proceed to Checkout</button>
//     </div>
//   )
// }





// src/pages/Cart.jsx
import React, { useContext } from 'react';
import { CartContext } from './context/CartContext';
import { useCart } from "../context/CartContext";

import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Cart(){
  const { cart, updateQty, removeItem, clear, total } = useContext(CartContext);
  const nav = useNavigate();

  const placeOrder = async () => {
    if(cart.length === 0) return alert('Cart empty');
    const items = cart.map(c=> ({ food: c.food, qty: c.qty, price: c.price }));
    try{
      await api.post('/orders', { items, total, address: 'Test address', paymentMethod: 'COD' });
      alert('Order placed');
      clear();
      nav('/');
    }catch(e){ alert('Order failed'); }
  };

  return (
    <div style={{padding:20,maxWidth:900,margin:'0 auto'}}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? <p>Your cart is empty.</p> : (
        <>
          <div style={{display:'grid',gap:12}}>
            {cart.map(i=> (
              <div key={i.food} style={{display:'flex',alignItems:'center',gap:12,background:'#fff',padding:12,borderRadius:8}}>
                <img src={i.image || '/mnt/data/52a6a8ad-b47d-491b-894a-1b00d9360199.png'} style={{width:80,height:80,objectFit:'cover',borderRadius:8}} />
                <div style={{flex:1}}>
                  <div style={{fontWeight:700}}>{i.name}</div>
                  <div style={{color:'#6b7280'}}>₹ {i.price} x {i.qty} = ₹ {i.price * i.qty}</div>
                  <div style={{marginTop:8}}>
                    <button onClick={()=> updateQty(i.food, Math.max(1, i.qty -1))}>-</button>
                    <span style={{padding:'0 8px'}}>{i.qty}</span>
                    <button onClick={()=> updateQty(i.food, i.qty + 1)}>+</button>
                    <button onClick={()=> removeItem(i.food)} style={{marginLeft:12,color:'red'}}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{marginTop:16,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div style={{fontWeight:800}}>Total: ₹ {total}</div>
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=> clear() } style={{background:'#ef4444',color:'#fff',padding:'8px 12px',borderRadius:8}}>Clear</button>
              <button onClick={placeOrder} style={{background:'#0ea5a4',color:'#fff',padding:'8px 12px',borderRadius:8}}>Place Order</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
