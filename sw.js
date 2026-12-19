"use strict";
const CACHE="start-here-ar-v64bf93dccc21b6d6";
const root=new URL("./",self.location.href);
const assets=["course.html","course-en.html","course-tr.html","course.css","course.js","course.pdf","hello-ar.mp3","hello-en.mp3","hello-tr.mp3","qr-reader.js", "app-ar.html", "app-tr.html", "app-en.html","mark-cut.js","mark-depth.js","mark-codes.js","mark-practice.js","mark-utils.js","mark-study.js","mark-icons.js","mark-art.js","mark-engine.js","mark-lab.js","mark-hash.js","mark-motion.css","mark-motion.js","mentor.js","makers.js","speak-replies.zip","screens.json","brands.png","tools.js","experience.css","reader.js", "access.js", "catalog.js", "startup.js", "en.html", "tr.html", "en.js", "tr.js","journey.css","journey.js","index.html","app.js","ai.js","budget.js","coach.js","maker.js","motion.js","platforms.js","slides.js","style.css","ai.css","budget.css","coach.css","maker.css","platforms.css","slides.css","alexandria-ar.woff2","alexandria-latin.woff2","manifest.webmanifest","icon-192.png","icon-512.png"];
const files=new Set(assets.map(file=>new URL(file,root).href));
// A separate cache keeps a failed update away from the active course.
async function stageRelease(){
 const clients=await self.clients.matchAll({type:"window",includeUncontrolled:true});
 const pages=clients.filter(client=>client.url.startsWith(root.href));
 const queue=[...files], cache=await caches.open(CACHE);
 let checked=0, failure=null;
 function report(){
  for(const page of pages)page.postMessage({type:"mark-staging",checked,total:files.size});
 }
 report();
 async function load(){
  while(!failure&&queue.length){
   const url=queue.shift();
   try{
    await cache.add(new Request(url,{cache:"reload",redirect:"error"}));
    checked++;report();
   }catch(error){failure=error;}
  }
 }
 await Promise.all(Array.from({length:4},load));
 if(failure)throw failure;
 await self.skipWaiting();
}
self.addEventListener("install",event=>event.waitUntil(stageRelease()));
self.addEventListener("activate",event=>{
 event.waitUntil((async()=>{
  const names=await caches.keys();
  await Promise.all(names.filter(k=>k.startsWith("start-here-ar-v")&&k!==CACHE).map(k=>caches.delete(k)));
  await self.clients.claim();
 })());
});
self.addEventListener("fetch",event=>{
 const req=event.request;
 if(req.method!=="GET")return;
 const url=new URL(req.url);
 if(url.origin!==root.origin||url.search==="?pack=cut1")return;
 if(url.pathname===root.pathname)url.pathname+="index.html";
 url.search="";url.hash="";
 if(["wllama.wasm","wllama.js"].some(name=>url.href===new URL(name,root).href)&&new URL(req.url).search==="?v=4.1.0"){
  event.respondWith(caches.match(req,{cacheName:"mark-model-q3-v1"}).then(hit=>hit||fetch(req)));return;
 }
 if(["ort.wasm.min.js","ort-wasm.wasm","u2netp.onnx"].some(name=>url.href===new URL(name,root).href)){
  event.respondWith((async()=>{
   const cut=await caches.open("mark-cut-v1").catch(()=>null);
   const hit=await cut?.match(url.href);
   if(hit)return hit;
   const r=await fetch(req);
   if(cut&&r.ok&&!r.redirected)await cut.put(url.href,r.clone()).catch(()=>{});
   return r;
  })());return;
 }
 if(!files.has(url.href))return;
 // Fetch current launch metadata for installed clients, even when an old shell is open.
 if(url.pathname===root.pathname+"manifest.webmanifest"){
  event.respondWith((async()=>{
   try{
    const r=await fetch(req,{cache:"no-cache"});
    if(r.ok&&!r.redirected)return r;
   }catch{}
   return (await caches.match(url.href,{cacheName:CACHE}))||Response.error();
  })());return;
 }
 // Serve audio and PDF range requests from the complete verified offline copy.
 const range=req.headers.get("Range");
 if(range&&/\.(?:mp3|pdf)$/.test(url.pathname)){
  event.respondWith((async()=>{
   const hit=await caches.match(url.href,{cacheName:CACHE});
   if(!hit)return fetch(req);
   const m=/^bytes=(\d*)-(\d*)$/i.exec(range);
   if(!m||(!m[1]&&!m[2]))return hit;
   const blob=await hit.blob(),n=blob.size;
   const start=m[1]?Number(m[1]):Math.max(0,n-Number(m[2]));
   const end=m[1]&&m[2]?Math.min(n-1,Number(m[2])):n-1;
   if(start>=n||end<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+n}});
   const headers=new Headers(hit.headers);
   headers.delete("content-encoding");headers.set("Accept-Ranges","bytes");headers.set("Content-Range","bytes "+start+"-"+end+"/"+n);headers.set("Content-Length",String(end-start+1));
   return new Response(blob.slice(start,end+1,blob.type),{status:206,headers});
  })());return;
 }
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(req)));
});

self.addEventListener("message",event=>{
 if(event.data?.type==="mark-release")event.source?.postMessage({type:"mark-release",version:"4.6.4"});
});
