const CACHE='kindee-meesum-v59-recipes-63-pdf';
const FILES=[
  './','./index.html','./images/home/menu-sodium-home-banner.webp','./menus.js','./manifest.webmanifest','./icon.svg',
  './icon-192.png','./icon-512.png','./images/menu-sodium/menu-sodium-hero.webp','./images/menu-sodium/menu-sodium-food.webp','./images/scanner/product-icon.webp','./images/scanner/salt-icon.webp',
  './images/seasonings/fish-sauce.webp','./images/seasonings/soy-sauce.webp','./images/seasonings/oyster-sauce.webp','./images/seasonings/seasoning-sauce.webp','./images/seasonings/salt.webp','./images/seasonings/sugar.webp','./images/seasonings/seasoning-powder.webp','./images/seasonings/chili-paste.webp','./images/seasonings/cooking-oil.webp','./images/weekly/fresh-produce.webp','./images/weekly/salt-shaker.webp','./images/weekly/calendar-chart.webp','./images/weekly/healthy-bowl.webp'
];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET') return;
  const url=new URL(request.url);
  if(url.origin!==self.location.origin) return;
  if(request.mode==='navigate'){
    event.respondWith(fetch(request).then(response=>{
      if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put('./index.html',copy));}
      return response;
    }).catch(()=>caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached=>cached||fetch(request).then(response=>{
    if(response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy));}
    return response;
  })));
});
