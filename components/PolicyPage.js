import { getSettings } from '../lib/data';
import { Header, Footer } from './ui';

// Shared shell for /privacy, /return-policy, /terms — same cream design as site.
export default async function PolicyPage({ eyebrow, title, intro, sections }) {
  const settings = await getSettings();
  return (
    <>
      <Header settings={settings} />
      <main>
        <section className="sec policy">
          <div className="wrap policy-in">
            <div className="orn">{eyebrow}</div>
            <h1>{title}</h1>
            {intro ? <p className="policy-intro">{intro}</p> : null}
            {sections.map((s) => (
              <div key={s.heading} className="policy-sec">
                <h2>{s.heading}</h2>
                {(s.paragraphs || []).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
                {s.list ? (
                  <ul className="tick-list">
                    {s.list.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
            <p className="policy-contact">
              কোনো প্রশ্ন থাকলে আমাদের ফেসবুক পেজে ইনবক্স করুন:{' '}
              <a href="https://www.facebook.com/ardhanarishwar.bd" target="_blank" rel="noreferrer">
                facebook.com/ardhanarishwar.bd
              </a>
            </p>
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  );
}
