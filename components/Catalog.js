'use client';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from './ui';

export default function Catalog({ products, categories, settings }) {
  const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get('cat') || '');
  const [mukhi, setMukhi] = useState(sp.get('mukhi') || '');
  const [origin, setOrigin] = useState('');
  const [inStock, setInStock] = useState(false);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('popular');

  const list = useMemo(() => {
    let r = products.filter(
      (p) =>
        (!cat || p.categoryName === cat) &&
        (!mukhi || p.mukhi === mukhi) &&
        (!origin || p.origin === origin) &&
        (!inStock || p.stock) &&
        (!q || p.name.includes(q))
    );
    if (sort === 'name') r = [...r].sort((a, b) => a.name.localeCompare(b.name, 'bn'));
    if (sort === 'price-low') r = [...r].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
    if (sort === 'price-high') r = [...r].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return r;
  }, [products, cat, mukhi, origin, inStock, q, sort]);

  return (
    <>
      <div className="filters">
        <input placeholder="পণ্য খুঁজুন…" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={cat} onChange={(e) => setCat(e.target.value)}>
          <option value="">সব ধরন</option>
          {categories.map((c) => (
            <option key={c.slug} value={c.name}>{c.name}</option>
          ))}
        </select>
        <select value={mukhi} onChange={(e) => setMukhi(e.target.value)}>
          <option value="">সব মুখী</option>
          {['১','২','৩','৪','৫','৬','৭','৮','৯','১০','১১','১২','১৩','গণেশ','গৌরীশংকর'].map((m) => (
            <option key={m} value={m}>{m} মুখী</option>
          ))}
        </select>
        <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
          <option value="">সব উৎস</option>
          <option value="নেপাল">নেপাল</option>
          <option value="ইন্দোনেশিয়া">ইন্দোনেশিয়া</option>
        </select>
        <label style={{ alignSelf: 'center' }}>
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} /> শুধু স্টকে আছে
        </label>
        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="popular">সাজান: জনপ্রিয়</option>
          <option value="name">নাম অনুযায়ী</option>
          <option value="price-low">দাম: কম থেকে বেশি</option>
          <option value="price-high">দাম: বেশি থেকে কম</option>
        </select>
      </div>
      <p className="meta">{String(list.length).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d])}টি পণ্য</p>
      {list.length ? (
        <div className="grid">
          {list.map((p) => (
            <ProductCard key={p.slug} p={p} settings={settings} />
          ))}
        </div>
      ) : (
        <p>এই ফিল্টারে কোনো পণ্য পাওয়া যায়নি। ব্রেসলেট মাপ অনুযায়ী বানানো হয় — ইনবক্সে জানালে বানিয়ে দেওয়া হবে।</p>
      )}
    </>
  );
}
