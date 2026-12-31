const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const dir=path.resolve(__dirname,'..'),scope='https://al775837.github.io/UNIVERSAL-POS/',handlers={},cacheMap=new Map();let online=true;
const resolve=k=>new URL(typeof k==='string'?k:k.url,scope).href;
const cache={async addAll(reqs){for(const r of reqs){let url=resolve(r),file=new URL(url).pathname.split('/').pop()||'index.html';cacheMap.set(url,new Response(fs.readFileSync(path.join(dir,file))));}},async match(k){return cacheMap.get(resolve(k))?.clone()},async put(k,v){cacheMap.set(resolve(k),v.clone())}};
const caches={open:async()=>cache,keys:async()=>['universal-pos-shell-52','universal-pos-shell-57'],delete:async()=>true,match:k=>cache.match(k)};
const self={registration:{scope},location:{origin:new URL(scope).origin},clients:{claim:async()=>{}},addEventListener:(n,fn)=>handlers[n]=fn};
const ctx={self,caches,URL,Request,Response,fetch:async()=>{if(!online)throw Error('Offline');return new Response(fs.readFileSync(path.join(dir,'index.html')))}};
vm.runInNewContext(fs.readFileSync(path.join(dir,'sw.js'),'utf8'),ctx);
(async()=>{let p;handlers.install({waitUntil:x=>p=x});await p;assert(cacheMap.size===6);handlers.activate({waitUntil:x=>p=x});await p;online=false;handlers.fetch({request:{url:scope,method:'GET',mode:'navigate'},respondWith:x=>p=x});assert((await (await p).text()).includes('POS_RELEASE=77'));console.log('PASS: actual worker installed all six local shell resources; simulated network failure returned cached DEV77 page. Browser/device offline still unverified.')})().catch(e=>{console.error(e);process.exit(1)});
