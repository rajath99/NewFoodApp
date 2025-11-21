// // frontend/src/components/FoodCard.jsx
// import React, { useState } from 'react';

// export default function FoodCard({ item, onAdd }) {
//   const [open, setOpen] = useState(false);

//   return (
//     <>
//       <div style={styles.card} onClick={() => setOpen(true)} role="button">
//         <div style={styles.imgWrap}>
//           <img
//             src={item.image || '/placeholder.png'}
//             alt={item.name}
//             style={styles.image}
//             onError={(e) => { e.currentTarget.src = '/placeholder.png'; }}
//           />
//           <div style={item.isVeg ? styles.vegBadge : styles.nonVegBadge}>
//             {item.isVeg ? 'Veg' : 'Non-Veg'}
//           </div>
//         </div>

//         <div style={styles.body}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
//             <h4 style={styles.title}>{item.name}</h4>
//             <div style={styles.price}>₹ {item.price}</div>
//           </div>
//           <p style={styles.desc}>{item.description?.slice(0, 80)}</p>

//           <div style={styles.cardFooter}>
//             <div style={styles.rating}>⭐ {item.rating ?? '—'}</div>
//             <button style={styles.addBtn} onClick={(e) => { e.stopPropagation(); onAdd(item); }}>
//               Add
//             </button>
//           </div>
//         </div>
//       </div>

//       {open && (
//         <div style={styles.modalOverlay} onClick={() => setOpen(false)}>
//           <div style={styles.modal} onClick={(e)=>e.stopPropagation()}>
//             <img src={item.image || '/placeholder.png'} alt={item.name} style={styles.modalImg} />
//             <div style={{ padding: 16 }}>
//               <h2>{item.name} <small style={{ color: '#666' }}>{item.isVeg ? ' (Veg)' : ' (Non-Veg)'}</small></h2>
//               <p style={{ color: '#444' }}>{item.description}</p>
//               <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 12 }}>
//                 <div style={{ fontSize: 20, fontWeight: 700 }}>₹ {item.price}</div>
//                 <div style={{ display: 'flex', gap: 8 }}>
//                   <button onClick={() => { onAdd(item); setOpen(false); }} style={styles.addBtn}>Add to cart</button>
//                   <button onClick={() => setOpen(false)} style={styles.secondaryBtn}>Close</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// }

// const styles = {
//   card: {
//     borderRadius: 12,
//     overflow: 'hidden',
//     boxShadow: '0 6px 18px rgba(15,15,15,0.08)',
//     cursor: 'pointer',
//     background: '#fff',
//     display: 'flex',
//     flexDirection: 'column'
//   },
//   imgWrap: { position: 'relative', width: '100%', height: 160, overflow: 'hidden' },
//   image: { width: '100%', height: '100%', objectFit: 'cover', display: 'block' },
//   vegBadge: { position: 'absolute', left: 12, top: 12, background: '#d4f7dc', padding: '6px 8px', borderRadius: 6, fontWeight: 700 },
//   nonVegBadge: { position: 'absolute', left: 12, top: 12, background: '#ffdede', padding: '6px 8px', borderRadius: 6, fontWeight: 700 },
//   body: { padding: 12 },
//   title: { margin: 0, fontSize: 16 },
//   price: { color: '#111', fontWeight: 700 },
//   desc: { color: '#666', marginTop: 6, fontSize: 14 },
//   cardFooter: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
//   rating: { color: '#ff9900', fontWeight: 700 },
//   addBtn: { background: '#0ea5a4', color: '#fff', border: 'none', padding: '8px 12px', borderRadius: 8, cursor: 'pointer' },
//   secondaryBtn: { background: '#eee', border: 'none', padding: '8px 12px', borderRadius: 8, cursor: 'pointer' },
//   modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.45)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1200 },
//   modal: { width: 'min(960px, 95%)', borderRadius: 12, background: '#fff', overflow: 'hidden', display: 'flex' },
//   modalImg: { width: 320, height: 320, objectFit: 'cover' }
// };



// src/components/FoodCard.jsx
import React from 'react';
import styles from './FoodCard.module.css';
import { motion } from 'framer-motion';

export default function FoodCard({ item, onAdd }){
  return (
    <motion.article whileHover={{ scale: 1.02 }} className={styles.card}>
      <div className={styles.imgWrap}>
        <img src={item.image || '/mnt/data/52a6a8ad-b47d-491b-894a-1b00d9360199.png'} alt={item.name} className={styles.img}/>
        <div className={item.isVeg ? styles.veg : styles.nonveg}>{ item.isVeg ? 'Veg' : 'Non-Veg' }</div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{item.name}</h3>
        <p className={styles.desc}>{item.description?.slice(0,90)}</p>
        <div className={styles.row}>
          <div className={styles.price}>₹ {item.price}</div>
          <button onClick={()=> onAdd(item)} className={styles.add}>Add</button>
        </div>
      </div>
    </motion.article>
  );
}

