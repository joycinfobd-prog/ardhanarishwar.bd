'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const DISMISS_KEY = 'ardha-admin-install-dismissed-at';
const DISMISS_DAYS = 7;

// Admin-only PWA install prompt. Rendered from the admin layout, but stays
// hidden on the login page — Joy asked for the popup only after login.
export default function AdminInstallPrompt() {
  const pathname = usePathname();
  const [deferred, setDeferred] = useState(null);
  const [show, setShow] = useState(false);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    if (pathname === '/admin/login') return;

    // Register the admin-scoped service worker (installability requirement).
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/admin-sw.js', { scope: '/admin' })
        .catch(() => {});
    }

    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true;
    if (standalone) return; // already installed / running as app

    const dismissedAt = Number(localStorage.getItem(DISMISS_KEY) || 0);
    if (dismissedAt && Date.now() - dismissedAt < DISMISS_DAYS * 86400000) return;

    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferred(e);
      setShow(true);
    };
    const onInstalled = () => {
      setShow(false);
      setDeferred(null);
    };
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onInstalled);

    // iOS Safari has no beforeinstallprompt — show manual hint instead.
    const isIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (isIos) {
      setIosHint(true);
      setShow(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, [pathname]);

  if (!show || pathname === '/admin/login') return null;

  async function install() {
    if (!deferred) return;
    deferred.prompt();
    const choice = await deferred.userChoice.catch(() => null);
    setDeferred(null);
    setShow(false);
    if (!choice || choice.outcome !== 'accepted') {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    }
  }

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, String(Date.now()));
    setShow(false);
  }

  return (
    <div className="admin-install" role="dialog" aria-label="অ্যাডমিন অ্যাপ ইনস্টল করুন">
      <img src="/admin-icon/192v2" alt="" width="44" height="44" />
      <div className="admin-install-text">
        <b>অ্যাডমিন অ্যাপ ইনস্টল করুন</b>
        <span>
          {iosHint
            ? 'শেয়ার বাটন চাপুন → "Add to Home Screen" বেছে নিন'
            : 'ফোনের হোম স্ক্রিনে অ্যাপ হিসেবে রাখুন, এক ট্যাপে অ্যাডমিন খুলবে।'}
        </span>
      </div>
      {!iosHint && (
        <button type="button" className="btn btn-orange" onClick={install}>
          ইনস্টল করুন
        </button>
      )}
      <button type="button" className="admin-install-later" onClick={dismiss}>
        পরে
      </button>
    </div>
  );
}
