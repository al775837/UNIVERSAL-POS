const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const h=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),s=h.match(/<script>([\s\S]*)<\/script>/)[1];
let db={menus:['MENU','EXTRAS','Catering'],products:[{id:'a',category:'MENU',name:'A',price:200,groups:[{name:'G',items:[['M',0]]}]},{id:'b',category:'Catering',name:'B',price:400,groups:[]}],cart:[{id:'line',category:'MENU',productId:'a',price:200}],orders:[{id:'closed',cart:[{category:'MENU'}]}],held:[{id:'held'}],audit:[]},success=true;
const ctx={db,save:()=>success,menuChoice:'EXTRAS',catalogFilter43:'EXTRAS',cat:'EXTRAS',cateringSection53:'old',productSearch45:'x',Date};vm.createContext(ctx);
for(let n of ['menuNames','deleteMenu59','editableField59','selectField59']){let a=s.indexOf('function '+n+'('),b=n==='deleteMenu59'?s.indexOf('\nfunction confirmMenuDelete59',a):s.indexOf('\n',a);vm.runInContext(s.slice(a,b),ctx)}
let r=x=>vm.runInContext(x,ctx),original=JSON.stringify(db);
assert(!r("deleteMenu59('MENU')"));assert(!r("deleteMenu59('MENU','EXTRAS-nonexistent')"));assert.equal(JSON.stringify(db),original);
success=false;assert(!r("deleteMenu59('EXTRAS')"));assert.equal(JSON.stringify(db),original);
success=true;assert(r("deleteMenu59('EXTRAS')"));assert(!db.menus.includes('EXTRAS'));assert.equal(ctx.cat,'MENU');assert.equal(ctx.catalogFilter43,'');
assert(r("deleteMenu59('MENU','Catering')"));assert.equal(db.products[0].category,'Catering');assert.equal(db.products[0].id,'a');assert.equal(db.products[0].price,200);assert.equal(db.products[0].groups[0].items[0][0],'M');assert.equal(db.cart[0].category,'MENU');assert.equal(db.orders[0].cart[0].category,'MENU');assert(!r("deleteMenu59('Catering')"));assert.equal(db.audit.length,2);
let count=0;ctx.field={tagName:'INPUT',type:'number',select(){count++}};r('selectField59(field)');assert.equal(count,1);ctx.field.type='checkbox';r('selectField59(field)');assert.equal(count,1);ctx.field.type='text';ctx.field.readOnly=true;r('selectField59(field)');assert.equal(count,1);assert(h.includes('Delete menu')&&h.includes('moveMenu59')&&h.includes('input,textarea,select):focus'));
console.log('PASS: empty menu deletion, atomic rollback, transfer with unchanged product and historical ticket data, last-menu guard, focus selection and non-text control isolation.');
