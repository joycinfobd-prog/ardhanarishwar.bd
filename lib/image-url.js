// Client-safe: turns stored 'img:<key>' into the cached /img/<key> URL.
// The actual bytes live server-side in lib/bracelet-images.js.
export function resolveImage(url) {
  if (url && url.startsWith('img:')) return '/img/' + url.slice(4);
  return url || '';
}
