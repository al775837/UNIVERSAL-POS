const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const src=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1], clone=x=>JSON.parse(JSON.stringify(x));
const noop=()=>{};let saved=null,form,reads=0,writes=0,fail=false;
const nodes={l57name:{value:'',focus:noop},l57price:{value:'0'},l57color:{value:'#225d94'}};
const dialog={replaceChildren:noop,append:f=>form=f,showModal:noop,close:noop,addEventListener:noop,querySelector:()=>null,style:{}};
nodes.layout58Quick=dialog;
const doc={addEventListener:noop,getElementById:id=>nodes[id]||{addEventListener:noop,querySelector:()=>null,style:{}},querySelector:()=>null,querySelectorAll:()=>[],createElement:n=>n==='form'?{firstElementChild:{after:noop},querySelector:()=>({addEventListener:noop}),append:noop}:{}};
const ctx={document:doc,window:{addEventListener:noop},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>{reads++;return saved},setItem:(k,v)=>{if(fail)throw Error('save error');saved=v;writes++}},matchMedia:()=>({matches:false,addEventListener:noop,addListener:noop}),console,URL,alert:noop,setTimeout:noop,clearTimeout:noop,requestAnimationFrame:noop,Intl};
vm.createContext(ctx);const r=x=>vm.runInContext(x,ctx);
vm.runInContext(src.replace('startupBrowse69();finishStartupStorage70();render();if(storageWarning)showStorageWarning();','startupBrowse69();finishStartupStorage70();'),ctx);
r("render=()=>{};renderLayout57=()=>{};cancelLayout57=()=>{layout57=null};restoreComment58=()=>{};notify=()=>{};let p71=db.products.find(p=>p.id==='catering53-buffet');db.cart=[2,10].map((qty,i)=>{let l={...clonePOS(p71),productId:p71.id,id:'line'+i,qty,mods:{},note:''};initIncluded54(l);return l});selected='line1';editOrigin58={line:'line1'};db.orders=[{id:'historical',cart:[clonePOS(db.cart[0])]}];layout57={products:clonePOS(db.products),sharedGroups63:clonePOS(db.sharedGroups63||[]),menus:clonePOS(db.menus),sections:availableSections53(),styles:{},menu:'Catering',product:p71.id,group:1,section:sectionFor53(p71)}");
const old=r('JSON.stringify(db.orders)'), originalMods=r('JSON.stringify(db.cart[1].mods)');
function enter(name,group){r('layout57.group='+group+';editLayoutForm57("modifier",-1)');nodes.l57name.value=name;nodes.l57price.value='0';nodes.portion76={value:group===1?'1.5':''};nodes.prep76={checked:true};nodes.default76={checked:true};form.onsubmit({preventDefault:noop});}
enter('Shrimp',1);enter('Pickled Onions',2);
// Actual staged quick entry handlers and save action.
assert(r('product57().groups[1].items.some(x=>x[0]==="Shrimp")'));assert(r('product57().groups[2].items.some(x=>x[0]==="Pickled Onions")'));
r('saveLayout57()');
assert.equal(r('JSON.stringify(db.orders)'),old);assert.equal(r('JSON.stringify(db.cart[1].mods)'),originalMods);
assert(!r('db.cart[0].groups[1].items.some(x=>x[0]==="Shrimp")'));assert(r('db.cart[1].groups[1].items.some(x=>x[0]==="Shrimp")'));
assert.equal(r('db.products.find(p=>p.id==="catering53-buffet").prep64.rows.find(x=>x.name==="Shrimp").amount'),1.5);
assert.equal(r('db.products.find(p=>p.id==="catering53-buffet").prep64.rows.find(x=>x.name==="Pickled Onions").amount'),null);
r("let l71=db.cart[1];mod(l71.id,1,l71.groups[1].items.findIndex(x=>x[0]==='Shrimp'),1);mod(l71.id,2,l71.groups[2].items.findIndex(x=>x[0]==='Pickled Onions'),1)");
const mods=Array.from(r('orderedMods46(l71).filter(([,m])=>m.qty).map(([,m])=>m.name)'));
for(const name of ['Shrimp','Pickled Onions'])assert(mods.includes(name));
assert(mods.indexOf('Shrimp')>mods.indexOf('Carnitas (Pork)'));assert(mods.indexOf('Shrimp')<mods.indexOf('Tomato Salsa'));assert(mods.indexOf('Pickled Onions')<mods.indexOf('Churros'));
const cooked=Array.from(r('prepRows64(l71).map(x=>x.name)'));assert(cooked.indexOf('Shrimp')<cooked.indexOf('Tomato Salsa'));assert(cooked.indexOf('Pickled Onions')<cooked.indexOf('Churros'));
assert.equal(r('prepRows64(l71).find(x=>x.name==="Shrimp").qty'),15);
const agg=Array.from(r('prepAggregate66(db.cart).rows.map(x=>x.name)'));assert(agg.indexOf('Shrimp')<agg.indexOf('Tomato Salsa'));assert(agg.indexOf('Pickled Onions')<agg.indexOf('Churros'));assert.equal(r('prepAggregate66(db.cart).rows.find(x=>x.name==="Shrimp").qty'),15);
let prep=r('prepMarkup64({id:"T",cart:db.cart,meta:{},time:0})');let consolidated=prep.slice(prep.indexOf('Consolidated preparation'));assert(consolidated.indexOf('Shrimp')<consolidated.indexOf('Tomato Salsa'));assert(consolidated.indexOf('Pickled Onions')<consolidated.indexOf('Churros'));
let customer=r('receiptLine52(l71,{modifiers:true,comments:false},(a,b,c)=>a+"|"+b+";",true)');assert(customer.indexOf('Shrimp')<customer.indexOf('Tomato Salsa'));assert(customer.indexOf('Pickled Onions')<customer.indexOf('Churros'));
// Settings recipe follows explicit option and group rearrangement, no forced reset of custom portions.
r("let edit71=clonePOS(db.products.find(p=>p.id==='catering53-buffet'));edit71.groups[1].order57=[3,0,1,2];edit71.prep64.rows.find(x=>x.name==='Shrimp').amount=2;edit71=syncRecipe71(edit71)");
assert(r('edit71.prep64.rows.findIndex(x=>x.name==="Shrimp")<edit71.prep64.rows.findIndex(x=>x.name==="Pollo Asado (Chicken)")'));assert.equal(r('edit71.prep64.rows.find(x=>x.name==="Shrimp").amount'),2);
r("edit71.groups[1].items[3][0]='Grilled Shrimp';renameRecipeOption71(edit71,'Shrimp','Grilled Shrimp');edit71=syncRecipe71(edit71)");
assert.equal(r('edit71.prep64.rows.find(x=>x.name==="Grilled Shrimp").amount'),2);
// New standalone catering catalog items use explicit destination instead of Other catering.
assert(r('newSectionField71("Catering","testSection","Drinks")').includes('value="Drinks" selected'));r('let drink71=createCatalogItem48("New catering beverage","Catering",350,"Test",null,"Drinks")');assert.equal(r('drink71.section53'),'Drinks');
assert.equal(r('JSON.stringify(db.orders)'),old);
console.log('PASS DEV71: actual inline quick-entry forms add new protein/topping to correct group on active item, preserve old ticket selections/history; selected Shrimp 15 oz, unconfigured topping warning, recipe ordering, consolidated mixed-line order, customer/prep receipts, custom portion retained after reorder/rename, catalog section selection.');
