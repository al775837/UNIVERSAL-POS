const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1];
const clone=x=>JSON.parse(JSON.stringify(x));
function boot(seed=null,mobile=false,fail=false){
 let persisted=seed?JSON.stringify(seed):null, writes=0;
 const noop=()=>{},doc={addEventListener:noop,getElementById:()=>({addEventListener:noop,querySelector:()=>null,style:{}}),querySelector:()=>null,querySelectorAll:()=>[]};
 const ctx={document:doc,window:{addEventListener:noop},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>persisted,setItem:(k,v)=>{if(fail)throw Error('storage disabled');persisted=v;writes++}},matchMedia:q=>({matches:mobile&&q.includes('max-width:700px'),addEventListener:noop,addListener:noop}),console,URL,alert:noop,setTimeout:noop,clearTimeout:noop,requestAnimationFrame:noop,Intl};
 vm.createContext(ctx);const r=x=>vm.runInContext(x,ctx);
 // Run the actual complete startup sequence, including all migrations, stopping only at DOM render.
 assert(src.includes('startupBrowse69();finishStartupStorage70();render();if(storageWarning)showStorageWarning();'));
 vm.runInContext(src.replace('startupBrowse69();finishStartupStorage70();render();if(storageWarning)showStorageWarning();','startupBrowse69();finishStartupStorage70();'),ctx);
 return {r,ctx,snapshot:()=>r('JSON.parse(JSON.stringify(db))'),writes:()=>writes};
}
const fresh=boot(),baseline=fresh.snapshot();assert.equal(fresh.r('cateringProducts69().length'),13);assert.equal(fresh.r('availableSections53().length'),6);assert(fresh.r('mainMenus55().some(isCatering53)'));
let missing=clone(baseline);missing.products=missing.products.filter(p=>p.category!=='Catering');missing.menus=missing.menus.filter(n=>n!=='Catering');delete missing.cateringRecovery69;
missing.orders=[{id:'paid-order',cart:[{name:'Historical order',qty:1}]}];missing.held=[];const originalNon=clone(missing.products);
let recovered=boot(missing);assert.equal(recovered.r('cateringProducts69().length'),13);assert.equal(recovered.r('availableSections53().length'),6);assert(recovered.r('mainMenus55().some(isCatering53)'));assert.deepEqual(recovered.snapshot().orders,missing.orders);assert.deepEqual(recovered.snapshot().products.filter(p=>p.category!=='Catering'),originalNon);
let raw=recovered.snapshot(),b=raw.products.find(p=>p.id==='catering53-buffet');assert.equal(b.price,1800);assert.equal(b.prep64.rows.find(x=>x.when==='Pollo Asado (Chicken)').amount,1.5);
assert.equal(raw.products.find(p=>p.id==='catering53-burrito14').groups[0].items[0][1],1400);
let line={...clone(b),id:'saved-buffet',productId:b.id,qty:10,mods:{},note:''};recovered.ctx.testLine=line;recovered.r('initIncluded54(testLine)');assert.equal(recovered.r('prepRows64(testLine).find(x=>x.name==="Pollo Asado (Chicken)").qty'),15);assert.equal(recovered.r('lineTotal(testLine)'),18000);
raw.cart=[line];let phone=boot(raw,true);assert.equal(phone.r('selected'),null);assert.equal(phone.snapshot().cart[0].id,'saved-buffet');assert(phone.r('mainMenus55().some(isCatering53)'));assert.equal(boot(raw,false).r('selected'),'saved-buffet');
let partial=clone(baseline);partial.products=partial.products.filter(p=>p.id!=='catering53-churros');delete partial.cateringRecovery69;assert.equal(boot(partial).r('cateringProducts69().length'),12);
let moved=clone(baseline);for(let p of moved.products)if(p.category==='Catering'){p.category='MENU';p.price+=10}moved.menus=moved.menus.filter(n=>n!=='Catering');delete moved.cateringRecovery69;let movedBack=boot(moved);assert.equal(movedBack.r('cateringProducts69().length'),13);assert.equal(movedBack.r('db.products.length'),moved.products.length);assert.equal(movedBack.r('db.products.find(p=>p.id==="catering53-buffet").price'),1810);
let disabled=clone(baseline);for(let p of disabled.products)if(p.category==='Catering')p.available43=false;delete disabled.cateringRecovery69;let hidden=boot(disabled);assert(hidden.r('cateringNeedsRecovery69()'));assert.equal(hidden.r('cateringProducts69().filter(visibleProduct).length'),0);assert(hidden.r('restoreCatering69(true)'));assert.equal(hidden.r('cateringProducts69().filter(visibleProduct).length'),13);
let blocked=boot(missing,false,true);assert.equal(blocked.r('cateringProducts69().length'),13);assert.equal(blocked.r('storageMode70'),'blocked');assert.equal(blocked.writes(),0);assert.equal(blocked.r('save()'),false);
assert(src.includes("btn('Restore Catering','recoverCateringDialog69()')"));
console.log('PASS DEV69: full startup on fresh and stale-flag saved catalog; 13 products and six categories restored; partial catalog, prices, historical data, custom item IDs, saved cart, 1.5 oz per guest and rollback preserved; mobile portrait startup returns to menu; optional manual restore for disabled catalog.');
