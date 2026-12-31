const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{let b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
for(let viewport of [{width:1440,height:900},{width:820,height:1000},{width:390,height:844}]){
 let ctx=await b.newContext({viewport,hasTouch:viewport.width<1000,isMobile:viewport.width<700}),p=await ctx.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));p.on('dialog',d=>d.dismiss());
 await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 const add=async (selector,name,price='0.00',portion=null)=>{await p.locator(selector).first().click();assert(await p.locator('#quickName74').isVisible());assert.equal(await p.evaluate(()=>!!layout57),false);await p.locator('#quickName74').fill(name);if(await p.locator('#quickPrice74').count())await p.locator('#quickPrice74').fill(price);if(portion!==null)await p.locator('#quickPortion74').fill(portion);await p.locator('#confirm').click();await p.waitForFunction(()=>!document.querySelector('#modal').open)};
 await p.evaluate(()=>{cat=db.products.find(x=>x.id==='catering53-buffet').category;cateringSection53='Taco or Plato Buffet';add('catering53-buffet');setItemQty39(activeLine().id,10)});
 const gi=await p.evaluate(()=>activeLine().groups.findIndex(g=>g.name==='Protein selections'));assert(gi>=0);
 await p.evaluate(i=>selectGroup39(i),gi);await p.waitForTimeout(600);
 let mobile=await p.evaluate(()=>mobile30());
 if(mobile){let result=await p.evaluate(()=>{
  let el=document.querySelector('.group-tabs39'),pages=[...el.children],w=el.clientWidth,group=document.querySelector('.group[data-mod-group="'+activeLine().groups.findIndex(g=>g.name==='Protein selections')+'"]'),r=group.getBoundingClientRect(),plus=group.querySelector('[data-quick74="modifier"]').getBoundingClientRect(),tile=group.querySelector('.tile:not(.quick-add74)').getBoundingClientRect();
  return {snap:getComputedStyle(el).scrollSnapType, pages:pages.length,complete:pages.every(pg=>[...pg.children].every(x=>x.getBoundingClientRect().right<=pg.getBoundingClientRect().right+1)),firstRow:Math.abs(plus.top-tile.top)<3,right:plus.right<=r.right+1&&plus.left>tile.left,visible:plus.bottom<=innerHeight};
 });assert(result.snap.includes('mandatory')&&(viewport.width>700||result.pages>1)&&result.complete&&result.firstRow&&result.right&&result.visible,JSON.stringify(result))}
 const mod='.group[data-mod-group="'+gi+'"] [data-quick74="modifier"]';
 await p.locator(mod).first().click();assert.equal(await p.locator('#quickPortion74').inputValue(),'1.5');await p.keyboard.press('Escape');assert(!(await p.evaluate(()=>activeLine().groups.some(g=>g.items.some(i=>i[0]==='Shrimp test')))));
 await add(mod,'Shrimp test','0.00','1.75');
 assert(await p.evaluate(()=>{let l=activeLine(),g=l.groups.find(g=>g.name==='Protein selections');return g.items.some(x=>x[0]==='Shrimp test')&&l.prep64.rows.some(r=>r.when==='Shrimp test'&&r.amount===1.75)&&Object.values(l.mods).some(m=>m.name==='Shrimp test')}));
 assert(await p.evaluate(()=>{let l=activeLine();return !prepExcluded64(l).includes('Shrimp test')&&prepRows64(l).some(x=>x.name==='Shrimp test'&&x.qty===17.5)&&cateringReceipt73(l,{cateringDetail73:'summary'},(a,b)=>a+' '+b+';',true).includes('Tray Shrimp test')}));
 await p.evaluate(()=>{let l=activeLine(),gi=l.groups.findIndex(g=>g.name==='Protein selections'),i=l.groups[gi].items.findIndex(x=>x[0]==='Shrimp test');mod(l.id,gi,i,1);});assert(await p.evaluate(()=>prepExcluded64(activeLine()).includes('Shrimp test')&&!prepRows64(activeLine()).some(x=>x.name==='Shrimp test')));
 await p.evaluate(()=>{let l=activeLine(),gi=l.groups.findIndex(g=>g.name==='Protein selections'),i=l.groups[gi].items.findIndex(x=>x[0]==='Shrimp test');mod(l.id,gi,i,1);});assert(await p.evaluate(()=>Object.values(activeLine().mods).some(m=>m.name==='Shrimp test')&&!prepExcluded64(activeLine()).includes('Shrimp test')));
 // Main menu shared-group path (a new linked modifier and catalog visibility).
 await p.evaluate(()=>{doneItem();cat='MENU';cateringSection53='';add(db.products.find(x=>x.category==='MENU'&&x.groups.some(g=>g.sharedId63)).id);});
 let shared=await p.evaluate(()=>activeLine().groups.findIndex(g=>g.sharedId63));await p.evaluate(i=>selectGroup39(i),shared);await p.waitForTimeout(500);
 await add('.group[data-mod-group="'+shared+'"] [data-quick74="modifier"]','Quick shared test','0.00');
 assert(await p.evaluate(()=>{let g=activeLine().groups.find(g=>g.items.some(i=>i[0]==='Quick shared test'));return !!g?.sharedId63&&db.sharedGroups63.some(r=>r.id===g.sharedId63&&r.group.items.some(i=>i[0]==='Quick shared test'))}));
 await add((mobile?'.group-tabs39':'.categories')+' [data-quick74="group"]','Quick group test');assert(await p.evaluate(()=>activeLine().groups.some(g=>g.name==='Quick group test')));
 let n=await p.evaluate(()=>activeLine().groups.findIndex(g=>g.name==='Quick group test'));await p.evaluate(i=>selectGroup39(i),n);await p.waitForTimeout(500);
 await p.locator('.group[data-mod-group="'+n+'"] [data-quick74="modifier"]').first().click();await p.locator('#quickReuse74').click();await p.locator('.reuse-search62').fill('Quick shared test');await p.locator('.reuse-row62:visible input').first().check();await p.locator('#confirm').click();assert(await p.evaluate(()=>activeLine().groups.find(g=>g.name==='Quick group test').items.some(i=>i[0]==='Quick shared test')));
 await p.evaluate(()=>{doneItem();cat='MENU';render()});await add('.product-grid54 [data-quick74="product"]','Quick product test','2.50');assert(await p.evaluate(()=>db.products.some(x=>x.name==='Quick product test'&&x.price===250)));
 await add('.categories [data-quick74="menu"]','QUICK TEST MENU');assert(await p.evaluate(()=>menuNames().includes('QUICK TEST MENU')));
 await p.reload();assert(await p.evaluate(()=>menuNames().includes('QUICK TEST MENU')&&db.products.some(x=>x.name==='Quick product test')));
 assert.deepEqual(errors,[]);await ctx.close();console.log('PASS DEV74 quick entry and snap tabs',viewport);
}}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
