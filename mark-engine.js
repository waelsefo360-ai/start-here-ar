"use strict";
// Dedicated, opt-in engine. The only remote request is the pinned public GGUF.
(() => {
 const source="https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/50968a4468ef4233ed78cd7c3de230dd1d61a56b/Qwen3-0.6B-Q4_K_M.gguf";
 const digest="ac2d97712095a558e31573f62f466a3f9d93990898b0ec79d7c974c1780d524a";
 const bytes=396705472, store="mark-model-q3-v1",key="./q3-0.6-q4";
 const assets=["./wllama.js?v=4.1.0","./wllama.wasm?v=4.1.0"];
 let model=null,aborter=null,releaseTimer;
 const check=(signal)=>{if(signal.aborted)throw new window.DOMException("Cancelled","AbortError")};
 async function release(){
  clearTimeout(releaseTimer);
  const old=model;model=null;
  if(old)await old.exit().catch(()=>{});
 }
 async function download(signal,tick){
  const storage=await navigator.storage?.estimate?.().catch(()=>null);
  if(storage&&storage.quota>0&&storage.quota-storage.usage<bytes+12000000)throw new window.DOMException("Storage","QuotaExceededError");
  const cache=await window.caches.open(store);
  await import("./mark-hash.js");
  const hash=await window.hashwasm.createSHA256();
  hash.init();
  for(const path of assets){
   check(signal);
   if(await cache.match(path))continue;
   const file=await fetch(path,{signal,redirect:"error"});
   if(!file.ok)throw Error("engine");
   await cache.put(path,file);
  }
  let loaded=0,last=-1;
  const response=await fetch(source,{credentials:"omit",referrerPolicy:"no-referrer",signal});
  if(response.status!==200||!response.body)throw Error("network");
  const verified=response.body.pipeThrough(new window.TransformStream({
   transform(chunk,controller){
    check(signal);loaded+=chunk.length;
    if(loaded>bytes)throw Error("oversize");
    hash.update(chunk);controller.enqueue(chunk);
    const percent=Math.floor(loaded*100/bytes);
    if(percent!==last){last=percent;tick(loaded);}
   },
   flush(){
    check(signal);
    if(loaded!==bytes||hash.digest()!==digest)throw Error("integrity");
   }
  }));
  await cache.put(key,new Response(verified,{headers:{"Content-Type":"application/octet-stream","X-Model":digest}}));
  check(signal);
 }
 const run=async task=>{
  if(aborter)throw Error("busy");
  clearTimeout(releaseTimer);
  aborter=new AbortController();
  try{return await task(aborter.signal);}
  finally{aborter=null;if(model)releaseTimer=setTimeout(release,window.markResources?.light?12000:60000);}
 };
 async function load(signal){
  if(model?.isModelLoaded())return model;
  const saved=await window.caches.match(key,{cacheName:store});
  if(!saved||saved.headers.get("X-Model")!==digest)throw Error("missing");
  const file=await saved.blob();
  if(file.size!==bytes)throw Error("missing");
  const {Wllama}=await import("./wllama.js?v=4.1.0");
  check(signal);
  const current=new Wllama({default:assets[1]},{suppressNativeLog:true});
  model=current;
  try{
   await current.loadModel([file],{n_ctx:1024,n_threads:1,n_batch:window.markResources?.light?48:128,n_ubatch:window.markResources?.light?48:128,n_gpu_layers:0,rpc_workers:0});
   check(signal);
   return current;
  }catch(e){await release();throw e;}
 }
 const clean=str=>String(str).replaceAll("<|","").replaceAll("|>","").replace(/<\/?think>/gi,"").trim();
 const grammar='root ::= ("sea" | "mountain" | "city" | "desert" | "forest" | "space") " " ("sunset" | "day" | "night" | "dawn") " " ("boat" | "rocket" | "house" | "balloon" | "moon" | "none") " " ("gold" | "coral" | "blue" | "violet" | "mint")';
 const complete=async(input,system,plan,token)=>run(async signal=>{
  const engine=await load(signal);check(signal);
  const prompt="<|im_start|>system\n"+clean(system)+"<|im_end|>\n<|im_start|>user\n"+clean(input)+" /no_think<|im_end|>\n<|im_start|>assistant\n<think>\n\n</think>\n\n";
  let answer="";
  await engine.createCompletion({prompt,stream:true,abortSignal:signal,max_tokens:plan?25:180,temperature:plan ? .12 : .32,top_p:.88,
   stop:["<|im_end|>","<|im_start|>"],...(plan?{grammar}:{}),
   onData:chunk=>{
    if(signal.aborted)return;
    answer+=chunk.choices?.[0]?.text||"";
    if(!plan)token(answer);
   }});
  check(signal);
  if(!answer.trim())throw Error("empty");
  return answer.trim();
 });
 window.markEngine={
  ready:async()=>{if(!("caches" in window)||location.protocol==="file:")return false;return (await window.caches.match(key,{cacheName:store}))?.headers.get("X-Model")===digest},
  install:tick=>run(signal=>download(signal,tick)),
  complete,get busy(){return !!aborter;},
  stop(){aborter?.abort();return release();},
  async remove(){if(aborter)return;await release();await window.caches.delete(store);}
 };
 // Install only on demand. Store each verified asset atomically so a retry can skip completed files.
 const vision="mark-cut-v1";
 const packs={
  cut:{files:[["./ort.wasm.min.js", 145070, "654435ead2d823e56d5893ec53be49f6ddb7e827096561aae63501071470cf23"], ["./ort-wasm.wasm", 9726745, "969afd00c79afead28a90b6acd01bd64abe4b5ac8bc9650c3dee3aefc6e0cea6"], ["./u2netp.onnx", 4574861, "309c8469258dda742793dce0ebea8e6dd393174f89934733ecc8b14c76f4ddd8"]],store:vision},
  ai:{files:[["./wllama.js?v=4.1.0", 117737, "2ecbe275d43cfcfb853d431dc4a988bfb39252410b4d647f51db867aa7d117c7"], ["./wllama.wasm?v=4.1.0", 10126184, "4479bbad00e1d88b434c846313ceac3e47b4fb96107e691546e78ea3d99f62f5"]],store}
 };
 const lang=document.documentElement.lang,t=(ar,en,tr)=>lang==="en"?en:lang==="tr"?tr:ar;
 const box=document.getElementById("voicePack");
 const mb=n=>(n/1000000).toFixed(1);
 const listeners=new Set();
 const usable=window.isSecureContext&&location.protocol!=="file:"&&window.caches&&window.TransformStream&&window.WebAssembly;
 const available=t("جاهز على هذا الجهاز","Ready on this device","Cihazda hazır");
 const cancelText=t("إلغاء التنزيل","Cancel download","İndirmeyi iptal et");
 const retry=t("أعد المحاولة","Retry","Tekrar dene");
 const offline=t("اتصل بالإنترنت للتنزيل","Connect to download","İndirmek için bağlan");
 const unsupported=t("افتح الموقع من متصفّح حديث","Open the site in a current browser","Siteyi güncel tarayıcıda aç");
 const failed=t("تعذّر التنزيل. تحقّق من الاتصال.","Download failed. Check the connection.","İndirme başarısız. Bağlantıyı kontrol et.");
 const intro=document.createElement("h3");
 intro.textContent=t("إضافات حسب حاجتك","Optional downloads","İsteğe bağlı indirmeler");
 intro.className="mpHeading";box.append(intro);
 const event=pack=>{for(const f of listeners)f(pack)};
 const progress=(pack,n)=>{
  const pct=pack.ready?100:Math.min(99,Math.floor(100*n/pack.total));
  if(pack.last===pct&&n>0&&!pack.ready)return;
  pack.last=pct;pack.n=n;
  pack.meter.value=pct;
  pack.readout.textContent=pct+"% · "+mb(n)+" / "+mb(pack.total)+" MB";
  event(pack);
 };
 function state(pack,message){
  pack.message=message;pack.status.textContent=message;
  pack.btn.textContent=pack.pending?cancelText:pack.ready?t("فتح","Open","Aç"):pack.tried?retry:t("تنزيل","Download","İndir");
  pack.btn.disabled=!usable;pack.drop.hidden=!pack.ready;
  pack.last=-1;progress(pack,pack.ready?pack.total:pack.n||0);
 }
 for(const [kind,pack] of Object.entries(packs)){
  pack.id=kind;pack.n=0;pack.ready=false;pack.pending=null;
  pack.name=kind==="cut"?t("عزل الخلفية","Background removal","Arka planı kaldır"):t("ذكاء المحادثة والرسم","Chat and art AI","Sohbet ve çizim modeli");
  pack.total=pack.files.reduce((n,a)=>n+a[1],0)+(kind==="ai"?bytes:0);
  const card=document.createElement("article");card.className="mpCard";card.dataset.pack=kind;
  card.innerHTML=`<strong>${pack.name}</strong><bdi dir="ltr"></bdi><progress max="100" value="0" aria-label="${pack.name}"></progress><small role="status"></small><div><button class="primary"></button><button hidden>${t("إزالة","Remove","Kaldır")}</button></div>`;
  box.append(card);
  [pack.btn,pack.drop]=card.querySelectorAll("button");
  pack.meter=card.querySelector("progress");pack.status=card.querySelector("small");pack.readout=card.querySelector("bdi");
  pack.btn.onclick=()=>{
   if(pack.pending){pack.pending.abort();return}
   if(pack.ready){navigate(kind==="cut"?"#learn/cutout":"#helper/chat");return}
   start(kind).catch(()=>{});
  };
  pack.drop.onclick=async()=>{
   if(!pack.confirm){pack.confirm=true;pack.drop.textContent=t("اضغط للتأكيد","Confirm removal","Onayla");
    setTimeout(()=>{pack.confirm=false;pack.drop.textContent=t("إزالة","Remove","Kaldır")},4500);return}
   pack.confirm=false;
   try{
    if(kind==="ai"){if(window.markEngine.busy)return;await window.markEngine.remove()}
    else await window.caches.delete(vision);
    resetPack(kind);
   }catch{state(pack,t("تعذّرت الإزالة","Removal failed","Kaldırılamadı"))}
  };
  state(pack,usable?t("اختياري","Optional","İsteğe bağlı"):unsupported);
  if(usable)checkPack(pack);
 }
 function resetPack(kind){
  const pack=packs[kind];pack.n=0;pack.ready=false;pack.tried=false;
  state(pack,t("غير مثبّت","Not installed","Kurulu değil"));
 }
 async function checkPack(pack){
  try{
   const entries=await Promise.all(pack.files.map(([path])=>window.caches.match(path,{cacheName:pack.store})));
   const modelOK=pack.id==="cut"||await window.markEngine.ready();
   if(pack.pending||pack.tried||pack.ready)return;
   pack.n=entries.reduce((total,v,i)=>total+(v?pack.files[i][1]:0),0);
   pack.ready=entries.every(Boolean)&&modelOK;
   if(pack.ready)state(pack,available);else progress(pack,pack.n);
  }catch{/* Download button remains available on a temporary storage failure. */}
 }
 async function getFiles(pack,signal){
  const cache=await window.caches.open(pack.store);
  let done=0;
  for(const [path,size,expected] of pack.files){
   check(signal);
   if(!(await cache.match(path))){
    const file=await fetch(path+(pack.id==="cut"?"?pack=cut1":""),{signal,redirect:"error",credentials:"omit"});
    if(!file.ok||!file.body)throw Error("file");
    const data=new Uint8Array(size);
    const reader=file.body.getReader();
    let n=0;
    for(;;){
     const {value,done:end}=await reader.read();if(end)break;
     check(signal);
     if(n+value.length>size){await reader.cancel();throw Error("size")}
     data.set(value,n);n+=value.length;progress(pack,done+n);
    }
    const observed=Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",data)),v=>v.toString(16).padStart(2,"0")).join("");
    if(n!==size||observed!==expected)throw Error("integrity");
    check(signal);
    const type=path.includes(".wasm?")||path.endsWith(".wasm")?"application/wasm":path.includes(".js")?"text/javascript":"application/octet-stream";
    await cache.put(path,new Response(data,{headers:{"Content-Type":type}}));
   }
   done+=size;progress(pack,done);
  }
  return done;
 }
 async function start(kind){
  const pack=packs[kind];
  if(pack.ready)return;
  if(pack.pending)return pack.promise;
  if(!usable)throw Error("unsupported");
  if(kind==="ai"&&window.markEngine.busy)throw Error("busy");
  const ctl=pack.pending=new AbortController();pack.tried=true;pack.n=0;
  state(pack,t("أبقِ التطبيق مفتوحًا أثناء التنزيل.","Keep the app open during download.","İndirme sırasında uygulamayı açık tut."));
  const deadline=setTimeout(()=>ctl.abort(),kind==="cut"?150000:1200000);
  pack.promise=(async()=>{
   try{
    const offset=await getFiles(pack,ctl.signal);check(ctl.signal);
    if(kind==="ai"){
     ctl.signal.addEventListener("abort",()=>window.markEngine.stop(),{once:true});
     await window.markEngine.install(n=>progress(pack,offset+n));
    }
    pack.ready=true;pack.pending=null;state(pack,available);
   }catch(e){
    pack.pending=null;pack.n=0;
    const msg=e.name==="QuotaExceededError"?t("حرّر مساحة وأعد المحاولة.","Free space and retry.","Yer açıp tekrar dene."):ctl.signal.aborted?t("توقّف التنزيل","Download stopped","İndirme durdu"):navigator.onLine?failed:offline;
    state(pack,msg);throw e;
   }finally{clearTimeout(deadline)}
  })();
  return pack.promise;
 }
 window.markPacks={packs,start,reset:resetPack,subscribe(fn){listeners.add(fn);return ()=>listeners.delete(fn)},get busy(){return Object.values(packs).some(v=>v.pending)}};


 window.addEventListener("pagehide",()=>{for(const pack of Object.values(packs))pack.pending?.abort();window.markEngine.stop()});
})();
