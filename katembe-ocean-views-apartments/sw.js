// Keeps the tour's versioned files on the visitor's device, so a second visit opens from there.
const C='kov-units';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const put=async(req,res)=>{if(!res.ok)return;const c=await caches.open(C),p=new URL(req.url).pathname;
  for(const k of await c.keys())if(new URL(k.url).pathname===p&&k.url!==req.url)await c.delete(k);   // drop older versions
  await c.put(req,res)};
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==location.origin)return;
  if(r.mode==='navigate'){                                    // page: newest first, saved copy if the line is slow
    const key=new Request(u.origin+u.pathname),net=fetch(r).then(x=>{e.waitUntil(put(key,x.clone()).catch(()=>{}));return x});
    e.waitUntil(net.catch(()=>{}));
    e.respondWith((async()=>{const old=await caches.match(key);if(!old)return net;
      return Promise.race([net.catch(()=>old),new Promise(s=>setTimeout(()=>s(old),2500))])})());return}
  if(u.searchParams.has('v')||u.pathname.includes('/vendor/'))
    e.respondWith(caches.match(r).then(h=>h||fetch(r).then(x=>{e.waitUntil(put(r,x.clone()).catch(()=>{}));return x})))});
