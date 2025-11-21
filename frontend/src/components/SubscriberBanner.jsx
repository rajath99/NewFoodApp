// // import React, { useState } from 'react';
// // export default function SubscriberBanner(){
// //   const [email,setEmail] = useState('');
// //   const submit = ()=>{ alert('Subscribed: ' + email); setEmail(''); };
// //   return (
// //     <div style={{background:'#f8f8f8',padding:12,display:'flex',gap:8,alignItems:'center'}}>
// //       <div>Subscribe for offers:</div>
// //       <input value={email} onChange={e=>setEmail(e.target.value)} placeholder='you@example.com' />
// //       <button onClick={submit}>Subscribe</button>
// //     </div>
// //   );
// // }



// // frontend/src/components/SubscriberBanner.jsx
// import React, { useState } from 'react';
// import api from '../api/axios';

// export default function SubscriberBanner(){
//   const [email, setEmail] = useState('');
//   const [ok, setOk] = useState(null);

//   const submit = async () => {
//     if (!email) return;
//     try {
//       // backend can accept /api/subscribe (optional)
//       // await api.post('/subscribe', { email });
//       setOk(true);
//       setEmail('');
//     } catch (e) {
//       setOk(false);
//     }
//   };

//   return (
//     <div style={bannerStyle.wrap}>
//       <div style={bannerStyle.text}>Subscribe for 10% off your first order</div>
//       <div style={bannerStyle.form}>
//         <input value={email} placeholder="your@email.com"
//           onChange={e=>setEmail(e.target.value)} style={bannerStyle.input}/>
//         <button onClick={submit} style={bannerStyle.button}>Subscribe</button>
//       </div>
//       {ok===true && <div style={{ marginLeft: 12, color: 'green' }}>Thanks! Check your inbox.</div>}
//       {ok===false && <div style={{ marginLeft: 12, color: 'red' }}>Oops — try again.</div>}
//     </div>
//   );
// }

// const bannerStyle = {
//   wrap: { display: 'flex', alignItems: 'center', gap: 12, padding: 12, background: 'linear-gradient(90deg,#f0fff4,#fff)', borderRadius: 8, margin: 12 },
//   text: { fontWeight: 700 },
//   form: { display: 'flex', gap: 8, alignItems: 'center' },
//   input: { padding: 8, borderRadius: 8, border: '1px solid #ddd' },
//   button: { padding: '8px 12px', borderRadius: 8, background: '#0ea5a4', color: '#fff', border: 'none' }
// };




// src/components/SubscriberBanner.jsx
import React, { useState } from 'react';
import styles from './SubscriberBanner.module.css';
import { motion } from 'framer-motion';

export default function SubscriberBanner(){
  const [email,setEmail] = useState('');
  const [ok,setOk] = useState(null);

  const submit = () => {
    if(!email) return setOk(false);
    setOk(true);
    setEmail('');
  };

  return (
    <motion.div initial={{opacity:0, y:10}} animate={{opacity:1, y:0}} className={styles.wrap}>
      <div className={styles.left}><strong>Subscribe</strong> for exclusive deals</div>
      <div className={styles.form}>
        <input value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className={styles.input}/>
        <button onClick={submit} className={styles.btn}>Join</button>
      </div>
      {ok===true && <div className={styles.ok}>Thanks! ✅</div>}
      {ok===false && <div className={styles.err}>Enter email</div>}
    </motion.div>
  );
}
