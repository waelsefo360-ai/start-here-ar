"use strict";
(()=>{
 const lang=document.documentElement.lang, t=(a,b,c)=>lang==="ar"?a:lang==="tr"?c:b;
 const $=id=>document.getElementById(id),helper=$("helper"),engine=window.markEngine;
 const box=helper.querySelector(".split"),intro=helper.querySelector(":scope>p");
 const name=t("استوديو مارك","Mark Studio","Mark Stüdyo");
 const chat=t("محادثة","Chat","Sohbet"),photo=t("صورة","Image","Görsel"),video=t("فيديو","Video","Video");
 const modes=[["",t("الدروس","Lessons","Dersler"),"book"],["chat",chat,"chat"],["image",photo,"palette"],["video",video,"video"],["codes",t("رموز","Codes","Kodlar"),"qr"]];
 const demo=t("قارب ذهبي في البحر وقت الغروب","Golden boat on the sea at sunset","Gün batımında denizde altın bir tekne");
 const other=t("منطاد فوق الجبال عند الفجر","Balloon over mountains at dawn","Şafakta dağların üstünde bir balon");
 const space=t("صاروخ أزرق في الفضاء ليلًا","Blue rocket in space at night","Gece uzayda mavi roket");
 const ask=t("شو الفرق بين HTML وCSS؟","How do HTML and CSS differ?","HTML ve CSS arasındaki fark ne?");
 const good=t("جاهز على جهازك","Ready on this device","Bu cihazda hazır");
 const stop=t("إيقاف","Stop","Durdur");
 const promptText=t("اوصف المشهد بكلمات بسيطة","Describe the scene","Sahneyi anlat");
 const localOnly=t("النموذج يعمل على جهازك. قد يخطئ، راجع الجواب قبل استخدامه.","Runs locally. Check the answer before using it.","Cihazında çalışır. Yanıtı kullanmadan önce kontrol et.");
 const about=t("تنزيل اختياري من Hugging Face مرة واحدة. تبقى أسئلتك على جهازك. يُفضّل استخدام Wi-Fi.","Optional one-time download from Hugging Face. Your prompts stay here. Wi-Fi recommended.","Hugging Face üzerinden isteğe bağlı tek indirme. Soruların cihazında kalır. Wi-Fi önerilir.");
 const ico=key=>key==="qr"?'<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v2M14 21h2M20 19v2h1M6.5 6.5h.1M17.5 6.5h.1M6.5 17.5h.1"/></svg></i>':icon(key);
 const route=mode=>"#helper"+(mode?"/"+mode:"");
 const options=(list,labels)=>list.map((x,i)=>`<option value="${x}">${labels[i]}</option>`).join("");
 const choices={
  scene:["sea","mountain","city","desert","forest","space"],time:["sunset","day","night","dawn"],
  subject:["boat","rocket","house","balloon","moon","none"],color:["gold","coral","blue","violet","mint"]
 };
 const labels={
  scene:t("بحر|جبال|مدينة|صحراء|غابة|فضاء","Sea|Mountains|City|Desert|Forest|Space","Deniz|Dağlar|Şehir|Çöl|Orman|Uzay"),
  time:t("غروب|نهار|ليل|فجر","Sunset|Day|Night|Dawn","Gün batımı|Gündüz|Gece|Şafak"),
  subject:t("قارب|صاروخ|بيت|منطاد|قمر|بدون عنصر","Boat|Rocket|House|Balloon|Moon|None","Tekne|Roket|Ev|Balon|Ay|Yok"),
  color:t("ذهبي|مرجاني|أزرق|بنفسجي|نعناعي","Gold|Coral|Blue|Violet|Mint","Altın|Mercan|Mavi|Mor|Nane")
 };
 const keys=Object.keys(choices);
 const fields=t("المكان|الوقت|العنصر|اللون","Setting|Time|Subject|Color","Ortam|Zaman|Nesne|Renk").split("|");
 const lab=document.createElement("section");lab.id="markLab";lab.hidden=true;
 const tabs=document.createElement("div");tabs.className="labTabs";
 tabs.innerHTML=modes.map(([m,label,ic])=>`<a href="${route(m)}" data-mode="${m}">${ico(ic)}${label}</a>`).join("");
 const codes=document.createElement("section");codes.id="codeStudio";codes.hidden=true;
 intro.after(tabs);box.after(lab,codes);
 const originalTitle=$("helperTitle").lastChild;
 const originalText=originalTitle.textContent;
 lab.innerHTML=`<div class="labPanel">
 <div class="labInput">
  <form id="creativeForm">
   <label for="idea461" id="creativeTitle"></label>
   <textarea id="idea461" rows="2" maxlength="360" dir="auto" required></textarea>
   <div class="labExamples"></div>
   <div class="labRow"><button class="primary" id="create461"></button><button type="button" hidden id="stop461">${stop}</button></div>
  </form>
  <p id="aiStatus" role="status"></p><progress hidden id="modelProgress" max="100" aria-label="Qwen3"></progress>
  <details id="engineDetails"><summary>${ico("brain")}<span>${t("ذكاء على جهازك","On-device AI","Cihazda yapay zekâ")}<small id="engineState"></small></span></summary>
   <p id="downloadHint"></p>
   <div class="labRow"><button id="installModel" class="primary">${ico("download")}${t("تنزيل الذكاء","Download AI","Modeli indir")}</button>
    <button hidden id="removeModel">${t("إزالة النموذج","Remove model","Modeli kaldır")}</button>
    <button hidden id="cancelRemove">${t("إلغاء","Cancel","Vazgeç")}</button></div>
   <div class="labSource"><a rel="noreferrer" href="https://github.com/ngxson/wllama">Wllama 4.1</a> · <a rel="noreferrer" href="https://huggingface.co/unsloth/Qwen3-0.6B-GGUF">Qwen3 0.6B</a></div>
  </details>
 </div>
 <div class="labOutput">
  <div id="picture461">
   <canvas width="960" height="540" id="draw461" role="img"></canvas>
   <video hidden id="movie461" controls playsinline muted loop></video>
   <div class="labRow">
    <select id="format461" aria-label="${t("الأبعاد","Aspect ratio","En boy oranı")}"><option value="960x540">16:9 · ${t("أفقي","Wide","Yatay")}</option><option value="720x720">1:1 · ${t("مربّع","Square","Kare")}</option><option value="576x1024">9:16 · ${t("عمودي","Portrait","Dikey")}</option></select>
    <a class="btn primary" hidden id="save461" download>${ico("download")}<span></span></a>
   </div>
   <details id="sceneSettings"><summary>${ico("palette")} ${t("عدّل المشهد","Edit scene","Sahneyi düzenle")}</summary>
    <div class="labSettings">${keys.map((k,i)=>`<label>${fields[i]}<select id="scene-${k}">${options(choices[k],labels[k].split("|"))}</select></label>`).join("")}</div>
   </details>
   <p>${t("6 بيئات مرسومة. اكتب وصفك أو عدّل المشهد بيدك. الذكاء الاختياري يختار عناصر الرسم.","Six illustrated settings. Describe one or edit it by hand. Optional AI chooses the elements.","6 çizim ortamı. Tarif et veya elle düzenle. İsteğe bağlı yapay zekâ öğeleri seçer.")}</p>
  </div>
  <div hidden id="chat461"><b>${t("جواب النموذج","Model response","Modelin yanıtı")}</b><p dir="auto" id="aiAnswer"></p><a id="source461" class="go" hidden></a><small>${localOnly}</small></div>
 </div></div>`;
 // Context is selected locally. GitHub only receives an allowlisted repository name after a tap.
 const references=[
  [/(خلفي|عزل|قص الصوره|background|cutout|arka plan)/,"xuebinqin/U-2-Net","#learn/cutout",t("عزل الخلفية","Background removal","Arka plan"),
   t("اختر صورة واضحة. اضغط إزالة الخلفية وراجع الحواف ثم نزّل PNG. جرّب تغيير الخلفية للتأكد من شفافية المناطق المحيطة.","Pick a clear photo, remove its background, inspect the edges and save a transparent PNG.","Net bir fotoğraf seç. Arka planı kaldır, kenarları kontrol et ve şeffaf PNG indir.")],
  [/(\b3d|3b|glb|مجسم|ثلاثي|kabartma)/,"mrdoob/three.js","#learn/depth",t("صورة إلى 3D","Photo to 3D","3B model"),
   t("ابدأ بالمثال ودوّره بإصبعك. غيّر العمق واحفظ GLB. يضبط سطوع الصورة ارتفاع السطح. جرّب عرض الملف في محرّر Three.js.","Rotate the sample, adjust depth and save GLB. Bright areas are raised. Inspect the result in the Three.js editor.","Örneği döndür, derinliği ayarla ve GLB kaydet. Parlak alanlar yükselir. Three.js editöründe incele.")],
  [/(باركود|رمز|qr|barcode|barkod)/,"soldair/node-qrcode","#helper/codes","QR",
   t("اختر QR والصق رابطًا يبدأ بـ https ثم جرّب مسحه من شاشة ثانية. استخدم لونًا داكنًا وخلفية فاتحة.","Choose QR, paste an HTTPS link, then scan it on a second screen. Keep the code dark on a light background.","QR seç, HTTPS bağlantısını yapıştır ve başka bir ekranda tara. Açık zeminde koyu renk kullan.")],
  [/(نشر|رابط|pages|publish|deploy|yayın|alan adı|404)/,"skills/github-pages","#publish","GitHub Pages",
   t("ضع index.html في المجلد الذي ستنشره. من Settings ثم Pages اختر فرع النشر ومجلّده واحفظ. افتح Visit site بعد نجاح النشر واختبر الرابط في متصفح خاص.","Place index.html in the folder to publish. In Settings, Pages, select the source branch and folder. Save, wait for deployment, then test Visit site in a private tab.","index.html dosyasını yayın klasörüne koy. Settings ve Pages bölümünde dalı ve klasörü seçip kaydet. Yayından sonra Visit site bağlantısını gizli sekmede dene.")],
  [/(فرع|مستودع|رفع|جيت ه|غيت ه|كيت ه|github|branch|commit|git |repo|depo)/,"skills/introduction-to-github","#branch","GitHub",
   t("افتح مستودع التجربة وأنشئ فرعًا. عدّل README ثم احفظ التغيير عبر Commit. راجع الفرق في Pull request قبل الدمج.","Create a branch in a practice repository. Edit README and commit. Check the diff in a pull request before merging.","Alıştırma deposunda dal aç. README dosyasını değiştir ve commit yap. Birleştirmeden önce farkı incele.")],
  [/(نموذج|بلا نت|بدون نت|محلي|qwen|wasm|offline|llm|yerel|model)/,"ngxson/wllama","#settings/device","Wllama",
   t("نزّل النموذج وأنت متصل. اطرح سؤالًا قصيرًا ثم كرّر التجربة بعد فصل الإنترنت. فعّل الأداء الخفيف على الأجهزة محدودة الذاكرة.","Download the model online. Ask a short question and retry offline. Use light mode on low-memory devices.","Modeli çevrimiçiyken indir. Kısa bir soru sor ve çevrimdışı tekrar dene. Bellek azsa hafif modu kullan.")],
  [/(صوره|صور|فيديو|image|video|görsel|transformer|تصنيف)/,"huggingface/transformers.js","#helper/image","Transformers.js",
   t("جرّب وصف قارب في البحر وقت الغروب وغيّر عنصرًا واحدًا كل مرة. الاستوديو يرسم مشاهد محددة. في المشروع المرفق استكشف أمثلة نماذج الصور في المتصفح.","Describe a boat at sunset and change one detail at a time. Studio renders preset scenes. Explore the linked project for browser vision models.","Gün batımında tekne tarif et ve her seferinde bir ayrıntıyı değiştir. Stüdyo hazır sahneler çizer. Projede görsel modelleri incele.")],
  [/(ذكاء|روبوت|شات|مساعد|\bai\b|gpt|claude|bot|zeka|zekâ)/,"microsoft/AI-For-Beginners","#build",t("أساسيات الذكاء","AI basics","Yapay zekâ"),
   t("اختر مهمة واحدة لمساعدك واكتب 3 أسئلة وأجوبتها، ثم اختبر بسؤال بصياغة مختلفة. دوّن الأخطاء وعدّل أمثلتك.","Choose one task for your assistant. Write 3 question and answer pairs, test a paraphrase and refine your examples.","Tek görev seç. 3 soru ve cevap yaz, farklı bir ifadeyle dene ve örneklerini iyileştir.")],
  [/html|css|صفحه|وسم|تنسيق|sayfa/,"mdn/beginner-html-site-styled","#learn/tagcraft","HTML + CSS",
   t("HTML ينظّم المحتوى مثل <h1>أهلًا</h1>، وCSS يضبط المظهر مثل h1 { color: navy }. غيّر العنوان أولًا ثم اللون ولاحظ الفرق.","HTML structures content like <h1>Hello</h1>. CSS sets its appearance with h1 { color: navy }. Change one at a time.","HTML içeriği düzenler. <h1>Merhaba</h1> yaz. CSS görünümü belirler. h1 { color: navy } ile rengi değiştir.")],
  [/javascript|\bjs\b|برمج|زر|موقع|تطبيق|code|app|site|web|kod|uygulama/,"microsoft/Web-Dev-For-Beginners","#journey/1",t("أول تطبيق","First app","İlk uygulama"),
   t("اكتب لمن تبني التطبيق وما الذي يفعله زر واحد. أنشئ صفحة صغيرة ثم اختبر الزر وأصلح النتيجة قبل إضافة ميزات ثانية.","Define the user and one button action. Build one page and test that action before adding another feature.","Kullanıcıyı ve bir düğmenin işini tanımla. Bir sayfa oluştur ve yeni özellik eklemeden düğmeyi dene.")]
 ];
 const projectCard=document.createElement("section");projectCard.id="projectSource";
 projectCard.innerHTML=`<div class="sourceTitle">${ico("book")}<label for="repoChoice">${t("تعلّم من مشروع حقيقي","Learn from real code","Gerçek bir projeden öğren")}</label></div><select id="repoChoice">${references.map((item,i)=>`<option value="${i}">${item[3]}</option>`).join("")}</select><p id="sampleStep"></p><div class="labRow"><a class="go" id="practiceRepo">${t("جرّب الآن","Practise","Şimdi dene")}</a><a id="repoLink" dir="ltr" rel="noreferrer"></a></div><button type="button" id="repoLive">${ico("branch")}${t("تحقّق من المشروع على GitHub","Check project on GitHub","GitHub bilgilerini kontrol et")}</button><small role="status" id="repoResult"></small>`;
 $("chat461").after(projectCard);
 const repoList=$("repoChoice"),repoStatus=$("repoResult"),repoLive=$("repoLive");
 let task=null,picked=null,blockTo=0;
 const cached=new Map();
 function referenceFor(q){
  const normalized=q.toLowerCase().normalize("NFC").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/[\u064B-\u065F]/g,"");
  return references.find(row=>row[0].test(normalized));
 }
 function showSource(row){
  if(!row||row===picked)return;
  task?.abort();task=null;repoLive.disabled=false;
  picked=row;repoList.value=String(references.indexOf(row));
  $("sampleStep").textContent=row[4];$("practiceRepo").href=row[2];
  $("repoLink").href="https://github.com/"+row[1];$("repoLink").textContent=row[1];
  repoStatus.textContent="";
 }
 repoList.onchange=()=>showSource(references[Number(repoList.value)]);
 const retryLabel=t("تعذّر التحديث. يمكنك متابعة التمرين وفتح رابط المشروع.","Update unavailable. Keep practising or use the project link.","Güncelleme yok. Alıştırmaya devam edebilir veya projeyi açabilirsin.");
 repoLive.onclick=async()=>{
  if(!picked||task)return;
  const repo=picked[1],saved=cached.get(repo);
  if(saved&&saved.until>Date.now()){repoStatus.textContent=saved.text;return}
  if(blockTo>Date.now()){repoStatus.textContent=retryLabel;return}
  const control=task=new AbortController();
  const limit=setTimeout(()=>control.abort(),6500);
  repoLive.disabled=true;repoStatus.textContent=t("جارٍ التحقق…","Checking…","Kontrol ediliyor…");
  try{
   const response=await fetch("https://api.github.com/repos/"+repo,{credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal:control.signal});
   if(response.status===403||response.status===429)blockTo=Date.now()+Math.max(60000,Number(response.headers.get("retry-after"))*1000||0);
   if(!response.ok||Number(response.headers.get("content-length"))>64000||!response.headers.get("content-type")?.includes("application/json"))throw Error("unavailable");
   const info=await response.json();
   if(task!==control)return;
   if(info.full_name!==repo||typeof info.default_branch!=="string"||info.default_branch.length>100||typeof info.pushed_at!=="string"||!Number.isFinite(Date.parse(info.pushed_at)))throw Error("invalid metadata");
   const text=t("آخر رفع","Last push","Son gönderim")+" · "+info.pushed_at.slice(0,10)+" · "+t("الفرع","Branch","Dal")+" "+info.default_branch;
   repoStatus.textContent=text;
   if(!/no-store|no-cache/i.test(response.headers.get("cache-control")||""))cached.set(repo,{text,until:Date.now()+30000});
  }catch{if(task===control)repoStatus.textContent=retryLabel}
  finally{clearTimeout(limit);if(task===control){task=null;repoLive.disabled=false}}
 };

 const feature=document.createElement("article");feature.className="labTeaser";
 feature.innerHTML=`<canvas width="480" height="322" aria-hidden="true"></canvas><div>
  <h2>${name}</h2><p>${t("حوّل وصفك إلى رسم أو فيديو قصير","Turn words into art or a short video","Sözlerini çizime veya kısa videoya dönüştür")}</p>
  <div>${modes.slice(2).map(([m,label,ic])=>`<a href="${route(m)}">${ico(ic)}${label}</a>`).join("")}</div>
 </div>`;
 $("startJourney").after(feature);
 const shortcuts=document.createElement("div");shortcuts.className="photoTools";
 shortcuts.innerHTML=`<a href="#learn/cutout">${ico("spark")}${t("عزل الخلفية","Remove background","Arka planı kaldır")}</a><a href="#learn/depth"><i aria-hidden="true"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" fill="none" stroke-linejoin="round"><path d="M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5m-9 5v10"/></svg></i>${t("صورة إلى 3D","Photo to 3D","Fotoğraftan 3B")}</a>`;
 feature.after(shortcuts);
 const shown=feature.querySelector("canvas");
 const draw=()=>window.markDraw(shown,{scene:"mountain",time:"dawn",subject:"balloon",color:"coral",seed:19},.25);
 if("IntersectionObserver" in window){
  const watch=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){watch.disconnect();draw()}},{rootMargin:"400px"});watch.observe(shown);
 }else draw();
 const canvas=$("draw461"),movie=$("movie461"),field=$("idea461"),save=$("save461"),status=$("aiStatus"),run=$("create461");
 const downloads=window.markPacks,modelPack=downloads.packs.ai;
 const params=()=>Object.fromEntries(keys.map(k=>[k,$("scene-"+k).value]));
 let mode="",busy=false,installed=false,revision=0,mediaURL="",recording=null,seed=61,manual=false,removing=false;
 const drafts={chat:"",image:demo,video:other};
 const setState=()=>{
  $("engineState").textContent=installed?good:t("اختياري · 406.9 MB","Optional · 406.9 MB","İsteğe bağlı · 406.9 MB");
  $("downloadHint").textContent=installed?localOnly:about;
  $("installModel").hidden=installed;$("removeModel").hidden=!installed;
  $("removeModel").disabled=busy;$("installModel").disabled=busy||!!modelPack.pending;
  if(modelPack.pending)$("engineState").textContent=modelPack.readout.textContent;
  $("modelProgress").hidden=!modelPack.pending;
  if(location.protocol==="file:"||!window.isSecureContext||!window.caches||!window.WebAssembly||!window.TransformStream){
   $("downloadHint").textContent=t("لتشغيل النموذج افتح الموقع عبر متصفح حديث يدعم الحفظ.","Use a current browser with storage on the live site.","Canlı siteyi depolama destekli güncel bir tarayıcıyla aç.");
   $("installModel").disabled=true;
  }
  run.disabled=busy||!!modelPack.pending;run.hidden=false;
  run.textContent=mode==="chat"&&!installed?t("اعرض خطوات من الدليل","Show guide steps","Kılavuz adımlarını göster"):mode==="chat"?t("أرسل السؤال","Ask","Sor"):mode==="video"?t("أنشئ فيديو · 6 ثوانٍ","Create 6s video","6 sn video oluştur"):t("أنشئ صورة","Create image","Görsel oluştur");
  $("stop461").hidden=!busy&&!modelPack.pending;
  field.disabled=busy;
  for(const el of lab.querySelectorAll("select,.labExamples button"))el.disabled=busy;
 };
 const tell=text=>{status.textContent=text;};
 function revoke(){
  movie.pause();movie.removeAttribute("src");movie.hidden=true;canvas.hidden=false;
  save.hidden=true;save.removeAttribute("href");
  if(mediaURL)URL.revokeObjectURL(mediaURL);mediaURL="";
 }
 const preview=()=>{
  revoke();
  const [w,h]=$("format461").value.split("x").map(Number);
  canvas.width=w;canvas.height=h;
  window.markDraw(canvas,{...params(),seed},.32);
  canvas.setAttribute("aria-label",keys.map(k=>$("scene-"+k).selectedOptions[0].textContent).join(" · "));
 };
 const stopAll=()=>{
  revision++;if(!modelPack.pending)engine.stop();recording?.();recording=null;
  busy=false;$("modelProgress").hidden=true;setState();
 };
 $("stop461").onclick=()=>{if(modelPack.pending){modelPack.pending.abort();return}stopAll();tell(t("توقّف","Stopped","Durduruldu"))};
 const suggest=items=>{
  const holder=lab.querySelector(".labExamples");holder.replaceChildren();
  for(const [title,value] of items){
   const b=document.createElement("button");b.type="button";b.textContent=title;
   b.onclick=()=>{field.value=value;manual=false;if(mode==="chat"){showSource(referenceFor(value));$("chat461").hidden=true}if(mode!=="chat"){apply(value);preview()}field.focus()};holder.append(b);
  }
 };
 const words=[
  [/بحر|محيط|شاطئ|موج|water|ocean|beach|sea|deniz|sahil/,/جب[ال]|جبل|قمم|mountain|peak|dağ/,/مدين|ابراج|مدينة|مباني|city|buildings|şehir/,/صحر|رمل|desert|sand|çöl/,/غاب|اشجار|شجر|forest|tree|orman/,/فضاء|كوكب|مجر|space|planet|galaxy|uzay/],
  [/غروب|مغيب|sunset|dusk|batım/,/نهار|مشرق|شمس|day|sunny|gündüz/,/ليل|نجوم|مساء|night|evening|gece/,/فجر|شروق|صباح|dawn|sunrise|morning|şafak|sabah/],
  [/زورق|[قم]ارب|مركب|سفين|يخت|ship|boat|yacht|tekne|gemi/,/صاروخ|مكوك|rocket|roket/,/منزل|بيت|كوخ|house|cabin|home|\bev\b/,/منطاد|بالون|balloon|balon/,/قمر|هلال|moon|\bay\b/,/بدون|فارغ|empty|none|yok/],
  [/ذهب|اصفر|برتقالي|gold|yellow|orange|altın/,/احمر|مرجان|وردي|red|pink|coral|kırmızı/,/ازرق|زرق|سماو|blue|mavi/,/بنفسج|ليلك|purple|violet|mor/,/نعناع|فيروز|اخضر|mint|teal|green|yeşil|nane/]
 ];
 function parse(input){
  const src=input.toLowerCase().normalize("NFC").replace(/[أإآ]/g,"ا").replace(/[\u064B-\u065F]/g,"");
  return words.map((list,i)=>choices[keys[i]][list.findIndex(re=>re.test(src))]);
 }
 function apply(input,prediction=""){
  const guessed=prediction.trim().split(/\s+/),known=parse(input);
  const fallback=["mountain","sunset","none","gold"];
  if(known[2]==="boat")fallback[0]="sea";
  if(known[2]==="rocket")fallback[0]="space";
  if(known[2]==="moon")fallback[1]="night";
  keys.forEach((k,i)=>{$("scene-"+k).value=known[i]||(choices[k].includes(guessed[i])?guessed[i]:fallback[i]);});
  seed=Array.from(input).reduce((a,v)=>(a*31+v.codePointAt(0))|0,13);
 }
 const changed=()=>{manual=true;preview();tell(t("المعاينة جاهزة. اضغط إنشاء للحفظ.","Preview updated. Select Create to save.","Önizleme hazır. Kaydetmek için oluştur."))};
 $("sceneSettings").onchange=changed;$("format461").onchange=()=>{preview();tell("")};
 field.oninput=()=>{if(mode==="chat"){showSource(referenceFor(field.value));$("chat461").hidden=true}manual=false;save.hidden=true;movie.pause();tell("")};
 function sync(){
  const detail=location.hash.startsWith("#helper/codes/");
  const next=detail?"codes":/^#helper\/(chat|image|video|codes)$/.exec(location.hash)?.[1]||"";
  if(mode!==next){
   if(mode&&mode!=="codes"){drafts[mode]=field.value;stopAll();revoke();canvas.width=canvas.height=1}
   if(mode==="chat"&&task){task.abort();task=null;repoLive.disabled=false;repoStatus.textContent=""}
   mode=next;
   if(mode)window.markVoice?.stopReply();
   if(mode&&mode!=="codes"){
    const isChat=mode==="chat";
    field.value=drafts[mode];manual=false;tell("");
    $("creativeTitle").textContent=isChat?t("اسأل النموذج المحلي","Ask the local model","Yerel modele sor"):promptText;
    field.placeholder=isChat?ask:demo;
    $("picture461").hidden=isChat;$("chat461").hidden=!isChat||!$("aiAnswer").textContent;
    projectCard.hidden=!isChat;if(isChat)showSource(referenceFor(field.value)||references[8]);
    $("engineDetails").open=isChat&&!installed;
    suggest(isChat?[["HTML + CSS",ask],["GitHub",t("ما هو GitHub؟","What is GitHub?","GitHub nedir?")]]:[[t("بحر","Sea","Deniz"),demo],[t("منطاد","Balloon","Balon"),other],[t("فضاء","Space","Uzay"),space]]);
    if(!isChat){apply(field.value);preview()}
    setState();
   }
  }
  tabs.hidden=detail;
  box.hidden=!!mode;intro.hidden=!!mode;lab.hidden=!mode||mode==="codes";codes.hidden=mode!=="codes";
  if(originalTitle.nodeType===3)originalTitle.textContent=!mode?originalText:mode==="chat"?chat:name;
  window.markCodes?.sync();
  for(const a of tabs.children)if(a.dataset.mode===mode)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");
  if(mode==="image"||mode==="video"||mode==="codes")$("studioNav").setAttribute("aria-current","page");
  else $("studioNav").removeAttribute("aria-current");
 }
 window.markLab={sync,get busy(){return busy;}};
 sync();
 downloads.subscribe(pack=>{
  if(pack!==modelPack)return;
  const changed=installed!==pack.ready;
  installed=pack.ready;
  if(pack.pending){$("modelProgress").value=pack.last;$("engineState").textContent=pack.readout.textContent}
  if(pack.tried||changed)tell(pack.pending?pack.name+" · "+pack.readout.textContent:pack.message);
  if(pack.ready)$("engineDetails").open=false;
  if(!pack.pending||pack.last===0||!run.disabled)setState();
 });
 installed=modelPack.ready;setState();

 async function work(task){
  if(busy)return;
  const active=++revision;
  busy=true;setState();
  try{await task(()=>active===revision)}
  catch(e){
   if(active===revision){
    tell(e.name==="QuotaExceededError"?t("المساحة غير كافية. حرّر مساحة ثم أعد المحاولة.","Free some space and try again.","Yer açıp yeniden dene."):
    e.message==="record"?t("تعذّر تسجيل الفيديو. أبقِ الصفحة مفتوحة أو احفظ صورة.","Keep this tab visible or save an image instead.","Sekmeyi açık tut veya görseli kaydet."):
    t("تعذّر التشغيل. تحقّق من الشبكة والذاكرة ثم أعد المحاولة. يمكنك الرسم يدويًا.","Check your connection and memory, then try again. Manual drawing is available.","Bağlantı ve belleği kontrol et. Elle çizim yapabilirsin."));
   }
  }finally{if(active===revision){busy=false;$("modelProgress").hidden=true;setState()}}
 }
 $("installModel").onclick=()=>downloads.start("ai").catch(()=>{});
 const confirmRemove=on=>{
  removing=on;$("cancelRemove").hidden=!on;
  $("removeModel").textContent=on?t("تأكيد الإزالة","Confirm removal","Kaldırmayı onayla"):t("إزالة النموذج","Remove model","Modeli kaldır");
 };
 $("cancelRemove").onclick=()=>confirmRemove(false);
 $("removeModel").onclick=()=>{
  if(!removing){confirmRemove(true);return;}
  work(async active=>{await engine.remove();downloads.reset("ai");if(active()){installed=false;confirmRemove(false);tell(t("أُزيل النموذج","Model removed","Model kaldırıldı"));}});
 };
 function recordFilm(plan){
  return new Promise((resolve,reject)=>{
   const Recorder=window.MediaRecorder;
   const mime=Recorder&&["video/mp4;codecs=avc1.42001f","video/webm;codecs=vp8","video/webm","video/mp4"].find(v=>Recorder.isTypeSupported(v));
   if(!mime||!canvas.captureStream||document.hidden){reject(Error("record"));return}
   let recorder,stream,frame=0,failed=false,timeout,previous=-80;
   const chunks=[];
   const end=()=>{
    clearTimeout(timeout);recording=null;window.cancelAnimationFrame(frame);
    stream?.getTracks().forEach(track=>track.stop());
   };
   const cancel=()=>{
    failed=true;
    if(recorder?.state==="recording")recorder.stop();
    end();reject(Error("record"));
   };
   try{
    window.markDraw(canvas,plan,0);
    const light=window.markResources?.light;
    stream=canvas.captureStream(light?15:24);
    recorder=new Recorder(stream,{mimeType:mime,videoBitsPerSecond:3000000});
    recording=cancel;recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
    recorder.onerror=cancel;
    recorder.onstop=()=>{
     end();
     if(!failed&&chunks.length)resolve(new Blob(chunks,{type:mime.split(";")[0]}));
     else reject(Error("record"));
    };
    recorder.start();
    const start=performance.now();
    timeout=setTimeout(cancel,13000);
    const drawFrame=now=>{
     if(failed)return;
     const ms=Math.max(0,now-start);
     if(ms>=6000){recorder.stop();return;}
     if(ms-previous>=(light?63:39)){
      previous=ms;window.markDraw(canvas,plan,ms/6000);
      const info=t("إنشاء الفيديو","Recording","Video hazırlanıyor")+" · "+Math.floor(ms/60)+"%";
      if(status.textContent!==info)tell(info);
     }
     frame=requestAnimationFrame(drawFrame);
    };
    frame=requestAnimationFrame(drawFrame);
   }catch{cancel()}
  });
 }
 document.addEventListener("visibilitychange",()=>{if(document.hidden){recording?.();movie.pause()}});
 window.addEventListener("pagehide",()=>{recording?.();movie.pause()});
 $("creativeForm").onsubmit=e=>{
  e.preventDefault();
  const input=field.value.trim();if(!input){field.focus();return}
  work(async active=>{
   const thinking=t("يفكّر مارك على جهازك…","Thinking on your device…","Cihazında düşünüyor…");
   if(mode==="chat"){
    const source=referenceFor(input);
    showSource(source);
    if(!installed){
     $("chat461").hidden=true;
     tell(source?t("من الدليل المحلي. للتوليد الحر نزّل النموذج.","From the local guide. Download the model for generated replies.","Yerel rehber. Serbest cevaplar için modeli indir."):t("ما لقيت تطابقًا. اختر موضوعًا أو نزّل النموذج.","No match. Choose a topic or download the model.","Eşleşme yok. Konu seç veya modeli indir."));
     $("engineDetails").open=false;
     if(source)projectCard.scrollIntoView({block:"nearest"});
     return;
    }
    $("chat461").hidden=false;
    const answer=$("aiAnswer"),ref=$("source461");
    answer.textContent="";ref.hidden=true;tell(thinking);
    const entry=window.markContext(input);
    const sys=t("اشرح للمبتدئ بالعربية بثلاث جمل قصيرة مع مثال. استند إلى المرجع. إذا لم تعرف قل لا أعرف.","Explain to a beginner in three short sentences. Use the reference. Say if unsure.","Bir başlangıç öğrencisine Türkçe üç kısa cümleyle açıkla. Kaynağı kullan. Bilmiyorsan belirt.");
    const lesson=source?source[3]+" · "+source[4]:entry.text;
    let updated=0;
    const out=await engine.complete(input,sys+"\n"+lesson,false,s=>{if(active()&&performance.now()-updated>=85){updated=performance.now();answer.textContent=s}});
    if(!active())return;
    answer.textContent=out;tell("");
    if(entry.href&&!source){ref.href=entry.href;ref.textContent=t("راجع الدرس","Review lesson","Derse git")+" · "+entry.label;ref.hidden=false;}
    return;
   }
   revoke();
   const generated=installed&&!manual;
   if(generated){
    tell(thinking);
    const hints=parse(input).filter(Boolean).join(" ");
    const task="Map a description to four keywords. Choose location, time, object and color. Examples: boat in water -> sea day boat blue. Night skyline -> city night moon violet. Use these clues: "+hints;
    const out=await engine.complete(input,task,true,()=>{});
    if(!active())return;apply(input,out);
   }else if(!manual)apply(input);
   preview();
   const isVideo=mode==="video";
   const blob=isVideo?await recordFilm({...params(),seed}):await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
   if(!active())return;
   if(!blob?.size)throw Error("record");
   const ext=blob.type.split("/")[1];
   mediaURL=URL.createObjectURL(blob);
   if(isVideo){movie.src=mediaURL;movie.hidden=false;canvas.hidden=true;if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!document.documentElement.classList.contains("calm"))movie.play().catch(()=>{});}
   save.href=mediaURL;save.download="Mark-"+Date.now()+"."+ext;save.hidden=false;
   save.querySelector("span").textContent=t("حفظ","Save","Kaydet")+" "+ext.toUpperCase();
   tell((generated?"Qwen3":t("رسم محلي","Local illustration","Yerel çizim"))+" · "+t("جاهز للحفظ","Ready to save","Kaydetmeye hazır"));
   if(save.getBoundingClientRect().bottom>window.innerHeight-82)save.scrollIntoView({block:"center",behavior:"auto"});
  });
 };
})();
