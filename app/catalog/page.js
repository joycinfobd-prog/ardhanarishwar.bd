import Link from 'next/link';
import { Suspense } from 'react';
import { getProducts, getCategories, getSettings } from '../../lib/data';
import { Header, Footer } from '../../components/ui';
import Catalog from '../../components/Catalog';

export const dynamic = 'force-dynamic';

export default async function CatalogPage() {
  const [products, categories, settings] = await Promise.all([
    getProducts(),
    getCategories(),
    getSettings(),
  ]);
  return (
    <>
      <Header settings={settings} />
      <main>
        <section className="cat-head">
          <div className="wrap">
            <div className="crumb">
              <Link href="/">হোম</Link> / কালেকশন
            </div>
            <h2>রুদ্রাক্ষ কালেকশন</h2>
            <p>প্রতিটির আসল ছবি দেখে বেছে নিন। দাম জানতে ইনবক্স করুন।</p>
          </div>
        </section>
        <div className="wrap">
          <Suspense>
            <Catalog products={products} categories={categories} settings={settings} />
          </Suspense>
        </div>
      </main>
      <Footer settings={settings} />
    </>
  );
}
