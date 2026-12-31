const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8'),s=html.match(/<script>([\s\S]*)<\/script>/)[1];
const nodes={},home='https://al775837.github.io/UNIVERSAL-POS/',manifest={build:64,version:'DEV64 TEST',url:home,notes:'Next release'},dialog={open:true};nodes.modal=dialog;
let title='',body='',fetchCount=0,manifestResult=manifest,download='Universal POS const POS_RELEASE=64, POS_HOME=',fail=false,saveOK=true,reloaded='',timer=null;
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;');
let ctx={POS_HOME:home,POS_MANIFEST:home+'version.json',POS_RELEASE:63,URL,location:{origin:new URL(home).origin,pathname:'/UNIVERSAL-POS/',replace:v=>reloaded=v},$:id=>nodes[id],openModal:(t,b)=>{title=t;body=b;for(let k in nodes)if(k!=='modal')nodes[k].isConnected=false;dialog.open=true;for(let m of b.matchAll(/id="([^"]+)"/g))nodes[m[1]]={isConnected:true}},fetch:async url=>{fetchCount++;if(fail)throw Error('offline');return {ok:true,json:async()=>manifestResult,text:async()=>download}},esc,btn:(t,fn)=>'<button onclick="'+fn+'">'+t+'</button>',draft47:null,page:'Sales',applyComment(){},save:()=>saveOK,setTimeout:fn=>{timer=fn},Date,settingCard31:(t,h)=>'<h3>'+t+'</h3>'+h};
vm.createContext(ctx);
vm.runInContext(s.slice(s.indexOf('let offeredUpdate61='),s.indexOf('\n db.ticketId')),ctx);
vm.runInContext(s.slice(s.indexOf('function updateButton61('),s.indexOf('function settingsContext57()')),ctx);
async function run(){
 const r=x=>vm.runInContext(x,ctx);
 assert(r('updateButton61(false)').includes('Updates'));assert(r('updateButton61(true)').includes('phone-update61'));assert(html.includes("join('')+updateButton61(false)"));assert(html.includes("updateButton61(true)"));
 const about=r('about61()');for(let i=1;i<=7;i++)assert(about.includes('Phase '+i));assert(about.includes('No new features'));assert(about.includes('Gift cards'));assert(about.includes('Future release'));assert(about.includes('Needs testing'));
 manifestResult={...manifest,build:63};await r('checkUpdates()');assert(body.includes('up to date'));assert.equal(reloaded,'');
 manifestResult=manifest;await r('checkUpdates()');assert(title==='Update available'&&body.includes('Install update'));assert.equal(reloaded,'');
 download='Universal POS const POS_RELEASE=63, POS_HOME=';await r('installPOSUpdate()');assert(title==='Update not installed'&&reloaded==='');
 await r('checkUpdates()');ctx.draft47={};await r('installPOSUpdate()');assert.equal(title,'Finish current item');ctx.draft47=null;
 await r('checkUpdates()');saveOK=false;await r('installPOSUpdate()');assert.equal(title,'Update not installed');saveOK=true;
 await r('checkUpdates()');download='Universal POS const POS_RELEASE=64, POS_HOME=';await r('installPOSUpdate()');assert.equal(reloaded,'');timer();assert(reloaded.startsWith(home+'?updated=64-'));
 fail=true;await r('checkUpdates()');assert(body.includes('server unavailable'));
 console.log('PASS: toolbar & About markup, seven roadmap phases, current/update-available states, exact release validation, unfinished item and save guards, hosted in-place reload, offline failure.');
}
run().catch(e=>{console.error(e);process.exit(1)})
