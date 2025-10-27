import { useState, useEffect } from 'react'

export default function Admin(){
  const [token,setToken]=useState('');
  const [password,setPassword]=useState('');
  const [orders,setOrders]=useState([]);

  async function login(){
    const res = await fetch('/api/admin/login',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({password})});
    const j = await res.json();
    if(j.token){ setToken(j.token); localStorage.setItem('tusi_admin', j.token); alert('ورود موفق'); fetchOrders(j.token); }
    else alert('خطا در ورود');
  }
  async function fetchOrders(t){ const res = await fetch('/api/admin/orders',{headers:{'authorization':'Bearer '+(t||token)}}); const j=await res.json(); setOrders(j.orders||[]); }
  useEffect(()=>{ const t = localStorage.getItem('tusi_admin'); if(t){ setToken(t); fetchOrders(t); } },[]);

  return (
    <div>
      <header className="header"><div className="logo"><img src="/logo.svg" /></div></header>
      <main className="container">
        <h2>پنل مدیریت</h2>
        {!token && (<div><input className="input" placeholder="رمزعبور ادمین" value={password} onChange={e=>setPassword(e.target.value)} /><div style={{marginTop:8}}><button className="btn" onClick={login}>ورود</button></div></div>)}
        {token && (<div><button className="btn" onClick={()=>fetchOrders()}>رفرش سفارشات</button><ul>{orders.map(o=>(<li key={o.id}>#{o.id} — {o.total.toLocaleString()} تومان — وضعیت: {o.status}</li>))}</ul></div>)}
      </main>
    </div>
  )
}