self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!='GET'||u.includes('tile.openstreetmap'))return;
e.respondWith(caches.open('chittoor2').then(c=>fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}).catch(()=>c.match(e.request))))});
