// // import React, { useContext } from 'react';
// // import { Link } from 'react-router-dom';
// // import { AuthContext } from '../context/AuthContext';
// // export default function Navbar(){
// //   const { user, logout } = useContext(AuthContext);
// //   return (
// //     <nav style={{display:'flex',gap:12,padding:12}}>
// //       <Link to='/'>Home</Link>
// //       <Link to='/cart'>Cart</Link>
// //       {user ? (
// //         <>
// //           <span>Hello, {user.name}</span>
// //           <button onClick={logout}>Logout</button>
// //         </>
// //       ) : (
// //         <Link to='/login'>Login</Link>
// //       )}
// //       {user?.isAdmin && <Link to='/admin'>Admin</Link>}
// //     </nav>
// //   );
// // }




// // frontend/src/components/Navbar.jsx
// import React, { useContext } from 'react';
// import { Link } from 'react-router-dom';
// import { AuthContext } from '../context/AuthContext';
// import { CartContext } from '../context/CartContext';

// export default function Navbar(){
//   const { user, logout } = useContext(AuthContext);
//   const { cart } = useContext(CartContext);

//   const totalCount = cart.reduce((s, i) => s + i.qty, 0);

//   return (
//     <header style={navStyles.header}>
//       <div style={navStyles.brand}>
//         <Link to="/" style={{ textDecoration: 'none', color: '#111' }}>
//           <h1 style={{ margin: 0 }}>Coastal Maala</h1>
//           <small style={{ color: '#666' }}>Delicacy</small>
//         </Link>
//       </div>

//       <nav style={navStyles.links}>
//         <Link to="/" style={navStyles.link}>Menu</Link>
//         <Link to="/categories" style={navStyles.link}>Categories</Link>
//         <Link to="/cart" style={navStyles.cart}>
//           Cart {totalCount > 0 && <span style={navStyles.cartBadge}>{totalCount}</span>}
//         </Link>

//         {user ? (
//           <>
//             <span style={{ marginLeft: 12 }}>Hi, {user.name}</span>
//             <button onClick={logout} style={navStyles.logout}>Logout</button>
//             {user.isAdmin && <Link to="/admin" style={navStyles.admin}>Admin</Link>}
//           </>
//         ) : (
//           <>
//             <Link to="/login" style={navStyles.link}>Login</Link>
//             <Link to="/register" style={navStyles.cta}>Signup</Link>
//           </>
//         )}
//       </nav>
//     </header>
//   );
// }

// const navStyles = {
//   header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 20px', borderBottom: '1px solid #eee', background: '#fff', position: 'sticky', top: 0, zIndex: 1000 },
//   brand: { display: 'flex', alignItems: 'center', gap: 8 },
//   links: { display: 'flex', alignItems: 'center', gap: 12 },
//   link: { textDecoration: 'none', color: '#333' },
//   cta: { padding: '8px 12px', background: '#0ea5a4', color: '#fff', borderRadius: 8, textDecoration: 'none' },
//   cart: { textDecoration: 'none', color: '#333', position: 'relative' },
//   cartBadge: { background: '#ef4444', color: '#fff', borderRadius: '999px', padding: '2px 8px', marginLeft: 8, fontSize: 12 },
//   logout: { marginLeft: 12, background: '#eee', border: 'none', padding: '6px 10px', borderRadius: 6, cursor: 'pointer' },
//   admin: { marginLeft: 12, padding: '6px 10px', background: '#111827', color: '#fff', borderRadius: 6, textDecoration: 'none' }
// };




// src/components/Navbar.jsx
import React, { useContext } from 'react';
import styles from './Navbar.module.css';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from './context/CartContext';
import { FiShoppingCart, FiLogIn, FiLogOut } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Navbar(){
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const count = cart.reduce((s,i)=> s + i.qty, 0);

  return (
    <motion.header initial={{ y:-20, opacity:0 }} animate={{ y:0, opacity:1 }} className={styles.header}>
      <div className={styles.brand}>
        <Link to="/" className={styles.logo}>Coastal <span>Maala</span></Link>
        <span className={styles.tag}>Delicacy</span>
      </div>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>Menu</Link>
        <Link to="/menu" className={styles.link}>All Dishes</Link>
        <Link to="/cart" className={styles.cart}>
          <FiShoppingCart size={18}/> <span className={styles.count}>{count || ''}</span>
        </Link>

        {user ? (
          <>
            <div className={styles.user}>Hi, {user.name}</div>
            <button className={styles.btn} onClick={logout}><FiLogOut/> Logout</button>
          </>
        ):(
          <Link to="/login" className={styles.btn}><FiLogIn/> Login</Link>
        )}
      </nav>
    </motion.header>
  );
}
