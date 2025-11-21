// import React, { useEffect, useState } from 'react';
// import api from '../api/axios';
// import FoodCard from '../components/FoodCard';

// export default function Home(){
//   const [categories, setCategories] = useState([]);
//   const [items, setItems] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState(null);
//   const [isVeg, setIsVeg] = useState(null);
//   const [cart, setCart] = useState(JSON.parse(localStorage.getItem('cart')||'[]'));

//   useEffect(()=>{ api.get('/food/categories').then(r => setCategories(r.data)); },[]);
//   useEffect(()=>{
//     const params = new URLSearchParams();
//     if(selectedCategory) params.append('category', selectedCategory);
//     if(isVeg !== null) params.append('isVeg', isVeg);
//     api.get(`/food?${params.toString()}`).then(r=> setItems(r.data));
//   },[selectedCategory,isVeg]);

//   useEffect(()=>{ localStorage.setItem('cart', JSON.stringify(cart)); },[cart]);

//   const addToCart = (item) => {
//     setCart(prev => {
//       const found = prev.find(p => p.food === item._id);
//       if(found) return prev.map(p => p.food === item._id ? { ...p, qty: p.qty+1 } : p);
//       return [...prev, { food: item._id, name: item.name, price: item.price, qty: 1 }];
//     })
//   }

//   return (
//     <div style={{padding:16}}>
//       <div style={{display:'flex',gap:8}}>
//         {categories.map(c=> <button key={c._id} onClick={()=>setSelectedCategory(c._id)}>{c.name}</button>)}
//       </div>
//       <div style={{marginTop:12}}>
//         <label><input type='radio' checked={isVeg===null} onChange={()=>setIsVeg(null)} /> All</label>
//         <label style={{marginLeft:8}}><input type='radio' checked={isVeg===true} onChange={()=>setIsVeg(true)} /> Veg</label>
//         <label style={{marginLeft:8}}><input type='radio' checked={isVeg===false} onChange={()=>setIsVeg(false)} /> Non-Veg</label>
//       </div>

//       <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:12,marginTop:12}}>
//         {items.map(it => <FoodCard key={it._id} item={it} onAdd={addToCart} />)}
//       </div>
//     </div>
//   );
// }





// src/pages/Home.jsx
import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import FoodCard from '../components/FoodCard';
import SubscriberBanner from '../components/SubscriberBanner';
import Loader from '../components/Loader';
import { CartContext } from './context/CartContext';
import { useCart } from "../context/CartContext";


export default function Home(){
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useContext(CartContext);

  useEffect(()=>{
    let mounted = true;
    api.get('/food').then(r=>{
      if(mounted) setItems(r.data);
    }).catch(()=>{}).finally(()=> mounted && setLoading(false));
    return ()=> mounted = false;
  },[]);

  if(loading) return <Loader/>;

  return (
    <div style={{padding:20}}>
      <header style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:20}}>
        <div>
          <h1 style={{margin:0,fontSize:28}}>Today's Specials</h1>
          <p style={{color:'#6b7280'}}>Freshly prepared & delivered hot</p>
        </div>
        <div style={{maxWidth:420}}>
          <img src="/mnt/data/52a6a8ad-b47d-491b-894a-1b00d9360199.png" alt="hero" style={{width:'100%',borderRadius:12,objectFit:'cover'}}/>
        </div>
      </header>

      <section style={{marginTop:18,display:'grid',gridTemplateColumns:'repeat(auto-fill, minmax(260px,1fr))',gap:18}}>
        {items.map(it => <FoodCard key={it._id} item={it} onAdd={addItem} />)}
      </section>

      <SubscriberBanner />
    </div>
  );
}
