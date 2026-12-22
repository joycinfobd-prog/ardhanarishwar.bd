import Link from 'next/link';
import AdminInstallPrompt from '../../components/AdminInstallPrompt';

export const dynamic = 'force-dynamic';

// Admin-only PWA: manifest linked here only, never on the public site.
export const metadata = {
  title: 'অর্ধনারীশ্বর অ্যাডমিন',
  manifest: '/admin-manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'অ্যাডমিন',
    statusBarStyle: 'black-translucent',
  },
  icons: { apple: '/admin-icon/192v2' },
};

export const viewport = { themeColor: '#071a33' };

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
      <AdminInstallPrompt />
    </div>
  );
}
