(() => {
 "use strict";
 const root=$("course");
 const sources={
  plan:["كتابة طلب واضح · OpenAI","https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"],
  start:["بدء العمل في مجلد · OpenAI","https://learn.chatgpt.com/docs/quickstart"],
  codex:["استخدام Codex · OpenAI","https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"],
  store:["التخزين في المتصفح · MDN","https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
  upload:["رفع الملفات · GitHub","https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository"],
  branch:["إعداد مصدر النشر · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site"],
  pages:["رابط الموقع · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"]
 };
 const chapters=[
  ["الفكرة","idea","اكتب فكرتك بكلماتك","ابدأ بشخص واحد ومشكلة واحدة. اختر مثالًا لتعبئة الحقول، ثم عدّلها لتشبه فكرتك.","جملة تصف أول شيء يمكن للمستخدم فعله.",
   "لماذا نبدأ بميزة واحدة؟","«أريد تطبيقًا رائعًا» لا يحدّد ما ستجرّبه. «أنسى واجباتي، أريد تسجيل الواجب وشطبه عند إنجازه» تعطيك اختبارًا واضحًا. اترك الحسابات والتنبيهات لنسخة لاحقة.",
   "هل أحتاج إلى خبرة أو حساب؟","للتدريب هنا يكفي المتصفح. عند التطبيق الفعلي ستستخدم ChatGPT للتخطيط وCodex للعمل في مجلد على الكمبيوتر، وحساب GitHub للنشر. قد تختلف الأدوات والحدود حسب حسابك.",["plan"]],
  ["الطلب","chat","ابدأ محادثة مع ChatGPT","انسخ الطلب، وافتح محادثة جديدة، والصقه في خانة الرسالة. راجع النص واضغط إرسال. ارجع إلى هذا الدرس بعد قراءة الرد.","خطة تصف شاشة واحدة وخطوات يمكنك تجربتها.",
   "ما الذي يجعل الطلب واضحًا؟","قل لمن تبني التطبيق، وما المشكلة، وما الحد الأدنى المطلوب. حدّد شكل الإجابة وطريقة الاختبار. إذا سأل عن تفاصيل مجهولة فقل له أن يقترح أبسط خيار ويشرح السبب.",
   "ماذا أكتب إذا كان الرد معقّدًا؟","أرسل في المحادثة نفسها «اشرحها كأنني أفتح أول مشروع في حياتي. اختصر الخطة في 3 أفعال أجرّبها بنفسي. ماذا سأرى بعد كل ضغطة؟»",["plan"]],
  ["الخطة","quiz","راجع الخطة قبل البرمجة","اقرأ الخطة المقترحة. اكتب بدلها خلاصة الرد الذي وافقت عليه من ChatGPT إن أردت. سيصبح هذا النص جزءًا من طلب Codex.","مواصفات بسيطة تستطيع مراجعتها بنفسك.",
   "كيف أعرف أن الخطة قابلة للتنفيذ؟","تخيّل شخصًا يفتح التطبيق للمرة الأولى. ماذا يكتب؟ أي زر يضغط؟ ماذا سيتغيّر؟ كلمة «سهل» رأي، أما «أضغط إضافة فيظهر سطر واحد» فنتيجة يمكن فحصها.",
   "متى أحتاج إلى خادم؟","المثال يحفظ البيانات في متصفح كل شخص. إذا احتجت حسابات أو بيانات مشتركة بين أجهزة أو مفتاح ذكاء اصطناعي خاصًا، فسوف تحتاج خدمة خلفية مناسبة. اطلب أولًا نموذجًا تجريبيًا ببيانات وهمية.",["plan","store"]],
  ["البناء","tools","سلّم الخطة إلى Codex","على الكمبيوتر أنشئ مجلدًا فارغًا باسم my-first-app. سجّل الدخول إلى تطبيق ChatGPT للكمبيوتر واختر Codex، ثم افتح هذا المجلد كمشروع. الصق المهمة وأرسلها.","ملف index.html داخل المجلد، وتقرير بما جُرّب فعلًا.",
   "ما معنى ملف واحد؟","HTML يحدّد عناصر الشاشة، وCSS يضبط شكلها، وJavaScript يجعل الأزرار تعمل. يمكن جمعها في index.html وفتحه بمتصفحك دون أوامر أو تثبيت مكتبات.",
   "لم أجد Codex أو لم يظهر الملف","راجع توفر Codex في حسابك وإصدار تطبيق الكمبيوتر. تأكد أن المجلد المفتوح هو مجلد التجربة، وراجع أي طلب صلاحية قبل قبوله. إذا وصل شرح فقط، اكتب «أنشئ الملف فعليًا في المجلد المفتوح وأخبرني بمكانه». يمكنك إكمال المثال هنا من الهاتف.",["codex","start"]],
  ["التجربة","test","اختبر قبل أن تنشر","افتح ملف Codex من المجلد بالنقر عليه مرتين. جرّب الأزرار وضيّق عرض المتصفح. أو تدرّب هنا بإضافة عنصر ثم علّمه كمكتمل واحذفه.","تطبيق يعمل عند فتحه وتجربته، وملف جاهز للرفع.",
   "كيف أبلّغ Codex عن خطأ؟","اذكر ما فعلته وما توقّعت وما حدث. مثال «عندما أضغط إضافة مرة واحدة يظهر سطران. أصلح التكرار مع الحفاظ على التصميم، ثم اختبر النقر ومفتاح Enter وأخبرني بالنتيجة». افتح الملف المحدّث وكرّر التجربة.",
   "لماذا تختفي بياناتي على جهاز آخر؟","ملف المثال يحفظ القائمة في المتصفح إن كان التخزين متاحًا. لا يزامنها بين الأجهزة. قد يقيّد المتصفح التخزين عند فتح ملف محلي مباشرة. عند نشر الموقع جرّب تحديث الصفحة أيضًا.",["store","codex"]],
  ["الرفع","up","ضع ملفك في مستودع GitHub","المستودع مجلد مشروع له سجلّ تعديلات. افتح حساب GitHub وسجّل الدخول. أنشئ مستودعًا جديدًا للمثال، ثم ارفع index.html فقط.","يظهر index.html مباشرة في تبويب Code على فرع main.",
   "ما الفرق بين الرفع والنشر؟","الرفع يضع ملف المشروع في GitHub، وحفظ التغييرات يسجّل نسخة منه. النشر في الخطوة التالية يجعل المتصفح يعرض التطبيق للزائر من رابط مستقل.",
   "لدي مستودع أو أكثر من ملف","في مستودع موجود اختر Add file ثم Upload files. إذا أنشأ Codex ملفات إضافية فارفع الملفات اللازمة مع مجلداتها، أو اطلب دمج المثال في ملف واحد. لا ترفع ZIP أو كلمات المرور أو ملفات الإعدادات الخاصة. راجع كل ملف قبل الحفظ.",["upload","pages"]],
  ["النشر","rocket","شغّل GitHub Pages","في مستودعك افتح Settings ثم Pages. تحت Build and deployment اختر Deploy from a branch، ثم حدّد مكان ملفك واضغط Save. تدرّب هنا على مطابقة الإعدادات.","بدء عملية النشر في Actions، ثم ظهور Visit site بعد نجاحها.",
   "ما الفرع وما معنى الجذر؟","الفرع مسار لنسخ مشروعك. نستخدم هنا main، وهو الفرع الذي رفعنا إليه الملف. الجذر هو المستوى الأول للمستودع. إذا رأيت index.html بجوار اسم مجلد آخر، فهو في الجذر.",
   "لا أجد Pages أو لا يظهر الفرع","افتح إعدادات المستودع نفسه وتأكد من صلاحية إدارته. احفظ أول ملف حتى يظهر الفرع. في الخطة المجانية استخدم مستودعًا عامًا جديدًا خاليًا من الأسرار. إذا كان اسم الفرع مختلفًا فاختر الفرع الذي يحتوي صفحة البداية.",["branch","pages"]],
  ["الرابط","link","خذ رابط الزوّار وجرّبه","ارجع إلى Settings ثم Pages. عند ظهور Visit site اضغطه وانسخ عنوان الصفحة التي تفتح. جرّبه دون تسجيل دخول، وأضف عنصرًا لتتأكد أن التطبيق يعمل.","رابط يفتح التطبيق للناس ويظل نفسه عند تحديث ملفاتك.",
   "ظهر 404 أو بقي الإصدار السابق","قد يستغرق النشر حتى 10 دقائق. تحقّق من نجاح العملية في Actions ومن كتابة index.html بأحرف صغيرة في مصدر النشر المحدد. انسخ الرابط من Visit site وحدّث الصفحة بعد اكتمال النشر.",
   "كيف أعدّل التطبيق لاحقًا؟","صف التغيير لـ Codex في المجلد نفسه. اختبر الملف المعدّل وارفعه إلى المستودع نفسه بالاسم والمسار نفسيهما. احفظ التعديل على فرع النشر، وانتظر نجاحه ثم افتح رابطك السابق.",["pages","branch"]]
 ];
 const examples={
  tasks:["مهامي اليوم","طالب ينسى واجباته","أريد أن أكتب كل واجب وأضع علامة عند إنجازه وأحذفه عند الحاجة.","مراجعة درس العلوم"],
  shopping:["سلة البيت","شخص يجهّز مشتريات الأسبوع","أريد تسجيل ما ينقص البيت وتحديد ما اشتريته وحذف ما لم أعد أحتاجه.","حليب"]
 };
 const data={kind:"tasks",name:"",audience:"",idea:"",plan:"",user:"",repo:"my-first-app",address:"",note:""};
 let at=1,keep=false,notice="",preview=[],proof=[false,false,false];
 const sessionKey="start-here-ar.journey.1";
 function preset(key){
  data.kind=key;
  [data.name,data.audience,data.idea]=examples[key]||["","",""];
  data.plan="";
 }
 preset("tasks");
 const maximum={name:56,audience:100,idea:500,plan:1200,user:39,repo:60,address:240,note:350};
 try{
  const saved=JSON.parse(window.sessionStorage.getItem(sessionKey));
  if(saved&&["tasks","shopping","custom"].includes(saved.kind)){
   keep=true;data.kind=saved.kind;
   for(const k of Object.keys(maximum))if(typeof saved[k]==="string")data[k]=saved[k].slice(0,maximum[k]);
   if(Number.isInteger(saved.at)&&saved.at>=1&&saved.at<=8)at=saved.at;
  }
 }catch{/* The course also works without browser storage. */}
 const persist=()=>{
  try{
   if(keep)window.sessionStorage.setItem(sessionKey,JSON.stringify({...data,at}));
   else window.sessionStorage.removeItem(sessionKey);
   notice="";
  }catch{keep=false;notice="تعذّر حفظ المسوّدة في التبويب. نزّل ملاحظات الرحلة قبل المغادرة.";}
  if($("jPrivacy"))$("jPrivacy").textContent=notice|| (keep?"المسوّدة محفوظة في هذا التبويب. أزل العلامة لمسح النسخة المحفوظة.":"عند مغادرة الموقع قد تفقد نصوصك. نزّلها أو اختر حفظها في التبويب.");
 };
 const clean=k=>data[k].trim();
 const userName=()=>clean("name")||"تطبيقي";
 const taskName=()=>examples[data.kind]?.[3]||examples.tasks[3];
 const idea=()=>clean("idea")||"تسجيل المهام اليومية وتحديد المنجز منها";
 const audience=()=>clean("audience")||"مستخدم مبتدئ";
 const request=()=>`أنا مبتدئ. اسم فكرتي «${userName()}» وأبنيها من أجل ${audience()}.
فكرتي بكلماتي
${idea()}

ساعدني في تحديد أول نسخة لتطبيق ويب عربي يعمل على الهاتف والكمبيوتر. أريد شاشة واحدة دون حسابات أو خادم. اسألني سؤالًا واحدًا إذا احتجت توضيحًا.
صف الشاشة ثم اقترح 3 أفعال أساسية. لكل فعل اكتب ما يفعله المستخدم وما يراه بعدها. أعطني اختبارًا بسيطًا واذكر ما نؤجّله. اكتفِ بالخطة الآن.`;
 const defaultPlan=()=>data.kind==="custom"?`هدفي هو ${idea()}
صمّم شاشة واحدة لهذا الهدف. حدّد أول إجراء للمستخدم، والنتيجة المرئية بعده، وما يحدث عند ترك الحقل فارغًا. استخدم بيانات تجريبية فقط.`:
 `شاشة بعنوان «${userName()}» فيها حقل وزر إضافة وقائمة.
1. أكتب «${taskName()}» وأضغط إضافة فيظهر عنصر واحد. تجاهل النص الفارغ.
2. أضع علامة بجواره فيتغير شكله وعدّاد المنجز، وأستطيع إلغاء العلامة.
3. أضغط حذف فيختفي ذلك العنصر وحده.
احفظ القائمة في هذا المتصفح إن أمكن. نؤجّل تسجيل الدخول والمزامنة.`;
 const plan=()=>clean("plan")||defaultPlan();
 const build=()=>`اعمل داخل مجلد المشروع المفتوح فقط. أنشئ تطبيق ويب عربيًا اسمه «${userName()}» من أجل ${audience()}.
الهدف
${idea()}

الخطة التي راجعتها
${plan()}

نفّذ ملفًا واحدًا اسمه index.html يضم HTML وCSS وJavaScript. اجعل اتجاه الكتابة من اليمين إلى اليسار والأرقام 0–9. صمّم أزرارًا واضحة للمس. يجب أن يعمل الملف مباشرة دون تثبيت أو اتصال بخدمة أو مفاتيح سرية. لا تستبدل أي ملف موجود دون سؤالي.
اختبر الوظائف الأساسية والإدخال الفارغ في عرض هاتف وكمبيوتر إن أمكن. اذكر ما اختبرته فعلًا وما تعذّر، وأخبرني بمكان الملف وكيف أفتحه وأتحقق منه بنفسي. لا ترفع الملفات ولا تنشرها.`;
 const field=(k,id,label,extra="",rows=0)=>`<label for="${id}">${label}</label>${rows?`<textarea`:`<input type="text"`} id="${id}" data-jkey="${k}" maxlength="${maximum[k]}" autocomplete="off" ${extra}${rows?` rows="${rows}"></textarea>`:">"}`;
 const ticks=list=>`<ol class="jActions">${list.map(line=>`<li>${line}</li>`).join("")}</ol>`;
 const callout=txt=>`<p class="jTip">${txt}</p>`;
 const pad=(text,label)=>`<textarea id="jText" dir="rtl" readonly aria-label="${label}" rows="9">${escapeText(text)}</textarea>
 <div class="buttons"><button id="jCopy" class="primary">${icon("link")} ${label}</button></div><p id="jCopied" role="status" class="note"></p>`;
 const pages=[
 ()=>`<h3>اختر نقطة البداية</h3><div class="jChoices">${[["tasks","مهامي"],["shopping","مشترياتي"],["custom","فكرتي"]].map(([k,label])=>`<button data-example="${k}" aria-pressed="${data.kind===k}">${icon({tasks:"list",shopping:"shopping",custom:"edit"}[k])}${label}</button>`).join("")}</div>
 ${field("name","jName","اسم التطبيق",'placeholder="مثل مهامي اليوم"')}
 ${field("audience","jAudience","من سيستخدم التطبيق؟",'placeholder="مثل طالب في المدرسة"')}
 ${field("idea","jIdea","ما المشكلة وماذا تريد أن تفعل؟",'placeholder="أنسى واجباتي. أريد أن أكتبها وأحدّد ما أنجزته."',3)}
 <p class="note">يمكنك تعديل المثال. استخدم معلومات عامة فقط.</p>`,
 ()=>`<h3>رسالتك الأولى إلى ChatGPT</h3>${pad(request(),"انسخ طلب التخطيط")}
 <a href="https://chatgpt.com/" class="go" rel="noreferrer">افتح ChatGPT في هذا التبويب ↗</a>
 ${callout("للتدريب دون حساب، انتقل إلى الخطة المقترحة في الخطوة التالية. ننشئ النص هنا على جهازك.")}`,
 ()=>`<h3>ماذا ستبني بالضبط؟</h3><p class="note">هذه مسودّة من الدليل. حرّرها أو ضع هنا ما اخترته من ردّ ChatGPT.</p>
 ${field("plan","jPlan","الخطة التي سيتلقّاها Codex","",8)}
 <div class="jQuestion"><h3>أي جملة يمكنك اختبارها؟</h3><button data-choose="vague">اجعل التطبيق ممتازًا.</button><button data-choose="test">عند الضغط مرة واحدة يظهر عنصر واحد.</button><p class="note" id="jAnswer" role="status"></p></div>`,
 ()=>`<h3>مهمتك الجاهزة لـ Codex</h3>${pad(build(),"انسخ مهمة البناء")}
 ${callout("بعد التنفيذ افتح المجلد بنفسك. وجود ردّ فيه شيفرة وحده لا يثبت أن الملف أُنشئ.")}
 <a class="go" rel="noreferrer" href="https://learn.chatgpt.com/docs/quickstart">تجهيز تطبيق الكمبيوتر ↗</a>`,
 ()=>`<h3>${data.kind==="custom"?"تجربة مستقلة على مثال المهام":"جرّب القائمة الآن"}</h3>
 <p class="note">قالب تعليمي محلي. ${data.kind==="custom"?"لفكرتك الخاصة اختبر الملف الذي أنشأه Codex.":"يأخذ اسم التطبيق فقط من الحقول. اختبر ملف Codex بنفس الطريقة."}</p>
 <div class="jPreview" id="jPreview"></div><div id="jProof" class="jProof" role="status"></div>
 <button id="jDownload" class="btn">${icon("download")} نزّل قالب القائمة · <bdi>index.html</bdi></button>
 <p class="note" id="jSaved" role="status">الملف يبدأ بقائمة فارغة. لا يضمّ نص فكرتك أو عناصر التدريب.</p>
 <details><summary>أحتاج مساعدة في إصلاح مشكلة</summary><div class="jInside">${field("note","jBug","ماذا فعلت وماذا حدث بدلًا من المتوقع؟",'placeholder="ضغطت حذف فاختفت كل العناصر. توقّعت حذف عنصر واحد."',3)}
 <button id="jRepair">انسخ طلب الإصلاح</button><p class="note" id="jCopied" role="status"></p></div></details>`,
 ()=>`<h3>اسم مشروعك على GitHub</h3>
 ${field("user","jUser","اسم المستخدم في GitHub",'dir="ltr" placeholder="your-name" autocapitalize="none" spellcheck="false"')}
 ${field("repo","jRepo","اسم المستودع الجديد",'dir="ltr" autocapitalize="none" spellcheck="false"')}
 <p class="note">اترك اسم المستخدم فارغًا لاستعمال مثال. لا تكتب بريدك أو كلمة مرورك.</p>
 <p id="jRepoURL" class="jTip"></p>
 ${ticks(['افتح <bdi>New repository</bdi> واكتب اسم المستودع. اختر <bdi>Public</bdi> لملفات مسموح بها للجميع. اترك إضافة README مغلقة واضغط <bdi>Create repository</bdi>.','اضغط <bdi>uploading an existing file</bdi> ثم <bdi>choose your files</bdi>. اختر <bdi>index.html</bdi> من مجلدك.','راجع الاسم، واكتب «إضافة أول نسخة» ثم اضغط <bdi>Commit changes</bdi>. افتح <bdi>Code</bdi> لمراجعة الملف.'])}
 <a class="go" rel="noreferrer" href="https://github.com/new">افتح إنشاء مستودع على GitHub ↗</a>`,
 ()=>`<h3>تدريب على إعدادات النشر</h3><p class="note">اختَر الإعدادات هنا أولًا، ثم كرّرها في مستودعك الحقيقي.</p>
 <div class="jFiles" dir="ltr"><b>main</b> / <bdi id="jFolderName"></bdi> / <strong>index.html</strong></div>
 <label for="jSource">مصدر النشر · Source</label><select dir="ltr" id="jSource"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>الفرع · Branch<select id="jBranch" dir="ltr"><option>None</option><option>main</option></select></label><label>المجلد · Folder<select dir="ltr" id="jFolder"><option>/(root)</option><option>/docs</option></select></label></div>
 <button id="jVerify" class="primary">جرّب الحفظ · Save</button><p class="note" id="jAnswer" role="status"></p>
 ${callout("في GitHub افتح Actions. علامة الصح الخضراء بجوار عملية نشر Pages تعني نجاحها. إذا كان العمل جاريًا، انتظر انتهاءه.")}`,
 ()=>`<h3>أي رابط ترسله إلى صديقك؟</h3><p class="note">اختر رابط التطبيق، ثم قارن النتيجة بالعنوان الذي نسخته من GitHub.</p>
 <button class="jURL" dir="ltr" id="jCodeURL"></button><button class="jURL" dir="ltr" id="jLiveURL"></button><p class="note" id="jAnswer" role="status"></p>
 ${field("address","jAddress","الصق رابط Visit site الذي حصلت عليه",'dir="ltr" placeholder="https://your-name.github.io/my-first-app/" spellcheck="false" autocapitalize="none"')}
 <button id="jCheckURL">راجع صيغة الرابط</button><p class="note" id="jReport" role="status"></p>
 <div id="jVisitor" hidden><button class="primary" id="jCopyURL">انسخ رابط الزوّار</button><p class="note" id="jCopied" role="status"></p></div>
 ${callout("العنوان المحسوب مثال متوقّع لموقع مشروع عادي. التأكّد من عمل الرابط يتطلب فتحه فعليًا. إذا استخدمت نطاقًا مخصصًا، اعتمد عنوان Visit site.")}
 <a class="go" href="#real">مراجعة خطوات النشر الفعلي ${icon("arrow")}</a>`
 ];


 // The exported list and the exercise intentionally share the same behaviour.
 function listApp(host,title,placeholder,items,onTest){
  const key="list-course.v1."+location.pathname+"."+title;
  let writable=!onTest;
  if(writable)try{
   const raw=JSON.parse(localStorage.getItem(key)||"[]");
   if(Array.isArray(raw))items=raw.filter(v=>typeof v?.name==="string"&&typeof v.done==="boolean").slice(0,100);
  }catch{writable=false;}
  host.innerHTML='<h3></h3><form><label for="taskEntry">عنصر جديد</label><div><input id="taskEntry" type="text" maxlength="100" autocomplete="off"><button class="primary">إضافة</button></div></form><p role="status"></p><ul></ul>';
  const field=host.querySelector("input"),list=host.querySelector("ul"),status=host.querySelector("p");
  host.querySelector("h3").textContent=title;
  field.placeholder=placeholder;
  function render(action){
   if(onTest&&action!==undefined)onTest(action);
   if(writable)try{localStorage.setItem(key,JSON.stringify(items));}catch{writable=false;}
   const count=items.filter(t=>t.done).length;
   status.textContent=(items.length?"أنجزت "+count+" من "+items.length:"القائمة فارغة. أضف أول عنصر.")+(!onTest&&!writable?" الحفظ غير متاح في هذا المتصفح.":"");
   list.replaceChildren();
   items.forEach((item,i)=>{
    const li=document.createElement("li"),label=document.createElement("label"),check=document.createElement("input"),del=document.createElement("button");
    check.type="checkbox";check.checked=item.done;
    check.onchange=()=>{
     item.done=check.checked;render(1);list.children[i].querySelector("input").focus({preventScroll:true});
    };
    label.append(check,item.name);
    del.type="button";del.textContent="حذف";del.setAttribute("aria-label","حذف "+item.name);
    del.onclick=()=>{items.splice(i,1);render(2);field.focus({preventScroll:true});};
    li.append(label,del);list.append(li);
   });
  }
  host.querySelector("form").onsubmit=e=>{
   e.preventDefault();
   const name=field.value.trim();
   if(!name){status.textContent="اكتب اسم العنصر أولًا.";field.focus();return;}
   if(items.length>=100){status.textContent="بلغت 100 عنصر. احذف عنصرًا قديمًا ثم حاول مجددًا.";return;}
   items.push({name,done:false});field.value="";render(0);field.focus({preventScroll:true});
  };
  render();
 }
 const exampleTitle=()=>data.kind==="custom"?examples.tasks[0]:userName();
 function saveExample(){
  const name=escapeText(exampleTitle());
  const file=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src data:;style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><link rel="icon" href="data:,"><title>${name}</title>
 <style>*{box-sizing:border-box}body{background:#f2f5fc;color:#1c2d4e;font:1rem/1.8 Tahoma,Arial,sans-serif;margin:0}article{max-width:33rem;padding:clamp(1rem,5vw,2rem);width:94%;margin:7vh auto;border-top:6px solid #4465cd;background:white;border-radius:22px;box-shadow:0 16px 32px #1a305010;overflow-wrap:anywhere}h3{font-size:1.6rem;margin:0 0 1rem}input,button{font:inherit;border-radius:12px;border:1px solid #939eb7;min-width:0;min-height:46px;padding:.45rem .7rem}input[type=text]{flex:1}input[type=checkbox]{width:1.25rem;accent-color:#395bcc;flex:none}button{cursor:pointer;background:#edf1ff;color:#2e4ba4;border:none}button.primary{background:#3458c2;color:white}form div,label,li{display:flex;gap:.5rem;align-items:center}li{justify-content:space-between;padding:.5rem 0;border-top:1px solid #bec9df}label:has(:checked){text-decoration:line-through;color:#697187}ul{padding:0;margin:0}p{color:#4b5f82}small{display:block;margin-top:.8rem}@media(prefers-color-scheme:dark){body{background:#111827;color:#edf2ff}article{background:#1b273c}input{color:#f3f6ff;background:#121d32}p,label:has(:checked){color:#b6c6e7}}</style></head>
 <body><article><main></main><small>تُحفظ العناصر في متصفحك فقط عند توفر التخزين.</small></article><script>(${listApp.toString()})(document.querySelector('main'),document.title,${JSON.stringify(taskName())},[]);<\/script></body></html>`;
  download("index.html",file,"text/html");
  $("jSaved").textContent="افتح الملف من التنزيلات. قبل الرفع تأكّد أن اسمه index.html دون رقم إضافي.";
 }
 const validAccount=v=>/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(v)&&!v.includes("--");
 const validProject=v=>/^[a-z0-9][a-z0-9_-]{0,59}$/i.test(v);
 function addresses(){
  const who=validAccount(clean("user"))?clean("user").toLowerCase():"your-name";
  const repo=validProject(clean("repo"))?clean("repo"):"my-first-app";
  return ["https://github.com/"+who+"/"+repo,"https://"+who+".github.io/"+repo+"/"];
 }
 function reviewURL(){
  const result=$("jReport");
  $("jVisitor").hidden=true;
  let u;
  try{u=new URL(clean("address"));}catch{result.textContent="انسخ العنوان كاملًا من Visit site مع https في بدايته.";return;}
  if(u.hostname==="github.com"){result.textContent="هذا رابط ملفات المشروع. ارجع إلى Pages وانسخ عنوان الصفحة التي يفتحها Visit site.";return;}
  const host=u.hostname.split(".")[0];
  if(u.protocol!=="https:"||!validAccount(host)||u.hostname!==host+".github.io"||u.port||u.username||u.password||u.search||u.hash||!/^\/[a-zA-Z0-9_-]+\/?$/.test(u.pathname)){
   result.textContent="نراجع هنا رابط مشروع عادي فقط مثل https://your-name.github.io/my-first-app/ دون أي إضافات.";return;
  }
  if(host==="your-name"){result.textContent="هذا اسم افتراضي. استخدم عنوان موقعك من Visit site.";return;}
  if(clean("user")&&host!==clean("user").toLowerCase()||clean("repo")&&u.pathname.split("/")[1]!==clean("repo")){
   result.textContent="الاسم أو المستودع يختلف عن الخطوة 6. تأكد من الحساب واسم المستودع في رابطك.";return;
  }
  result.textContent="صيغة الرابط توافق المثال. افتحه بنفسك للتحقّق من نجاح النشر قبل مشاركته. لا يفحص الدليل الموقع عبر الشبكة.";
  $("jVisitor").hidden=false;
 }
 async function copy(text){
  const result=$("jCopied");
  result.replaceChildren();
  try{await navigator.clipboard.writeText(text);result.textContent="تم النسخ.";if(result.isConnected&&activeView==="journey")window.markClipFeedback?.("copied",result);}
  catch{
   const area=document.createElement("textarea");area.value=text;area.readOnly=true;area.rows=4;
   area.setAttribute("aria-label","نص جاهز للنسخ");result.append("حدّد النص واختر نسخ.",area);
   if(result.isConnected){area.focus();area.select();if(activeView==="journey")window.markClipFeedback?.("copyHelp",result);}
  }
 }
 function open(n,focus=false){
  if(n<1||n>8||!Number.isInteger(n))return;
  at=n;
  const [label,symbol,title,instruction,outcome,why,detail,trouble,fix,refs]=chapters[at-1];
  $("journey").querySelector(".shareResult").replaceChildren();
  $("journeyLabel").textContent=at===1?"ابدأ من الصفر":"تابع الخطوة "+at;
  root.innerHTML=`<div class="jRoute" role="navigation" aria-label="خطوات بناء تطبيقك">${chapters.map(([text,ico],i)=>`<button data-jump="${i+1}" ${i===at-1?'aria-current="step"':""} aria-label="${i+1} · ${text}">${icon(ico)}<span>${text}</span></button>`).join("")}</div>
  <div class="wizard" id="jStage"><div class="between"><span class="training">${icon(symbol)} ${label}</span><span class="note">الخطوة ${at} من 8</span></div>
  <div class="rail" aria-hidden="true">${chapters.map((_,i)=>`<span class="${i<at-1?"passed":i===at-1?"here":""}"></span>`).join("")}</div>
  <div class="jWorkspace">
   <div class="coach"><h2 tabindex="-1" id="jTitle">${title}</h2><p>${instruction}</p>
   <div class="jGoal"><strong>${icon("target")} ما النتيجة المتوقعة؟</strong><p>${outcome}</p></div>
   <details><summary>${why}</summary><p>${detail}</p></details>
   <details><summary>${trouble}</summary><p>${fix}</p></details>
   <details><summary>المصادر الرسمية</summary>${refs.map(k=>`<a href="${sources[k][1]}" rel="noreferrer">${sources[k][0]} ↗</a>`).join("")}</details>
   </div>
   <div class="jWork screen">${pages[at-1]()}</div>
  </div>
  <p id="jWarning" class="error" role="alert"></p>
  <div class="between controls"><button type="button" id="jBack" ${at===1?"disabled":""}>السابق</button>${at===8?'<a href="#home" class="btn primary">العودة إلى مساري</a>':`<button class="primary" id="jNext">${["حضّر طلب ChatGPT","راجع الخطة","جهّز مهمة Codex","جرّب التطبيق","ارفع الملف","فعّل النشر","احصل على الرابط"][at-1]} ${icon("arrow")}</button>`}</div>
  </div>
  <div class="jKeep"><label><input id="jRemember" type="checkbox" ${keep?"checked":""}>تذكّر مسوّدتي في هذا التبويب</label><button id="jNotes">${icon("download")} نزّل ملخّص مشروعي</button>
  <p id="jPrivacy" class="note"></p></div>`;
  const on=(id,f)=>{if($(id))$(id).onclick=f;};
  root.querySelectorAll("[data-jkey]").forEach(el=>{
   const k=el.dataset.jkey;
   el.value=k==="plan"?plan():data[k];
   el.oninput=()=>{
    if(["name","idea","audience"].includes(k)&&el.value!==data[k])data.plan="";
    data[k]=el.value;
    if(k==="user"||k==="repo")$("jRepoURL").textContent=addresses()[0];
    if(k==="address"){$("jVisitor").hidden=true;$("jReport").textContent="";$("jCopied").replaceChildren();}
    $("jWarning").textContent="";persist();
   };
  });
  root.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{
   const k=b.dataset.example;
   if(k===data.kind)return;
   drafts[data.kind]=[data.name,data.audience,data.idea,data.plan];
   if(drafts[k]){data.kind=k;[data.name,data.audience,data.idea,data.plan]=drafts[k];}else preset(k);
   preview=[];proof=[false,false,false];open(1);
   if(k==="custom")$("jName").focus();else root.querySelector('[data-example="'+k+'"]').focus({preventScroll:true});
  });
  root.querySelectorAll("[data-choose]").forEach(b=>b.onclick=()=>{
   $("jAnswer").textContent=b.dataset.choose==="test"?"صحيح. تستطيع عدّ العناصر بعد الضغطة.":"كيف سنقيس كلمة ممتاز؟ ابحث عن فعل له نتيجة واضحة.";
  });
  root.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>move(Number(b.dataset.jump)));
  on("jBack",()=>move(at-1));on("jNext",()=>move(at+1));
  on("jCopy",()=>copy($("jText").value));
  on("jRemember",()=>{keep=$("jRemember").checked;persist();$("jRemember").checked=keep;});
  on("jNotes",()=>download("my-project.txt",[userName(),"\n1. طلب ChatGPT",request(),"\n2. مهمة Codex",build(),"\n3. الاختبار","افتح index.html، جرّب الوظائف والمدخلات الفارغة والعرض الضيق.","\n4. الرفع والنشر","ارفع ملفات التطبيق فقط. اختر Pages ثم Deploy from a branch ثم main و /(root) ثم Save. انتظر نجاح النشر وانسخ عنوان Visit site.","عناوين متوقعة فقط",...addresses(),"\nرابط الدرس",siteURL+"#journey/"+at].join("\n"),"text/plain"));
  if(at===5){
   const updateProof=action=>{
    if(action!==undefined)proof[action]=true;
    $("jProof").innerHTML=["إضافة","إنجاز","حذف"].map((s,i)=>`<span class="${proof[i]?"passed":""}">${icon(proof[i]?"checked":"square")}<span class="sr">${proof[i]?"اكتمل":"جرّب"}</span>${s}</span>`).join("");
    if(proof.every(Boolean))$("jProof").insertAdjacentHTML("beforeend","<b>نجحت التجربة</b>");
   };
   updateProof();listApp($("jPreview"),exampleTitle(),taskName(),preview,updateProof);
   on("jDownload",saveExample);
   on("jRepair",()=>copy("في المشروع الحالي واجهت هذه المشكلة عند التجربة.\n"+(clean("note")||"ضغطت حذف فاختفت كل العناصر. توقّعت حذف عنصر واحد.")+"\nكرّر المشكلة، وأصلح سببها دون تغيير بقية الوظائف. اختبرها ثم اشرح لي ما تغيّر وكيف أتحقق بنفسي."));
  }
  if(at===6)$("jRepoURL").textContent=addresses()[0];
  if(at===7){
   $("jFolderName").textContent=clean("repo")||"my-first-app";
   $("jSource").value=selection.source;$("jBranch").value=selection.branch;$("jFolder").value=selection.folder;
   for(const k of ["Source","Branch","Folder"]){
    $("j"+k).onchange=e=>{selection[k.toLowerCase()]=e.target.value;$("jAnswer").textContent="";};
   }
   on("jVerify",()=>{
    $("jAnswer").textContent=selection.source!=="branch"?"لصفحة جاهزة اختر Deploy from a branch.":selection.branch!=="main"?"اختر main لأن الملف موجود عليه.":selection.folder!=="/(root)"?"ملفك في المستوى الأول. اختر /(root).":"الإعدادات صحيحة في التدريب. طبّقها في GitHub واضغط Save هناك لإطلاق النشر الحقيقي.";
   });
  }
  if(at===8){
   const [code,live]=addresses();
   $("jCodeURL").textContent=code;$("jLiveURL").textContent=live;
   on("jCodeURL",()=>{$("jAnswer").textContent="هذا رابط المستودع. الزائر سيرى قائمة الملفات. جرّب العنوان الآخر.";});
   on("jLiveURL",()=>{$("jAnswer").textContent="صحيح. github.io هو عنوان الزوّار المعتاد. هذا مثال محسوب، انسخ رابطك الفعلي من Visit site.";});
   on("jCheckURL",reviewURL);on("jCopyURL",()=>copy(clean("address")));
  }
  if(activeView==="journey")window.markRefresh?.();
  if(focus){
   record("#journey/"+at);
   $("jTitle").focus({preventScroll:true});
   window.scrollTo(0,0);
   enter($("jStage"),0,6);
  }
  persist();
 }
 function move(to){
  const warning=(id,message)=>{
   $("jWarning").textContent=message;$(id).focus();$(id).scrollIntoView({block:"center"});
  };
  if(to===at)return;
  if(to===at-1&&["#journey/"+to,to===1?"#journey":"-"].includes(history.state?.mark?.parent)){
   goBack();return;
  }
  if(to>at){
   if(at===1){
    if(!clean("name"))return warning("jName","اختر اسمًا بسيطًا لتطبيقك.");
    if(!clean("audience"))return warning("jAudience","اكتب من سيستخدم التطبيق، مثل طالب.");
    if(!clean("idea"))return warning("jIdea","صف المشكلة أو الفعل المطلوب في جملة.");
   }
   if(at===3&&!$("jPlan").value.trim())return warning("jPlan","اكتب خطة ولو بجملة واحدة.");
   if(at===6){
    if(clean("user")&&!validAccount(clean("user")))return warning("jUser","اكتب اسم المستخدم وحده دون @ أو اتركه فارغًا للمثال.");
    if(!validProject(clean("repo")))return warning("jRepo","جرّب اسمًا مثل my-first-app بحروف إنجليزية وأرقام وشرطات ودون مسافات.");
   }
  }
  if(location.hash==="#journey"&&at>1)record("#journey/"+at,true);
  open(to,true);
 }
 const drafts=Object.create(null);
 const selection={source:"branch",branch:"None",folder:"/(root)"};
 window.journey={open,step:()=>at,hint:()=>{
  const [, ,title,text,,why,explanation]=chapters[at-1];
  return {title:"الخطوة "+at+" · "+title,text,why,explanation};
 }};
 const direct=/^#journey\/([1-8])$/.exec(location.hash);
 open(direct?Number(direct[1]):at);
})();

