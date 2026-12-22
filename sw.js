self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||!r.url.endsWith('Order-Sales.html'))return;
e.respondWith((async()=>{const c=await caches.open('order-v1'),lama=await c.match(r);
const baru=fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok)c.put(r,x.clone());return x});
if(!lama)return baru;
return Promise.race([baru.then(x=>x.ok?x:lama),new Promise(ok=>setTimeout(()=>ok(lama),4000))]).catch(()=>lama)})())});
