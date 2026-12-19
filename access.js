/* MarkLearn — navigation, learning resources and device features. */
(()=>{
 "use strict";
 const lang=document.documentElement.lang, ar=lang==="ar", tr=lang==="tr";
 const t=(a,e,u)=>ar?a:tr?u:e;
 const single=!!window.singleEdition;
 const local=location.protocol==="file:";
 const storeLang="mark.learn.locale";
 const start=t("المسار","Your path","Yolun");
 const library=t("مكتبة التعلّم","Learning library","Öğrenme kitaplığı");
 const install=t("تثبيت التطبيق","Install app","Uygulamayı kur");
 const back=t("رجوع","Back","Geri");
 const listen=t("اسمع مارك","Listen","Dinle");
 const mark=t("مارك ليرن","MarkLearn","MarkLearn");
 const onHome=()=>location.hash===""||location.hash==="#home";
 const goLanguage=(to)=>{
  const origin=history.state?.mark?.parent;
  const section=location.hash==="#settings"&&/^#[A-Za-z0-9/-]+$/.test(origin)?origin:location.hash;
  if(single)return location.pathname+"?lang="+to+section;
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
  if(activeView!=="preferences")navigate("#settings");
  $("languagesPanel").scrollIntoView({block:"start"});
  langBar.querySelector('[aria-pressed=true]').focus({preventScroll:true});
 };
 document.querySelector(".tools").prepend(current);
 $("library").querySelector("h1").textContent=library;
 $("install").querySelector("h1").textContent=install;
 const shortLib=t("المكتبة","Library","Kitaplık");
 $("utility").innerHTML=`<button id="pageBack" aria-label="${back}">${icon("back")}<span>${back}</span></button><a href="#library">${icon("library")} ${shortLib}</a>
 <button id="hearMark" aria-expanded="false" aria-controls="spoken"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 10v4m4-7v10m5-14v18m5-15v12m4-8v4"/></svg><span>${listen}</span></button>
 <a id="pinApp" href="#install">${icon("install")} ${t("تثبيت","Install","Kur")}</a>`;
 $("pageBack").onclick=goBack;
 const pinned=window.matchMedia("(display-mode: standalone)");
 let pending=window.markInstall,installed=pinned.matches||navigator.standalone===true;
 const apple=/iPhone|iPod|iPad/i.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
 const android=/Android/i.test(navigator.userAgent);
 const devices=[
 [icon("phone")+" iPhone · iPad",t("افتح هذا الموقع في سفاري. من زر المشاركة اختر «إضافة إلى الشاشة الرئيسية». فعّل «فتح كتطبيق ويب» إن ظهر، ثم اضغط «إضافة».","Open this site in Safari. Tap Share, then Add to Home Screen. Enable Open as Web App if offered and tap Add.","Siteyi Safari’de aç. Paylaş menüsünden Ana Ekrana Ekle’yi seç. Varsa Web Uygulaması Olarak Aç’ı etkinleştir ve Ekle’ye dokun.")],
 [icon("phoneAdd")+" Android",t("افتح الموقع في Chrome. من قائمة النقاط الثلاث اختر «إضافة إلى الشاشة الرئيسية» ثم «تثبيت» إن ظهر. بعض الأجهزة تتيح اختصارًا فقط.","Open in Chrome. Use the three-dot menu, Add to Home screen, then Install if available. Some devices only offer a shortcut.","Chrome’da üç noktalı menüyü aç. Ana ekrana ekle ve varsa Yükle’yi seç. Bazı cihazlarda yalnızca kısayol eklenebilir.")],
 [icon("laptop")+" "+t("الكمبيوتر","Computer","Bilgisayar"),t("في Chrome أو Edge اضغط أيقونة التثبيت بجانب عنوان الموقع إن ظهرت، أو ابحث عن «تثبيت» في قائمة المتصفح. على Mac يمكنك استخدام «إضافة إلى شريط الأيقونات» من قائمة ملف في سفاري عند توفرها.","In Chrome or Edge look for Install in the address bar or browser menu. On Mac, Safari may offer File → Add to Dock.","Chrome veya Edge’de adres çubuğundan ya da menüden Yükle’yi seç. Mac’te Safari’nin Dosya menüsünde Dock’a Ekle seçeneğini kullanabilirsin.")]];
 function renderInstall(){
  const preferred=apple?0:android?1:2;
  $("pinApp").hidden=installed;
  $("installBody").innerHTML=`<div class="box installPanel">${document.querySelector(".brand svg").outerHTML}<div><h2>${mark}</h2><p>${installed?t("التطبيق مثبّت على هذا الجهاز.","Already installed here.","Bu cihazda kurulu."):t("افتح دروسك من أيقونة مارك. بعد التحميل الأول، تعمل التمارين دون اتصال. تحتاج المواقع والفيديوهات الخارجية إلى الإنترنت.","Open lessons from Mark’s icon. Practice works offline after the first full load. External sites and videos need a connection.","Dersleri Mark simgesinden aç. İlk tam yüklemeden sonra çevrimdışı çalışabilirsin. Dış siteler ve videolar internet gerektirir.")}</p></div>
  ${local?`<a class="btn primary" href="${siteURL}#install">${t("افتح الموقع للتثبيت","Open live site to install","Kurulum için siteye git")}</a>`:pending&&!installed?`<button id="installNow" class="primary">${icon("install")}${install}</button>`:""}</div>
  ${[preferred,...[0,1,2].filter(i=>i!==preferred)].map(i=>`<details class="device" ${i===preferred?"open":""}><summary>${devices[i][0]}</summary><p>${devices[i][1]}</p></details>`).join("")}
  <a class="go" href="#home">${start}${icon("arrow")}</a>`;
  if($("installNow"))$("installNow").onclick=async()=>{
   const prompt=pending;if(!prompt)return;
   pending=null;
   try{await prompt.prompt();if((await prompt.userChoice).outcome==="accepted")installed=true;}catch{/* Manual choices remain visible */}
   renderInstall();
  };
 }
 window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();pending=event;renderInstall();});
 window.addEventListener("appinstalled",()=>{pending=null;installed=true;renderInstall();});
 renderInstall();
 const videos=ar?[
 ["zVhZfY4NHug","ابدأ محادثتك الأولى","Elish Tech","#journey/2","اكتب طلبك ثم قارن جوابك بالخطة."],
 ["LbChVEs_mLs","ارفع ملفاتك وانشر موقعك","Joe Network","#journey/6","جرّب من المتصفح. تثبيت Git اختياري."],
 ["yva0nyI32vE","تطبيق آيفون مع Codex","سامر حداد","#platform/ios","مثال متقدّم اختياري يستخدم Xcode."]]:tr?[
 ["vRo3UER1iPQ","ChatGPT ile ilk konuşman","Web Wizards Academy","#journey/2","İlk isteğini yaz ve yanıtı kontrol et."],
 ["Dd1b-l7UKG4","GitHub Pages ile yayınla","Fedai AI","#journey/6","Dosyanı yükle ve bağlantını al."]]:
 [["b2r9Cdvssi0","GitHub Pages for beginners","GitHub","#journey/7","Explore GitHub Actions. For one HTML file, start with the branch exercise."]];
 const media=document.createElement("section");
 media.className="videoShelf";
 media.innerHTML=`<h2>${icon("video")} ${t("شاهد وطبّق بالعربية","Watch and practice","İzle ve uygula")}</h2><div class="videoGrid">${videos.map(([id,title,by,where,hint])=>`<article><small>YouTube · ${by}</small><a href="https://www.youtube.com/watch?v=${id}" rel="noreferrer">${title} ${icon("external")}</a><p>${hint}</p><a href="${where}" class="go">${t("جرّب الدرس","Practice","Derse geç")} ${icon("arrow")}</a></article>`).join("")}</div>`;
 $("library").append(media);
 const sources=`<div class="sourceStrip"><a href="https://learn.microsoft.com/${t("ar-sa","en-us","tr-tr")}/training/modules/introduction-to-github/" rel="noreferrer">${icon("book")} ${t("أساسيات GitHub","GitHub basics","GitHub’a giriş")} · Microsoft Learn</a><a href="https://help.openai.com/${t("ar","en","tr-tr")}/articles/9260256-chatgpt-capabilities-overview" rel="noreferrer">${icon("chat")} ${t("إمكانات ChatGPT","ChatGPT features","ChatGPT özellikleri")} · OpenAI</a></div>`;
 media.insertAdjacentHTML("beforeend",sources);
 $("guide").insertAdjacentHTML("beforeend",sources);
 if(ar)media.insertAdjacentHTML("beforeend",`<div class="sourceStrip"><a href="https://elzero.org/courses/html" rel="noreferrer">${icon("code")} أساسيات HTML بالعربية · الزيرو</a><a href="https://github.com/EbookFoundation/free-programming-books/blob/main/courses/free-courses-ar.md" rel="noreferrer">${icon("book")} دورات عربية مجانية على GitHub</a></div>`);
 const extra=document.createElement("div");extra.id="currentVideo";
 $("course").after(extra);
 const channel=() => activeView==="journey"?"journey"+window.journey.step():activeView==="publish"?"publish"+(training.at+1):activeView;
 const speech=$("spoken"),hear=$("hearMark");
 let voice,version=0;
 function silent(){
  version++;document.body.classList.remove("isVoicing");
  if(voice){dispose(voice);voice=null;}

  hear.setAttribute("aria-expanded","false");hear.lastElementChild.textContent=listen;
  speech.hidden=true;speech.replaceChildren();
 }
