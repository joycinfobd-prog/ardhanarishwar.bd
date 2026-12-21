import Link from 'next/link';

export const dynamic = 'force-dynamic';

export default function AdminLayout({ children }) {
  return (
    <div className="admin">
      <aside>
        <div style={{ fontWeight: 700, color: '#e8c877', padding: '4px 10px 14px' }}>
          অর্ধনারীশ্বর অ্যাডমিন
        </div>
        <Link href="/admin">ড্যাশবোর্ড</Link>
        <Link href="/admin/products">পণ্য</Link>
        <Link href="/admin/products/new">নতুন পণ্য</Link>
        <Link href="/admin/categories">ক্যাটাগরি</Link>
        <Link href="/admin/orders">অর্ডার</Link>
        <Link href="/admin/settings">সেটিংস</Link>
        <Link href="/">ওয়েবসাইট দেখুন</Link>
      </aside>
      <main>{children}</main>
    </div>
  );
}
