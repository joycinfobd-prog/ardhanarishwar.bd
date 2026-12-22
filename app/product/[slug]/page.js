import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProducts, getProductBySlug, getSettings, orderLink, priceText, isInStock, stockLabel } from '../../../lib/data';
import { Header, Footer, ProductCard, PriceBlock } from '../../../components/ui';
import OrderForm from '../../../components/OrderForm';
import { PixelViewContent } from '../../../components/MetaPixel';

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
  const chips = [
    p.deity && ['দেবতা', p.deity],
    p.graha && ['গ্রহ', p.graha],
    p.mantra && ['বীজ মন্ত্র', p.mantra],
    p.size && ['সাইজ', p.size],
    p.origin && ['উৎস', p.origin],
  ].filter(Boolean);
  return (
    <>
      <Header settings={settings} />
      <PixelViewContent product={{ name: p.name, slug: p.slug, price: p.price }} />
      <main>
        <div className="wrap pd">
          <div className="crumb" style={{ color: 'var(--muted)' }}>
            <Link href="/" style={{ color: 'var(--orange)', fontWeight: 700 }}>হোম</Link>
            {' / '}
            <Link href="/catalog" style={{ color: 'var(--orange)', fontWeight: 700 }}>কালেকশন</Link>
            {' / '}
            {p.name}
          </div>
          <div className="pd-grid">
            <div className="pd-gallery">
              <div className="main">
                {p.featured ? <span className="badge">জনপ্রিয়</span> : null}
                {p.imageUrl ? <img src={p.imageUrl} alt={p.name} decoding="async" width="800" height="800" /> : null}
              </div>
            </div>
            <div className="pd-info">
              <div className="pd-badges">
                <span className="pill stock" style={isInStock(p) ? undefined : { background: '#fdecea', color: '#c0392b' }}>{stockLabel(p)}</span>
                {p.origin && <span className="pill origin">উৎস: {p.origin}</span>}
              </div>
              <h1>{p.name}</h1>
              <PriceBlock p={p} large />
              {!p.price && (
                <div className="pd-price"><small>ইনবক্সে পণ্যের নাম লিখলেই দাম ও ডেলিভারি চার্জ জানিয়ে দেওয়া হবে।</small></div>
              )}
              {chips.length > 0 && (
                <div className="chips">
                  {chips.map(([k, v]) => (
                    <div key={k}>
                      <b>{k}:</b>
                      {v}
                    </div>
                  ))}
                </div>
              )}
              {p.description && <p style={{ lineHeight: 1.8 }}>{p.description}</p>}
              {lines(p.whoCanUse).length > 0 && (
                <>
                  <h3>কারা ব্যবহার করতে পারবেন</h3>
                  <ul className="tick-list">
                    {lines(p.whoCanUse).map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </>
              )}
              {lines(p.benefits).length > 0 && (
                <>
                  <h3>মাহাত্ম্য ও উপকারিতা</h3>
                  <p className="framing">শাস্ত্র মতে ও প্রচলিত বিশ্বাস অনুযায়ী —</p>
                  <ul className="tick-list">
                    {lines(p.benefits).map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </>
              )}
              {lines(p.wearingRules).length > 0 && (
                <>
                  <h3>ব্যবহারের নিয়ম</h3>
                  <ul className="tick-list">
                    {lines(p.wearingRules).map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                </>
              )}
              <div className="order-box">
                <h3>অর্ডার করুন</h3>
                {isInStock(p) ? (
                  <>
                    <p>{p.price ? 'অর্ডার করতে ইনবক্স করুন অথবা নিচের ফর্মটি পূরণ করুন। ডেলিভারি চার্জ ইনবক্সে জানিয়ে দেওয়া হবে।' : 'ইনবক্সে পণ্যের নাম লিখলেই দাম ও ডেলিভারির বিস্তারিত জানিয়ে দেওয়া হবে।'}</p>
                    <div className="row">
                      <a className="btn btn-orange" href={orderLink(settings, p.name, p.price)} target="_blank" rel="noreferrer">
                        {settings.whatsapp ? 'WhatsApp-এ অর্ডার করুন' : 'Messenger-এ অর্ডার করুন'}
                      </a>
                    </div>
                  </>
                ) : (
                  <>
                    <p>দুঃখিত, এই পণ্যটির স্টক শেষ হয়ে গেছে। আবার এলে ইনবক্সে জানিয়ে দেওয়া হবে — চাইলে ইনবক্সে খোঁজ নিতে পারেন।</p>
                    <div className="row">
                      <span className="btn btn-disabled" aria-disabled="true">স্টক শেষ</span>
                    </div>
                  </>
                )}
                <div className="assure">
                  <span>ক্যাশ অন ডেলিভারি</span>
                  <span>{settings.deliveryText}</span>
                </div>
              </div>
              {isInStock(p) ? <OrderForm product={p} /> : null}
            </div>
          </div>
        </div>
        {related.length > 0 && (
          <section className="sec" style={{ paddingTop: 6 }}>
            <div className="wrap">
              <div className="sec-head">
                <div>
                  <div className="orn">আরও দেখুন</div>
                  <h2>সম্পর্কিত পণ্য</h2>
                </div>
              </div>
              <div className="grid">
                {related.map((r) => (
                  <ProductCard key={r.slug} p={r} settings={settings} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer settings={settings} />
    </>
  );
}