const pref=(k,fallback)=>{try{return localStorage.getItem("mark."+k)||fallback;}catch{return fallback;}};
 const remember=(k,v)=>{try{localStorage.setItem("mark."+k,v);}catch{/* Optional storage */}};
 const settings=t("الإعدادات","Settings","Ayarlar");
 $("preferences").querySelector("h1").textContent=settings;
 $("utility").insertAdjacentHTML("beforeend",`<a id="prefs" href="#settings" aria-label="${settings}" title="${settings}">${icon("settings")}<span>${settings}</span></a>`);
 const bundle=window.markBundles;
const audioPref="speaker."+lang;
 let selected=pref(audioPref,lang);
 if(!Object.hasOwn(bundle,selected))selected=lang;
 const versionedCache="marklearn-audio-v1";
 const packFile=k=>"./voice-"+k+".zip?v="+bundle[k].hash.slice(0,12);
 const stored=async k=>{
  if(window.markEmbedded)return true;
  if(!window.caches||local)return false;
  return !!(await (await window.caches.open(versionedCache)).match(packFile(k)));
 };
 let speed=Number(pref("rate","1"));
 if(![0.85,1,1.15].includes(speed))speed=1;
 const loads={};
 const unpack=value=>Uint8Array.from(window.atob(value),c=>c.charCodeAt(0));
 const hash=async bytes=>Array.from(new Uint8Array(await window.crypto.subtle.digest("SHA-256",bytes)),n=>n.toString(16).padStart(2,"0")).join("");
 async function fetchPack(k){
  if(window.markEmbedded)return unpack(window.markEmbedded[k]);
  for(const name of Object.keys(loads))if(name!==k)delete loads[name];
  if(!loads[k])loads[k]=(async()=>{
   const saved=await stored(k).catch(()=>false);
   const res=saved?await (await window.caches.open(versionedCache)).match(packFile(k)):await window.fetch(packFile(k));
   if(!res?.ok)throw Error();
   const array=await res.arrayBuffer();
   if(await hash(array)!==bundle[k].hash)throw Error();
   return new Uint8Array(array);
  })().catch(e=>{delete loads[k];throw e;});
  return loads[k];
 }
 // The archive stores MP3 files uncompressed. Request one verified range for ordinary playback.
 async function clip(k,id){
  const [from,size,digest]=bundle[k].index[id];
  let bytes;
  if(window.markEmbedded){
   const start=Math.floor(from/3);
   const raw=unpack(window.markEmbedded[k].slice(start*4,Math.ceil((from+size)/3)*4));
   bytes=raw.subarray(from%3,from%3+size);
  }else if(loads[k]||await stored(k).catch(()=>false)){
   bytes=(await fetchPack(k)).subarray(from,from+size);
  }else{
   const res=await window.fetch(packFile(k),{headers:{Range:"bytes="+from+"-"+(from+size-1)}});
   if(!res.ok)throw Error();
   const payload=new Uint8Array(await res.arrayBuffer());
   if(res.status===206)bytes=payload;
   else if(await hash(payload)===bundle[k].hash){
    loads[k]=Promise.resolve(payload);
    bytes=payload.subarray(from,from+size);
   }
  }
  if(!bytes||bytes.length!==size||await hash(bytes)!==digest)throw Error();
  return new Blob([bytes],{type:"audio/mpeg"});
 }
 const dispose=a=>{
  if(!a)return;
  a.pause();if(a.src.startsWith("blob:"))URL.revokeObjectURL(a.src);
  a.removeAttribute("src");a.load();
 };
 const voiceText=t("صوت مارك","Mark’s voice","Mark’ın sesi");
 const rates=()=>[.85,1,1.15].map(n=>`<option value="${n}" ${n===speed?"selected":""}>${n}×</option>`).join("");
 const speakerOptions=()=>Object.entries(langs).map(([k,label])=>`<option value="${k}" ${k===selected?"selected":""}>${label}</option>`).join("");

 $("prefsBody").innerHTML=`<section class="box prefGroup"><h2>${icon("chat")} ${voiceText}</h2>
 <p>${t("30 شرحًا قصيرًا بصوت اصطناعي. احفظ الحزمة هنا لتسمعها بلا إنترنت، أو نزّل ملفها لاستعادتها لاحقًا.","30 short explanations with a synthetic voice. Save for offline playback or export a backup file.","Yapay sesle anlatılan 30 kısa Türkçe dersi çevrimdışı kullanım için kaydet ya da yedekle.")}</p>
 <label>${t("لغة الشرح","Audio language","Anlatım dili")}<select id="voiceName">${speakerOptions()}</select></label>
 <label>${t("سرعة الكلام","Speech speed","Konuşma hızı")}<select id="voiceRate" lang="en" dir="ltr">${rates()}</select></label>
 <div class="buttons"><button id="voiceTry">${icon("video")} ${t("اسمع عيّنة","Preview","Dene")}</button><button class="primary" id="voiceSave">${icon("download")} ${t("حفظ بلا إنترنت","Save offline","Çevrimdışı kaydet")}</button></div>
 <div id="voiceSample"></div><p class="note" role="status" id="packStatus"></p>
 <details><summary>${t("ملف الصوت والنسخ الاحتياطي","Audio file and backup","Ses dosyası ve yedek")}</summary>
 <button id="voiceFile">${t("تنزيل ملفات MP3 في ZIP","Download MP3 files · ZIP","MP3 paketini indir · ZIP")}</button>
 <label>${t("استعادة ملف مارك ليرن","Restore MarkLearn file","MarkLearn dosyasını geri yükle")}<input id="voiceImport" type="file" accept=".zip,application/zip"></label>
 <button id="voiceDelete">${t("إزالة الحزمة المحفوظة","Remove saved pack","Kayıtlı paketi sil")}</button></details></section>
 <section class="box prefGroup" id="languagesPanel"><h2>${icon("languages")} ${t("اللغة والمظهر","Language and theme","Dil ve tema")}</h2>
 <label>${t("مظهر التطبيق","Theme","Tema")}<select id="appMode"><option value="auto">${t("مثل الجهاز","Device","Cihaza göre")}</option><option value="light">${t("نهاري","Light","Açık")}</option><option value="dark">${t("ليلي · أسود وأزرق","Midnight blue","Gece mavisi")}</option></select></label>
 <label>${t("حجم نص الدروس","Lesson text","Ders metni")}<select id="textSize"><option value="normal">${t("عادي","Standard","Normal")}</option><option value="large">${t("كبير","Large","Büyük")}</option><option value="larger">${t("أكبر","Extra large","Daha büyük")}</option></select></label>
 </section>
 <section class="box prefGroup"><h2>${icon("spark")} ${t("الحركة واللمس","Motion and touch","Hareket ve dokunma")}</h2>
 <label class="autoSetting"><input type="checkbox" id="autoPlay"> ${t("تشغيل الشرائح تلقائيًا","Autoplay slides","Slaytları otomatik oynat")}</label>
 <label class="autoSetting"><input type="checkbox" id="calmMode"> ${t("تقليل الحركة","Reduce motion","Hareketi azalt")}</label>
 <label class="autoSetting"><input type="checkbox" id="touchNext"> ${t("السحب بين خطوات الرحلة","Swipe between steps","Adımlar arasında kaydır")}</label>
 <p class="note">${t("اسحب أفقيًا في مساحة الشرح. تظلّ حقول الكتابة مخصّصة للتحرير.","Swipe over the explanation, away from form fields.","Metin alanlarının dışında, açıklama üzerinde yatay kaydır.")}</p></section>
 <section class="box prefGroup" id="deviceSettings"><h2>${icon("phone")} ${t("التثبيت والبيانات","Install and data","Kurulum ve veriler")}</h2>
 <p>${t("الدروس على جهازك. لا يتطلّب التعلّم حسابًا. يمكنك مسح نتيجة المسار وحدها من دون إزالة حزم الصوت.","Practice without signing in. Resetting your progress keeps your downloaded audio.","Hesap gerekmez. Ders ilerlemesini sıfırlamak ses paketlerini silmez.")}</p>
 <div class="buttons"><a class="btn" href="#install">${icon("install")}${install}</a><button id="prefReset">${icon("clock")} ${t("مراجعة مسح التقدّم","Review reset","Sıfırlamayı incele")}</button></div></section>`;
 $("languagesPanel").querySelector("h2").after(langBar);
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
 const status=$("packStatus");

 const failed=t("تعذّر حفظ الحزمة. تحقّق من الاتصال ومساحة الجهاز.","Could not save. Check connection and device space.","Kaydedilemedi. Bağlantıyı ve depolamayı kontrol et.");
 let sampleId=0;
 const stopSample=()=>{sampleId++;document.body.classList.remove("isVoicing");const node=$("voiceSample").querySelector("audio");if(node)dispose(node);$("voiceSample").replaceChildren();};
 const update=async()=>{
  const k=selected;
  const ok=await stored(k).catch(()=>false);
  if(selected!==k)return;
  $("voiceSave").hidden=ok;
  $("voiceDelete").hidden=!!window.markEmbedded||!ok;
  $("voiceImport").parentElement.hidden=!!window.markEmbedded;
  status.textContent=(ok?t("متاح دون اتصال","Saved offline","Çevrimdışı hazır"):t("حجم التنزيل","Download size","İndirme boyutu"))+" · "+bundle[k].mb+" MB";
 };
 $("appMode").value=state.theme||"auto";
 $("appMode").onchange=e=>{state.theme=e.target.value==="auto"?null:e.target.value;theme();persist();};
 $("autoPlay").onchange=()=>{if($("autoPlay").checked!==window.slidesRunning())$("slidePlay").click();};
 $("voiceName").onchange=e=>{stopSample();selected=e.target.value;remember(audioPref,selected);update();};
 $("voiceRate").onchange=e=>{speed=Number(e.target.value);remember("rate",speed);const a=$("voiceSample").querySelector("audio");if(a)a.playbackRate=speed;};
 $("voiceTry").onclick=async()=>{
  stopSample();const k=selected,request=sampleId;
  try{
   const data=await clip(k,"journey1");
   if(request!==sampleId||k!==selected||activeView!=="preferences")return;
   const a=document.createElement("audio");a.controls=true;speakState(a);
   a.src=URL.createObjectURL(data);a.playbackRate=speed;
   $("voiceSample").append(a);await a.play();
  }catch{status.textContent=t("تحقق من الاتصال أو اضغط تشغيل.","Check the connection or tap Play.","Bağlantıyı kontrol et veya Oynat’a bas.");}
 };
 const save=async(k,data)=>{
  const cache=await window.caches.open(versionedCache);
  await cache.put(packFile(k),new window.Response(data,{headers:{"Content-Type":"application/zip"}}));
  await update();
 };
 $("voiceSave").onclick=async()=>{
  const k=selected;
  $("voiceSave").disabled=true;
  status.textContent=t("جارٍ حفظ الشروح…","Saving…","Kaydediliyor…");
  try{await save(k,await fetchPack(k));}catch{status.textContent=failed;}
  finally{$("voiceSave").disabled=false;}
 };
 $("voiceFile").onclick=async()=>{
  const k=selected;
  try{download("MarkLearn-"+k+".zip",await fetchPack(k),"application/zip");}catch{status.textContent=failed;}
 };
 $("voiceDelete").onclick=async()=>{
  const k=selected;
  try{stopSample();await (await window.caches.open(versionedCache)).delete(packFile(k));delete loads[k];await update();}catch{status.textContent=failed;}
 };
 $("voiceImport").onchange=async e=>{
  const file=e.target.files[0];if(!file)return;
  try{
   if(file.size>10000000)throw Error();
   const data=await file.arrayBuffer();
   const key=await hash(data);
   const k=Object.keys(bundle).find(name=>bundle[name].hash===key);
   if(!k)throw Error();
   const pack=new Uint8Array(data);
   $("voiceName").value=k;$("voiceName").onchange({target:$("voiceName")});
   await save(k,pack);
  }catch{status.textContent=t("اختر ملف ZIP الذي نزّلته من هذه النسخة دون فك الضغط.","Choose a voice file exported by this version.","Bu sürümden indirdiğin paketi seç.");}
  e.target.value="";
 };

 hear.onclick=async()=>{
  if(!speech.hidden){silent();return;}
  const run=++version;
  const k=channel();
  speech.hidden=false;
  hear.setAttribute("aria-expanded","true");
  hear.lastElementChild.textContent=t("إغلاق","Close","Kapat");
  speech.innerHTML=`<div class="narration"><span>${t("مارك · صوت اصطناعي","Mark · synthetic voice","Mark · yapay ses")}</span><button class="plain" aria-label="${t("إغلاق","Close","Kapat")}">${icon("close")}</button></div><p></p><small role="status"></small>`;
  speech.querySelector("button").onclick=()=>{silent();hear.focus();};
  const p=speech.querySelector("p");
  p.textContent=window.markTexts[selected][k];p.lang=selected;p.dir=selected==="ar"?"rtl":"ltr";
  try{
   {
    const pack=await clip(selected,k);
    if(run!==version)return;
    voice=document.createElement("audio");voice.controls=true;speakState(voice);
    voice.src=URL.createObjectURL(pack);voice.playbackRate=speed;
    voice.setAttribute("aria-label",voiceText);
    speech.querySelector(".narration").after(voice);
    await voice.play();
   }
  }catch{if(run===version)speech.querySelector("small").textContent=t("إن لم يبدأ الصوت، اقرأ الشرح هنا أو اضغط تشغيل إن ظهر.","Check your connection or press Play.","Bağlantıyı kontrol et veya Oynat’a bas.");}
 };
 window.addEventListener("pagehide",()=>{silent();stopSample();});
