const cacheName='ljv-studio-block-adventure-v1';
const assets=['./','./index.html','./style.css','./script.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(assets))));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('ljv-studio-block-adventure-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url), scope=new URL(self.registration.scope);if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
event.respondWith(caches.open(cacheName).then(async cache=>(await cache.match(event.request))||fetch(event.request).catch(()=>event.request.mode==='navigate'?cache.match('./index.html'):Response.error())));});

