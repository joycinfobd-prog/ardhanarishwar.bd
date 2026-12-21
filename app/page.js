import Link from 'next/link';
import { LOGO_SRC } from '../lib/logo';
import { getProducts, getSettings, orderLink } from '../lib/data';
import { Header, Footer, ProductCard } from '../components/ui';

export const dynamic = 'force-dynamic';

const MUKHIS = ['১','২','৩','৪','৫','৬','৭','৮','৯','১০','১১','১২','১৩'];

export default async function Home() {
  const [products, settings] = await Promise.all([getProducts(), getSettings()]);
  const featured = products.filter((p) => p.featured).slice(0, 4);
  const popular = featured.length ? featured : products.slice(0, 4);
  const mala54 = products.find((p) => p.slug === 'mala-54');
  const oneMukhi = products.find((p) => p.slug === '1mukhi');
  const beads = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return {
      left: Math.round(75 + Math.cos(a) * 62 - 13),
      top: Math.round(75 + Math.sin(a) * 62 - 13),
    };
  });
  return (
    <>
      <Header settings={settings} />
      <main>
        <section className="hero">
          <div className="wrap hero-in">
            <div>
              <span className="kicker">🕉 নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ</span>
              <h1>
                আসল রুদ্রাক্ষ,
                <br />
                <em>শিবের আশীর্বাদ</em>
              </h1>
              <p className="lead">
                নেপাল থেকে সরাসরি আমদানি করে আপনার হাতে পৌঁছে দেওয়া আসল রুদ্রাক্ষ — ১ থেকে
                ১৩ মুখী, গণেশ ও গৌরীশংকর, আর হাতে গাঁথা মালা ও ব্রেসলেট। প্রতিটির আসল
                ছবি দেখে, আপনার প্রয়োজন অনুযায়ী বেছে নিন — কোন মুখী আপনার জন্য উপযুক্ত,
                ইনবক্সে জিজ্ঞেস করলেই পরামর্শ পাবেন।
              </p>
              <div className="hero-ctas">
                <Link className="btn btn-gold" href="/catalog">কালেকশন দেখুন</Link>
                <a className="btn btn-ghost" href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">
                  {settings.whatsapp ? 'WhatsApp-এ কথা বলুন' : 'Messenger-এ কথা বলুন'}
                </a>
              </div>
              <div className="hero-note">
                <span>✔ সারা দেশে হোম ডেলিভারি</span>
                <span>·</span>
                <span>✔ ক্যাশ অন ডেলিভারি</span>
                <span>·</span>
                <span>✔ দাম জানতে ইনবক্স করুন</span>
              </div>
            </div>
            <div className="hero-logo">
              <div className="ring2"></div>
              <div className="ring"></div>
              <img src={LOGO_SRC} alt="অর্ধনারীশ্বর — দেবী ও শিবের অর্ধেক অর্ধেক রূপ, মাঝে ত্রিশূল" />
            </div>
          </div>
        </section>
        <div className="trust">
          <div className="wrap trust-in">
            <span><i>✔</i> নেপাল থেকে সরাসরি আমদানি করা</span>
            <span><i>✔</i> সরাসরি আপনার হাতে পৌঁছে দিই</span>
            <span><i>✔</i> হাতে গাঁথা মালা</span>
            <span><i>✔</i> ক্যাশ অন ডেলিভারি</span>
            <span><i>✔</i> ইনবক্সে সরাসরি পরামর্শ</span>
          </div>
        </div>

        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="orn">মুখী বেছে নিন</div>
                <h2>কোন মুখী খুঁজছেন?</h2>
                <p>প্রতিটি রুদ্রাক্ষে মুখীর সংখ্যা অনুযায়ী রেখা থাকে। ট্যাপ করলে সেই মুখীর পণ্যগুলোই দেখাবে।</p>
              </div>
              <Link className="btn btn-line" href="/catalog?cat=রুদ্রাক্ষ">সব রুদ্রাক্ষ দেখুন</Link>
            </div>
            <div className="mukhi-grid">
              {MUKHIS.map((m) => (
                <Link key={m} className="mukhi-btn" href={`/catalog?mukhi=${encodeURIComponent(m)}`}>
                  <span className="ball"><b>{m}</b></span>
                  <small>{m} মুখী</small>
                </Link>
              ))}
              <Link className="mukhi-btn special" href="/catalog?mukhi=গণেশ">
                <span className="ball"><b>গণেশ</b></span>
                <small>গণেশ মুখী</small>
              </Link>
              <Link className="mukhi-btn special" href="/catalog?mukhi=গৌরীশংকর">
                <span className="ball"><b>গৌরী</b></span>
                <small>গৌরীশংকর</small>
              </Link>
              <Link className="mukhi-btn special" href="/catalog?cat=মালা">
                <span className="ball"><b>মালা</b></span>
                <small>হাতে গাঁথা মালা</small>
              </Link>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 6 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="orn">জনপ্রিয় রুদ্রাক্ষ</div>
                <h2>ক্রেতারা সবচেয়ে বেশি যা দেখেন</h2>
                <p>হাতে গাঁথা মালার উপকার আসে মালাটি আসল হওয়া থেকে — শুধু সুন্দর দেখানো থেকে নয়।</p>
              </div>
              <Link className="btn btn-navy" href="/catalog">সব দেখুন</Link>
            </div>
            <div className="grid">
              {popular.map((p) => (
                <ProductCard key={p.slug} p={p} settings={settings} />
              ))}
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 6 }}>
          <div className="wrap">
            <div className="duo">
              <article className="duo-card">
                {mala54?.imageUrl && (
                  <img className="bg" src={mala54.imageUrl} alt="৫৪ পিস নেপালি রুদ্রাক্ষ মালা গলায় ধারণের জন্য" />
                )}
                <div className="shade"></div>
                <div className="in">
                  <h3>হাতে গাঁথা মালা</h3>
                  <p>গলায় ধারণের ৫৪ পিস নেপালি মালা, জপের পাথরি ১০৮+১ মালা, স্ফটিক মালা আর ১–১৩ মুখীর কম্বো মালা — প্রতিটি নিজের হাতে গাঁথা।</p>
                  <Link className="btn btn-gold" href="/catalog?cat=মালা">মালা দেখুন</Link>
                </div>
              </article>
              <article className="duo-card pattern">
                <div className="beads" aria-hidden="true">
                  {beads.map((b, i) => (
                    <i key={i} style={{ left: b.left, top: b.top }}></i>
                  ))}
                </div>
                <div className="in">
                  <h3>রুদ্রাক্ষ ব্রেসলেট</h3>
                  <p>পুরুষ ও মহিলাদের জন্য, আপনার হাতের মাপ অনুযায়ী হাতে গাঁথা ব্রেসলেট। মাপ ও পছন্দের মুখী জানিয়ে ইনবক্স করুন — আপনার জন্যই বানিয়ে দেওয়া হবে।</p>
                  <a className="btn btn-orange" href={orderLink(settings, 'রুদ্রাক্ষ ব্রেসলেট')} target="_blank" rel="noreferrer">
                    ব্রেসলেটের জন্য ইনবক্স করুন
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="sec nepal-sec" id="nepal-import">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="orn">নেপাল থেকে সরাসরি আমদানি</div>
                <h2>নেপাল থেকে সরাসরি, আপনার হাতে</h2>
                <p>আমাদের রুদ্রাক্ষ নেপাল থেকে সরাসরি আমদানি করা — সরাসরি নেপাল থেকে সংগ্রহ করে আসল রুদ্রাক্ষই আপনার হাতে পৌঁছে দেওয়া হয়। কেনার আগে আসল ছবি আর মুখীর রেখা দেখে নিন; কোনো প্রশ্ন থাকলে ইনবক্সে জিজ্ঞেস করুন, ছবি-ভিডিওতে দেখিয়ে দেওয়া হবে।</p>
              </div>
            </div>
            <div className="nepal-grid">
              <div className="nepal-card">
                <h3>সরাসরি নেপাল থেকে আমদানি</h3>
                {oneMukhi?.imageUrl && <img src={oneMukhi.imageUrl} alt="নেপালি ১ মুখী রুদ্রাক্ষ" />}
                <p style={{ marginTop: 16 }}>এটাই অর্ধনারীশ্বরের মূল পরিচিতি — নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ। প্রতিটি পণ্যের উৎস তার পেজেই স্পষ্ট লেখা থাকে; যে কয়েকটি পণ্য ইন্দোনেশিয়া বা ভারতের, সেগুলোর উৎসও সেভাবেই আলাদা করে লেখা আছে।</p>
                <Link className="btn btn-gold" href="/catalog?origin=নেপাল">নেপাল থেকে আমদানি করা রুদ্রাক্ষ দেখুন</Link>
              </div>
              <div className="guide">
                <div className="guide-item"><div className="n">১</div><h4>মুখীর রেখা গুনুন</h4><p>রুদ্রাক্ষের গায়ে উপর থেকে নিচ পর্যন্ত টানা প্রাকৃতিক রেখাগুলোই মুখী। ৫ মুখীতে ৫টি, ৭ মুখীতে ৭টি রেখা স্পষ্ট থাকবে।</p></div>
                <div className="guide-item"><div className="n">২</div><h4>প্রাকৃতিক গঠন দেখুন</h4><p>আসল রুদ্রাক্ষের খাঁজ ও দানা অনিয়মিত ও প্রাকৃতিক হয় — একদম নিখুঁত, মসৃণ ছাঁচে ঢালা মনে হলে সাবধান হোন।</p></div>
                <div className="guide-item"><div className="n">৩</div><h4>মাঝের ছিদ্র যাচাই করুন</h4><p>আসল রুদ্রাক্ষের মাঝখানে প্রাকৃতিক ছিদ্র থাকে, যেখান দিয়ে সুতো যায়। জোর করে ড্রিল করা ছিদ্র দেখলে প্রশ্ন করুন।</p></div>
                <div className="guide-item"><div className="n">৪</div><h4>উৎস জেনে নিন</h4><p>প্রতিটি পণ্যের পেজে উৎস লেখা থাকে — নেপাল থেকে সরাসরি আমদানি করা পণ্যে “নেপাল” লেখা দেখবেন। উৎস নিয়ে প্রশ্ন থাকলে অর্ডারের আগে ইনবক্সে জিজ্ঞেস করুন।</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="sec">
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="orn">ক্রেতাদের কথা</div>
                <h2>যাঁরা নিয়েছেন, তাঁরা যা বলেছেন</h2>
              </div>
              <a className="btn btn-line" href={settings.facebook} target="_blank" rel="noreferrer">ফেসবুক পেজে দেখুন</a>
            </div>
            <div className="rev-grid">
              <article className="rev">
                <div className="stars">★★★★★</div>
                <p>“আজকে হাতে পেয়েছি। খুব সুন্দর হয়েছে মালাটা।”</p>
                <div className="who"><span className="ava">অ</span><span><b>অজয় দাস</b><span>মহালক্ষ্মী কবচ মালার ক্রেতা</span></span></div>
              </article>
              <article className="rev placeholder">
                <div className="stars">★★★★★</div>
                <p>আপনার মন্তব্য এখানে বসবে। পণ্য হাতে পেয়ে ভালো লাগলে ইনবক্সে আপনার অভিজ্ঞতা জানান — অনুমতি নিয়ে এখানে প্রকাশ করা হবে।</p>
                <a className="btn btn-navy" href={orderLink(settings, 'রুদ্রাক্ষ')} target="_blank" rel="noreferrer">ইনবক্সে জানান</a>
              </article>
              <article className="rev placeholder">
                <div className="stars">★★★★★</div>
                <p>আমরা ভুয়া রিভিউ বানাই না। প্রতিটি মন্তব্যই আসল ক্রেতার, তাঁদের অনুমতি নিয়েই এখানে আসবে।</p>
                <a className="btn btn-line" href={settings.facebook} target="_blank" rel="noreferrer">পেজে রিভিউ দেখুন</a>
              </article>
            </div>
          </div>
        </section>

        <section className="sec" style={{ paddingTop: 6 }}>
          <div className="wrap">
            <div className="sec-head">
              <div>
                <div className="orn">অর্ডার করবেন যেভাবে</div>
                <h2>মাত্র তিন ধাপে অর্ডার</h2>
              </div>
            </div>
            <div className="steps">
              <article className="step"><div className="n">১</div><h3>পছন্দ করুন</h3><p>মুখী, মালা বা ব্রেসলেট বেছে নিন। কোন মুখী আপনার জন্য ঠিক হবে বুঝতে না পারলে, আপনার উদ্দেশ্য বা সমস্যাটা জানান — উপযুক্ত মুখী সাজেস্ট করা হবে।</p></article>
              <article className="step"><div className="n">২</div><h3>মেসেজ করুন</h3><p>“অর্ডার করুন” চাপলে {settings.whatsapp ? 'WhatsApp' : 'Messenger'} খুলবে। পণ্যের নাম লিখে পাঠালেই দাম ও ডেলিভারির বিস্তারিত জানিয়ে দেওয়া হবে।</p></article>
              <article className="step"><div className="n">৩</div><h3>হাতে পান</h3><p>সারা দেশে হোম ডেলিভারি। ক্যাশ অন ডেলিভারি অথবা বিকাশ/নগদে পেমেন্ট — পণ্য হাতে পেয়ে তারপর মূল্য পরিশোধ করুন।</p></article>
            </div>
          </div>
        </section>

        <section className="sec" id="about" style={{ background: 'var(--bg2)', borderTop: '1px solid var(--line)' }}>
          <div className="wrap about-grid">
            <div className="logo-box"><img src={LOGO_SRC} alt="অর্ধনারীশ্বর লোগো" /></div>
            <div>
              <div className="orn">আমাদের কথা</div>
              <h2 style={{ fontSize: 'clamp(26px,4vw,38px)', color: 'var(--navy)', marginBottom: 14 }}>অর্ধনারীশ্বর — শিব ও শক্তির মিলন</h2>
              <p>অর্ধনারীশ্বরের মূল পরিচিতি একটাই — <strong>নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ</strong>। রুদ্রাক্ষ সরাসরি নেপাল থেকে সংগ্রহ করে আপনার হাতে পৌঁছে দেওয়া হয়। অর্ধনারীশ্বর মানে শিব ও পার্বতীর একই রূপে মিলন — যেমন ২ মুখী রুদ্রাক্ষে দুই শক্তি একসাথে থাকে। আমাদের প্রতিটি মালা নিজের হাতে গাঁথা, তাই মালার আসলত্ব নিয়ে নিশ্চিন্ত থাকতে পারেন। মনে রাখবেন — উপকার আসে মালাটি আসল হওয়া থেকে, শুধু সুন্দর দেখানো থেকে নয়।</p>
              <p>কোন মুখী নেবেন বুঝতে পারছেন না? ইনবক্সে বলুন কোন মুখী চান আর কী উদ্দেশ্যে বা কোন সমস্যার জন্য চান — আপনার জন্য সবচেয়ে উপযুক্ত মুখীটাই সাজেস্ট করা হবে।</p>
              <div className="about-points">
                <div><b>✔</b> নেপাল থেকে সরাসরি আমদানি করা</div>
                <div><b>✔</b> সরাসরি আপনার হাতে পৌঁছে দিই</div>
                <div><b>✔</b> নিজের হাতে গাঁথা মালা</div>
                <div><b>✔</b> উদ্দেশ্য শুনে মুখী সাজেশন</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
