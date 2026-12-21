'use client';
import { useState } from 'react';

export default function Login() {
  const [err, setErr] = useState('');
  async function submit(e) {
    e.preventDefault();
    const password = new FormData(e.target).get('password');
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) window.location.href = '/admin';
    else setErr('পাসওয়ার্ড ভুল। আবার চেষ্টা করুন।');
  }
  return (
    <div style={{ maxWidth: 380, margin: '60px auto' }}>
      <h1>অ্যাডমিন লগইন</h1>
      <form className="order" onSubmit={submit}>
        <input name="password" type="password" required placeholder="অ্যাডমিন পাসওয়ার্ড" />
        <button className="btn btn-orange">লগইন</button>
        {err && <div className="err">{err}</div>}
      </form>
    </div>
  );
}
