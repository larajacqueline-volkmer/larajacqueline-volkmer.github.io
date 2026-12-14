const CACHE='ljv-pages-portfolio-v4';
const SHARED_HEADER=['../portfolio-header.css','../images/lara-profil-2026.webp'];
const SHARED_PATHS=new Set(SHARED_HEADER.map(path=>new URL(path,self.registration.scope).pathname));
const ASSETS=[...SHARED_HEADER, "./", "index.html", "style.css", "app.js", "manifest.webmanifest", "assets/icon-192.png", "assets/ki-artwork4.jpg", "assets/favicon.svg", "assets/ki-artwork2.jpg", "assets/ki-artwork12.jpg", "assets/lara-portrait.jpg", "assets/ki-artwork9.jpg", "assets/icon-maskable.png", "assets/ki-artwork17.jpg", "assets/ki-artwork3.jpg", "assets/icon-512.png"];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('ljv-pages-portfolio-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('message',event=>{if(event.data?.type==='SKIP_WAITING')self.skipWaiting();});
self.addEventListener('fetch',event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=='GET'||url.origin!==self.location.origin||(!url.pathname.startsWith(new URL(self.registration.scope).pathname)&&!SHARED_PATHS.has(url.pathname)))return;
 if(event.request.mode==='navigate'){
  event.respondWith(fetch(event.request).then(response=>{if(!response.ok)throw new Error('Unavailable');return response;}).catch(()=>caches.open(CACHE).then(cache=>cache.match('index.html'))));return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>{const cached=await cache.match(event.request);return cached||fetch(event.request);}));
});
