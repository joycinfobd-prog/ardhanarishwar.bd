'use client';
import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProductCard } from './ui';
import { isInStock } from '../lib/format';

const bn = (n) => String(n).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

export default function Catalog({ products, categories, settings }) {
  const sp = useSearchParams();
  const [cat, setCat] = useState(sp.get('cat') || '');
  const [mukhi, setMukhi] = useState(sp.get('mukhi') || '');
  const [origin, setOrigin] = useState(sp.get('origin') || '');
  const [inStock, setInStock] = useState(false);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('popular');

  const list = useMemo(() => {
    let r = products.filter(
      (p) =>
        (!cat || p.categoryName === cat) &&
        (!mukhi || p.mukhi === mukhi) &&
        (!origin || p.origin === origin) &&
        (!inStock || isInStock(p)) &&
        (!q || p.name.includes(q))
    );
    if (sort === 'name') r = [...r].sort((a, b) => a.name.localeCompare(b.name, 'bn'));
    if (sort === 'price-low') r = [...r].sort((a, b) => (a.price ?? 1e12) - (b.price ?? 1e12));
    if (sort === 'price-high') r = [...r].sort((a, b) => (b.price ?? -1) - (a.price ?? -1));
    return r;
  }, [products, cat, mukhi, origin, inStock, q, sort]);

  const chip = (on, onClick, label) => (
    <button key={label} type="button" className={`chip${on ? ' on' : ''}`} onClick={onClick}>
      {label}
    </button>
  );

  return (
    <>
      <div className="filters">
        <div className="f-row">
          <span className="f-label">ধরন:</span>
          {chip(!cat && !mukhi, () => { setCat(''); setMukhi(''); }, 'সব পণ্য')}
          {categories.map((c) =>
            chip(cat === c.name, () => { setCat(cat === c.name ? '' : c.name); setMukhi(''); }, c.name)
          )}
          {['গণেশ', 'গৌরীশংকর'].map((m) =>
            chip(mukhi === m, () => { setMukhi(mukhi === m ? '' : m); setCat(''); }, `${m} মুখী`)
          )}
        </div>
        <div className="f-row">
          <span className="f-label">মুখী:</span>
          {['১','২','৩','৪','৫','৬','৭','৮','৯','১০','১১','১২','১৩'].map((m) =>
            chip(mukhi === m, () => setMukhi(mukhi === m ? '' : m), m)
          )}
        </div>
        <div className="f-row">
          <span className="f-label">উৎস:</span>
          {chip(!origin, () => setOrigin(''), 'সব উৎস')}
          {chip(origin === 'নেপাল', () => setOrigin('নেপাল'), 'নেপাল')}
          {chip(origin === 'ইন্দোনেশিয়া', () => setOrigin('ইন্দোনেশিয়া'), 'ইন্দোনেশিয়া')}
          <button
            type="button"
            className={`chip${inStock ? ' on' : ''}`}
            aria-pressed={inStock}
            onClick={() => setInStock(!inStock)}
          >
            শুধু স্টকে আছে
          </button>
          <span className="search">
            <input
              type="search"
              placeholder="পণ্য খুঁজুন… যেমন: ৭ মুখী, মালা"
              aria-label="পণ্য খুঁজুন"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </span>
          <select className="sort" aria-label="সাজান" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="popular">সাজান: জনপ্রিয় আগে</option>
            <option value="name">সাজান: নাম অনুযায়ী</option>
            <option value="price-low">দাম: কম থেকে বেশি</option>
            <option value="price-high">দাম: বেশি থেকে কম</option>
          </select>
        </div>
      </div>
      <div className="count-line">
        <b>{bn(list.length)}টি পণ্য</b>
        <button
          type="button"
          className="chip"
          onClick={() => { setCat(''); setMukhi(''); setOrigin(''); setInStock(false); setQ(''); }}
        >
          সব ফিল্টার মুছুন
        </button>
      </div>
      {list.length ? (
        <div className="grid" style={{ paddingBottom: 70 }}>
          {list.map((p) => (
            <ProductCard key={p.slug} p={p} settings={settings} />
          ))}
        </div>
      ) : (
        <div className="empty" style={{ marginBottom: 70 }}>
          <h3>এই খোঁজে কোনো পণ্য পাওয়া যায়নি</h3>
          <p>
            অন্য মুখী বা ধরন বেছে দেখুন। ব্রেসলেট মাপ অনুযায়ী বানানো হয় — ইনবক্সে মাপ
            জানালে বানিয়ে দেওয়া হবে।
          </p>
        </div>
      )}
    </>
  );
}
