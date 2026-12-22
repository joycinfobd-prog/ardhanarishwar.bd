'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { resolveImage } from '../lib/image-url';
import { formatPrice } from '../lib/format';

const api = async (url, method = 'GET', body) => {
  const res = await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (data === null) throw new Error('সেশন শেষ হয়ে গেছে — আবার লগইন করুন');
  if (!res.ok) throw new Error(data.error ? JSON.stringify(data.error) : 'Error');
  return data;
};

export function ProductsList() {
  const [rows, setRows] = useState(null);
  const [err, setErr] = useState('');
  const load = () => api('/api/admin/products').then((d) => setRows(Array.isArray(d) ? d : [])).catch((e) => setErr(String(e)));
  useEffect(() => { load(); }, []);
  if (err) return <div className="err">ডেটাবেস যুক্ত হয়নি বা ত্রুটি: {err}</div>;
  if (!rows) return <p>লোড হচ্ছে…</p>;
  return (
    <>
      <h1>পণ্য ({rows.length})</h1>
      <p><Link className="btn btn-gold" href="/admin/products/new">+ নতুন পণ্য</Link></p>
      <table>
        <thead><tr><th>ছবি</th><th>নাম</th><th>ক্যাটাগরি</th><th>দাম</th><th>স্টক</th><th></th></tr></thead>
        <tbody>
          {rows.map((p) => (
            <tr key={p.id}>
              <td>{p.imageUrl && <img src={resolveImage(p.imageUrl)} alt="" width="46" height="46" style={{ objectFit: 'cover', borderRadius: 8 }} />}</td>
              <td>{p.name}{p.featured ? ' ★' : ''}{!p.active ? ' (বন্ধ)' : ''}</td>
              <td>{p.category?.name || '—'}</td>
              <td>{p.price ? `৳${p.price}${p.comparePrice ? ` (আগের দাম ৳${p.comparePrice})` : ''}` : 'ইনবক্স'}</td>
              <td>{p.stockQty === 0 ? 'শেষ' : p.stockQty > 0 ? `${Number(p.stockQty).toLocaleString('bn-BD')}টি` : 'সীমা নেই'}</td>
              <td style={{ whiteSpace: 'nowrap' }}>
                <Link href={`/admin/products/${p.id}`}>এডিট</Link>{' '}
                <button onClick={async () => { if (confirm('মুছে ফেলবেন?')) { await api(`/api/admin/products/${p.id}`, 'DELETE'); load(); } }}>মুছুন</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

const FIELDS = [
  ['name', 'নাম *'], ['slug', 'Slug (ইংরেজি, যেমন 5mukhi) *'], ['mukhi', 'মুখী (১–১৩ / গণেশ / গৌরীশংকর)'],
  ['origin', 'উৎস (নেপাল / ইন্দোনেশিয়া)'], ['size', 'সাইজ'], ['deity', 'দেবতা'], ['graha', 'গ্রহ'],
  ['mantra', 'বীজ মন্ত্র'], ['imageUrl', 'ছবির URL (বা নিচে আপলোড করুন)'],
];
const AREAS = [
  ['description', 'বিবরণ'], ['whoCanUse', 'কারা ব্যবহার করতে পারবেন (প্রতি লাইনে একটি)'],
  ['benefits', 'উপকারিতা (প্রতি লাইনে একটি)'], ['wearingRules', 'ব্যবহারের নিয়ম (প্রতি লাইনে একটি)'],
];

export function ProductForm({ id }) {
  const [cats, setCats] = useState([]);
  const [form, setForm] = useState({
    name: '', slug: '', categoryId: null, mukhi: '', origin: 'নেপাল', size: '', price: '', comparePrice: '',
    stockQty: '', featured: false, imageUrl: '', description: '', benefits: '', whoCanUse: '',
    wearingRules: '', deity: '', graha: '', mantra: '', sortOrder: 0, active: true,
  });
  const [msg, setMsg] = useState('');
  useEffect(() => {
    api('/api/admin/categories').then((d) => setCats(Array.isArray(d) ? d : [])).catch(() => {});
    if (id) api(`/api/admin/products/${id}`).then((p) => setForm({ ...p, price: p.price ?? '', comparePrice: p.comparePrice ?? '', stockQty: p.stockQty > 0 || p.stockQty === 0 ? p.stockQty : '' })).catch((e) => setMsg(String(e)));
  }, [id]);
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  async function upload(e) {
    const file = e.target.files[0];
    if (!file) return;
    const fd = new FormData();
    fd.append('file', file);
    const res = await fetch('/api/admin/upload', { method: 'POST', body: fd });
    const data = await res.json().catch(() => ({}));
    if (res.ok) { set('imageUrl', data.url); setMsg('ছবি আপলোড হয়েছে।'); }
    else setMsg(data.error || 'আপলোড হয়নি। ছবির URL বসান।');
  }

  async function submit(e) {
    e.preventDefault();
    const body = {
      ...form,
      categoryId: form.categoryId ? Number(form.categoryId) : null,
      price: form.price === '' || form.price === null ? null : Number(form.price),
      comparePrice: form.comparePrice === '' || form.comparePrice === null || form.comparePrice === undefined ? null : Number(form.comparePrice),
      sortOrder: Number(form.sortOrder || 0),
      stockQty: form.stockQty === '' || form.stockQty === null || form.stockQty === undefined ? -1 : Number(form.stockQty),
    };
    delete body.id; delete body.category; delete body.createdAt; delete body.updatedAt; delete body.stock;
    try {
      if (id) await api(`/api/admin/products/${id}`, 'PUT', body);
      else await api('/api/admin/products', 'POST', body);
      setMsg('সেভ হয়েছে ✔');
      if (!id) setTimeout(() => (window.location.href = '/admin/products'), 600);
    } catch (err) {
      setMsg('ত্রুটি: ' + err.message);
    }
  }

  return (
    <>
      <h1>{id ? 'পণ্য এডিট' : 'নতুন পণ্য'}</h1>
      {msg && <div className="ok" style={{ marginBottom: 12 }}>{msg}</div>}
      <form className="grid-form" onSubmit={submit}>
        {FIELDS.map(([k, label]) => (
          <label key={k}>{label}<input value={form[k] ?? ''} onChange={(e) => set(k, e.target.value)} required={k === 'name' || k === 'slug'} /></label>
        ))}
        <label>ক্যাটাগরি
          <select value={form.categoryId ?? ''} onChange={(e) => set('categoryId', e.target.value || null)}>
            <option value="">— বেছে নিন —</option>
            {cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        <label>দাম (টাকা) — খালি রাখলে "দাম জানতে ইনবক্স করুন" দেখাবে
          <input type="number" min="0" value={form.price} onChange={(e) => set('price', e.target.value)} />
        </label>
        <label>আগের দাম / কাটা দাম (টাকা) — ছাড় দেখাতে, খালি রাখলে দেখাবে না
          <input type="number" min="0" value={form.comparePrice} onChange={(e) => set('comparePrice', e.target.value)} />
        </label>
        <label>স্টক পরিমাণ (কয়টি আছে) — খালি রাখলে সীমা নেই, ০ দিলে স্টক শেষ
          <input type="number" min="0" value={form.stockQty} onChange={(e) => set('stockQty', e.target.value)} placeholder="যেমন ১০" />
        </label>
        <label>ক্রম (sort order)<input type="number" value={form.sortOrder} onChange={(e) => set('sortOrder', e.target.value)} /></label>
        <label>ছবি আপলোড (Blob স্টোরেজ থাকলে)<input type="file" accept="image/*" onChange={upload} /></label>
        {form.imageUrl && <img src={resolveImage(form.imageUrl)} alt="" style={{ width: 140, borderRadius: 10 }} />}
        {AREAS.map(([k, label]) => (
          <label key={k} style={{ gridColumn: '1 / -1' }}>{label}
            <textarea rows={4} value={form[k] ?? ''} onChange={(e) => set(k, e.target.value)} />
          </label>
        ))}
        <label><span><input type="checkbox" checked={form.featured} onChange={(e) => set('featured', e.target.checked)} /> জনপ্রিয় (হোমে দেখাবে)</span></label>
        <label><span><input type="checkbox" checked={form.active} onChange={(e) => set('active', e.target.checked)} /> ওয়েবসাইটে চালু</span></label>
        <button className="btn btn-orange">সেভ করুন</button>
      </form>
    </>
  );
}

export function CategoriesAdmin() {
  const [rows, setRows] = useState([]);
  const [form, setForm] = useState({ name: '', slug: '', sortOrder: 0 });
  const [msg, setMsg] = useState('');
  const load = () => api('/api/admin/categories').then((d) => setRows(Array.isArray(d) ? d : [])).catch((e) => setMsg(String(e)));
  useEffect(() => { load(); }, []);
  return (
    <>
      <h1>ক্যাটাগরি</h1>
      {msg && <div className="err">{msg}</div>}
      <table>
        <thead><tr><th>নাম</th><th>Slug</th><th>ক্রম</th><th></th></tr></thead>
        <tbody>
          {rows.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td><td>{c.slug}</td><td>{c.sortOrder}</td>
              <td><button onClick={async () => { if (confirm('মুছে ফেলবেন?')) { await api(`/api/admin/categories/${c.id}`, 'DELETE'); load(); } }}>মুছুন</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>নতুন ক্যাটাগরি</h3>
      <form className="grid-form" onSubmit={async (e) => { e.preventDefault(); try { await api('/api/admin/categories', 'POST', { ...form, sortOrder: Number(form.sortOrder) }); setForm({ name: '', slug: '', sortOrder: 0 }); load(); } catch (err) { setMsg(err.message); } }}>
        <label>নাম<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Slug (ইংরেজি)<input required value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} /></label>
        <label>ক্রম<input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: e.target.value })} /></label>
        <button className="btn btn-orange">যোগ করুন</button>
      </form>
    </>
  );
}

const STATUS = { new: 'নতুন', confirmed: 'নিশ্চিত', delivered: 'ডেলিভারি হয়েছে', cancelled: 'বাতিল' };

function OrderRow({ o, reload }) {
  const [amount, setAmount] = useState(o.amount ?? 0);
  const [delivery, setDelivery] = useState(o.deliveryCharge ?? 0);
  const [msg, setMsg] = useState('');
  const total = (Number(amount) || 0) + (Number(delivery) || 0);
  async function save() {
    try {
      await api(`/api/admin/orders/${o.id}`, 'PATCH', {
        amount: Math.max(0, Math.round(Number(amount) || 0)),
        deliveryCharge: Math.max(0, Math.round(Number(delivery) || 0)),
      });
      setMsg('সেভ হয়েছে ✔');
      reload();
    } catch (e) {
      setMsg('ত্রুটি: ' + e.message);
    }
  }
  return (
    <tr>
      <td>{new Date(o.createdAt).toLocaleString('bn-BD')}</td>
      <td>{o.customerName}<br />{o.phone}</td>
      <td>{o.productName} × {o.quantity}{o.note ? <><br /><small>{o.note}</small></> : null}</td>
      <td>{o.address}</td>
      <td style={{ whiteSpace: 'nowrap' }}>
        <label><small>পণ্যের টাকা</small><br />
          <input type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} style={{ width: 90 }} />
        </label><br />
        <label><small>ডেলিভারি চার্জ</small><br />
          <input type="number" min="0" value={delivery} onChange={(e) => setDelivery(e.target.value)} style={{ width: 90 }} />
        </label><br />
        <b>মোট {formatPrice(total)}</b><br />
        <button onClick={save}>সেভ</button>
        {msg && <><br /><small>{msg}</small></>}
      </td>
      <td>
        <select value={o.status} onChange={async (e) => { await api(`/api/admin/orders/${o.id}`, 'PATCH', { status: e.target.value }); reload(); }}>
          {Object.entries(STATUS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      </td>
    </tr>
  );
}

export function OrdersAdmin() {
  const [rows, setRows] = useState(null);
  const load = () => api('/api/admin/orders').then((d) => setRows(Array.isArray(d) ? d : [])).catch(() => setRows([]));
  useEffect(() => { load(); }, []);
  if (!rows) return <p>লোড হচ্ছে…</p>;
  const pending = rows.filter((o) => o.status !== 'cancelled' && o.status !== 'delivered')
    .reduce((s, o) => s + (o.amount || 0) + (o.deliveryCharge || 0), 0);
  return (
    <>
      <h1>অর্ডার ({rows.length})</h1>
      <p>পেন্ডিং টাকা: <b>{formatPrice(pending)}</b> <small>(ডেলিভারি চার্জসহ, বাতিল ও ডেলিভারি হওয়া বাদে)</small></p>
      <div style={{ overflowX: 'auto' }}>
      <table>
        <thead><tr><th>তারিখ</th><th>ক্রেতা</th><th>পণ্য</th><th>ঠিকানা</th><th>টাকা</th><th>অবস্থা</th></tr></thead>
        <tbody>
          {rows.map((o) => <OrderRow key={o.id} o={o} reload={load} />)}
        </tbody>
      </table>
      </div>
    </>
  );
}

const SETTING_FIELDS = [
  ['whatsapp', 'WhatsApp নম্বর (দেশের কোডসহ, যেমন 8801XXXXXXXXX) — বসালে অর্ডার বাটন WhatsApp-এ যাবে'],
  ['heroTitle', 'হোমের প্রধান শিরোনাম'],
  ['heroSubtitle', 'হোমের উপ-শিরোনাম'],
  ['announcement', 'উপরে ঘোষণা বার (খালি রাখলে দেখাবে না)'],
  ['deliveryText', 'ডেলিভারির লেখা'],
  ['facebook', 'ফেসবুক পেজের লিংক'],
  ['metaPixelId', 'Meta Pixel ID (শুধু সংখ্যা — Ads Manager → Events Manager থেকে পাবেন; খালি রাখলে পিক্সেল চলবে না)'],
];

export function SettingsAdmin() {
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');
  useEffect(() => { api('/api/admin/settings').then(setForm).catch((e) => setMsg(String(e))); }, []);
  return (
    <>
      <h1>সেটিংস</h1>
      {msg && <div className="ok" style={{ marginBottom: 12 }}>{msg}</div>}
      <form className="grid-form" onSubmit={async (e) => { e.preventDefault(); const pid = (form.metaPixelId || '').trim(); if (pid && !/^\d{5,20}$/.test(pid)) { setMsg('ত্রুটি: Meta Pixel ID শুধু সংখ্যা হতে হবে'); return; } try { await api('/api/admin/settings', 'PUT', { ...form, metaPixelId: pid }); setMsg('সেভ হয়েছে ✔'); } catch (err) { setMsg('ত্রুটি: ' + err.message); } }}>
        {SETTING_FIELDS.map(([k, label]) => (
          <label key={k} style={{ gridColumn: '1 / -1' }}>{label}
            <input
              value={form[k] ?? ''}
              inputMode={k === 'metaPixelId' ? 'numeric' : undefined}
              pattern={k === 'metaPixelId' ? '[0-9]*' : undefined}
              placeholder={k === 'metaPixelId' ? 'যেমন 123456789012345' : undefined}
              onChange={(e) => setForm({ ...form, [k]: e.target.value })}
            />
          </label>
        ))}
        <button className="btn btn-orange">সেভ করুন</button>
      </form>
    </>
  );
}
