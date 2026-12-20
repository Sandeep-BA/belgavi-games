const cacheName='belgavi-games-1.7-neural'
const here=new URL('./',self.location.href).href
const game=new URL('play.html',here).href
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cacheName)
 await c.addAll([game,here+'neon-relay.html',here+'pip.png',here+'manifest.webmanifest'].map(url=>new Request(url,{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const id of await caches.keys())if(id.startsWith('belgavi-games-')&&id!==cacheName)await caches.delete(id)
 await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url)
 if(e.request.method!=='GET'||!u.href.startsWith(here))return
 u.hash=u.search=''
 const key=u.href===here+'neural-relay.html'?here+'neon-relay.html':(u.href===here||u.href===here+'index.html'||u.href===here+'star-circuit.html')?game:u.href
 if(![game,here+'neon-relay.html',here+'pip.png',here+'manifest.webmanifest'].includes(key))return
 e.respondWith(caches.open(cacheName).then(async c=>(await c.match(key))||fetch(e.request)))
})
