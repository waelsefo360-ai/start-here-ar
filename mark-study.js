"use strict";
(()=>{
 const lang=document.documentElement.lang,t=(a,b,c)=>lang==="tr"?c:lang==="en"?b:a;
 const $=id=>document.getElementById(id),host=$("learnBody");
 const groups={
  study:["book",t("تعلّمي","Study","Öğrenme")],web:["globe",t("الويب","Web","Web")],code:["code",t("البرمجة","Coding","Kod")],publish:["up",t("النشر","Publish","Yayın")],
  project:["folder",t("مشروعي","Project","Proje")],text:["edit",t("النصوص","Text","Metin")],media:["palette",t("الوسائط","Media","Medya")]
 };
 const dbKey="mark.study.v1";
 let data={};
 try{data=JSON.parse(localStorage.getItem(dbKey)||"{}")||{}}catch{/* session storage only */}
 const save=()=>{try{localStorage.setItem(dbKey,JSON.stringify(data))}catch{const note=host.querySelector(".learnHint");if(note)note.textContent=t("الحفظ متاح لهذه الجلسة فقط","Saved for this session only","Yalnızca bu oturumda saklanır")}};
 function add(parent,tag,text,cls){
  const el=document.createElement(tag);if(text!==undefined&&text!==null)el.textContent=text;
  if(cls)el.className=cls;parent.append(el);return el;
 }
 function button(parent,text,cb,cls){
  const b=add(parent,"button",text,cls);b.type="button";b.onclick=cb;return b;
 }
 function link(parent,label,url){
  const a=add(parent,"a",label,"btn");a.href=url;return a;
 }
 function input(parent,label,key,kind="text",def=""){
  const l=add(parent,"label",label);
  const i=add(l,kind==="area"?"textarea":"input");i.dir="auto";
  if(kind==="area")i.rows=4;else i.type=kind;
  if(kind==="number"){i.min="0";i.max="100000";i.inputMode="decimal";}
  i.value=data[key]??def;i.maxLength=kind==="area"?5000:240;
  i.addEventListener("input",()=>{data[key]=i.value;save()});return i;
 }
 const download=(name,text)=>{
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:"text/plain;charset=utf-8"}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000);
 };
 const all=[],tool=(id,title,hint,mount)=>all.push({id,group:all.length<8?"study":"project",title,hint,mount});
 const yes=t("نعم","Yes","Evet"),no=t("لا","No","Hayır"),start=t("ابدأ","Start","Başla"),next=t("التالي","Next","Sonraki");
 const reset=t("إعادة","Reset","Sıfırla"),append=t("إضافة","Add","Ekle"),min=t("دقيقة","minutes","dakika");
 const day=86400000,today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*60000)/day);
 const numeric=i=>Math.max(0,Math.min(Number(i.value)||0,100000));
 const routes=[["#journey/1",t("الفكرة","Idea","Fikir")],["#lab","HTML"],["#branch","Git"],["#publish","GitHub Pages"],["#quiz",t("الاختبار","Quiz","Test")]];
 tool("level",t("من وين أبدأ؟","Find my level","Nereden başlamalıyım?"),t("جاوب عن مهاراتك لنقترح نقطة البداية.","Answer to find a starting lesson.","Başlangıç dersini bul."),h=>{
  const questions=t("كتبت فكرة واضحة؟|بنيت صفحة HTML؟|جرّبت فرعًا في Git؟|نشرت صفحة ويب؟","Have a clear idea?|Built an HTML page?|Tried a Git branch?|Published a web page?","Fikrin net mi?|HTML sayfası yaptın mı?|Git dalı denedin mi?|Sayfa yayınladın mı?").split("|");
  function draw(i){h.replaceChildren();if(i<4){
   add(h,"strong",(i+1)+" / 4 · "+questions[i]);button(h,yes,()=>draw(i+1),"primary");button(h,no,()=>go(i));
  }else go(i)}
  function go(i){h.replaceChildren();link(h,start+" · "+routes[i][1],routes[i][0]);button(h,reset,()=>draw(0))}
  draw(0);
 });
 tool("schedule",t("خطّة الدراسة","Study schedule","Ders takvimi"),t("وزّع دروسك حسب وقتك اليومي.","Plan a daily lesson load.","Dersleri günlere dağıt."),h=>{
  const count=input(h,t("عدد الدروس","Lessons","Ders sayısı"),"lessons","number",8);
  const length=input(h,t("دقائق لكل درس","Minutes per lesson","Ders süresi"),"duration","number",15);
  const time=input(h,t("دقائق متاحة يوميًا","Minutes per day","Günlük dakika"),"capacity","number",30),o=add(h,"output");
  h.oninput=()=>{const n=Math.floor(numeric(time)/numeric(length));o.textContent=n>0&&Number.isFinite(n)&&numeric(count)>0?n+" "+t("درس يوميًا","lessons/day","ders/gün")+" · "+Math.ceil(numeric(count)/n)+" "+t("يوم","days","gün"):t("خصّص وقتًا لدرس واحد على الأقل.","Allow time for one lesson.","En az bir derse zaman ayır.")};
  h.oninput();
 });
 tool("focus",t("جلسة تركيز","Focus timer","Odak sayacı"),t("اختر مدّة وتابع وقتك المتبقي.","Set a session with pause and resume.","Duraklat ve devam et."),h=>{
  const n=input(h,min,"minutes","number",15),clock=add(h,"output"),pause=t("توقّف مؤقتًا","Pause","Duraklat");
  let task=0,left=0,end=0;
  const b=button(h,start,()=>{if(task){stop();return}if(!left)init();end=Date.now()+left;task=window.setInterval(tick,500);b.textContent=pause;n.disabled=true},"primary");
  function stop(){window.clearInterval(task);task=0;b.textContent=start;n.disabled=false}
  function paint(){const s=Math.ceil(left/1000);clock.textContent=Math.floor(s/60)+":"+String(s%60).padStart(2,"0")}
  function init(){stop();left=Math.max(1,Math.min(180,numeric(n)))*60000;paint()}
  function tick(){left=Math.max(0,end-Date.now());paint();if(!left){stop();data.sessions=(data.sessions||0)+1;save();clock.textContent=t("أحسنت! خذ استراحة.","Done! Take a break.","Tamamlandı. Mola ver.")}}
  button(h,reset,init);n.oninput=init;init();return stop;
 });
 tool("notes",t("دفتر الدروس","Lesson notebook","Ders notları"),t("اكتب ملاحظاتك واحفظ نسخة نصية.","Keep and export notes.","Notlarını yaz ve indir."),h=>{
  const a=input(h,t("ملاحظاتي على هذا الجهاز","My notes on this device","Bu cihazdaki notlarım"),"notes","area"),o=add(h,"output");
  a.oninput=()=>{o.textContent=a.value.length+" / 5000"};a.oninput();
  button(h,t("حفظ ملف","Save file","Dosya indir"),()=>download("notes.txt",a.value),"primary");
 });
 tool("recall",t("مراجعة متباعدة","Spaced practice","Aralıklı tekrar"),t("أنشئ بطاقة. راجع الصعب اليوم والسهل بعد 3 أيام.","Review difficult cards now and easy ones in 3 days.","Zor kartı şimdi, kolayı 3 gün sonra tekrarla."),h=>{
  const a=input(h,t("السؤال","Question","Soru"),"front"),b=input(h,t("الجواب","Answer","Yanıt"),"back");
  const cards=data.cards||[],view=add(h,"div","", "learnArea");
  function show(){
   view.replaceChildren();const c=cards.find(x=>x.d<=today());
   if(!c){add(view,"span",t("ما في بطاقات مستحقة الآن","Nothing due now","Şimdi tekrar yok")+" · "+cards.length);return}
   add(view,"strong",c.q);
   button(view,t("اكشف الجواب","Reveal","Göster"),e=>{e.currentTarget.remove();add(view,"output",c.a);
    const rate=days=>{c.d=today()+days;cards.push(...cards.splice(cards.indexOf(c),1));save();show()};
    button(view,t("أتذكّر","Got it","Bildim"),()=>rate(3));button(view,t("كرّر","Again","Tekrar"),()=>rate(0));
   });
  }
  button(h,append,()=>{if(!a.value.trim()||!b.value.trim()){(!a.value.trim()?a:b).focus();return}
   cards.unshift({q:a.value,a:b.value,d:today()});data.cards=cards;a.value=b.value=data.front=data.back="";save();show()},"primary");
  show();
 });
 tool("review",t("اختبار المصطلحات","Term challenge","Terim testi"),t("اختر الأداة المناسبة وتابع نتيجتك.","Match functions to tools.","İşlevleri araçlarla eşleştir."),h=>{
  const qs=t("تنسيق الصفحة|بنية الصفحة|تفاعل الأزرار|تتبّع الإصدارات|منصة للمستودعات","Page styles|Page structure|Button actions|Version control|Repository hosting","Stil|Sayfa yapısı|Etkileşim|Sürüm kontrolü|Depo barındırma").split("|"),ans=["CSS","HTML","JavaScript","Git","GitHub"];
  let score=0;
  function draw(i){h.replaceChildren();if(i===qs.length){add(h,"output",score+" / 5");data.review=score;save();button(h,reset,()=>{score=0;draw(0)});return}
   add(h,"strong",qs[i]);for(const value of [1,3,0,4,2])button(h,ans[value],()=>{const ok=value===i;if(ok)score++;h.replaceChildren();add(h,"output",(ok?yes:no)+" · "+ans[i]);button(h,next,()=>draw(i+1),"primary")});
  }draw(0);
 });
 tool("daily",t("تحدّي اليوم","Daily challenge","Günün görevi"),t("مهمة تتبدّل كل يوم مع سجل إنجاز.","A new task each day and completion log.","Her gün bir görev ve tamamlama kaydı."),h=>{
  const [url,label]=routes[today()%routes.length];link(h,start+" · "+label,url);
  const o=add(h,"output"),days=data.days||[];
  const b=button(h,t("أنجزت المهمة","Done today","Tamamladım"),()=>{if(!days.includes(today()))days.push(today());data.days=days;save();paint()},"primary");
  function paint(){b.disabled=days.includes(today());o.textContent=t("أيام الإنجاز","Days completed","Tamamlanan günler")+" · "+days.length}paint();
 });
 tool("stats",t("حصيلة التعلّم","Learning report","Öğrenme raporu"),t("راجع نشاطك واختر الخطوة التالية.","Review your activity and get a recommendation.","Etkinliklerini ve öneriyi incele."),h=>{
  const stats=[data.sessions||0,data.days?.length||0,data.cards?.length||0,data.review??"–",data.seen?.length||0];
  t("جلسات التركيز|أيام التحدّي|بطاقات المراجعة|اختبار من 5|أدوات جرّبتها","Focus sessions|Challenge days|Flashcards|Quiz out of 5|Tools opened","Oturum|Görev günü|Kart|5 üzerinden test|Açılan araçlar").split("|").forEach((label,i)=>add(h,"output",label+" · "+stats[i]));
  link(h,next,data.review>=4?"#publish":data.cards?.length?"#learn/recall":"#learn/review");
 });
 tool("brief",t("تحديد المشروع","Project brief","Proje özeti"),t("حدّد المشكلة والمستفيد وأصغر حل.","Define the user, problem and minimum solution.","Kullanıcıyı, sorunu ve çözümü belirle."),h=>{
  const names=t("اسم المشروع|المستخدم|المشكلة|ميزة واحدة فقط","Project name|User|Problem|One core feature","Proje adı|Kullanıcı|Sorun|Tek özellik").split("|");
  const list=names.map((n,i)=>input(h,n,"brief"+i)),o=add(h,"output");
  h.oninput=()=>{data.summary=list.map((v,i)=>names[i]+" · "+v.value).join("\n");o.textContent=data.summary;save()};h.oninput();link(h,next,"#learn/story");
 });
 tool("story",t("قصة المستخدم","User story","Kullanıcı hikâyesi"),t("اربط الميزة بحاجة حقيقية.","Turn a need into a feature.","İhtiyacı özelliğe dönüştür."),h=>{
  const a=input(h,t("من؟","Who?","Kim?"),"user","text",data.brief1||""),b=input(h,t("ماذا يريد؟","What?","Ne?"),"need","text",data.brief3||""),c=input(h,t("الهدف","Goal","Hedef"),"goal"),o=add(h,"output");
  h.oninput=()=>{const x=a.value||"…",y=b.value||"…",z=c.value||"…";data.story=t(`بصفتي ${x}، أريد ${y} حتى ${z}.`,`As a ${x}, I want ${y} so that ${z}.`,`${x} olarak ${z} için ${y} istiyorum.`);o.textContent=data.story;save()};h.oninput();
 });
 tool("estimate",t("مقدّر وقت المشروع","Time estimate","Süre tahmini"),t("احسب أيام العمل مع هامش للاختبار.","Estimate days including testing.","Test süresini de hesapla."),h=>{
  const a=input(h,t("عدد المهام","Tasks","Görev"),"jobs","number",6),b=input(h,t("ساعات لكل مهمة","Hours per task","Saat / görev"),"hours","number",2),c=input(h,t("ساعات كل يوم","Hours per day","Saat / gün"),"perday","number",3),o=add(h,"output");
  h.oninput=()=>{data.estimate=Math.ceil(numeric(a)*numeric(b)*1.25/Math.max(1,numeric(c)))+" "+t("يوم مع 25% للاختبار","days with 25% for testing","gün, %25 test dahil");o.textContent=data.estimate;save()};h.oninput();
 });
 tool("board",t("لوحة المهام","Task board","Görev panosu"),t("انقل العمل من الانتظار إلى الإنجاز.","Move work through three stages.","Görevin durumunu güncelle."),h=>{
  const a=input(h,t("مهمة جديدة","New task","Yeni görev"),"draftTask"),list=data.board||[],rows=add(h,"div"),stages=t("لاحقًا|قيد العمل|منجزة","To do|Working|Done","Bekliyor|Sürüyor|Bitti").split("|");
  function paint(){rows.replaceChildren();for(const row of list){
   const line=add(rows,"div","","learnRow");add(line,"span",row.name);
   const select=add(line,"select");select.setAttribute("aria-label",row.name);stages.forEach(v=>add(select,"option",v));select.selectedIndex=row.stage;select.onchange=()=>{row.stage=select.selectedIndex;save()};
   button(line,t("حذف","Remove","Sil"),()=>{list.splice(list.indexOf(row),1);paint();save()});
  }}
  button(h,append,()=>{if(!a.value.trim()){a.focus();return}list.push({name:a.value,stage:0});data.board=list;a.value=data.draftTask="";save();paint()},"primary");paint();
 });
 tool("priority",t("ترتيب الأولويات","Priority score","Öncelik puanı"),t("قارن فائدة ميزتين بالجهد المطلوب.","Compare two features by impact and effort.","Etki ve çabayı karşılaştır."),h=>{
  const rows=[1,2].map(i=>[input(h,t("الميزة","Feature","Özellik")+" "+i,"p"+i),input(h,t("الفائدة من 10","Impact / 10","Etki / 10"),"v"+i,"number",5),input(h,t("ساعات","Hours","Saat"),"h"+i,"number",i)]);
  const o=add(h,"output");h.oninput=()=>{o.textContent=rows.map(([a,b,c],i)=>[a.value||String(i+1),Math.min(10,numeric(b))/Math.max(1,numeric(c))]).sort((x,y)=>y[1]-x[1]).map(([v,n],i)=>(i+1)+". "+v+" · "+n.toFixed(2)).join("\n")};h.oninput();
 });
 tool("bug",t("تقرير خطأ","Bug report","Hata raporu"),t("صف المشكلة بشكل قابل للتجربة وأرسل الملف بنفسك.","Write a reproducible issue and export it.","Sorunu adım adım yaz ve indir."),h=>{
  const names=t("الجهاز|خطوات التكرار|المتوقّع|ما حدث","Device|Steps|Expected|Actual","Cihaz|Adımlar|Beklenen|Gerçekleşen").split("|");
  const items=names.map((s,i)=>input(h,s,"bug"+i,i===1?"area":"text"));
  button(h,t("تنزيل التقرير","Save report","Rapor indir"),()=>{const missing=items.find(a=>!a.value.trim());if(missing){missing.focus();return}download("issue.md",items.map((a,i)=>"## "+names[i]+"\n"+a.value).join("\n\n"))},"primary");
 });
 tool("preflight",t("جاهزية الإطلاق","Launch check","Yayın kontrolü"),t("راجع المحتوى وسهولة الاستخدام قبل المشاركة.","Check your project before sharing.","Paylaşmadan önce kontrol et."),h=>{
  const list=t("جرّبت الهاتف|اختبرت الروابط|تحقّقت من عدم وجود أسرار|أضفت نصوصًا بديلة|جربت دون تسجيل دخول","Tested mobile|Checked links|Checked for secrets|Added alt text|Tried signed out","Telefon testi|Bağlantılar|Gizli bilgi kontrolü|Alternatif metin|Oturum açmadan deneme").split("|");
  const bar=add(h,"progress"),o=add(h,"output");bar.max=list.length;bar.setAttribute("aria-label",t("الجاهزية","Readiness","Hazırlık"));
  const checks=list.map((s,i)=>{const l=add(h,"label"),c=add(l,"input");c.type="checkbox";c.checked=!!data["done"+i];l.append(s);c.onchange=()=>{data["done"+i]=c.checked;save();paint()};return c});
  function paint(){bar.value=checks.filter(x=>x.checked).length;o.textContent=bar.value+" / "+bar.max+" · "+(list.find((v,i)=>!checks[i].checked)||t("جاهز","Ready","Hazır"))}paint();
 });
 tool("exportplan",t("ملف المشروع","Export project plan","Proje planını indir"),t("اجمع فكرتك ومهامك وملاحظاتك في ملف.","Combine your brief, tasks and notes.","Özeti ve görevleri birleştir."),h=>{
  const text=[data.summary,data.story,data.estimate,...(data.board||[]).map(r=>"- ["+(r.stage===2?"x":" ")+"] "+r.name),data.notes].filter(Boolean).join("\n\n");
  if(text){add(h,"pre",text);button(h,t("تنزيل الملف","Download","İndir"),()=>download("project.md",text),"primary")}
  link(h,t("تعديل المشروع","Edit brief","Özeti düzenle"),"#learn/brief");
 });

 all.push(...window.markPractice,...window.markUtils,...[window.markCut,window.markDepth].filter(Boolean));
 const glyphs={utilturn:"route",utilcredit:"edit",level:"compass",schedule:"list",focus:"clock",notes:"edit",recall:"brain",review:"quiz",daily:"target",stats:"award",brief:"idea",story:"chat",estimate:"calc",board:"list",priority:"target",bug:"test",preflight:"checked",exportplan:"download",tagcraft:"code",boxmodel:"square",contrastcheck:"eye",gridlab:"monitor",gradientlab:"palette",typeclamp:"edit",tracevar:"search",iflab:"branch",loopsteps:"route",jsoncheck:"checked",numberlist:"list",pageurl:"link",fileaudit:"folder",assetpath:"search",branchlab:"branch",httphelp:"globe",readmebuilder:"markdown",utilbrief:"chat",utilmask:"eye",utilunique:"list",utilspeech:"clock",utilreplace:"search",utilcompare:"branch",utilchecklist:"checked",utilcaptions:"video",utilratio:"monitor",utilbitrate:"video",utilresize:"phone",utilcompress:"download",utilavatar:"bot",cutout:"spark",depth:"tools"};
 const favorites=t("المفضّلة","Favorites","Favoriler");
 const fold=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f\u064b-\u065f]/g,"").replace(/ة/g,"ه").replace(/ı/g,"i");
 let group="",query="",savedOnly=false,cleanup=null,current="";
 const saved=data.saved||[];
 function fav(parent,x){
  const b=button(parent,"",()=>{const i=saved.indexOf(x.id);if(i===-1)saved.push(x.id);else saved.splice(i,1);data.saved=saved;save();if(savedOnly)populate();else paint()});
  b.innerHTML='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 3h12v18l-6-4-6 4Z"/></svg>';
  b.setAttribute("aria-label",favorites+" · "+x.title);
  function paint(){b.setAttribute("aria-pressed",String(saved.includes(x.id)))}paint();
 }
 const find=add(document.createElement("div"),"div","","learnFind"),search=add(find,"input");
 search.type="search";search.placeholder=t("ابحث عن أداة أو مهمة","Find a tool or task","Araç veya görev ara");search.setAttribute("aria-label",search.placeholder);
 const star=button(find,favorites,()=>{savedOnly=!savedOnly;populate()});
 const tabs=document.createElement("div");tabs.className="learnTabs";
 for(const [k,[,label]] of Object.entries({"":["",t("الكل","All","Tümü")],...groups})){
  const b=button(tabs,label,()=>{group=k;populate();b.scrollIntoView({block:"nearest",inline:"nearest"})});b.dataset.key=k;
 }
 const grid=document.createElement("div"),count=document.createElement("p");grid.className="learnGrid";count.className="learnCount";count.setAttribute("role","status");
 function populate(){
  const batch=document.createDocumentFragment();star.setAttribute("aria-pressed",String(savedOnly));
  for(const tab of tabs.children)tab.setAttribute("aria-pressed",String(tab.dataset.key===group));
  const needle=fold(query.trim());
  const list=all.filter(x=>(!savedOnly||saved.includes(x.id))&&(!group||x.group===group)&&(!needle||fold(x.title+" "+x.hint+" "+x.id).includes(needle)));
  count.textContent=list.length+" / "+all.length+" · "+t("اختر أداة لتجربتها","Choose a tool","Bir araç seç");
  if(!list.length)button(batch,t("اعرض كل الأدوات","Show all tools","Tüm araçlar"),()=>{group=query=search.value="";savedOnly=false;populate()});
  for(const x of list){
   const item=add(batch,"div","","learnCard"),a=add(item,"a");a.href="#learn/"+x.id;
   item.dataset.group=x.group;add(a,"span").innerHTML=icon(glyphs[x.id]||groups[x.group][0]);add(a,"b",x.title);add(a,"small",x.hint);fav(item,x);
  }
  grid.replaceChildren(batch);
 }
 search.oninput=()=>{query=search.value;populate()};
 const title=$("learn").querySelector("h1"),homeTitle=title.textContent;
 function sync(){
  const path=location.hash;
  if(path===current)return;
  if(typeof cleanup==="function")cleanup();
  cleanup=null;current=path;
  if(!/^#learn(?:\/|$)/.test(path)){host.replaceChildren();return}
  const x=all.find(a=>path==="#learn/"+a.id);
  host.replaceChildren();title.textContent=x?.title||homeTitle;
  document.title=title.textContent+" · MarkLearn";
  if(!x){host.append(find,tabs,count,grid);if(!grid.childElementCount)populate();return;}
  const line=add(host,"div","","learnHead");
  link(line,t("كل الأدوات","All tools","Tüm araçlar"),"#learn");
  add(line,"small",groups[x.group][1]);add(host,"p",x.hint,"learnHint");
  const view=add(host,"div","","learnArea");view.dataset.toolId=x.id;
  cleanup=x.mount(view);
  // Read just the public hint. Never pass a typed value or photo to a voice service.
  if(window.speechSynthesis&&window.SpeechSynthesisUtterance&&window.speechSynthesis.getVoices().some(v=>v.localService&&v.lang.toLowerCase().startsWith(lang))){
   const listen=t("اسمع الإرشادات بصوت الجهاز","Read tips with device voice","Cihaz sesiyle dinle");
   let speech=null;
   const b=button(line,listen,()=>{
    if(speech){stop();return}
    const local=window.speechSynthesis.getVoices().find(v=>v.localService&&v.lang.toLowerCase().startsWith(lang));
    if(!local){b.textContent=t("الصوت المحلي غير متوفر","No local voice available","Yerel ses bulunamadı");return;}
    const job=speech=new window.SpeechSynthesisUtterance(x.title+". "+x.hint);
    job.voice=local;job.lang=local.lang;
    job.onend=job.onerror=()=>{if(speech===job){speech=null;b.textContent=listen}};
    b.textContent=t("إيقاف","Stop","Durdur");window.speechSynthesis.speak(job);
   });
   function stop(){if(speech){speech=null;window.speechSynthesis.cancel();b.textContent=listen}}
   const prev=cleanup;cleanup=()=>{stop();if(typeof prev==="function")prev()};
  }
  if(!data.seen?.includes(x.id)){data.seen=[...(data.seen||[]),x.id];save()}
 }
 window.markStudy={sync,items:all,clear(){
  try{localStorage.removeItem(dbKey)}catch{return false}
  data={};saved.length=0;group=query=search.value="";savedOnly=false;grid.replaceChildren();return true;
 }};sync();
})();
