/* MarkLearn | The directory is local. Only following an explicit source link opens a provider. */
"use strict";
(()=>{
 const rows=[["bg0","BG0","Image","web","https://bg0.dev/",["إزالة خلفية صورة","Remove a background","Arka planı sil"]],["upscale","Image Upscaler","Image","web","https://browserytools.com/tools/image-upscaler",["تكبير الصورة للضعف","Double the resolution","Çözünürlüğü ikiye katla"]],["cutout","Object Cutout","Image","web","https://browserytools.com/tools/object-cutout",["قصّ عنصر من صورة","Isolate one object","Tek bir nesneyi ayır"]],["caption","Image Captioner","Image","web","https://browserytools.com/tools/image-captioner",["وصف الصور بالكلمات","Describe a photo","Görseli sözcüklerle anlat"]],["draw","Draw Things","Image","apple","https://drawthings.ai/",["رسم من وصف على أجهزة Apple","Generate on Apple devices","Apple cihazında görsel oluştur"]],["upscayl","Upscayl","Image","vulkan","https://github.com/upscayl/upscayl",["تحسين صور قديمة","Restore a low-resolution photo","Düşük çözünürlüklü fotoğrafı iyileştir"]],["krita","Krita AI Diffusion","Image","gpu","https://github.com/Acly/krita-ai-diffusion",["تعديل جزء من رسمة","Repaint a selection","Çizimin bir kısmını yenile"]],["comfy","ComfyUI","Image","gpu","https://github.com/Comfy-Org/ComfyUI",["توليد الصور بمراحل مرئية","Generate with visual steps","Görsel adımlarla resim üret"]],["rembg","rembg","Image","dev","https://github.com/danielgatis/rembg",["إزالة خلفيات دفعة واحدة","Remove backgrounds in batches","Arka planları toplu kaldır"]],["cam","WebGPU Video Background Removal","Video","webgpu","https://huggingface.co/spaces/Xenova/webgpu-video-background-removal",["عزل خلفية الكاميرا","Remove a camera background","Kamera arka planını ayır"]],["kden","Kdenlive","Video","desk","https://docs.kdenlive.org/en/effects_and_filters/speech_to_text.html",["كتابة ترجمة على الفيديو","Caption a video","Videoya altyazı ekle"]],["video2x","Video2X","Video","pcgpu","https://github.com/k4yt3x/video2x",["تحسين الدقة وسلاسة الحركة","Upscale and smooth motion","Videoyu büyüt ve hareketi yumuşat"]],["rvm","RVM Web","Video","dev","https://github.com/metiutek/rvm-web",["فصل شخص عن خلفية فيديو","Separate a person from video","Kişiyi video arka planından ayır"]],["wan","Wan 2.1","Video","heavy","https://github.com/Wan-Video/Wan2.1",["توليد فيديو من وصف","Make video from text","Metinden video üret"]],["ltx","LTX-Video","Video","heavy","https://github.com/Lightricks/LTX-Video",["تحريك صورة ثابتة","Animate a still image","Sabit resmi canlandır"]],["cog","CogVideoX","Video","heavy","https://github.com/zai-org/CogVideo",["تجربة مشهد قصير","Try a short scene","Kısa bir sahne oluştur"]],["transcribe","Whisper Web","Sound","web","https://huggingface.co/spaces/Xenova/whisper-web",["تفريغ تسجيل صوتي","Transcribe a recording","Ses kaydını yazıya dök"]],["audacity","Audacity + OpenVINO","Sound","win","https://www.audacityteam.org/download/openvino/",["تنظيف ضجيج التسجيل","Reduce recording noise","Kayıt gürültüsünü azalt"]],["uvr","Ultimate Vocal Remover","Sound","desktop","https://github.com/Anjok07/ultimatevocalremovergui",["فصل الغناء عن الموسيقى","Separate vocals and music","Vokali müzikten ayır"]],["piper","Piper","Sound","dev","https://github.com/OHF-Voice/piper1-gpl",["تحويل النص إلى صوت","Turn text into speech","Metni sese dönüştür"]],["whisper","Whisper","Sound","dev","https://github.com/openai/whisper",["تفريغ مقابلة على الكمبيوتر","Transcribe an interview locally","Röportajı bilgisayarda yazıya dök"]],["music","ACE-Step 1.5","Sound","gpu","https://github.com/ACE-Music/ACE-Step-1.5",["توليد لحن من وصف","Generate instrumental music","Tariften müzik üret"]],["gallery","Google AI Edge Gallery","Chat","mobile","https://github.com/google-ai-edge/gallery",["مساعد على هاتفك","An assistant on your phone","Telefonunda bir asistan"]],["webllm","WebLLM Chat","Chat","webgpu","https://chat.webllm.ai/",["محادثة داخل المتصفّح","Chat in your browser","Tarayıcıda sohbet"]],["jan","Jan","Chat","desk","https://jan.ai/",["كتابة مسوّدة محليًا","Draft a note locally","Yerel bir taslak yaz"]],["gptall","GPT4All","Chat","desk","https://github.com/nomic-ai/gpt4all",["أسئلة عن مجلد خاص","Ask about a local folder","Yerel bir klasöre soru sor"]],["ollama","Ollama","Chat","desk","https://ollama.com/download",["تشغيل نموذج على جهازك","Run a model on your machine","Cihazında bir model çalıştır"]],["llama","llama.cpp","Chat","dev","https://github.com/ggml-org/llama.cpp",["تشغيل نموذج من ملف","Run a model file","Model dosyası çalıştır"]],["scribe","Scribe OCR","Docs","web","https://scribeocr.com/",["استخراج نص من مسح ضوئي","Extract text from a scan","Taramadan metin çıkar"]],["translate","Browsery Translator","Docs","web","https://browserytools.com/tools/translator",["ترجمة فقرة في المتصفّح","Translate a paragraph","Paragraf çevir"]],["argos","Argos Translate","Docs","dev","https://github.com/argosopentech/argos-translate",["ترجمة بلا اتصال","Translate offline","Çevrimdışı çeviri"]],["libre","LibreTranslate","Docs","dev","https://github.com/LibreTranslate/LibreTranslate",["خدمة ترجمة خاصة","Host your own translator","Kendi çeviri hizmetini kur"]],["ocrmypdf","OCRmyPDF","Docs","dev","https://github.com/ocrmypdf/OCRmyPDF",["البحث في ملف مصوّر","Make a scan searchable","Taramayı aranabilir yap"]],["docling","Docling","Docs","dev","https://github.com/docling-project/docling",["تنظيم محتوى المستندات","Organize document content","Belge içeriğini düzenle"]],["paddle","PaddleOCR","Docs","dev","https://github.com/PaddlePaddle/PaddleOCR",["قراءة النصوص في الصور","Read text in photos","Fotoğraftaki yazıyı oku"]],["aider","Aider","Code","dev","https://aider.chat/docs/llms/ollama.html",["تعديل مشروع من الطرفية","Edit code in a terminal","Terminalde kod düzenle"]],["continue","Continue","Code","dev","https://docs.continue.dev/guides/ollama-guide",["فهم الكود داخل المحرّر","Explain code in the editor","Editörde kodu anla"]],["tabby","Tabby","Code","dev","https://github.com/TabbyML/tabby",["اقتراح تكملة للكود","Get code completions","Kod tamamlama"]],["transformers","Transformers.js","Code","dev","https://github.com/huggingface/transformers.js",["إضافة نموذج لصفحة ويب","Add a model to a page","Sayfaya model ekle"]],["mlc","WebLLM SDK","Code","dev","https://github.com/mlc-ai/web-llm",["برمجة محادثة داخل المتصفّح","Build an in-browser chat","Tarayıcıda sohbet geliştir"]],["cost","AI Cost Calculator","Code","web","https://browserytools.com/tools/ai-cost-calculator",["تقدير تكلفة ربط تطبيق","Estimate API costs","API maliyetini tahmin et"]],["anything","AnythingLLM","Agent","desk","https://github.com/Mintplex-Labs/anything-llm",["مساعد يعتمد على ملفاتك","Chat with your files","Belgelerinle sohbet et"]],["langflow","Langflow","Agent","dev","https://docs.langflow.org/bundles-ollama",["تركيب مساعد بصريًا","Build a visual assistant","Görsel asistan akışı kur"]],["localai","LocalAI","Agent","dev","https://github.com/mudler/LocalAI",["خادم نماذج لتطبيقك","Run a local AI server","Yerel model sunucusu"]],["prompts","Prompt Library","Agent","web","https://browserytools.com/tools/prompt-library",["تنظيم طلباتك المفضّلة","Organize reusable prompts","İstemlerini düzenle"]],["machine","Teachable Machine","Learn","web","https://teachablemachine.withgoogle.com/",["تدريب نموذج بلا برمجة","Train without code","Kodsuz model eğit"]],["play","TensorFlow Playground","Learn","web","https://playground.tensorflow.org/",["فهم كيف يتعلّم النموذج","See how models learn","Model öğrenmesini izle"]],["orange","Orange Data Mining","Learn","desk","https://orangedatamining.com/",["تحليل بيانات بلا كود","Explore data without coding","Kodsuz veri analizi"]],["sklearn","scikit-learn","Learn","dev","https://scikit-learn.org/stable/",["اختبار دقّة نموذج","Measure model accuracy","Model doğruluğunu ölç"]],["course","Google ML Crash Course","Learn","web","https://developers.google.com/machine-learning/crash-course",["دروس تفاعلية في تعلّم الآلة","Study machine learning","Makine öğrenmesi dersleri"]],["depth","Depth Map","Design","web","https://browserytools.com/tools/depth-map",["تمييز القريب والبعيد","Estimate image depth","Görüntü derinliğini tahmin et"]],["tripo","TripoSR","Design","gpu","https://github.com/VAST-AI-Research/TripoSR",["مجسّم من صورة واحدة","Make a 3D object from a photo","Tek fotoğraftan 3B nesne"]],["trellis","TRELLIS","Design","heavy","https://github.com/microsoft/TRELLIS",["توليد أصل ثلاثي الأبعاد","Generate a 3D asset","3B varlık oluştur"]],["dezgo","Dezgo","Image","guest","https://dezgo.com/",["رسم بلا تسجيل","Draw without signing up","Kayıt olmadan çiz"],"https://dezgo.com/info/faq"],["chatgpt","ChatGPT Images","Image","quota","https://chatgpt.com/images/",["صورة من محادثة","Make an image in a chat","Sohbette görsel üret"],"https://help.openai.com/en/articles/11084440-images-in-chatgpt"],["bing","Bing Image Creator","Image","quota","https://www.bing.com/images/create",["تصميم خلفية للهاتف","Design a phone wallpaper","Telefon duvar kâğıdı tasarla"],"https://www.bing.com/images/create/help"],["gemini","Gemini","Image","quota","https://gemini.google.com/",["تحويل وصف إلى رسمة","Turn a description into art","Tarifi çizime dönüştür"],"https://support.google.com/gemini/answer/14286560"],["firepic","Adobe Firefly","Image","daily","https://firefly.adobe.com/",["صورة منتج باستوديو","Make a product photo","Ürün fotoğrafı oluştur"],"https://www.adobe.com/products/firefly/app.html"],["leo","Leonardo.Ai","Image","dailyPublic","https://app.leonardo.ai/",["رسم شخصية من خيالك","Illustrate an original character","Özgün karakter çiz"],"https://leonardo.ai/pricing"],["recraft","Recraft","Image","public","https://www.recraft.ai/ai-image-generator",["تجربة رسم أيقونة","Sketch a practice icon","Simge çizimi dene"],"https://www.recraft.ai/pricing"],["venice","Venice","Image","guest","https://venice.ai/ai-tools/ai-image-generator",["رسم مشهد طبيعي","Create a landscape","Doğa manzarası oluştur"],"https://venice.ai/blog/how-to-guide-venices-free-ai-image-generator"],["flow","Google Flow","Video","daily","https://labs.google/flow/",["تصوير مشهد من نص","Film a scene from text","Metinden sahne üret"],"https://support.google.com/flow/answer/16353333"],["photos","Google Photos","Video","daily","https://photos.google.com/",["تحريك صورة من ألبومك","Animate a photo from your library","Albümünden fotoğraf canlandır"],"https://support.google.com/photos/answer/16763021"],["pix","PixVerse","Video","daily","https://app.pixverse.ai/",["تحريك الغيوم في صورة","Animate clouds in a photo","Bulutları hareket ettir"],"https://docs.pixverse.ai/FAQ-PixVerse-App-1533e99bf35080888cb5effee85f8289"],["bingvid","Bing Video Creator","Video","quota","https://blogs.bing.com/search/2025/6/Introducing-Bing-Video-Creator/",["فيديو عمودي للهاتف","Make a vertical clip","Dikey klip üret"],"https://blogs.bing.com/search/2025/6/Introducing-Bing-Video-Creator/"],["meta","Meta AI Vibes","Video","quota","https://ai.meta.com/vibes/",["مشهد قصير بلا نشر","Try a clip without posting","Paylaşmadan klip dene"],"https://www.meta.com/help/artificial-intelligence/1289784569568088/"],["dream","Dreamina","Video","daily","https://dreamina.capcut.com/mobile-landing",["تحريك رسمة من هاتفك","Animate your drawing","Çizimini canlandır"],"https://dreamina.capcut.com/ai-video/free-image-to-video-generator-credits-faq"],["firevid","Adobe Firefly Video","Video","daily","https://www.adobe.com/products/firefly/app.html",["حركة كاميرا من وصف","Describe camera motion","Kamera hareketi tarif et"],"https://helpx.adobe.com/firefly/mobile/work-with-audio-and-video/work-with-video/generate-videos-using-text-prompts.html"],["runway","Runway","Video","once","https://app.runwayml.com/",["تجربة برصيد لمرة واحدة","Use a one-time balance","Tek seferlik krediyle dene"],"https://help.runwayml.com/hc/en-us/articles/50404627334547-Free-plan-details"]];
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
  // The simulated action is a practice task, not a vendor UI or an API call.
 const practiceTasks={
 bg0:["افصل المنتج","Isolate product","Ürünü ayır"],upscale:["كبّر 2×","Upscale 2×","2× büyüt"],cutout:["حدّد الغرض","Select object","Nesneyi seç"],caption:["ولّد الوصف","Generate caption","Açıklama üret"],draw:["ارسم الفنجان","Draw the cup","Fincan çiz"],upscayl:["اختر مجلد النتائج","Choose output folder","Çıktı klasörü seç"],krita:["لوّن التحديد","Paint selection","Seçimi boya"],comfy:["شغّل المثال","Run example","Örneği çalıştır"],rembg:["عالج المجلّد","Process folder","Klasörü işle"],
 cam:["جرّب العزل","Try masking","Maske dene"],kden:["حوّل الكلام إلى نص","Speech to text","Yazıya dök"],video2x:["حسّن الدقّة","Upscale","Çözünürlüğü artır"],rvm:["اعزل الخلفية","Remove background","Arka planı sil"],wan:["حرّك القطرة","Animate the drop","Damlayı canlandır"],ltx:["حرّك الأوراق","Move the leaves","Yaprakları oynat"],cog:["حرّك الزورق","Animate the boat","Tekneyi oynat"],
 transcribe:["اختر نموذجًا متعدد اللغات","Multilingual model","Çok dilli model"],audacity:["خفّف الضجيج","Reduce noise","Gürültüyü azalt"],uvr:["افصل الصوت","Separate vocals","Sesi ayır"],piper:["انطق الجملة","Speak the line","Cümleyi seslendir"],whisper:["فرّغ المقابلة","Transcribe interview","Görüşmeyi yaz"],music:["ولّد لحن بيانو","Create piano music","Piyano müziği üret"],
 gallery:["اطلب خطة اليوم","Plan my day","Günümü planla"],webllm:["اطلب تعريفًا","Ask for a definition","Tanım iste"],jan:["لطّف الأسلوب","Soften the tone","Üslubu yumuşat"],gptall:["ابحث في المستند","Search document","Belgelerde ara"],ollama:["لخّص بسطرين","Sum up in 2 lines","2 satırda özetle"],llama:["قارن المصطلحين","Compare terms","Terimleri karşılaştır"],
 scribe:["استخرج النص","Extract text","Metni çıkar"],translate:["ترجم الجملة","Translate sentence","Cümleyi çevir"],argos:["ترجم العنوان","Translate title","Başlığı çevir"],libre:["ترجم محليًا","Translate locally","Yerel çeviri"],ocrmypdf:["فعّل البحث في الملف","Make PDF searchable","Aranabilir PDF yap"],docling:["حوّل الصفحة","Convert page","Sayfayı dönüştür"],paddle:["اقرأ اللافتة","Read sign","Tabelayı oku"],
 aider:["عدّل العنوان","Change heading","Başlığı değiştir"],continue:["اشرح الدالة","Explain function","İşlevi açıkla"],tabby:["أكمل دالة الجمع","Complete sum","Toplamayı tamamla"],transformers:["صنّف الجملتين","Classify both","İki cümleyi sınıfla"],mlc:["أضف مؤشّرًا","Add indicator","Gösterge ekle"],cost:["ضاعف طول الرد","Double output","Yanıtı ikiye katla"],
 anything:["اسأل عن الملف","Ask about file","Dosyaya dair sor"],langflow:["اربط النموذج","Connect model","Modeli bağla"],localai:["أرسل سؤالاً محليًا","Ask locally","Yerel soru sor"],prompts:["احفظ القالب","Save template","Şablonu kaydet"],
 machine:["درّب النموذج","Train model","Modeli eğit"],play:["غيّر عدد الطبقات","Change layers","Katmanları değiştir"],orange:["بدّل المحاور","Switch axes","Eksenleri değiştir"],sklearn:["اختبر النموذج","Test model","Modeli test et"],course:["غيّر الميل","Adjust slope","Eğimi değiştir"],
 depth:["اعرض خريطة العمق","View depth map","Derinlik haritası"],tripo:["دوّر المجسّم","Rotate object","Nesneyi döndür"],trellis:["افتح المعاينة","Preview model","Modeli önizle"]
 };
 const practiceLead={
 dezgo:["اختر تحويل نص إلى صورة","Choose text to image","Metinden görseli seç"],
 chatgpt:["اضغط حقل وصف الصورة","Tap the image description","Görsel tarifi alanına dokun"],
 bing:["المس خانة الوصف","Tap the prompt field","İstem alanına dokun"],
 gemini:["المس خانة المحادثة","Tap the chat field","Sohbet alanına dokun"],
 firepic:["حدّد زر الحصول على التطبيق","Find the app button","Uygulama düğmesini bul"],
 leo:["اختر الصور","Select images","Görseli seç"],
 recraft:["حدّد مدخل الاستوديو","Find the studio","Stüdyoyu bul"],
 venice:["المس خانة الوصف","Tap the prompt field","İstem alanına dokun"],
 flow:["ابدأ مشروعًا","Start a project","Proje başlat"],
 photos:["حدّد زر التطبيق","Find the app button","Uygulama düğmesini bul"],
 pix:["اختر تحويل صورة إلى فيديو","Choose image to video","Görselden videoyu seç"],
 bingvid:["افتح قائمة التطبيقات","Open the apps menu","Uygulama menüsünü aç"],
 meta:["ابدأ إنشاء مقطع","Start creating a clip","Klip oluşturmaya başla"],
 dream:["حدّد خيار الدخول فقط","Find a sign-in option","Giriş seçeneğini bul"],
 firevid:["اختر توليد فيديو","Choose video generation","Video üretimini seç"],
 runway:["اختر تحريك الصورة","Animate the image","Görseli canlandır"]
 };
 const practiceChecks={
  Image:["راجع التفاصيل","Check details","Ayrıntıları incele"],Video:["راجع الحركة","Check motion","Hareketi incele"],Sound:["راجع الوضوح","Check clarity","Netliği kontrol et"],Chat:["تحقّق من الجواب","Verify response","Yanıtı doğrula"],Docs:["طابق مع الأصل","Compare to original","Aslıyla karşılaştır"],Code:["اختبر النتيجة","Test result","Sonucu test et"],Agent:["راجع الصلاحيات","Check access","İzinleri incele"],Learn:["قارن التجربتين","Compare tests","Denemeleri karşılaştır"],Design:["افحص الحواف","Inspect edges","Kenarları incele"]
 };

 // Choices are local exercises. Never run a paid or public action.
 const chooseFree=t("اختر المحاولة المجانية فقط","Choose only a free attempt","Yalnızca ücretsiz denemeyi seç");
 const freeChoice=[chooseFree,t("ضمن المجاني","Free quota","Ücretsiz hak"),t("شراء رصيد","Buy credits","Kredi al")];
 const imageChoice=[t("اختر نوع النتيجة","Pick the output type","Çıktı türünü seç"),groups.Image[1],groups.Video[1]];
 const photoVideo=[t("حرّك صورة موجودة","Animate an existing image","Bir fotoğrafı canlandır"),t("صورة لفيديو","Photo to video","Resimden video"),t("نص لفيديو","Text to video","Metinden video")];
 const options={
  dezgo:freeChoice,chatgpt:imageChoice,bing:freeChoice,gemini:imageChoice,firepic:imageChoice,
  leo:[t("قلّل عدد النتائج","Limit the number of outputs","Sonuç sayısını azalt"),"1","4"],
  recraft:[t("للتدريب اختر رسمًا بسيطًا","Pick a simple drawing style","Basit çizim stilini seç"),t("أيقونة","Icon","Simge"),t("صورة واقعية","Photo","Fotoğraf")],
  venice:[t("جرّب من دون اشتراك","Practise without a subscription","Abone olmadan dene"),t("زائر","Guest","Misafir"),t("اشتراك","Subscribe","Abone ol")],
  flow:[t("ابدأ من وصف مكتوب","Start with a written prompt","Yazılı bir tarifle başla"),photoVideo[2],photoVideo[1]],
  photos:photoVideo,
  pix:[t("اختر صورتك قبل كتابة الحركة","Choose your picture before describing motion","Hareketi anlatmadan önce fotoğraf seç"),t("صورة السماء","Sky photo","Gökyüzü"),t("ملف صوت","Audio file","Ses dosyası")],
  bingvid:[t("اختر العادي إذا كان مجّانيًا","Choose standard if free","Ücretsizse standart hızı seç"),t("عادي","Standard","Standart"),t("سريع","Fast","Hızlı")],
  meta:[t("احتفظ بالفيديو على جهازك","Keep the clip on your device","Videoyu cihazında tut"),t("حفظ","Save","Kaydet"),t("نشر","Post","Paylaş")],
  dream:photoVideo,
  firevid:[t("اختر المقاس الطولي للهاتف","Select portrait for a phone","Telefon için dikey oranı seç"),"9:16","16:9"],
  runway:[t("اختر مصدر البخار في التمرين","Pick the subject for the steam effect","Buhar efekti için bir konu seç"),t("فنجان","Cup","Fincan"),t("شجرة","Tree","Ağaç")]
 };

 // Tiny original illustrations make the example easy to recognise without
 // submitting it to a model. Motion stops after the demonstration.
 function sketch(id){
  const cup='<rect x="20" y="12" width="130" height="80" rx="4" fill="#e0f3ff"/><path d="M86 12v80M20 51h130" stroke="#fff" stroke-width="5"/><path d="M162 55h18a13 13 0 0 1 0 26h-18" stroke="#214eb2" stroke-width="8" fill="none"/><path d="M100 45h70v29q0 21-24 21h-21q-25 0-25-21Z" fill="#2659c5"/><ellipse cx="135" cy="45" rx="35" ry="6" fill="#563726" stroke="#b8dbff" stroke-width="3"/>';
  const hills='<circle cx="188" cy="28" r="17" fill="#fff3bd"/><path fill="#62739a" d="M0 87 58 14l28 27 19-20 41 34 19-7 75 25v40H0Z"/><path fill="#324772" d="M0 105 140 44l24 22 32-28 44 40v32H0Z"/>';
  const water='<path fill="#5294cb" d="M0 75h240v35H0z"/><path stroke="#b4e0ff" stroke-width="2" d="M25 88h55m90-2h46M74 98h67"/>';
  const clouds='<path class="tpEast" fill="#fff" d="M26 27a10 10 0 0 1 13-9 18 18 0 0 1 33 3 11 11 0 1 1 4 19H37a12 12 0 0 1-11-13ZM136 48a11 11 0 0 1 14-13 16 16 0 0 1 31 3 10 10 0 0 1 3 20h-39Z"/>';
  const lantern='<path d="M120 0v23m-27 11 27-15 27 15v5H93zM93 81h54v6H93z" fill="#622e37" stroke="#562b32" stroke-width="4"/><rect x="100" y="40" height="40" width="40" rx="4" fill="#ffd05c"/><rect x="113" y="45" width="14" height="30" rx="6" fill="#fff6be"/>';
  const bloom='<path d="M120 76v34" stroke="#38558a" stroke-width="6"/>'+[0,60,120,180,240,300].map(a=>'<ellipse cx="120" cy="41" rx="12" ry="20" fill="#ffcf48" transform="rotate('+a+' 120 65)"/>').join("")+'<circle cx="120" cy="65" r="12" fill="#cf6c26"/>';
  const art={
   dezgo:hills+'<path fill="#efd8ad" d="M76 50h83v45H76z"/><path fill="#a85336" d="M65 50 116 18l54 32Z"/><path fill="#59445b" d="M86 60h17v17H86zM126 61h21v34h-21z"/><path d="M34 93V60m160 40V68" stroke="#432e36" stroke-width="6"/><g fill="#62664b"><ellipse cx="35" cy="50" rx="24" ry="32"/><ellipse cx="194" cy="58" rx="21" ry="27"/></g>',
   chatgpt:cup,bing:hills+water,gemini:'<path fill="#b97552" d="M0 8h66v100H0zM180 0h60v110h-60z"/><path fill="#72405c" d="M14 110V70a17 17 0 0 1 34 0v40zm183 0V58a15 15 0 0 1 30 0v52z"/>'+lantern,
   firepic:'<ellipse cx="120" cy="98" rx="93" ry="10" fill="#fff"/><rect x="86" y="34" width="68" height="64" rx="10" fill="#faf5ed" fill-opacity=".8" stroke="white" stroke-width="3"/><path d="M92 62h56v29H92z" fill="#e6a969"/><path fill="#455487" d="M104 13h32v21h-32z"/>',
   leo:'<path d="M17 88 84 70l71 13 61-12 19 28-90 9-70-15-58 14Z" fill="#ffe29d"/><path d="M121 35 91 91l30-14 29 14Z" fill="#fff"/><circle cx="120" cy="40" r="19" fill="#ffdcb3"/><path d="m77 30 65-26 21 26Z" fill="#2459c5"/><path stroke="#263962" stroke-width="5" d="M115 40h4m9 0h4"/>',
   recraft:'<path d="M0 0h240v110H0z" fill="white"/><path d="M119 97Q90 77 46 82V15q42-5 73 16Z" fill="#305cca"/><path d="M121 97q29-20 73-15V15q-42-5-73 16Z" fill="#ffac55"/>',
   venice:hills+'<path fill="#c7f2ff" d="M94 30h38l10 52H85Z"/>'+water,
   flow:hills+water+'<g class="tpEast"><path fill="#fff" d="M48 62h78l-24 21H68Z"/><path d="m75 62 17-26 8 26" fill="#ffbf6a"/></g>',
   photos:'<g class="tpZoom">'+bloom+'</g>',pix:hills+clouds,
   bingvid:bloom+'<path class="tpLand" d="M119 32Q90 3 95 27q-4 17 24 13 28 4 24-13 5-24-24 5" fill="#185de9"/>',
   meta:hills+'<g class="tpUp"><path fill="#f87930" d="M99 37a22 22 0 1 1 44 0l-17 28h-11Z"/><path d="M114 69h14v9h-14z" fill="#834238"/></g>',
   dream:'<path fill="#458ed2" d="M0 0h240v110H0z"/><g class="tpEast" fill="#ffb435"><path d="m86 59-31-21v42z"/><ellipse cx="111" cy="59" rx="33" ry="21"/><circle cx="129" cy="55" r="4" fill="#25264b"/></g><g class="tpUp" fill="none" stroke="#fff"><circle cx="165" cy="47" r="5"/><circle cx="178" cy="36" r="9"/></g>',
   firevid:'<g class="tpZoom"><path fill="#1e2d4c" d="M0 0h240v110H0z"/><path d="m0 0 80 25v58L0 110m240 0-80-27V25l80-25" fill="#584356"/>'+lantern+'</g>',
   runway:cup+'<path class="tpUp" d="M120 39q-9-6 0-13t0-13m19 26q-9-6 0-13t0-13" fill="none" stroke="#91aed6" stroke-width="4"/>'
  };
  return '<svg class="tpSketch" viewBox="0 0 240 110" aria-hidden="true"><defs><linearGradient id="tpSky" x2="0" y2="1"><stop stop-color="#7bbbef"/><stop offset="1" stop-color="#ffd7a5"/></linearGradient></defs><rect width="240" height="110" fill="url(#tpSky)"/>'+(art[id]||clouds)+'</svg>';
 }

 // Frames are indexed by narration part, with optional intermediate taps.
 const shots={"upscayl":[["upscayl-0-0","upscayl-0-1"],[],[]],"krita":[["krita-0-0","krita-0-1"],[],[]],"comfy":[["comfy-0-0","comfy-0-1"],[],[]],"rembg":[["rembg-0-0","rembg-0-1"],[],[]],"video2x":[["video2x-0-0","video2x-0-1"],[],[]],"rvm":[["rvm-0-0","rvm-0-1"],[],[]],"wan":[["wan-0-0","wan-0-1"],[],[]],"ltx":[["ltx-0-0","ltx-0-1"],[],[]],"cog":[["cog-0-0","cog-0-1"],[],[]],"uvr":[["uvr-0-0","uvr-0-1"],[],[]],"piper":[["piper-0-0"],[],[]],"whisper":[["whisper-0-0","whisper-0-1"],[],[]],"music":[["music-0-0","music-0-1"],[],[]],"gallery":[["gallery-0-0","gallery-0-1"],[],[]],"gptall":[["gptall-0-0","gptall-0-1"],[],[]],"llama":[["llama-0-0","llama-0-1"],[],[]],"argos":[["argos-0-0","argos-0-1"],[],[]],"libre":[["libre-0-0","libre-0-1"],[],[]],"ocrmypdf":[["ocrmypdf-0-0","ocrmypdf-0-1"],[],[]],"docling":[["docling-0-0","docling-0-1"],[],[]],"paddle":[["paddle-0-0","paddle-0-1"],[],[]],"tabby":[["tabby-0-0","tabby-0-1"],[],[]],"transformers":[["transformers-0-0","transformers-0-1"],[],[]],"mlc":[["mlc-0-0","mlc-0-1"],[],[]],"anything":[["anything-0-0","anything-0-1"],[],[]],"localai":[["localai-0-0","localai-0-1"],[],[]],"tripo":[["tripo-0-0","tripo-0-1"],[],[]],"trellis":[["trellis-0-0","trellis-0-1"],[],[]],"bg0":[["bg0-0-0"],[],[]],"upscale":[["upscale-0-0"],[],[]],"cutout":[["cutout-0-0"],[],[]],"caption":[["caption-0-0"],[],[]],"depth":[["depth-0-0"],[],[]],"draw":[["draw-0-0"],[],[]],"cam":[["cam-0-0"],[],[]],"transcribe":[["transcribe-0-0"],[],[]],"kden":[["kden-0-0"],[],[]],"audacity":[["audacity-0-0"],[],[]],"webllm":[["webllm-0-0"],[],[]],"jan":[["jan-0-0"],[],[]],"ollama":[["ollama-0-0"],[],[]],"scribe":[["scribe-0-0"],[],[]],"translate":[["translate-0-0"],[],[]],"aider":[["aider-0-0"],[],[]],"continue":[["continue-0-0"],[],[]],"cost":[["cost-0-0"],[],[]],"prompts":[["prompts-0-0"],[],[]],"langflow":[["langflow-0-0"],[],[]],"machine":[["machine-0-0"],[],[]],"play":[["play-0-0"],[],[]],"orange":[["orange-0-0"],[],[]],"sklearn":[["sklearn-0-0"],[],[]],"course":[["course-0-0"],[],[]],"dezgo":[["dezgo-0-0"],["dezgo-1-0"],[]],"chatgpt":[["chatgpt-0-0"],[],["chatgpt-2-0"]],"bing":[["bing-0-0"],[],["bing-2-0"]],"gemini":[["gemini-0-0"],[],["gemini-2-0"]],"firepic":[["firepic-0-0"],["firepic-1-0"],["firepic-2-0"]],"leo":[["leo-0-0"],["leo-1-0"],["leo-2-0"]],"recraft":[["recraft-0-0"],["recraft-1-0"],["recraft-2-0"]],"venice":[["venice-0-0"],[],["venice-2-0"]],"flow":[["flow-0-0"],[],[]],"photos":[["photos-0-0"],[],["photos-2-0"]],"pix":[["pix-0-0"],[],["pix-2-0"]],"meta":[["meta-0-0"],[],[]],"dream":[["dream-0-0"],[],[]],"firevid":[["firevid-0-0"],[],["firevid-2-0"]],"runway":[["runway-0-0"],[],["runway-2-0"]],"bingvid":[["bingvid-0-0","bingvid-0-1"],["bingvid-1-0"],["bingvid-2-0"]]};
 let album=window.markPictures||{},practice,offlineAlbum;
 // Each stored ZIP entry is one independent JSON object. Pages can serve
 // just these bytes before the service worker finishes installing.
 const sections={"upscayl":[42,73802],"krita":[73843,147262],"comfy":[147303,215681],"rembg":[215722,281137],"video2x":[281180,357289],"rvm":[357328,424073],"wan":[424112,500196],"ltx":[500235,560418],"cog":[560457,640188],"uvr":[640227,709963],"piper":[710004,738529],"whisper":[738572,812322],"music":[812363,885602],"gallery":[885645,966332],"gptall":[966374,1036598],"llama":[1036639,1094026],"argos":[1094067,1176874],"libre":[1176915,1239674],"ocrmypdf":[1239718,1320781],"docling":[1320824,1394127],"paddle":[1394169,1477335],"tabby":[1477376,1545039],"transformers":[1545087,1636975],"mlc":[1637014,1716397],"anything":[1716441,1790745],"localai":[1790788,1874387],"tripo":[1874428,1936828],"trellis":[1936871,2014912],"bg0":[2014951,2046080],"upscale":[2046123,2069694],"cutout":[2069736,2092710],"caption":[2092753,2114736],"depth":[2114777,2134913],"draw":[2134953,2161622],"cam":[2161661,2203094],"transcribe":[2203140,2224418],"kden":[2224458,2265756],"audacity":[2265800,2291168],"webllm":[2291210,2301624],"jan":[2301663,2337692],"ollama":[2337734,2364574],"scribe":[2364616,2388354],"translate":[2388399,2404705],"aider":[2404746,2431385],"continue":[2431429,2460741],"cost":[2460781,2483430],"prompts":[2483473,2503157],"langflow":[2503201,2527273],"machine":[2527316,2561702],"play":[2561742,2601988],"orange":[2602030,2646103],"sklearn":[2646146,2693575],"course":[2693617,2740185],"dezgo":[2740226,2807483],"chatgpt":[2807526,2842351],"bing":[2842391,2939596],"gemini":[2939638,2993411],"firepic":[2993454,3171960],"leo":[3171999,3283936],"recraft":[3283979,3375260],"venice":[3375302,3444581],"flow":[3444621,3481772],"photos":[3481814,3545620],"pix":[3545659,3621354],"meta":[3621394,3652699],"dream":[3652740,3683100],"firevid":[3683143,3778983],"runway":[3779025,3840094],"bingvid":[3840137,3946653]};
 const screenJobs=new Map();
 function ready(id){return shots[id].flat().every(key=>Array.isArray(album[key]))}
 async function cachedPictures(){
  if(!window.caches)return false;
  try{
   const cached=await window.caches.match("./screens.json");
   if(!cached)return false;
   if(!offlineAlbum)offlineAlbum=cached.json().catch(()=>null);
   const data=await offlineAlbum;
   if(data)album=data;
   return Boolean(data);
  }catch{return false}
 }
 async function fetchPictures(id){
  if(ready(id)||location.protocol==="file:")return;
  if(await cachedPictures()&&ready(id))return;
  const [start,end]=sections[id];
  try{
   const r=await fetch("./steps.zip",{headers:{Range:`bytes=${start}-${end}`},cache:"no-store"});
   if(r.status!==206&&r.status!==200)throw Error("bundle");
   const bytes=await r.arrayBuffer();
   const chunk=r.status===200?bytes.slice(start,end+1):bytes;
   if(chunk.byteLength!==end-start+1)throw Error("size");
   const data=JSON.parse(new window.TextDecoder().decode(chunk));
   for(const key of shots[id].flat())if(Array.isArray(data[key]))album[key]=data[key];
   if(ready(id))return;
  }catch{/* Server without byte ranges or connection change. */}
  try{
   const r=await fetch("./screens.json");
   if(r.ok)album=await r.json();
  }catch{/* The local exercise is still usable. */}
 }
 function pictures(id){
  if(!screenJobs.has(id))screenJobs.set(id,fetchPictures(id).finally(()=>screenJobs.delete(id)));
  return screenJobs.get(id);
 }
 const tapText=t("اضغط داخل الإطار الأزرق","Tap inside the blue frame","Mavi çerçeveye dokun");
 const again=t("أعد التدريب","Try again","Tekrar dene");
 const previous=t("الخطوة السابقة","Previous step","Önceki adım");
 const repeat=t("اسمع الخطوة","Hear this step","Adımı dinle");
 const safe=t("تدريب داخل مارك فقط. لا نرسل طلبًا ولا نخصم رصيدًا.","Practice only. No requests sent or credits used.","Yalnızca alıştırma. İstek gönderilmez, kredi harcanmaz.");
 const preview=t("مثال توضيحي","Sample preview","Örnek önizleme");
 const saveIt=t("احفظ نسخة","Save a copy","Kopyasını kaydet");
 const typeIt=t("أدخل الوصف","Insert prompt","İstemi gir");
 const generate=t("توليد","Generate","Üret");
 function mountPractice([id,name,category,,,goals,source]){
  const keys=lessonKeys(id),root=$("tpPractice");
  const nextMark=t("شغّل مارك","Play Mark","Mark’ı dinle");
  const stopMark=t("أوقف الصوت","Turn voice off","Sesi kapat");
  const title=t("جرّب على الشاشة","Try it on screen","Ekranda dene");
  const demo=t("محاكاة","Simulation","Simülasyon");
  const siteShot=t("لقطة موقع بعرض هاتف","Mobile web capture","Mobil web görüntüsü");
  const storeShot=t("لقطة من الناشر","Publisher capture","Yayıncı görüntüsü");
  const done=t("أكملت التدريب","Practice complete","Alıştırma tamamlandı");
  const watch=t("تابع مع مارك أو اضغط بنفسك","Follow Mark or tap to practise","Mark’ı izle veya dokun");
  const focusText=t("جرّب داخل الإطار المضيء","Try the highlighted area","İşaretli alana dokun");
  const loadText=t("تجهيز الصور","Loading images","Görseller yükleniyor");
  const labels=[stepLabel[0],source?(id==="photos"?t("اختر صورة","Select","Fotoğraf"):t("الوصف","Prompt","İstem")):stepLabel[1],t("النتيجة","Result","Sonuç")];
  root.innerHTML=`<div class="tpHead"><strong>${title}</strong><button type="button" id="tpSound" aria-pressed="false">${symbol("playVoice")}<span>${nextMark}</span></button></div>
   <div id="tpFollow"><div class="tpRail">${labels.map((s,i)=>`<button type="button" data-tp-jump="${i}"><b>${i+1}</b>${s}</button>`).join("")}</div>
    <div class="tpLine"><small id="tpSource"></small><bdi id="tpIndex" dir="ltr"></bdi></div>
    <div id="tpStage"><div id="tpCanvas"></div><button type="button" id="tpOther" hidden></button><button type="button" id="tpHit" hidden></button></div>
    <div id="tpHint" role="status" aria-atomic="true"></div></div>
   <div class="tpBar"><button id="tpPrev" type="button" aria-label="${previous}">${icon("back")}</button>
   <button id="tpReplay" type="button">${symbol("playVoice")} ${repeat}</button>
   <button id="tpReset" type="button" aria-label="${again}" title="${again}"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/></svg></i></button></div>
   <small class="tpSafe">${safe} ${t("قد تختلف الأزرار حسب الإصدار واللغة.","Buttons may vary by version and language.","Düğmeler sürüm ve dile göre değişebilir.")}</small>`;
  const other=$("tpOther"),stage=$("tpStage"),canvas=$("tpCanvas"),hit=$("tpHit"),hint=$("tpHint"),sound=$("tpSound"),follow=$("tpFollow");
  const steps=[...root.parentNode.querySelectorAll(".tdStep")];
  const rails=[...root.querySelectorAll("[data-tp-jump]")];
  let pending=!ready(id);
  let part=0,sub=0,voiced=false,auto=false,finished=false,requested=false,seq=0,deck;
  function prepare(){
   deck=shots[id].map(list=>list.filter(key=>album?.[key]).map(key=>({key})));
   if(!deck[0].length)deck[0].push({type:"open"});
   deck[1].push({type:"task"});
   // The publisher's final button may already be a download, not a generation.
   const finalButton=["photos","runway","pix"].includes(id);
   if(source&&(!deck[2].length||finalButton))deck[2].unshift({type:"create"});
   if(id==="firevid"&&deck[2][0]?.key)deck[2].push({type:"create"});
   if(id==="meta")deck[2].push({type:"choice"});
   else if(id==="firevid")deck[2].splice(deck[2][0]?.key?1:0,0,{type:"choice"});
   else if(["bing","leo"].includes(id))deck[2].unshift({type:"choice"});
   else if(options[id])deck[0].push({type:"choice"});
   if(!finalButton&&id!=="meta")deck[2].push({type:"check"});
  }
  function setSound(on){
   voiced=on;sound.setAttribute("aria-pressed",String(on));sound.lastElementChild.textContent=on?stopMark:nextMark;
  }
  function promptHint(label,main){
   hint.replaceChildren(document.createTextNode(main));
   if(label){const b=document.createElement("bdi");b.textContent=label;hint.append(" ",b)}
  }
  function frame(){
   const ticket=++seq;
   stage.classList.remove("tpMiss");
   root.dataset.part=part;root.dataset.frame=sub;root.dataset.done=String(finished);
   rails.forEach((b,i)=>{
    if(i===part&&!finished)b.setAttribute("aria-current","step");else b.removeAttribute("aria-current");
    steps[i].classList.toggle("tpActive",i===part&&!finished);
   });
   $("tpPrev").disabled=!part&&!sub&&!finished;
   const item=deck[part][sub],picture=album?.[item.key],real=picture&&!finished;
   $("tpIndex").textContent=finished?"3 / 3":(part+1)+" / 3"+(deck[part].length>1?"  ·  "+(sub+1)+"/"+deck[part].length:"");
   hit.className=real?"tpSpot":"tpAction";hit.style.cssText="";hit.disabled=false;
   canvas.replaceChildren();hit.hidden=false;stage.dataset.screen=finished?"finished":item.key||item.type;
   other.hidden=true;
   if(pending&&!finished){
    hit.hidden=true;$("tpSource").textContent=loadText;promptHint("",watch);canvas.textContent=loadText;return;
   }
   if(real){
    const [data,x,y,w,h,label,kind]=picture;
    $("tpSource").textContent=kind==="app"?storeShot:siteShot;
    const img=document.createElement("img");
    img.alt=name+" · "+label;img.width=390;img.height=310;
    img.onload=()=>{if(ticket===seq)stage.removeAttribute("aria-busy")};
    img.onerror=()=>{if(ticket!==seq)return;delete album[item.key];prepare();sub=0;frame()};
    stage.setAttribute("aria-busy","true");img.src="data:image/jpeg;base64,"+data;canvas.append(img);
    hit.textContent="";hit.setAttribute("aria-label",tapText+" · "+label);
    hit.style.cssText=`--x:${100*x/390}%;--y:${100*y/310}%;--w:${100*w/390}%;--h:${100*h/310}%`;
    const lead=kind==="topic"?t("حدّد عنوان القسم","Find the heading","Başlığı bul"):
     label==="Readme"?t("افتح دليل المشروع","Open the project guide","Proje rehberini aç"):
     part===0&&id==="bingvid"&&sub?t("اختر منشئ الفيديو","Choose Video Creator","Video Creator’ı seç"):
     part===0&&practiceLead[id]?practiceLead[id][slot]:
     part===1?t("حدّد خانة الوصف","Find the prompt field","İstem alanını bul"):
     label==="Download"?t("ابحث عن التنزيل","Find download","İndirmeyi bul"):
     label==="Save"?t("حدّد زر الحفظ","Find save","Kaydet düğmesini bul"):
     label==="Aspect ratio"?t("حدّد أبعاد الفيديو","Find the aspect ratio","En boy oranını bul"):
     part===2?t("بعد التأكد من المجاني اضغط","If free, tap","Ücretsizse dokun"):tapText;
    promptHint(label,lead);
   }else{
    stage.removeAttribute("aria-busy");$("tpSource").textContent=demo;
    const action=item.type;
    const pick=action==="choice"&&!finished?options[id]:null;
    if(pick){other.hidden=false;other.textContent=pick[2];stage.dataset.side=id.charCodeAt(1)%2?"left":"right"}
    const complete=finished,inspect=action==="check",create=action==="create";
    const label=pick?pick[1]:complete?again:inspect?(source?(id==="recraft"?t("افحص الوضوح","Check clarity","Netliği incele"):saveIt):practiceChecks[category][slot]):create?(id==="dezgo"?"Run":generate):
     action==="open"?stepLabel[0]:source?(id==="photos"?t("اختر الوردة","Select flower","Çiçeği seç"):typeIt):practiceTasks[id][slot];
    hit.textContent=label;hit.setAttribute("aria-label",demo+" · "+label);
    const scene=source&&(inspect||complete||(pick&&["pix","meta","runway"].includes(id))||(id==="photos"&&action==="task"));
    const sentence=pick?pick[0]:complete?done:inspect?voice[keys[2]]:create?t("تأكّد أن المحاولة مجانية قبل المتابعة.","Check that the attempt is free before continuing.","Devam etmeden önce ücretsiz olduğundan emin ol."):action==="open"?goals[slot]:example(id);
    canvas.innerHTML=`<div class="tpMock">${scene?sketch(id):`<span class="tpMark">${badge(id)}<bdi>${name}</bdi></span>`}<span></span></div>`;
    canvas.firstElementChild.lastElementChild.textContent=scene&&!complete&&!pick?preview:sentence;
    promptHint("",complete?done:pick?tapText:inspect&&source?t("هذه معاينة مرسومة للتدريب","Illustrated practice preview","Alıştırma için örnek çizim"):create?tapText:action==="open"?tapText:source&&id!=="photos"?t("جرّب إدخال المثال الجاهز","Try the sample prompt","Hazır istemi dene"):tapText);
   }
  }
  function speak(){
   auto=false;
   requested=true;
   try{window.markTools.play?.(keys[part],steps[part])}finally{requested=false}
  }
  function move(i,j=0,read=voiced){
   auto=false;finished=false;part=i;sub=j;frame();
   if(read)speak();
  }
  function guided(key,el,all){
   const i=keys.indexOf(key);
   if(i<0||steps[i]!==el)return el;
   setSound(true);
   if(!requested){auto=all;part=i;sub=0;finished=false;frame()}
   return follow;
  }
  function progress(ratio){
   if(!auto||finished||pending)return;
   // Keep the final illustration on screen while Mark explains what to check.
   const position=part===2&&deck[part].length===2&&source&&deck[2][1]?.type==="check"?(ratio<.39?0:1):Math.floor(ratio*deck[part].length);
   const desired=Math.max(0,Math.min(deck[part].length-1,position));
   if(sub!==desired){sub=desired;frame()}
  }
  function mute(){auto=false;setSound(false)}
  function stop(){mute();window.markTools.changed?.()}
  sound.onclick=()=>{if(voiced)stop();else{if(finished)move(0);speak()}};
  $("tpReplay").onclick=()=>{if(finished)move(0,0,false);speak()};
  rails.forEach((b,i)=>b.onclick=()=>move(i));
  $("tpReset").onclick=()=>move(0);
  $("tpPrev").onclick=()=>{
   if(finished)move(2,deck[2].length-1);else if(sub)move(part,sub-1);else if(part)move(part-1,deck[part-1].length-1);
  };
  stage.onclick=e=>{
   if(pending||hit.contains(e.target))return;
   promptHint("",other.hidden?focusText:t("جرّب الخيار المحدّد بالأزرق","Try the option marked in blue","Mavi seçeneği dene"));stage.classList.remove("tpMiss");void stage.offsetWidth;stage.classList.add("tpMiss");
  };
  hit.onclick=()=>{
   if(finished){move(0);return}
   const watching=auto;
   if(sub+1<deck[part].length)move(part,sub+1,watching&&voiced);
   else if(part<2)move(part+1);
   else{finished=true;auto=false;frame()}
  };
  practice={guided,progress,mute};
  prepare();frame();
  if(pending)window.requestAnimationFrame(async()=>{
   if(!root.isConnected)return;
   await pictures(id);
   if(!root.isConnected)return;
   pending=false;prepare();frame();
   if(!ready(id))root.querySelector(".tpSafe").textContent=t("بعض الصور غير متاحة. أعد فتح الدرس مع اتصال بالإنترنت. ","Some images are unavailable. Reopen online. ","Bazı görseller yüklenemedi. Çevrimiçi tekrar aç. ")+safe;
  });
 }

 function show([id,name,category,run,url,goals,source]){
  title.textContent=name;
  const related=rows.filter(r=>r[2]===category&&r[0]!==id);
  const next=related.filter(r=>Boolean(r[6])===Boolean(source)).sort((a,b)=>Number(photoIds.has(a[0])!==photoIds.has(id))-Number(photoIds.has(b[0])!==photoIds.has(id))).slice(0,2);
  const visit=id==="bingvid"?t("دليل فيديو Bing الرسمي","Bing video guide","Bing video kılavuzu"):source?t("افتح "+name,"Open "+name,name+" sayfasını aç"):t("افتح المصدر الرسمي","Open official source","Resmî kaynağı aç");
  const how=requiresApp.has(id)?t("استخدم تطبيق الهاتف","Use the mobile app","Telefon uygulamasını kullan"):t("افتح من المتصفح","Use your browser","Tarayıcıda aç");
  const tip=t("استخدم ملفًا تجريبيًا بلا بيانات شخصية وراجع الرخصة قبل الاستخدام التجاري.","Try a file without personal data. Check the license before commercial use.","Kişisel veri içermeyen dosya kullan. Ticari kullanımdan önce lisansı incele.");
  box.innerHTML=`<div class="tdTrail"><a href="#tools">${icon("back")} ${toolsTitle}</a>${save(id)}</div>
  <div class="tdDetail">
   <article class="tdMain"><div class="tdIdentity">${badge(id)}<div><small>${groups[category][1]} · ${tag(id,category,run)}</small><h2>${goals[slot]}</h2></div></div>
   ${source?`<p class="tdTerms">${termsFor(id,category,run)}</p>`:special[id]?`<p class="tdTerms">${special[id]}</p>`:""}
   <button type="button" id="tdLesson">${symbol("playVoice")} ${speakSteps}</button>
   <section id="tpPractice" aria-label="${t("تدريب مصوّر","Visual practice","Görsel alıştırma")}"></section>
   <div class="tdExercise">${steps(current)}</div>
   ${source?`<p class="tdTerms tdPrivacy">${t("إذا طلبت الأداة دفعًا، توقّف. لا ترفع صورًا خاصة.","Stop if asked to pay. Keep private photos off these services.","Ödeme istenirse dur. Özel fotoğraf yükleme.")}</p>`:""}
   <div class="tdVisit"><a class="btn primary${id==="bingvid"?" tdSource":""}" href="${url}" rel="noreferrer">${visit} ${icon("external")}</a><bdi dir="ltr">${new URL(url).hostname}</bdi></div>
   ${storeLinks(id)}
   </article>
   <aside><h3>${icon("tools")} ${source?how:t("قبل ما تبدأ","Before you start","Başlamadan önce")}</h3>
   <p>${source?limits:price}</p>
   ${id==="bingvid"?`<p>${t("للفيديو استخدم تطبيق Bing من المتجر أسفل الدرس. قد يفتح المتصفح صفحة الصور.","For video, use the Bing app linked below the lesson. The browser may show images.","Video için dersin altındaki Bing uygulamasını kullan. Tarayıcı görselleri açabilir.")}</p>`:source?`<a class="tdSource" href="${source}" rel="noreferrer">${sourceTitle} ${icon("external")}</a>`:`<p>${tip}</p>`}
   ${parents[id]?`<p>${brandText(id)}</p>`:""}
   <button id="tdCopy" type="button">${icon("link")} ${t("نسخ رابط الشرح","Copy lesson link","Ders bağlantısını kopyala")}</button>
   <span id="tdCopied" role="status"></span></aside>
  </div>
  <h3 class="tdRelated">${t("جرّب بديلًا","Try an alternative","Alternatif dene")}</h3><div id="tdList">${next.map(row).join("")}</div>`;
  mountPractice(current);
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
  guided:(key,el,all)=>practice?.guided(key,el,all)||el,
  progress:ratio=>practice?.progress(ratio),
  mute:()=>practice?.mute(),
  entries:()=>current?Array.from(box.querySelectorAll(".tdStep"),el=>[el.dataset.part,el]):
    [[studio?"phoneIntro":cat==="All"?"toolIntro":"tool"+cat,box.querySelector(".tdHeading")],...visible.map(([id])=>["link"+id,$("td-"+id)])],
  sync:()=>{
   if(stateKey===location.hash)return;
   practice=undefined;
   stateKey=location.hash;current=idMap.get(stateKey.split("/")[1]);
   if(current)show(current);else finder();
  }
 };
 if(activeView==="tools")window.markTools.sync();
})();
