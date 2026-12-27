const prefix=self.registration.scope+'bird-',key=prefix+'VERSION'
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 await cache.addAll(['index.html','game.js','three.module.min.js','three.core.min.js','app.webmanifest','192.png','512.png'].map(f=>new Request(new URL(f,self.location),{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==key)await caches.delete(k)
})())
self.onfetch=e=>{
 const request=e.request
 if(request.method==='GET')e.respondWith(caches.open(key).then(async c=>await c.match(request.mode==='navigate'?'index.html':request)||fetch(request)))
}
