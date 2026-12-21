'use client';
import Script from 'next/script';
import { usePathname, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useRef } from 'react';
import { pixelTrack, productParams } from '../lib/pixel';

function PageViewTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const first = useRef(true);
  useEffect(() => {
    // First PageView fires from the inline base code below; track route changes here.
    if (first.current) {
      first.current = false;
      return;
    }
    pixelTrack('PageView');
  }, [pathname, searchParams]);
  return null;
}

// Loads Meta Pixel only when Joy has set an ID in admin Settings
// (or NEXT_PUBLIC_META_PIXEL_ID). Renders nothing otherwise — no perf cost.
export default function MetaPixel({ pixelId }) {
  const id = String(pixelId || '').trim();
  const valid = /^\d{5,20}$/.test(id);

  // Messenger / WhatsApp order-button clicks anywhere on the site -> Contact.
  useEffect(() => {
    if (!valid) return;
    function onClick(e) {
      const a = e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') || '';
      if (href.includes('m.me/') || href.includes('wa.me/')) {
        pixelTrack('Contact', { content_name: (a.textContent || '').trim().slice(0, 100) });
      }
    }
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [valid]);

  if (!valid) return null;
  return (
    <>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${id}');fbq('track','PageView');`}
      </Script>
      <Suspense fallback={null}>
        <PageViewTracker />
      </Suspense>
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: 'none' }}
          alt=""
          src={`https://www.facebook.com/tr?id=${id}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
}

export function PixelViewContent({ product }) {
  useEffect(() => {
    pixelTrack('ViewContent', productParams(product));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug]);
  return null;
}
