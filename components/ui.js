import Link from 'next/link';
import { LOGO_SRC } from '../lib/logo';
import { orderLink, priceText, formatPrice, discountPercent, isInStock, cardStockLabel } from '../lib/format';
import MetaPixel from './MetaPixel';

export function Header({ settings }) {
  const order = orderLink(settings, 'রুদ্রাক্ষ');
  const label = settings.whatsapp ? 'WhatsApp' : 'Messenger';
  return (
    <>
      <MetaPixel pixelId={settings.metaPixelId} />
      {settings.announcement ? (
        <div className="announce">{settings.announcement}</div>
      ) : null}
      <header>
        <div className="wrap">
          <div className="header-in">
            <Link className="brand" href="/" aria-label="অর্ধনারীশ্বর হোম">
              <img src={LOGO_SRC} alt="অর্ধনারীশ্বর লোগো" />
              <span>
                <b>অর্ধনারীশ্বর</b>
                <span>আসল রুদ্রাক্ষ, শিবের আশীর্বাদ</span>
              </span>
            </Link>
            <nav className="main" aria-label="প্রধান মেনু">
              <Link href="/">হোম</Link>
              <Link href="/catalog?cat=রুদ্রাক্ষ">রুদ্রাক্ষ</Link>
              <Link href="/catalog?cat=মালা">মালা</Link>
              <Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link>
              <Link href="/#nepal-import">নেপাল থেকে সরাসরি</Link>
              <Link href="/#about">আমাদের কথা</Link>
            </nav>
            <a className="btn btn-orange header-cta" href={order} target="_blank" rel="noreferrer">
              ইনবক্সে অর্ডার করুন
            </a>
            <details className="burger">
              <summary aria-label="মেনু খুলুন">☰</summary>
              <div className="mobile-menu">
                <Link href="/">হোম</Link>
                <Link href="/catalog?cat=রুদ্রাক্ষ">রুদ্রাক্ষ</Link>
                <Link href="/catalog?cat=মালা">মালা</Link>
                <Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link>
                <Link href="/#nepal-import">নেপাল থেকে সরাসরি আমদানি</Link>
                <Link href="/#about">আমাদের কথা</Link>
                <Link href="/catalog?cat=পূজার সামগ্রী">পূজার সামগ্রী</Link>
                <a href={order} target="_blank" rel="noreferrer">
                  {label}-এ কথা বলুন
                </a>
              </div>
            </details>
          </div>
        </div>
      </header>
    </>
  );
}

