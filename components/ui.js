import Link from 'next/link';
import { LOGO_SRC } from '../lib/logo';
import { orderLink, priceText } from '../lib/data';

export function Header({ settings }) {
  return (
    <>
      {settings.announcement ? (
        <div className="announce">{settings.announcement}</div>
      ) : null}
      <header className="site">
        <div className="wrap">
          <Link href="/" style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
            <img className="logo" src={LOGO_SRC} alt="অর্ধনারীশ্বর লোগো" />
            <span className="brand">
              অর্ধনারীশ্বর
              <small>আসল রুদ্রাক্ষ, শিবের আশীর্বাদ</small>
            </span>
          </Link>
          <nav className="main">
            <Link href="/">হোম</Link>
            <Link href="/catalog?cat=রুদ্রাক্ষ">রুদ্রাক্ষ</Link>
            <Link href="/catalog?cat=মালা">মালা</Link>
            <Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link>
            <Link href="/#about">আমাদের কথা</Link>
            <a className="cta" href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">
              {settings.whatsapp ? 'WhatsApp' : 'Messenger'}
            </a>
          </nav>
          <details className="burger">
            <summary aria-label="মেনু">☰</summary>
            <div className="menu">
              <Link href="/">হোম</Link>
              <Link href="/catalog?cat=রুদ্রাক্ষ">রুদ্রাক্ষ</Link>
              <Link href="/catalog?cat=মালা">মালা</Link>
              <Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link>
              <Link href="/#about">আমাদের কথা</Link>
              <a href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">
                {settings.whatsapp ? 'WhatsApp-এ কথা বলুন' : 'Messenger-এ কথা বলুন'}
              </a>
            </div>
          </details>
        </div>
      </header>
    </>
  );
}

export function Footer({ settings }) {
  return (
    <>
      <footer className="site">
        <div className="wrap foot-grid">
          <div>
            <h4>অর্ধনারীশ্বর</h4>
            <p>নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ, সরাসরি আপনার হাতে পৌঁছে দিই।</p>
          </div>
          <div>
            <h4>কালেকশন</h4>
            <Link href="/catalog?cat=রুদ্রাক্ষ">১–১৩ মুখী রুদ্রাক্ষ</Link>
            <Link href="/catalog?cat=মালা">মালা</Link>
            <Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link>
            <Link href="/catalog">সব পণ্য</Link>
          </div>
          <div>
            <h4>যোগাযোগ</h4>
            <a href={settings.facebook} target="_blank" rel="noreferrer">
              ফেসবুক পেজ: facebook.com/ardhanarishwar.bd
            </a>
            <a href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">
              {settings.whatsapp ? 'WhatsApp-এ মেসেজ করুন' : 'Messenger-এ মেসেজ করুন'}
            </a>
            <p>{settings.deliveryText}</p>
          </div>
        </div>
      </footer>
      <div className="sticky-bar">
        <Link href="/"><span className="ic">⌂</span>হোম</Link>
        <Link href="/catalog"><span className="ic">◎</span>কালেকশন</Link>
        <a
          className="cta"
          href={orderLink(settings, 'রুদ্রাক্ষ')}
          target="_blank"
          rel="noreferrer"
        >
          ✉ ইনবক্সে অর্ডার
        </a>
      </div>
    </>
  );
}

export function ProductCard({ p, settings }) {
  return (
    <div className="card">
      <Link href={`/product/${p.slug}`} className="ph">
        {p.imageUrl ? <img src={p.imageUrl} alt={p.name} loading="lazy" /> : <span>ছবি শীঘ্রই আসছে</span>}
      </Link>
      <div className="bd">
        <h3>
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
        </h3>
        <div className="meta">
          {[p.size, p.origin, p.stock ? 'স্টকে আছে' : 'স্টক শেষ'].filter(Boolean).join(' · ')}
        </div>
        <div className="price">{priceText(p)}</div>
        <a className="btn btn-orange" href={orderLink(settings, p.name)} target="_blank" rel="noreferrer">
          {settings.whatsapp ? 'WhatsApp-এ অর্ডার করুন' : 'ইনবক্সে অর্ডার করুন'}
        </a>
      </div>
    </div>
  );
}
