/* Reino do Respeito · cache para funcionar sem internet depois da primeira visita.
   Imagens, scripts, estilos e fontes: respondem do cache e atualizam em segundo plano.
   Áudio (pedidos parciais do navegador) não passa por aqui. */
const VERSAO = 'rr-aventura-v13';
const NUCLEO = ['index.html', 'style.css?v=5', 'manifest.webmanifest', 'assets/fonts/lilita-one.woff2', 'assets/fonts/nunito-600.woff2', 'assets/fonts/nunito-800.woff2', 'assets/fonts/nunito-900.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSAO).then(c => c.addAll(NUCLEO).catch(() => { })).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('rr-aventura-') && k !== VERSAO).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || r.headers.has('range') || !r.url.startsWith(self.location.origin)) return;
  if (/\.mp3(\?|$)/.test(r.url)) return;
  e.respondWith(caches.open(VERSAO).then(async c => {
    const guardado = await c.match(r, { ignoreSearch: false });
    const rede = fetch(r).then(res => { if (res && res.ok) c.put(r, res.clone()); return res; }).catch(() => guardado);
    return guardado || rede;
  }));
});
