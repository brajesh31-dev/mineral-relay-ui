import {spawn} from "node:child_process";
import {mkdir,mkdtemp,readFile,rm,writeFile} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve("site"),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"mineral-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,["--no-sandbox","--headless","--disable-dev-shm-usage","--user-data-dir="+dir,"--remote-debugging-port=0","about:blank"],{stdio:"ignore"});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{for(let j=0;j<100;j++){try{return (await readFile(join(dir,"DevToolsActivePort"),"utf8")).split("\n")[0]}catch{await sleep(70)}}throw Error("Chromium did not start")})();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["keyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const inspect=(m,s)=>expr("(()=>{const e=document.querySelector('mineral-"+m+"');const b=e.shadowRoot.querySelector('input,button,select');return "+s+"})()");




 const evidence=process.env.MINERAL_MOTION_EVIDENCE;
 if(evidence)await mkdir(evidence,{recursive:true});
 const snapshot=async(name,tag)=>{
  if(!evidence)return;
  const clip=await expr("(()=>{const r=document.querySelector("+JSON.stringify(tag)+").getBoundingClientRect();return {x:scrollX+r.x,y:scrollY+r.y,width:r.width,height:r.height,scale:1}})()");
  const shot=await cdp("Page.captureScreenshot",{format:"png",captureBeyondViewport:true,clip});
  await writeFile(join(evidence,name+".png"),Buffer.from(shot.data,"base64"));
 };
 const modes=["prism","azimuth","tray","gate","press","settle","matrix","balance"];
 const deep=(m,s)=>expr("(async()=>{const e=document.querySelector('mineral-"+m+"');const rt=e.shadowRoot;const q=n=>rt.querySelector(n);"+s+"})()");
 const style=(m,s,p)=>deep(m,"return getComputedStyle(q("+JSON.stringify(s)+"))."+p);
 const opacity=async(m,s)=>Number(await style(m,s,"opacity"));
 const waitFor=async(fn,ms=1600,message="visual state timed out")=>{const at=Date.now();while(Date.now()-at<ms){const v=await fn();if(v)return v;await sleep(23)}throw Error(message)};
 const press=type=>cdp("Input.dispatchKeyEvent",{type,key:" ",code:"Space",windowsVirtualKeyCode:32,nativeVirtualKeyCode:32});
 await cdp("Runtime.enable");
 await cdp("Emulation.setDeviceMetricsOverride",{width:1280,height:960,deviceScaleFactor:1,mobile:false});
 await go("/","mineral-prism");
 assert.equal(await expr("document.querySelectorAll('main>section').length"),8);
 const marker=await(await fetch(base+"/version.json")).json();
 assert.equal(marker.version,JSON.parse(await readFile("package.json","utf8")).version);
 assert.equal(marker.sha,process.env.GITHUB_SHA||null);
 await deep("prism","window.changes=[];e.addEventListener('mineral-value-change',ev=>changes.push(ev.detail.value));q('#a').focus()");
 await press("keyDown");
 await waitFor(async()=>Number((await style("prism",".clamp","transform")).split(",").at(-2))>13,2400,"held cradle should preload");
 await sleep(150);
 assert.equal(await inspect("prism","e.value"),0);
 assert.equal(await opacity("prism",".spectrum"),0);
 await snapshot("01-prism-desktop-preload","mineral-prism");
 await press("keyUp");
 assert.equal(await inspect("prism","e.value"),1);
 assert.equal(await inspect("prism","b.getAttribute('aria-pressed')"),"true");
 assert.equal(await opacity("prism",".aura"),0);
 await waitFor(async()=>await opacity("prism",".aura")>.84,2200,"no spectrum crest measured after long hold");
 await snapshot("02-prism-desktop-crest","mineral-prism");
 await waitFor(async()=>await opacity("prism",".aura")===.45);
 assert.equal(await opacity("prism",".spectrum"),.65);
 await snapshot("03-prism-desktop-settled","mineral-prism");
 await key(" ","Space",32);
 await waitFor(async()=>await opacity("prism",".spectrum")===0);
 await key(" ","Space",32);
 let short=0;
 const until=Date.now()+1220;
 while(Date.now()<until){short=Math.max(short,await opacity("prism",".aura"));await sleep(24)}
 assert.ok(short>.61&&short<.83,"a short hold must produce a milder spectrum crest: "+short);
 assert.deepEqual(await expr("changes"),[1,0,1]);
 await go("/azimuth/","mineral-azimuth");
 // The exact Chromium compositor remains real; only this control's frame
 // timestamps are stepped deterministically to guarantee intermediate evidence.
 const motion=await deep("azimuth",`
  const raf=window.requestAnimationFrame,caf=window.cancelAnimationFrame;
  const oldNow=Object.getOwnPropertyDescriptor(performance,"now");
  const jobs=new Map(),angles=[];let id=0,now=performance.now(),peak=0;
  try{
   window.requestAnimationFrame=fn=>{jobs.set(++id,fn);return id};
   window.cancelAnimationFrame=n=>jobs.delete(n);
   Object.defineProperty(performance,"now",{value:()=>now,configurable:true});
   e.value=90;
   for(let i=0;i<52&&jobs.size;i++){
    now+=16;const batch=[...jobs.values()];jobs.clear();for(const fn of batch)fn(now);
    const m=new DOMMatrixReadOnly(getComputedStyle(q(".needle")).transform);
    angles.push(Math.atan2(m.m12,m.m11)*180/Math.PI);
    peak=Math.max(Number(getComputedStyle(q(".aura")).opacity),peak);
   }
   return {angles,peak,remaining:jobs.size};
  }finally{window.requestAnimationFrame=raf;window.cancelAnimationFrame=caf;if(oldNow)Object.defineProperty(performance,"now",oldNow);else delete performance.now}
 `);
 assert.equal(motion.remaining,0);
 assert.ok(motion.angles.length>20&&motion.angles.every(Number.isFinite));
 assert.ok(motion.angles.some(a=>a>104),"analog needle should overshoot");
 assert.ok(Math.abs(motion.angles.at(-1)-101.6)<.06,"analog needle should settle exactly");
 assert.ok(motion.peak>.75,"larger change should give a visible dial crest");
 await snapshot("04-azimuth-desktop-settled","mineral-azimuth");
 await go("/settle/","mineral-settle");
 await deep("settle","window.changes=[];e.addEventListener('mineral-value-change',ev=>changes.push(ev.detail.value));q('#a').focus()");
 await key(" ","Space",32);await waitFor(async()=>await inspect("settle","e.value")>=37,2300,"clock did not advance");
 await key(" ","Space",32);
 const at=await inspect("settle","e.value"),position=await style("settle",".grit","transform");
 await sleep(250);
 assert.equal(await inspect("settle","e.value"),at);
 assert.equal(await style("settle",".grit","transform"),position);
 await snapshot("05-settle-desktop-paused","mineral-settle");
 await key(" ","Space",32);
 await waitFor(async()=>await inspect("settle","e.value")===100,4200,"clock did not complete");
 assert.equal(await opacity("settle",".cloud"),0);
 assert.deepEqual(await expr("changes"),[100]);
 await deep("settle","q('#b').focus()"); await key(" ","Space",32);
 assert.deepEqual(await expr("changes"),[100,0]);
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 await go("/prism/","mineral-prism");
 await deep("prism","q('#a').scrollIntoView({block:'center'})");
 const pt=await deep("prism","const r=q('#a').getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]}); await sleep(165);
 await cdp("Input.dispatchTouchEvent",{type:"touchCancel",touchPoints:[]});
 assert.equal(await inspect("prism","e.value"),0);
 await waitFor(async()=>await style("prism",".clamp","transform")==="matrix(1, 0, 0, 1, 0, 0)");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[pt]});
 await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 assert.equal(await inspect("prism","e.value"),1);
 await waitFor(async()=>await opacity("prism",".aura")>.2);
 await snapshot("06-prism-mobile-crest","mineral-prism");
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const m of modes){
  await go("/"+m+"/","mineral-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true,m);
  assert.equal(await expr(JSON.stringify(modes)+".filter(m=>customElements.get('mineral-'+m)).length"),1,m);
  await deep(m,"q('#a').focus()");
  if(m==="prism"){await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),1);assert.equal(await opacity(m,".aura"),.45);assert.equal(await opacity(m,".spectrum"),.65);await snapshot("07-prism-mobile-reduced","mineral-prism");}
  if(m==="azimuth"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);}
  if(m==="tray"){await key("End","End",35);await key("Enter","Enter",13);assert.equal(await inspect(m,"e.value"),2);assert.equal(await style(m,".cards","transitionDuration"),"0s");}
  if(m==="gate"){await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[76,76]);await deep(m,"q('#b').focus()");await key("End","End",35);assert.deepEqual(await inspect(m,"e.value"),[76,100]);}
  if(m==="press"){for(let i=0;i<4;i++)await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);assert.equal(await deep(m,"return q('#a').disabled"),true);}
  if(m==="settle"){await deep(m,"e.value=56");assert.equal(await deep(m,"return q('progress').value"),56);assert.equal(await opacity(m,".cloud"),0);}
  if(m==="matrix"){await key(" ","Space",32);await deep(m,"rt.querySelectorAll('input[data-bit]')[2].focus()");await key(" ","Space",32);assert.equal(await inspect(m,"e.value"),4);}
  if(m==="balance"){await key("End","End",35);assert.equal(await inspect(m,"e.value"),100);assert.equal(await opacity(m,".right"),.45);}
 }
 assert.deepEqual(errors,[]);
 console.log("Chromium: nine routes and exact Pages identity; prism hold/tap/cancel, deterministic facet poses, settling pause/resume, 390px native keyboard/touch and reduced motion.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
