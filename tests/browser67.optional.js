// Real-browser layout check. Requires Node Playwright and an installed Chromium.
const {chromium}=require('playwright'),assert=require('assert'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{const browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_EXECUTABLE?{executablePath:process.env.CHROMIUM_EXECUTABLE}:{}),args:['--no-sandbox']});
try{for(const viewport of [{width:1440,height:900},{width:820,height:1000},{width:390,height:844}]){
 const context=await browser.newContext({viewport,hasTouch:viewport.width<1000,isMobile:viewport.width<700}),p=await context.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.goto(pathToFileURL(path.resolve(__dirname,'../index.html')).href);
 await p.evaluate(()=>customer64());assert(await p.locator('#modal').isVisible());assert(await p.locator('#cust64_name').isVisible());assert.equal(await p.locator('#cust64_address').evaluate(e=>e.tagName),'TEXTAREA');
 const layout=await p.evaluate(()=>{let m=document.querySelector('#modal'),g=m.querySelector('.form-grid67'),r=m.getBoundingClientRect(),inputs=[...m.querySelectorAll('label input,label select,label textarea')];return {fits:r.left>=0&&r.right<=innerWidth+1&&r.top>=0&&r.bottom<=innerHeight+1,cols:getComputedStyle(g).gridTemplateColumns.split(' ').length,fields:inputs.every(e=>e.getBoundingClientRect().width>100&&e.getBoundingClientRect().right<=r.right+1),horizontal:m.scrollWidth<=m.clientWidth+2}});
 assert(layout.fits&&layout.fields&&layout.horizontal,JSON.stringify(layout));assert.equal(layout.cols,viewport.width<=600?1:2);
 await p.locator('#cust64_name').fill('Test Customer');await p.locator('#cust64_address').fill('Test long delivery address');await p.locator('#custGuests64').fill('15');await p.locator('#confirm').click();assert.equal(await p.evaluate(()=>meta36().customer.name),'Test Customer');assert.equal(await p.evaluate(()=>meta36().guests),15);
 await p.evaluate(()=>{customer64();document.body.classList.add('dark')});assert(await p.locator('#cust64_name').isVisible());await p.keyboard.press('Escape');
 for(let n of ['Orders','Inventory','Reports','Cash','Settings','Sales']){await p.evaluate(n=>navigate(n),n);assert(await p.locator('#work').isVisible())}
 assert.deepEqual(errors,[]);await context.close();console.log('PASS browser layout',viewport);
}}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
