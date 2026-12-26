const name='phrase-practice-v3'
const root=new URL('./',self.location.href)
const files=['./','index.html','study.js','bank.js','study.css','app.webmanifest','icon.png','icon.svg'].map(f=>new URL(f,root).href)
self.addEventListener('install',event=>event.waitUntil(caches.open(name).then(c=>c.addAll(files.map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('phrase-practice-')&&k!==name).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',event=>{
  const url=new URL(event.request.url)
  url.search=''
  if(event.request.method!=='GET'||!files.includes(url.href))return
  event.respondWith(caches.match(url.href).then(res=>res||fetch(event.request)))
})
