const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),fs=require('fs'),{pathToFileURL}=require('url');
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox'],...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});try{
 for(const viewport of [{width:390,height:844},{width:820,height:1000},{width:1440,height:900}]){
  const c=await b.newContext({viewport,hasTouch:viewport.width<1000,isMobile:viewport.width<700}),p=await c.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
  await p.evaluate(logo=>{db.saveConfirm='false';cat='Catering';cateringSection53='Taco or Plato Buffet';add('catering53-buffet');setItemQty39(activeLine().id,10);let gi=activeLine().groups.findIndex(g=>g.name==='Protein selections');quickCatalog74(quickScope74('modifier',gi),[{name:'Shrimp test',price:0,portion:1.5}]);selectGroup39(gi);meta36().customer={name:'Test Customer',phone:'555-0100',address:'Test address'};db.receiptConfig={...db.receiptConfig,headerName:'Test Restaurant',logo:logo,name:false};window.printCalls77=[];window.printDocument66=(...args)=>window.printCalls77.push(args);},'data:image/png;base64,'+fs.readFileSync(path.resolve(__dirname,'../icon-192.png')).toString('base64'));
  const prep=p.locator('.prep-print65');assert.equal(await prep.count(),1);assert.equal(await prep.innerText(),'Prep Receipt');await prep.click();
  const modal=p.locator('#modal'),scroll=p.locator('.prep-scroll77'),print=p.locator('#prepPrint77');
  assert(await modal.isVisible());assert(await print.isVisible());assert.equal(await p.evaluate(()=>window.printCalls77.length),0);
  assert(await scroll.locator('.prep-logo77 img').isVisible());assert((await scroll.innerText()).includes('Test Customer'));
  for(const name of ['Vegetarian selections','Protein selections','Salsas & extras','Dessert'])assert((await scroll.innerText()).includes(name),name);
  const protein=scroll.locator('.prep-check64').filter({hasText:'Shrimp test'});assert((await protein.innerText()).includes('15 oz'));
  let state=await p.evaluate(()=>{let s=document.querySelector('.prep-scroll77'),a=document.querySelector('.prep-actions77'),d=document.querySelector('#modal');let rect=a.getBoundingClientRect(),bounds=d.getBoundingClientRect();return {over:s.scrollHeight>s.clientHeight,side:s.scrollWidth<=s.clientWidth+1,visible:rect.bottom<=innerHeight&&rect.top>=bounds.top&&rect.bottom<=bounds.bottom+1&&bounds.left>=0&&bounds.right<=innerWidth+1}});
  assert(state.over&&state.side&&state.visible,JSON.stringify(state));
  const before=await print.boundingBox();await scroll.evaluate(el=>el.scrollTop=el.scrollHeight);const after=await print.boundingBox();assert(Math.abs(before.y-after.y)<1,'print action moved');assert(await scroll.locator('.prep-sign65').isVisible());
  await print.click();assert.equal(await p.evaluate(()=>window.printCalls77.length),1);assert(await p.evaluate(()=>window.printCalls77[0][1].includes('Shrimp test')&&window.printCalls77[0][1].includes('15 oz')&&window.printCalls77[0][4]==='prep'));assert(await modal.isVisible());
  await p.locator('.prep-actions77 button').last().click();assert(!await modal.isVisible());
  await prep.click();await p.keyboard.press('Escape');assert(!await modal.isVisible());
  await prep.click();let box=await modal.boundingBox();await p.mouse.click(1,Math.max(1,box.y-3));assert(!await modal.isVisible());
  await prep.click();await p.evaluate(()=>{db.theme='dark';document.body.classList.add('dark')});assert(await print.isVisible());assert.equal(await scroll.locator('article').evaluate(el=>getComputedStyle(el).color),'rgb(23, 23, 23)');await p.locator('.prep-actions77 button').last().click();
  await p.evaluate(()=>currentReceipt32());assert(await modal.locator('#receipt .rc-paper').isVisible());assert.equal(await modal.locator('.prep-scroll77').count(),0);assert.equal(await p.evaluate(()=>window.printCalls77.length),1);await modal.locator('button').filter({hasText:'Print / PDF'}).click();assert(await p.evaluate(()=>window.printCalls77[1][4]==='customer'));await p.keyboard.press('Escape');
  for(const tab of ['Orders','Inventory','Reports','Cash','Settings','Sales']){await p.evaluate(t=>{page=t;render()},tab);assert(await p.locator('#work').isVisible());let bad=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2);assert(!bad,tab+' document overflow');}
  assert.deepEqual(errors,[]);await c.close();console.log('PASS DEV77 in-app preview, group portions, logo, stationary print footer, close/Escape/backdrop, dark mode and customer receipt',viewport);
 }
}finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
