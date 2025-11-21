import React, { useEffect, useState } from 'react';
import api from '../api/axios';

export default function AdminPanel(){
  const [users,setUsers] = useState([]);
  useEffect(()=>{ api.get('/admin/users').then(r=> setUsers(r.data)).catch(()=>{}); },[]);
  return (
    <div style={{padding:16}}>
      <h3>Admin Panel</h3>
      <h4>Users</h4>
      {users.map(u=> <div key={u._id}>{u.name} - {u.email}</div>)}
    </div>
  )
}
