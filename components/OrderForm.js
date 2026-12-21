'use client';
import { useState } from 'react';

export default function OrderForm({ product }) {
  const [state, setState] = useState('');
  async function submit(e) {
    e.preventDefault();
    setState('sending');
    const f = new FormData(e.target);
    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        customerName: f.get('customerName'),
        phone: f.get('phone'),
        address: f.get('address'),
        quantity: Number(f.get('quantity') || 1),
        note: f.get('note') || '',
        productId: product.id > 0 ? product.id : null,
        productName: product.name,
      }),
    });
    setState(res.ok ? 'ok' : 'err');
    if (res.ok) e.target.reset();
  }
  return (
    <form className="order" onSubmit={submit}>
      <h3 style={{ margin: 0 }}>অর্ডার ফর্ম</h3>
      {product.price ? (
        <p style={{ margin: 0, fontWeight: 700 }}>
          {product.name} — ৳{Number(product.price).toLocaleString('bn-BD')}
        </p>
      ) : null}
      <input name="customerName" required placeholder="আপনার নাম" />
      <input name="phone" required placeholder="মোবাইল নম্বর" />
      <textarea name="address" required placeholder="সম্পূর্ণ ঠিকানা" rows={2} />
      <label>
        পরিমাণ
        <input name="quantity" type="number" min="1" max="100" defaultValue="1" />
      </label>
      <input name="note" placeholder="বিশেষ নির্দেশনা (যদি থাকে)" />
      <button className="btn btn-orange" disabled={state === 'sending'}>
        {state === 'sending' ? 'পাঠানো হচ্ছে…' : 'অর্ডার করুন'}
      </button>
      {state === 'ok' && <div className="ok">ধন্যবাদ! আপনার অর্ডার পৌঁছেছে, আমরা শীঘ্রই ফোনে যোগাযোগ করব।</div>}
      {state === 'err' && <div className="err">দুঃখিত, অর্ডার পাঠানো যায়নি। ইনবক্সে মেসেজ করুন।</div>}
    </form>
  );
}
