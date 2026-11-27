/* Generated into dist/sw.js. Never caches feedback POSTs or external services. */
const VERSION = "7780a4ccdae9513ae023";
const FILES = ["assets/index-BPyv3V0m.css","assets/index-Ds4gyS70.js","audio/complete.wav","audio/correct.wav","audio/wrong.wav","favicon.svg","icons.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/logo.svg","icons/maskable-512.png","index.html","manifest.webmanifest","privacy.html"];
const scope = self.registration.scope;
const prefix = 'fluentstep-pwa:' + scope + ':';
const cacheName = prefix + VERSION;
const urls = FILES.map(file=>new URL(file,scope).href);
const known = new Set(urls);
const index = new URL('index.html',scope).href;
self.addEventListener('install', event=>{
  event.waitUntil((async()=>{const cache=await caches.open(cacheName);try{await cache.addAll(urls.map(url=>new Request(url,{cache:'reload'})));}catch(e){await caches.delete(cacheName);throw e;}})());
});
self.addEventListener('activate', event=>{
  event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==cacheName).map(k=>caches.delete(k)));await self.clients.claim();})());
});
self.addEventListener('message', event=>{if(event.data?.type==='ACTIVATE_UPDATE')event.waitUntil(self.skipWaiting());});
self.addEventListener('fetch', event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(scope))return;
  const url=new URL(request.url);url.search='';url.hash='';
  if(url.href===new URL('sw.js',scope).href)return;
  if(known.has(url.href)||request.mode==='navigate'){
    event.respondWith((async()=>{const cache=await caches.open(cacheName);
      if(known.has(url.href)){const response=await cache.match(url.href);if(response)return response;}
      if(request.mode==='navigate'&&(url.href===scope||url.href===index)){const response=await cache.match(index);if(response)return response;}
      return fetch(request);
    })());
  }
});
