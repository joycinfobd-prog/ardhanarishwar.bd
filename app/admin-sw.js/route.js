// Admin-only service worker, served at /admin-sw.js.
// Service-Worker-Allowed lets it control the /admin scope even though the
// script itself lives at the root. Registered only from the admin layout
// (after login), never on the public site.
const SW = `
self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Network-only pass-through: admin pages and API responses are authenticated
// and must NEVER be cached. This handler exists for PWA installability.
self.addEventListener('fetch', (event) => {
  event.respondWith(fetch(event.request));
});
`;

export function GET() {
  return new Response(SW, {
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Service-Worker-Allowed': '/admin',
      'Cache-Control': 'no-cache',
    },
  });
}
