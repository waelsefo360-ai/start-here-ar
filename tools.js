/* MarkLearn | The directory is local. Only following an explicit source link opens a provider. */
"use strict";
(()=>{
 const rows=[["bg0","BG0","Image","web","https://bg0.dev/",["إزالة خلفية صورة","Remove a background","Arka planı sil"]],["upscale","Image Upscaler","Image","web","https://browserytools.com/tools/image-upscaler",["تكبير الصورة للضعف","Double the resolution","Çözünürlüğü ikiye katla"]],["cutout","Object Cutout","Image","web","https://browserytools.com/tools/object-cutout",["قصّ عنصر من صورة","Isolate one object","Tek bir nesneyi ayır"]],["caption","Image Captioner","Image","web","https://browserytools.com/tools/image-captioner",["وصف الصور بالكلمات","Describe a photo","Görseli sözcüklerle anlat"]],["draw","Draw Things","Image","apple","https://drawthings.ai/",["رسم من وصف على أجهزة Apple","Generate on Apple devices","Apple cihazında görsel oluştur"]],["upscayl","Upscayl","Image","vulkan","https://github.com/upscayl/upscayl",["تحسين صور قديمة","Restore a low-resolution photo","Düşük çözünürlüklü fotoğrafı iyileştir"]],["krita","Krita AI Diffusion","Image","gpu","https://github.com/Acly/krita-ai-diffusion",["تعديل جزء من رسمة","Repaint a selection","Çizimin bir kısmını yenile"]],["comfy","ComfyUI","Image","gpu","https://github.com/Comfy-Org/ComfyUI",["توليد الصور بمراحل مرئية","Generate with visual steps","Görsel adımlarla resim üret"]],["rembg","rembg","Image","dev","https://github.com/danielgatis/rembg",["إزالة خلفيات دفعة واحدة","Remove backgrounds in batches","Arka planları toplu kaldır"]],["cam","WebGPU Video Background Removal","Video","webgpu","https://huggingface.co/spaces/Xenova/webgpu-video-background-removal",["عزل خلفية الكاميرا","Remove a camera background","Kamera arka planını ayır"]],["kden","Kdenlive","Video","desk","https://docs.kdenlive.org/en/effects_and_filters/speech_to_text.html",["كتابة ترجمة على الفيديو","Caption a video","Videoya altyazı ekle"]],["video2x","Video2X","Video","pcgpu","https://github.com/k4yt3x/video2x",["تحسين الدقة وسلاسة الحركة","Upscale and smooth motion","Videoyu büyüt ve hareketi yumuşat"]],["rvm","RVM Web","Video","dev","https://github.com/metiutek/rvm-web",["فصل شخص عن خلفية فيديو","Separate a person from video","Kişiyi video arka planından ayır"]],["wan","Wan 2.1","Video","heavy","https://github.com/Wan-Video/Wan2.1",["توليد فيديو من وصف","Make video from text","Metinden video üret"]],["ltx","LTX-Video","Video","heavy","https://github.com/Lightricks/LTX-Video",["تحريك صورة ثابتة","Animate a still image","Sabit resmi canlandır"]],["cog","CogVideoX","Video","heavy","https://github.com/zai-org/CogVideo",["تجربة مشهد قصير","Try a short scene","Kısa bir sahne oluştur"]],["transcribe","Whisper Web","Sound","web","https://huggingface.co/spaces/Xenova/whisper-web",["تفريغ تسجيل صوتي","Transcribe a recording","Ses kaydını yazıya dök"]],["audacity","Audacity + OpenVINO","Sound","win","https://www.audacityteam.org/download/openvino/",["تنظيف ضجيج التسجيل","Reduce recording noise","Kayıt gürültüsünü azalt"]],["uvr","Ultimate Vocal Remover","Sound","desktop","https://github.com/Anjok07/ultimatevocalremovergui",["فصل الغناء عن الموسيقى","Separate vocals and music","Vokali müzikten ayır"]],["piper","Piper","Sound","dev","https://github.com/OHF-Voice/piper1-gpl",["تحويل النص إلى صوت","Turn text into speech","Metni sese dönüştür"]],["whisper","Whisper","Sound","dev","https://github.com/openai/whisper",["تفريغ مقابلة على الكمبيوتر","Transcribe an interview locally","Röportajı bilgisayarda yazıya dök"]],["music","ACE-Step 1.5","Sound","gpu","https://github.com/ACE-Music/ACE-Step-1.5",["توليد لحن من وصف","Generate instrumental music","Tariften müzik üret"]],["gallery","Google AI Edge Gallery","Chat","mobile","https://github.com/google-ai-edge/gallery",["مساعد على هاتفك","An assistant on your phone","Telefonunda bir asistan"]],["webllm","WebLLM Chat","Chat","webgpu","https://chat.webllm.ai/",["محادثة داخل المتصفّح","Chat in your browser","Tarayıcıda sohbet"]],["jan","Jan","Chat","desk","https://jan.ai/",["كتابة مسوّدة محليًا","Draft a note locally","Yerel bir taslak yaz"]],["gptall","GPT4All","Chat","desk","https://github.com/nomic-ai/gpt4all",["أسئلة عن مجلد خاص","Ask about a local folder","Yerel bir klasöre soru sor"]],["ollama","Ollama","Chat","desk","https://ollama.com/download",["تشغيل نموذج على جهازك","Run a model on your machine","Cihazında bir model çalıştır"]],["llama","llama.cpp","Chat","dev","https://github.com/ggml-org/llama.cpp",["تشغيل نموذج من ملف","Run a model file","Model dosyası çalıştır"]],["scribe","Scribe OCR","Docs","web","https://scribeocr.com/",["استخراج نص من مسح ضوئي","Extract text from a scan","Taramadan metin çıkar"]],["translate","Browsery Translator","Docs","web","https://browserytools.com/tools/translator",["ترجمة فقرة في المتصفّح","Translate a paragraph","Paragraf çevir"]],["argos","Argos Translate","Docs","dev","https://github.com/argosopentech/argos-translate",["ترجمة بلا اتصال","Translate offline","Çevrimdışı çeviri"]],["libre","LibreTranslate","Docs","dev","https://github.com/LibreTranslate/LibreTranslate",["خدمة ترجمة خاصة","Host your own translator","Kendi çeviri hizmetini kur"]],["ocrmypdf","OCRmyPDF","Docs","dev","https://github.com/ocrmypdf/OCRmyPDF",["البحث في ملف مصوّر","Make a scan searchable","Taramayı aranabilir yap"]],["docling","Docling","Docs","dev","https://github.com/docling-project/docling",["تنظيم محتوى المستندات","Organize document content","Belge içeriğini düzenle"]],["paddle","PaddleOCR","Docs","dev","https://github.com/PaddlePaddle/PaddleOCR",["قراءة النصوص في الصور","Read text in photos","Fotoğraftaki yazıyı oku"]],["aider","Aider","Code","dev","https://aider.chat/docs/llms/ollama.html",["تعديل مشروع من الطرفية","Edit code in a terminal","Terminalde kod düzenle"]],["continue","Continue","Code","dev","https://docs.continue.dev/guides/ollama-guide",["فهم الكود داخل المحرّر","Explain code in the editor","Editörde kodu anla"]],["tabby","Tabby","Code","dev","https://github.com/TabbyML/tabby",["اقتراح تكملة للكود","Get code completions","Kod tamamlama"]],["transformers","Transformers.js","Code","dev","https://github.com/huggingface/transformers.js",["إضافة نموذج لصفحة ويب","Add a model to a page","Sayfaya model ekle"]],["mlc","WebLLM SDK","Code","dev","https://github.com/mlc-ai/web-llm",["برمجة محادثة داخل المتصفّح","Build an in-browser chat","Tarayıcıda sohbet geliştir"]],["cost","AI Cost Calculator","Code","web","https://browserytools.com/tools/ai-cost-calculator",["تقدير تكلفة ربط تطبيق","Estimate API costs","API maliyetini tahmin et"]],["anything","AnythingLLM","Agent","desk","https://github.com/Mintplex-Labs/anything-llm",["مساعد يعتمد على ملفاتك","Chat with your files","Belgelerinle sohbet et"]],["langflow","Langflow","Agent","dev","https://docs.langflow.org/bundles-ollama",["تركيب مساعد بصريًا","Build a visual assistant","Görsel asistan akışı kur"]],["localai","LocalAI","Agent","dev","https://github.com/mudler/LocalAI",["خادم نماذج لتطبيقك","Run a local AI server","Yerel model sunucusu"]],["prompts","Prompt Library","Agent","web","https://browserytools.com/tools/prompt-library",["تنظيم طلباتك المفضّلة","Organize reusable prompts","İstemlerini düzenle"]],["machine","Teachable Machine","Learn","web","https://teachablemachine.withgoogle.com/",["تدريب نموذج بلا برمجة","Train without code","Kodsuz model eğit"]],["play","TensorFlow Playground","Learn","web","https://playground.tensorflow.org/",["فهم كيف يتعلّم النموذج","See how models learn","Model öğrenmesini izle"]],["orange","Orange Data Mining","Learn","desk","https://orangedatamining.com/",["تحليل بيانات بلا كود","Explore data without coding","Kodsuz veri analizi"]],["sklearn","scikit-learn","Learn","dev","https://scikit-learn.org/stable/",["اختبار دقّة نموذج","Measure model accuracy","Model doğruluğunu ölç"]],["course","Google ML Crash Course","Learn","web","https://developers.google.com/machine-learning/crash-course",["دروس تفاعلية في تعلّم الآلة","Study machine learning","Makine öğrenmesi dersleri"]],["depth","Depth Map","Design","web","https://browserytools.com/tools/depth-map",["تمييز القريب والبعيد","Estimate image depth","Görüntü derinliğini tahmin et"]],["tripo","TripoSR","Design","gpu","https://github.com/VAST-AI-Research/TripoSR",["مجسّم من صورة واحدة","Make a 3D object from a photo","Tek fotoğraftan 3B nesne"]],["trellis","TRELLIS","Design","heavy","https://github.com/microsoft/TRELLIS",["توليد أصل ثلاثي الأبعاد","Generate a 3D asset","3B varlık oluştur"]],["dezgo","Dezgo","Image","guest","https://dezgo.com/",["رسم بلا تسجيل","Draw without signing up","Kayıt olmadan çiz"],"https://dezgo.com/info/faq"],["chatgpt","ChatGPT Images","Image","quota","https://chatgpt.com/images/",["صورة من محادثة","Make an image in a chat","Sohbette görsel üret"],"https://help.openai.com/en/articles/11084440-images-in-chatgpt"],["bing","Bing Image Creator","Image","quota","https://www.bing.com/images/create",["تصميم خلفية للهاتف","Design a phone wallpaper","Telefon duvar kâğıdı tasarla"],"https://www.bing.com/images/create/help"],["gemini","Gemini","Image","quota","https://gemini.google.com/",["تحويل وصف إلى رسمة","Turn a description into art","Tarifi çizime dönüştür"],"https://support.google.com/gemini/answer/14286560"],["firepic","Adobe Firefly","Image","daily","https://firefly.adobe.com/",["صورة منتج باستوديو","Make a product photo","Ürün fotoğrafı oluştur"],"https://www.adobe.com/products/firefly/app.html"],["leo","Leonardo.Ai","Image","dailyPublic","https://app.leonardo.ai/",["رسم شخصية من خيالك","Illustrate an original character","Özgün karakter çiz"],"https://leonardo.ai/pricing"],["recraft","Recraft","Image","public","https://www.recraft.ai/ai-image-generator",["تجربة رسم أيقونة","Sketch a practice icon","Simge çizimi dene"],"https://www.recraft.ai/pricing"],["venice","Venice","Image","guest","https://venice.ai/ai-tools/ai-image-generator",["رسم مشهد طبيعي","Create a landscape","Doğa manzarası oluştur"],"https://venice.ai/blog/how-to-guide-venices-free-ai-image-generator"],["flow","Google Flow","Video","daily","https://labs.google/flow/",["تصوير مشهد من نص","Film a scene from text","Metinden sahne üret"],"https://support.google.com/flow/answer/16353333"],["photos","Google Photos","Video","daily","https://photos.google.com/",["تحريك صورة من ألبومك","Animate a photo from your library","Albümünden fotoğraf canlandır"],"https://support.google.com/photos/answer/16763021"],["pix","PixVerse","Video","daily","https://app.pixverse.ai/",["تحريك الغيوم في صورة","Animate clouds in a photo","Bulutları hareket ettir"],"https://docs.pixverse.ai/FAQ-PixVerse-App-1533e99bf35080888cb5effee85f8289"],["bingvid","Bing Video Creator","Video","quota","https://www.bing.com/images/create?ctype=video",["فيديو عمودي للهاتف","Make a vertical clip","Dikey klip üret"],"https://blogs.bing.com/search/2025/6/Introducing-Bing-Video-Creator/"],["meta","Meta AI Vibes","Video","quota","https://ai.meta.com/vibes/",["مشهد قصير بلا نشر","Try a clip without posting","Paylaşmadan klip dene"],"https://www.meta.com/help/artificial-intelligence/1289784569568088/"],["dream","Dreamina","Video","daily","https://dreamina.capcut.com/mobile-landing",["تحريك رسمة من هاتفك","Animate your drawing","Çizimini canlandır"],"https://dreamina.capcut.com/ai-video/free-image-to-video-generator-credits-faq"],["firevid","Adobe Firefly Video","Video","daily","https://www.adobe.com/products/firefly/app.html",["حركة كاميرا من وصف","Describe camera motion","Kamera hareketi tarif et"],"https://helpx.adobe.com/firefly/mobile/work-with-audio-and-video/work-with-video/generate-videos-using-text-prompts.html"],["runway","Runway","Video","once","https://app.runwayml.com/",["تجربة برصيد لمرة واحدة","Use a one-time balance","Tek seferlik krediyle dene"],"https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details"]];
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
 const paths={wave:'M3 10v4m4-8v12M12 3v18M17 6v12m4-8v4',cube:'M12 2 3 7v10l9 5 9-5V7ZM3 7l9 5 9-5m-9 5v10',copy:'M9 9h11v12H9zM5 15H3V3h11v2',playVoice:'M5 9v6m4-10v14m4-12v10m4-8v6m4-4v2'};
 const symbol=name=>paths[name]?`<i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${paths[name]}"/></svg></i>`:icon(name);
 const brands={"bg0":9,"upscale":12,"cutout":12,"caption":12,"draw":20,"upscayl":52,"krita":29,"comfy":15,"rembg":46,"cam":26,"kden":28,"video2x":55,"rvm":24,"wan":56,"ltx":34,"cog":14,"transcribe":26,"audacity":8,"uvr":53,"piper":42,"whisper":38,"music":35,"gallery":5,"webllm":57,"jan":27,"gptall":25,"ollama":37,"llama":32,"scribe":24,"translate":12,"argos":7,"libre":31,"ocrmypdf":36,"docling":19,"paddle":40,"aider":0,"continue":16,"tabby":49,"transformers":26,"mlc":57,"cost":12,"anything":1,"langflow":30,"localai":33,"prompts":12,"machine":6,"play":44,"orange":39,"sklearn":48,"course":17,"depth":12,"tripo":51,"trellis":50,"dezgo":18,"chatgpt":13,"bing":10,"gemini":23,"firepic":4,"leo":3,"recraft":45,"venice":54,"flow":22,"photos":41,"pix":43,"bingvid":11,"meta":2,"dream":21,"firevid":4,"runway":47};
 const parents={cam:"Hugging Face",transcribe:"Hugging Face",transformers:"Hugging Face",rvm:"GitHub",scribe:"GitHub",cog:"Z.ai",whisper:"OpenAI",piper:"OHF Voice",llama:"ggml",gptall:"Nomic",course:"Google",paddle:"PaddlePaddle",play:"TensorFlow"};
 for(const key of ["upscale","cutout","caption","translate","cost","prompts","depth"])parents[key]="BrowseryTools";
 const brandText=id=>parents[id]?t("شعار المصدر","Source logo","Kaynak logosu")+" · "+parents[id]:"";
 function badge(id){
  const n=brands[id];
  return `<span class="tdBadge" aria-hidden="true" style="background-position:${100*(n%8)/7}% ${100*Math.floor(n/8)/7}%"></span>`;
 }
 const free={
  guest:t("بلا حساب","No sign-up","Üyeliksiz"),
  daily:t("حدّ يومي","Daily limit","Günlük sınır"),
  dailyPublic:t("يومي · صور عامة","Daily · public","Günlük · herkese açık"),
  quota:t("مجاني محدود","Limited free use","Sınırlı ücretsiz"),
  public:t("محدود · صور عامة","Limited · public","Sınırlı · herkese açık"),
  once:t("رصيد مرّة واحدة","One-time credits","Tek seferlik kredi")
 };
 Object.assign(labels,free);
 const terms={
  guest:t("جرّب من المتصفح من دون تسجيل. قد تنتظر في الطابور أو يتوقف التوليد عند بلوغ الحدّ.","Try in your browser without registering. A queue or a usage limit may apply.","Üye olmadan tarayıcıda dene. Sıra veya kullanım sınırı olabilir."),
  quota:t("عدد المحاولات المجانية يتغيّر حسب الحساب والمنطقة. عند انتهاء الحصة انتظر أو استخدم بديلًا.","Free attempts depend on your account and region. Wait or try an alternative if you run out.","Ücretsiz haklar hesaba ve bölgeye göre değişir. Biterse bekle veya başka araç dene."),
  daily:t("يتجدّد الحدّ يوميًا للحسابات المؤهّلة. كلفة المقطع تختلف حسب النموذج والمدّة، وقد تتجاوز رصيد اليوم.","Daily allowance for eligible accounts. One clip may exceed your balance depending on model and duration.","Uygun hesaplarda günlük hak yenilenir. Modele ve süreye göre bir klip bile sınırı aşabilir."),
  dailyPublic:t("رصيد يومي محدود. صور الباقة المجانية عامة. استخدم وصفًا خياليًا بلا أسماء أو وجوه خاصة.","Limited daily credits. Free images are public. Use fictional scenes without private names or faces.","Günlük kredi sınırlı. Ücretsiz görseller herkese açık. Özel ad veya yüz kullanma."),
  public:t("الصور المجانية عامة ولا تشمل ترخيصًا تجاريًا. هذا المثال للتعلّم فقط.","Free images are public and do not include commercial rights. Use this example for practice only.","Ücretsiz görseller herkese açıktır, ticari hak vermez. Yalnızca alıştırma için kullan."),
  once:t("تحصل على 125 رصيدًا مرة واحدة ولا تتجدّد. راجع الكلفة قبل الضغط على توليد، حتى لو أردت إعادة المحاولة فقط.","125 free credits are granted once and do not renew. Check costs before each generation, including retries.","125 ücretsiz kredi tek seferliktir ve yenilenmez. Tekrarlar dahil her üretim öncesi maliyete bak.")
 };
 const limits=t("قبل التوليد، تأكّد أن رصيدك المجاني يكفي. إذا طلب الموقع دفعًا، توقّف. لا ترفع صورًا خاصة. قد تختلف الخيارات حسب البلد والعمر والجهاز.","Check that your free balance covers the task. Stop at a payment request. Avoid private photos. Options vary by country, age and device.","Ücretsiz hakkın yettiğini kontrol et. Ödeme istenirse dur. Özel fotoğraf yükleme. Seçenekler ülke, yaş ve cihaza göre değişir.");
 const imageVideo=t("من صورة","From photo","Fotoğraftan"),textVideo=t("من وصف","From text","Metinden");
 const photoIds=new Set(["photos","pix","dream","runway"]);
 const requiresApp=new Set(["photos","pix","bingvid","meta","firevid","firepic"]);
 const studioTitles={Image:t("توليد صور","Make images","Görsel üret"),Video:t("توليد فيديو","Make videos","Video üret")};
 const phoneTag=t("استوديو الهاتف","Mobile studio","Telefon stüdyosu");
 const summary=t("اختر تمرينًا. إذا طلبت الأداة دفعًا، توقّف.","Choose an exercise. Stop if asked to pay.","Alıştırma seç. Ödeme istenirse dur.");
 const getType=id=>photoIds.has(id)?imageVideo:textVideo;
 const studioButton=key=>`<button type="button" data-studio="${key}" aria-pressed="false">${symbol(groups[key][0])}<span>${studioTitles[key]}</span><b>8</b></button>`;
 const studioUI=`<div class="tdStudio"><div><strong>${phoneTag}</strong><small>${summary}</small></div>
  ${studioButton("Image")}${studioButton("Video")}</div>`;
 const tag=(id,cat,run)=>Object.hasOwn(free,run)&&cat==="Video"?getType(id)+" · "+free[run]:labels[run];
 const termsFor=(id,cat,run)=>id==="flow"?t("تمنح Google الحساب المؤهّل 50 رصيدًا يوميًا. راجع تكلفة المقطع قبل التوليد. قد يتعذّر الاستخدام وقت الذروة.","Eligible accounts get 50 credits daily. Check the cost per clip. Access may be restricted at peak times.","Uygun hesaplara günde 50 kredi verilir. Klip maliyetine bak. Yoğun saatlerde erişim sınırlanabilir."):id==="pix"?t("لغير المشتركين 30 رصيدًا يوميًا. قد يكلف المقطع أكثر من رصيدك. اختر مدّة أقصر أو جرّب بديلًا.","Non-members receive 30 credits daily. If a clip costs more, shorten it or try another tool.","Üye olmayanlar günlük 30 kredi alır. Kredi yetmezse süreyi kısalt veya başka araç dene."):run==="daily"&&cat==="Image"?t("محاولات يومية محدودة حسب الحساب والنموذج المتاح.","Daily attempts depend on your account and model.","Günlük kullanım hesaba ve modele göre sınırlıdır."):id==="photos"?t("حدّ يومي. تحتاج ميزة متاحة في بلدك وحسابًا مؤهّلًا. استخدم التطبيق على هاتفك.","Daily limit. Requires regional availability and an eligible account. Use the phone app.","Günlük sınır var. Hesabın ve bölgen desteklenmeli. Telefon uygulamasını kullan."):terms[run];
 const tags=(id,cat,run)=>Object.hasOwn(free,run)?[studioTitles[cat],"من على هاتف الهاتف تلفون جوال الجوال موبايل الموبايل اندرويد ايفون توليد انشاء عمل مجانا مجاني مجانية free generate create mobile phone üret ücretsiz telefon android iphone",cat==="Video"?(photoIds.has(id)?"تحريك صورة صور من صورة من الصور animate photo image":"من نص وصف text prompt"):"انشاء صورة صور من نص رسم صورة بالذكاء",run==="guest"?"بدون تسجيل من دون حساب بلا تسجيل دون تسجيل no account":"",run.startsWith("daily")?"يومي متجدد daily":""].join(" "):"";
 const modeTitle=t("طريقة التجربة","Exercise type","Deneme türü");
 function choices(){
  return [["all",t("كل التجارب","All exercises","Tüm denemeler")],...(cat==="Image"?[["guest",free.guest]]:[["text",textVideo],["photo",imageVideo]]),["daily",free.daily],...(cat==="Video"?[["once",free.once]]:[])];
 }
 const modesOK=(id,run)=>mode==="all"||(mode==="photo"?photoIds.has(id):mode==="text"?!photoIds.has(id):run.startsWith(mode));
 const stepLabel=[t("ابدأ","Start","Başla"),t("جرّب","Try it","Dene"),t("راجع النتيجة","Check the result","Sonucu kontrol et")];
 const example=(id)=>voice["link"+id].replace(/^(?:اكتب، |Type, |Şunu yaz, )/,"");
 const stores={
  chatgpt:["com.openai.chatgpt","6448311069"],gemini:["com.google.android.apps.bard","6477489729"],
  bing:["com.microsoft.bing","345323231"],firepic:["com.adobe.firefly","6742595426"],
  leo:["ai.leonardo.leonardo","1662773014"],recraft:["ai.recraft","6502416347"],
  pix:["com.pixverseai.pixverse","6767802142"],meta:["com.facebook.stella","1558240027"],
  photos:["com.google.android.apps.photos","962194608"],runway:["com.runwayml.prod","1665024375"]
 };
 stores.bingvid=stores.bing;stores.firevid=stores.firepic;
 function storeLinks(id){
  if(!stores[id])return "";
  const [android,ios]=stores[id];
  return `<div class="tdStores" dir="ltr">
   <a rel="noreferrer" href="https://play.google.com/store/apps/details?id=${android}">Google Play ${icon("external")}</a>
   <a rel="noreferrer" href="https://apps.apple.com/app/id${ios}">App Store${id==="pix"?" · Lite":""} ${icon("external")}</a>
  </div>`;
 }
 const sourceTitle=t("مرجع الأداة الرسمي","Official reference","Resmî kaynak");
 const speakSteps=t("اسمع الخطوات بصوت مارك","Listen to all steps","Mark ile adımları dinle");
 function lessonKeys(id){
  const [,,category,run,,,source]=idMap.get(id);
  return source?["open"+id,"link"+id,"save"+id]:["need"+run,"link"+id,"end"+category];
 }
 function steps([id,,,,,,source]){
  const keys=lessonKeys(id);
  return keys.map((k,i)=>{
   const prompt=i===1&&source&&id!=="photos";
   const label=prompt?t("اكتب هذا الوصف","Enter this prompt","Bu istemi yaz"):stepLabel[i];
   return `<section class="tdStep" data-part="${k}">
    <div><span class="tdNum">${i+1}</span><h3>${label}</h3>
    <button type="button" class="tdVoice" data-speak="${k}" aria-label="${guide} · ${i+1} · ${label}">${symbol("playVoice")}</button></div>
    <p>${prompt?example(id):voice[k]}</p>
    ${prompt?`<button type="button" id="tdPrompt">${symbol("copy")}${t("انسخ الوصف","Copy prompt","İstemi kopyala")}</button><span id="tdPromptStatus" role="status"></span>`:""}
   </section>`;
  }).join("");
 }
 async function copyValue(value,out,dir){
  try{await navigator.clipboard.writeText(value);out.textContent=t("تم النسخ","Copied","Kopyalandı");}
  catch{const input=document.createElement("textarea");input.value=value;input.dir=dir;input.readOnly=true;input.setAttribute("aria-label",t("حدّد النص وانسخه","Select text to copy","Metni seç ve kopyala"));out.replaceChildren(input);input.focus();input.select();}
 }
 function show([id,name,category,run,url,goals,source]){
  title.textContent=name;
  const related=rows.filter(r=>r[2]===category&&r[0]!==id);
  const next=related.filter(r=>Boolean(r[6])===Boolean(source)).sort((a,b)=>Number(photoIds.has(a[0])!==photoIds.has(id))-Number(photoIds.has(b[0])!==photoIds.has(id))).slice(0,2);
  const visit=source?t("افتح "+name,"Open "+name,name+" sayfasını aç"):t("افتح المصدر الرسمي","Open official source","Resmî kaynağı aç");
  const how=requiresApp.has(id)?t("استخدم تطبيق الهاتف","Use the mobile app","Telefon uygulamasını kullan"):t("افتح من المتصفح","Use your browser","Tarayıcıda aç");
  const tip=t("استخدم ملفًا تجريبيًا بلا بيانات شخصية وراجع الرخصة قبل الاستخدام التجاري.","Try a file without personal data. Check the license before commercial use.","Kişisel veri içermeyen dosya kullan. Ticari kullanımdan önce lisansı incele.");
  box.innerHTML=`<div class="tdTrail"><a href="#tools">${icon("back")} ${toolsTitle}</a>${save(id)}</div>
  <div class="tdDetail">
   <article class="tdMain"><div class="tdIdentity">${badge(id)}<div><small>${groups[category][1]} · ${tag(id,category,run)}</small><h2>${goals[slot]}</h2></div></div>
   ${source?`<p class="tdTerms">${termsFor(id,category,run)}</p>`:special[id]?`<p class="tdTerms">${special[id]}</p>`:""}
   <button type="button" id="tdLesson">${symbol("playVoice")} ${speakSteps}</button>
   <div class="tdExercise">${steps(current)}</div>
   ${source?`<p class="tdTerms tdPrivacy">${t("إذا طلبت الأداة دفعًا، توقّف. لا ترفع صورًا خاصة.","Stop if asked to pay. Keep private photos off these services.","Ödeme istenirse dur. Özel fotoğraf yükleme.")}</p>`:""}
   <div class="tdVisit"><a class="btn primary" href="${url}" rel="noreferrer">${visit} ${icon("external")}</a><bdi dir="ltr">${new URL(url).hostname}</bdi></div>
   ${storeLinks(id)}
   </article>
   <aside><h3>${icon("tools")} ${source?how:t("قبل ما تبدأ","Before you start","Başlamadan önce")}</h3>
   <p>${source?limits:price}</p>
   ${source?`<a class="tdSource" href="${source}" rel="noreferrer">${sourceTitle} ${icon("external")}</a>`:`<p>${tip}</p>`}
   ${parents[id]?`<p>${brandText(id)}</p>`:""}
   <button id="tdCopy" type="button">${icon("link")} ${t("نسخ رابط الشرح","Copy lesson link","Ders bağlantısını kopyala")}</button>
   <span id="tdCopied" role="status"></span></aside>
  </div>
  <h3 class="tdRelated">${t("جرّب بديلًا","Try an alternative","Alternatif dene")}</h3><div id="tdList">${next.map(row).join("")}</div>`;
  $("tdCopy").onclick=()=>copyValue("https://waelsefo360-ai.github.io/start-here-ar/"+(lang==="ar"?"":lang+".html")+detail(id),$("tdCopied"),"ltr");
  if($("tdPrompt"))$("tdPrompt").onclick=()=>copyValue(example(id),$("tdPromptStatus"),lang==="ar"?"rtl":"ltr");
  $("tdLesson").onclick=()=>window.markTools.lesson?.();
 }
 const intro=t("69 أداة ومصدرًا · صور وفيديو من هاتفك","69 tools and resources · Create on your phone","69 araç ve kaynak · Telefonda üret");
 const promo=`<a class="tdPromo" href="#tools"><span class="tdArt">${icon("compass")}</span><span><strong>${toolsTitle}</strong><small>${intro}</small></span>${icon("arrow")}</a>`;
 $("startJourney").insertAdjacentHTML("beforebegin",promo);
 $("aiLessons").insertAdjacentHTML("beforebegin",promo);
 $("libraryBody").insertAdjacentHTML("beforebegin",promo);
 const idMap=new Map(rows.map(row=>[row[0],row])),memo="marklearn.tool.saved.v1",sessionKey="marklearn.find."+lang;
 const normal=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/g,"").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/ı/g,"i").replace(/[^\p{L}\p{N}]+/gu," ").trim();
 const aliases={bg0:"حذف ازالة شيل قص خلفية الخلفية background remove sil",draw:"توليد صور generate image إنشاء صور",comfy:"توليد صور رسم بالذكاء",wan:"توليد فيديو من نص صناعة انشاء text video",ltx:"تحريك صورة فيديو image video",piper:"تحويل نص الى كلام نطق tts",transcribe:"تحويل صوت الى نص كتابة تفريغ",translate:"ترجمة لغات translate",gallery:"شات موبايل جوال هاتف اندرويد ايفون",music:"اغنية لحن موسيقى"};
 const byText=new Map(rows.map(([id,name,cat,run,url,goals])=>[id,normal([name,...goals,tags(id,cat,run),groups[cat][2],labels[run],voice["link"+id],aliases[id]||"",new URL(url).hostname].join(" "))]));
 let studio=false,mode="all";
 let saved=new Set(),stateKey="",amount=9,cat="All",device="all",term="",onlySaved=false,visible=[],current;
 const loadSaved=()=>{
  try{const list=JSON.parse(localStorage.getItem(memo)||"[]");if(Array.isArray(list))saved=new Set(list.filter(id=>idMap.has(id)));}catch{}
 };
 loadSaved();
 try{
  const old=JSON.parse(window.sessionStorage.getItem(sessionKey));
  if(old&&Object.hasOwn(groups,old.cat)&&deviceOptions.some(([k])=>old.device===k)){
   cat=old.cat;device=old.device;studio=old.studio===true&&Object.hasOwn(studioTitles,cat);
   if(studio&&choices().some(([k])=>k===old.mode))mode=old.mode;onlySaved=old.onlySaved===true;
   term=String(old.term||"").slice(0,80);amount=Math.max(9,Math.min(rows.length,Number(old.amount)||9));
  }
 }catch{}
 function keep(){
  try{window.sessionStorage.setItem(sessionKey,JSON.stringify({studio,mode,cat,device,term,onlySaved,amount}));}catch{}
 }
 const deviceOK=(id,run)=>{
  if(studio)return Object.hasOwn(free,run)&&modesOK(id,run);
  if(Object.hasOwn(free,run))return !["web","advanced","pc"].includes(device)||(device!=="advanced"&&!requiresApp.has(id));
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
   <a href="${detail(id)}">${badge(id)}<span><strong>${goals[slot]}</strong><small><bdi dir="ltr">${name}</bdi><span>${tag(id,category,run)}</span></small></span>${icon("next")}</a>
   <div>${listen("link"+id,true)}${save(id)}</div></article>`;
 }
 const clear=t("مسح الفلاتر","Clear filters","Filtreleri kaldır");
 function finder(){
  title.textContent=toolsTitle;
  box.innerHTML=`<div class="tdHeading"><p>${intro}</p>${listen("toolIntro")}</div>
   ${studioUI}<div class="tdLayout"><div class="tdSide">
    <div id="tdCats" role="group" aria-label="${t("المجال","Category","Kategori")}">${Object.entries(groups).map(([k,[ic,label]])=>`<button type="button" aria-pressed="${k===cat}" data-cat="${k}">${symbol(ic)}<span>${label}</span></button>`).join("")}</div>
   </div><div class="tdBody"><div class="tdControls">
    <label class="tdSearch">${icon("search")}<input type="search" id="tdQuery" maxlength="80" autocomplete="off" aria-label="${searchLabel}" placeholder="${searchLabel}"></label>
    <select id="tdDevice" aria-label="${t("الجهاز","Device","Cihaz")}">${deviceOptions.map(([k,s])=>`<option value="${k}">${s}</option>`).join("")}</select>
    <select id="tdMode" aria-label="${modeTitle}"></select>
    <button type="button" id="tdSaved" aria-pressed="${onlySaved}">${countSaved()}</button>
   </div><div class="tdStatus"><span role="status" id="tdCount"></span><button type="button" id="tdReset">${clear}</button></div>
   <div id="tdList"></div><button type="button" id="tdMore"></button>
   <div class="tdNote">${icon("idea")}<span>${price}</span></div>
   <a class="tdCompanion" href="#ai">${icon("spark")} ${t("دروس المحادثة والبرمجة","Chat and coding lessons","Sohbet ve kod dersleri")} <bdi dir="ltr">ChatGPT · Claude · Codex</bdi> ${icon("arrow")}</a>
   </div></div>`;
  $("tdQuery").value=term;$("tdDevice").value=device;
  $("tdMode").onchange=e=>{mode=e.target.value;reload();};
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
  box.querySelector(".tdLayout").classList.toggle("tdFiltered",studio);
  box.querySelector(".tdSide").hidden=studio;
  $("tdDevice").hidden=studio;$("tdMode").hidden=!studio;
  if(studio){
   $("tdMode").innerHTML=choices().map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
   $("tdMode").value=mode;
  }
  for(const el of box.querySelectorAll("[data-studio]"))el.setAttribute("aria-pressed",String(studio&&el.dataset.studio===cat));
  for(const el of box.querySelectorAll("[data-cat]"))el.setAttribute("aria-pressed",String(el.dataset.cat===cat));
  $("tdSaved").setAttribute("aria-pressed",String(onlySaved));$("tdSaved").innerHTML=countSaved();
  const parts=normal(term).split(" ").filter(Boolean);
  const match=rows.filter(([id,,category,run])=>(cat==="All"||cat===category)&&deviceOK(id,run)&&(!onlySaved||saved.has(id))&&parts.every(w=>byText.get(id).includes(w)));
  if(cat==="All"&&!parts.length&&!onlySaved){
   const preferred=["dezgo","flow","bg0","chatgpt","photos","pix","transcribe","gallery","translate"];
   match.sort((a,b)=>(preferred.indexOf(a[0])+10)%10-(preferred.indexOf(b[0])+10)%10);
  }
  if(!studio&&["Image","Video"].includes(cat))match.sort((a,b)=>Number(!!b[6])-Number(!!a[6]));
  visible=match.slice(0,amount);
  const empty=onlySaved&&!saved.size?t("اضغط رمز الحفظ بجانب أداة لتظهر هنا.","Use the bookmark beside a tool to save it here.","Buraya eklemek için aracın yanındaki yer imine dokun."):t("جرّب كلمة أقصر أو غيّر الجهاز أو المجال.","Try a shorter search or another device or category.","Daha kısa bir arama, başka bir cihaz veya kategori dene.");
  $("tdCount").textContent=[groups[cat][1],match.length+" "+t("نتيجة",match.length===1?"result":"results","sonuç")].join(" · ");
  box.querySelector(".tdNote span").textContent=studio||match.some(r=>r[6])?limits:price;
  $("tdReset").textContent=studio?t("كل الأدوات","All tools","Tüm araçlar"):clear;
  $("tdReset").hidden=!onlySaved&&!term&&cat==="All"&&device==="all";
  $("tdList").innerHTML=visible.length?visible.map(row).join(""):`<p class="tdEmpty">${empty}</p>`;
  $("tdMore").hidden=match.length<=amount;
  $("tdMore").textContent=t("عرض المزيد","Show more","Daha fazla")+" · "+visible.length+" / "+match.length;
  box.querySelector(".tdHeading .tdVoice").dataset.speak=studio?"phoneIntro":cat==="All"?"toolIntro":"tool"+cat;
  box.querySelector(".tdHeading p").textContent=studio?phoneTag+" · "+studioTitles[cat]:cat==="All"?intro:voice["tool"+cat];
 }

 box.addEventListener("click",e=>{
  const b=e.target.closest("button");
  if(!b)return;
  const {book,speak,cat:group}=b.dataset;
  if(b.dataset.studio){
   const choice=b.dataset.studio;
   studio=!(studio&&cat===choice);cat=studio?choice:"All";mode="all";device="all";
   term="";onlySaved=false;$("tdQuery").value="";$("tdDevice").value="all";reload();return;
  }
  if(speak){
   const el=b.closest(".tdStep,.tdRow,.tdHeading");
   if(el.matches(".tdRow"))window.markTools.lesson?.(lessonKeys(speak.slice(4)).map(key=>[key,el]));
   else window.markTools.play?.(speak,el);
   return;
  }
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
   studio=false;mode="all";term="";cat="All";onlySaved=false;device="all";$("tdQuery").value="";$("tdDevice").value=device;reload();
  }else if(b.id==="tdMore"){
   const idx=visible.length;amount+=9;render();
   box.querySelectorAll(".tdRow a")[idx]?.focus({preventScroll:true});
  }
 });
 window.markTools={
  entries:()=>current?Array.from(box.querySelectorAll(".tdStep"),el=>[el.dataset.part,el]):
    [[studio?"phoneIntro":cat==="All"?"toolIntro":"tool"+cat,box.querySelector(".tdHeading")],...visible.map(([id])=>["link"+id,$("td-"+id)])],
  sync:()=>{
   if(stateKey===location.hash)return;
   stateKey=location.hash;current=idMap.get(stateKey.split("/")[1]);
   if(current)show(current);else finder();
  }
 };
 if(activeView==="tools")window.markTools.sync();
})();
