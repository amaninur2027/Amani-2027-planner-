const V='v9',C='becoming-'+V,F=['./','index.html','app.js','manifest.json','icon.png'];
/* download past every cache; refuse a half-uploaded release so the working copy stays */
async function install(){const got=await Promise.all(F.map(async u=>{const r=await fetch(u+'?release='+V,{cache:'no-store'});if(!r.ok)throw Error('missing '+u);if(u==='app.js'&&!(await r.clone().text()).includes("APP_VERSION='"+V+"'"))throw Error('app.js does not match sw.js');return[u,r]}));const c=await caches.open(C);await Promise.all(got.map(([u,r])=>c.put(u,r)));await self.skipWaiting()}
self.addEventListener('install',e=>e.waitUntil(install()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('becoming-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(C).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
