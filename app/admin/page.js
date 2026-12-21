import { prisma } from '../../lib/db';

export const dynamic = 'force-dynamic';

export default async function Dashboard() {
  let counts = { products: 0, orders: 0, newOrders: 0, categories: 0 };
  let dbOk = true;
  try {
    counts = {
      products: await prisma.product.count(),
      orders: await prisma.order.count(),
      newOrders: await prisma.order.count({ where: { status: 'new' } }),
      categories: await prisma.category.count(),
    };
  } catch {
    dbOk = false;
  }
  return (
    <>
      <h1>ড্যাশবোর্ড</h1>
      {!dbOk && (
        <div className="err">
          ডেটাবেস এখনো যুক্ত হয়নি। README-এর ধাপ অনুযায়ী Vercel-এ Postgres যোগ করে
          DATABASE_URL বসান, তারপর সিড চালান। ততক্ষণ ওয়েবসাইটে তৈরি পণ্যের তালিকা দেখাচ্ছে।
        </div>
      )}
      <div className="stat-row">
        <div className="stat"><b>{counts.products}</b>মোট পণ্য</div>
        <div className="stat"><b>{counts.categories}</b>ক্যাটাগরি</div>
        <div className="stat"><b>{counts.orders}</b>মোট অর্ডার</div>
        <div className="stat"><b>{counts.newOrders}</b>নতুন অর্ডার</div>
      </div>
      <p>বাম পাশের মেনু থেকে পণ্য, দাম, ছবি, অর্ডার আর সেটিংস — সব নিজে বদলাতে পারবেন।</p>
    </>
  );
}
