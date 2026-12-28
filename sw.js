// Retire only this app's cached assets. Browser-local learning records remain intact.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await self.clients.claim()
 const names=await caches.keys()
 await Promise.all(names.filter(k=>/^phrase-practice-v\d+$/.test(k)).map(k=>caches.delete(k)))
 await self.registration.unregister()
})()))
