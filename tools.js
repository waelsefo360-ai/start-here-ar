/* MarkLearn | The directory is local. Only following an explicit source link opens a provider. */
"use strict";
(()=>{
 const rows=[["bg0","BG0","Image","web","https://bg0.dev/",["إزالة خلفية صورة","Remove a background","Arka planı sil"]],["upscale","Image Upscaler","Image","web","https://browserytools.com/tools/image-upscaler",["تكبير الصورة للضعف","Double the resolution","Çözünürlüğü ikiye katla"]],["cutout","Object Cutout","Image","web","https://browserytools.com/tools/object-cutout",["قصّ عنصر من صورة","Isolate one object","Tek bir nesneyi ayır"]],["caption","Image Captioner","Image","web","https://browserytools.com/tools/image-captioner",["وصف الصور بالكلمات","Describe a photo","Görseli sözcüklerle anlat"]],["draw","Draw Things","Image","apple","https://drawthings.ai/",["رسم من وصف على أجهزة Apple","Generate on Apple devices","Apple cihazında görsel oluştur"]],["upscayl","Upscayl","Image","vulkan","https://github.com/upscayl/upscayl",["تحسين صور قديمة","Restore a low-resolution photo","Düşük çözünürlüklü fotoğrafı iyileştir"]],["krita","Krita AI Diffusion","Image","gpu","https://github.com/Acly/krita-ai-diffusion",["تعديل جزء من رسمة","Repaint a selection","Çizimin bir kısmını yenile"]],["comfy","ComfyUI","Image","gpu","https://github.com/Comfy-Org/ComfyUI",["توليد الصور بمراحل مرئية","Generate with visual steps","Görsel adımlarla resim üret"]],["rembg","rembg","Image","dev","https://github.com/danielgatis/rembg",["إزالة خلفيات دفعة واحدة","Remove backgrounds in batches","Arka planları toplu kaldır"]],["cam","WebGPU Video Background Removal","Video","webgpu","https://huggingface.co/spaces/Xenova/webgpu-video-background-removal",["عزل خلفية الكاميرا","Remove a camera background","Kamera arka planını ayır"]],["kden","Kdenlive","Video","desk","https://docs.kdenlive.org/en/effects_and_filters/speech_to_text.html",["كتابة ترجمة على الفيديو","Caption a video","Videoya altyazı ekle"]],["video2x","Video2X","Video","pcgpu","https://github.com/k4yt3x/video2x",["تحسين الدقة وسلاسة الحركة","Upscale and smooth motion","Videoyu büyüt ve hareketi yumuşat"]],["rvm","RVM Web","Video","dev","https://github.com/metiutek/rvm-web",["فصل شخص عن خلفية فيديو","Separate a person from video","Kişiyi video arka planından ayır"]],["wan","Wan 2.1","Video","heavy","https://github.com/Wan-Video/Wan2.1",["توليد فيديو من وصف","Make video from text","Metinden video üret"]],["ltx","LTX-Video","Video","heavy","https://github.com/Lightricks/LTX-Video",["تحريك صورة ثابتة","Animate a still image","Sabit resmi canlandır"]],["cog","CogVideoX","Video","heavy","https://github.com/zai-org/CogVideo",["تجربة مشهد قصير","Try a short scene","Kısa bir sahne oluştur"]],["transcribe","Whisper Web","Sound","web","https://huggingface.co/spaces/Xenova/whisper-web",["تفريغ تسجيل صوتي","Transcribe a recording","Ses kaydını yazıya dök"]],["audacity","Audacity + OpenVINO","Sound","win","https://www.audacityteam.org/download/openvino/",["تنظيف ضجيج التسجيل","Reduce recording noise","Kayıt gürültüsünü azalt"]],["uvr","Ultimate Vocal Remover","Sound","desktop","https://github.com/Anjok07/ultimatevocalremovergui",["فصل الغناء عن الموسيقى","Separate vocals and music","Vokali müzikten ayır"]],["piper","Piper","Sound","dev","https://github.com/OHF-Voice/piper1-gpl",["تحويل النص إلى صوت","Turn text into speech","Metni sese dönüştür"]],["whisper","Whisper","Sound","dev","https://github.com/openai/whisper",["تفريغ مقابلة على الكمبيوتر","Transcribe an interview locally","Röportajı bilgisayarda yazıya dök"]],["music","ACE-Step 1.5","Sound","gpu","https://github.com/ACE-Music/ACE-Step-1.5",["توليد لحن من وصف","Generate instrumental music","Tariften müzik üret"]],["gallery","Google AI Edge Gallery","Chat","mobile","https://github.com/google-ai-edge/gallery",["مساعد على هاتفك","An assistant on your phone","Telefonunda bir asistan"]],["webllm","WebLLM Chat","Chat","webgpu","https://chat.webllm.ai/",["محادثة داخل المتصفّح","Chat in your browser","Tarayıcıda sohbet"]],["jan","Jan","Chat","desk","https://jan.ai/",["كتابة مسوّدة محليًا","Draft a note locally","Yerel bir taslak yaz"]],["gptall","GPT4All","Chat","desk","https://github.com/nomic-ai/gpt4all",["أسئلة عن مجلد خاص","Ask about a local folder","Yerel bir klasöre soru sor"]],["ollama","Ollama","Chat","desk","https://ollama.com/download",["تشغيل نموذج على جهازك","Run a model on your machine","Cihazında bir model çalıştır"]],["llama","llama.cpp","Chat","dev","https://github.com/ggml-org/llama.cpp",["تشغيل نموذج من ملف","Run a model file","Model dosyası çalıştır"]],["scribe","Scribe OCR","Docs","web","https://scribeocr.com/",["استخراج نص من مسح ضوئي","Extract text from a scan","Taramadan metin çıkar"]],["translate","Browsery Translator","Docs","web","https://browserytools.com/tools/translator",["ترجمة فقرة في المتصفّح","Translate a paragraph","Paragraf çevir"]],["argos","Argos Translate","Docs","dev","https://github.com/argosopentech/argos-translate",["ترجمة بلا اتصال","Translate offline","Çevrimdışı çeviri"]],["libre","LibreTranslate","Docs","dev","https://github.com/LibreTranslate/LibreTranslate",["خدمة ترجمة خاصة","Host your own translator","Kendi çeviri hizmetini kur"]],["ocrmypdf","OCRmyPDF","Docs","dev","https://github.com/ocrmypdf/OCRmyPDF",["البحث في ملف مصوّر","Make a scan searchable","Taramayı aranabilir yap"]],["docling","Docling","Docs","dev","https://github.com/docling-project/docling",["تنظيم محتوى المستندات","Organize document content","Belge içeriğini düzenle"]],["paddle","PaddleOCR","Docs","dev","https://github.com/PaddlePaddle/PaddleOCR",["قراءة النصوص في الصور","Read text in photos","Fotoğraftaki yazıyı oku"]],["aider","Aider","Code","dev","https://aider.chat/docs/llms/ollama.html",["تعديل مشروع من الطرفية","Edit code in a terminal","Terminalde kod düzenle"]],["continue","Continue","Code","dev","https://docs.continue.dev/guides/ollama-guide",["فهم الكود داخل المحرّر","Explain code in the editor","Editörde kodu anla"]],["tabby","Tabby","Code","dev","https://github.com/TabbyML/tabby",["اقتراح تكملة للكود","Get code completions","Kod tamamlama"]],["transformers","Transformers.js","Code","dev","https://github.com/huggingface/transformers.js",["إضافة نموذج لصفحة ويب","Add a model to a page","Sayfaya model ekle"]],["mlc","WebLLM SDK","Code","dev","https://github.com/mlc-ai/web-llm",["برمجة محادثة داخل المتصفّح","Build an in-browser chat","Tarayıcıda sohbet geliştir"]],["cost","AI Cost Calculator","Code","web","https://browserytools.com/tools/ai-cost-calculator",["تقدير تكلفة ربط تطبيق","Estimate API costs","API maliyetini tahmin et"]],["anything","AnythingLLM","Agent","desk","https://github.com/Mintplex-Labs/anything-llm",["مساعد يعتمد على ملفاتك","Chat with your files","Belgelerinle sohbet et"]],["langflow","Langflow","Agent","dev","https://docs.langflow.org/bundles-ollama",["تركيب مساعد بصريًا","Build a visual assistant","Görsel asistan akışı kur"]],["localai","LocalAI","Agent","dev","https://github.com/mudler/LocalAI",["خادم نماذج لتطبيقك","Run a local AI server","Yerel model sunucusu"]],["prompts","Prompt Library","Agent","web","https://browserytools.com/tools/prompt-library",["تنظيم طلباتك المفضّلة","Organize reusable prompts","İstemlerini düzenle"]],["machine","Teachable Machine","Learn","web","https://teachablemachine.withgoogle.com/",["تدريب نموذج بلا برمجة","Train without code","Kodsuz model eğit"]],["play","TensorFlow Playground","Learn","web","https://playground.tensorflow.org/",["فهم كيف يتعلّم النموذج","See how models learn","Model öğrenmesini izle"]],["orange","Orange Data Mining","Learn","desk","https://orangedatamining.com/",["تحليل بيانات بلا كود","Explore data without coding","Kodsuz veri analizi"]],["sklearn","scikit-learn","Learn","dev","https://scikit-learn.org/stable/",["اختبار دقّة نموذج","Measure model accuracy","Model doğruluğunu ölç"]],["course","Google ML Crash Course","Learn","web","https://developers.google.com/machine-learning/crash-course",["دروس تفاعلية في تعلّم الآلة","Study machine learning","Makine öğrenmesi dersleri"]],["depth","Depth Map","Design","web","https://browserytools.com/tools/depth-map",["تمييز القريب والبعيد","Estimate image depth","Görüntü derinliğini tahmin et"]],["tripo","TripoSR","Design","gpu","https://github.com/VAST-AI-Research/TripoSR",["مجسّم من صورة واحدة","Make a 3D object from a photo","Tek fotoğraftan 3B nesne"]],["trellis","TRELLIS","Design","heavy","https://github.com/microsoft/TRELLIS",["توليد أصل ثلاثي الأبعاد","Generate a 3D asset","3B varlık oluştur"]]];
 const lang=document.documentElement.lang,slot=["ar","en","tr"].indexOf(lang);
 const t=(...options)=>options[slot];
 const box=$("aiFinder"),title=$("tools").querySelector("h1"),voice=window.markTexts[lang];
 const toolsTitle=t("دليل أدوات الذكاء","AI tool guide","Yapay zekâ rehberi");
 const groups={
  All:["list",t("الكل","All","Tümü")],
  Image:["palette",t("صور","Images","Görsel"),"صورة صور تصميم رسم خلفيات image photo picture görsel fotoğraf"],
  Video:["video",t("فيديو","Video","Video"),"فيديوهات فيديو مونتاج فيلم مقطع video film clips"],
  Sound:["wave",t("صوت","Audio","Ses"),"أصوات صوت غناء موسيقى تسجيل music audio sound speech ses müzik"],
  Chat:["chat",t("محادثة","Chat","Sohbet"),"دردشة شات محادثات محادثة chat llm sohbet"],
  Docs:["folder",t("ملفات","Files","Dosya"),"مستندات وثائق ملفات documents files pdf belge dosya"],
  Code:["code",t("برمجة","Code","Kod"),"كود برمجة تطوير coding code developer programlama kod"],
  Agent:["bot",t("مساعد","Agents","Asistan"),"مساعد بوت روبوت وكلاء agent assistant bot asistan"],
  Design:["cube",t("مجسّمات","3D","3B"),"مجسمات ثلاثي الأبعاد نمذجة design depth 3d 3b modelleme"],
  Learn:["book",t("تعلّم","Learn","Öğren"),"تعليم تعلم تدريب learn machine learning öğren eğitim"]
 };
 const labels={
  web:t("متصفّح","Browser","Tarayıcı"),webgpu:"WebGPU",apple:"iPhone · iPad · Mac",mobile:"Android · iOS",
  desk:t("كمبيوتر","Desktop","Bilgisayar"),win:"Windows",desktop:"Windows · Mac",pcgpu:"Windows · Linux",
  gpu:t("بطاقة رسومية","GPU","Ekran kartı"),vulkan:"Vulkan",dev:t("للمطوّر","Developer","Geliştirici"),heavy:t("كمبيوتر قوي","Powerful PC","Güçlü PC")
 };
 const needs={
  web:t("افتح الموقع بمتصفّح حديث. قد ينزّل نموذجًا في أول استخدام.","Use a modern browser. A model may download on first use.","Güncel tarayıcı kullan. İlk açılışta model indirilebilir."),
  webgpu:t("تحتاج متصفّحًا وجهازًا يدعمان WebGPU. ابدأ بملف أو نموذج صغير.","Requires a browser and device with WebGPU. Start small.","Tarayıcı ve cihaz WebGPU desteklemeli. Küçük başla."),
  apple:t("استخدم جهاز Apple متوافقًا واختر التوليد المحلي. السحابة اختيارية ومدفوعة.","Use a compatible Apple device in local mode. Cloud generation costs extra.","Uyumlu bir Apple cihazında yerel üretimi seç. Bulut ücretlidir."),
  mobile:t("من صفحة المشروع اختر متجر هاتفك. يلزم Android 12 أو iOS 17 على الأقل وذاكرة تناسب النموذج.","Follow the store link for Android 12+ or iOS 17+. The model must fit in memory.","Mağaza bağlantısını aç. Android 12+ veya iOS 17+ ve yeterli bellek gerekir."),
  desk:t("ثبّت نسخة الكمبيوتر المناسبة لنظامك. اختر المعالجة على جهازك إذا ظهر خيار السحابة.","Install the desktop edition for your system. Choose local processing if offered cloud options.","Sistemine uygun masaüstü sürümünü kur. Bulut yerine yerel işlemi seç."),
  win:t("ثبّت البرنامج وإضافة OpenVINO المتوافقة مع إصدار Windows لديك.","Install the app and its compatible OpenVINO plugin for Windows.","Windows uygulamasını ve uyumlu OpenVINO eklentisini kur."),
  desktop:t("ابدأ من صفحة التنزيل لنظام Windows أو macOS. ستحتاج مساحة للنماذج.","Choose a Windows or macOS build. Leave space for model downloads.","Windows veya macOS sürümünü seç. Modeller için yer ayır."),
  pcgpu:t("تحقّق من دعم بطاقتك الرسومية وتوفّر تعريفات Vulkan قبل تنزيل البرنامج.","Check graphics hardware and Vulkan drivers before installation.","Kurulumdan önce ekran kartını ve Vulkan sürücülerini kontrol et."),
  gpu:t("على الكمبيوتر، اقرأ متطلبات البطاقة الرسومية والذاكرة أولًا. اختر التثبيت المحلي.","Check graphics memory and compatibility on your computer. Use the local installation.","Önce ekran kartı belleğini ve uyumluluğu kontrol et. Yerel kurulumu seç."),
  vulkan:t("نزّل إصدار الكمبيوتر المجاني. يلزم عادةً معالج رسومي يدعم Vulkan.","Use the free desktop release. A Vulkan-compatible GPU is usually required.","Ücretsiz masaüstü sürümünü indir. Genellikle Vulkan uyumlu ekran kartı gerekir."),
  dev:t("للمتقدّم. اتّبع تعليمات التثبيت على الكمبيوتر. عند طلب مزوّد اختر نموذجًا محليًا مجانيًا.","Advanced. Follow the setup instructions on your computer. If asked for a provider, use a free local model.","İleri seviye. Bilgisayarda kurulum adımlarını izle. Sağlayıcı istenirse ücretsiz yerel model seç."),
  heavy:t("للمتقدّم. راجع متطلبات Python والبطاقة الرسومية للنموذج قبل تنزيل ملفاته الكبيرة.","Advanced. Check the model’s Python and graphics requirements before downloading large files.","İleri seviye. Büyük dosyaları indirmeden önce Python ve ekran kartı gereksinimlerini incele.")
 };
 const special={
  trellis:t("يتطلب Linux وبطاقة NVIDIA بذاكرة 16 GB على الأقل.","Requires Linux and an NVIDIA GPU with at least 16 GB of memory.","Linux ve en az 16 GB bellekli NVIDIA ekran kartı gerekir."),
  tripo:t("الإعداد الافتراضي يحتاج حوالي 6 GB من ذاكرة البطاقة لصورة واحدة.","Default settings need about 6 GB of graphics memory for one image.","Varsayılan ayarlarda tek görsel için yaklaşık 6 GB ekran belleği gerekir."),
  wan:t("ابدأ بنسخة T2V-1.3B. يذكر المشروع 8.19 GB من ذاكرة البطاقة لهذا النموذج.","Start with T2V-1.3B. The project lists 8.19 GB of GPU memory for this model.","T2V-1.3B ile başla. Projede bu model için 8.19 GB ekran belleği belirtiliyor."),
  kden:t("ثبّت Kdenlive ثم اختر Whisper أو VOSK من إعدادات تحويل الكلام إلى نص.","Install Kdenlive and choose Whisper or VOSK in Speech to Text settings.","Kdenlive kur. Konuşma tanıma ayarlarından Whisper veya VOSK seç."),
  krita:t("تحتاج برنامج Krita مع الإضافة ومحرّك توليد محلي.","Use Krita with the plugin and a local generation server.","Krita, eklenti ve yerel bir üretim sunucusu gerekir.")
 };
 const savedLabel=t("محفوظاتي","Saved","Kayıtlı"),guide=t("تجربة بصوت مارك","Listen to Mark","Mark ile dinle");
 const searchLabel=t("ابحث عن مهمة أو اسم أداة","Find a task or tool","Görev veya araç ara");
 const price=t("التجربة المشروحة مجانية. قد تحتاج تنزيل نموذج كبير أو جهازًا قويًا. الخدمات السحابية الإضافية قد تكون مدفوعة.","The steps here are free. You may need a large download or powerful hardware. Optional cloud services can cost extra.","Buradaki adımlar ücretsizdir. Büyük indirme veya güçlü cihaz gerekebilir. Ek bulut hizmetleri ücretli olabilir.");
 const deviceOptions=[["all",t("كل الأجهزة","All devices","Tüm cihazlar")],["web",t("بلا تثبيت","No installation","Kurulumsuz")],["android","Android"],["ios","iPhone · iPad"],["pc",t("كمبيوتر","Computer","Bilgisayar")],["advanced",t("للمتقدّم","Advanced","İleri seviye")]];
 const paths={wave:'M3 10v4m4-8v12M12 3v18M17 6v12m4-8v4',cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',playVoice:'M5 9v6m4-10v14m4-12v10m4-8v6m4-4v2'};
 const symbol=name=>paths[name]?`<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${paths[name]}"/></svg></i>`:icon(name);
 const badge=cat=>`<span class="tdBadge td${cat}">${symbol(groups[cat][0])}</span>`;
 const intro=t("53 أداة في 9 مجالات بخطوات مجانية","53 tools in 9 fields with free exercises","9 alan, 53 araç ve ücretsiz alıştırmalar");
 const promo=`<a class="tdPromo" href="#tools"><span class="tdArt">${icon("compass")}</span><span><strong>${toolsTitle}</strong><small>${intro}</small></span>${icon("arrow")}</a>`;
 $("startJourney").insertAdjacentHTML("beforebegin",promo);
 $("aiLessons").insertAdjacentHTML("beforebegin",promo);
 $("libraryBody").insertAdjacentHTML("beforebegin",promo);
 const idMap=new Map(rows.map(row=>[row[0],row])),memo="marklearn.tool.saved.v1",sessionKey="marklearn.find."+lang;
 const normal=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ı/g,"i").replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const aliases={bg0:"حذف ازالة شيل قص خلفية الخلفية background remove sil",draw:"توليد صور generate image إنشاء صور",comfy:"توليد صور رسم بالذكاء",wan:"توليد فيديو من نص صناعة انشاء text video",ltx:"تحريك صورة فيديو image video",piper:"تحويل نص الى كلام نطق tts",transcribe:"تحويل صوت الى نص كتابة تفريغ",translate:"ترجمة لغات translate",gallery:"شات موبايل جوال هاتف اندرويد ايفون",music:"اغنية لحن موسيقى"};
 const byText=new Map(rows.map(([id,name,cat,run,url,goals])=>[id,normal([name,...goals,groups[cat][2],labels[run],voice["link"+id],aliases[id]||"",new URL(url).hostname].join(" "))]));
 let saved=new Set(),stateKey="",amount=9,cat="All",device="all",term="",onlySaved=false,visible=[],current;
 const loadSaved=()=>{
  try{const list=JSON.parse(localStorage.getItem(memo)||"[]");if(Array.isArray(list))saved=new Set(list.filter(id=>idMap.has(id)));}catch{}
 };
 loadSaved();
 try{
  const old=JSON.parse(window.sessionStorage.getItem(sessionKey));
  if(old&&Object.hasOwn(groups,old.cat)&&deviceOptions.some(([k])=>old.device===k)){
   cat=old.cat;device=old.device;onlySaved=old.onlySaved===true;
   term=String(old.term||"").slice(0,80);amount=Math.max(9,Math.min(rows.length,Number(old.amount)||9));
  }
 }catch{}
 function keep(){
  try{window.sessionStorage.setItem(sessionKey,JSON.stringify({cat,device,term,onlySaved,amount}));}catch{}
 }
 const deviceOK=run=>{
  if(device==="web")return ["web","webgpu"].includes(run);
  if(device==="ios"||device==="android")return ["web","mobile"].includes(run)||device==="ios"&&run==="apple";
  if(device==="advanced")return ["dev","gpu","heavy","vulkan","pcgpu"].includes(run);
  return device!=="pc"||run!=="mobile";
 };
 const saveName=(id)=>t("حفظ","Save","Kaydet")+" · "+idMap.get(id)[1];
 const save=id=>`<button type="button" class="tdSave" data-book="${id}" aria-label="${saveName(id)}" aria-pressed="${saved.has(id)}">${icon(saved.has(id)?"BookmarkCheck":"Bookmark")}</button>`;
 const listen=(key,mini=false)=>`<button type="button" class="tdVoice" data-speak="${key}" aria-label="${guide}${mini?" · "+idMap.get(key.slice(4))[1]:""}">${symbol("playVoice")}${mini?"":guide}</button>`;
 const countSaved=()=>`${icon("Bookmark")} ${savedLabel} <b>${saved.size}</b>`;
 const detail=id=>`#tools/${id}`;
 function row([id,name,category,run,,goals]){
  return `<article class="tdRow" id="td-${id}">
   <a href="${detail(id)}">${badge(category)}<span><strong>${goals[slot]}</strong><small><bdi dir="ltr">${name}</bdi><span>${labels[run]}</span></small></span>${icon("next")}</a>
   <div>${listen("link"+id,true)}${save(id)}</div></article>`;
 }
 const clear=t("مسح الفلاتر","Clear filters","Filtreleri kaldır");
 function finder(){
  title.textContent=toolsTitle;
  box.innerHTML=`<div class="tdHeading"><p>${intro}</p>${listen("toolIntro")}</div>
   <div class="tdLayout"><div class="tdSide">
    <div id="tdCats" role="group" aria-label="${t("المجال","Category","Kategori")}">${Object.entries(groups).map(([k,[ic,label]])=>`<button type="button" aria-pressed="${k===cat}" data-cat="${k}">${symbol(ic)}<span>${label}</span></button>`).join("")}</div>
   </div><div class="tdBody"><div class="tdControls">
    <label class="tdSearch">${icon("search")}<input type="search" id="tdQuery" maxlength="80" autocomplete="off" aria-label="${searchLabel}" placeholder="${searchLabel}"></label>
    <select id="tdDevice" aria-label="${t("الجهاز","Device","Cihaz")}">${deviceOptions.map(([k,s])=>`<option value="${k}">${s}</option>`).join("")}</select>
    <button type="button" id="tdSaved" aria-pressed="${onlySaved}">${countSaved()}</button>
   </div><div class="tdStatus"><span role="status" id="tdCount"></span><button type="button" id="tdReset">${clear}</button></div>
   <div id="tdList"></div><button type="button" id="tdMore"></button>
   <div class="tdNote">${icon("idea")}<span>${price}</span></div>
   <a class="tdCompanion" href="#ai">${icon("spark")} ${t("دروس المحادثة والبرمجة","Chat and coding lessons","Sohbet ve kod dersleri")} <bdi dir="ltr">ChatGPT · Claude · Codex</bdi> ${icon("arrow")}</a>
   </div></div>`;
  $("tdQuery").value=term;$("tdDevice").value=device;
  $("tdDevice").onchange=e=>{device=e.target.value;reload();};
  $("tdQuery").oninput=e=>{term=e.target.value;reload();};
  render();
 }
 function reload(){
  amount=9;render();
  window.markTools.changed?.();
 }
 function render(){
  keep();
  for(const el of box.querySelectorAll("[data-cat]"))el.setAttribute("aria-pressed",String(el.dataset.cat===cat));
  $("tdSaved").setAttribute("aria-pressed",String(onlySaved));$("tdSaved").innerHTML=countSaved();
  const parts=normal(term).split(" ").filter(Boolean);
  const match=rows.filter(([id,,category,run])=>(cat==="All"||cat===category)&&deviceOK(run)&&(!onlySaved||saved.has(id))&&parts.every(w=>byText.get(id).includes(w)));
  if(cat==="All"&&!parts.length&&!onlySaved){
   const preferred=["bg0","cam","transcribe","gallery","translate","machine","anything","depth","cost"];
   match.sort((a,b)=>(preferred.indexOf(a[0])+10)%10-(preferred.indexOf(b[0])+10)%10);
  }
  visible=match.slice(0,amount);
  const empty=onlySaved&&!saved.size?t("اضغط رمز الحفظ بجانب أداة لتظهر هنا.","Use the bookmark beside a tool to save it here.","Buraya eklemek için aracın yanındaki yer imine dokun."):t("جرّب كلمة أقصر أو غيّر الجهاز أو المجال.","Try a shorter search or another device or category.","Daha kısa bir arama, başka bir cihaz veya kategori dene.");
  $("tdCount").textContent=[groups[cat][1],match.length+" "+t("نتيجة",match.length===1?"result":"results","sonuç")].join(" · ");
  $("tdReset").hidden=!onlySaved&&!term&&cat==="All"&&device==="all";
  $("tdList").innerHTML=visible.length?visible.map(row).join(""):`<p class="tdEmpty">${empty}</p>`;
  $("tdMore").hidden=match.length<=amount;
  $("tdMore").textContent=t("عرض المزيد","Show more","Daha fazla")+" · "+visible.length+" / "+match.length;
  box.querySelector(".tdHeading .tdVoice").dataset.speak=cat==="All"?"toolIntro":"tool"+cat;
  box.querySelector(".tdHeading p").textContent=cat==="All"?intro:voice["tool"+cat];
 }

 function show([id,name,category,run,url,goals]){
  title.textContent=name;
  const next=rows.filter(r=>r[2]===category&&r[0]!==id).slice(0,2);
  box.innerHTML=`<div class="tdTrail"><a href="#tools">${icon("back")} ${toolsTitle}</a>${save(id)}</div>
  <div class="tdDetail">
   <article class="tdMain"><div class="tdIdentity">${badge(category)}<div><small>${groups[category][1]} · ${labels[run]}</small><h2>${goals[slot]}</h2></div></div>
   <div class="tdExercise"><h3>${t("جرّبها معي","Try this","Birlikte dene")}</h3><p>${voice["link"+id]}</p>${listen("link"+id)}</div>
   <div class="tdVisit"><a class="btn primary" href="${url}" rel="noreferrer">${t("افتح المصدر الرسمي","Open official source","Resmî kaynağı aç")} ${icon("external")}</a><bdi dir="ltr">${new URL(url).hostname}</bdi></div>
   </article>
   <aside><h3>${icon("tools")} ${t("قبل ما تبدأ","Before you start","Başlamadan önce")}</h3>
   <p>${needs[run]} ${special[id]||""}</p>
   <p>${price}</p><p>${t("استخدم ملفًا تجريبيًا بلا بيانات شخصية. راجع رخصة النموذج قبل الاستخدام التجاري.","Use a sample without personal data. Check the model license before commercial use.","Kişisel veri içermeyen örnek kullan. Ticari kullanımdan önce model lisansını incele.")}</p>
   <button id="tdCopy" type="button">${icon("link")} ${t("نسخ رابط الشرح","Copy lesson link","Ders bağlantısını kopyala")}</button>
   <span id="tdCopied" role="status"></span></aside>
  </div>
  <h3 class="tdRelated">${t("من نفس المجال","Related tools","İlgili araçlar")}</h3><div id="tdList">${next.map(row).join("")}</div>`;
  $("tdCopy").onclick=async()=>{
   const out=$("tdCopied"),link="https://waelsefo360-ai.github.io/start-here-ar/"+(lang==="ar"?"":lang+".html")+detail(id);
   try{await navigator.clipboard.writeText(link);out.textContent=t("تم النسخ","Copied","Kopyalandı");}
   catch{const input=document.createElement("input");input.value=link;input.dir="ltr";input.readOnly=true;input.setAttribute("aria-label",toolsTitle);out.replaceChildren(input);input.select();}
  };
 }
 box.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b)return;
  const {book,speak,cat:group}=b.dataset;
  if(speak){window.markTools.play?.(speak,b.closest("article,.tdHeading"));return;}
  if(book){
   if(saved.has(book))saved.delete(book);else saved.add(book);
   try{localStorage.setItem(memo,JSON.stringify([...saved]));}catch{}
   b.innerHTML=icon(saved.has(book)?"BookmarkCheck":"Bookmark");b.setAttribute("aria-pressed",String(saved.has(book)));
   if(!current){
    $("tdSaved").innerHTML=countSaved();
    if(onlySaved){
     const idx=visible.findIndex(r=>r[0]===book);render();window.markTools.changed?.();
     (box.querySelectorAll("[data-book]")[Math.min(idx,visible.length-1)]||$("tdSaved")).focus({preventScroll:true});
    }
   }
  }else if(group){cat=group;reload();}
  else if(b.id==="tdSaved"){onlySaved=!onlySaved;reload();}
  else if(b.id==="tdReset"){
   term="";cat="All";onlySaved=false;device="all";$("tdQuery").value="";$("tdDevice").value=device;reload();$("tdQuery").focus({preventScroll:true});
  }else if(b.id==="tdMore"){
   const idx=visible.length;amount+=9;render();
   box.querySelectorAll(".tdRow a")[idx]?.focus({preventScroll:true});
  }
 });
 window.markTools={
  entries:()=>current?[["link"+current[0],box.querySelector(".tdExercise")],["toolCost",box.querySelector("aside")]]:
    [[cat==="All"?"toolIntro":"tool"+cat,box.querySelector(".tdHeading")],...visible.map(([id])=>["link"+id,$("td-"+id)])],
  sync:()=>{
   if(stateKey===location.hash)return;
   stateKey=location.hash;current=idMap.get(stateKey.split("/")[1]);
   if(current)show(current);else finder();
  }
 };
 if(activeView==="tools")window.markTools.sync();
})();
