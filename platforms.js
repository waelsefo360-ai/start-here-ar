(() => {
  "use strict";
  const host = document.getElementById("platforms");
  if (!host) return;
  const flutter = "https://docs.flutter.dev/";
  const chrome = "https://support.google.com/chrome/answer/9658361?hl=ar&co=GENIE.Platform%3D";
  const routes = {
    web: {
      symbol: "globe", label: "الويب", title: "رابط واحد للهاتف والكمبيوتر", result: "رابط موقع",
      steps: [
        ["درّب مساعدك", "افتح ورشة البناء، أضف أمثلة عامة، واسأل سؤالًا جديدًا. إذا أعجبك رد المساعد، نزّل ملف HTML."],
        ["ارفع الصفحة", "سمِّ الملف index.html وضعه في أعلى المستودع العام. تأكّد أن أمثلة التدريب صالحة للمشاركة، فكل زائر يستطيع قراءة الملف."],
        ["انشر وجرّب", "فعّل GitHub Pages باتباع دليل النشر. افتح رابط الزائر على هاتفك وجرّب سؤالًا قبل مشاركة الرابط."]
      ],
      shortcut: "يمكن تثبيت بعض المواقع كتطبيق ويب من المتصفح. جرّب ذلك مع هذا الدليل. ملف HTML وحده لا يضمن خيار التثبيت أو العمل بلا إنترنت بعد النشر.",
      sources: [
        ["نشر موقع على GitHub", "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"],
        ["تثبيت تطبيقات الويب", "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing"]
      ]
    },
    android: {
      symbol: "phone", label: "أندرويد", title: "تطبيق لمتجر Google Play", result: "حزمة AAB",
      steps: [
        ["جهّز أدواتك", "ثبّت Flutter وأدوات Android Studio على الكمبيوتر. أنشئ مشروعًا جديدًا وشغّله على هاتف أو محاكي أندرويد."],
        ["ابنِ شاشة المحادثة", "أضف خانة السؤال وزر الإرسال ومكان الرد. انقل منطق المساعد ثم اختبر الأسئلة والكتابة بالعربية على الهاتف."],
        ["جهّز نسخة المتجر", "أعدّ حساب المطوّر ووقّع حزمة التطبيق AAB لإثبات مصدرها. ارفعها إلى Play Console واستوفِ متطلبات الاختبار قبل طلب النشر."]
      ],
      shortcut: "إذا كان هدفك أيقونة فقط، افتح رابط الموقع في Chrome. من قائمة المزيد ابحث عن التثبيت أو إضافة اختصار إلى الشاشة الرئيسية.",
      sources: [["أدوات أندرويد", flutter + "platform-integration/android/setup"], ["إصدار التطبيق", flutter + "deployment/android"], ["التثبيت عبر Chrome", chrome + "Android"]]
    },
    ios: {
      symbol: "phoneAdd", label: "آيفون", title: "تطبيق لمتجر App Store", result: "نسخة iOS",
      steps: [
        ["جهّز جهاز Mac", "ثبّت Flutter وXcode، أداة Apple لبناء التطبيقات. أنشئ المشروع وشغّله على محاكي آيفون."],
        ["اختبر مساعدك", "ابنِ شاشة السؤال والجواب وانقل منطق المساعد. اختبره على آيفون وتأكد أن لوحة المفاتيح لا تحجب زر الإرسال."],
        ["أرسل النسخة للمراجعة", "للنشر في المتجر، جهّز عضوية Apple للمطوّرين وتوقيع التطبيق. ارفعه إلى App Store Connect. يمكنك تجربته عبر TestFlight قبل طلب المراجعة."]
      ],
      shortcut: "لأيقونة على آيفون افتح رابط الموقع في Safari، واضغط مشاركة ثم إضافة إلى الشاشة الرئيسية. فعّل «فتح كتطبيق ويب» إن ظهر واضغط إضافة.",
      sources: [["إصدار تطبيق iOS", flutter + "deployment/ios"], ["إضافة موقع إلى شاشة آيفون", "https://support.apple.com/guide/iphone/iph42ab2f3a7/ios"]]
    },
    desktop: {
      symbol: "laptop", label: "الكمبيوتر", title: "برنامج لنظام الكمبيوتر", result: "نسخة لكل نظام",
      steps: [
        ["اختر نظامًا واحدًا", "ابدأ بالنظام الذي لديك. يدعم Flutter بناء برامج لأنظمة Windows وmacOS وLinux. جهّز أدوات التطوير المناسبة لنظامك."],
        ["صمّم نافذة قابلة للتغيير", "أنشئ مشروع سطح مكتب وأضف شاشة المساعد ومنطق الرد. جرّب تغيير حجم النافذة وإرسال السؤال بمفتاح Enter."],
        ["جهّز حزمة التوزيع", "ابنِ نسخة الإصدار واجمع ملفاتها في حزمة مناسبة للنظام. جرّب تثبيتها على جهاز آخر من النظام نفسه. كرّر البناء والاختبار لكل نظام إضافي."]
      ],
      shortcut: "لنافذة مستقلة للموقع، افتح الرابط في Chrome وابحث في قائمة المزيد عن «تثبيت الصفحة كتطبيق». قد تجد زر التثبيت في شريط العنوان.",
      sources: [["بناء تطبيق سطح المكتب", flutter + "platform-integration/desktop"], ["التثبيت على الكمبيوتر", chrome + "Desktop"]]
    }
  };
  const checked = new Set();
  host.innerHTML = `
    <div class="platform-choice" role="group" aria-label="اختر منصة">
      ${Object.entries(routes).map(([id, route]) => `<button type="button" data-platform="${id}" aria-controls="platform-path" aria-pressed="false"><span aria-hidden="true">${icon(route.symbol)}</span>${route.label}</button>`).join("")}
    </div>
    <div id="platform-path"></div>`;
  const path = host.querySelector("#platform-path");
  const buttons = host.querySelectorAll("[data-platform]");
  function update() {
    const count = path.querySelectorAll("input:checked").length;
    path.querySelector("progress").value = count;
    path.querySelector("[role=status]").textContent = count === 3 ? "راجعت الخطوات الـ3" : "راجعت " + count + " من 3";
  }
  function choose(id) {
    const route = routes[id];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.platform === id));
    path.innerHTML = `
      <section class="box" aria-labelledby="platform-name">
        <div class="between"><h2 id="platform-name">${route.title}</h2><strong class="platform-result">${route.result}</strong></div>
        <p>${id === "web" ? "أسهل بداية لمساعدك التعليمي. يحتاج الزائر إلى متصفح فقط." :
          'ملف HTML يفتح في المتصفح. لبناء تطبيق مستقل نستخدم هنا <a href="' + flutter + 'reference/supported-platforms">Flutter</a>، وهو إطار برمجة يدعم عدة أنظمة. تحتاج إلى مشروع برمجي جديد.'}</p>
        <fieldset>
          <legend>ضع علامة عند فهم كل خطوة</legend>
          ${route.steps.map(([title, text], i) => `
            <label class="platform-step"><input type="checkbox" value="${id}-${i}" ${checked.has(id + "-" + i) ? "checked" : ""}>
            <span><b>${i+1} · ${title}</b><span>${text}</span></span></label>`).join("")}
        </fieldset>
        <div class="platform-progress"><progress aria-label="الخطوات التي راجعتها" max="3"></progress><span role="status"></span></div>
      </section>
      <div class="platform-side">
        <div class="platform-tip">
          <h2>${icon("spark")} ${id === "web" ? "من الرابط إلى أيقونة" : "هل يكفيك تطبيق ويب؟"}</h2>
          <p>${route.shortcut}</p>
          <a class="btn sun" href="#build">ابنِ مساعدك ${icon("arrow")}</a>
          <a class="lightlink" href="#real">انشر ملف HTML</a>
        </div>
        <div class="box">
          <h2>${icon("book")} مراجع المنصة</h2>
          ${route.sources.map(([title, url]) => `<a class="platform-ref" href="${url}">${title} ${icon("next")}</a>`).join("")}
          <a class="go" href="#budget">احسب تكاليف التطبيق ${icon("arrow")}</a>
        </div>
      </div>`;
    update();
    if (!host.closest("[hidden]")) enter(path);
  }
  path.addEventListener("change", event => {
    const {value} = event.target;
    if (event.target.checked) checked.add(value);
    else checked.delete(value);
    update();
  });
  for (const button of buttons) button.onclick = () => {
    if (button.getAttribute("aria-pressed") !== "true") choose(button.dataset.platform);
  };
  choose("web");
})();
