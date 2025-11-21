// src/pages/Menu.jsx
import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import FoodCard from '../components/FoodCard';
import { CartContext } from './context/CartContext';
import Loader from '../components/Loader';

export default function Menu(){
  const [items, setItems] = useState([]);
  const [loading,setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(()=>{
    api.get('/food').then(r=> setItems(r.data)).finally(()=>setLoading(false));
  },[]);

  if(loading) return <Loader/>;

  return (
    <div style={{padding:20}}>
      <h2>All Dishes</h2>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))',gap:18,marginTop:12}}>
        {items.map(i=> <FoodCard key={i._id} item={i} onAdd={addItem} />)}
      </div>
    </div>
  );
}
