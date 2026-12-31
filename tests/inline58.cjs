const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),src=html.match(/<script>([\s\S]*)<\/script>/)[1];
let work={scrollTop:0,innerHTML:'',classList:{add(){},remove(){}}},nav={querySelector:()=>null},ticket={inert:false},footer={inert:false};
const db={products:[{id:'b',name:'Burrito',category:'MENU',groups:[{name:'Main protein',basePrice:true,items:[['Chicken',1299]]},{name:'Toppings',items:[['Rice',0],['Black Beans',0]],mode:'multiple'}],commentPresets:[{text:'Wrap separately'}]}],menus:['MENU','Catering'],cart:[]};
const ctx={db,layout57:{products:JSON.parse(JSON.stringify(db.products)),menus:['MENU','Catering'],sections:['Buffet'],styles:{},menu:'MENU',product:'b',group:0},$:x=>({work,nav,ticket,mobileActions25:footer}[x]),document:{body:{classList:{add(){}}}},mobileObserver30:null,esc:x=>String(x??''),money:x=>'$'+(x/100).toFixed(2),isCatering53:n=>/catering/i.test(n),sectionFor53:p=>p.section53,sectionTitle54:x=>x,productStyle:()=>'',modifierColor55:()=>('#256b43'),darkMod56:()=>('#182b25'),diningDuplicate56:()=>false,presetsFor:p=>p?.commentPresets||[],optionIndices46:g=>g.items.map((_,i)=>i),work};
vm.createContext(ctx);
for(let n of ['product57','menuProducts57','catalogGroups57','editTile58','plus58','menuIndices58','editModifierStyle58','renderLayout57']){
 let a=src.indexOf('function '+n+'('),b=src.indexOf('\nfunction ',a+1);vm.runInContext(src.slice(a,b),ctx)
}
vm.runInContext('renderLayout57()',ctx);
assert(ticket.inert&&nav.inert&&footer.inert);
assert(work.innerHTML.includes('data-scope58="modifier-1"'));
assert(work.innerHTML.includes('data-add58="modifier" data-g58="1"'));
for(let k of ['menu','product','group','comment'])assert(work.innerHTML.includes('data-add58="'+k+'"'));
assert(work.innerHTML.includes('Save layout'));assert(!work.innerHTML.includes('onclick="mod('));
assert(!html.includes('class="layout-trigger57"'));assert(!html.includes('<dialog id="layout57"'));
assert(html.includes('<dialog id="layout58Quick"'));
assert(src.includes('el.animate(')&&src.includes('scale(1.05)')&&src.includes('scope.insertBefore'));
assert.equal(db.cart.length,0);
console.log('PASS: editing markup renders directly into #work; real scoped plus buttons, inert transaction/navigation, no detached layout dialog/gear, animation hooks, unchanged cart.');
