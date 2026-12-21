import Link from 'next/link';
import { LOGO_SRC } from '../lib/logo';
import { getProducts, getSettings, orderLink } from '../lib/data';
import { Header, Footer, ProductCard } from '../components/ui';

export const dynamic = 'force-dynamic';

const MUKHIS = ['১','২','৩','৪','৫','৬','৭','৮','৯','১০','১১','১২','১৩','গণেশ','গৌরীশংকর'];

export default async function Home() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const malas = products.filter((p) => p.categoryName === 'মালা').slice(0, 4);
  return (
    <>
      <Header settings={settings} />
      <div className="hero">
        <img className="logo" src={LOGO_SRC} alt="অর্ধনারীশ্বর" />
        <div>
          <span className="badge">ॐ নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ</span>
        </div>
        <h1>
          আসল রুদ্রাক্ষ, <span className="o">শিবের আশীর্বাদ</span>
        </h1>
        <p>{settings.heroSubtitle}</p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link className="btn btn-gold" href="/catalog">কালেকশন দেখুন</Link>
          <a className="btn btn-outline" href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">
            {settings.whatsapp ? 'WhatsApp-এ কথা বলুন' : 'Messenger-এ কথা বলুন'}
          </a>
        </div>
      </div>
      <div className="trust">
        <span>✔ নেপাল থেকে সরাসরি আমদানি</span>
        <span>✔ হাতে গাঁথা মালা</span>
        <span>✔ ক্যাশ অন ডেলিভারি</span>
        <span>✔ সরাসরি পরামর্শ</span>
      </div>

      <section className="block">
        <div className="wrap">
          <h2>মুখী বেছে নিন</h2>
          <p className="sub">যে মুখীটি খুঁজছেন, তাতে ট্যাপ করলেই সেই পণ্য খুলবে।</p>
          <div className="mukhi-row">
            {MUKHIS.map((m) => (
              <Link key={m} href={`/catalog?mukhi=${encodeURIComponent(m)}`}>
                {m}
                <small>মুখী</small>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ background: '#fff' }}>
        <div className="wrap">
          <h2>জনপ্রিয় রুদ্রাক্ষ</h2>
          <p className="sub">ক্রেতারা সবচেয়ে বেশি যা দেখেন</p>
          <div className="grid">
            {(featured.length ? featured : products.slice(0, 4)).map((p) => (
              <ProductCard key={p.slug} p={p} settings={settings} />
            ))}
          </div>
          <p style={{ textAlign: 'center', marginTop: 24 }}>
            <Link className="btn btn-gold" href="/catalog">সব দেখুন</Link>
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>হাতে গাঁথা মালা ও ব্রেসলেট</h2>
          <p className="sub">আমাদের মালাগুলো হাতে গাঁথা — তাই আসল হওয়ার নিশ্চয়তা থাকে। ব্রেসলেট আপনার মাপ অনুযায়ী বানিয়ে দেওয়া হয়, ইনবক্সে মাপ জানালেই হবে।</p>
          <div className="grid">
            {malas.map((p) => (
              <ProductCard key={p.slug} p={p} settings={settings} />
            ))}
          </div>
        </div>
      </section>

      <section className="block" style={{ background: '#fff' }} id="about">
        <div className="wrap" style={{ maxWidth: 820, textAlign: 'center' }}>
          <h2>আমাদের কথা</h2>
          <p style={{ lineHeight: 1.9 }}>
            অর্ধনারীশ্বরের রুদ্রাক্ষ নেপাল থেকে সরাসরি আমদানি করা হয় এবং সরাসরি আপনার হাতে
            পৌঁছে দেওয়া হয়। মালাগুলো হাতে গাঁথা, তাই প্রতিটির আসল হওয়ার নিশ্চয়তা থাকে —
            উপকার আসে মালা আসল হওয়ার কারণে, শুধু দেখতে সুন্দর হওয়ার কারণে নয়।
            কোন মুখী আপনার জন্য উপযুক্ত, ইনবক্সে আপনার প্রয়োজন বা সমস্যার কথা জানালে
            আমরা সঠিক মুখীটি বেছে নিতে সাহায্য করব।
          </p>
        </div>
      </section>

      <section className="block">
        <div className="wrap">
          <h2>অর্ডার করবেন যেভাবে</h2>
          <p className="sub">{settings.deliveryText}</p>
          <div className="steps">
            <div className="step"><b className="n">১</b><h3>পছন্দ করুন</h3><p>মুখী, মালা বা ব্রেসলেট বেছে নিন।</p></div>
            <div className="step"><b className="n">২</b><h3>মেসেজ করুন</h3><p>অর্ডার বাটনে চাপ দিলে পণ্যের নামসহ মেসেজ খুলবে, অথবা পণ্যের পেজে অর্ডার ফর্ম পূরণ করুন।</p></div>
            <div className="step"><b className="n">৩</b><h3>হাতে পান</h3><p>ক্যাশ অন ডেলিভারি বা বিকাশ/নগদে পেমেন্ট করে পণ্য হাতে পান।</p></div>
          </div>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