// Keep the selected nav shape on the real tab, including resized & RTL layouts.
 const navigation=document.querySelector("header nav");
 let lastView="";
 function resizeNav(){
  const a=navigation.querySelector("a[aria-current]");
  navigation.style.setProperty("--selected",a?"1":"0");
  if(!a)return;
  for(const [key,n] of Object.entries({x:a.offsetLeft,y:a.offsetTop,w:a.offsetWidth,h:a.offsetHeight}))
   navigation.style.setProperty("--"+key,n+"px");
  navigation.dataset.fluid="true";
 }
 window.addEventListener("resize",resizeNav);
 if(window.ResizeObserver)new window.ResizeObserver(resizeNav).observe(navigation);
 document.fonts?.ready.then(resizeNav);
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
   if(a!==voice&&!a.isConnected)return;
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
  if(lastView&&activeView!==lastView&&!reduceMotion.matches&&!$("calmMode").checked){
   const part=$(activeView).querySelector(".subhead,.hero,.prefGroup,.libTools,h1");
   if(part)enter(part,0,6);
  }
  lastView=activeView;
 }

 window.markRefresh=()=>{
  motionUpdate();
  silent();stopSample();
  if(activeView==="preferences"){
   $("autoPlay").checked=window.slidesRunning();$("appMode").value=state.theme||"auto";update();
  }
  window.scheduleSlides?.();
  const k=channel();
  hear.hidden=["library","install","preferences"].includes(k);
  $("pageBack").hidden=activeView==="home";
  $("pinApp").hidden=installed||activeView!=="home";
  for(const a of $("utility").querySelectorAll("a")){
   if(a.hash==="#"+(activeView==="preferences"?"settings":activeView))a.setAttribute("aria-current","page");
   else a.removeAttribute("aria-current");
  }
  if(["library","install","preferences"].includes(activeView))document.title=$(activeView).querySelector("h1").textContent+" · "+mark;
  const video=videos.find(v=>v[3]==="#journey/"+window.journey.step());
  extra.innerHTML=video?`<a class="go" href="https://www.youtube.com/watch?v=${video[0]}" rel="noreferrer">${icon("video")} ${video[1]} · YouTube ${icon("external")}</a>`:"";
 };
 window.markRefresh();
})();
