import { prisma } from '../../lib/db';
import { formatPrice } from '../../lib/format';

export const dynamic = 'force-dynamic';

// Start of today / this month in Asia/Dhaka (UTC+6, no DST), as UTC instants.
function dhakaBoundaries(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Dhaka', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now);
  const get = (t) => Number(parts.find((p) => p.type === t).value);
  const [y, m, d] = [get('year'), get('month'), get('day')];
  return {
    dayStart: new Date(Date.UTC(y, m - 1, d) - 6 * 3600 * 1000),
    monthStart: new Date(Date.UTC(y, m - 1, 1) - 6 * 3600 * 1000),
  };
}

export default async function Dashboard() {
  let counts = { products: 0, orders: 0, newOrders: 0, categories: 0 };
  let money = { total: 0, pending: 0, delivered: 0, cancelled: 0, today: 0, todayCount: 0, month: 0, monthCount: 0 };
  let dbOk = true;
  try {
    const [products, categories, orders] = await Promise.all([
      prisma.product.count(),
      prisma.category.count(),
      prisma.order.findMany({ select: { amount: true, deliveryCharge: true, status: true, createdAt: true } }),
    ]);
    counts = {
      products,
      categories,
      orders: orders.length,
      newOrders: orders.filter((o) => o.status === 'new').length,
    };
    const { dayStart, monthStart } = dhakaBoundaries();
    for (const o of orders) {
      const sum = (o.amount || 0) + (o.deliveryCharge || 0);
      if (o.status === 'cancelled') {
        money.cancelled += sum;
        continue;
      }
      money.total += sum;
      if (o.status === 'delivered') money.delivered += sum;
      else money.pending += sum; // new + confirmed
      if (o.createdAt >= dayStart) { money.today += sum; money.todayCount += 1; }
      if (o.createdAt >= monthStart) { money.month += sum; money.monthCount += 1; }
    }
  } catch {
    dbOk = false;
  }
  const bn = (n) => Number(n).toLocaleString('bn-BD');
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
        <div className="stat"><b>{bn(counts.products)}</b>মোট পণ্য</div>
        <div className="stat"><b>{bn(counts.categories)}</b>ক্যাটাগরি</div>
        <div className="stat"><b>{bn(counts.orders)}</b>মোট অর্ডার</div>
        <div className="stat"><b>{bn(counts.newOrders)}</b>নতুন অর্ডার</div>
      </div>
      <h2>টাকার হিসাব</h2>
      <div className="stat-row">
        <div className="stat money"><b>{formatPrice(money.total)}</b>মোট অর্ডারের টাকা</div>
        <div className="stat money"><b>{formatPrice(money.pending)}</b>পেন্ডিং টাকা (নতুন + নিশ্চিত)</div>
        <div className="stat money"><b>{formatPrice(money.delivered)}</b>ডেলিভারি হয়েছে (আদায়)</div>
        <div className="stat money"><b>{formatPrice(money.cancelled)}</b>বাতিল অর্ডারের টাকা</div>
        <div className="stat money"><b>{formatPrice(money.today)}</b>আজকের অর্ডার ({bn(money.todayCount)}টি)</div>
        <div className="stat money"><b>{formatPrice(money.month)}</b>এই মাসের অর্ডার ({bn(money.monthCount)}টি)</div>
      </div>
      <p><small>সব হিসাব ডেলিভারি চার্জসহ। মোট অর্ডারের টাকায় বাতিল অর্ডার ধরা হয়নি। অর্ডার পেজ থেকে প্রতিটি অর্ডারের টাকা ও ডেলিভারি চার্জ বদলাতে পারবেন।</small></p>
      <p>বাম পাশের মেনু থেকে পণ্য, দাম, ছবি, অর্ডার আর সেটিংস — সব নিজে বদলাতে পারবেন।</p>
    </>
  );
}
