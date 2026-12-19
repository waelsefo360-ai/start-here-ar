(() => {
  "use strict";
  const host = document.getElementById("libraryBody");
  if (!host) return;
  const lang = document.documentElement.lang.split("-")[0];
  const t = (ar, en, tr) => lang === "tr" ? tr : lang === "en" ? en : ar;
  const groups = {
    all: t("الكل", "All", "Tümü"),
    plan: t("الفكرة والذكاء", "Plan with AI", "Yapay zekâ ile planla"),
    web: t("بناء الصفحة", "Build the page", "Sayfayı oluştur"),
    files: t("ملفات المشروع", "Project files", "Proje dosyaları"),
    launch: t("النشر والتثبيت", "Publish and install", "Yayınla ve yükle"),
    saved: t("المفضلة", "Favorites", "Favoriler")
  };
  const reference = (publisher, url, locale = lang) => ({publisher, url, locale});
  const openai = article => reference("OpenAI", "https://help.openai.com/" + t("ar","en","tr-tr") + "/articles/" + article);
  const learn = moduleName => reference("Microsoft Learn", "https://learn.microsoft.com/" + t("ar-sa","en-us","tr-tr") + "/training/modules/" + moduleName + "/");
  const web = slug => reference("web.dev", "https://web.dev/learn/" + slug + t("?hl=ar","","?hl=tr"));
  const github = slug => reference("GitHub Docs", "https://docs.github.com/en/" + slug, "en");
  const chrome = device => reference("Chrome", "https://support.google.com/chrome/answer/9658361?hl=" + lang + "&co=GENIE.Platform%3D" + device);
  const lessons = [
    ["idea","plan","journey/1",openai("9125172"),"chatgpt شات جي بي تي التخطيط",
      t("لمن تبني التطبيق؟","Who will use your app?","Uygulamanı kim kullanacak?"),
      t("ابدأ بجملة تذكر شخصًا ومشكلة. جرّب «أنسى واجباتي وأريد قائمة أفتحها على الهاتف». غيّر الشخص والمشكلة لتصف فكرتك.",
        "Describe one person and one problem. Try “I forget my homework and need a list on my phone.” Change the person and problem to fit your idea.",
        "Bir kişi ve bir sorun seç. “Ödevlerimi unutuyorum. Telefonumda bir liste istiyorum.” cümlelerini kendi fikrine göre değiştir.")],
    ["prompt","plan","journey/2",openai("10032626"),"prompt شات جي بي تي برومبت istem",
      t("أول رسالة إلى ChatGPT","Your first ChatGPT prompt","ChatGPT’ye ilk mesajın"),
      t("أضف لفكرتك طلبًا محددًا مثل «اقترح شاشة واحدة و3 أزرار. اشرح ما يحدث بعد كل ضغطة بجملة». راجع الرد قبل طلب الشيفرة.",
        "Add a clear request to your idea. Try “Suggest one screen and 3 buttons. Explain each tap in one sentence.” Review the reply before asking for code.",
        "Fikrine açık bir istek ekle. “Tek ekran ve 3 düğme öner. Her dokunuşun sonucunu birer cümleyle anlat.” Kod istemeden önce yanıtı incele.")],
    ["claude","plan","ai/claude",reference("Claude","https://support.claude.com/en/articles/8114491-get-started-with-claude","en"),"كلود anthropic",
      t("رتّب الأولويات مع Claude","Set priorities with Claude","Claude ile öncelikleri belirle"),
      t("جرّب في التدريب «رتّب إضافة مهمة وتغيير الخلفية وحذف مهمة حسب الأهمية». هل يمكنك استخدام القائمة دون تغيير اللون؟ أجّل تلك الميزة.",
        "Try “Rank adding a task, changing the background and deleting a task by importance.” Can you use the list without changing its color? Save that feature for later.",
        "“Görev ekleme, arka planı değiştirme ve görev silmeyi önem sırasına koy” diye sor. Rengi değiştirmeden de listeyi kullanabiliyorsan o özelliği ertele.")],
    ["review","plan","journey/3",openai("8313428"),"ai تحقق doğrula ChatGPT",
      t("كيف تتحقق من إجابة؟","Check an AI answer","Yanıtı nasıl doğrularsın?"),
      t("قد يخطئ المساعد في اسم زر. إذا اقترح عليك خيارًا للنشر، قارنه بصورة أو وصف في دليل GitHub الرسمي ثم ابحث عنه داخل إعدادات مستودعك.",
        "An assistant can get a button name wrong. Compare its publishing advice with the official GitHub guide, then look for that control in your repository settings.",
        "Asistan bir düğmenin adını yanlış verebilir. Yayın önerisini GitHub’ın resmî kılavuzuyla karşılaştır, ardından depo ayarlarında o düğmeyi ara.")],
    ["codex","plan","journey/4",openai("11369540"),"كودكس شيفرة code klasör",
      t("مهمة صغيرة لـ Codex","A small task for Codex","Codex için küçük bir görev"),
      t("في مجلد فارغ اطلب «أنشئ index.html فيه قائمة. اختبر أن ضغطة واحدة تضيف عنصرًا واحدًا». افتح الملف بنفسك. للتدريب دون حساب استخدم المثال في الخطوة 5.",
        "In an empty folder, request “Create index.html with a list. Test that one tap adds one item.” Open the file and check. To practice without an account, use step 5.",
        "Boş klasörde “Liste içeren bir index.html oluştur. Tek dokunuşla tek öğe eklendiğini test et” diye iste. Dosyayı kendin aç. Hesapsız denemek için 5. adımdaki örneği kullan.")],
    ["cost","plan","budget",openai("9039756"),"سعر اشتراك تكلفة أسعار pricing subscription maliyet",
      t("هل تحتاج اشتراكًا؟","Do you need a subscription?","Abonelik gerekiyor mu?"),
      t("ابدأ بقائمة تعمل في المتصفح بتكلفة تشغيل 0. إن أضفت ردودًا عبر API لاحقًا، قدّر كلفتها منفصلة عن اشتراك ChatGPT في الحاسبة.",
        "Start with a browser list that costs 0 to run. If you later add replies via an API, estimate that usage separately from your ChatGPT subscription.",
        "Başlangıçta tarayıcıda çalışan listenin işletim maliyeti 0 olsun. Sonradan API ile yanıt eklersen kullanım maliyetini ChatGPT aboneliğinden ayrı hesapla.")],
    ["html","web","lab",web("html/welcome"),"هيكل structure",
      t("ما دور HTML؟","What does HTML do?","HTML ne işe yarar?"),
      t("يصف HTML عناصر الصفحة. اكتب عنوانًا ووصفًا في مختبر البطاقة، ثم نزّلها وافتح الملف بمحرّر نصوص. ابحث عن عنوانك بين علامتي h1.",
        "HTML describes the parts of a page. Write a title and description in the card lab. Download the file, open it in a text editor and find your title between the h1 tags.",
        "HTML sayfanın öğelerini tanımlar. Kart atölyesinde başlık ve açıklama yaz. Dosyayı indirip metin düzenleyicide aç. Başlığını h1 etiketleri arasında bul.")],
    ["css","web","lab",web("css/color"),"تصميم ألوان renk design",
      t("اختر لونًا مقروءًا مع CSS","Pick readable colors with CSS","CSS ile okunaklı renkler seç"),
      t("تتحكّم CSS بمظهر الصفحة. جرّب لونين للبطاقة مع العنوان نفسه. صغّر عرض الصفحة واقرأها في ضوء قوي. أيهما أسهل؟",
        "CSS controls appearance. Keep the same card title and try two colors. Narrow the screen and read both in bright light. Which is easier?",
        "CSS görünümü belirler. Kartın başlığını sabit tutup iki renk dene. Ekranı daralt ve parlak ışıkta oku. Hangisi daha rahat okunuyor?")],
    ["javascript","web","journey/5",web("javascript/introduction"),"js جافاسكربت جافا سكريبت تفاعل buttons",
      t("كيف يستجيب الزر؟","How does a button respond?","Bir düğme nasıl tepki verir?"),
      t("تتولى JavaScript التفاعل في مثال القائمة. أضف عنصرين وعلّم أحدهما كمكتمل. راقب كيف يتغيّر العدّاد ثم ألغِ العلامة وتحقّق من رجوعه.",
        "JavaScript handles the list interactions. Add two items and mark one complete. Watch the counter change, then uncheck the item and see if it goes back.",
        "Örnek listedeki etkileşimleri JavaScript yönetir. İki öğe ekle ve birini tamamlandı olarak işaretle. Sayacı izle, işareti kaldır ve eski değere döndüğünü kontrol et.")],
    ["form","web","journey/5",web("forms/form"),"النماذج input حقل",
      t("اختبر الحقل الفارغ","Test an empty field","Boş alanı dene"),
      t("في نموذج القائمة اترك الحقل فارغًا واضغط إضافة. هل فهمت ما عليك تصحيحه؟ اكتب اسمًا ثم أرسله بمفتاح Enter وتأكد من ظهور سطر واحد.",
        "Leave the list field empty and press Add. Does the message explain what to fix? Type a name and press Enter. Look for exactly one new row.",
        "Liste alanını boş bırakıp Ekle’ye bas. Mesaj neyi düzeltmen gerektiğini anlatıyor mu? Bir ad yazıp Enter’a bas. Tek satır eklendiğini kontrol et.")],
    ["layout","web","platform/web",web("design/intro"),"responsive استجابة جوال tablet mobile telefon tablet",
      t("شاشة صغيرة وأخرى كبيرة","From phone to desktop","Telefondan bilgisayara"),
      t("افتح صفحتك على الهاتف وأدِره. يجب أن يبقى النص مقروءًا والأزرار ظاهرة. إذا اختفى زر، اذكر اتجاه الشاشة واسم الزر عند طلب الإصلاح.",
        "Open your page on a phone and rotate it. Text should stay readable and buttons visible. If one disappears, report its name and the screen orientation.",
        "Sayfanı telefonda açıp ekranı döndür. Yazılar okunur, düğmeler görünür kalmalı. Bir düğme kaybolursa düzeltme isterken adını ve ekran yönünü belirt.")],
    ["focus","web","journey/5",web("accessibility/focus"),"keyboard accessibility وصول إتاحة klavye",
      t("جرّب من دون فأرة","Try using only the keyboard","Fare kullanmadan dene"),
      t("استخدم Tab على الكمبيوتر للوصول إلى حقل القائمة ثم زر الإضافة. ابحث عن إطار يبيّن مكانك. اضغط Shift مع Tab للعودة للحقل.",
        "On a computer, press Tab to reach the list field and then the Add button. Look for a visible outline. Press Shift and Tab together to go back to the field.",
        "Bilgisayarda Tab ile liste alanına, sonra Ekle düğmesine git. Nerede olduğunu gösteren çerçeveyi bul. Alana dönmek için Shift ve Tab’a birlikte bas.")],
    ["repo","files","journey/6",learn("introduction-to-github"),"github repository جيت هاب public private",
      t("مستودعك الأول على GitHub","Your first GitHub repository","İlk GitHub depon"),
      t("المستودع مجلد يتتبّع التعديلات. سمِّ مشروع التدريب my-first-app. للنشر المجاني على Pages استخدم مستودعًا عامًا جديدًا بملفات تجريبية فقط.",
        "A repository is a folder that tracks changes. Name your practice project my-first-app. For free Pages hosting, use a new public repository with demo files only.",
        "Depo, değişiklikleri izleyen bir klasördür. Deneme projenin adı my-first-app olsun. Ücretsiz Pages yayını için yalnızca örnek dosyalar içeren yeni bir açık depo kullan.")],
    ["upload","files","publish/2",github("repositories/working-with-files/managing-files/adding-a-file-to-a-repository"),"github upload رفع ملفات",
      t("ارفع ملف البداية","Upload the start page","Başlangıç dosyasını yükle"),
      t("نزّل قالب القائمة وافحص اسمه. يجب أن يكون index.html دون رقم إضافي. ارفعه إلى أعلى المستودع. راجع الملفات المحددة قبل حفظ التغييرات واستبعد أي بيانات خاصة.",
        "Download the list template. Check that its name is index.html with no extra numbers. Upload it to the top level of the repository. Review your selection and exclude private data before committing.",
        "Liste şablonunu indir. Dosya adının ek rakam olmadan index.html olduğunu kontrol et. Depo köküne yükle. Kaydetmeden önce seçimini incele ve özel verileri çıkar.")],
    ["readme","files","markdown",learn("communicate-using-markdown"),"github README.md ماركداون وصف",
      t("عرّف بمشروعك في README","Introduce your app in a README","Uygulamanı README ile tanıt"),
      t("في محرّر Markdown ابدأ بسطر «# قائمة اليوم». اترك سطرًا فارغًا ثم اشرح كيف يضيف الزائر مهمة. تأكد أن العنوان يظهر أكبر من الشرح في المعاينة.",
        "In the Markdown editor, start with “# Today’s list”. Leave a blank line, then explain how to add a task. Check that the heading looks larger than the instructions in the preview.",
        "Markdown düzenleyicisinde “# Bugünün listesi” yaz. Bir satır boş bırakıp görev eklemeyi anlat. Önizlemede başlığın açıklamadan büyük göründüğünü kontrol et.")],
    ["commit","files","edit",github("repositories/working-with-files/managing-files/editing-files"),"github commit حفظ سجل değişiklik",
      t("رسالة تشرح التعديل","Write a useful commit message","Açıklayıcı bir kayıt mesajı yaz"),
      t("غيّر عنوانًا وقارن النص القديم بالجديد. اكتب في رسالة الحفظ «توضيح طريقة إضافة مهمة». بعد الحفظ ابحث عن الرسالة في السجل لتعرف كيف ستجد النسخة لاحقًا.",
        "Edit a heading and compare the old and new text. Use “Explain how to add a task” as the commit message. Find that message in the history to locate this version later.",
        "Bir başlığı değiştirip iki metni karşılaştır. Kayıt mesajına “Görev ekleme adımını açıkla” yaz. Bu sürümü daha sonra bulabilmek için mesajı geçmişte ara.")],
    ["branch","files","branch",github("get-started/using-github/github-flow"),"github git merge pull request فرع دمج",
      t("جرّب تعديلًا على فرع","Try a change on a branch","Bir dalda değişiklik dene"),
      t("غيّر عنوان الصفحة على فرع تجريبي. عُد إلى main قبل الدمج وتحقّق من بقاء عنوانه. راجع الفرق، ادمج الفرع ثم تحقّق من العنوان مرة ثانية.",
        "Change the title on a practice branch. Check that main still shows the old title. Review the difference, merge the change and check the title again.",
        "Deneme dalında başlığı değiştir. main dalında eski başlığın durduğuna bak. Farkı incele, değişikliği birleştir ve başlığı tekrar kontrol et.")],
    ["bug","files","journey/5",github("issues/tracking-your-work-with-issues/using-issues/creating-an-issue"),"github issue error bug fix إصلاح خطأ sorun",
      t("صف خطأً يمكن تكراره","Report a bug others can reproduce","Tekrarlanabilir bir hata bildir"),
      t("في قسم الإصلاح اكتب مثالًا فيه فعل ونتيجة متوقعة ونتيجة فعلية. جرّب «ضغطت حذف بجوار الحليب. توقّعت اختفاء الحليب وحده، فاختفت القائمة كلها».",
        "In the repair exercise, describe the action, expected result and actual result. Try “I pressed Delete beside Milk. I expected only Milk to disappear. The entire list disappeared.”",
        "Düzeltme alıştırmasında işlemi, beklediğin sonucu ve gerçekte olanı anlat. “Süt öğesinin yanında Sil’e bastım. Yalnızca süt silinsin istedim. Tüm liste kayboldu.”")],
    ["pages","launch","journey/7",github("pages/getting-started-with-github-pages/creating-a-github-pages-site"),"github pages branch ربط موقع رابط نشر",
      t("فعّل GitHub Pages","Turn on GitHub Pages","GitHub Pages’i etkinleştir"),
      t("إذا كان index.html في أعلى فرع main، فاختر في Pages خيار Deploy from a branch ثم main و /(root). احفظ وانتظر نجاح النشر قبل فتح Visit site.",
        "If index.html is at the top of main, choose Deploy from a branch in Pages, then main and /(root). Save and wait for deployment to succeed before choosing Visit site.",
        "index.html ana dizinde ve main dalındaysa Pages bölümünde Deploy from a branch, sonra main ve /(root) seç. Kaydet. Yayın başarılı olunca Visit site’a bas.")],
    ["404","launch","journey/8",github("pages/getting-started-with-github-pages/troubleshooting-404-errors-for-github-pages-sites"),"github pages خطأ صفحة رابط error",
      t("رابط الموقع يعرض 404","My site shows a 404 error","Sitem 404 hatası veriyor"),
      t("تحقّق أن رابط الزيارة يشمل اسم مشروعك في موقع المشروع العادي. تأكد من وجود index.html بأحرف صغيرة في المجلد المختار للنشر ثم انسخ الرابط من Visit site.",
        "For a standard project site, check that the URL includes the project name. Look for lowercase index.html in the selected publishing folder. Copy the URL from Visit site.",
        "Standart proje sitesinin adresinde proje adını ara. Yayın klasöründe index.html adının küçük harflerle yazıldığını kontrol et. Visit site ile açılan adresi kopyala.")],
    ["pwa","launch","platform/web",web("pwa/installation"),"install pwa web app أيقونة تثبيت ويب",
      t("هل يُثبّت الموقع كتطبيق؟","Can you install the site?","Site uygulama olarak yüklenebilir mi?"),
      t("جرّب الدليل نفسه في متصفحك. ابحث عن خيار التثبيت أو الإضافة إلى الشاشة الرئيسية. قد تحصل على اختصار يفتح المتصفح. افتح الأيقونة لتعرف ما يدعمه جهازك.",
        "Try this guide in your browser. Look for Install or Add to Home Screen. You may get a shortcut that opens the browser. Launch the icon to see how your device handles it.",
        "Bu kılavuzu tarayıcında dene. Yükle veya Ana Ekrana Ekle seçeneğini ara. Bazen bir tarayıcı kısayolu oluşur. Cihazında nasıl çalıştığını görmek için simgeyi aç.")],
    ["android","launch","platform/android",chrome("Android"),"android أندرويد تثبيت phone chrome",
      t("أيقونة على أندرويد","Add an icon on Android","Android’de simge ekle"),
      t("افتح رابط الدليل في Chrome. من قائمة المزيد اختر الإضافة إلى الشاشة الرئيسية، ثم التثبيت إن ظهر. أغلق التبويب وجرّب فتح الدليل من الأيقونة.",
        "Open this guide in Chrome. In the More menu, choose Add to Home screen, then Install if available. Close the tab and open the guide from its icon.",
        "Kılavuzu Chrome’da aç. Diğer menüsünden Ana ekrana ekle’yi, varsa ardından Yükle’yi seç. Sekmeyi kapat ve simgeden kılavuzu aç.")],
    ["ios","launch","platform/ios",reference("Apple","https://support.apple.com/"+t("ar-sa/","","tr-tr/")+"guide/iphone/iphea86e5236/ios"),"ios iphone ايفون آيفون سفاري تثبيت",
      t("أيقونة على آيفون","Add an icon on iPhone","iPhone’da simge ekle"),
      t("افتح الموقع في Safari. اضغط مشاركة ثم إضافة إلى الشاشة الرئيسية. فعّل «فتح كتطبيق ويب» إن ظهر ثم اضغط إضافة وافتح الأيقونة.",
        "Open the site in Safari. Tap Share, then Add to Home Screen. Enable Open as Web App if shown, tap Add and open the icon.",
        "Siteyi Safari’de aç. Paylaş’a ve ardından Ana Ekrana Ekle’ye dokun. Varsa Web Uygulaması Olarak Aç’ı etkinleştir. Ekle’ye dokun ve simgeyi aç.")],
    ["desktop","launch","platform/desktop",chrome("Desktop"),"desktop كمبيوتر حاسوب تثبيت windows mac pc",
      t("افتحه من الكمبيوتر","Launch it on a computer","Bilgisayardan aç"),
      t("في Chrome على الكمبيوتر افتح رابط الموقع وابحث عن زر التثبيت في شريط العنوان أو قائمة المتصفح. بعد التثبيت افتحه من قائمة التطبيقات وجرّب تغيير حجم النافذة.",
        "Open the site in desktop Chrome. Look for Install in the address bar or browser menu. After installation, open it from your apps and try resizing the window.",
        "Siteyi bilgisayarda Chrome ile aç. Adres çubuğunda veya tarayıcı menüsünde yükleme seçeneğini ara. Kurulumdan sonra uygulamalarından açıp pencereyi yeniden boyutlandır.")]
  ];

  const key = "start-here-ar.library.v1";
  const valid = new Set(lessons.map(row => row[0]));
  let saved = new Set();
  let volatile = false;
  try {
    const all = JSON.parse(localStorage.getItem(key) || "[]");
    if (Array.isArray(all)) saved = new Set(all.filter(id => valid.has(id)));
  } catch { volatile = true; }
  const fold = text => text.toLowerCase().normalize("NFKD")
    .replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670]/g, "")
    .replace(/ı/g, "i").replace(/ى/g, "ي").replace(/ة/g, "ه").trim();
  const topic = t("ابحث عن درس","Find a lesson","Ders ara");
  const favorite = t("المفضلة","Favorite","Favori");
  const localOnly = t("المفضلة متاحة في هذه الصفحة فقط.","Favorites are available only until you leave this page.","Favoriler sayfadan ayrılana dek kullanılabilir.");
  const clear = t("عرض الكل","Show all","Tümünü göster");
  const practice = t("جرّب هنا","Practice here","Burada dene");
  const more = t("دروس إضافية","More lessons","Diğer dersler");
  const countTitle = t("نتائج البحث","Results","Sonuçlar");
  const batch = 6;
  let category = "all", limit = batch;

  host.innerHTML = `<div class="libTools">
    <label for="libQuery">${icon("search")} ${topic}</label>
    <input type="search" id="libQuery" maxlength="100" autocomplete="off" dir="auto" placeholder="${t("مثلاً نشر، آيفون، ChatGPT","Try publish, iPhone, ChatGPT","Örneğin yayın, iPhone, ChatGPT")}">
    <div class="libFilters" role="group" aria-label="${t("تصفية الدروس","Filter lessons","Dersleri süz")}">
      ${Object.entries(groups).map(([id, name]) => `<button type="button" data-filter="${id}" aria-pressed="${id === category}">${name}${id === "saved" ? ' <span id="libCount"></span>' : ""}</button>`).join("")}
    </div>
    <p class="note" id="libStatus" role="status" aria-atomic="true"></p>
  </div>
  <div class="libGrid" id="libGrid"></div>
  <button id="libMore" type="button" aria-controls="libGrid" hidden>${more} ${icon("arrow")}</button>
  <button id="libClear" type="button" hidden>${clear}</button>`;
  const view = host.querySelector("#libGrid");
  const query = host.querySelector("#libQuery");
  const next = host.querySelector("#libMore");
  const reset = host.querySelector("#libClear");
  const filters = host.querySelector(".libFilters");
  const cards = lessons.map(([id, group, route, source, words, title, text], i) => {
    const item = document.createElement("article");
    const language = source.locale === lang ? "" : t(" · بالإنجليزية", " · English", " · İngilizce");
    const label = favorite + " · " + title;
    item.className = "libCard";
    item.setAttribute("aria-labelledby", "libTitle" + i);
    item.innerHTML = `<div class="between"><span class="training">${i+1} · ${groups[group]}</span>
      <button type="button" class="libSave" aria-label="${label}" title="${label}"></button></div>
      <h2 id="libTitle${i}">${title}</h2><p>${text}</p>
      <div class="libLinks">
        <a class="go" rel="noreferrer" hreflang="${source.locale}" aria-label="${source.publisher}${language} · ${title}">${icon("book")} <span><bdi>${source.publisher}</bdi>${language}</span></a>
        <a class="lightlink" href="#${route}" aria-label="${practice} · ${title}">${practice} ${icon("arrow")}</a>
      </div>`;
    item.querySelector(".go").href = source.url;
    const button = item.querySelector(".libSave");
    function reflect() {
      button.setAttribute("aria-pressed",String(saved.has(id)));
      button.innerHTML = icon(saved.has(id) ? "BookmarkCheck" : "Bookmark");
    }
    button.onclick = () => {
      if (saved.has(id)) saved.delete(id);
      else saved.add(id);
      try {
        localStorage.setItem(key, JSON.stringify([...saved]));
        volatile = false;
      } catch { volatile = true; }
      const position = visible().findIndex(card => card.id === id);
      reflect();
      render();
      if (item.hidden) (visible()[position] || visible()[position-1])?.button.focus();
      if (item.hidden && !visible().length) reset.focus();
    };
    reflect();
    view.append(item);
    return {id, group, item, button, index: fold([id, words, title, text, groups[group], source.publisher].join(" "))};
  });
  const visible = () => cards.filter(card => !card.item.hidden);
  function render() {
    const words = fold(query.value).split(/\s+/);
    const matches = cards.filter(card => (category === "all" || (category === "saved" ? saved.has(card.id) : card.group === category)) && words.every(word => card.index.includes(word)));
    const shown = new Set(matches.slice(0, limit));
    for (const card of cards) card.item.hidden = !shown.has(card);
    for (const button of filters.querySelectorAll("button")) button.setAttribute("aria-pressed",String(button.dataset.filter === category));
    next.hidden = matches.length <= limit;
    reset.hidden = !!matches.length;
    host.querySelector("#libCount").textContent = "(" + saved.size + ")";
    const noResults = category === "saved" && !saved.size
      ? t("اختر المربّع بجانب الدرس لإضافته للمفضلة.","Select the box beside a lesson to save it.","Favorilere eklemek için dersin yanındaki kutuyu seç.")
      : t("لا توجد نتائج. جرّب كلمة أقصر أو غيّر القسم.","No results. Try a shorter word or another topic.","Sonuç yok. Daha kısa bir kelime veya başka bir konu dene.");
    const info = matches.length ? countTitle + " · " + shown.size + " / " + matches.length : noResults;
    host.querySelector("#libStatus").textContent = info + (volatile ? " · " + localOnly : "");
  }
  query.oninput = () => { limit = batch; render(); };
  filters.onclick = event => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    category = button.dataset.filter;
    limit = batch;
    render();
  };
  next.onclick = () => {
    const first = limit;
    limit += batch;
    render();
    const heading = visible()[first]?.item.querySelector("h2");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
      heading.parentElement.scrollIntoView({block:"start"});
    }
  };
  reset.onclick = () => {
    query.value = "";
    category = "all";
    limit = batch;
    render();
    query.focus();
  };
  render();
})();
