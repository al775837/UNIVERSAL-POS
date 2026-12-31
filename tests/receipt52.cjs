const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const names=['primaryPriceModifier52','lineLabel','groupCount38','minimum38','diningDuplicate56','validLine','lineTotal','toppingName46','toppingRank46','toppingGroup46','optionIndices46','orderedMods46','groupIndices57','footerKeys31','receiptLine52','receiptMarkup21'];
const db={name:'Burrito Blvd',employee:'Cashier',orders:[],paper:'72mm'};
const ctx={db,esc:x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),money:n=>'$'+(n/100).toFixed(2),receiptCode21:()=>''};vm.createContext(ctx);
for(const n of ['receiptDefaults21','toppings46','alias46']){let a=s.indexOf('const '+n+'=');vm.runInContext(s.slice(a,s.indexOf('\n',a)),ctx)}
for(const n of names){let a=s.indexOf('function '+n+'(');assert(a>=0,n);let b=s.slice(a+10).search(/function \w+\(/);let t=s.slice(a,a+10+b);if(['receiptLine52','orderedMods46'].includes(n))t=t.slice(0,t.lastIndexOf('}')+1);else t=t.split('\n')[0].trim();vm.runInContext(t,ctx)}
const r=x=>vm.runInContext(x,ctx);
const mod=(name,price=0,notes=[],qty=1)=>({name,price,notes,qty});
const line={name:'Burrito',qty:1,price:1299,groups:[{name:'Main protein',basePrice:true,items:[['Chicken',1299]]},{name:'Toppings',items:[['Rice',0],['Black Beans',0],['Mild',0]]},{name:'Extra protein',items:[['Chicken',300],['Shrimp',450]]},{name:'Extra sides',items:[['Guacamole',250],['Nacho cheese',200]]}],mods:{'2_1':mod('Shrimp',450),'1_2':mod('Mild'),'3_1':mod('Nacho cheese',200),'0_0':mod('Chicken',1299,['Grilled well']),'1_0':mod('Rice'),'2_0':mod('Chicken',300),'1_1':mod('Black Beans'),'3_0':mod('Guacamole',250)},note:'Cut in half'};
ctx.order={id:'1',time:'2026-12-28T00:00:00Z',cart:[line],sub:2499,tax:206,total:2705,method:'Cash',received:2705,change:0};db.orders.push(ctx.order);
const before=JSON.stringify(ctx.order);let html=r('receiptMarkup21(order,receiptDefaults21)');
const rows=h=>[...h.matchAll(/<div class="rc-row ([^"]*)"><span>(.*?)<\/span><span>(.*?)<\/span><\/div>/g)].map(m=>[m[1],m[2].trim(),m[3]]);
let rr=rows(html);assert(rr.some(x=>x[1]==='1 × Chicken Burrito'&&x[2]==='$24.99'));assert.deepEqual(rr.filter(x=>x[0]==='rc-detail').map(x=>x.slice(1)),[['1 × Rice',''],['1 × Black Beans',''],['1 × Mild',''],['1 × Chicken','$3.00'],['1 × Shrimp','$4.50'],['1 × Guacamole','$2.50'],['1 × Nacho cheese','$2.00']]);assert(html.includes('Grilled well')&&html.includes('Cut in half'));assert(rr.some(x=>x[1]==='TOTAL'&&x[2]==='$27.05'));assert(rr.some(x=>x[1]==='Tax'&&x[2]==='$2.06'));assert.equal(JSON.stringify(ctx.order),before);
assert(!r('receiptMarkup21(order,{...receiptDefaults21,modifiers:false})').includes('1 × Rice'));assert(r('receiptMarkup21(order,{...receiptDefaults21,modifiers:false})').includes('1 × Chicken Burrito'));assert(!r('receiptMarkup21(order,{...receiptDefaults21,comments:false})').includes('Grilled well'));
for(const item of ['Tacos','Bowls','Quesadillas','Custom item']){line.name=item;line.qty=2;assert(r('receiptMarkup21(order,receiptDefaults21)').includes('2 × Chicken '+item));assert(rows(r('receiptMarkup21(order,receiptDefaults21)')).some(x=>x[1]==='1 × Chicken'&&x[2]==='$6.00'))}
ctx.order.cart=[{name:'Cookie',qty:1,price:250,groups:[],mods:{}}];assert(r('receiptMarkup21(order,receiptDefaults21)').includes('1 × Cookie'));
ctx.order.cart=[{name:'Tacos',qty:1,price:499,groups:line.groups,mods:{}}];ctx.order.unpaid=true;assert(rows(r('receiptMarkup21(order,receiptDefaults21)')).some(x=>x[1]==='1 × Tacos'&&x[2]==='Pending'));
assert(s.includes('receiptMarkup21(o)'));assert(s.includes('receiptMarkup21(o,receiptDraft21'));assert(s.includes('receiptLine52(l,c,row,o.unpaid)'));
console.log('PASS: merged main price-driving modifier; extra same-name Chicken remains; modifier ordering, notes, toggle behavior, quantity scaling, pending and no-protein items; original saved data and totals preserved.');