export function Footer({ settings }) {
  const order = orderLink(settings, 'রুদ্রাক্ষ');
  return (
    <>
      <footer>
        <div className="wrap">
          <div className="foot-grid">
            <div>
              <div className="foot-brand">
                <img src={LOGO_SRC} alt="অর্ধনারীশ্বর লোগো" />
                <span>
                  <b>অর্ধনারীশ্বর</b>
                  <span>আসল রুদ্রাক্ষ, শিবের আশীর্বাদ</span>
                </span>
              </div>
              <p>নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ, সরাসরি আপনার হাতে পৌঁছে দিই।</p>
            </div>
            <div>
              <h4>কালেকশন</h4>
              <ul>
                <li><Link href="/catalog?cat=রুদ্রাক্ষ">১–১৩ মুখী রুদ্রাক্ষ</Link></li>
                <li><Link href="/catalog?mukhi=গণেশ">গণেশ মুখী</Link></li>
                <li><Link href="/catalog?mukhi=গৌরীশংকর">গৌরীশংকর</Link></li>
                <li><Link href="/catalog?cat=মালা">হাতে গাঁথা মালা</Link></li>
                <li><Link href="/catalog?cat=ব্রেসলেট">ব্রেসলেট</Link></li>
              </ul>
            </div>
            <div>
              <h4>সহায়তা</h4>
              <ul>
                <li><Link href="/#nepal-import">নেপাল থেকে সরাসরি আমদানি</Link></li>
                <li><Link href="/#about">আমাদের কথা</Link></li>
                <li><Link href="/catalog">সব পণ্য</Link></li>
                <li><Link href="/privacy">প্রাইভেসি পলিসি</Link></li>
                <li><Link href="/return-policy">রিটার্ন ও এক্সচেঞ্জ</Link></li>
                <li><Link href="/terms">শর্তাবলি</Link></li>
              </ul>
            </div>
            <div>
              <h4>যোগাযোগ</h4>
              <ul>
                <li>
                  <a href={settings.facebook} target="_blank" rel="noreferrer">
                    ফেসবুক পেজ: facebook.com/ardhanarishwar.bd
                  </a>
                </li>
                <li>
                  <a href={order} target="_blank" rel="noreferrer">
                    {settings.whatsapp ? 'WhatsApp-এ মেসেজ করুন' : 'Messenger-এ মেসেজ করুন'}
                  </a>
                </li>
                <li>{settings.deliveryText}</li>
              </ul>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© অর্ধনারীশ্বর — নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ</span>
            <span>অর্ডার করতে ইনবক্স করুন</span>
          </div>
        </div>
      </footer>
      <div className="bottom-bar">
        <Link href="/">
          <span className="ic">⌂</span>হোম
        </Link>
        <Link href="/catalog">
          <span className="ic">◎</span>কালেকশন
        </Link>
        <a className="cta" href={order} target="_blank" rel="noreferrer">
          ✉ ইনবক্সে অর্ডার
        </a>
      </div>
    </>
  );
}

export function PriceBlock({ p, large }) {
  if (!p.price) return <div className={large ? 'pd-price' : 'price-note'}>দাম জানতে ইনবক্স করুন</div>;
  const off = discountPercent(p);
  return (
    <div className={large ? 'price-block price-block-lg' : 'price-block'}>
      <span className="price-main">{formatPrice(p.price)}</span>
      {off && (
        <>
          <span className="price-compare">{formatPrice(p.comparePrice)}</span>
          <span className="price-off">{Number(off).toLocaleString('bn-BD')}% ছাড়</span>
        </>
      )}
    </div>
  );
}

export function ProductCard({ p, settings }) {
  const meta = [p.origin ? `${p.origin} সংগ্রহ` : null, p.size].filter(Boolean);
  return (
    <article className="card">
      <Link href={`/product/${p.slug}`} className="ph" aria-label={`${p.name} বিস্তারিত দেখুন`}>
        {p.featured ? <span className="badge">জনপ্রিয়</span> : null}
        {p.imageUrl ? (
          <img src={p.imageUrl} alt={p.name} loading="lazy" decoding="async" width="600" height="600" />
        ) : (
          <span className="noimg">ছবি শীঘ্রই আসছে</span>
        )}
      </Link>
      <div className="bd">
        <h3>{p.name}</h3>
        <div className="meta">
          {meta.map((m, i) => (
            <span key={m}>
              {i > 0 && <span className="dot">• </span>}
              {m}
            </span>
          ))}
        </div>
        {cardStockLabel(p) ? (
          <span className="stock" style={{ color: isInStock(p) ? '#d35400' : '#c0392b' }}>{cardStockLabel(p)}</span>
        ) : (
          <span className="stock" aria-hidden="true" style={{ visibility: 'hidden' }}>● স্টকে আছে</span>
        )}
        <PriceBlock p={p} />
        <div className="actions">
          <Link className="btn btn-line" href={`/product/${p.slug}`}>
            বিস্তারিত
          </Link>
          {isInStock(p) ? (
            <a className="btn btn-orange" href={orderLink(settings, p.name, p.price)} target="_blank" rel="noreferrer">
              {settings.whatsapp ? 'WhatsApp-এ অর্ডার' : 'ইনবক্সে অর্ডার'}
            </a>
          ) : (
            <span className="btn btn-disabled" aria-disabled="true">স্টক শেষ</span>
          )}
        </div>
      </div>
    </article>
  );
}
