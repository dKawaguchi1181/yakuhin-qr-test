// 薬品・添加物 TEST 専用。同一オリジンのアプリ殻のみ保存。API・認証情報はキャッシュしない。
const ROOT=new URL('./',self.location.href);
const PREFIX='yakuhin-qr-test:'+ROOT.pathname+':';
const CACHE=PREFIX+'v2';
const ASSETS=['./','index.html','manifest.json'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(PREFIX)&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!ASSETS.includes(e.request.url))return;
 // バージョン付きアプリ殻を即時に返す。弱い回線でネットワーク待ちをしない。
 e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request))||fetch(e.request)));
});
