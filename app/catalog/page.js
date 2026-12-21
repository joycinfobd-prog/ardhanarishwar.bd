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
      <section className="block">
        <div className="wrap">
          <h2>রুদ্রাক্ষ কালেকশন</h2>
          <p className="sub">নেপাল থেকে সরাসরি আমদানি করা আসল রুদ্রাক্ষ</p>
          <Suspense>
            <Catalog products={products} categories={categories} settings={settings} />
          </Suspense>
        </div>
      </section>
      <Footer settings={settings} />
    </>
  );
}
