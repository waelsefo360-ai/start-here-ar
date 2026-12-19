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
  function align(el){
   const i=steps.indexOf(el);
   if(i<0)return;
   auto=false;
   if(part!==i||finished){part=i;sub=0;finished=false;frame()}
  }
  practice={guided,progress,mute,align};
  prepare();frame();
  if(pending)window.requestAnimationFrame(async()=>{
   if(!root.isConnected)return;
   await pictures(id);
   if(!root.isConnected)return;
   pending=false;prepare();frame();
   if(!ready(id))root.querySelector(".tpSafe").textContent=t("بعض الصور غير متاحة. أعد فتح الدرس مع اتصال بالإنترنت. ","Some images are unavailable. Reopen online. ","Bazı görseller yüklenemedi. Çevrimiçi tekrar aç. ")+safe;
  });
 }


 function stepInteraction([id,name]){
  const keys=lessonKeys(id);
  const exercise=box.querySelector(".tdExercise");
  for(const p of exercise.querySelectorAll(".tdStep p")){
   const k=p.parentElement.dataset.part, spoken=voice[k], visible=p.textContent;
   if(!spoken.endsWith(visible))continue;
   let at=spoken.slice(0,spoken.length-visible.length).trim().split(/\s+/).filter(Boolean).length;
   const tokens=visible.split(/(\s+)/).map(v=>{
    if(!v.trim())return document.createTextNode(v);
    const span=document.createElement('span');
    span.dataset.word=at++;span.textContent=v;return span;
   });
   p.replaceChildren(...tokens);
  }
  exercise.addEventListener("click",e=>{
   const token=e.target.closest("[data-word]");
   if(!token||!window.getSelection()?.isCollapsed)return;
   const section=token.closest(".tdStep");
   window.markTools.readHere?.(section.dataset.part,section,+token.dataset.word);
  });
  const test=document.createElement("section");
  test.className="mrRecall";
  const title=t("اختبر ترتيب الخطوات","Check the order","Adımları sırala");
  const again=t("أعد المحاولة","Try again","Tekrar dene");
  const next=t("السؤال التالي","Next question","Sonraki soru");
  const hear=t("اسمع التوضيح","Hear why","Açıklamayı dinle");
  const prompts=[
   t("من وين بتبدأ؟","Where do you start?","Nereden başlarsın?"),
   t("شو بتعمل بالخطوة الثانية؟","What do you do second?","İkinci adım hangisi?"),
   t("شو آخر خطوة بالدرس؟","How does the lesson finish?","Ders nasıl bitiyor?")
  ];
  test.innerHTML=`<button id="mr-quiz" type="button" aria-controls="mr-review" aria-expanded="false">${icon("idea")}<span>${title}</span><bdi>${name}</bdi></button><div id="mr-review" hidden></div>`;
  exercise.after(test);
  const start=$("mr-quiz"),review=$("mr-review");
  let turn=0,miss=false,first=0,picking=true;
  const silence=()=>{if(test.contains($("mr-note")))window.markTools.changed?.()};
  const focus=el=>{el.focus({preventScroll:true});el.scrollIntoView({block:"nearest",behavior:"instant"})};
  function draw(){
   silence();miss=false;picking=true;
   const order=[0,1,2];
   for(let j=2;j>0;j--){
    const pos=Math.floor(Math.random()*(j+1));[order[j],order[pos]]=[order[pos],order[j]];
   }
   review.innerHTML=`<div class="mrTask" tabindex="-1"><bdi dir="ltr">${turn+1} / 3</bdi><strong>${prompts[turn]}</strong></div>
    <div class="mrChoices">${order.map(i=>`<button type="button" data-pick="${i}"></button>`).join("")}</div>
    <div class="mrResult" role="status"></div><div class="mrAnswer"></div>
    <div class="mrQuizActions"><button type="button" id="mr-hint">${symbol('playVoice')}${t("تلميح من مارك","Mark’s hint","Mark’tan ipucu")}</button>
    <button type="button" id="mr-forward" hidden></button></div>`;
   const message=review.querySelector('.mrResult'),response=review.querySelector('.mrAnswer');
   const hint=$("mr-hint"),forward=$("mr-forward");
   const explain=()=>window.markTools.readHere?.(keys[turn],response);
   hint.onclick=()=>{if(picking)miss=true;explain()};
   for(const b of review.querySelectorAll("[data-pick]")){
    const i=Number(b.dataset.pick);
    b.textContent=voice[keys[i]];
    b.onclick=()=>{
     if(!picking||b.getAttribute("aria-disabled")==="true")return;
     if(i!==turn){
      miss=true;b.setAttribute("aria-disabled","true");
      message.textContent=i<turn?t("هالخطوة بتجي قبل. جرّب الخطوة اللي بعدها.","That comes earlier. Look for the next action.","Bu daha önce geliyor. Sonraki adımı ara."):t("لسّا بكير على هالخطوة. شو لازم تعمل قبلها؟","That comes later. What needs to happen first?","Bu daha sonra geliyor. Önce ne yapmalısın?");
      return;
     }
     const active=!$("spoken").hidden&&document.querySelector("#spoken audio")?.paused===false;
     silence();
     picking=false;if(!miss)first++;
     for(const item of review.querySelectorAll("[data-pick]"))item.hidden=true;
     message.textContent=turn===2?t("أنهيت الدرس. إجابات صحيحة بلا تلميح","Finished. Correct without hints","Bitti. İpucusuz doğru")+" · "+first+" / 3":t("صح، هي الخطوة المطلوبة.","Correct. That’s the right step.","Doğru, aradığımız adım bu.");
     response.textContent=voice[keys[turn]];
     hint.lastChild.textContent=hear;
     forward.hidden=false;forward.textContent=turn===2?again:next;
     if(active&&$("autoReact")?.checked)explain();

     focus(forward);
    };
   }
   forward.onclick=()=>{if(++turn===3){turn=0;first=0}draw()};
   focus(review.querySelector(".mrTask"));
  }
  start.onclick=()=>{
   const open=review.hidden;
   start.setAttribute("aria-expanded",String(open));review.hidden=!open;
   if(open){if(!review.childNodes.length)draw();else focus(review.querySelector(".mrTask"))}
   else silence();
  };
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
   <p class="mrTouch">${t("المس أي كلمة بالخطوات لتسمع من عندها. اضغط وجه مارك لتوقف أو تكمّل.","Tap a word below to listen from there. Tap Mark’s face to pause or resume.","Bir kelimeye dokunarak oradan dinle. Duraklatmak veya sürdürmek için Mark’ın yüzüne dokun.")}</p>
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
  mountPractice(current);stepInteraction(current);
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

 // Sparse TF-IDF nearest-neighbour retrieval. Exported with scikit-learn;
 // only authored examples are indexed. Nothing typed is logged or sent.
  const termIndex={"terms":[["1",6.1629],["1 5",6.5683],["2",6.5683],["2 1",6.5683],["3b",5.8752],["3b model",6.5683],["3b nesne",6.5683],["3b varlik",6.5683],["3d",5.4697],["3d asset",6.5683],["3d image",6.5683],["3d model",6.5683],["3d object",6.5683],["5",6.5683],["about",6.5683],["about local",6.5683],["account",6.5683],["accuracy",6.5683],["ace",6.5683],["ace step",6.5683],["acikla",6.5683],["add",6.5683],["add model",6.5683],["adimlarla",6.5683],["adimlarla resim",6.5683],["adobe",6.1629],["adobe firefly",6.1629],["ai",4.8636],["ai browser",6.5683],["ai cost",6.5683],["ai diffusion",6.5683],["ai edge",6.5683],["ai pricing",6.5683],["ai server",6.5683],["ai vibes",6.5683],["aider",6.5683],["akisi",6.5683],["akisi kur",6.5683],["albumunden",6.5683],["albumunden fotograf",6.5683],["aloud",6.5683],["altyazi",6.1629],["altyazi ekle",6.5683],["analizi",6.5683],["animate",5.1821],["animate clouds",6.5683],["animate drawing",6.5683],["animate photo",6.1629],["animate picture",6.5683],["animate still",6.5683],["animate your",6.5683],["animation",6.5683],["anla",6.5683],["anlat",6.5683],["anythingllm",6.5683],["api",6.1629],["api costs",6.5683],["api maliyetini",6.5683],["apple",5.8752],["apple cihazinda",6.5683],["apple devices",6.5683],["aranabilir",6.5683],["aranabilir yap",6.5683],["argos",6.5683],["argos translate",6.5683],["arka",5.3156],["arka plan",6.5683],["arka plani",6.1629],["arka planindan",6.5683],["arka planini",6.5683],["arka planlari",6.5683],["art",6.5683],["asistan",5.8752],["asistan akisi",6.5683],["asistan yap",6.5683],["ask",6.1629],["ask about",6.5683],["ask documents",6.5683],["asset",6.5683],["assistant",5.6521],["assistant your",6.5683],["audacity",6.5683],["audacity openvino",6.5683],["audio",6.1629],["audio noise",6.5683],["audio text",6.5683],["ayir",5.4697],["azalt",6.5683],["background",5.3156],["background removal",6.5683],["backgrounds",6.5683],["backgrounds batches",6.5683],["balance",6.5683],["batches",6.5683],["belge",6.5683],["belge icerigini",6.5683],["belgelerinle",6.5683],["belgelerinle sohbet",6.5683],["bg0",6.5683],["bilgisayarda",6.5683],["bilgisayarda yaziya",6.5683],["bing",6.1629],["bing image",6.5683],["bing video",6.5683],["browser",5.8752],["browser chat",6.5683],["browsery",6.5683],["browsery translator",6.5683],["build",6.1629],["build browser",6.5683],["build visual",6.5683],["bulutlari",6.5683],["bulutlari hareket",6.5683],["buyut",6.1629],["buyut hareketi",6.5683],["calculator",6.5683],["calistir",6.1629],["camera",6.1629],["camera background",6.5683],["camera motion",6.5683],["canlandir",5.6521],["caption",6.1629],["caption video",6.5683],["captioner",6.5683],["cevir",5.8752],["ceviri",5.8752],["ceviri hizmetini",6.5683],["cevrimdisi",6.1629],["cevrimdisi ceviri",6.5683],["cevrimdisi sohbet",6.5683],["character",5.8752],["character design",6.5683],["chat",5.1821],["chat files",6.5683],["chat offline",6.5683],["chat your",6.1629],["chatbot",6.5683],["chatgpt",6.5683],["chatgpt images",6.5683],["cihazinda",6.1629],["cihazinda gorsel",6.5683],["cihazinda model",6.5683],["cikar",6.5683],["ciz",5.8752],["cizime",6.5683],["cizime donustur",6.5683],["cizimi",5.8752],["cizimi canlandir",6.5683],["cizimi dene",6.5683],["cizimin",6.5683],["cizimin kismini",6.5683],["cizimini",6.5683],["cizimini canlandir",6.5683],["cizmek",6.5683],["clip",6.1629],["clip without",6.5683],["clouds",6.5683],["clouds photo",6.5683],["code",5.1821],["code assistant",6.5683],["code completions",6.5683],["code editor",6.5683],["code terminal",6.5683],["coding",6.1629],["cogvideox",6.5683],["comfyui",6.5683],["completions",6.5683],["compose",6.5683],["compose music",6.5683],["content",6.5683],["continue",6.5683],["cost",6.1629],["cost calculator",6.5683],["costs",6.5683],["course",6.5683],["cozunurlugu",6.5683],["cozunurlugu ikiye",6.5683],["cozunurluklu",6.5683],["cozunurluklu fotografi",6.5683],["cpp",6.5683],["crash",6.5683],["crash course",6.5683],["create",5.8752],["create assistant",6.5683],["create landscape",6.5683],["create video",6.5683],["creator",6.1629],["cut",6.5683],["cut out",6.5683],["cutout",6.5683],["data",6.1629],["data mining",6.5683],["data without",6.5683],["dene",5.8752],["depth",6.1629],["depth map",6.5683],["derinligini",6.5683],["derinligini tahmin",6.5683],["dersleri",6.5683],["describe",5.8752],["describe camera",6.5683],["describe image",6.5683],["describe photo",6.5683],["description",6.5683],["description into",6.5683],["design",5.8752],["design logo",6.5683],["design wallpaper",6.5683],["devices",6.5683],["dezgo",6.5683],["diffusion",6.5683],["dikey",6.1629],["dikey klip",6.5683],["dikey video",6.5683],["docling",6.5683],["document",6.1629],["document content",6.5683],["documents",6.5683],["doga",6.5683],["doga manzarasi",6.5683],["dogrulugunu",6.5683],["dogrulugunu olc",6.5683],["dok",6.1629],["donustur",6.1629],["dosyalarim",6.5683],["dosyalarim hakkinda",6.5683],["dosyasi",6.5683],["dosyasi calistir",6.5683],["double",6.5683],["double resolution",6.5683],["draft",6.5683],["draft note",6.5683],["draw",5.4697],["draw character",6.5683],["draw picture",6.5683],["draw things",6.5683],["draw without",6.1629],["drawing",6.1629],["dreamina",6.5683],["dusuk",6.5683],["dusuk cozunurluklu",6.5683],["duvar",6.5683],["duvar kagidi",6.5683],["duzelt",6.5683],["duzenle",5.8752],["edge",6.5683],["edge gallery",6.5683],["edit",6.5683],["edit code",6.5683],["editing",6.5683],["editor",6.5683],["editorde",6.5683],["editorde kodu",6.5683],["egit",6.1629],["ekle",6.1629],["enhance",6.5683],["enhance photo",6.5683],["erase",6.5683],["erase photo",6.5683],["estimate",5.8752],["estimate api",6.5683],["estimate cost",6.5683],["estimate image",6.5683],["et",5.6521],["ettir",6.5683],["explain",6.5683],["explain code",6.5683],["explore",6.5683],["explore data",6.5683],["extract",6.5683],["extract text",6.5683],["file",6.5683],["files",6.1629],["film",6.5683],["film scene",6.5683],["firefly",6.1629],["firefly video",6.5683],["fix",6.5683],["fix code",6.5683],["flow",6.5683],["folder",6.5683],["fotograf",6.1629],["fotograf buyut",6.5683],["fotograf canlandir",6.5683],["fotografi",5.4697],["fotografi acikla",6.5683],["fotografi hareketlendir",6.5683],["fotografi iyilestir",6.5683],["fotografi olustur",6.5683],["fotograftaki",6.5683],["fotograftaki yaziyi",6.5683],["fotograftan",6.1629],["fotograftan 3b",6.5683],["fotograftan video",6.5683],["gallery",6.5683],["gelistir",6.5683],["gemini",6.5683],["generate",5.0643],["generate 3d",6.5683],["generate apple",6.5683],["generate image",6.1629],["generate instrumental",6.5683],["generate music",6.5683],["generate video",6.5683],["generate visual",6.5683],["get",6.5683],["get code",6.5683],["google",5.6521],["google ai",6.5683],["google flow",6.5683],["google ml",6.5683],["google photos",6.5683],["gorsel",5.1821],["gorsel adimlarla",6.5683],["gorsel asistan",6.5683],["gorsel olustur",6.1629],["gorsel uret",6.1629],["gorselden",6.5683],["gorselden yazi",6.5683],["gorseli",6.5683],["gorseli sozcuklerle",6.5683],["goruntu",6.5683],["goruntu derinligini",6.5683],["gpt4all",6.5683],["gurultusunu",6.5683],["gurultusunu azalt",6.5683],["hakkinda",6.5683],["hakkinda soru",6.5683],["hareket",6.5683],["hareket ettir",6.5683],["hareketi",6.1629],["hareketi tarif",6.5683],["hareketi yumusat",6.5683],["hareketlendir",6.1629],["hesapla",6.5683],["hesapsiz",6.5683],["hesapsiz gorsel",6.5683],["hizmetini",6.5683],["hizmetini kur",6.5683],["host",6.5683],["host your",6.5683],["icerigini",6.5683],["icerigini duzenle",6.5683],["icon",6.1629],["ikiye",6.5683],["ikiye katla",6.5683],["illustrate",6.5683],["illustrate original",6.5683],["image",4.5534],["image caption",6.5683],["image captioner",6.5683],["image chat",6.5683],["image creator",6.5683],["image depth",6.5683],["image no",6.5683],["image text",6.1629],["image upscaler",6.5683],["image video",6.5683],["images",6.5683],["instrumental",6.5683],["instrumental music",6.5683],["interview",6.5683],["interview locally",6.5683],["into",5.8752],["into art",6.5683],["into speech",6.5683],["into video",6.5683],["isolate",6.5683],["isolate one",6.5683],["istemlerini",6.5683],["istemlerini duzenle",6.5683],["iyilestir",6.5683],["izle",6.5683],["jan",6.5683],["javascript",6.5683],["javascript ai",6.5683],["js",6.5683],["kagidi",6.5683],["kagidi tasarla",6.5683],["kaldir",6.1629],["kamera",6.1629],["kamera arka",6.5683],["kamera hareketi",6.5683],["karakter",6.1629],["karakter ciz",6.5683],["karakter cizimi",6.5683],["katla",6.5683],["kaydini",6.1629],["kaydini metne",6.5683],["kaydini yaziya",6.5683],["kayit",6.1629],["kayit gurultusunu",6.5683],["kayit olmadan",6.5683],["kdenlive",6.5683],["kendi",6.5683],["kendi ceviri",6.5683],["kes",6.5683],["kisa",6.5683],["kisa sahne",6.5683],["kisiyi",6.5683],["kisiyi video",6.5683],["kismini",6.5683],["kismini yenile",6.5683],["klasore",6.5683],["klasore soru",6.5683],["klip",6.1629],["klip dene",6.5683],["klip uret",6.5683],["kod",5.6521],["kod duzelt",6.5683],["kod duzenle",6.5683],["kod tamamlama",6.5683],["kod yaz",6.5683],["kodsuz",6.1629],["kodsuz model",6.5683],["kodsuz veri",6.5683],["kodu",6.5683],["kodu anla",6.5683],["krediyle",6.5683],["krediyle dene",6.5683],["krita",6.5683],["krita ai",6.5683],["kur",6.1629],["landscape",6.5683],["langflow",6.5683],["learn",6.1629],["learning",6.1629],["leonardo",6.5683],["leonardo ai",6.5683],["library",6.1629],["libretranslate",6.5683],["llama",6.5683],["llama cpp",6.5683],["llm",6.5683],["local",5.4697],["local ai",6.5683],["local chat",6.5683],["local folder",6.5683],["local llm",6.5683],["local model",6.5683],["localai",6.5683],["locally",6.1629],["logo",5.8752],["logo ciz",6.5683],["logo icon",6.5683],["low",6.5683],["low resolution",6.5683],["ltx",6.5683],["ltx video",6.5683],["machine",5.6521],["machine learning",6.1629],["make",5.0643],["make 3d",6.5683],["make image",6.5683],["make movie",6.5683],["make photo",6.5683],["make product",6.5683],["make scan",6.5683],["make vertical",6.5683],["make video",6.5683],["makine",6.1629],["makine ogrenmesi",6.1629],["maliyet",6.5683],["maliyet hesapla",6.5683],["maliyetini",6.5683],["maliyetini tahmin",6.5683],["manzarasi",6.5683],["manzarasi olustur",6.5683],["map",6.5683],["measure",6.5683],["measure model",6.5683],["meta",6.5683],["meta ai",6.5683],["metin",5.8752],["metin ceviri",6.5683],["metin cikar",6.5683],["metinden",5.4697],["metinden gorsel",6.5683],["metinden sahne",6.5683],["metinden video",5.8752],["metne",6.5683],["metne cevir",6.5683],["metni",6.1629],["metni sese",6.5683],["metni seslendir",6.5683],["mining",6.5683],["ml",6.5683],["ml crash",6.5683],["model",4.3711],["model accuracy",6.5683],["model calistir",6.5683],["model dogrulugunu",6.5683],["model dosyasi",6.5683],["model egit",6.1629],["model ekle",6.5683],["model file",6.5683],["model ogrenmesini",6.5683],["model page",6.5683],["model sunucusu",6.5683],["model your",6.5683],["models",6.5683],["models learn",6.5683],["motion",6.1629],["movie",6.5683],["music",5.6521],["muzik",6.1629],["muzik uret",6.5683],["muzik yap",6.5683],["muzikten",6.5683],["muzikten ayir",6.5683],["nesne",6.5683],["nesneyi",6.1629],["nesneyi ayir",6.5683],["nesneyi kes",6.5683],["netlestir",6.5683],["no",6.5683],["no signup",6.5683],["noise",5.8752],["note",6.5683],["note locally",6.5683],["object",5.6521],["object cutout",6.5683],["object photo",6.5683],["ocr",6.1629],["ocrmypdf",6.5683],["offline",6.1629],["ogrenmesi",6.1629],["ogrenmesi dersleri",6.5683],["ogrenmesini",6.5683],["ogrenmesini izle",6.5683],["oku",6.5683],["olc",6.5683],["ollama",6.5683],["olmadan",6.5683],["olmadan ciz",6.5683],["olustur",5.1821],["one",6.1629],["one object",6.5683],["one time",6.5683],["openvino",6.5683],["orange",6.5683],["orange data",6.5683],["organize",6.1629],["organize document",6.5683],["organize reusable",6.5683],["original",6.5683],["original character",6.5683],["out",6.5683],["out object",6.5683],["own",6.5683],["own translator",6.5683],["ozgun",6.5683],["ozgun karakter",6.5683],["paddleocr",6.5683],["page",6.5683],["paragraf",6.5683],["paragraf cevir",6.5683],["paragraph",6.5683],["paylasmadan",6.5683],["paylasmadan klip",6.5683],["person",6.5683],["person video",6.5683],["photo",4.6224],["photo animation",6.5683],["photo background",6.5683],["photo into",6.5683],["photo quality",6.5683],["photo your",6.5683],["photos",6.1629],["picture",6.1629],["piper",6.5683],["pixverse",6.5683],["plan",6.5683],["plan kaldir",6.5683],["plani",6.1629],["plani sil",6.1629],["planindan",6.5683],["planindan ayir",6.5683],["planini",6.5683],["planini ayir",6.5683],["planlari",6.5683],["planlari toplu",6.5683],["playground",6.5683],["posting",6.5683],["practice",6.5683],["practice icon",6.5683],["pricing",6.5683],["product",6.1629],["product photo",6.1629],["programlama",6.5683],["prompt",6.5683],["prompt library",6.5683],["prompts",6.5683],["quality",6.5683],["read",6.1629],["read text",6.1629],["recording",5.8752],["recording noise",6.5683],["recraft",6.5683],["reduce",6.5683],["reduce recording",6.5683],["reels",6.5683],["rembg",6.5683],["removal",6.5683],["remove",5.3156],["remove background",6.1629],["remove backgrounds",6.5683],["remove camera",6.5683],["remove noise",6.5683],["remove vocals",6.5683],["remover",6.5683],["repaint",6.5683],["repaint selection",6.5683],["resim",5.6521],["resim cizmek",6.5683],["resim netlestir",6.5683],["resim uret",6.5683],["resimden",6.1629],["resimden metin",6.5683],["resimden video",6.5683],["resmi",6.1629],["resmi canlandir",6.5683],["resmi hareketlendir",6.5683],["resolution",6.1629],["resolution photo",6.5683],["restore",6.5683],["restore low",6.5683],["reusable",6.5683],["reusable prompts",6.5683],["roportaji",6.5683],["roportaji bilgisayarda",6.5683],["run",5.8752],["run local",6.5683],["run model",6.1629],["runway",6.5683],["rvm",6.5683],["rvm web",6.5683],["sabit",6.5683],["sabit resmi",6.5683],["sahne",6.1629],["sahne olustur",6.5683],["sahne uret",6.5683],["sayfaya",6.5683],["sayfaya model",6.5683],["scan",5.8752],["scan document",6.5683],["scan searchable",6.5683],["scene",6.1629],["scene text",6.5683],["scikit",6.5683],["scikit learn",6.5683],["scribe",6.5683],["scribe ocr",6.5683],["sdk",6.5683],["searchable",6.5683],["see",6.5683],["see models",6.5683],["seferlik",6.5683],["seferlik krediyle",6.5683],["selection",6.5683],["separate",6.1629],["separate person",6.5683],["separate vocals",6.5683],["separation",6.5683],["server",6.5683],["ses",5.6521],["ses kaydini",6.1629],["ses temizle",6.5683],["sese",6.5683],["sese donustur",6.5683],["sesi",6.5683],["sesi yaziya",6.5683],["seslendir",6.5683],["short",6.5683],["short scene",6.5683],["shot",6.5683],["signing",6.5683],["signing up",6.5683],["signup",6.5683],["sil",6.1629],["simge",6.5683],["simge cizimi",6.5683],["sketch",6.5683],["sketch practice",6.5683],["smooth",6.5683],["smooth motion",6.5683],["sohbet",5.4697],["sohbet et",6.5683],["sohbet gelistir",6.5683],["sohbette",6.5683],["sohbette gorsel",6.5683],["sor",6.5683],["soru",6.1629],["soru sor",6.5683],["sozcuklerle",6.5683],["sozcuklerle anlat",6.5683],["speech",5.8752],["speech text",6.5683],["step",6.5683],["step 1",6.5683],["steps",6.5683],["still",6.5683],["still image",6.5683],["studio",6.5683],["studio shot",6.5683],["study",6.5683],["study machine",6.5683],["subtitles",6.5683],["sunucusu",6.5683],["tabby",6.5683],["tahmin",6.1629],["tahmin et",6.1629],["tamamlama",6.5683],["taramadan",6.5683],["taramadan metin",6.5683],["taramayi",6.5683],["taramayi aranabilir",6.5683],["tarayicida",5.8752],["tarayicida sohbet",6.1629],["tarayicida yapay",6.5683],["tarif",6.5683],["tarif et",6.5683],["tarifi",6.5683],["tarifi cizime",6.5683],["tariften",6.5683],["tariften muzik",6.5683],["tasarla",6.5683],["taslak",6.5683],["taslak yaz",6.5683],["teach",6.5683],["teach ai",6.5683],["teachable",6.5683],["teachable machine",6.5683],["tek",5.8752],["tek fotograftan",6.5683],["tek nesneyi",6.5683],["tek seferlik",6.5683],["telefon",6.5683],["telefon duvar",6.5683],["telefonda",6.5683],["telefonda sohbet",6.5683],["telefonunda",6.5683],["telefonunda asistan",6.5683],["temizle",6.5683],["tensorflow",6.5683],["tensorflow playground",6.5683],["terminal",6.5683],["terminalde",6.5683],["terminalde kod",6.5683],["text",4.5534],["text aloud",6.5683],["text into",6.5683],["text photos",6.5683],["text scan",6.5683],["text speech",6.5683],["text video",6.5683],["things",6.5683],["time",6.5683],["time balance",6.5683],["toplu",6.5683],["toplu kaldir",6.5683],["train",6.1629],["train model",6.5683],["train without",6.5683],["transcribe",5.8752],["transcribe interview",6.5683],["transcribe recording",6.1629],["transformers",6.5683],["transformers js",6.5683],["translate",5.6521],["translate offline",6.5683],["translate paragraph",6.5683],["translate text",6.5683],["translation",6.5683],["translator",6.1629],["transparent",6.5683],["transparent background",6.5683],["trellis",6.5683],["triposr",6.5683],["try",6.1629],["try clip",6.5683],["try short",6.5683],["turn",5.8752],["turn description",6.5683],["turn photo",6.5683],["turn text",6.5683],["ultimate",6.5683],["ultimate vocal",6.5683],["up",6.5683],["upscale",6.1629],["upscale image",6.5683],["upscale smooth",6.5683],["upscaler",6.5683],["upscayl",6.5683],["uret",5.0643],["urun",6.1629],["urun fotografi",6.1629],["use",6.5683],["use one",6.5683],["uyeliksiz",6.5683],["uyeliksiz resim",6.5683],["varlik",6.5683],["varlik olustur",6.5683],["venice",6.5683],["veri",6.5683],["veri analizi",6.5683],["vertical",6.1629],["vertical clip",6.5683],["vertical video",6.5683],["vibes",6.5683],["video",4.0034],["video altyazi",6.5683],["video arka",6.5683],["video background",6.5683],["video creator",6.5683],["video editing",6.5683],["video olustur",6.5683],["video subtitles",6.5683],["video text",6.1629],["video uret",6.1629],["video yap",6.5683],["video2x",6.5683],["videoya",6.5683],["videoya altyazi",6.5683],["videoyu",6.5683],["videoyu buyut",6.5683],["visual",6.1629],["visual assistant",6.5683],["visual steps",6.5683],["vocal",6.1629],["vocal remover",6.5683],["vocal separation",6.5683],["vocals",6.1629],["vocals music",6.5683],["vokal",6.5683],["vokal ayir",6.5683],["vokali",6.5683],["vokali muzikten",6.5683],["wallpaper",6.5683],["wan",6.5683],["wan 2",6.5683],["web",6.1629],["webgpu",6.5683],["webgpu video",6.5683],["webllm",6.1629],["webllm chat",6.5683],["webllm sdk",6.5683],["whisper",6.1629],["whisper web",6.5683],["without",5.4697],["without account",6.5683],["without code",6.5683],["without coding",6.5683],["without posting",6.5683],["without signing",6.5683],["write",6.5683],["write code",6.5683],["yap",5.6521],["yapay",6.5683],["yapay zeka",6.5683],["yaz",6.1629],["yazi",6.5683],["yazidan",6.5683],["yazidan ses",6.5683],["yaziya",5.8752],["yaziya cevir",6.5683],["yaziya dok",6.1629],["yaziyi",6.5683],["yaziyi oku",6.5683],["yenile",6.5683],["yerel",5.6521],["yerel klasore",6.5683],["yerel model",6.1629],["yerel taslak",6.5683],["your",5.1821],["your browser",6.5683],["your drawing",6.5683],["your files",6.5683],["your library",6.5683],["your machine",6.5683],["your own",6.5683],["yumusat",6.5683],["zeka",6.5683],["ابعاد",6.1629],["اتصال",6.5683],["اجهزه",6.5683],["اجهزه apple",6.5683],["اختبار",6.5683],["اختبار دقه",6.5683],["اخطاء",6.5683],["اخطاء كود",6.5683],["ارسم",5.8752],["ارسم ايقونه",6.5683],["ارسم شخصيه",6.5683],["ارسم صوره",6.5683],["ازاله",5.6521],["ازاله خلفيات",6.5683],["ازاله خلفيه",6.1629],["ازاله ضوضاء",6.5683],["استخراج",6.1629],["استخراج نص",6.1629],["اسيله",6.5683],["اسيله مجلد",6.5683],["اصل",6.5683],["اصل ثلاثي",6.5683],["اصنع",6.1629],["اصنع فيديو",6.5683],["اصنع مساعد",6.5683],["اضافه",6.5683],["اضافه نموذج",6.5683],["اعلم",6.5683],["اعلم نموذج",6.5683],["اغنيه",6.5683],["اقتراح",6.5683],["اقتراح تكمله",6.5683],["اقرا",6.5683],["اقرا ورقه",6.5683],["اقص",6.5683],["اقص شخص",6.5683],["اكتب",6.1629],["اكتب كلام",6.5683],["اكتب كود",6.5683],["اكتبلي",6.1629],["اكتبلي كود",6.5683],["اكتبلي وصف",6.5683],["النص",6.1629],["النص بصوت",6.5683],["النص صوت",6.5683],["اله",6.1629],["امسح",6.5683],["امسح خلفيه",6.5683],["انتاج",6.5683],["انتاج فيديو",6.5683],["انترنت",6.1629],["انجليزي",6.5683],["انشاء",6.1629],["انشاء فيديو",6.5683],["انشاء مساعد",6.5683],["ايقونه",6.1629],["باستوديو",6.5683],["بالكلمات",6.5683],["بتطبيقي",6.5683],["بحث",6.5683],["بحث في",6.5683],["برصيد",6.5683],["برصيد لمره",6.5683],["برمجه",5.4697],["برمجه تطبيق",6.5683],["برمجه محادثه",6.5683],["برنامج",6.5683],["بصريا",6.5683],["بصوت",6.5683],["بلا",5.1821],["بلا اتصال",6.5683],["بلا انترنت",6.5683],["بلا برمجه",6.5683],["بلا تسجيل",6.1629],["بلا كود",6.5683],["بلا نشر",6.5683],["بمراحل",6.5683],["بمراحل مرييه",6.5683],["بناء",6.5683],["بناء بوت",6.5683],["بوت",6.5683],["بومك",6.5683],["بيانات",6.5683],["بيانات بلا",6.5683],["تاليف",6.5683],["تاليف اغنيه",6.5683],["تتحرك",6.5683],["تجربه",5.8752],["تجربه برصيد",6.5683],["تجربه رسم",6.5683],["تجربه مشهد",6.5683],["تحريك",5.3156],["تحريك رسم",6.5683],["تحريك رسمه",6.5683],["تحريك صوره",5.8752],["تحريك غيوم",6.5683],["تحسين",5.8752],["تحسين دقه",6.1629],["تحسين صور",6.5683],["تحليل",6.5683],["تحليل بيانات",6.5683],["تحويل",5.0643],["تحويل النص",6.5683],["تحويل صوت",6.1629],["تحويل صور",6.5683],["تحويل صوره",6.5683],["تحويل كتابه",6.5683],["تحويل نص",6.5683],["تحويل وصف",6.5683],["تدريب",6.1629],["تدريب نموذج",6.1629],["ترجم",6.5683],["ترجم نص",6.5683],["ترجمه",5.1821],["ترجمه بلا",6.5683],["ترجمه جمله",6.5683],["ترجمه خاصه",6.5683],["ترجمه فقره",6.1629],["ترجمه فيديو",6.1629],["تركي",6.5683],["تركي عربي",6.5683],["تركيب",6.5683],["تركيب مساعد",6.5683],["تسجيل",5.0643],["تسجيل دخول",6.5683],["تسجيل صوتي",6.1629],["تسجيل لكتابه",6.5683],["تشغيل",5.6521],["تشغيل موديل",6.5683],["تشغيل نموذج",5.8752],["تصحيح",6.5683],["تصحيح اخطاء",6.5683],["تصميم",5.8752],["تصميم 3d",6.5683],["تصميم خلفيه",6.5683],["تصميم فيديو",6.5683],["تصوير",6.5683],["تصوير مشهد",6.5683],["تطبيق",5.8752],["تطبيقات",6.5683],["تطوير",6.5683],["تطوير برنامج",6.5683],["تعديل",5.8752],["تعديل جزء",6.5683],["تعديل كود",6.5683],["تعديل مشروع",6.5683],["تعليم",6.5683],["تعليم ذكاء",6.5683],["تفاعليه",6.5683],["تفاعليه في",6.5683],["تفريغ",5.8752],["تفريغ تسجيل",6.1629],["تفريغ مقابله",6.5683],["تقدير",6.5683],["تقدير تكلفه",6.5683],["تكبير",6.1629],["تكبير صوره",6.1629],["تكلفه",5.8752],["تكلفه تطبيق",6.5683],["تكلفه ذكاء",6.5683],["تكلفه ربط",6.5683],["تكمله",6.5683],["تكمله للكود",6.5683],["تمييز",6.5683],["تمييز قريب",6.5683],["تنظيف",6.1629],["تنظيف صوت",6.5683],["تنظيف ضجيج",6.5683],["تنظيم",6.1629],["تنظيم طلباتك",6.5683],["تنظيم محتوي",6.5683],["توليد",4.9589],["توليد اصل",6.5683],["توليد صوت",6.5683],["توليد صور",6.1629],["توليد فيديو",6.1629],["توليد فيديوهات",6.5683],["توليد لحن",6.1629],["ثابته",6.1629],["ثلاثي",6.1629],["ثلاثي ابعاد",6.1629],["جزء",6.5683],["جزء رسمه",6.5683],["جمله",6.5683],["جهازك",6.5683],["حذف",6.5683],["حذف خلفيه",6.5683],["حرك",5.8752],["حرك رسمه",6.5683],["حرك صور",6.5683],["حرك صوره",6.5683],["حركلي",6.5683],["حركلي صوره",6.5683],["حركه",6.1629],["حركه كاميرا",6.5683],["حساب",6.1629],["حساب كلفه",6.5683],["حول",5.3156],["حول تسجيل",6.5683],["حول صوت",6.5683],["حول صوره",5.8752],["حول نص",6.5683],["خادم",6.5683],["خادم نماذج",6.5683],["خاص",6.5683],["خاصه",6.5683],["خدمه",6.5683],["خدمه ترجمه",6.5683],["خلفيات",6.5683],["خلفيات دفعه",6.5683],["خلفيه",4.8636],["خلفيه شفافه",6.5683],["خلفيه صوره",5.8752],["خلفيه فيديو",6.5683],["خلفيه كاميرا",6.5683],["خلفيه للهاتف",6.5683],["خيالك",6.5683],["خياليه",6.5683],["داخل",5.6521],["داخل متصفح",6.1629],["داخل محرر",6.5683],["داخل موقع",6.5683],["دخول",6.5683],["دردشه",6.5683],["دروس",6.5683],["دروس تفاعليه",6.5683],["دفعه",6.5683],["دفعه واحده",6.5683],["دقه",5.6521],["دقه صور",6.5683],["دقه صوره",6.5683],["دقه نموذج",6.5683],["دقه وسلاسه",6.5683],["دمج",6.5683],["دمج نموذج",6.5683],["ذكاء",5.1821],["ذكاء انترنت",6.5683],["ذكاء داخل",6.5683],["ذكاء للمتصفح",6.5683],["ذكي",6.5683],["ربط",6.1629],["ربط تطبيق",6.5683],["ربط تطبيقات",6.5683],["رسم",4.9589],["رسم ايقونه",6.5683],["رسم بلا",6.5683],["رسم تسجيل",6.5683],["رسم شخصيه",6.1629],["رسم صوره",6.5683],["رسم مشهد",6.5683],["رسم وصف",6.5683],["رسمه",5.6521],["روبوت",6.5683],["ريلز",6.5683],["زياده",6.5683],["زياده دقه",6.5683],["سوال",6.5683],["سوال ملفات",6.5683],["شات",6.1629],["شات محلي",6.5683],["شات ملف",6.5683],["شخص",6.1629],["شخص خلفيه",6.5683],["شخص صوره",6.5683],["شخصيه",5.6521],["شخصيه خيالك",6.5683],["شخصيه خياليه",6.5683],["شخصيه كرتون",6.5683],["شعار",6.5683],["شفافه",6.5683],["شيل",6.5683],["شيل خلفيه",6.5683],["صمم",6.1629],["صمم شعار",6.5683],["صمم صوره",6.5683],["صمملي",6.5683],["صمملي صوره",6.5683],["صوت",4.6224],["صوت لكتابه",6.5683],["صوت لنص",6.5683],["صوت مغني",6.5683],["صوت نص",6.1629],["صوت يقرا",6.5683],["صوتي",6.1629],["صور",4.7766],["صور بالكلمات",6.5683],["صور بمراحل",6.5683],["صور حساب",6.5683],["صور فيديو",6.5683],["صور قديمه",6.5683],["صوره",3.6239],["صوره بلا",6.5683],["صوره بومك",6.5683],["صوره تتحرك",6.5683],["صوره ثابته",6.1629],["صوره فيديو",6.5683],["صوره قديمه",6.5683],["صوره لفيديو",6.1629],["صوره لكتابه",6.5683],["صوره للضعف",6.5683],["صوره مجسم",6.5683],["صوره محادثه",6.5683],["صوره منتج",5.8752],["صوره نص",6.1629],["صوره واحده",6.5683],["صوره وصف",6.5683],["ضجيج",6.1629],["ضجيج تسجيل",6.5683],["ضجيج صوت",6.5683],["ضوضاء",6.5683],["ضوضاء تسجيل",6.5683],["ضويي",6.5683],["طبيعي",6.5683],["طرفيه",6.5683],["طلباتك",6.5683],["طلباتك مفضله",6.5683],["طولي",6.5683],["عربي",6.5683],["عربي انجليزي",6.5683],["عزل",6.1629],["عزل خلفيه",6.5683],["عزل صوت",6.5683],["عمل",6.1629],["عمل صور",6.5683],["عمل فيديو",6.5683],["عمودي",5.8752],["عمودي للهاتف",6.5683],["عنصر",6.1629],["عنصر صوره",6.1629],["غناء",6.1629],["غناء موسيقي",6.5683],["غيوم",6.5683],["غيوم في",6.5683],["فصل",5.8752],["فصل شخص",6.5683],["فصل غناء",6.5683],["فصل موسيقي",6.5683],["فقره",6.1629],["فقره تركي",6.5683],["فقره في",6.5683],["فهم",6.1629],["فهم كود",6.5683],["فهم يتعلم",6.5683],["في",5.4697],["في اله",6.5683],["في صور",6.5683],["في صوره",6.5683],["في متصفح",6.5683],["في ملف",6.5683],["فيديو",4.126],["فيديو صور",6.5683],["فيديو صوره",6.5683],["فيديو طولي",6.5683],["فيديو عمودي",6.1629],["فيديو قصير",6.5683],["فيديو كتابه",6.5683],["فيديو نص",6.1629],["فيديو وصف",6.1629],["فيديوهات",6.5683],["فيلم",6.5683],["قديمه",6.1629],["قراءه",6.1629],["قراءه النص",6.5683],["قراءه نصوص",6.5683],["قريب",6.5683],["قريب والبعيد",6.5683],["قص",5.8752],["قص خلفيه",6.5683],["قص عنصر",6.1629],["قصير",5.8752],["قصير بلا",6.5683],["قصير عمودي",6.5683],["كاميرا",6.1629],["كاميرا وصف",6.5683],["كبر",6.5683],["كبر صوره",6.5683],["كتابه",5.3156],["كتابه ترجمه",6.5683],["كتابه فيديو",6.5683],["كتابه كود",6.5683],["كتابه لصوت",6.5683],["كتابه مسوده",6.5683],["كرتون",6.5683],["كلام",6.1629],["كلام صوت",6.5683],["كلفه",6.5683],["كم",6.5683],["كم يكلف",6.5683],["كمبيوتر",6.1629],["كود",5.1821],["كود داخل",6.5683],["لتطبيقك",6.5683],["لحن",6.1629],["لحن وصف",6.5683],["لصفحه",6.5683],["لصفحه ويب",6.5683],["لصوت",6.5683],["لصوره",6.5683],["لفيديو",6.1629],["لكتابه",5.8752],["للاعلان",6.5683],["للضعف",6.5683],["للكود",6.5683],["للمتصفح",6.5683],["للهاتف",6.1629],["لمره",6.5683],["لمره واحده",6.5683],["لنص",6.5683],["لوجو",6.5683],["لوغو",6.5683],["متصفح",5.8752],["مجسم",5.8752],["مجسم ثلاثي",6.5683],["مجسم صوره",6.5683],["مجلد",6.5683],["مجلد خاص",6.5683],["محادثه",5.6521],["محادثه بلا",6.5683],["محادثه داخل",6.1629],["محتوي",6.5683],["محتوي مستندات",6.5683],["محرر",6.5683],["محلي",5.8752],["محليا",6.5683],["مرييه",6.5683],["مساعد",5.1821],["مساعد برمجه",6.5683],["مساعد بصريا",6.5683],["مساعد ذكي",6.5683],["مساعد يعتمد",6.5683],["مساعد يقرا",6.5683],["مستندات",6.5683],["مسح",6.5683],["مسح ضويي",6.5683],["مسوده",6.5683],["مسوده محليا",6.5683],["مشروع",6.5683],["مشروع طرفيه",6.5683],["مشهد",5.6521],["مشهد طبيعي",6.5683],["مشهد قصير",6.1629],["مشهد نص",6.5683],["مصور",6.5683],["مغني",6.5683],["مفضله",6.5683],["مقابله",6.5683],["مقابله كمبيوتر",6.5683],["مقطع",6.5683],["مقطع فيديو",6.5683],["مكتبه",6.5683],["مكتبه ذكاء",6.5683],["ملف",5.8752],["ملف مصور",6.5683],["ملفات",6.5683],["ملفاتك",6.5683],["ملفاتي",6.5683],["منتج",5.8752],["منتج باستوديو",6.5683],["منتج للاعلان",6.5683],["موديل",6.5683],["موديل محلي",6.5683],["موسيقي",5.8752],["موسيقي غناء",6.5683],["موقع",6.5683],["مونتاج",6.5683],["نشر",6.5683],["نص",4.6965],["نص صوت",6.1629],["نص صوره",6.5683],["نص مسح",6.5683],["نصوص",6.5683],["نصوص في",6.5683],["نماذج",6.5683],["نماذج لتطبيقك",6.5683],["نموذج",4.7766],["نموذج بتطبيقي",6.5683],["نموذج برمجه",6.5683],["نموذج بلا",6.5683],["نموذج جهازك",6.5683],["نموذج كمبيوتر",6.5683],["نموذج لصفحه",6.5683],["نموذج محلي",6.5683],["نموذج ملف",6.5683],["واحده",5.8752],["والبعيد",6.5683],["ورقه",6.5683],["وسلاسه",6.5683],["وسلاسه حركه",6.5683],["وصف",4.8636],["وصف اجهزه",6.5683],["وصف رسمه",6.5683],["وصف صور",6.5683],["وصف صوره",6.5683],["وصف لصوره",6.5683],["وضوح",6.5683],["وضوح صوره",6.5683],["ولد",6.5683],["ولد صوره",6.5683],["ويب",6.5683],["يتعلم",6.5683],["يتعلم نموذج",6.5683],["يعتمد",6.5683],["يعتمد ملفاتك",6.5683],["يعمل",6.5683],["يعمل ذكاء",6.5683],["يقرا",6.1629],["يقرا كلام",6.5683],["يقرا ملفاتي",6.5683],["يكلف",6.5683],["يكلف ربط",6.5683]],"rows":[["chatgpt gemini",[891,894,1173,1188,1371]],["chatgpt gemini",[1126,1131,1173,1186,1349]],["chatgpt gemini",[1167,1205,1206]],["chatgpt gemini",[1173,1379,1380]],["chatgpt gemini",[1054,1057,1167]],["chatgpt gemini",[1158,1159,1173]],["chatgpt gemini",[297,300,348,355,749]],["chatgpt gemini",[232,234,569]],["chatgpt gemini",[451,455,562]],["chatgpt gemini",[312,316,476,477,794]],["chatgpt gemini",[153,613,614]],["chatgpt gemini",[312,315,535]],["dezgo venice",[952,956,1006,1173,1174]],["dezgo venice",[1006,1007,1105,1126,1129]],["dezgo venice",[1078,1167,1170]],["dezgo venice",[297,300,348,354,515,516,678]],["dezgo venice",[16,232,236,849,850]],["dezgo venice",[613,799,800]],["dezgo venice",[312,335,336]],["firepic recraft",[1173,1185,1283,1339,1341]],["firepic recraft",[1155,1157,1173,1185,1339]],["firepic recraft",[562,587,588]],["firepic recraft",[675,703,704]],["firepic recraft",[284,795,796]],["recraft",[1292]],["recraft",[1151,1155,1156]],["recraft",[891,892,938]],["recraft",[1291]],["recraft",[343,442,444]],["recraft",[205,206,442]],["recraft",[143,442,443]],["leo",[1126,1130,1147]],["leo",[1147,1150,1265]],["leo",[891,893,1100,1147,1149]],["leo",[130,232,233]],["leo",[130,131,205]],["leo",[146,383,385]],["bg0 rembg",[1093,1153,1154]],["bg0 rembg",[1068,1069,1093,1095,1173]],["bg0 rembg",[895,897,1093,1095,1173]],["bg0 rembg",[1093,1249,1250]],["bg0 rembg",[1093,1094,1152]],["bg0 rembg",[929,930,1093]],["bg0 rembg",[88,604,605]],["bg0 rembg",[88,257,258,562,564]],["bg0 rembg",[88,775,776]],["bg0 rembg",[65,67,574,575,679]],["bg0 rembg",[65,66,379,572,573]],["cutout",[1173,1210,1211,1249,1251]],["cutout",[917,918,1144,1146,1173]],["cutout",[187,188,520,547,548]],["cutout",[396,511,513]],["upscale upscayl",[1173,1257,1258]],["upscale upscayl",[979,980,1111,1112,1167]],["upscale upscayl",[1111,1113,1137,1138,1173]],["upscale upscayl",[1173,1179,1243,1377,1378]],["upscale upscayl",[1038,1039,1173]],["upscale upscayl",[348,789,790]],["upscale upscayl",[255,256,562,566,593]],["upscale upscayl",[514,613,615]],["upscale upscayl",[113,281,282]],["caption",[1173,1371,1375]],["caption",[922,924,1280,1371,1376]],["caption",[199,201,348]],["caption",[121,348,349]],["caption",[20,284,285]],["pix photos",[1070,1073,1173]],["pix photos",[1074,1075,1173]],["pix photos",[974,977,1061,1173,1177]],["pix photos",[1070,1072,1167]],["pix photos",[1173,1232,1234]],["pix photos",[1080,1083,1173,1180,1281]],["pix photos",[1080,1083,1173,1178,1232]],["pix photos",[969,1173,1176]],["pix photos",[984,987,1167,1171,1232]],["pix photos",[1167,1205,1207,1232,1233]],["pix photos",[1173,1180,1281]],["pix photos",[44,47,562]],["pix photos",[44,48,569]],["pix photos",[348,357,810]],["pix photos",[363,366,562,565,782,784,810]],["pix photos",[51,562,563]],["pix photos",[284,286,333]],["pix photos",[333,620,622]],["pix photos",[617,619,810]],["pix photos",[291,293,810]],["dream",[1070,1071,1134]],["dream",[974,975,1126]],["dream",[44,46,237]],["dream",[120,146,147]],["flow firevid",[1054,1058,1232,1239,1349]],["flow firevid",[1232,1239,1349]],["flow firevid",[931,932,1232,1240,1371]],["flow firevid",[1232]],["flow firevid",[1015,1018,1232]],["flow firevid",[935,936,1232]],["flow firevid",[1054,1059,1241]],["flow firevid",[1232,1238,1259]],["flow firevid",[1242]],["flow firevid",[905,906,1232]],["flow firevid",[1232,1330,1331]],["flow firevid",[749,755,810]],["flow firevid",[297,303,749,810,818]],["flow firevid",[182,185,810]],["flow firevid",[451,454,503]],["flow firevid",[476,479,810]],["flow firevid",[535,810,816]],["flow firevid",[794,810,819]],["flow firevid",[476,479,810,820,857]],["bingvid",[1208,1232,1236]],["bingvid",[1136]],["bingvid",[1199,1232,1235]],["bingvid",[1208,1232,1237,1252,1254]],["bingvid",[806,808,810]],["bingvid",[601]],["bingvid",[211,213,810]],["transcribe whisper",[984,986,1160,1164,1349]],["transcribe whisper",[1080,1082,1160,1164,1349]],["transcribe whisper",[1006,1008,1033,1034,1166]],["transcribe whisper",[1006,1009,1080,1081,1282]],["transcribe whisper",[1160,1162,1290]],["transcribe whisper",[919,920,1160,1266,1267]],["transcribe whisper",[984,986,1160,1161,1282]],["transcribe whisper",[596,764,766]],["transcribe whisper",[696,697,749]],["transcribe whisper",[83,85,749]],["transcribe whisper",[124,670,671,864,865]],["transcribe whisper",[124,387,388,480,481,665,666]],["piper",[984,990,1160,1349,1350]],["piper",[1080,1084,1160,1349,1350]],["piper",[984,989,1259,1263,1279]],["piper",[1160,1165,1266,1388,1389]],["piper",[925,926,951,1244,1245]],["piper",[1054,1056,1160]],["piper",[696,749,754]],["piper",[40,594,595,749,750]],["piper",[482,484,672]],["piper",[665,862,863]],["audacity",[1160,1189,1191]],["audacity",[895,898,1006,1192,1193]],["audacity",[1048,1049,1160]],["audacity",[517,604,608]],["audacity",[83,84,517]],["audacity",[665,667,743]],["uvr",[1160,1163,1202,1204,1326]],["uvr",[1212,1216,1219,1344,1345]],["uvr",[604,609,832]],["uvr",[663,829,831]],["uvr",[86,834,835]],["music",[1344]],["music",[1054,1060,1275]],["music",[912,967,968]],["music",[167,168,504]],["music",[297,302,504]],["music",[505,507,857]],["translate argos",[994,995,1349]],["translate argos",[934,996,1000,1002,1003,1200,1201,1220,1221]],["translate argos",[996,998,1066]],["translate argos",[749,769,772]],["translate argos",[773]],["translate argos",[125,473,474]],["scribe paddle",[1173,1186,1349]],["scribe paddle",[899,900,1173,1349,1351]],["scribe paddle",[984,988,1173,1181,1282]],["scribe paddle",[915,916,1368]],["scribe paddle",[523]],["scribe paddle",[215,644,645]],["scribe paddle",[348,355,749]],["scribe paddle",[317,318,861]],["scribe paddle",[473,617,618]],["kden",[996,1001,1232]],["kden",[1232,1259,1261]],["kden",[1347]],["kden",[707,810,817]],["kden",[249,810,815]],["kden",[41,810,811]],["gallery webllm",[1141,1142,1305]],["gallery webllm",[933,952,954,1299,1300]],["gallery webllm",[1106]],["gallery webllm",[132,134,434,436,525]],["gallery webllm",[686,739,740]],["gallery webllm",[127,129,686]],["ollama jan",[1305,1357,1364]],["ollama jan",[1010,1012,1271,1357,1362]],["ollama jan",[933,1118,1119]],["ollama jan",[1010,1011,1305,1342,1343]],["ollama jan",[434,439,488]],["ollama jan",[433,434,438]],["ollama jan",[488,870,872]],["anything gptall",[1308,1313,1338,1388,1390]],["anything gptall",[1139,1140,1336]],["anything gptall",[1141,1143,1334]],["anything gptall",[132,133,272]],["anything gptall",[75,77,217]],["anything gptall",[224,225,326,327,692]],["langflow",[961,962,963]],["langflow",[905,907,1122,1308,1311]],["langflow",[1135]],["langflow",[935,937,1308]],["langflow",[136]],["langflow",[79,182,183]],["langflow",[72,74,857]],["aider continue",[1259,1262,1272]],["aider continue",[919,921,1272]],["aider continue",[922,923,1272]],["aider continue",[946,947,1021]],["aider continue",[949,1023,1024]],["aider continue",[163]],["aider continue",[589]],["aider continue",[158,855,856]],["aider continue",[408,412,860]],["aider continue",[946,1308,1309]],["aider continue",[889,890,1013,1014,1272]],["aider continue",[1025,1027,1272]],["aider continue",[79,158,159]],["aider continue",[158,277,278]],["aider continue",[243,408,409]],["transformers mlc",[1118,1121,1286,1332,1333]],["transformers mlc",[1101,1104,1118,1120,1346]],["transformers mlc",[941,1116,1117,1357,1358]],["transformers mlc",[27,374,375]],["transformers mlc",[27,28,104]],["transformers mlc",[717,719,858,859,882]],["machine play",[992,993,1357]],["machine play",[1029,1030,1118]],["machine play",[910,911,946,1357,1359]],["machine play",[488,761,762]],["machine play",[27,729,730]],["machine play",[253,488,493]],["course sklearn",[928]],["course sklearn",[1118,1386,1387]],["course sklearn",[1118]],["course sklearn",[426,449,450]],["course sklearn",[460,461,526]],["tripo trellis",[883,1062,1063,1294,1295]],["tripo trellis",[1080,1083,1173,1183,1294]],["tripo trellis",[8,1015,1016]],["tripo trellis",[8,11,488]],["tripo trellis",[8,10,348]],["tripo trellis",[4,5,488]],["cost",[1021,1040,1041]],["cost",[1040,1042,1118]],["cost",[1022,1123,1125,1269,1270,1391,1392]],["cost",[1078,1079,1268]],["cost",[171,259,261]],["cost",[27,32,586]],["cost",[334,462,463]],["bg0",[98]],["bg0",[895,897,1093,1095,1173]],["bg0",[88,604,605]],["bg0",[65,67,574,575,679]],["upscale",[348,356,792]],["upscale",[1038,1039,1173,1182,1284]],["upscale",[228,229,623]],["upscale",[175,176,344,345,386]],["cutout",[189,520,521]],["cutout",[1173,1210,1211,1249,1251]],["cutout",[367,368,520,536,537]],["cutout",[86,511,512,733,735]],["caption",[123,348,350]],["caption",[940,1167,1168,1371,1374]],["caption",[199,202,562]],["caption",[53,319,320,694,695]],["draw",[232,235,756]],["draw",[58,885,886,1126,1133,1371,1372]],["draw",[58,60,208,297,299]],["draw",[58,59,139,140,312,315,535]],["upscayl",[793]],["upscayl",[979,981,1167,1172,1243]],["upscayl",[445,446,562,623,624,625,626]],["upscayl",[177,178,239,240,284,287,371]],["krita",[27,30,210,420,421]],["krita",[1025,1026,1064,1065,1134]],["krita",[611,612,659]],["krita",[149,150,401,402,869]],["comfy",[165]],["comfy",[959,960,1054,1057,1167,1169,1307]],["comfy",[297,304,700,826,828]],["comfy",[23,24,312,313,613,616,794]],["rembg",[602]],["rembg",[895,896,1091,1092,1109,1110,1366]],["rembg",[90,91,93,604,606]],["rembg",[65,70,379,580,581,759,760]],["cam",[88,89,603,810,813,842,843]],["cam",[1093,1097,1202,1203,1255]],["cam",[88,117,118,604,607]],["cam",[65,69,86,380,381,578,579]],["kden",[393]],["kden",[996,1001,1232,1259,1260]],["kden",[121,122,810]],["kden",[41,42,254,822,823]],["video2x",[821]],["video2x",[979,980,1076,1111,1115,1369,1370]],["video2x",[502,684,685,789,791]],["video2x",[113,114,330,332,824,825,881]],["rvm",[635,636,841]],["rvm",[1093,1096,1144,1145,1216,1217,1232]],["rvm",[560,561,660,661,810]],["rvm",[65,68,86,399,400,576,577,810,812]],["wan",[0,2,3,839,840]],["wan",[1054,1058,1232,1240,1371]],["wan",[451,459,749,810,818]],["wan",[476,479,794,810,819]],["ltx",[447,448,810]],["ltx",[974,977,1061,1173,1177]],["ltx",[44,49,348,701,702]],["ltx",[120,620,621,637,638]],["cog",[164]],["cog",[970,973,1252,1321,1323]],["cog",[647,673,674,779,781]],["cog",[397,398,535,639,640]],["transcribe",[841,847,848]],["transcribe",[1006,1008,1033,1034,1166]],["transcribe",[596,764,766]],["transcribe",[222,387,389,665,666,864,866]],["audacity",[81,82,539]],["audacity",[1006,1048,1050,1189,1190]],["audacity",[517,596,597,599,600]],["audacity",[87,324,325,390,391]],["uvr",[610,786,787,829,830]],["uvr",[1212,1213,1216,1218,1344]],["uvr",[504,660,662,832,833]],["uvr",[86,508,509,836,837]],["piper",[570]],["piper",[925,927,984,985,1160]],["piper",[363,365,696,749,751,782,785]],["piper",[223,482,483,668,669]],["whisper",[847]],["whisper",[1033,1035,1271,1328,1329]],["whisper",[361,362,441,764,765]],["whisper",[99,100,222,629,630,864,866]],["music",[0,1,13,18,19,698,699]],["music",[1054,1060,1275,1276,1371]],["music",[297,301,359,360,504]],["music",[505,506,724,725,794]],["gallery",[27,31,245,246,294,307,308]],["gallery",[1308]],["gallery",[79,80,874]],["gallery",[72,741,742]],["webllm",[132,844,845]],["webllm",[1101,1102,1293,1299,1301]],["webllm",[104,132,135,874,875]],["webllm",[686,717,718]],["jan",[373]],["jan",[1259,1264,1306,1317,1318]],["jan",[230,231,441,518,519]],["jan",[727,728,860,870,873]],["gptall",[323]],["gptall",[901,902,1087,1297,1298]],["gptall",[14,15,75,76,280,434,437]],["gptall",[403,404,691,692,693,870,871]],["ollama",[532]],["ollama",[1010,1012,1067,1357,1361]],["ollama",[449,488,499,631,633,874,879]],["ollama",[116,139,141,488,490]],["llama",[179,431,432]],["llama",[1010,1012,1334,1357,1365]],["llama",[271,488,495,631,633]],["llama",[116,226,227,488,492]],["scribe",[523,651,652]],["scribe",[899,900,1194,1315,1316,1349,1352]],["scribe",[269,270,644,749,753]],["scribe",[142,473,475,713,714]],["translate",[106,107,774]],["translate",[996,1000,1220,1222,1226,1230,1293]],["translate",[557,769,771]],["translate",[124,555,556]],["argos",[63,64,769]],["argos",[884,952,953,996,997]],["argos",[525,769,770]],["argos",[125,127,128]],["libre",[430]],["libre",[996,999,1088,1089,1090]],["libre",[339,340,549,550,774,874,880]],["libre",[125,126,337,338,394,395,422]],["ocrmypdf",[524]],["ocrmypdf",[942,943,1226,1231,1325,1334,1335]],["ocrmypdf",[451,457,644,646,654]],["ocrmypdf",[61,62,715,716,857]],["docling",[214]],["docling",[1051,1053,1302,1303,1314]],["docling",[169,215,216,542,543]],["docling",[94,95,244,341,342]],["paddle",[553]],["paddle",[1167,1226,1228,1244,1246,1353,1354]],["paddle",[568,594,595,749,752]],["paddle",[289,290,530,867,868]],["aider",[35]],["aider",[1025,1028,1196,1319,1320]],["aider",[158,162,247,248,746]],["aider",[244,408,410,747,748]],["continue",[170]],["continue",[1101,1103,1223,1224,1272,1273,1304]],["continue",[158,161,250,265,266]],["continue",[52,251,252,416,417]],["tabby",[709]],["tabby",[913,914,1044,1045,1285]],["tabby",[158,160,166,305,306]],["tabby",[408,411,712]],["transformers",[376,767,768]],["transformers",[908,909,1277,1278,1357,1363,1381]],["transformers",[21,22,488,497,554]],["transformers",[254,488,494,642,643]],["mlc",[653,844,846]],["mlc",[946,948,1101,1102,1293,1299,1301]],["mlc",[104,105,108,109,132]],["mlc",[295,686,688,717,718]],["cost",[27,29,115,171,172]],["cost",[1021,1036,1037,1040,1043,1123,1124]],["cost",[55,56,173,259,260]],["cost",[55,57,263,464,465,710,711]],["anything",[54]],["anything",[1308,1312,1337,1384,1385]],["anything",[132,135,272,874,877]],["anything",[96,97,263,686,687]],["langflow",[424]],["langflow",[950,1004,1005,1308,1310]],["langflow",[79,108,110,826,827]],["langflow",[36,37,72,73,312,314,422]],["localai",[440]],["localai",[1085,1086,1274,1355,1356]],["localai",[27,33,434,435,631,632,664]],["localai",[488,498,708,870,872]],["prompts",[429,590,591]],["prompts",[1051,1052,1197,1198,1327]],["prompts",[542,544,592,627,628]],["prompts",[244,369,370]],["machine",[449,731,732]],["machine",[946,952,955,992,993,1357,1360]],["machine",[158,761,763,849,851]],["machine",[253,413,414,488,493]],["play",[582,744,745]],["play",[1223,1225,1357,1382,1383]],["play",[425,500,501,655,656]],["play",[372,488,496,528,529]],["orange",[190,191,485,540,541]],["orange",[952,957,965,966,982,983,1272]],["orange",[163,190,192,267,268,849,852]],["orange",[43,413,415,804,805]],["sklearn",[425,649,650]],["sklearn",[887,888,1111,1114,1357]],["sklearn",[17,469,470,488,489]],["sklearn",[220,221,488,491,531]],["course",[174,180,181,307,310,486,487]],["course",[928,1031,1032,1107,1108,1226,1227]],["course",[426,449,450,705,706]],["course",[198,460,461,526,527]],["depth",[194,195,468]],["depth",[1046,1047,1247,1248,1367]],["depth",[194,259,262,348,353]],["depth",[196,197,263,321,322,710,711]],["tripo",[778]],["tripo",[1173,1187,1294,1296,1366]],["tripo",[8,12,451,452,520,522,562]],["tripo",[4,6,291,292,510,733,734]],["trellis",[777]],["trellis",[883,903,904,1054,1055,1062,1063]],["trellis",[8,9,78,297,298]],["trellis",[4,7,535,801,802]],["dezgo",[209]],["dezgo",[952,956,1006,1126,1128]],["dezgo",[232,236,676,677,788,849,854]],["dezgo",[143,390,392,533,534]],["chatgpt",[137,138,358]],["chatgpt",[1173,1184,1299]],["chatgpt",[132,348,351,451,453]],["chatgpt",[312,316,689,690,794]],["bing",[101,102,186,348,352]],["bing",[1015,1017,1093,1098,1287]],["bing",[205,207,838]],["bing",[241,242,377,378,726,737,738]],["gemini",[296]],["gemini",[984,991,1134,1371,1373]],["gemini",[71,203,204,363,364,782,783]],["gemini",[144,145,223,722,723]],["firepic",[25,26,275]],["firepic",[939,1173,1185,1339,1340]],["firepic",[451,456,562,587,588]],["firepic",[284,288,535,795,796]],["leo",[27,427,428]],["leo",[1099,1126,1130,1147,1148]],["leo",[130,346,347,545,546]],["leo",[143,383,384,551,552]],["recraft",[598]],["recraft",[938,970,972,1126,1127]],["recraft",[343,584,585,682,683]],["recraft",[146,148,193,680,681]],["venice",[803]],["venice",[1126,1132,1195,1321,1322]],["venice",[182,184,423]],["venice",[218,219,466,467,535]],["flow",[279,307,309]],["flow",[1019,1020,1321,1324,1349]],["flow",[273,274,647,648,749]],["flow",[476,478,639,641,794]],["photos",[307,311,568]],["photos",[964,974,977,1173,1175]],["photos",[44,47,429,562,567,874,878]],["photos",[38,39,120,281,283]],["pix",[571]],["pix",[974,978,1173,1214,1215,1226,1229]],["pix",[44,45,156,157,562]],["pix",[111,112,264,328,329]],["bingvid",[101,103,186,810,814]],["bingvid",[1208,1209,1232,1236,1287]],["bingvid",[154,451,458,806,807]],["bingvid",[211,212,405,407,794]],["meta",[27,34,471,472,809]],["meta",[952,958,1252,1253,1321,1323,1348]],["meta",[154,155,583,779,780,849,853]],["meta",[193,405,406,558,559]],["dream",[238]],["dream",[974,976,1134]],["dream",[44,50,237,874,876]],["dream",[120,151,152]],["firevid",[25,26,275,276,810]],["firevid",[1076,1077,1255,1256,1371]],["firevid",[117,119,199,200,502]],["firevid",[263,330,331,380,382,720,721]],["runway",[634]],["runway",[944,945,970,971,1288,1289,1366]],["runway",[92,536,538,757,758,797,798]],["runway",[193,418,419,657,658,733,736]]]};
 function features(v){
  const ignored=new Set(["a","an","and","bir","by","can","do","for","free","from","how","i","icin","in","istiyorum","me","my","nasil","of","on","phone","please","smartphone","the","to","using","ve","want","with","yapmak","اريد","اريدني","اصطناعي","اعمل","الي","ان","باستخدام","بالذكاء","بدون","بدي","بديك","بي","تعلم","تلفون","ثم","جوال","سمحت","ع","علي","عن","عندي","فيني","كيف","لو","لي","مجانا","مجاني","مشان","مع","ممكن","من","موبايل","هاتف","هاتفك","و"]);
  const words=normal(v).split(" ").map(w=>w.startsWith("ال")&&w.length>4?w.slice(2):w).filter(w=>w&&!ignored.has(w));
  return words.concat(words.slice(1).map((w,i)=>words[i]+" "+w));
 }

 const weights=termIndex.terms.map(([,idf])=>idf*idf);
 const wordIndex=new Map(termIndex.terms.map(([word],i)=>[word,i]));
 function recommend(query){
  const vector=new Set(features(query).map(w=>wordIndex.get(w)).filter(Number.isInteger));
  if(!vector.size)return [];
  let length=0;
  for(const i of vector)length+=weights[i];
  let best=.32,selected=[];
  for(const [ids,row] of termIndex.rows){
   let dot=0,size=0;
   for(const i of row){
    size+=weights[i];
    if(vector.has(i))dot+=weights[i];
   }
   const score=dot/Math.sqrt(size*length);
   if(score>best){best=score;selected=ids.split(" ")}
  }
  return selected;
 }
 const keyless=["transformers","mlc","whisper","rembg","sklearn"];
 const labTitle=t("شو بدك تعمل؟","What do you want to make?","Ne yapmak istiyorsun?");
 const localTools=t("مكتبات ذكاء بلا مفتاح","AI libraries without keys","Anahtarsız yapay zekâ");
 const tasks=[t("حرّك صورة","Animate a photo","Fotoğrafı hareketlendir"),t("حوّل صوت لنص","Speech to text","Sesi yazıya çevir"),t("شيل الخلفية","Remove background","Arka planı sil")];
 const coachLab=`<div class="mrLab"><div class="mrTabs">
 <button type="button" id="mr-advice" aria-expanded="false" aria-controls="mr-advisor">${icon("spark")}<span>${labTitle}</span></button>
 <button type="button" id="mr-local" aria-expanded="false" aria-controls="mr-advisor">${symbol("code")}<span>${localTools}</span></button></div>
 <section id="mr-advisor" hidden></section></div>`;
 function mountAdvisor(){
  const area=$("mr-advisor"),ask=$("mr-advice"),library=$("mr-local");
  const stop=()=>{if(area.contains($("mr-note")))window.markTools.changed?.()};
  function links(ids,root){
   root.replaceChildren();
   for(const id of ids){
    const [,name,category,run,,goals]=idMap.get(id);
    const card=document.createElement("article");card.className="mrPick";
    card.innerHTML=`<a href="${detail(id)}">${badge(id)}<span><strong>${goals[slot]}</strong><small><bdi dir="ltr">${name}</bdi> · ${tag(id,category,run)}</small></span>${icon("arrow")}</a>
     <button type="button" aria-label="${guide} · ${name}">${symbol("playVoice")}</button>`;
    card.querySelector('button').onclick=()=>window.markTools.lesson?.(lessonKeys(id).map(key=>[key,card]));
    root.append(card);
   }
  }
  function toggle(tab){
   const open=tab.getAttribute('aria-expanded')!=="true";
   stop();area.replaceChildren();
   for(const b of [ask,library])b.setAttribute('aria-expanded',String(b===tab&&open));
   area.hidden=!open;
   if(!open)return;
   if(tab===library){
    area.innerHTML=`<p>${t("هاي المكتبات بتشتغل محليًا مع نماذج عامة مناسبة، بلا مفتاح API. افتح الدرس لتعرف شو يلزمك قبل التثبيت. بعض النماذج كبيرة أو بتحتاج كمبيوتر.","These libraries can run locally with compatible public models and no API key. Check the lesson before installing. Some models need a large download or a computer.","Bu kütüphaneler uyumlu açık modellerle API anahtarı olmadan yerelde çalışabilir. Kurmadan önce dersi incele. Bazı modeller büyük indirme veya bilgisayar gerektirir.")}</p><div class="mrGrid"></div>`;
    links(keyless,area.querySelector(".mrGrid"));return;
   }
   area.innerHTML=`<form id="mr-find"><label for="mr-query">${t("احكي لمارك شو بدك تتعلّم بجملة قصيرة","Describe the skill in a few words","Ne öğrenmek istediğini kısaca anlat")}</label>
    <div><input type="text" id="mr-query" maxlength="140" autocomplete="off" placeholder="${t("مثلاً، بدي أعمل فيديو من صورة","Try making a video from a photo","Örneğin, fotoğraftan video")}">
    <button type="submit">${t("اقترح درس","Find a lesson","Ders bul")}</button></div></form>
    <button type="button" id="qaFromTools">${icon("chat")} ${t("جاوبني بصوت مارك","Get a voice answer","Sesli yanıt al")}</button>
     <div class="mrExamples">${tasks.map((v,i)=>`<button type="button" data-example-task="${i}">${v}</button>`).join("")}</div>
    <small>${t("مارك بقارن طلبك بأمثلة محفوظة على جهازك. ما بيرسل كلامك لأي جهة.","Mark matches examples on your device. Your words stay here.","Mark cihazındaki örneklerle eşleştirir. Yazdıkların gönderilmez.")}</small>
    <p role="status" id="mr-suggestion"></p><div class="mrGrid"></div>`;
   const form=$("mr-find"),input=$("mr-query"),grid=area.querySelector(".mrGrid"),msg=$("mr-suggestion");
   $("qaFromTools").onclick=()=>{stop();pendingQuestion=input.value.trim();navigate("#helper");};
   form.onsubmit=e=>{
    e.preventDefault();stop();
    const ids=recommend(input.value);
    msg.textContent=ids.length?t("أنسب درس لطلبك. افتحه أو اسمع الخطوات هون.","Best match. Open a lesson or hear the steps here.","Öneri. Dersi aç veya adımları burada dinle."):t("ما لقيت درس قريب. جرّب تذكر شو معك وشو بدك يطلع.","No close match. Describe your starting point and goal.","Yakın bir ders yok. Elindekini ve hedefini anlat.");
    links(ids,grid);
    if(ids.length&&document.activeElement===input)input.blur();
   };
   input.oninput=()=>{stop();grid.replaceChildren();msg.textContent=""};
   for(const b of area.querySelectorAll('[data-example-task]'))b.onclick=()=>{input.value=tasks[b.dataset.exampleTask];form.requestSubmit()};
  }
  ask.onclick=()=>toggle(ask);library.onclick=()=>toggle(library);
 }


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
   ${studioUI}${coachLab}<div class="tdLayout"><div class="tdSide">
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
  mountAdvisor();$("tdQuery").value=term;$("tdDevice").value=device;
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
   if(el.matches(".tdStep"))window.markTools.readHere?.(speak,el);
   else if(el.matches(".tdRow"))window.markTools.lesson?.(lessonKeys(speak.slice(4)).map(key=>[key,el]));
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
  describe(id){
   const row=idMap.get(id);if(!row)return null;
   return {keys:lessonKeys(id),visual:!!row[6],title:row[5][slot]+" · "+row[1],prompt:row[6]&&id!=="photos"?example(id):""};
  },
  guided:(key,el,all)=>practice?.guided(key,el,all)||el,
  progress:ratio=>practice?.progress(ratio),
  align:el=>practice?.align(el),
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
