const fs=require('fs'),vm=require('vm'),assert=require('assert'),path=require('path');
const s=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8').match(/<script>([\s\S]*)<\/script>/)[1];let listeners={},closed=[];
const make=(id)=>({id,open:true,events:{},getBoundingClientRect:()=>({left:100,right:400,top:100,bottom:400}),addEventListener(n,fn){this.events[n]=fn},close(){this.open=false;closed.push(id)}});
let dialogs=['modal','layout58Quick','quickItem37','mobileNav50'].map(make),ctx={document:{querySelectorAll:()=>dialogs,addEventListener(n,fn){listeners[n]=fn}},closeQuickItem37:()=>dialogs[2].close(),closeNavigation50:()=>dialogs[3].close()};
vm.createContext(ctx);vm.runInContext(s.slice(s.indexOf('function closePopup59('),s.indexOf('// DEV58 — same Sales')),ctx);
const event=(d,x,y,key)=>({target:d,clientX:x,clientY:y,key,preventDefault(){this.prevented=true},stopImmediatePropagation(){this.stopped=true}});
for(let d of dialogs){let inside=event(d,200,200),outside=event(d,10,10);d.events.pointerdown(inside);d.events.click(outside);assert(d.open);d.events.pointerdown(outside);d.events.click(outside);assert(!d.open&&outside.stopped&&outside.prevented);d.open=true;let esc=event({closest:()=>d},0,0,'Escape');listeners.keydown(esc);assert(!d.open&&esc.prevented&&esc.stopped)}
assert.equal(closed.length,8);
console.log('PASS: all four dialog types close safely on backdrop click and Escape; drag beginning inside does not dismiss; click propagation suppressed.');
