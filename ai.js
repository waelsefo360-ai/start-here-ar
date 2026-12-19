(() => {
  const root = document.getElementById("aiLessons");
  if (!root) return;
  const chatGuide = "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt";
  const codeGuide = "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan";
  const tools = [
    {
      key:"chatgpt", name:"ChatGPT", symbol:"chat", title:"اشرح فكرتك لشات جي بي تي",
      step:"افتح المحادثة واكتب ما تريد، ولمن، وبأي شكل تفضّل الجواب. اضغط إرسال، ثم اطلب تبسيط أي خطوة غامضة في المحادثة نفسها.",
      url:"https://chatgpt.com/", guide:chatGuide, source:"كيف تكتب طلبًا واضحًا؟",
      prompt:"أنا مبتدئ وأريد تطبيق مهام على الهاتف. اقترح لي 3 وظائف أساسية، واشرح كل وظيفة بجملة عربية قصيرة دون شيفرة.",
      example:"أضف مهمة بكتابة اسمها. اعرض مهام اليوم في قائمة. ضع علامة بجوار المهمة عند إنجازها.",
      follow:"اشرح أول وظيفة بمثال من يوم طالب، ثم اسألني إن كنت جاهزًا للخطوة التالية."
    },
    {
      key:"claude", name:"Claude", symbol:"markdown", title:"رتّب ملاحظاتك مع كلود",
      step:"كلود مساعد محادثة من Anthropic لمن بلغوا 18 عامًا. اكتب له بلغتك، والصق ملاحظاتك مع وصف النتيجة المطلوبة. راجع ما فهمه وصحّح أي افتراض.",
      url:"https://claude.ai/", guide:"https://support.claude.com/en/articles/8114491-get-started-with-claude", source:"دليل كلود للمبتدئين",
      prompt:"رتّب أفكاري لتطبيق مهام في مجموعتين، ضروري الآن ويمكن تأجيله. أريد إضافة مهمة، ووضع علامة إنجاز، وتغيير لون الخلفية. اشرح سبب التأجيل.",
      example:"نحتاج الآن إلى إضافة مهمة وتحديد إنجازها. يمكن تأجيل تغيير الخلفية لأن التطبيق يؤدي وظيفته من دونها.",
      follow:"اكتب لي وصفًا من سطرين للنسخة الأولى، والتزم بالوظائف الضرورية فقط."
    },
    {
      key:"codex", name:"Codex", symbol:"tools", title:"نفّذ تعديلًا مع كودكس",
      step:"سجّل الدخول بحساب ChatGPT، واختر مشروعًا تجريبيًا تملك صلاحية تعديله. حدّد التغيير وطريقة اختباره. راجع الملفات المعدّلة وجرّب النتيجة بنفسك.",
      url:"https://chatgpt.com/codex", guide:codeGuide, source:"دليل بدء استخدام كودكس",
      prompt:"افحص مشروع المهام هذا. أضف زرًا بجانب كل مهمة لتحديد إنجازها. اختبر أن الضغط مرتين يعيد الحالة الأصلية. اذكر الملفات المعدّلة وما تعذّر اختباره. لا تنشر التغيير.",
      example:"جرّب هذا الاختبار بنفسك. أضف مهمة «أقرأ صفحة»، واضغط زر الإنجاز مرتين. هل عادت المهمة إلى حالتها الأولى؟",
      follow:"أرني التغييرات واشرح لي كيف أجرّبها على هاتفي قبل النشر."
    }
  ];
  root.innerHTML = `
    <div class="aiChooser" role="group" aria-label="اختر أداة للتدريب">
      ${tools.map(t=>`<button data-tool="${t.key}" aria-controls="aiDemo"><span aria-hidden="true">${icon(t.symbol)}</span><bdi>${t.name}</bdi></button>`).join("")}
    </div>
    <div class="split">
      <article class="box" id="aiDemo">
        <h2 id="aiTitle" aria-live="polite"></h2>
        <p id="aiStep"></p>
        <a class="aiSource" id="aiGuide"></a>
        <label for="aiPrompt">جرّب تعديل هذا الطلب</label>
        <textarea rows="4" id="aiPrompt" maxlength="1600" aria-describedby="aiPrivacy"></textarea>
        <p id="aiPrivacy">تدريب محلي. لا يُرسل نصّك لأي أداة. تجنّب مشاركة الأسرار وكلمات المرور.</p>
        <div class="buttons">
          <button id="aiCopy" class="primary">${icon("edit")} انسخ الطلب</button>
          <a id="aiLaunch" class="btn"></a>
        </div>
        <p id="aiCopied" role="status"></p>
        <button id="aiTry" aria-expanded="false" aria-controls="aiReply">${icon("eye")} شاهد مثالًا للمتابعة</button>
        <div id="aiReply" class="answer" hidden></div>
      </article>
      <aside class="box">
        <h2>${icon("spark")} متى أستخدم كل أداة؟</h2>
        <p>لنأخذ تطبيق مهام واحدًا. يمكنك التخطيط وطلب شرح الشيفرة في محادثة <bdi>ChatGPT</bdi>، أو تنظيم أفكارك مع <bdi>Claude</bdi>. تتداخل قدراتهما في الشرح والكتابة.</p>
        <p>يتخصّص <bdi>Codex</bdi> في البرمجة. عند إتاحة المشروع والصلاحيات المناسبة له، يمكنه تعديل الملفات وتشغيل الاختبارات. وجود شيفرة في ردّ المحادثة وحده لا يعني أن تطبيقك تغيّر.</p>
        <div class="aiSources">${icon("book")} <a class="aiSource" href="${chatGuide}">كتابة الطلبات</a><a class="aiSource" href="https://openai.com/codex/">مهام كودكس</a><a class="aiSource" href="${tools[1].guide}">قدرات كلود</a></div>
        <div id="aiQuiz" role="group" aria-labelledby="aiQuestion">
          <h3 id="aiQuestion">تريد إصلاح زر داخل مشروعك. أي طلب يوضّح المطلوب ويختبر النتيجة؟</h3>
          <button>اشرح لي كيف تعمل الأزرار.</button>
          <button>أصلح زر الإضافة في المشروع، واختبر أن كل ضغطة تضيف مهمة واحدة.</button>
          <p id="aiFeedback" role="status"></p>
        </div>
        <a href="#journey" class="go">حوّل الفكرة إلى تطبيق ${icon("arrow")}</a>
      </aside>
    </div>`;
  const get = id=>root.querySelector("#"+id);
  const field = get("aiPrompt");
  const chooser = [...root.querySelectorAll(".aiChooser button")];
  const drafts = tools.map(t=>t.prompt);
  let current = 0;
  function choose(index) {
    current = index;
    const t = tools[index];
    chooser.forEach((btn,i)=>btn.setAttribute("aria-pressed",String(i===index)));
    get("aiTitle").textContent=t.title;
    get("aiStep").textContent=t.step;
    get("aiGuide").href=t.guide;
    get("aiGuide").textContent=t.source;
    get("aiLaunch").href=t.url;
    get("aiLaunch").innerHTML=`افتح <bdi>${t.name}</bdi>`;
    field.value=drafts[index];
    get("aiCopied").textContent="";
    get("aiReply").hidden=true;
    get("aiTry").setAttribute("aria-expanded","false");
    get("aiReply").innerHTML=`<b>محاكاة ثابتة للطلب الأصلي</b><p>${t.example}</p><b>ثم اسأل في المحادثة نفسها</b><p>${t.follow}</p>`;
    if (!root.closest("[hidden]")) enter(get("aiDemo"),0,5);
  }
  chooser.forEach((btn,i)=>btn.onclick=()=>choose(i));
  choose(0);
  field.oninput=()=>{
    drafts[current]=field.value;
    get("aiCopied").textContent="";
  };
  get("aiCopy").onclick=async()=>{
    const text=field.value.trim(), index=current;
    if (!text) {
      get("aiCopied").textContent="اكتب طلبًا أولًا.";
      field.focus();
      return;
    }
    const unchanged=()=>index===current && field.value.trim()===text && !root.closest("[hidden]");
    try {
      await navigator.clipboard.writeText(text);
      if (unchanged())window.markClipFeedback?.("copied","#aiCopied");
      if (unchanged()) get("aiCopied").textContent="نُسخ الطلب. افتح الأداة والصقه في خانة الرسالة، ثم راجعه قبل الإرسال.";
    } catch {
      if (!unchanged()) return;
      field.focus();
      field.select();window.markClipFeedback?.("copyHelp","#aiCopied");
      get("aiCopied").textContent="تعذّر النسخ التلقائي. اختر «نسخ» للنص المحدّد.";
    }
  };
  get("aiTry").onclick=()=>{
    const reply=get("aiReply");
    reply.hidden=!reply.hidden;
    get("aiTry").setAttribute("aria-expanded",String(!reply.hidden));
    if(!reply.hidden) enter(reply);
  };
  const answers=[...get("aiQuiz").querySelectorAll("button")];
  answers.forEach((btn,i)=>btn.onclick=()=>{
    answers.forEach(b=>b.setAttribute("aria-pressed",String(btn===b)));
    const feedback=get("aiFeedback");
    feedback.textContent=i===1?"أحسنت! حدّدت الزر ووصفت كيف تتحقّق من الإصلاح.":"هذا طلب شرح. جرّب الخيار الذي يحدّد الزر وكيف تعرف أن المشكلة حُلّت.";
    feedback.classList.toggle("aiRetry",i===0);
    enter(feedback);
  });
})();
