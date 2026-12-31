const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});try{
for(const viewport of [{width:390,height:844},{width:820,height:1000},{width:1440,height:900}]){
 const c=await b.newContext({viewport,hasTouch:viewport.width<1000,isMobile:viewport.width<700}),p=await c.newPage(),errors=[];p.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});p.on('dialog',d=>d.type()==='confirm'?d.accept():d.dismiss());
 await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 await p.evaluate(()=>{db.saveConfirm='false';cat='Catering';cateringSection53='Taco or Plato Buffet';add('catering53-buffet');setItemQty39(activeLine().id,10);let gi=activeLine().groups.findIndex(g=>g.name==='Protein selections');quickCatalog74(quickScope74('modifier',gi),[{name:'Shrimp test',price:0,portion:1.5}]);selectGroup39(gi)});
 await p.waitForTimeout(500);
 const gi=await p.evaluate(()=>activeLine().groups.findIndex(g=>g.name==='Protein selections'));
 let live=p.locator('.group[data-mod-group="'+gi+'"] .tile').filter({hasText:'Shrimp test'}).first();
 await live.scrollIntoViewIfNeeded();let box=await live.boundingBox();assert(box);
 // real pointer hold, not synthetic layout state
 await p.mouse.move(box.x+box.width/2,box.y+box.height/2);let hit=await p.evaluate(({x,y})=>{let e=document.elementFromPoint(x,y);return {tag:e?.tagName,cls:e?.className,text:e?.textContent?.slice(0,120),descriptor:e&&liveLayoutDescriptor57(liveTarget57(e)||e)}},{x:box.x+box.width/2,y:box.y+box.height/2});assert.equal(hit.descriptor?.name,'Shrimp test',JSON.stringify(hit));await p.mouse.down();await p.waitForTimeout(650);await p.mouse.up();
 await p.waitForTimeout(150);
 assert(await p.locator('#layout58Quick').isVisible(),'exact modifier form did not open: '+await p.evaluate(()=>JSON.stringify({layout:!!layout57,selection:layout57?.selected,hold:!!editHold58,drag:!!editDrag58,html:$('work').innerText.slice(0,500)})));
 assert.equal(await p.locator('#l57name').inputValue(),'Shrimp test');assert.equal(await p.locator('#portion76').inputValue(),'1.5');
 await p.locator('#l57name').fill('Grilled Shrimp');await p.locator('#l57price').fill('0.50');await p.locator('#portion76').fill('2');
 await p.locator('#layout58Quick button[type=submit]').click();
 assert(await p.locator('#work [data-e58=modifier]').filter({hasText:'Grilled Shrimp'}).count());
 // All product modifier groups are present and actually rendered, including Mobile.
 let visibility=await p.evaluate(()=>[...document.querySelectorAll('.edit-group58')].map(el=>({text:el.innerText,rect:el.getBoundingClientRect().height,tiles:el.querySelectorAll('[data-e58=modifier]').length})));assert(visibility.every(x=>x.rect>30));assert(visibility.some(x=>x.text.includes('Protein selections')&&x.text.includes('Grilled Shrimp')));
 let tiles=p.locator('[data-scope58="modifier-'+gi+'"] [data-e58=modifier]');let from=tiles.nth(0),to=tiles.nth(1);await from.scrollIntoViewIfNeeded();await to.scrollIntoViewIfNeeded();let f=await from.boundingBox(),t=await to.boundingBox(),first=await from.innerText(),second=await to.innerText();
 await p.mouse.move(f.x+f.width/2,f.y+f.height/2);await p.mouse.down();await p.mouse.move(t.x+t.width/2,t.y+t.height/2,{steps:12});await p.waitForTimeout(120);await p.mouse.up();await p.waitForTimeout(400);assert.equal(await tiles.nth(0).innerText(),second,'drag reorder failed');

 await p.locator('button').filter({hasText:/^Save layout$/}).click();
 assert(await p.evaluate(()=>activeLine().groups.some(g=>g.items.some(x=>x[0]==='Grilled Shrimp'&&x[1]===50))));
 assert(await p.evaluate(()=>prepRows64(activeLine()).some(x=>x.name==='Grilled Shrimp'&&x.qty===20)));
 assert.equal(await p.evaluate(()=>lineTotal(activeLine())),18500);
 // Reopen directly at renamed modifier; delete and save.
 await p.evaluate(i=>selectGroup39(i),gi);await p.waitForTimeout(500);
 live=p.locator('.group[data-mod-group="'+gi+'"] .tile').filter({hasText:'Grilled Shrimp'}).first();await live.scrollIntoViewIfNeeded();box=await live.boundingBox();
 await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.waitForTimeout(650);await p.mouse.up();
 assert.equal(await p.locator('#l57name').inputValue(),'Grilled Shrimp');await p.locator('#layout58Quick [data-delete76]').click();assert(await p.evaluate(()=>layout57&&!product57().groups.some(g=>g.items.some(x=>x[0]==='Grilled Shrimp'))),'staged deletion failed');await p.locator('button').filter({hasText:/^Save layout$/}).click();assert(await p.evaluate(()=>!layout57),'save layout was not applied');
 assert(await p.evaluate(()=>!db.products.find(x=>x.id==='catering53-buffet').groups.some(g=>g.items.some(x=>x[0]==='Grilled Shrimp'))&&!Object.values(activeLine().mods).some(x=>x.name==='Grilled Shrimp')&&!prepRows64(activeLine()).some(x=>x.name==='Grilled Shrimp')));
 assert.equal(await p.evaluate(()=>lineTotal(activeLine())),18000);
 // Category selection in inline editor navigates to real child items.
 await p.evaluate(()=>{doneItem();cat='Catering';cateringSection53='';render()});
 let category=p.locator('[data-section53]').filter({hasText:'Taco or Plato Buffet'}).first();await category.scrollIntoViewIfNeeded();box=await category.boundingBox();await p.mouse.move(box.x+box.width/2,box.y+box.height/2);await p.mouse.down();await p.waitForTimeout(650);await p.mouse.up();
 assert(await p.evaluate(()=>layout57.section==='Taco or Plato Buffet'&&product57().id==='catering53-buffet'));
 assert(await p.locator('.edit-group58').filter({hasText:'Protein selections'}).count());
 await p.locator('[data-e58=section]').filter({hasText:'Burrito Packs'}).click();assert(await p.evaluate(()=>layout57.section==='Burrito Packs'&&menuProducts57().length===2));
 await p.locator('.context-edit76 button').click();assert.equal(await p.locator('#l57name').inputValue(),'Burrito Packs');await p.keyboard.press('Escape');
 await p.locator('button').filter({hasText:/^Cancel$/}).first().click();
 assert.deepEqual(errors,[]);
 for(const tab of ['Orders','Inventory','Reports','Cash','Settings','Sales']){await p.evaluate(t=>{page=t;render()},tab);assert(await p.locator('#work').count());}
 await c.close();console.log('PASS DEV76 contextual edit, delete, prep and receipt amounts, category drill-down, app screens',viewport);
}
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
