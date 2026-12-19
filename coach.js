(() => {
  "use strict";
  const panel = $("helper"), response = $("response"), field = $("question");
  const bot = `<svg class="markFace coach-bot" viewBox="60 -70 480 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <g transform="translate(174 147.84)">
      <path d="M -29 -70 Q 0 -80 29 -70" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
      <ellipse rx="34" ry="50" fill="currentColor"/>
      <ellipse cx="-10" cy="-18" rx="10" ry="13" fill="var(--shine,#fff)"/>
      <circle cx="13" cy="19" r="4" fill="var(--shine,#fff)"/>
    </g>
  <g transform="translate(426 147.84)">
      <path d="M -29 -70 Q 0 -80 29 -70" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>
      <ellipse rx="34" ry="50" fill="currentColor"/>
      <ellipse cx="-10" cy="-18" rx="10" ry="13" fill="var(--shine,#fff)"/>
      <circle cx="13" cy="19" r="4" fill="var(--shine,#fff)"/>
    </g>
  <path d="M 274 252.72 Q 300 273.72 326 252.72" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round"/>
</svg>`;
  $("helperTitle").querySelector("i").outerHTML=bot;
  $("ask").querySelector("i").outerHTML=icon("chat");
  $("ask").setAttribute("aria-label", "اسأل مارك");
  panel.querySelector("p").textContent = "أقترح إجابات من دروسك على هذا الجهاز. لا أرسل سؤالك ولا أدخل حسابك.";
  field.placeholder = "كيف أنشر موقعي؟";
  field.autocomplete = "off";
  response.setAttribute("aria-atomic", "true");
  const byName = new Map(topics.map(topic => [topic[1], topic]));
  const publish = "GitHub Pages", upload = "Upload files", visit = "Visit site";
  const related = {
    [publish]: [upload, visit], [upload]: ["Commit", publish], [visit]: ["404", publish],
    "404": [visit, "Branch"], "Upload / Publish": [upload, publish],
    Commit: ["History", "Branch"], History: ["Commit", "Branch"],
    Branch: ["Create branch", "Pull request"], "Create branch": ["Pull request", "Branch"],
    "Pull request": ["Conflict", "Branch"], Conflict: ["Pull request", "History"],
    CSS: ["HTML", publish], HTML: ["CSS", publish], Markdown: ["Commit", "History"],
    Private: ["Repository", publish], Repository: ["Private", upload], Git: ["Repository", "Commit"]
  };
  const aliases = {
    [publish]: "نشر انشر ننشر نشره بنشر انشره انشرها استضيف بيجز بيج githubpages publish hosting مجاني مجانا استضافه settings",
    [upload]: "رفع ارفع ارفعه ارفعها برفع رفعت فايل ملفاتي ملفين ترفع ابلود",
    [visit]: "لينك اللينك رابط رابطها رابطه انسخ اشارك ابعت ارسل شارك عنوانه url",
    Repository: "ريبو مستودعي مستودعات ريبوزتوري repository مشروع مستودع",
    Commit: "كوميت بحفظ احفظه حفظت حفظ save",
    Branch: "برانش فروع فرعي ماين", Private: "خصوصيه خصوصيتي باسورد password سريه",
    "Pull request": "ادمج merge دمج", "404": "خربان معطل بيضاء",
    Markdown: "ريدمى ماركداون", History: "ارجع رجع استرجع ضاع انحذف"
  };
  // Allow one inserted, missing, substituted or transposed letter in longer words.
  function closeWord(a, b) {
    if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
    if (a.length < b.length) return closeWord(b, a);
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length !== b.length) return a.slice(i + 1) === b.slice(i);
    return a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  const ignore = new Set(normal("كيف ما ماذا من عند لم لا في هي لي أو ثم هو على أين عن إلى هل بعد لماذا أجد وين شو ايش اريد بدي ممكن يعني اعمل هذا عندي").split(" "));
  const words = text => [...new Set(normal(text).split(" ").map(w => w.replace(/^وال|^ال/, ""))
    .filter(w => w.length > 1 && !ignore.has(w)))];
  const index = topics.map(([title, name, tags]) => ({
    title: normal(title), name, keys: words(title + " " + name + " " + tags),
    synonyms: words(aliases[name] || "")
  }));
  function resolve(query) {
    const exact = index.find(item => item.title === query || normal(item.name) === query);
    if (exact) return exact.name;
    if (/404|ما (يفتح|اشتغل|يشتغل|بيفتح|عم يفتح)|لا يعمل|لم يفتح|مش شغال|مو شغال/.test(query)) return "404";
    if (/خصوصي|كلمه (مرور|سر)|باسورد|مفتاح سري/.test(query)) return "Private";
    if (/لم يتغير|ما تغير|لم يظهر|ما ظهر/.test(query)) return "Branch";
    if (/رفع.*نشر|نشر.*رفع/.test(query) && /فرق|رفعت.*(ما |لم )/.test(query)) return "Upload / Publish";
    if (/رفعت.*(بعدين|التالي|انشر|وانشر)/.test(query)) return publish;
    if (/رابط|لينك|github io|visit site|\burl\b/.test(query)) return visit;
    if (/انش.*فرع|فرع جديد|create branch/.test(query)) return "Create branch";
    if (/انش.*مستودع|مستودع جديد|اعمل ريبو/.test(query)) return "Repository";
    const tokens = words(query);
    let best = 0, result;
    for (const {name, keys, synonyms} of index) {
      let score = 0;
      for (const word of tokens) {
        if (synonyms.includes(word)) score += 6;
        else if (keys.includes(word)) score += 4;
        else if ([...keys, ...synonyms].some(k => closeWord(word, k))) score += 2;
      }
      if (score > best) { best = score; result = name; }
    }
    return result;
  }

  function current(view) {
    if (view==="journey"&&window.journey?.hint) return {...window.journey.hint(),target:view,suggestions:["Codex","Upload files","Visit site"]};
    if (Object.hasOwn(workshops,view)) return {title:workshops[view][0],text:workshops[view][1],target:view,suggestions:["Assistant","Codex","Costs"]};
    if (view === "publish") {
      const {at, sub} = training;
      const [title, , why, explanation] = phases[at];
      const hints = [
        "اترك الاسم الجاهز واختر «عام» لهذا المثال فقط. اضغط Create repository. تظل ملفاتك الحقيقية كما هي.",
        ["اضغط «رفع ملف موجود» تحت عبارة المستودع الفارغ.", "اضغط «اختر ملفاتك» لفتح مجلد التدريب.",
          "حدّد index.html وstyle.css فقط، ثم اضغط «فتح المحدّد». اترك الملاحظات الشخصية والملف المضغوط."][sub],
        "اكتب «إضافة أول صفحة» في رسالة الحفظ ثم اضغط Commit changes لتسجيل النسخة.",
        sub ? "اختر Pages لفتح إعدادات نشر الموقع." : "اضغط Settings بجوار Code في المستودع التجريبي.",
        "اختر Deploy from a branch ثم main و‎/(root)‎، لأن index.html في المستوى الأول. اضغط Save.",
        sub ? "اكتمل النشر التجريبي. اضغط Visit site لمشاهدة ما سيراه الزائر." : "اضغط «تحقّق من الحالة» لتعرف إن كان النشر قد اكتمل.",
        "اختر عنوان github.io لعرض الصفحة للزائر. عنوان github.com يعرض ملفات المشروع.",
        sub ? "اضغط Enter لفتح الرابط، ثم تحقّق من ظهور الصفحة." : "اضغط «لصق الرابط» لوضع العنوان في شريط المتصفح التدريبي.",
        "انتهت المحاكاة. رابط التدريب افتراضي. افتح خطوات التطبيق الحقيقي لتحصل على رابط يمكن مشاركته."
      ];
      const next = ["Private", upload, "Commit", publish, publish, "404", visit, visit, publish][at];
      return {title: "خطوة " + (at + 1) + " · " + title, text: hints[at], why, explanation,
        target: at === 8 ? "real" : view, suggestions: [next]};
    }
    if (view === "branch") {
      const [title, text] = branchSteps[step];
      return {title, text, target: step === 4 ? "lab" : view, suggestions: ["Create branch", "Pull request"]};
    }
    if (view === "edit") {
      const text = !$("writing").hidden ? "اكتب هدفًا جديدًا أو جرّب المثال ثم عاين الفرق قبل الحفظ."
        : !$("comparing").hidden ? "قارن النصين ثم اكتب سبب التغيير في رسالة الحفظ وأكّد التعديل."
        : "راجع سجل النسخ. يمكنك الآن تنسيق دفتر التعلّم.";
      return {title: lesson(view)[2], text, target: $("committed").hidden ? view : "markdown", suggestions: ["Commit", "History"]};
    }
    if (view === "real") return {title: "من التدريب إلى النشر", text: "استخدم مشروعًا منفصلًا بملفات عامة فقط. اتبع القائمة في هذه الصفحة ثم اختبر رابط الزائر.", target: view, suggestions: [upload, visit]};
    if (lesson(view)) return {title: lesson(view)[2], text: lesson(view)[5], target: view,
      suggestions: view === "lab" ? ["CSS", "HTML"] : view === "markdown" ? ["Markdown", "Commit"] : ["Repository", "Branch"]};
    const next = lesson(state.missed[0]) || lessons.find(([id]) => !state.done.includes(id));
    return next ? {title: next[2], text: next[3], target: next[0], suggestions: ["Repository", upload, publish]}
      : {title: "أكملت المسار", text: "جرّب نشر صفحة حقيقية من ملفات عامة فقط.", target: "real", suggestions: [publish, visit]};
  }

  // app.js routes the header, quick questions and submitted searches through this handler.
  window.answer = (input, focus=true) => {
    const view = helperFrom;
    const context = current(view);
    const query = normal(input);
    const guidance = !input.trim() || /^(ماذا افعل( الان)?|شو اعمل( هلا)?|وين ابدا|كيف ابدا|من اين ابدا|الخطوه التاليه|ساعدني|وين وصلت|التالي|وبعدين|بعدها|ماذا بعد|شو الخطوه الجايه|ايش اسوي|ماذا اضغط)$/.test(query);
    const explain = context.why && (query === normal(context.why) || /^(ليش|لماذا|اشرح اكثر)$/.test(query));
    const name = !guidance && !explain ? resolve(query) : null;
    const topic = byName.get(name);
    const {title, text, target} = topic ? {title: topic[0], text: topic[3], target: topic[4]} :
      explain ? {title: context.why, text: context.explanation, target: view} : context;
    const message = !guidance && !explain && !topic ? "<p>لم أجد جوابًا مطابقًا. إليك اقتراحًا لمتابعة التعلّم.</p>" : "";
    const action = target === view ? '<a href="#'+view+'" class="go coach-return">متابعة من حيث توقفت</a>' :
      target === "real" ? '<a class="go" href="#real">خطوات النشر الحقيقي</a>' :
      topic ? linkTo(target) : '<a class="go" href="#' + target + '">ابدأ التمرين ' + icon("arrow") + '</a>';
    const followups = (related[name] || context.suggestions).filter(key => key !== name).map(key => byName.get(key)?.[0]).filter(Boolean);
    if (topic || explain) followups.unshift("ماذا أفعل الآن؟");
    else if (context.why) followups.unshift(context.why);
    for (const button of panel.querySelectorAll(".quick button")) {
      button.hidden=followups.some(label=>normal(label)===normal(button.dataset.query))||normal(button.dataset.query)===normal(title);
    }
    response.dataset.narrate=topic?"coach"+(topics.indexOf(topic)+1):!explain&&!guidance?"helperFallback":view==="publish"?(explain?"pubWhy":"publish")+(training.at+1):view==="journey"?(explain?"jWhy":"journey")+window.journey.step():view;
    response.innerHTML = `${message}<div class="answer"><h3 tabindex="-1">${title}</h3><p>${text}</p>${action}</div><div class="coach-prompts"></div>`;
    for (const label of followups) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = button.dataset.query = label;
      response.lastElementChild.append(button);
    }
    if (focus && !panel.hidden) {
      response.querySelector("h3").focus({preventScroll: true});
      response.querySelector(".answer").scrollIntoView({block: "nearest"});
    }
    panel.classList.toggle("coach-reply");
  };
  if(!panel.hidden)window.answer(field.value,false);
})();
