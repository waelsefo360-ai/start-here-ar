/* MarkLearn — navigation, learning resources and device features. */
(()=>{
 "use strict";
 const lang=document.documentElement.lang, ar=lang==="ar", tr=lang==="tr";
 const t=(a,e,u)=>ar?a:tr?u:e;
 const single=!!window.singleEdition;
 const local=location.protocol==="file:";
 const storeLang="mark.learn.locale";
 const start=t("المسار","Your path","Yolun");
 const install=t("تثبيت التطبيق","Install app","Uygulamayı kur");
 const back=t("رجوع","Back","Geri");
 const listen=t("اسمع مارك","Listen","Dinle");
 const mark=t("مارك ليرن","MarkLearn","MarkLearn");
 const onHome=()=>location.hash===""||location.hash==="#home";
 const goLanguage=(to)=>{
  const origin=history.state?.mark?.parent;
  const section=/^#settings(?:\/appearance)?$/.test(location.hash)&&/^#[A-Za-z0-9/-]+$/.test(origin)&&!origin.startsWith("#settings")?origin:location.hash;
  if(single)return location.pathname+"?lang="+to+section;
  if(!local&&/\/app-(ar|tr|en)\.html$/.test(location.pathname))return "./app-"+to+".html"+section;
  return (to==="ar"?local?"./index.html":"./":"./"+to+".html")+section;
 };
 try{
  const pref=localStorage.getItem(storeLang);
  if(ar&&onHome()&&!single&&["en","tr"].includes(pref)&&window.performance.getEntriesByType("navigation")[0]?.type!=="back_forward"){
   location.replace(goLanguage(pref));return;
  }
 }catch{/* Arabic is the default when storage is not available. */}
 const flag=(code,content)=>`<svg class="flag" aria-hidden="true" viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" data-country="${code}">${content}</svg>`;
 const star='<path d="M0-5 1.123-1.545 4.755-1.545 1.817.59 2.94 4.045 0 1.91-2.94 4.045-1.817.59-4.755-1.545-1.123-1.545Z"/>';
 const flags={
 ar:flag("SY",'<path fill="#007a3d" d="M0 0h60v14H0z"/><path fill="#fff" d="M0 13.33h60v13.34H0z"/><path fill="#111" d="M0 26.67h60V40H0z"/>'+[15,30,45].map(x=>`<g fill="#ce1126" transform="translate(${x} 20)">${star}</g>`).join("")),
 tr:flag("TR",'<path fill="#e30a17" d="M0 0h60v40H0z"/><circle cx="21" cy="20" r="10" fill="white"/><circle cx="23.5" cy="20" r="8" fill="#e30a17"/><g fill="white" transform="translate(34.5 20) rotate(-18)">'+star+'</g>'),
 en:flag("GB",'<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0 0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0 0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>')
 };
 const langs={ar:"العربية",tr:"Türkçe",en:"English"};
 const langBar=document.createElement("div");
 langBar.className="languages";langBar.dir="ltr";langBar.setAttribute("role","group");
 langBar.setAttribute("aria-label",t("اللغة","Language","Dil"));
 langBar.innerHTML=Object.entries(langs).map(([k,label])=>`<button data-lang="${k}" title="${label}" lang="${k}" aria-label="${label} ${k.toUpperCase()}" aria-pressed="${lang===k}">${flags[k]}<span>${label}</span></button>`).join("");
 for(const b of langBar.children)b.onclick=()=>{
  if(b.dataset.lang===lang)return;
  try{localStorage.setItem(storeLang,b.dataset.lang);}catch{/* This switch still works. */}
  location.assign(goLanguage(b.dataset.lang));
 };
 const current=document.createElement("button");
 current.className="currentLocale";current.setAttribute("aria-label",langs[lang]+" · "+lang.toUpperCase());
 current.innerHTML=flags[lang]+"<span>"+lang.toUpperCase()+"</span>";
 current.onclick=()=>{
  if(location.hash!=="#settings/appearance")navigate("#settings/appearance");
  $("languagesPanel").scrollIntoView({block:"start"});
  langBar.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 document.querySelector(".tools").prepend(current);
 $("install").querySelector("h1").textContent=install;
 $("utility").innerHTML=`<button id="pageBack" aria-label="${back}">${icon("back")}<span>${back}</span></button>
 <button id="hearMark" aria-expanded="false" aria-controls="spoken"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4m4-7v10m5-14v18m5-15v12m4-8v4"/></svg><span>${listen}</span></button>
`;
 $("pageBack").onclick=goBack;
 const pinned=window.matchMedia("(display-mode: standalone)");
 const installKey="marklearn.install.v1";
 const standalone=()=>pinned.matches||navigator.standalone===true||matchMedia("(display-mode: window-controls-overlay)").matches;
 const readInstall=()=>{try{return localStorage.getItem(installKey)||"";}catch{return "";}};
 const setInstall=value=>{try{if(value)localStorage.setItem(installKey,value);else localStorage.removeItem(installKey);}catch{}};
 let pending=window.markInstall,installed=standalone(),remembered=readInstall();
 if(pending&&!installed&&remembered==="installed"){remembered="";setInstall("");}
 if(installed){remembered="installed";setInstall(remembered);}
 const skipPrompt=()=>installed||!!remembered;
 const manage=t("التطبيق والبيانات","App and data","Uygulama ve veriler");
 const webHome=siteURL+(ar?"":lang+".html");
 const installedText=t("مارك ليرن مثبّت","MarkLearn installed","MarkLearn kurulu");
 const requestedText=t("طلبت إضافة مارك ليرن. تحقّق من الأيقونة على جهازك.","You requested installation. Look for the icon on your device.","Kurulum istendi. Cihazındaki simgeyi kontrol et.");
 const hiddenText=t("دعوة التثبيت مخفية","Install suggestion hidden","Kurulum önerisi gizli");
 function installStatus(){
  return installed?installedText:remembered==="requested"||remembered==="installed"?requestedText:hiddenText;
 }
 function browserTools(){
  const section=$("deviceSettings");
  if(!section||$("browserAddress"))return;
  const help=t("لو فتح الرابط تطبيقًا قديمًا، الصقه في شريط عنوان المتصفح. على أندرويد، افتح إعدادات الهاتف ثم التطبيقات ثم مارك ليرن ثم الفتح تلقائيًا. أوقف «فتح الروابط المتوافقة» إذا ظهر الخيار.","If an older app opens, paste this link in the browser address bar. On Android, go to Settings → Apps → MarkLearn → Open by default. Turn off “Open supported links” if available.","Eski uygulama açılırsa bağlantıyı tarayıcının adres çubuğuna yapıştır. Android’de Ayarlar → Uygulamalar → MarkLearn → Varsayılan olarak aç bölümünde varsa “Desteklenen bağlantıları aç” seçeneğini kapat.");
  const copy=t("نسخ رابط الموقع","Copy website link","Site bağlantısını kopyala");
  section.querySelector("#appAvailable").insertAdjacentHTML("beforebegin",`<details class="webAddress device"><summary>`+icon("globe")+t("رابط المتصفح","Browser link","Tarayıcı bağlantısı")+`</summary>
   <p>`+help+`</p><input id="browserAddress" dir="ltr" readonly aria-label="`+copy+`">
   <div class="buttons"><button type="button" id="copyWebLink">`+icon("link")+copy+`</button><span id="browserResult" role="status"></span></div></details>`);
  const field=$("browserAddress"),msg=$("browserResult");
  field.value=webHome;
  field.onfocus=()=>field.select();
  $("copyWebLink").onclick=async()=>{
   try{await navigator.clipboard.writeText(webHome);msg.textContent=t("نُسخ الرابط","Copied","Kopyalandı")}
   catch{field.focus();field.select();msg.textContent=t("انسخ الرابط المحدّد","Copy the selected link","Seçili bağlantıyı kopyala")}
  };
 }

 function syncInstall(){
  if($("installLink")){
   $("installLink").hidden=skipPrompt();
   $("installLink").parentElement.hidden=skipPrompt();
   $("appAvailable").hidden=!skipPrompt();
   $("appAvailable").textContent=installStatus();
   $("installHide").checked=skipPrompt();
   $("installHide").parentElement.hidden=installed;
  }
 }

 const apple=/iPhone|iPod|iPad/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(navigator.userAgent);
 const devices=[
 [icon("phone")+" iPhone · iPad",t("افتح هذا الموقع في سفاري. من زر المشاركة اختر «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» إن ظهر، ثم اضغط «إضافة».","Open this site in Safari. Tap Share, then Add to Home Screen. Enable Open as Web App if offered and tap Add.","Siteyi Safari’de aç. Paylaş menüsünden Ana Ekrana Ekle’yi seç. Varsa Web Uygulaması Olarak Aç’ı etkinleştir ve Ekle’ye dokun.")],
 [icon("phoneAdd")+" Android",t("افتح الموقع في Chrome. من قائمة النقاط الثلاث اختر «إضافة إلى الشاشة الرئيسية» ثم «تثبيت» إن ظهر. بعض الأجهزة تتيح اختصارًا فقط.","Open in Chrome. Use the three-dot menu, Add to Home screen, then Install if available. Some devices only offer a shortcut.","Chrome’da üç noktalı menüyü aç. Ana ekrana ekle ve varsa Yükle’yi seç. Bazı cihazlarda yalnızca kısayol eklenebilir.")],
 [icon("laptop")+" "+t("الكمبيوتر","Computer","Bilgisayar"),t("في Chrome أو Edge اضغط أيقونة التثبيت بجانب عنوان الموقع إن ظهرت، أو ابحث عن «تثبيت» في قائمة المتصفح. على Mac يمكنك استخدام «إضافة إلى شريط الأيقونات» من قائمة ملف في سفاري عند توفرها.","In Chrome or Edge look for Install in the address bar or browser menu. On Mac, Safari may offer File → Add to Dock.","Chrome veya Edge’de adres çubuğundan ya da menüden Yükle’yi seç. Mac’te Safari’nin Dosya menüsünde Dock’a Ekle seçeneğini kullanabilirsin.")]];
 function renderInstall(){
  const preferred=apple?0:android?1:2;
  syncInstall();
  $("install").dataset.ready=skipPrompt()?"yes":"no";
  $("install").querySelector("h1").textContent=skipPrompt()?manage:install;
  if(skipPrompt()){
   $("installBody").innerHTML=`<div class="box"><h2>${icon("check")}${installStatus()}</h2><a class="btn primary" href="#home">${start}${icon("arrow")}</a><a class="btn" href="#settings/device">${manage}</a></div>`;
   return;
  }
  $("installBody").innerHTML=`<div class="box installPanel">${document.querySelector(".brand svg").outerHTML}<div><h2>${mark}</h2><p>${installed?t("التطبيق مثبّت على هذا الجهاز.","Already installed here.","Bu cihazda kurulu."):t("افتح دروسك من أيقونة مارك. بعد التحميل الأول، تعمل التمارين دون اتصال. تحتاج المواقع والفيديوهات الخارجية إلى الإنترنت.","Open lessons from Mark’s icon. Practice works offline after the first full load. External sites and videos need a connection.","Dersleri Mark simgesinden aç. İlk tam yüklemeden sonra çevrimdışı çalışabilirsin. Dış siteler ve videolar internet gerektirir.")}</p></div>
  ${local?`<a class="btn primary" href="${siteURL}#install">${t("افتح الموقع للتثبيت","Open live site to install","Kurulum için siteye git")}</a>`:pending&&!installed?`<button id="installNow" class="primary">${icon("install")}${install}</button>`:""}</div>
  ${[preferred,...[0,1,2].filter(i=>i!==preferred)].map(i=>`<details class="device" data-device="${i}" ${i===preferred?"open":""}><summary>${devices[i][0]}</summary><p>${devices[i][1]}</p></details>`).join("")}
  <a class="go" href="#home">${start}${icon("arrow")}</a>`;
  if($("installNow"))$("installNow").onclick=async()=>{
   const prompt=pending;if(!prompt)return;
   pending=null;window.markInstall=null;
   try{await prompt.prompt();if((await prompt.userChoice).outcome==="accepted"&&!installed){remembered="requested";setInstall(remembered);}}catch{/* Manual choices remain visible */}
   renderInstall();
  };
 }
 function markInstalled(){
  installed=true;remembered="installed";pending=null;setInstall(remembered);renderInstall();
 }
 window.addEventListener("beforeinstallprompt",event=>{
  event.preventDefault();pending=event;
  if(!standalone()&&remembered==="installed"){installed=false;remembered="";setInstall("");}
  renderInstall();
 });
 // Chromium can signal acceptance before Android has installed the package.
 window.addEventListener("appinstalled",()=>{
  pending=null;window.markInstall=null;
  if(standalone())return markInstalled();
  if(!installed){remembered="requested";setInstall(remembered);renderInstall();}
  detectInstall();
 });
 pinned.addEventListener("change",()=>{if(standalone())markInstalled();else{installed=false;renderInstall();detectInstall();}});
 window.addEventListener("storage",e=>{if(e.key===installKey){remembered=readInstall();installed=standalone();renderInstall();detectInstall();}});
 window.addEventListener("pageshow",()=>{if(standalone())markInstalled();else{remembered=readInstall();renderInstall();detectInstall();}});
 renderInstall();
 function detectInstall(){
  if(standalone()||local||!navigator.getInstalledRelatedApps)return;
  const manifest=new URL("./manifest.webmanifest",location.href).href;
  navigator.getInstalledRelatedApps().then(related=>{
   if(related.some(r=>r.platform==="webapp"&&r.url===manifest))markInstalled();
  }).catch(()=>{});
 }
 detectInstall();
 const videos=window.markPracticeVideos(ar,tr,t);
 const extra=document.createElement("div");extra.id="currentVideo";
 $("course").after(extra);
 const speech=$("spoken"),hear=$("hearMark");
const pref=(k,fallback)=>{try{return localStorage.getItem("mark."+k)||fallback;}catch{return fallback;}};
 const remember=(k,v)=>{try{localStorage.setItem("mark."+k,v);}catch{/* Optional storage */}};
 const settings=t("الإعدادات","Settings","Ayarlar");
 $("utility").insertAdjacentHTML("afterbegin",`<a id="quickLearn" href="#learn">${icon("tools")}<span>${t("52 أداة","52 tools","52 araç")}</span></a><a id="quickSettings" href="#settings">${icon("settings")}<span>${settings}</span></a>`);
 $("preferences").querySelector("h1").textContent=settings;
 $("utility").insertAdjacentHTML("beforeend",`<a id="prefs" href="#settings" aria-label="${settings}" title="${settings}">${icon("settings")}<span>${settings}</span></a>`);
 const bundle={...window.markBundles,replies:window.markReplies,tools:window.markArchive.tools,pocket:window.markArchive.pocket};
// The browser manages memory and CPU. Use coarse device hints only to choose work sizes.
 const lightweight=()=>!!(navigator.connection?.saveData||navigator.deviceMemory&&navigator.deviceMemory<=4||navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=4);
 const resources=window.markResources={mode:pref("performance","auto"),
  get light(){return this.mode==="light"||this.mode==="auto"&&lightweight()}};
 const audioPref="speaker."+lang;
 let selected=pref(audioPref,lang);
 if(!Object.hasOwn(window.markBundles,selected))selected=lang;
 const versionedCache="marklearn-audio-v1";
 const packFile=k=>"./speak-"+k+".zip?v="+bundle[k].hash.slice(0,12);
 const spec=window.markArchive,keys=Object.keys(spec.lang),embedded=!!window.markEmbedded;
 const storageKey="marklearn-voice-"+location.pathname.replace(/[^/]*$/,"");
 const namespace=spec.hash.slice(0,16);
 const fullPath="./MarkLearn.zip?pack="+namespace;
 const savedKey="voiceBlob",sliceKey=k=>namespace+"-"+k;
 const partList=keys.flatMap(k=>spec.lang[k].parts.map((digest,i)=>{
  const from=i*spec.part, length=Math.min(spec.part,bundle[k].bytes-from);
  return {k,digest,from,length,key:sliceKey(k)+"-"+i};
 }));
 const zipType="application/zip",audioType="audio/mpeg";
 let voiceBlob=null,dbTask=null;
 const localCopies=new Map(),shortCache=new Map();
 // One durable Blob. Read only the bytes for the requested clip, including after a cold start.
 function database(){
  if(dbTask)return dbTask;
  dbTask=new Promise((resolve,reject)=>{
   const req=indexedDB.open(storageKey,1);
   req.onupgradeneeded=()=>req.result.createObjectStore("files");
   req.onsuccess=()=>{
    const db=req.result;
    db.onversionchange=()=>{db.close();dbTask=null;};
    db.onclose=()=>{dbTask=null;};
    resolve(db);
   };
   req.onerror=req.onblocked=()=>reject(req.error||Error("storage"));
  }).catch(e=>{dbTask=null;throw e;});
  return dbTask;
 }
 async function transaction(mode,action){
  const db=await database();
  return new Promise((resolve,reject)=>{
   const tx=db.transaction("files",mode);
   const result=action(tx.objectStore("files"));
   tx.oncomplete=()=>resolve(result?.result);
   tx.onabort=tx.onerror=()=>reject(tx.error||Error("storage"));
  });
 }
 const read=key=>transaction("readonly",store=>store.get(key));
 const partKeys=async()=>new Set(await transaction("readonly",store=>store.getAllKeys()));
 const unpack=value=>Uint8Array.from(window.atob(value),c=>c.charCodeAt(0));
 const hash=async bytes=>Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
 const fullReady=()=>embedded||!!voiceBlob;
 let speed=Number(pref("rate","1"));
 if(![.85,1,1.15,1.3,1.5].includes(speed))speed=1;
 function bundled(k,id){
  const [from,size]=bundle[k].index[id];
  if(voiceBlob&&k!=="replies"){
   const pos=spec.lang[k].offset+from;
   return voiceBlob.slice(pos,pos+size,audioType);
  }
  if(embedded){
   const raw=unpack(window.markEmbedded[k].slice(Math.floor(from/3)*4,Math.ceil((from+size)/3)*4));
   return new Blob([raw.subarray(from%3,from%3+size)],{type:audioType});
  }
  return localCopies.get(k)?.slice(from,from+size,audioType);
 }
 const packed=async k=>{
  if(embedded)return new Blob([unpack(window.markEmbedded[k])],{type:zipType});
  if(voiceBlob)return voiceBlob.slice(spec.lang[k].offset,spec.lang[k].offset+bundle[k].bytes,zipType);
  return localCopies.get(k);
 };
 async function openLibrary(){
  if(embedded||local)return;
  const record=await read(savedKey).catch(()=>null);
  voiceBlob=record?.id===namespace&&record.file?.size===spec.size?record.file:null;
  if(record?.id===namespace&&record.bytes?.byteLength===spec.size)voiceBlob=new Blob([record.bytes],{type:zipType});
  // Older packs contain an identical prefix. The assembler verifies hashes before persisting.
  const reuse=(id,file)=>{
   const count=id==="b882bbf050d760a3"&&file?.size===72609384?4:
    id==="031039019d6ec8f6"&&file?.size===60541826?3:0;
   for(const k of keys.slice(0,count)){
    const start=spec.lang[k].offset;
    localCopies.set(k,file.slice(start,start+bundle[k].bytes,zipType));
   }
  };
  if(record&&!voiceBlob)reuse(record.id,record.file||(record.bytes&&new Blob([record.bytes])));
  if(voiceBlob||!window.caches)return;
  const cache=await caches.open(versionedCache);
  for(const id of ["b882bbf050d760a3","031039019d6ec8f6"]){
   if(localCopies.size>=(id==="b882bbf050d760a3"?4:3))break;
   const previous=await cache.match("./MarkLearn.zip?pack="+id);
   if(previous)reuse(id,await previous.blob());
  }
  const fallback=await cache.match(fullPath);
  if(fallback){
   const file=await fallback.blob();
   if(file.size===spec.size){voiceBlob=file;return;}
  }
  for(const k of keys){
   const res=await cache.match(packFile(k));
   if(res){
    const file=await res.blob();
    if(file.size===bundle[k].bytes&&await hash(await file.arrayBuffer())===bundle[k].hash)localCopies.set(k,file);
   }
  }
 }
 const ready=openLibrary().catch(()=>{});
 const dataRange=async(k,from,length,signal,onProgress)=>{
  const res=await fetch(packFile(k),{headers:{Range:"bytes="+from+"-"+(from+length-1)},signal});
  if(!res.ok)throw Error("network");
  if(onProgress&&res.status===206&&res.body?.getReader){
   const reader=res.body.getReader(),bytes=new Uint8Array(length);
   let received=0,last=0;
   for(;;){
    const {done,value}=await reader.read();
    if(done)break;
    received+=value.length;
    if(received>length){await reader.cancel();throw Error("range");}
    bytes.set(value,received-value.length);
    const now=performance.now();
    if(now-last>90){onProgress(received);last=now;}
   }
   if(received!==length)throw Error("short");
   return bytes.buffer;
  }
  // Read the response directly. WebKit can deny a temporary Blob read
  // while the user is navigating away with several clips in flight.
  const data=await res.arrayBuffer();
  if(res.status===206&&data.byteLength===length)return data;
  if(res.status===200&&data.byteLength===bundle[k].bytes&&await hash(data)===bundle[k].hash){
   localCopies.set(k,new Blob([data],{type:zipType}));
   return data.slice(from,from+length);
  }
  throw Error("range");
 };
 async function requestClip(k,id){
  await ready;
  const saved=bundled(k,id);
  if(saved)return saved;
  const [from,length,digest]=bundle[k].index[id];
  const bytes=await dataRange(k,from,length,window.AbortSignal?.timeout?.(20000));
  if(await hash(bytes)!==digest)throw Error("clip");
  return new Blob([bytes],{type:audioType});
 }
 function clip(k,id){
  if(Object.hasOwn(bundle.replies.index,k+id)){id=k+id;k="replies";}
  else if(Object.hasOwn(bundle.pocket.index,k+id)){id=k+id;k="pocket";}
  else if(Object.hasOwn(bundle.tools.index,k+id)){id=k+id;k="tools";}
  const saved=bundled(k,id);
  if(saved)return saved;
  const name=k+"/"+id;
  if(shortCache.has(name))return shortCache.get(name);
  const load=requestClip(k,id).then(value=>{
   if(shortCache.get(name)===load)shortCache.set(name,value);
   return value;
  },err=>{if(shortCache.get(name)===load)shortCache.delete(name);throw err;});
  shortCache.set(name,load);
  if(shortCache.size>(resources.light?4:12))shortCache.delete(shortCache.keys().next().value);
  return load;
 }


 const dispose=a=>{
  if(!a)return;
  a.pause();if(a.src.startsWith("blob:"))URL.revokeObjectURL(a.src);
  a.removeAttribute("src");a.load();
 };
 const voiceText=t("صوت مارك","Mark’s voice","Mark’ın sesi");
 const rates=()=>[.85,1,1.15,1.3,1.5].map(n=>`<option value="${n}" ${n===speed?"selected":""}>${n}×</option>`).join("");
 const speakerOptions=()=>Object.entries(langs).map(([k,label])=>`<option value="${k}" ${k===selected?"selected":""}>${label}</option>`).join("");

 const categories=[
  ["audio","chat",t("الاستماع","Listen","Dinle"),"voicePanel"],
  ["downloads","download",t("التنزيل","Download","İndir"),"voicePack"],
  ["appearance","palette",t("المظهر","Display","Görünüm"),"languagesPanel"],
  ["motion","spark",t("الحركة","Motion","Hareket"),"motionPanel"],
  ["device","phone",t("الجهاز","Device","Cihaz"),"deviceSettings"]
 ];
 $("prefsBody").insertAdjacentHTML("beforebegin",`<div class="prefShortcuts">
  <a id="installLink" href="#install">${icon("install")}<span>${install}</span></a>
 </div>`);
 const homeSlider=$("home").querySelector(".hero");
 $("prefsBody").innerHTML=`<div class="prefMenu" role="group" aria-label="${settings}">${categories.map(([key,ic,name])=>`<a href="#settings/${key}" data-pref="${key}">${icon(ic)}<span>${name}</span>${key==="downloads"?'<small id="packBadge"></small>':""}</a>`).join("")}</div><section class="box prefGroup" id="voicePanel"><h2>${icon("chat")} ${voiceText}</h2>
 <p>${t("مارك يشرح لك بصوت مولّد ويتوقّف عند دورك. اختَر لغته وسرعته.","Mark’s synthetic voice guides you and waits for your turn. Choose a language and speed.","Mark yapay sesiyle anlatır ve sıranı bekler. Dilini ve hızını seç.")}</p>
 <label>${t("لغة الشرح","Audio language","Anlatım dili")}<select id="voiceName">${speakerOptions()}</select></label>
 <label>${t("سرعة الكلام","Speech speed","Konuşma hızı")}<select id="voiceRate" lang="en" dir="ltr">${rates()}</select></label>
 <div class="buttons audioPair"><button id="voiceTry" class="primary">${icon("video")} ${t("اسمع عيّنة","Preview","Dene")}</button><a href="#settings/downloads" class="btn">${icon("download")}${t("حفظ الصوت","Save audio","Sesi kaydet")}</a></div>
 <div id="voiceSample"></div><p id="sampleNotice" role="status" class="note"></p>
 <div id="readerPrefs"></div></section>
 <section class="box prefGroup" id="voicePack" hidden>
 <h2>${icon("download")} ${t("صوت مارك بلا إنترنت","Mark offline","Çevrimdışı Mark")}</h2>
 <p>${t("ملف واحد لكل الدروس. يُحفظ داخل التطبيق ويعمل تلقائيًا بعد التنزيل.","One file for every lesson. Saved in the app and used automatically.","Tüm dersler tek dosyada. Uygulamaya kaydedilir ve otomatik kullanılır.")}</p>
 <div class="packTile">
 <div class="packTop"><strong>${t("اللغات الثلاث","All languages","Üç dil")}</strong><bdi dir="ltr">${(spec.size/1e6).toFixed(1)} MB</bdi></div>
 <div class="packLangs">${keys.filter(k=>Object.hasOwn(window.markBundles,k)).map(k=>`<span lang="${k}">${flags[k]}${langs[k]}</span>`).join("")}</div>
 <div class="packRead"><bdi id="packRatio" dir="ltr">0%</bdi><progress id="packProgress" max="100" value="0" aria-label="${t("تقدّم التنزيل","Download progress","İndirme ilerlemesi")}"></progress></div>
 <div class="packTop"><span role="status" id="packStatus"></span><bdi id="packSize" dir="ltr"></bdi></div>
 <button class="primary" id="voiceSave" disabled></button>
 <button id="voicePause" hidden>${icon("clock")}${t("إيقاف مؤقت","Pause","Duraklat")}</button>
 <a class="btn primary" id="packPlay" href="#journey/1" hidden>${icon("video")}${t("ابدأ الدرس الأول","Start lesson 1","İlk derse başla")}</a>
 </div>
 <p class="note" id="packHint">${t("خليك بالصفحة أثناء التنزيل. إذا انقطع الاتصال، نكمل من آخر جزء محفوظ.","Keep this page open. If interrupted, resume from the last saved part.","Sayfayı açık tut. Bağlantı kesilirse son kaydedilen bölümden devam edebilirsin.")}</p>
 <details id="voiceBackup"><summary>${t("النسخ الاحتياطي والمساحة","Backup and storage","Yedek ve depolama")}</summary>
 <button id="voiceFile" hidden>${icon("download")}${t("تنزيل نسخة ZIP واحدة","Export one ZIP","Tek ZIP indir")}</button>
 <label>${t("استعادة ملف مارك ليرن","Restore MarkLearn file","MarkLearn dosyasını geri yükle")}<input id="voiceImport" type="file" accept=".zip,application/zip"></label>
 <button id="voiceDelete" hidden>${t("إزالة الصوت من هذا الجهاز","Remove saved audio","Kayıtlı sesi sil")}</button>
 <div id="confirmVoice" hidden><p>${t("إزالة الصوت المحفوظ؟ تقدّم الدروس سيبقى.","Remove saved audio? Your progress will stay.","Kayıtlı ses silinsin mi? İlerlemen korunur.")}</p><div class="buttons"><button id="cancelVoice">${t("إلغاء","Cancel","İptal")}</button><button id="removeVoice">${t("إزالة","Remove","Sil")}</button></div></div>
 </details></section>

 <section class="box prefGroup" id="languagesPanel"><h2>${icon("languages")} ${t("اللغة والمظهر","Language and theme","Dil ve tema")}</h2>
 <label>${t("مظهر التطبيق","Theme","Tema")}<select id="appMode"><option value="auto">${t("مثل الجهاز","Device","Cihaza göre")}</option><option value="light">${t("نهاري","Light","Açık")}</option><option value="dark">${t("ليلي · أسود وأزرق","Midnight blue","Gece mavisi")}</option></select></label>
 <label>${t("حجم نص الدروس","Lesson text","Ders metni")}<select id="textSize"><option value="normal">${t("عادي","Standard","Normal")}</option><option value="large">${t("كبير","Large","Büyük")}</option><option value="larger">${t("أكبر","Extra large","Daha büyük")}</option></select></label>
 </section>
 <section class="box prefGroup" id="motionPanel" hidden><h2>${icon("spark")} ${t("الحركة واللمس","Motion and touch","Hareket ve dokunma")}</h2>
 <label class="autoSetting"><input type="checkbox" id="autoPlay"> ${t("تشغيل الشرائح تلقائيًا","Autoplay slides","Slaytları otomatik oynat")}</label>
 <label class="autoSetting"><input type="checkbox" id="calmMode"> ${t("تقليل الحركة","Reduce motion","Hareketi azalt")}</label>
 <label class="autoSetting"><input type="checkbox" id="touchNext"> ${t("السحب بين خطوات الرحلة","Swipe between steps","Adımlar arasında kaydır")}</label>
 <p class="note">${t("اسحب أفقيًا في مساحة الشرح. تظلّ حقول الكتابة مخصّصة للتحرير.","Swipe over the explanation, away from form fields.","Metin alanlarının dışında, açıklama üzerinde yatay kaydır.")}</p></section>
 <section class="box prefGroup" id="deviceSettings"><h2>${icon("phone")} ${manage}</h2>
 <p>${t("الدروس على جهازك. لا يتطلّب التعلّم حسابًا. يمكنك مسح نتيجة المسار وحدها من دون إزالة حزم الصوت.","Practice without signing in. Resetting your progress keeps your downloaded audio.","Hesap gerekmez. Ders ilerlemesini sıfırlamak ses paketlerini silmez.")}</p>
 <p id="appAvailable" class="note" hidden></p>
 <label class="autoSetting"><input type="checkbox" id="installHide">${t("إخفاء دعوة التثبيت","Hide install suggestion","Kurulum önerisini gizle")}</label>
 <div class="buttons"><button id="prefReset">${icon("clock")} ${t("مراجعة مسح التقدّم","Review reset","Sıfırlamayı incele")}</button></div></section>`;
 $("languagesPanel").querySelector("h2").after(langBar);
 $("deviceSettings").insertAdjacentHTML("beforeend",`<details id="deviceCare"><summary>${icon("calc")} ${t("الأداء والتخزين","Performance and storage","Performans ve depolama")}</summary>
 <label>${t("استهلاك الموارد","Resource use","Kaynak kullanımı")} <select id="resourceMode"><option value="auto">${t("تلقائي حسب الجهاز","Automatic","Otomatik")}</option><option value="light">${t("خفيف","Light","Hafif")}</option><option value="balanced">${t("متوازن","Balanced","Dengeli")}</option></select></label>
 <p id="resourceStatus" role="status"></p><small>${t("يخفّض الوضع الخفيف دقّة معاينة المجسّم وعدد إطارات الفيديو، ويحرّر نموذج الذكاء من الذاكرة أسرع. تبقى الملفات المحفوظة على جهازك.","Light mode reduces preview resolution and video frame rate and unloads the idle AI model sooner. Saved files stay on your device.","Hafif mod önizleme çözünürlüğünü ve video kare hızını azaltır, boşta kalan modeli erken kapatır. Dosyaların korunur.")}</small>
 <p id="spaceEstimate" dir="auto"></p><div class="buttons"><button id="trimMemory">${t("تحرير الذاكرة المؤقتة","Release idle memory","Geçici belleği boşalt")}</button>
 <a href="#helper/chat">${t("إدارة النموذج","Manage AI","Modeli yönet")}</a><a href="#settings/downloads">${t("إدارة الصوت","Manage audio","Sesleri yönet")}</a></div>
 <p>${t("تبقى ملاحظاتك ومهامك ومفضّلة الأدوات في هذا المتصفح حتى تمسحها.","Notes, tasks and favorite tools are stored in this browser until cleared.","Notlar, görevler ve favoriler sen silene kadar bu tarayıcıda kalır.")}</p>
 <button id="clearStudy">${t("مسح بيانات الأدوات","Clear tool data","Araç verilerini sil")}</button>
 <div id="confirmStudy" hidden><p>${t("حذف الملاحظات والمهام والبطاقات والمفضّلة؟ سيبقى تقدّم الدروس والصوت.","Delete notes, tasks, cards and favorites? Lessons and audio stay.","Notlar, görevler, kartlar ve favoriler silinsin mi? Ders ilerlemesi ve sesler korunur.")}</p>
 <button id="keepStudy">${t("إلغاء","Cancel","Vazgeç")}</button> <button id="eraseStudy">${t("تأكيد الحذف","Confirm deletion","Silmeyi onayla")}</button></div></details>`);
 const performanceChoice=$("resourceMode"),stateLine=$("resourceStatus");
 performanceChoice.value=resources.mode;
 const describe=()=>{stateLine.textContent=resources.light?t("الأداء الخفيف مفعّل","Light mode active","Hafif mod etkin"):t("الأداء المتوازن مفعّل","Balanced mode active","Dengeli mod etkin")};
 performanceChoice.onchange=()=>{resources.mode=performanceChoice.value;remember("performance",resources.mode);describe()};
 $("deviceCare").ontoggle=async()=>{
  $("confirmStudy").hidden=true;
  if(!$("deviceCare").open)return;
  describe();
  try{
   const {usage,quota}=await navigator.storage.estimate();
   if(Number.isFinite(usage)&&Number.isFinite(quota))$("spaceEstimate").textContent=t("تقدير استخدام هذا النطاق من حصة المتصفّح","Estimated origin usage out of browser quota","Tarayıcı kotasından bu alan adının tahmini kullanımı")+" · "+Math.ceil(usage/1e6)+" / "+Math.round(quota/1e6)+" MB";
  }catch{/* Estimation is optional. */}
 };
 $("trimMemory").onclick=async()=>{
  shortCache.clear();window.markCutResult=null;
  if(!window.markEngine?.busy)await window.markEngine?.stop();
  stateLine.textContent=t("تم تحرير المقاطع المؤقتة والصورة السابقة.","Temporary clips and the last cutout were released.","Geçici klipler ve son kesim bellekten kaldırıldı.");
 };
 $("clearStudy").onclick=()=>{$("confirmStudy").hidden=false;$("keepStudy").focus()};
 $("keepStudy").onclick=()=>{$("confirmStudy").hidden=true;$("clearStudy").focus()};
 $("eraseStudy").onclick=()=>{
  const ok=window.markStudy?.clear();
  $("keepStudy").click();
  stateLine.textContent=ok?t("مُسحت بيانات الأدوات","Tool data cleared","Araç verileri silindi"):t("تعذّر المسح","Could not clear data","Veriler silinemedi");
 };
 $("installHide").onchange=()=>{
  remembered=$("installHide").checked?"hidden":"";
  setInstall(remembered);renderInstall();
 };
 browserTools();syncInstall();
 function settingsTab(){
  const key=location.hash.split("/")[1];
  const active=categories.some(([k])=>k===key)?key:"audio";
  if($("prefsBody").dataset.category===active)return;
  $("prefsBody").dataset.category=active;
  for(const [k,, ,id] of categories){
   $(id).hidden=k!==active;
   const link=document.querySelector(`[data-pref="${k}"]`);
   if(active===k)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
  }
 }
 settingsTab();
 $("prefReset").onclick=()=>{
  if($("resetInline").hidden)$("reset").click();
  $("resetInline").scrollIntoView({block:"center"});
 };
 function option(name,defaultValue,apply){
  const control=$(name),checkbox=control.type==="checkbox";
  const value=pref(name,defaultValue);
  if(checkbox)control.checked=value==="yes";else control.value=value;
  control.onchange=()=>{
   const v=checkbox?control.checked?"yes":"no":control.value;
   remember(name,v);apply(v);
  };
  apply(value);
 }
 option("textSize","normal",v=>document.documentElement.dataset.size=v);
 option("touchNext","yes",()=>{});
 option("calmMode","no",v=>{
  document.documentElement.classList.toggle("calm",v==="yes");
  if(v==="yes"&&window.slidesRunning())$("slidePlay").click();
 });
 const status=$("packStatus"),hint=$("packHint"),ordinaryHint=hint.textContent;
 const failed=t("تعذّر الحفظ. تحقّق من الاتصال والمساحة ثم تابع.","Check your connection and storage, then resume.","Bağlantını ve depolamayı kontrol edip devam et.");
 const waitText=t("جارٍ الحفظ…","Saving…","Kaydediliyor…");
 const pendingText=t("توقّف مؤقتًا","Paused","Duraklatıldı");
 const finishText=t("جاهز بلا إنترنت","Ready offline","Çevrimdışı hazır");
 const confirmText=t("جارٍ التحقّق…","Verifying…","Doğrulanıyor…");
 const sizeText=n=>(n/1e6).toFixed(1)+" MB";
 const total=keys.reduce((n,k)=>n+bundle[k].bytes,0);
 let job=null,version=0,pausedByUser=false,autoContinue=false;
 let sampleId=0;
 const stopSample=()=>{sampleId++;const node=$("voiceSample").querySelector("audio");if(node){guide.quiet(node);dispose(node);document.body.classList.remove("isVoicing");}$("voiceSample").replaceChildren();$("sampleNotice").textContent="";};
 function progress(bytes,complete=false){
  const pct=complete?100:Math.min(99,Math.floor(100*bytes/total));
  $("packSize").textContent=sizeText(complete?spec.size:bytes);
  $("packRatio").textContent=pct+"%";$("packProgress").value=pct;
  $("packBadge").textContent=complete?finishText:pct+"%";
 }
 function paintDownload(bytes,message=""){
  const done=fullReady(),busy=!!job;
  progress(bytes,done);
  status.textContent=message||(done?finishText:busy?waitText:bytes?pendingText:t("لم يبدأ التنزيل","Not downloaded","İndirilmedi"));
  $("voiceSave").hidden=busy||done;
  $("voiceSave").disabled=false;
  $("voiceSave").innerHTML=icon("download")+(bytes?t("متابعة التنزيل","Resume download","İndirmeye devam et"):t("حفظ الملف داخل التطبيق","Save in app","Uygulamaya kaydet"));
  $("voicePause").hidden=!busy||job?.importing||job?.finishing;
  $("voicePause").disabled=false;
  $("packPlay").hidden=!done;
  $("voiceFile").hidden=!done;
  $("voiceDelete").hidden=busy||embedded||!(done||bytes||localCopies.size);
  $("voiceImport").parentElement.hidden=embedded||busy;
  $("voiceBackup").hidden=busy;
  $("confirmVoice").hidden=true;
  hint.textContent=done?t("سيعمل الصوت من هذا الجهاز. مسح بيانات الموقع يزيل الملف.","Audio plays from this device. Clearing site data removes it.","Ses bu cihazdan çalınır. Site verilerini silersen dosya da silinir."):ordinaryHint;
  if(!busy&&!done&&localCopies.size)hint.textContent=t("سنعيد استخدام اللغات المحفوظة تلقائيًا.","Saved languages will be reused.","Kayıtlı diller yeniden kullanılacak.");
 }
 const update=async(message="")=>{
  if(job)return;
  const v=++version;
  await ready;
  const saved=fullReady()||local?new Set():await partKeys().catch(()=>new Set());
  if(v!==version||job)return;
  const sum=partList.reduce((n,item)=>n+(saved.has(item.key)?item.length:0),0);
  paintDownload(sum,message);
 };
 async function commitFile(file){
  if(file.size!==spec.size)throw Error("size");
  // Publish in one transaction. A cancelled or failed operation cannot overwrite a working copy.
  // Several WebKit ports reject Blob writes and block subsequent transactions.
  // Use the response cache there, falling back to a single typed buffer.
  const webkit=/AppleWebKit/.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);
  const write=payload=>transaction("readwrite",store=>{store.clear();store.put({id:namespace,...payload},savedKey);});
  let inCache=false;
  if(webkit&&window.caches){
   try{
    const cache=await caches.open(versionedCache);
    await cache.put(fullPath,new Response(file,{headers:{"Content-Type":zipType}}));
    inCache=true;
   }catch{/* If caching is disabled use the database. */}
  }
  if(inCache)await transaction("readwrite",store=>store.clear()).catch(()=>{});
  else if(webkit)await write({bytes:await file.arrayBuffer()});
  else await write({file});
  voiceBlob=file;shortCache.clear();localCopies.clear();
  if(window.caches)try{
   const cache=await caches.open(versionedCache);
   const current=new URL(fullPath,location.href);
   for(const req of await cache.keys()){
    const u=new URL(req.url);
    if(u.origin===current.origin&&u.pathname===current.pathname&&(!inCache||u.href!==current.href))await cache.delete(req);
   }
   for(const k of keys)await cache.delete(packFile(k));
  }catch{/* The verified file is already available. */}
 }
 function assemble(parts){
  return new Blob([...keys.flatMap(k=>[unpack(spec.lang[k].prefix),...parts[k]]),unpack(spec.end)],{type:zipType});
 }
 // Two range requests at most. Persist each verified part, including across app restarts.
 async function transfer(task){
  const saved=await partKeys();
  const work=partList.filter(item=>!saved.has(item.key));
  let received=total-work.reduce((n,item)=>n+item.length,0);
  progress(received);
  const partial=new Map();
  const showProgress=()=>progress(received+Array.from(partial.values()).reduce((a,b)=>a+b,0));
  async function load(item){
   const {key,from,k,length,digest}=item;
   for(let tries=0;tries<2;tries++){
    if(task.stop.signal.aborted)throw Error("paused");
    const controller=new AbortController();
    const abort=()=>controller.abort();
    task.stop.signal.addEventListener("abort",abort,{once:true});
    const timer=setTimeout(abort,45000);
    try{
     const copy=localCopies.get(k);
     const bytes=copy?await copy.slice(from,from+length).arrayBuffer():await dataRange(k,from,length,controller.signal,n=>{partial.set(key,n);showProgress();});
     if(await hash(bytes)!==digest)throw Error("part");
     if(task.stop.signal.aborted)throw Error("paused");
     await transaction("readwrite",store=>store.put(bytes,key));
     partial.delete(key);received+=length;showProgress();
     return;
    }catch(error){
     partial.delete(key);showProgress();
     if(task.stop.signal.aborted||tries||navigator.onLine===false||error.name==="QuotaExceededError")throw error;
     await new Promise(resolve=>setTimeout(resolve,650));
    }finally{clearTimeout(timer);task.stop.signal.removeEventListener("abort",abort);}
   }
  }
  let failure;
  const worker=async()=>{
   try{while(work.length&&!task.stop.signal.aborted)await load(work.shift());}
   catch(err){failure??=err;task.stop.abort();}
  };
  await Promise.all(Array.from({length:navigator.connection?.saveData?1:2},worker));
  if(failure||task.stop.signal.aborted)throw failure||Error("paused");
  task.finishing=true;paintDownload(total,confirmText);
  const parts=Object.fromEntries(keys.map(k=>[k,[]]));
  for(const item of partList){
   const part=await read(item.key);
   if(part?.byteLength!==item.length||await hash(part)!==item.digest){
    await transaction("readwrite",store=>store.delete(item.key));
    throw Error("verification");
   }
   parts[item.k].push(new Blob([part]));
  }
  await commitFile(assemble(parts));
 }
 async function startDownload(){
  if(fullReady()||job)return;
  const task=job={stop:new AbortController()};
  version++;pausedByUser=false;autoContinue=false;
  $("voiceSave").disabled=true;
  let message="";
  try{
   await ready;
   if(!fullReady()){
    const prev=await partKeys();
    const bytes=partList.reduce((n,item)=>n+(prev.has(item.key)?item.length:0),0);
    paintDownload(bytes,waitText);
    navigator.storage?.persist?.().catch(()=>{});
    await transfer(task);
   }
  }catch{
   autoContinue=!pausedByUser&&navigator.onLine===false;
   message=pausedByUser?pendingText:autoContinue?t("نكمل عند عودة الاتصال","Resuming when online","Bağlantı gelince devam edecek"):failed;
  }finally{
   job=null;await update(message);
   if(fullReady()&&activeView==="preferences"&&$("prefsBody").dataset.category==="downloads")guide.feedback("savedAudio","#packStatus");
   if(autoContinue&&navigator.onLine)startDownload();
  }
 }
 $("voiceSave").onclick=startDownload;
 $("voicePause").onclick=()=>{
  if(!job||job.finishing)return;
  pausedByUser=true;autoContinue=false;$("voicePause").disabled=true;job.stop.abort();
 };
 window.addEventListener("online",()=>{if(autoContinue&&!job)startDownload();});
 window.addEventListener("offline",()=>{if(job?.stop&&!job.finishing)job.stop.abort();});
 $("voiceFile").onclick=async()=>{
  if(!fullReady())return;
  const file=voiceBlob||assemble(Object.fromEntries(await Promise.all(keys.map(async k=>[k,[await packed(k)]]))));
  download("MarkLearn.zip",file,zipType);
 };
 $("voiceDelete").onclick=()=>{$("confirmVoice").hidden=false;$("cancelVoice").focus();};
 $("cancelVoice").onclick=()=>{$("confirmVoice").hidden=true;$("voiceDelete").focus();};
 $("removeVoice").onclick=async()=>{
  if(job||embedded)return;
  job={finishing:true};autoContinue=false;
  try{
   stopSample();guide.close();
   await transaction("readwrite",store=>store.clear());
   voiceBlob=null;localCopies.clear();shortCache.clear();
   if(window.caches){
    const cache=await caches.open(versionedCache);
    await cache.delete(fullPath);
    await cache.delete("./MarkLearn.zip?pack=031039019d6ec8f6");
    await cache.delete("./MarkLearn.zip?pack=b882bbf050d760a3");
    for(const k of keys)await cache.delete(packFile(k));
   }
   job=null;await update();$("voiceSave").focus({preventScroll:true});
  }catch{job=null;await update(failed);}
 };
 $("voiceImport").onchange=async e=>{
  const file=e.target.files[0];if(!file||job)return;
  let message="";
  job={importing:true,finishing:true};paintDownload(0,confirmText);
  try{
   if(file.size===spec.size){
    // Check the exact headers and every audio range without allocating a full-file buffer.
    const parts=Object.fromEntries(keys.map(k=>[k,[]]));let count=0;
    for(const item of partList){
     const start=spec.lang[item.k].offset+item.from;
     const piece=file.slice(start,start+item.length);
     const bytes=await piece.arrayBuffer();
     if(await hash(bytes)!==item.digest)throw Error("invalid");
     parts[item.k].push(new Blob([bytes]));count+=item.length;progress(count);
    }
    await commitFile(assemble(parts));
   }else{
    const k=keys.find(k=>bundle[k].bytes===file.size);
    if(!k)throw Error("invalid");
    const bytes=await file.arrayBuffer();
    if(await hash(bytes)!==bundle[k].hash||fullReady())throw Error("invalid");
    const copy=new Blob([bytes],{type:zipType});
    await (await caches.open(versionedCache)).put(packFile(k),new Response(copy));
    localCopies.set(k,copy);
    message=t("استعدنا لغة واحدة. تابع لحفظ الكل.","Language restored. Continue for all.","Bir dil geri yüklendi.");
   }
  }catch(err){message=err.message==="invalid"?t("اختر ملف مارك ليرن المتوافق.","Select the matching MarkLearn file.","Uyumlu MarkLearn dosyasını seç."):failed;}
  finally{job=null;e.target.value="";await update(message);}
 };


 $("appMode").value=state.theme||"auto";
 $("appMode").onchange=e=>{state.theme=e.target.value==="auto"?null:e.target.value;theme();persist();};
 $("autoPlay").onchange=()=>{if($("autoPlay").checked!==window.slidesRunning())$("slidePlay").click();};
 $("voiceName").onchange=e=>{stopSample();selected=e.target.value;remember(audioPref,selected);update();guide.changeLanguage();};
 $("voiceRate").onchange=e=>{speed=Number(e.target.value);remember("rate",speed);const a=$("voiceSample").querySelector("audio");if(a)a.playbackRate=speed;guide.setSpeed(speed);};
 $("voiceTry").onclick=async()=>{
  guide.close();stopSample();const k=selected,request=sampleId;
  try{
   const src=clip(k,"journey1");const data=src instanceof Blob?src:await src;
   if(request!==sampleId||k!==selected||activeView!=="preferences")return;
   const a=document.createElement("audio");a.controls=true;speakState(a);
   a.src=URL.createObjectURL(data);a.playbackRate=speed;
   $("voiceSample").append(a);await a.play();
  }catch{$("sampleNotice").textContent=t("تحقق من الاتصال أو اضغط تشغيل.","Check the connection or tap Play.","Bağlantıyı kontrol et veya Oynat’a bas.");}
 };
 const guide=window.makeMarkGuide({
  speech,hear,clip,t,pref,remember,stopSample,dispose,lang:()=>selected,rate:()=>speed,listen
 });
 window.addEventListener("pagehide",()=>{guide.close();stopSample();});
// Keep the selected nav shape on the real tab, including resized & RTL layouts.
 const navigation=document.querySelector("header nav");
 const brand=document.querySelector(".brand");
 const brandLabel=document.createElement("span");
 brandLabel.id="sectionName";brand.lastChild.replaceWith(brandLabel);
 const homeTitle=t("الرئيسية","Home","Ana sayfa");
 const homeLink=navigation.querySelector('[href="#home"]');
 homeLink.innerHTML=`<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/></svg></i>${homeTitle}`;
 navigation.querySelector('[href="#build"]').after(homeLink);
 homeLink.insertAdjacentHTML("afterend",`<a id="studioNav" href="#helper/image">${icon("palette")}${t("استوديو","Studio","Stüdyo")}</a>`);
 const backButton=$("pageBack");
 const topLeft=document.createElement("div");topLeft.className="sectionHead";
 brand.before(topLeft);topLeft.append(backButton,brand);
 const sectionTitles={
  learn:t("الأدوات","Tools","Araçlar"),home:mark,tools:t("دليل الأدوات","Tool guide","Araç rehberi"),preferences:settings,journey:t("رحلة تطبيقك","App journey","İlk uygulamam"),
  publish:t("النشر","Publish","Yayınla"),real:t("النشر الفعلي","Go live","Yayına al"),
  guide:t("الدليل","Guide","Rehber"),helper:t("اسأل مارك","Ask Mark","Mark’a sor"),
  ai:t("الذكاء","AI tools","Yapay zekâ"),budget:t("الكلفة","Costs","Bütçe"),platform:t("المنصّات","Platforms","Platformlar"),
  build:t("اصنع","Build","Oluştur"),install:manage,lab:t("المختبر","Lab","Atölye"),
  quiz:t("الاختبار","Quiz","Sınav"),edit:t("التعديل","Edit","Düzenle"),branch:t("الفروع","Branches","Dallar"),
  markdown:t("التنسيق","Formatting","Biçim")
 };
 function headerContext(){
  const label=location.hash.startsWith("#helper/codes/")?t("الرموز","Codes","Kodlar"):/^#helper\/(image|video|codes)$/.test(location.hash)?t("استوديو مارك","Mark Studio","Mark Stüdyo"):sectionTitles[activeView]||mark;
  if(brandLabel.textContent!==label)brandLabel.textContent=label;
  brand.title=homeTitle;
  brand.setAttribute("aria-label",label+" · "+homeTitle);
  const parent=history.state?.mark?.parent?.slice(1).split("/")[0];
  const title=parent==="settings"?settings:parent&&parent!=="home"?sectionTitles[parent]:null;
  backButton.title=title?back+" · "+title:back;
  backButton.setAttribute("aria-label",backButton.title);
  backButton.hidden=activeView==="home";
  document.body.classList.toggle("readingPage",activeView!=="home");
  const utility=$("utility");
  $("quickSettings").hidden=activeView!=="home";
  $("quickLearn").hidden=activeView!=="home";
  if(activeView==="home"){
   if(homeSlider.nextElementSibling!==utility)homeSlider.after(utility);
  }else if(utility.parentElement===$("home"))$("content").prepend(utility);
  if(activeView==="preferences")$("prefs").setAttribute("aria-current","page");else $("prefs").removeAttribute("aria-current");
 }

 let navTicket=0;
 function resizeNav(){
  if(navTicket)return;
  navTicket=requestAnimationFrame(()=>{
   navTicket=0;
   const a=navigation.querySelector("a[aria-current]");
   const box=a&&{x:a.offsetLeft,y:a.offsetTop,w:a.offsetWidth,h:a.offsetHeight};
   navigation.style.setProperty("--selected",a?"1":"0");
   if(!box)return;
   for(const [key,n] of Object.entries(box))navigation.style.setProperty("--"+key,n+"px");
   if(!navigation.dataset.fluid)navigation.dataset.fluid="true";
  });
 }
 window.addEventListener("resize",resizeNav);
 if(window.ResizeObserver)new window.ResizeObserver(resizeNav).observe(navigation);
 window.addEventListener("load",()=>document.fonts?.ready.then(resizeNav),{once:true});
 const track=document.querySelector(".workshops");
 const rail=document.createElement("div");
 rail.className="trackRow";
 rail.innerHTML=`<h2>${t("ورش التطبيق","Workshops","Atölyeler")}</h2><div><button aria-label="${t("الورشة السابقة","Previous workshop","Önceki atölye")}">${icon("back")}</button><button aria-label="${t("الورشة التالية","Next workshop","Sonraki atölye")}">${icon("arrow")}</button></div>`;
 track.before(rail);

 const indexNear=()=>{
  const bounds=track.getBoundingClientRect();
  const start=ar?bounds.right:bounds.left;
  const list=[...track.children].map(card=>Math.abs(card.getBoundingClientRect()[ar?"right":"left"]-start));
  return list.indexOf(Math.min(...list));
 };
 const railButtons=rail.querySelectorAll("button");
 railButtons.forEach((b,i)=>b.onclick=()=>{
  const all=[...track.children],idx=indexNear(),end=Math.abs(track.scrollLeft)+track.clientWidth>=track.scrollWidth-2;
  const next=i?end?0:Math.min(idx+1,all.length-1):idx>0?idx-1:all.length-1;
  track.scrollTo({left:(ar?-1:1)*Math.abs(all[next].offsetLeft-all[0].offsetLeft),behavior:reduceMotion.matches||$("calmMode").checked?"auto":"smooth"});
 });
 const face=document.querySelector(".brand svg").outerHTML;
 hear.querySelector("svg").outerHTML=face;
 // Short, interrupted feedback only. The next click never waits for a transition.
 function speakState(a){
  for (const name of ["playing","waiting","pause","ended","error","emptied"])a.addEventListener(name,()=>{
   if(!a.isConnected)return;
   document.body.classList.toggle("isVoicing",name==="playing");
  });
 }
 const course=$("course");
 let begin;
 course.addEventListener("pointerdown",e=>{
  begin=$("touchNext").checked&&e.isPrimary&&e.pointerType!=="mouse"&&!e.target.closest("input,select,textarea,a,button,summary,label,details,form,pre")?e:null;
 },{passive:true});
 course.addEventListener("pointercancel",()=>{begin=null;});
 course.addEventListener("pointerup",e=>{
  if(!begin||e.pointerId!==begin.pointerId)return;
  const dx=e.clientX-begin.clientX,dy=e.clientY-begin.clientY;begin=null;
  if(Math.abs(dx)<68||Math.abs(dx)<2*Math.abs(dy)||window.getSelection()?.toString())return;
  const current=window.journey.step();
  const delta=Math.sign(dx)*(ar?1:-1);
  if(current+delta>=1&&current+delta<=8)$(delta===1?"jNext":"jBack")?.click();
 });
 function motionUpdate(){
  resizeNav();
  window.markMotion?.visit(activeView);
 }

 window.markRefresh=()=>{
  if(activeView==="tools")window.markTools.sync();
  headerContext();
  window.markLab?.sync();window.markStudy?.sync();
  if(activeView==="preferences")settingsTab();
  if(location.hash!=="#settings/device")$("confirmStudy").hidden=true;
  motionUpdate();
  const recorded=activeView!=="learn"&&!location.hash.startsWith("#helper/");
  $("utility").hidden=!recorded;
  stopSample();
  if(recorded)guide.refresh();else if(hear.getAttribute("aria-expanded")==="true")guide.close();
  if(activeView!=="preferences"||$("prefsBody").dataset.category!=="downloads")$("confirmVoice").hidden=true;
  if(activeView==="preferences"){
   $("autoPlay").checked=window.slidesRunning();$("appMode").value=state.theme||"auto";update();
  }
  window.scheduleSlides?.();
  syncInstall();
  if(["install","preferences","tools"].includes(activeView))document.title=$(activeView).querySelector("h1").textContent+" · "+mark;
  const video=videos.find(v=>v[3]==="#journey/"+window.journey.step());
  extra.innerHTML=video?`<a class="go" href="https://www.youtube.com/watch?v=${video[0]}" rel="noreferrer">${icon("video")} ${video[1]} · YouTube ${icon("external")}</a>`:"";
 };
 // Show changes once on upgrade and keep them in Device settings.
 const release="4.6.3";
 const fresh=t("ما الجديد؟","What’s new","Yenilikler");
 const notes=[
  ["globe",t("رابط الموقع في متناولك","Browser link","Tarayıcı bağlantısı"),t("من الإعدادات، افتح الجهاز ثم «رابط المتصفح». انسخ الرابط العام حتى من التطبيق، واعرف كيف تغيّر سلوك الروابط القديمة على أندرويد.","In Settings → Device, copy the public browser link, even from the app. Find help for Android devices still opening old links.","Uygulamadayken bile Ayarlar → Cihaz bölümünden site adresini kopyala. Eski Android bağlantı ayarlarını nasıl değiştireceğini öğren.")],
  ["phone",t("حالة التثبيت أوضح","Clearer install status","Kurulum durumu"),t("قبول طلب التثبيت وحده لا يعني أنه اكتمل. يعرض مارك الآن حالة الطلب، ويمكنك إظهار تعليمات التثبيت مجددًا.","Accepting the prompt can leave installation pending. Mark now shows the request status and lets you restore install instructions.","Kurulum isteği ile tamamlanan kurulum ayrıldı. Kurulum yönergelerini tekrar gösterebilirsin.")],
  ["download",t("دليل الكورس بدون إنترنت","Offline course guide","Çevrimdışı kurs rehberi"),t("بعد اكتمال التحديث، يمكنك فتح صفحة الكورس ودليل PDF وسماع عيّنة مارك دون اتصال.","After the update finishes, the course page, PDF guide and voice sample are available offline.","Güncelleme tamamlanınca kurs sayfası, PDF kılavuzu ve ses örneği çevrimdışı kullanılabilir.")],
  ["code",t("فريق مارك ليرن","Meet the team","Ekiple tanış"),t("تعرّف إلى دور م. محمد كل في البرمجة والتنفيذ، وتعاون م. معتز بالله حاج شعبان في تصميم رحلة التعلّم.","See how Eng. Muhammad Kul built the interactive lessons with Eng. Moataz Bellah Haj Shaaban’s help shaping the learning path.","Müh. Muhammed Kul’un etkileşimli dersleri nasıl geliştirdiğini ve Müh. Mutaz Billah Hac Şaban’ın öğrenme yoluna katkısını keşfet.")]
 ];
 const okay=t("فهمت","Got it","Anladım");
 const later=t("لاحقًا","Later","Daha sonra");
 const listMarkup=`<ul>${notes.map(([key,title,body])=>`<li>${icon(key)}<div><strong>${title}</strong><p>${body}</p></div></li>`).join("")}</ul>`;
 const stamp="2026-12-20T02:14:24+03:00";
 const releaseDate=`<time class="releaseTime" datetime="${stamp}"><bdi dir="ltr">${stamp.slice(0,10).split("-").reverse().join("/")} · ${stamp.slice(11,16)}</bdi> · ${t("توقيت تركيا","Türkiye time","Türkiye saati")}</time>`;
 const versionLabel=`<bdi dir="ltr">MarkLearn ${release}</bdi>`;
 $("deviceSettings").insertAdjacentHTML("beforeend",`<section id="newDevice" class="releaseNote">
  <div class="releaseSummary"><button type="button" aria-controls="newDeviceBody" aria-expanded="false"><span>${fresh}</span>${versionLabel}${icon("arrow")}</button></div>
  ${releaseDate}<div class="releaseContents" id="newDeviceBody" hidden></div></section>`);
 const trigger=$("newDevice").querySelector("button");
 // Keep pending notes through a reload or a deep link until acknowledged.
 const previousRelease=pref("lastBuild",pref("release",""));
 if(previousRelease&&previousRelease!==release)remember("pendingNotes",release);
 const dialogTag=typeof HTMLDialogElement==="function"&&HTMLDialogElement.prototype.showModal;
 const portrait='<div class="markPortrait">'+document.querySelector("header .brand .markFace").outerHTML+'</div>';
 const inUse=()=>job||window.markPacks?.busy||window.markLab?.busy||document.body.classList.contains("isVoicing")||
  [...document.querySelectorAll("audio,video")].some(el=>!el.paused&&!el.ended)||
  window.speechSynthesis?.speaking;
 const editing="input:not([type=button]):not([type=range]):not([type=checkbox]):not([type=radio]),textarea,[contenteditable=true]";
 let edited=false;
 document.addEventListener("input",e=>{
  if(e.target.matches(editing)&&!e.target.closest("#preferences"))edited=true;
 },true);
 const quiet=()=>!document.hidden&&!inUse()&&!document.activeElement?.matches(editing)&&
   !document.querySelector('dialog[open],[aria-modal="true"]:not([hidden])');
 const showWindow=el=>{
  if(el.open)return;
  if(dialogTag){el.showModal();el.scrollTop=0;}
  else{el.setAttribute("open","");el.querySelector("button").focus();}
 };
 const closeWindow=el=>{if(dialogTag)el.close();else el.removeAttribute("open");};
 if(dialogTag){
  document.body.insertAdjacentHTML("beforeend",`<dialog id="markChanges" class="markWindow" aria-labelledby="changeHeading">
   ${portrait}<h2 id="changeHeading" tabindex="-1" autofocus>${fresh}</h2><div class="changeMeta">${versionLabel}${releaseDate}</div>
   <div class="releaseContents" role="region" tabindex="0" aria-labelledby="changeHeading">${listMarkup}</div>
   <div class="markWindowActions"><button type="button" class="primary">${okay}</button></div></dialog>`);
  const changes=$("markChanges");
  const showChanges=()=>{
   showWindow(changes);
   changes.querySelector(".releaseContents").scrollTop=0;
  };
  changes.querySelector("button").onclick=()=>closeWindow(changes);
  changes.onclose=()=>{
   remember("release",release);remember("pendingNotes","");
   window.scheduleSlides?.();
  };
  trigger.removeAttribute("aria-expanded");
  trigger.setAttribute("aria-haspopup","dialog");trigger.setAttribute("aria-controls","markChanges");
  trigger.onclick=showChanges;
  const announce=()=>{
   if(pref("pendingNotes","")===release&&pref("release","")!==release&&quiet()&&!edited)showChanges();
  };
  announce();
  document.addEventListener("visibilitychange",announce);
  document.addEventListener("ended",announce,true);
 }else{
  $("newDeviceBody").innerHTML=listMarkup;
  trigger.onclick=()=>{
   const body=$("newDeviceBody");
   body.hidden=!body.hidden;trigger.setAttribute("aria-expanded",String(!body.hidden));
  };
 }
 remember("lastBuild",release);
 if(!local&&"serviceWorker" in navigator){
  const sw=navigator.serviceWorker;
  const action=t("فتح التحديث","Open update","Güncellemeyi aç");
  const readyTitle=t("يتوفر تحديث جديد","Update available","Yeni güncelleme var");
  const now=t("تحديث الآن","Update now","Şimdi güncelle");
  const ready=t("التحديث جاهز. سيُعاد فتح هذه الصفحة عند تطبيقه.","The update is ready. Applying it reloads this page.","Güncelleme hazır. Uygulandığında bu sayfa yenilenir.");
  const busy=t("أوقف الصوت وانتظر انتهاء التنزيل قبل التحديث.","Pause playback and finish downloads before updating.","Güncellemeden önce sesi durdur ve indirme bitene kadar bekle.");
  const draft=t("قد تفقد ما لم تحفظه. اختر «لاحقًا» لحفظ عملك، ثم افتح التحديث من إعدادات الجهاز.","Unsaved work may be lost. Choose Later to save, then open the update in Device settings.","Kaydedilmemiş veriler kaybolabilir. Kaydetmek için Daha sonra’yı seç, ardından Cihaz ayarlarından güncellemeyi aç.");
  const confirmed=t("حفظت عملي","I saved my work","Çalışmamı kaydettim");
  const checking=t("أتحقّق من التحديثات…","Checking for updates…","Güncellemeler denetleniyor…");
  const waiting=t("يجري تحضير التحديث…","Preparing update…","Güncelleme hazırlanıyor…");
  const failed=t("تعذّر التحقّق. جرّب عند الاتصال.","Couldn’t check. Try again online.","Kontrol edilemedi. Bağlanınca tekrar dene.");
  document.body.insertAdjacentHTML("beforeend",`<dialog id="releaseReady" class="markWindow" aria-labelledby="readyTitle" aria-describedby="readyText">
   ${portrait}<h2 id="readyTitle">${mark} · ${readyTitle}</h2>
   <bdi dir="ltr" id="readyBuild"></bdi><p id="readyText" role="status"></p>
   <div id="updateMeter" hidden><progress id="fileProgress" aria-label="${waiting}"></progress><bdi dir="ltr" id="fileCount"></bdi></div>
   <label id="workCheck" hidden><input type="checkbox" id="workSaved"> ${confirmed}</label>
   <div class="markWindowActions"><button type="button" id="releaseApply" class="primary">${now}</button>
   <button type="button" id="releaseLater" autofocus>${later}</button></div></dialog>`);
  $("deviceSettings").insertAdjacentHTML("beforeend",`<button type="button" id="releaseCheck">${t("البحث عن تحديث","Check for updates","Güncellemeleri denetle")}</button>
   <progress id="releaseProgress" hidden aria-label="${checking}"></progress><span id="releaseResult" class="note" role="status"></span>`);
  const win=$("releaseReady"),check=$("releaseCheck"),result=$("releaseResult"),apply=$("releaseApply");
  const deferred="deferredUpdate",progress=$("releaseProgress");
  const meter=$("updateMeter"),bar=$("fileProgress"),count=$("fileCount"),laterButton=$("releaseLater");
  const current=t("لديك آخر إصدار.","You’re up to date.","Sürümün güncel.");
  const staging=t("تنزيل ملفات التحديث","Downloading update files","Güncelleme dosyaları indiriliyor");
  const finishing=t("اكتمل التنزيل. جارٍ تفعيل الملفات…","Download complete. Activating files…","İndirme tamamlandı. Dosyalar etkinleştiriliyor…");
  const hide=t("متابعة في الخلفية","Continue in background","Arka planda sürdür");
  const updateLabel=t("تحديث مارك ليرن","Update MarkLearn","MarkLearn güncellemesi");
  let next="",manual=false,applying=false,checkTime=Date.now(),owner=null;
  let worker=null,background=false,phase="idle",watch=0;
  const query=()=>sw.controller?.postMessage({type:"mark-release"});
  function status(message,pending){
   phase=pending?"busy":"done";
   result.textContent=message;progress.hidden=!pending;
   $("readyTitle").textContent=updateLabel;
   $("readyBuild").textContent="MarkLearn "+release;
   $("readyText").textContent=message;
   $("workCheck").hidden=true;apply.hidden=true;
   laterButton.textContent=pending?hide:okay;
   meter.hidden=!pending;
   if(!pending){check.disabled=false;manual=false;clearTimeout(watch);}
   if(!win.open&&!background&&quiet()&&(manual||(!edited&&pending&&onHome())))showWindow(win);
  }
  function prepare(){
   bar.removeAttribute("value");progress.removeAttribute("value");count.textContent="";
  }
  const openUpdate=()=>{
   if(!next||phase==="ready"&&win.open)return;
   phase="ready";clearTimeout(watch);meter.hidden=true;progress.hidden=true;
   check.disabled=false;apply.hidden=false;laterButton.textContent=later;
   $("readyTitle").textContent=mark+" · "+readyTitle;
   $("workCheck").hidden=!edited;$("workSaved").checked=false;
   $("readyBuild").textContent=release+" → "+next;
   $("readyText").textContent=inUse()?busy:edited?draft:ready;
   apply.textContent=now;
   showWindow(win);
  };
  const offer=()=>{
   if(next&&(quiet()||win.open)&&(manual||(!background&&!edited&&pref(deferred,"")!==next))){
    manual=false;openUpdate();
   }
  };
  const laterClick=()=>{
   if(next)remember(deferred,next);
   if(phase==="busy")background=true;
   manual=false;closeWindow(win);window.scheduleSlides?.();
  };
  laterButton.onclick=laterClick;
  win.oncancel=e=>{e.preventDefault();laterClick();};
  function arm(){
   clearTimeout(watch);
   watch=setTimeout(()=>{if(phase==="busy"){background=true;status(failed,false)}},45000);
  }
  function observe(candidate){
   if(!candidate||candidate===worker||candidate===sw.controller)return;
   worker=candidate;prepare();check.disabled=true;
   status(waiting,true);arm();
   const settled=()=>{
    if(worker!==candidate||!["activated","redundant"].includes(candidate.state))return;
    candidate.removeEventListener("statechange",settled);worker=null;
    if(candidate.state==="redundant")status(failed,false);
    else query();
   };
   candidate.addEventListener("statechange",settled);settled();
  }
  let registration=null;
  sw.ready.then(reg=>{
   registration=reg;
   reg.addEventListener("updatefound",()=>observe(reg.installing));
   if(reg.installing)observe(reg.installing);
  }).catch(()=>{});
  sw.addEventListener("message",e=>{
   if(e.data?.type==="mark-staging"){
    if(!sw.controller||!registration||e.source!==registration.installing)return;
    const {checked,total}=e.data;
    if(!Number.isInteger(checked)||!Number.isInteger(total)||total<1||checked<0||checked>total)return;
    observe(e.source);
    if(phase!=="busy")return;
    arm();
    for(const indicator of [bar,progress]){indicator.max=total;indicator.value=checked;}
    count.textContent=checked+" / "+total+" · "+Math.floor(checked*100/total)+"%";
    const label=checked===total?finishing:staging;
    if($("readyText").textContent!==label)status(label,true);
    return;
   }
   const v=e.data?.version;
   if(!sw.controller||e.source!==sw.controller||e.data?.type!=="mark-release"||
      typeof v!=="string"||!/^\d{1,5}(\.\d{1,5}){1,3}$/.test(v))return;
   const old=release.split(".").map(Number),parts=v.split(".").map(Number);
   const delta=[0,1,2,3].map(i=>(parts[i]||0)-(old[i]||0)).find(Boolean);
   if(!(delta>0)){
    if(!worker&&phase==="busy"&&owner===sw.controller)status(current,false);
    return;
   }
   next=v;owner=e.source;clearTimeout(watch);
   progress.hidden=true;check.disabled=false;check.textContent=action;result.textContent=readyTitle+" · "+v;
   $("prefs").classList.add("markPending");
   if(background&&!manual)remember(deferred,next);
   offer();
  });
  sw.addEventListener("controllerchange",()=>{
   next="";owner=sw.controller;$("prefs").classList.remove("markPending");query();
  });
  apply.onclick=()=>{
   if(!next||applying||owner!==sw.controller||document.hidden)return;
   if(inUse()){$("readyText").textContent=busy;return;}
   if(edited&&!$("workSaved").checked){
    $("workCheck").hidden=false;$("readyText").textContent=draft;
    $("workSaved").focus();return;
   }
   applying=true;apply.disabled=true;
   remember("lastBuild",release);
   location.reload();
  };
  query();
  check.onclick=async()=>{
   background=false;
   if(next){openUpdate();return;}
   manual=true;check.disabled=true;prepare();status(checking,true);arm();
   try{
    const reg=await sw.getRegistration();
    if(!reg||!navigator.onLine)throw Error();
    await reg.update();
    if(next||worker||phase!=="busy")return;
    if(reg.installing||reg.waiting)observe(reg.installing||reg.waiting);
    else status(current,false);
   }catch{if(!next&&!worker)status(failed,false);}
  };
  document.addEventListener("visibilitychange",()=>{
   if(document.hidden)return;
   offer();
   if(navigator.onLine&&!next&&Date.now()-checkTime>3600000){
    checkTime=Date.now();sw.getRegistration().then(r=>r?.update()).catch(()=>{});
   }
  });
  document.addEventListener("ended",offer,true);
  document.addEventListener("pause",offer,true);
  window.addEventListener("hashchange",()=>{
   if(win.open)laterClick();
   if($("markChanges")?.open)closeWindow($("markChanges"));
  });
 }

 update();window.markRefresh();
})();

// Move the existing link so the router, translations and keyboard order stay in sync.
;(() => {
  const settings = document.getElementById('prefs');
  const ask = document.querySelector('header .tools #ask');
  if (settings && ask) ask.before(settings);
})();
