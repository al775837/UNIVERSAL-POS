const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const shutdown='startupBrowse69();finishStartupStorage70();render();if(storageWarning)showStorageWarning();';
assert(src.includes(shutdown));
function boot({protocol='content:',raw=null,readFail=false,writeFail=false}={}){
 let reads=0,writes=0,warning=0,alerts=[];
 const noop=()=>{},doc={addEventListener:noop,getElementById:id=>id==='storageWarning'?null:{addEventListener:noop,querySelector:()=>null,style:{}},querySelector:()=>null,querySelectorAll:()=>[],createElement:()=>({setAttribute:noop,style:{}}),body:{appendChild:()=>warning++}};
 const ctx={document:doc,window:{addEventListener:noop},navigator:{},location:{protocol},localStorage:{getItem:()=>{reads++;if(readFail)throw Error('SecurityError: localStorage unavailable for content URI');return raw},setItem:(k,v)=>{writes++;if(writeFail)throw Error('SecurityError');raw=v}},matchMedia:q=>({matches:q.includes('max-width:700px'),addEventListener:noop,addListener:noop}),console,URL,alert:s=>alerts.push(s),setTimeout:noop,clearTimeout:noop,requestAnimationFrame:noop,Intl};
 vm.createContext(ctx);vm.runInContext(src.replace(shutdown,'startupBrowse69();finishStartupStorage70();if(storageWarning)showStorageWarning();'),ctx);
 return {r:x=>vm.runInContext(x,ctx),ctx,raw:()=>raw,writes:()=>writes,reads:()=>reads,warning:()=>warning,alerts};
}
const preview=boot({readFail:true,writeFail:true});
assert.equal(preview.r('storageMode70'),'preview');assert.equal(preview.r('storageWarning'),false);assert.equal(preview.warning(),0);
assert.equal(preview.r('mainMenus55().join(",")'),'MENU,Catering');assert.equal(preview.r('availableSections53().length'),6);assert.equal(preview.r('cateringProducts69().length'),13);
assert.equal(preview.r('db.products.filter(p=>p.prep64).length'),13);
assert(preview.r('save()'));assert.equal(preview.writes(),0);
preview.r("draft47={...clonePOS(db.products.find(p=>p.id==='catering53-buffet')),id:'test',productId:'catering53-buffet',qty:10,mods:{},note:''};initIncluded54(draft47);selected='test'");
assert(preview.r('commitDraft47()'));assert.equal(preview.r('db.cart.length'),1);assert.equal(preview.r('lineTotal(db.cart[0])'),18000);
assert.equal(preview.r('prepRows64(db.cart[0]).find(x=>x.name==="Pollo Asado (Chicken)").qty'),15);
assert.equal(preview.r('prepRows64(db.cart[0]).find(x=>x.name==="Carne Asada (Steak)").qty'),15);
assert.equal(preview.r('prepRows64(db.cart[0]).find(x=>x.name==="Carnitas (Pork)").qty'),15);
assert.equal(preview.r('settle41("Cash",19485)'),false);assert.equal(preview.r('db.orders.length'),0);assert.equal(preview.r('db.cart.length'),1);assert(preview.alerts.length);
assert(preview.r('storageStatus70().includes("Temporary test session")'));
const writeFail=boot({writeFail:true});assert.equal(writeFail.r('storageMode70'),'preview');assert.equal(writeFail.r('cateringProducts69().length'),13);assert.equal(writeFail.warning(),0);assert.equal(writeFail.writes(),1);
const allowed=boot({protocol:'file:'});assert.equal(allowed.r('storageMode70'),'persistent');assert.equal(allowed.writes(),1);assert.equal(JSON.parse(allowed.raw()).products.filter(p=>p.category==='Catering').length,13);
const hosted=boot({protocol:'https:',writeFail:true});assert.equal(hosted.r('storageMode70'),'blocked');assert.equal(hosted.r('cateringProducts69().length'),13);assert.equal(hosted.warning(),1);assert.equal(hosted.r('save()'),false);
const saved=allowed.raw();const blockedExisting=boot({protocol:'file:',raw:saved,writeFail:true});assert.equal(blockedExisting.r('storageMode70'),'blocked');assert.equal(blockedExisting.raw(),saved);
const corrupt=boot({raw:'{bad json'});assert.equal(corrupt.r('storageMode70'),'blocked');assert.equal(corrupt.raw(),'{bad json');assert.equal(corrupt.writes(),0);
console.log('PASS DEV70: exact Android content:// denied read/write startup has MENU and Catering, 13 items, 6 categories, no warning banner; real test buffet commits in memory and computes 15 oz each for ten guests; payments blocked, healthy local storage writes one durable catalog, failed production writes preserve saved data and warn, corrupt storage untouched.');
