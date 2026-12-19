(() => {
  "use strict";
  const root = document.getElementById("costs");
  if (!root) return;
  const get = name => root.querySelector("#cost-" + name);
  const check = (name, title, amount) => `
    <label><input id="cost-${name}" type="checkbox"><span>${title}</span><b>${amount}</b></label>`;
  const field = (name, title, value = 0, whole = false) => `
    <label>${title}<input type="text" inputmode="${whole ? "numeric" : "decimal"}" dir="ltr"
      id="cost-${name}" autocomplete="off" spellcheck="false" value="${value}" aria-describedby="cost-warning"></label>`;

  root.innerHTML = `
    <div class="cost-compact" aria-hidden="true">تكلفة السنة الأولى قبل العمولة <bdi dir="ltr" id="cost-compact"></bdi></div>
    <div class="box cost-options">
      <div class="between"><h2>${icon("route")} اختر ما تحتاجه</h2><button type="button" id="cost-reset">تصفير الحاسبة</button></div>
      <p>ابدأ بصفحة تعليمية على <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits">GitHub Pages</a> من مستودع عام مجانًا. للمتجر الإلكتروني أو الخدمة المدفوعة اختر استضافة تجارية مناسبة.</p>
      <fieldset class="picker">
        <legend>حسابات النشر الاختيارية</legend>
        ${check("play", "Google Play", "25 $ مرة واحدة")}
        ${check("apple", "Apple Developer", "99 $ سنويًا")}
      </fieldset>
      <p class="note">هذه رسوم للحساب. إذا دفعت <a href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=ar">تسجيل Google</a> سابقًا اتركه فارغًا. راجع <a href="https://developer.apple.com/programs/enroll/">عضوية Apple</a> بعملة بلدك.</p>

      <fieldset class="picker">
        <legend>من يستخدم الذكاء الاصطناعي؟</legend>
        ${check("plus", "أنا · ChatGPT Plus", "20 $ شهريًا")}
        ${check("claude", "أنا · Claude Pro", "20 $ شهريًا")}
        ${check("api", "مستخدمو تطبيقي · API", "حسب الاستخدام")}
      </fieldset>
      <p class="note"><a href="https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus">اشتراك Plus</a> و<a href="https://claude.com/pricing">Claude Pro</a> خياران شخصيان. نستخدم سعر الدفع الشهري لكل منهما. يمكنك بدء التدريب من دون أي اشتراك. عندما يرسل تطبيقك أسئلة إلى OpenAI عبر واجهة البرمجة API تدفع بشكل منفصل.</p>
      <div id="cost-usage" class="cost-inset" hidden>
        ${field("requests", "عدد الطلبات كل شهر", 10000, true)}
        <p>مثال افتراضي لكل طلب قصير وبدون تخزين مؤقت. يرسل التطبيق 1000 وحدة نصية ويستهلك الرد 200 وحدة مفوترة. الوحدة جزء من النص يُسمّى Token.</p>
        <p>بحسب <a href="https://developers.openai.com/api/docs/pricing">تسعير GPT-6 Luna القياسي</a> يكلف كل مليون وحدة إدخال 0.10 $، وكل مليون وحدة إخراج 0.50 $. قد يختلف طول النص الفعلي. المثال للنص فقط.</p>
        <strong>استهلاك شهري تقديري <bdi id="cost-ai" dir="ltr"></bdi></strong>
      </div>

      <fieldset>
        <legend>أضف عروض الأسعار التي حصلت عليها بالدولار</legend>
        <div class="cost-grid">
          ${field("build", "تصميم وبرمجة مرة واحدة")}
          ${field("hosting", "خادم وصيانة شهريًا")}
          ${field("domain", "نطاق وخدمات سنويًا")}
        </div>
      </fieldset>

      <div class="picker">${check("sell", "أبيع اشتراكًا في تطبيقي", "جرّب مثالًا")}</div>
      <div id="cost-sales" class="cost-inset" hidden>
        <p>الأرقام التالية افتراضية. عدّلها وفق عرضك ورسوم وسيلة الدفع. استخدم عمولة قناة بيع واحدة في كل تجربة.</p>
        <div class="cost-grid">
          ${field("price", "سعر الشهر بالدولار", 5)}
          ${field("count", "عدد المشتركين", 20, true)}
          ${field("fee", "العمولة %", 15)}
        </div>
        <p>تختلف <a href="https://support.google.com/googleplay/android-developer/answer/112622?hl=ar">رسوم Google Play</a> حسب السوق وشروط البيع. تشرح <a href="https://developer.apple.com/help/app-store-connect/manage-subscriptions/offer-auto-renewable-subscriptions/">Apple</a> كيف تتغير حصتك حسب مدة الاشتراك والبرنامج.</p>
      </div>
      <p id="cost-warning" role="alert"></p>
    </div>
    <div class="cost-report">
      <section class="cost-total" aria-labelledby="cost-title">
        <h2 id="cost-title">تكاليف السنة الأولى قبل عمولة البيع</h2>
        <strong id="cost-year" dir="ltr"></strong>
        <dl>
          <div><dt>مرة واحدة</dt><dd id="cost-once"></dd></div>
          <div><dt>كل شهر</dt><dd id="cost-monthly"></dd></div>
          <div><dt>كل سنة</dt><dd id="cost-annual"></dd></div>
          <div><dt>السنة التالية بنفس الأسعار</dt><dd id="cost-later"></dd></div>
        </dl>
        <p>نجمع التأسيس ورسوم السنة و12 شهرًا من التشغيل. كل المبالغ بالدولار الأمريكي.</p>
      </section>
      <div class="box" id="cost-revenue" hidden>
        <h2>${icon("quiz")} حصيلة أول 12 شهرًا</h2>
        <dl>
          <div><dt>إجمالي المبيعات</dt><dd id="cost-gross"></dd></div>
          <div><dt>عمولة البيع</dt><dd id="cost-commission"></dd></div>
          <div><dt>بعد العمولة</dt><dd id="cost-proceeds"></dd></div>
          <div><dt>بعد المصاريف أيضًا</dt><dd id="cost-net"></dd></div>
        </dl>
        <p id="cost-even"></p>
        <p class="note">نفترض ثبات عدد المشتركين طوال السنة وثبات مصاريف التشغيل. عدّل عدد طلبات API إذا زاد الاستخدام. لا يشمل الحساب الضرائب أو المبالغ المستردة.</p>
      </div>
      <p class="note">هذه محاكاة محلية بلا شراء. نحسب البنود المحددة فقط ونقرّب النتائج لأقرب سنت. روجعت الأسعار المرجعية في 19 ديسمبر 2026. راجع الروابط الرسمية قبل الدفع.</p>
      <p class="sr" role="status" aria-atomic="true" id="cost-live"></p>
    </div>`;

  // Keep integer cents for money and 1/10000 cents for API and percentage calculations.
  const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
  const unit = 10000;
  function display(id, amount) {
    const value = Math.round(Math.abs(amount) / unit);
    get(id).textContent = amount && !value ? (amount < 0 ? "> -$0.01" : "< $0.01")
      : dollars.format(Math.sign(amount) * value / 100);
  }
  function read(name, whole = false, limit = 999999) {
    const field = get(name);
    const text = field.value.trim().replace(",", ".");
    const valid = !text || ((whole ? /^\d+$/ : /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/).test(text) && Number(text) <= limit);
    field.setAttribute("aria-invalid", String(!valid));
    return valid ? Math.round(Number(text) * (whole ? 1 : 100)) : NaN;
  }
  function calculate() {
    const api = get("api").checked, sell = get("sell").checked;
    get("usage").hidden = !api;
    get("sales").hidden = get("revenue").hidden = !sell;
    const requests = api ? read("requests", true, 99999999) : 0;
    const once = read("build") + (get("play").checked ? 2500 : 0);
    const annual = read("domain") + (get("apple").checked ? 9900 : 0);
    const monthly = read("hosting") + (get("plus").checked ? 2000 : 0) + (get("claude").checked ? 2000 : 0);
    const price = sell ? read("price", false, 9999) : 0;
    const count = sell ? read("count", true, 50000) : 0;
    const fee = sell ? read("fee", false, 100) : 0;
    const invalid = Array.from(root.querySelectorAll('input[aria-invalid=true]')).find(el => !el.closest("[hidden]"));
    if (invalid) {
      const max = {fee: 100, count: 50000, price: 9999, requests: 99999999}[invalid.id.slice(5)] || 999999;
      get("warning").textContent = "راجع حقل «" + invalid.parentElement.textContent.trim() + "». اكتب " +
        (invalid.inputMode === "numeric" ? "عددًا صحيحًا" : "رقمًا بمنزلتين عشريتين كحد أقصى") + " بين 0 و" + max + " باستخدام 0–9.";
      root.querySelectorAll("dd, #cost-year, #cost-ai, #cost-compact").forEach(el => { el.textContent = "—"; });
      get("live").textContent = get("even").textContent = "";
      return;
    }
    get("warning").textContent = "";
    const usage = requests * (1000 * 0.10 + 200 * 0.50);
    const recurring = monthly * unit + usage;
    const nextYear = annual * unit + recurring * 12;
    const year = nextYear + once * unit;
    display("ai", usage);
    display("once", once * unit);
    display("annual", annual * unit);
    display("monthly", recurring);
    display("year", year);
    display("compact", year);
    display("later", nextYear);
    if (sell) {
      const gross = price * count * 12 * unit;
      const commission = price * count * 12 * fee;
      const perCustomer = price * 12 * (unit - fee);
      display("gross", gross);
      display("commission", commission);
      display("proceeds", gross - commission);
      display("net", gross - commission - year);
      get("even").textContent = !year ? "لا توجد تكاليف محدّدة لتغطيتها." : !perCustomer ?
        "لا يتبقى دخل لتغطية التكاليف. راجع السعر والعمولة." :
        "لتغطية المصاريف تحتاج إلى " + Math.ceil(year / perCustomer).toLocaleString("en-US") + " من المشتركين الذين يدفعون طوال السنة.";
    }
    get("live").textContent = "تكلفة السنة الأولى " + get("year").textContent +
      (sell ? " والحصيلة بعد المصاريف " + get("net").textContent : "");
  }
  root.addEventListener("input", calculate);
  get("reset").onclick = () => {
    root.querySelectorAll("input").forEach(input => {
      if (input.type === "checkbox") input.checked = false;
      else input.value = input.defaultValue;
      input.removeAttribute("aria-invalid");
    });
    calculate();
    enter(get("year"));
  };
  calculate();
})();
