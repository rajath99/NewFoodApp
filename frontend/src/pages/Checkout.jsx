import React, { useState } from 'react';
import api from '../api/axios';
import { useNavigate } from 'react-router-dom';

export default function Checkout(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const [address,setAddress] = useState('');
  const [paymentMethod,setPaymentMethod] = useState('COD');
  const nav = useNavigate();
  const total = cart.reduce((s,i)=> s + i.price*i.qty,0);
  const submit = async ()=>{
    try{
      await api.post('/orders',{ items: cart.map(c=> ({ food: c.food, qty: c.qty, price: c.price })), total, address, paymentMethod });
      localStorage.removeItem('cart');
      alert('Order placed');
      nav('/');
    }catch(err){ alert(err?.response?.data?.msg || 'Order failed'); }
  }
  return (
    <div style={{padding:16}}>
      <h3>Checkout</h3>
      <div>Total: ₹ {total}</div>
      <textarea value={address} onChange={e=>setAddress(e.target.value)} placeholder='Delivery address' />
      <div>
        <label><input type='radio' checked={paymentMethod==='COD'} onChange={()=>setPaymentMethod('COD')} /> COD</label>
        <label style={{marginLeft:8}}><input type='radio' checked={paymentMethod==='UPI'} onChange={()=>setPaymentMethod('UPI')} /> UPI</label>
        <label style={{marginLeft:8}}><input type='radio' checked={paymentMethod==='Card'} onChange={()=>setPaymentMethod('Card')} /> Card</label>
      </div>
      <button onClick={submit}>Place order</button>
    </div>
  )
}
