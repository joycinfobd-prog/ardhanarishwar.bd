import { notFound } from 'next/navigation';
import { getProducts, getProductBySlug, getSettings, orderLink, priceText } from '../../../lib/data';
import { Header, Footer, ProductCard } from '../../../components/ui';
import OrderForm from '../../../components/OrderForm';

export const dynamic = 'force-dynamic';

const lines = (s) => (s || '').split('\n').filter(Boolean);

export default async function ProductPage({ params }) {
  const [p, settings, all] = await Promise.all([
    getProductBySlug(params.slug),
    getSettings(),
    getProducts(),
  ]);
  if (!p) notFound();
  const related = all
    .filter((x) => x.slug !== p.slug && x.categoryName === p.categoryName)
    .slice(0, 4);
  return (
    <>
      <Header settings={settings} />
      <div className="wrap detail">
        <div className="ph">
          {p.imageUrl ? <img src={p.imageUrl} alt={p.name} /> : null}
        </div>
        <div>
          <span className="meta">{p.stock ? 'স্টকে আছে' : 'স্টক শেষ'}{p.origin ? ` · উৎস: ${p.origin}` : ''}</span>
          <h1>{p.name}</h1>
          <div className="price" style={{ fontSize: 22 }}>{priceText(p)}</div>
          <div className="chips">
            {p.deity && <span>দেবতা: {p.deity}</span>}
            {p.graha && <span>গ্রহ: {p.graha}</span>}
            {p.mantra && <span>বীজ মন্ত্র: {p.mantra}</span>}
            {p.size && <span>সাইজ: {p.size}</span>}
          </div>
          {p.description && <p style={{ lineHeight: 1.8 }}>{p.description}</p>}
          {lines(p.whoCanUse).length > 0 && (
            <>
              <h3>কারা ব্যবহার করতে পারবেন</h3>
              <ul>{lines(p.whoCanUse).map((l, i) => <li key={i}>{l}</li>)}</ul>
            </>
          )}
          {lines(p.benefits).length > 0 && (
            <>
              <h3>উপকারিতা</h3>
              <p className="meta">শাস্ত্র মতে ও প্রচলিত বিশ্বাস অনুযায়ী</p>
              <ul>{lines(p.benefits).map((l, i) => <li key={i}>{l}</li>)}</ul>
            </>
          )}
          {lines(p.wearingRules).length > 0 && (
            <>
              <h3>ব্যবহারের নিয়ম</h3>
              <ul>{lines(p.wearingRules).map((l, i) => <li key={i}>{l}</li>)}</ul>
            </>
          )}
          <p style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <a className="btn btn-gold" href={orderLink(settings, p.name)} target="_blank" rel="noreferrer">
              {settings.whatsapp ? 'WhatsApp-এ অর্ডার করুন' : 'Messenger-এ অর্ডার করুন'}
            </a>
          </p>
          <p className="meta">✔ ক্যাশ অন ডেলিভারি · {settings.deliveryText}</p>
          <OrderForm product={p} />
        </div>
      </div>
      {related.length > 0 && (
        <section className="block">
          <div className="wrap">
            <h2>আরও দেখুন</h2>
            <div className="grid">
              {related.map((r) => (
                <ProductCard key={r.slug} p={r} settings={settings} />
              ))}
            </div>
          </div>
        </section>
      )}
      <Footer settings={settings} />
    </>
  );
}
