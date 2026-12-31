const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),src=html.match(/<script>([\s\S]*)<\/script>/)[1];
const noop=()=>{};let data=null,fail=false,alerts=[];
const nodes={taxState72:{value:''},taxLocal72:{value:'custom'},taxLocalWrap72:{hidden:true},taxRate72:{value:'8.25'},taxHint72:{textContent:''},work:{innerHTML:''}};
for(const [id,key] of [['taxState72','taxState72'],['taxLocal72','taxJurisdiction72'],['taxRate72','tax']])nodes[id].dataset={setting:key};
let fields=[nodes.taxState72,nodes.taxLocal72,nodes.taxRate72];
const doc={addEventListener:noop,getElementById:id=>nodes[id]||{addEventListener:noop,querySelector:()=>null,style:{}},querySelector:()=>null,querySelectorAll:q=>q==='[data-setting]'?fields:[]};
const ctx={document:doc,window:{addEventListener:noop},navigator:{},location:{protocol:'file:'},localStorage:{getItem:()=>data,setItem:(k,v)=>{if(fail)throw Error('save error');data=v}},matchMedia:()=>({matches:false,addEventListener:noop,addListener:noop}),console,URL,alert:v=>alerts.push(v),setTimeout:noop,clearTimeout:noop,requestAnimationFrame:noop,Intl};
vm.createContext(ctx);const r=x=>vm.runInContext(x,ctx);
vm.runInContext(src.replace('startupBrowse69();finishStartupStorage70();render();if(storageWarning)showStorageWarning();','startupBrowse69();finishStartupStorage70();'),ctx);
r("render=()=>{};notify=()=>{};settingsSection='Business';db.tax=8.25;db.orders=[{id:'closed',tax:825,total:10825}];db.cart=[{id:'line',qty:1,price:10000,groups:[],mods:{}}];db.held=[{id:'held',cart:JSON.parse(JSON.stringify(db.cart)),discount:0,meta:{}}];db.discount=0;");
const oldOrders=r('JSON.stringify(db.orders)'),oldHeld=r('JSON.stringify(db.held)'),oldCart=r('JSON.stringify(db.cart)');
assert.equal(r('taxStates72.length'),51);assert.equal(r('new Set(taxStates72.map(x=>x[0])).size'),51);
const expected='0021 0181 0221 0321 0481 0441 0431 0511 0561 0651 0711 0861 0831 0921 1021 1131 1221 1311 1451 1521 1621 1791 1741 1751 1811 1911 2011 2121 2221 2321 2411 2511 2541 2611 2781 2811 8081 2911 3010 3015 3018 3121 3211 3321 3481 3501 3561 3621 3731 3881 3921 4091 4012 4111 4131 4241 4321 4411 4511 4691 4711 4821 4921 5081 5021 5111 5281 5211 5311 5421 5581 5521 6861 6513 6511 5621 5721'.split(' ').sort();
assert.deepEqual(Array.from(r('taxNY72.map(x=>x[0])')).sort(),expected);
for(const [code,rate] of Object.entries({'8081':8.875,'2811':8.625,'4711':8.75,'6511':8.875,'5581':8.375,'1311':8.125,'4111':7,'3211':7.5,'0021':4}))assert.equal(r('taxLocal72('+JSON.stringify(code)+')[2]'),rate);
assert(r('taxSettings72()').includes('value="8.25"'));assert(r('taxSettings72()').includes('taxLocalWrap72" hidden'));assert(r('taxSettings72()').includes('NY reporting')===false);
assert.equal(r('totals().tax'),825);assert.equal(r('taxState72("NJ")[2]'),6.625);assert.equal(r('taxState72("MN")[2]'),6.875);assert.equal(r('taxState72("MO")[2]'),4.225);
function state(code){nodes.taxState72.value=code;r('taxStateChange72()')}
function local(code){nodes.taxLocal72.value=code;r('taxLocalChange72()')}
function manual(value){nodes.taxRate72.value=value;r('taxManual72()')}
state('NY');assert.equal(nodes.taxLocalWrap72.hidden,false);assert.equal(nodes.taxRate72.value,'');assert.equal(r('saveSection()'),false);assert.equal(r('db.tax'),8.25);
for(const [code,taxCents] of [['8081',888],['2811',863],['4711',875],['6511',888],['0021',400]]){local(code);assert.equal(r('db.tax')===Number(nodes.taxRate72.value),false);assert.equal(r('saveSection()'),true);assert.equal(r('totals().tax'),taxCents);assert.equal(r('db.taxJurisdiction72'),code);assert(r('taxSettings72()').includes('value="'+code+'" selected'));assert(nodes.taxHint72.textContent.includes(code))}
manual('9.125');assert.equal(nodes.taxLocal72.value,'custom');assert.equal(r('saveSection()'),true);assert.equal(r('db.tax'),9.125);assert(r('savedTaxLabel72()').includes('custom rate'));
state('NJ');assert.equal(nodes.taxLocalWrap72.hidden,true);assert.equal(nodes.taxRate72.value,'6.625');assert.equal(r('saveSection()'),true);assert.equal(r('totals().tax'),663);assert.equal(r('db.taxJurisdiction72'),'custom');assert(r('savedTaxLabel72()').includes('base rate'));
state('AK');assert.equal(nodes.taxRate72.value,'0');assert.equal(r('saveSection()'),true);assert.equal(r('totals().tax'),0);
state('TX');manual('8.25');assert.equal(r('saveSection()'),true);assert.equal(r('db.tax'),8.25);
for(const invalid of ['','-1','101','abc','8.2x','1e1','NaN','Infinity']){manual(invalid);assert.equal(r('saveSection()'),false);assert.equal(r('db.tax'),8.25)}
state('NY');local('8081');fail=true;assert.equal(r('saveSection()'),false);assert.equal(r('db.tax'),8.25);assert.equal(r('db.taxState72'),'TX');assert.equal(JSON.parse(data).tax,8.25);fail=false;r('finishStartupStorage70()');
assert.equal(r('saveSection()'),true);assert.equal(JSON.parse(data).tax,8.875);assert.equal(JSON.parse(data).taxJurisdiction72,'8081');
assert.equal(r('calc36(db.cart,0,{exempt:true},db.tax).tax'),0);assert.equal(r('calc36(db.cart,0,{},db.tax).total'),10888);
assert.equal(r('JSON.stringify(db.orders)'),oldOrders);assert.equal(r('JSON.stringify(db.held)'),oldHeld);assert.equal(r('JSON.stringify(db.cart)'),oldCart);
assert(html.includes('inputmode="decimal"'));assert(html.includes('#taxLocalWrap72[hidden]{display:none!important}'));
console.log('PASS DEV72: 51 state/DC presets and all '+expected.length+' NY reporting codes; precise combined rates, actual state/jurisdiction change handlers, manual overrides, validation, saved selection, atomic failure rollback, tax/exempt calculations, unchanged cart/held records and completed history, offline embedded dataset.');
