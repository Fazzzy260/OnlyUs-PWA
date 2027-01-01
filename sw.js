const cache='onlyus-v1',files=['./','index.html','style.css','app.js','font.ttf','love.json','app.webmanifest','180.png','192.png','512.png'];
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 await Promise.all(files.map(async f=>{
 const r=await fetch(f,{cache:'reload',redirect:'error'})
 if(!r.ok||(!['./','index.html'].includes(f)&&r.headers.get('content-type')?.includes('text/html'))) throw Error(f)
 await c.put(f,r)
 }))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{for(const k of await caches.keys()) if(k.startsWith('onlyus-')&&k!==cache)await caches.delete(k);await clients.claim()})())
self.onfetch=e=>{let u=new URL(e.request.url);if(u.origin===location.origin&&e.request.method==='GET')e.respondWith((async()=>{const c=await caches.open(cache);return (await c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true}))||fetch(e.request)})())}
self.onnotificationclick=e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(a=>a.length?a[0].focus():clients.openWindow('./')))}