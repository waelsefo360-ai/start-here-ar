(() => {
 "use strict";
 // A one-nearest-neighbour classifier with binary word vectors and a rejection rule.
 function tokens(text){
  const words=text.normalize("NFKC").toLowerCase().replace(/[\u064b-\u065fـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").split(/[^a-z0-9ء-ي]+/);
  return [...new Set(words.map(w=>w.replace(/^ال/,"")).filter(w=>w.length>1&&!["ما","هو","هي","هل","في","من","متي","اين","كم","كيف","ماذا","اي","علي","لي","عن","ممكن","اريد","اعرف","لو","سمحت","ارجوك","الان"].includes(w)))];
 }
 function nearest(examples,query){
  const words=tokens(query);
  const candidates=examples.map(([question,answer])=>{
   const features=tokens(question);
   const common=features.filter(w=>words.includes(w));
   const score=common.length/Math.sqrt(words.length*features.length||1);
   return {question,answer,score,common};
  }).sort((a,b)=>b.score-a.score);
  const best=candidates[0];
  if(!best||best.score<.45)return {answer:"لا أعرف الإجابة بعد. جرّب كلمات أقرب إلى الأمثلة.",reason:"لم أجد مثالًا قريبًا بما يكفي."};
  const other=candidates.find(item=>item.answer!==best.answer);
  if(other&&best.score-other.score<.04)return {answer:"هناك أكثر من جواب محتمل. وضّح سؤالك أكثر.",reason:"تقارب مثالان لهما إجابتان مختلفتان."};
  return {answer:best.answer,reason:"اخترت مثال «"+best.question+"» لتشابه الكلمات. درجة التشابه "+Math.round(100*best.score)+"%، وليست ضمانًا للصحة."};
 }
 const examples=[
  ["متى يفتح النادي؟","يفتح نادينا التجريبي الساعة 9 صباحًا."],
  ["أين يقع النادي؟","يقع نادي المثال بجوار المكتبة."],
  ["ما تكلفة التسجيل؟","التسجيل مجاني في هذا المثال."]
 ];
 const root=$("maker");
 const bot=$("helperTitle").querySelector("svg")?.outerHTML||icon("bot");
 root.innerHTML=`
 <div class="miniSteps" aria-label="تقدّم الورشة"><span>1 أضف مثالًا</span><span>←</span><span>2 اختبر</span><span>←</span><span>3 نزّل</span></div>
 <div class="split">
 <article class="box"><h2>${icon("book")} علِّم مساعدك <small id="botSize"></small></h2>
 <p>ابدأ بنادٍ خيالي أو غيّر الأمثلة لمشروعك. لكل سؤال جواب تكتبه بنفسك.</p>
 <label for="botName">اسم المساعد</label><input maxlength="50" id="botName" value="رفيق النادي" autocomplete="off">
 <form id="teachBot" novalidate>
 <label for="botQuestion">سؤال يتكرر</label><input id="botQuestion" maxlength="140" placeholder="ما أيام التدريب؟" autocomplete="off">
 <label for="botReply">الجواب الصحيح</label><textarea rows="2" id="botReply" maxlength="500" placeholder="نتدرّب يوم السبت."></textarea>
 <div class="buttons"><button class="primary" id="teach">أضف المثال</button><button type="button" id="giveExample">جرّب مثالًا</button><button type="button" id="cancelEdit" hidden>إلغاء</button></div>
 <p class="note" id="botHint" role="status"></p></form>
 <details id="trainingSet"><summary>تعديل الأمثلة وحذفها</summary><div id="botRows"></div></details>
 <p class="note">الأمثلة تبقى في الصفحة حتى تحديثها. نزّل نسختك لحفظها وتجنّب إضافة أسرار أو بيانات أشخاص.</p>
 </article>
 <article class="box">
 <div class="botFace">${bot}<div><h3 id="botTitle"></h3><p>يعمل على جهازك دون اشتراك</p></div></div>
 <form id="probeForm"><label for="probe">اكتب سؤالًا جديدًا أو اختر اقتراحًا</label>
 <input id="probe" maxlength="200" autocomplete="off" placeholder="متى يفتح النادي صباحًا؟">
 <div id="queries" class="sampleButtons"></div>
 <button class="primary" id="askBot">اختبر الإجابة ${icon("arrow")}</button></form>
 <div id="reply" role="status" class="answer"><p>جرّب سؤالًا قريبًا من الأمثلة ثم اسأل عن الطقس.</p></div>
 <p id="reason" class="note"></p>
 <div class="buttons"><button id="downloadBot">${icon("download")} نزّل مساعدي · HTML</button></div>
 <p id="saveHint" class="note" role="status">يحتوي الملف على كل الأمثلة. يمكنك فتحه دون إنترنت.</p>
 <a class="go" href="#platform">أين سيعمل تطبيقي؟ ${icon("arrow")}</a>
 </article></div>
 <details class="guideRefs"><summary>${icon("brain")} كيف يختار الجواب؟</summary>
 <p>نحوّل كلمات كل سؤال إلى قائمة، ونقارنها بكلمات سؤالك. نستخدم طريقة «أقرب جار» لاختيار الإجابة المحفوظة الأكثر تشابهًا. إذا كان التشابه ضعيفًا أو تقاربت إجابتان مختلفتان يطلب المساعد توضيحًا. قد يخطئ إذا تغيّر المعنى بكلمة واحدة.</p>
 <p>جرّب «أين يقع النادي؟» ثم «أين مكان التجمّع؟». أضف السؤال الثاني مع الجواب المناسب وأعد الاختبار. هكذا توسّع ما يعرفه مساعدك من أمثلة.</p>
 <a href="https://scikit-learn.org/stable/modules/neighbors.html">مرجع أقرب جار</a><a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html">قياس التشابه</a></details>
 <details class="guideRefs"><summary>${icon("chat")} كيف أجعله يكتب إجابات جديدة؟</summary>
 <p>تستخدم ورشتنا أجوبتك كما كتبتها. لتوليد نص جديد، تستطيع ربط تطبيقك بنموذج لغوي جاهز. يرسل التطبيق السؤال إلى خادمك، ويتصل الخادم بالنموذج ثم يعيد الرد. احتفظ بمفتاح الخدمة على الخادم وحدّد سقفًا للاستخدام.</p>
 <p>ابدأ بتجربة التعليمات التالية في محادثة جديدة، مع أمثلة عامة فقط.</p>
 <p class="answer">أنت مساعد لنادٍ تعليمي. استند إلى المعلومات التالية فقط. نفتح الساعة 9 صباحًا والتسجيل مجاني. أجب في جملة، واطلب توضيحًا عند نقص المعلومات. سؤالي الأول، أين يقع النادي؟</p>
 <p>راقب الإجابة. لم نذكر الموقع، لذا ينبغي أن يطلب المساعد المعلومة بدل اختلاقها.</p>
 <a href="#ai">جرّب أدوات المحادثة</a><a href="#budget">تقدير تكلفة الاستخدام</a><a href="https://developers.openai.com/api/docs/quickstart/">دليل ربط التطبيق بالنموذج</a><a href="https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety">حماية مفتاح الخدمة</a></details>`;
 let editing=-1, revision=0, tested=-1;
 const progress=step=>root.querySelectorAll(".miniSteps span:nth-child(odd)").forEach((el,i)=>el.classList.toggle("done",i<step));
 const botName=()=>$("botName").value.trim()||"مساعدي";
 $("botName").oninput=()=>{$("botTitle").textContent=botName();};
 $("botName").oninput();
 function resetForm(){
  editing=-1;
  $("botQuestion").value=$("botReply").value="";
  $("teach").textContent="أضف المثال";$("cancelEdit").hidden=true;$("giveExample").hidden=false;
 }
 function render(){
  const rows=$("botRows"),queries=$("queries");
  rows.replaceChildren();queries.replaceChildren();
  $("botSize").textContent="عدد الأمثلة "+examples.length;
  const btn=(text,onclick,aria)=>{
   const b=document.createElement("button");b.type="button";b.textContent=text;b.onclick=onclick;
   if(aria)b.setAttribute("aria-label",aria);
   return b;
  };
  examples.forEach(([question,answer],i)=>{
   const row=document.createElement("div");row.className="trainingRow";
   const title=document.createElement("span");title.textContent=question;
   row.append(title,btn("تعديل",()=>{
    editing=i;$("botQuestion").value=question;$("botReply").value=answer;
    $("teach").textContent="حفظ التعديل";$("giveExample").hidden=true;$("cancelEdit").hidden=false;
    $("botHint").textContent="";$("botQuestion").focus();
   },"تعديل المثال "+(i+1)),btn("حذف",()=>{
    examples.splice(i,1);resetForm();changed("حُذف المثال.");
    const undo=btn("تراجع",()=>{examples.splice(i,0,[question,answer]);resetForm();changed("أعدنا المثال.");});
    $("botHint").append(" ",undo);undo.focus();
   },"حذف المثال "+(i+1)));
   rows.append(row);
  });
  for(const [question] of examples.slice(-2).reverse()){
   queries.append(btn(question,()=>probe(question)));
  }
  queries.append(btn("كيف هو الطقس؟",()=>probe("كيف هو الطقس؟")));
 }
 function changed(message){
  revision++;render();progress(1);
  $("botHint").textContent=message;
  $("reply").firstElementChild.textContent="تغيّرت الأمثلة. اختبر الجواب مجددًا.";
  $("reason").textContent="";$("saveHint").textContent="ينزّل الملف أحدث الأمثلة المحفوظة.";
 }
 $("cancelEdit").onclick=()=>{resetForm();$("botHint").textContent="";};
 $("giveExample").onclick=()=>{
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("botHint").textContent="احفظ ما كتبته أو أفرغ حقلَي المثال أولًا.";return;}
  $("botQuestion").value="ما أيام التدريب؟";$("botReply").value="نتدرّب يوم السبت.";
  $("botHint").textContent="عدّل الجواب كما تحب ثم اضغط «أضف المثال».";$("botReply").focus();
 };
 $("teachBot").onsubmit=e=>{
  e.preventDefault();
  const question=$("botQuestion").value.trim(),answer=$("botReply").value.trim();
  if(!tokens(question).length||!answer){$("botHint").textContent="اكتب سؤالًا فيه كلمة محدّدة وجوابًا له.";return;}
  if(examples.some(([q],i)=>i!==editing&&tokens(q).sort().join(" ")===tokens(question).sort().join(" "))){
   $("botHint").textContent="لديك مثال بنفس الكلمات الأساسية. عدّله من قائمة الأمثلة أو أضف كلمة تميّز السؤال.";return;
  }
  if(editing<0&&examples.length>=60){$("botHint").textContent="وصلت إلى 60 مثالًا. عدّل أحدها أو احذف مثالًا.";return;}
  examples[editing<0?examples.length:editing]=[question,answer];
  resetForm();changed("تعلّم المساعد المثال. جرّب سؤالك بصيغة مختلفة.");
  $("probe").value=question;$("probe").focus();$("probe").select();
 };
 function probe(q){
  $("probe").value=q;
  const result=nearest(examples,q);
  $("reply").firstElementChild.textContent=result.answer;
  $("reason").textContent=result.reason;
  $("reply").dataset.matched=String(examples.some(pair=>pair[1]===result.answer));
  enter($("reply"),0,5);
  if(examples.length&&q.trim()){tested=revision;progress(2);}
  $("reason").scrollIntoView({block:"nearest"});
 }
 $("probeForm").onsubmit=e=>{e.preventDefault();probe($("probe").value.trim());};
 function portableApp(data){
  const byId=id=>document.getElementById(id);
  byId("questions").onsubmit=e=>{
   e.preventDefault();
   const result=nearest(data,byId("q").value);
   byId("result").textContent=result.answer;
   byId("explanation").textContent=result.reason;
  };
  for(const [text] of data){
   const button=document.createElement("button");button.type="button";button.textContent=text;
   button.onclick=()=>{byId("q").value=text;byId("q").focus();};
   byId("examples").append(button);
  }
 }
 $("downloadBot").onclick=()=>{
  $("saveHint").dataset.exported="no";
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("saveHint").textContent="لديك مثال غير محفوظ. أكمل حفظه أولًا.";$("botQuestion").focus();return;}
  if(!examples.length){$("saveHint").textContent="أضف مثالًا أولًا.";return;}
  if(tested!==revision){$("saveHint").textContent="جرّب سؤالًا بعد آخر تعديل للتأكد من النتيجة قبل التنزيل.";$("probe").focus();return;}
  const data=JSON.stringify(examples).replace(/</g,"\\u003c");
  const name=escapeText(botName());
  const file=`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><title>${name}</title>
  <style>*{box-sizing:border-box}body{margin:0;background:#f4f6fc;color:#1c315f;font:1.08rem/1.9 Tahoma,Arial,sans-serif}main{width:min(94%,38rem);margin:5vh auto;background:white;padding:clamp(1rem,4vw,2rem);border-radius:23px;border-top:7px solid #405bc4;overflow-wrap:anywhere}button,input{font:inherit;min-height:46px;border:1px solid #637ba5;border-radius:13px;padding:.4rem .75rem;color:inherit;background:#fff;max-width:100%}input{display:block;width:100%}button{margin:.5rem 0 0 .4rem;cursor:pointer}form button{background:#405bc4;color:white;border:none}p{background:#e4edff;padding:1rem;border-radius:14px;white-space:pre-wrap}small{display:block;margin:1rem 0}summary{cursor:pointer}</style></head>
  <body><main><h1>${name}</h1><form id="questions"><label for="q">بماذا أساعدك؟</label><input id="q" maxlength="200" required autocomplete="off"><button>اسأل</button></form>
  <div aria-live="polite"><p id="result">أجيب من أمثلة محفوظة على جهازك.</p><small id="explanation"></small></div><details><summary>جرّب سؤالًا</summary><div id="examples"></div></details>
  <small>صُنع في ورشة مارك ليرن · برمجة وتنفيذ محمد كل</small></main><script>${tokens.toString()}\n${nearest.toString()}\n(${portableApp.toString()})(${data});<\/script></body></html>`;
  download("index.html",file,"text/html");progress(3);$("saveHint").dataset.exported="yes";
  $("saveHint").textContent="افتح index.html من تنزيلاتك. لن يراه الآخرون حتى تشاركه أو تنشره.";
 };
 render();
})();
