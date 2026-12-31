// Optional browser smoke test. Requires Playwright and a working Chromium installation.
// Run: node tests/browser64.optional.js (or CHROMIUM_EXECUTABLE=/path/to/chromium node tests/browser64.optional.js)
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox']});
try{for(let view of [{width:1280,height:800},{width:820,height:1000},{width:390,height:844}]){
 let c=await browser.newContext({viewport:view,hasTouch:view.width<1000,isMobile:view.width<700}),p=await c.newPage(),errors=[];
 p.on('pageerror',e=>errors.push(e.message));await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 await p.locator('[data-cat]').filter({hasText:/^Catering$/i}).click();
 await p.locator('[data-section53="Taco or Plato Buffet"]').click();
 assert.equal(await p.evaluate(()=>activeLine().prep64.kind),'buffet');
 await p.evaluate(()=>setItemQty39(activeLine().id,10));
 assert.equal(await p.evaluate(()=>totals().sub),18000);
 assert(await p.locator('.prep-info64').isVisible());
 assert(await p.evaluate(()=>!!document.querySelector('.donebar button')&&document.querySelector('.donebar button').getBoundingClientRect().height>0));
 await p.evaluate(()=>{window.prepCapture=undefined;window.printPrepDocument65=o=>{window.prepCapture=prepMarkup64(o)}});await p.evaluate(()=>{let c=document.querySelector('.item-comment');if(!c.getClientRects().length||c.offsetWidth===0){selectGroup39(activeLine().groups.length,false)}});await p.evaluate(()=>document.querySelector('.prep-print65').click());assert((await p.evaluate(()=>prepCapture)).includes('30 oz'));assert.equal(await p.locator('#work .donebar button').count(),await p.evaluate(()=>mobile30()?2:1));
 await p.evaluate(()=>{document.body.focus()});await p.keyboard.press('Enter');assert.equal(await p.evaluate(()=>activeLine()),null);
 for(let n of ['Orders','Inventory','Reports','Cash','Settings','Sales']){await p.evaluate(n=>navigate(n),n);assert(await p.locator('#work').isVisible())}
 assert.deepEqual(errors,[]);await c.close();console.log('PASS browser',view);
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
