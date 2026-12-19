"use strict";
const CACHE="start-here-ar-v02c7e3c588976f5f";
const root=new URL("./",self.location.href);
const assets=["mentor.js","makers.js","speak-replies.zip","screens.json","brands.png","tools.js","experience.css","reader.js", "access.js", "catalog.js", "startup.js", "en.html", "tr.html", "en.js", "tr.js","journey.css","journey.js","index.html","app.js","ai.js","budget.js","coach.js","maker.js","motion.js","platforms.js","slides.js","style.css","ai.css","budget.css","coach.css","maker.css","platforms.css","slides.css","alexandria-ar.woff2","alexandria-latin.woff2","manifest.webmanifest","icon-192.png","icon-512.png"];
const files=new Set(assets.map(file=>new URL(file,root).href));
self.addEventListener("install",event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll([...files].map(url=>new Request(url,{cache:"reload"})))).then(()=>self.skipWaiting()));
});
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
 if(url.origin!==root.origin)return;
 if(url.pathname===root.pathname)url.pathname+="index.html";
 url.search="";url.hash="";
 if(!files.has(url.href))return;
 event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(url.href))||fetch(req)));
});

self.addEventListener("message",event=>{
 if(event.data?.type==="mark-release")event.source?.postMessage({type:"mark-release",version:"4.6"});
});
