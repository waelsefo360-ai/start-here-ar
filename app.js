"use strict";
const $ = id => document.getElementById(id);
const icons={
 route:'<path d="M6 18V9a4 4 0 0 1 4-4h4M18 6v9a4 4 0 0 1-4 4h-4"/><circle cx="6" cy="19" r="2.6"/><circle cx="18" cy="5" r="2.6"/>',
 code:'<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
 book:'<path d="M3 5q5-2 9 1 4-3 9-1v15q-5-2-9 0-4-2-9 0ZM12 6v14"/>',
 quiz:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 3h6v4H9zm0 11 2 2 4-5"/>',
 spark:'<path d="M10 4Q10 12 2 13q8 1 8 9 1-8 9-9-8-1-9-9Zm9-3q0 4-4 5 4 0 4 4 0-4 4-4-4-1-4-5Z"/>',
 moon:'<path d="M20.5 14.2A9 9 0 1 1 9.8 3.5a8.2 8.2 0 0 0 10.7 10.7Z"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2m16 0h2M5 5l1.5 1.5M19 5l-1.5 1.5M5 19l1.5-1.5M19 19l-1.5-1.5"/>',
 up:'<path d="M5 15v5h14v-5M12 15V3m-5 5 5-5 5 5"/>',
 calc:'<rect x="4" y="2" width="16" height="20" rx="3"/><path d="M8 7h8m-8 5h.5m3.5 0h.5m3.5 0h.5M8 17h.5m3.5 0h.5m3.5 0h.5"/>',
 link:'<path d="M9 15l6-6m-4-2 2-2a4.25 4.25 0 0 1 6 6l-2 2m-4 4-2 2a4.25 4.25 0 0 1-6-6l2-2"/>',
 branch:'<circle cx="6" cy="5" r="2.5"/><circle cx="6" cy="19" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M6 8v8m12-7c0 7-12 3-12 7"/>',
 edit:'<path d="m14 5 5 5M4 20l4.5-1L21 6.5 17.5 3 5 15.5ZM12 20h9"/>',
 markdown:'<path d="M5 9h14M5 15h14M10 4 7 20M17 4l-3 16"/>',
 eye:'<path d="M2 12Q12-4 22 12 12 28 2 12Z"/><circle cx="12" cy="12" r="3"/>',
 check:'<path d="m5 13 4 4L19 6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6l4 2"/>',
 download:'<path d="M12 3v12m5-5-5 5-5-5M4 16v5h16v-5"/>',
 next:'<path d="m15 6-6 6 6 6"/>',
 arrow:'<path d="M21 12H3m7-7-7 7 7 7"/>'
};
const icon=name=>`<i aria-hidden="true"><svg viewBox="0 0 24 24">${icons[name]}</svg></i>`;
document.querySelectorAll("[data-icon]").forEach(e=>{e.outerHTML=icon(e.dataset.icon);});
const num=n=>String(n);
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
const moving=new WeakMap();
function enter(el,dx=0,dy=6){
 if(!el||reduceMotion.matches||!window.Motion?.animate)return;
 moving.get(el)?.stop();
 const animation=window.Motion.animate(el,{x:[dx,0],y:[dy,0]},{duration:.22,ease:[.2,.74,.23,1]});
 moving.set(el,animation);
}
const escapeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const lessons=[
 ["publish","route","انشر أول موقع لك","من إنشاء مستودع إلى نسخ الرابط وتجربته.","Pages","جرّب النشر على نسخة تدريبية. نوضح سبب كل خطوة، دون الوصول إلى حسابك أو ملفاتك."],
 ["edit","edit","احفظ أول تعديل","غيّر هدفك وقارن النسختين واكتب رسالة حفظ.","Commit","النسخة المحفوظة تربط التغيير برسالة تشرح سببه. جرّب ذلك على دفتر افتراضي داخل هذه الصفحة."],
 ["markdown","markdown","نسّق دفتر التعلّم","اكتب عنوانًا ومهمة وشاهد النتيجة فورًا.","Markdown","حوّل نصًا بسيطًا إلى قائمة مهام باستخدام تنسيق ماركداون. أنهِ مهمة واحدة للحصول على علامة الإنجاز."],
 ["branch","branch","جرّب فرعًا وادمجه","تتبّع التعديل من فرع مستقل إلى النسخة الأساسية.","Branch","جرّب تعديل عنوان في فرع منفصل. راجع الفرق ثم ادمج التعديل ولاحظ متى يتغيّر الفرع الأساسي."],
 ["lab","code","اصنع بطاقة لهوايتك","خصّص صفحة عربية ونزّلها لجهازك.","HTML","شاهد كيف يتحول عنوان ووصف ولون إلى ملف HTML مستقل يعمل دون اتصال."],
 ["quiz","quiz","اختبر ما تعلّمت","9 مواقف عملية مع شرح لكل إجابة.","","أجب عن 9 أسئلة قصيرة. سنقترح عليك الدروس التي تستحق مراجعة بناءً على إجاباتك."]
];
const lesson=id=>lessons.find(item=>item[0]===id);
const key="start-here-ar.v1";
const state={done:[],missed:[],score:null,theme:null};
const media=matchMedia("(prefers-color-scheme: dark)");
const localWarning="التخزين غير متاح. يبقى التقدّم حتى إغلاق الصفحة فقط.";
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state));}
 catch{$("privacy").textContent=localWarning;}
}
try{
 const previous=JSON.parse(localStorage.getItem(key)||"{}");
 for(const prop of ["done","missed"]){
  if(Array.isArray(previous[prop]))state[prop]=Array.from(new Set(previous[prop].filter(id=>lesson(id))));
 }
 if(["dark","light"].includes(previous.theme))state.theme=previous.theme;
 if(Number.isInteger(previous.score)&&previous.score>=0&&previous.score<=9)state.score=previous.score;
}catch{$("privacy").textContent=localWarning;}
function theme(){
 const dark=state.theme?state.theme==="dark":media.matches;
 document.documentElement.classList.toggle("dark",dark);
 $("theme").innerHTML=icon(dark?"sun":"moon");
 $("theme").setAttribute("aria-label",dark?"استخدم المظهر الفاتح":"استخدم المظهر الداكن");
}
$("theme").onclick=()=>{state.theme=document.documentElement.classList.contains("dark")?"light":"dark";theme();persist();};
media.addEventListener("change",theme);
theme();
function finish(id){
 if(!state.done.includes(id))state.done.push(id);
 persist();
}
function home(){
 const left=lessons.filter(([id])=>!state.done.includes(id));
 const first=left.find(l=>l[0]===currentLesson)||left[0]||lesson("quiz");
 const recommended=lesson(state.missed[0])||first;
 $("resume").href="#"+first[0];
 $("resume").innerHTML=(left.length===lessons.length&&!currentLesson?"جرّب النشر الآن":left.length?"تابع التعلّم":"أعد الاختبار")+icon("arrow");
 
 $("lessons").innerHTML=lessons.map(([id,,title,sub,term],idx)=>{
  const done=state.done.includes(id);
  return `<li class="${done?"done":first[0]===id?"current":""}"><span class="num">${done?icon("check")+'<span class="sr">مكتمل</span>':num(idx+1)}</span><a class="lesson" href="#${id}"><i class="lessonEmoji" aria-hidden="true">${lessonEmoji[id]}</i><span><b>${title}</b><small>${sub}</small></span><bdi class="meta">${term|| (state.score===null?"":num(state.score)+" / 9")}</bdi>${icon("next")}</a></li>`;
 }).join("");
 $("count").textContent=num(state.done.length)+" من 6 مكتملة";
 $("segments").innerHTML=lessons.map(([id])=>state.done.includes(id)?'<span class="passed"></span>':'<span></span>').join("");
 const review=state.missed.length>0;
 $("insight").textContent=review?`نتيجتك ${num(state.score)} من 9. راجع «${recommended[2]}» ثم أعد الاختبار لتتأكد من فهمك.`:left.length===lessons.length&&recommended[0]==="publish"?"ابدأ بمحاكاة النشر. لديك ملفان جاهزان وحساب افتراضي. ستعرف في النهاية أي رابط ترسله لصديقك.":left.length?recommended[5]:"أتممت المسار وأجبت عن كل الأسئلة بشكل صحيح. جرّب تصميم بطاقة جديدة من فكرتك.";
 const target=(!review&&!left.length)?lesson("lab"):recommended;
 $("suggest").href="#"+target[0];$("suggest").innerHTML=target[2]+icon("arrow");
}
const lessonEmoji={publish:"🚀",edit:"✍️",markdown:"📝",branch:"🌿",lab:"🎨",quiz:"🏆",real:"🌐",guide:"📚",ai:"✨",build:"🤖",platform:"📱",budget:"🧮"};
const stepsIcons=["📁","📤","💾","⚙️","🌿","🔎","🔗","🧭","🎉"];
const siteURL="https://waelsefo360-ai.github.io/start-here-ar/";
const positions=new Map();
let activeView="", helperFrom="home", currentLesson="", pendingQuestion="";
if("scrollRestoration" in history)history.scrollRestoration="manual";
// Use the same digits when the keyboard inserts Arabic-Indic numerals.
document.addEventListener("input",e=>{
 const el=e.target;
 if(e.isComposing||!el.matches("input[type=text],input:not([type]),input[type=search],textarea"))return;
 const value=el.value.replace(/[\u0660-\u0669\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)%16));
 if(value!==el.value){
  const {selectionStart,selectionEnd}=el;el.value=value;el.setSelectionRange(selectionStart,selectionEnd);
 }
},true);
const workshops={
 ai:["تعلّم أدوات الذكاء الاصطناعي","اختر أداة، جرّب صياغة طلب واضح، ثم اختبر ما فهمت."],
 build:["اصنع مساعدك الخاص","سمِّ مساعدك، علّمه بأمثلة من اختيارك، ثم جرّبه ونزّله."],
 budget:["كم يكلّف تطبيقك؟","ابدأ بالمثال المجاني، ثم غيّر الأرقام لتقدّر مصاريف مشروعك."],
 platform:["أين سيعمل تطبيقك؟","اختر الجهاز لتعرف خطوات البناء والنشر."]
};
for(const [id,,title,,,description] of [...lessons,...Object.entries(workshops).map(([key,[name,detail]])=>[key,null,name,null,null,detail]),["real",null,"دليل النشر على حسابك",null,null,"طبّق الخطوات على مشروع جديد بملفات عامة فقط. إذا لم تكن لديك صفحة بعد، نزّل المثال الجاهز."],["guide",null,"دليل GitHub بالعربية",null,null,"ابحث باسم الزر أو بالمشكلة التي واجهتها. تجد مع كل إجابة تمرينًا مناسبًا."]]){
 $(id).insertAdjacentHTML("afterbegin",`<div class="subhead">
 <div class="between"><a class="crumb" href="#home">${icon("arrow")} العودة إلى المسار</a>
 <button class="shareLesson" data-share="${id}">${icon("link")} نسخ رابط ${id==="publish"?"الخطوة":"الدرس"}</button></div>
 <div class="shareResult" role="status"></div>
 <h1 tabindex="-1"><span aria-hidden="true">${lessonEmoji[id]}</span> ${title}</h1><p>${description}</p></div>`);
 if(workshops[id])$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail tracks" role="navigation" aria-label="ورش بناء التطبيقات">${["ai","build","platform","budget"].map((to,i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${lessonEmoji[to]}</span>${["الأدوات","مساعدي","المنصّة","الكلفة"][i]}</a>`).join("")}</div>`);
 if(lesson(id))$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail" role="navigation" aria-label="دروس المسار">${lessons.map(([to],i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${lessonEmoji[to]}</span>${["النشر","التعديل","التنسيق","الفروع","المختبر","الاختبار"][i]}</a>`).join("")}</div>`);
}
async function copyLesson(button){
 const id=button.dataset.share;
 const result=$(id).querySelector(".shareResult");
 const selected=$(id).querySelector("[data-tool][aria-pressed=true],[data-platform][aria-pressed=true]");
 const step=id==="publish"&&training.at<8?training.at+1:selected?.dataset.tool||selected?.dataset.platform;
 const url=siteURL+"#"+id+(step?"/"+step:"");
 result.replaceChildren();
 try{
  await navigator.clipboard.writeText(url);
  result.textContent="✓ نُسخ الرابط. يمكنك إرساله الآن.";
 }catch{
  const input=document.createElement("input");
  input.readOnly=true;input.dir="ltr";input.value=url;
  input.setAttribute("aria-label","رابط المشاركة");
  result.append("انسخ هذا الرابط لمشاركته",input);
  if(activeView===id){input.focus();input.select();}
 }
}
function clearReset(){
 $("resetInline").hidden=true;
 $("reset").setAttribute("aria-expanded","false");
}
function route(){
 const hash=location.hash.slice(1);
 const deep=/^publish\/([1-8])$/.exec(hash);
 const part=/^(ai)\/(chatgpt|claude|codex)$/.exec(hash)||/^(platform)\/(web|android|ios|desktop)$/.exec(hash);
 const id=part?part[1]:deep?"publish":lesson(hash)||["real","guide","helper",...Object.keys(workshops)].includes(hash)?hash:"home";
 if(activeView && activeView!==id)positions.set(activeView,window.scrollY);
 if(activeView!==id)document.querySelectorAll(".shareResult").forEach(el=>el.replaceChildren());
 if(id==="helper"&&activeView!=="helper"){
  helperFrom=activeView||"home";
  $("returnTo").href="#"+helperFrom;
  const names={guide:"الدليل",real:"خطوات النشر",home:"المسار",ai:"أدوات الذكاء",build:"ورشة المساعد",budget:"الحاسبة",platform:"المنصّات"};
  $("returnLabel").textContent="العودة إلى "+(names[helperFrom]||"التمرين");
 }
 clearReset();
 if(deep && (training.at!==Number(deep[1])-1||!activeView)){
  const at=Number(deep[1])-1;
  Object.assign(training,{pick:at>=2?[0,1]:[],sub:0,ref:at>=5?"main":"none",mode:"branch",folder:"root"});
  simulate(at,false);
  positions.delete(id);
 }
 if(part){
  const select=()=>$(id).querySelector(`[data-${id==="ai"?"tool":"platform"}="${part[2]}"]`)?.click();
  if(document.readyState==="loading"||!$(id).querySelector("button[aria-pressed]"))document.addEventListener("DOMContentLoaded",select,{once:true});else select();
  positions.delete(id);
 }
 if(lesson(id))currentLesson=id;
 if(id==="home")home();
 if(id==="guide"){
  const resume=$("guideReturn");
  resume.hidden=!currentLesson;
  if(currentLesson){
   resume.href="#"+currentLesson;
   resume.textContent="تابع تمرينك · "+lesson(currentLesson)[2];
  }
 }
 document.querySelectorAll(".view").forEach(el=>{el.hidden=el.id!==id;});
 const parent=["edit","branch","markdown","quiz","lab"].includes(id)?"home":id==="platform"?"build":id==="real"?"publish":id;
 document.querySelectorAll("nav a,#ask").forEach(link=>{
  const active=link.id==="ask"?id==="helper":link.hash==="#"+parent;
  if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
 });
 activeView=id;
 if(id==="helper"&&window.answer){
  $("question").value=pendingQuestion;
  window.answer(pendingQuestion,false);
  pendingQuestion="";
 }
 const title=$(id).querySelector(".welcome:not(.slideHidden) h1")||$(id).querySelector("h1");
 if(id!=="home"&&!title.hasAttribute("tabindex"))title.tabIndex=-1;
 document.title=title.textContent.trim()+" • ابدأ هنا";
 window.scrollTo(0,id==="helper"?0:positions.get(id)||0);
 title.focus({preventScroll:true});
}
// Keep hash links shareable while swapping sections without a page reload.
function navigate(hash){
 try{history.pushState(null,"",hash);}
 catch{location.hash=hash;return;}
 route();
}
addEventListener("hashchange",route);
document.addEventListener("click",e=>{
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const option=e.target.closest("[data-tool],[data-platform]");
 if(option&&["ai","platform"].includes(activeView)){
  $(activeView).querySelector(".shareResult").replaceChildren();
  const hash="#"+activeView+"/"+(option.dataset.tool||option.dataset.platform);
  if(location.hash!==hash)try{history.replaceState(null,"",hash);}catch{/* ملف محلي */}
 }
 const share=e.target.closest("[data-share]");
 if(share){copyLesson(share);return;}
 const link=e.target.closest('a[href^="#"]');
 if(!link||link.classList.contains("skip"))return;
 e.preventDefault();
 if(link.matches(".brand,nav a[href='#home']"))positions.delete("home");
 if(link.hash==="#"+activeView){
  window.scrollTo({top:0,behavior:reduceMotion.matches?"auto":"smooth"});
  return;
 }
 navigate(link.hash);
});
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("content").focus();};
$("reset").onclick=()=>{
 if(!$("resetInline").hidden){clearReset();return;}
 $("resetInline").hidden=false;
 $("reset").setAttribute("aria-expanded","true");
 $("cancelReset").focus();
};
$("cancelReset").onclick=()=>{clearReset();$("reset").focus();};
$("clearNow").onclick=()=>{
 state.done=[];state.missed=[];state.score=null;persist();
 clearReset();startTest();resetWalk();positions.clear();currentLesson="";
 if(activeView!=="home"){navigate("#home");positions.clear();}
 else{home();window.scrollTo(0,0);$("resume").focus({preventScroll:true});}
};

let lastGoal="أكتب هدفي هنا";
function showEditor(page){
 ["writing","comparing","committed"].forEach(id=>{$(id).hidden=id!==page;});
 $("editError").textContent="";
 if(page==="committed")$("committed").querySelector("h2").focus();
 else $(page==="writing"?"goal":"message").focus();
}
$("idea").onclick=()=>{
 if($("goal").value.trim()&&$("goal").value.trim()!==lastGoal){
  $("editError").textContent="لديك نص لم تحفظه. جرّب المعاينة أو أفرغ الحقل أولًا.";return;
 }
 const example="أريد تصميم صفحة تعرّف بهوايتي.";
 $("goal").value=example===lastGoal?"سأضيف صورة إلى بطاقتي.":example;
 $("editError").textContent="";$("goal").focus();
};
$("preview").onclick=()=>{
 const goal=$("goal").value.trim();
 if(!goal||goal===lastGoal){
  $("editError").textContent=goal?"النص مطابق للنسخة المحفوظة. غيّر كلمة ثم عاين الفرق.":"اكتب هدفًا أو استخدم المثال.";return;
 }
 $("before").textContent=lastGoal;$("after").textContent=goal;showEditor("comparing");
};
$("back").onclick=()=>showEditor("writing");
$("commit").onclick=()=>{
 const summary=$("message").value.trim();
 if(!summary){$("editError").textContent="اكتب رسالة قصيرة تصف ما غيّرت.";return;}
 if(!$("records").querySelector(".record"))$("records").replaceChildren();
 lastGoal=$("after").textContent;
 $("records").insertAdjacentHTML("afterbegin",`<div class="record"><strong>${escapeText(summary)}</strong><p>${escapeText(lastGoal)}</p></div>`);
 $("message").value="";
 $("committed").querySelector("h2").textContent="حُفظت النسخة "+num($("records").children.length)+" في التدريب";
 finish("edit");showEditor("committed");
};
$("again").onclick=()=>{showEditor("writing");$("goal").select();};
function download(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type:type+";charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download=name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function previewMD(){
 let heading=false,checked=false;
 $("rendered").innerHTML=$("md").value.split(/\r?\n/).map(line=>{
  const text=line.trim();if(!text)return "";
  const title=text.match(/^#{1,3}\s+(.+)/);
  if(title){heading=true;return "<h3>"+escapeText(title[1])+"</h3>";}
  const task=text.match(/^- \[([ xX])\]\s+(.+)/);
  if(task){
   const done=task[1]!==" ";checked=checked||done;
   return `<p class="${done?"checked":""}">${done?"☑":"☐"} ${escapeText(task[2])}</p>`;
  }
  return "<p>"+escapeText(text.replace(/^[-*] /,"• "))+"</p>";
 }).join("")||"<p>ستظهر المعاينة عند الكتابة.</p>";
 return {heading,checked};
}
$("md").oninput=()=>{previewMD();$("mdFeedback").textContent="";$("mdNext").hidden=true;};
$("mdHint").onclick=()=>{$("mdFeedback").textContent="جرّب كتابة سطر مثل ‎- [x] قرأت الدرس‎ تحت عنوان يبدأ بعلامة # ومسافة.";};
$("checkMd").onclick=()=>{
 const {heading,checked}=previewMD();
 $("mdFeedback").textContent=!heading?"أضف عنوانًا يبدأ بعلامة # ومسافة ثم اكتب نص العنوان.":!checked?"ضع x بين القوسين في سطر المهمة، ثم مسافة ونص المهمة.":"أحسنت! ظهر العنوان وعلامة إتمام المهمة معًا.";
 if(heading&&checked){finish("markdown");$("mdNext").hidden=false;}
};
$("getMd").onclick=()=>{if($("md").value.trim())download("README.md",$("md").value,"text/markdown");else $("mdFeedback").textContent="اكتب شيئًا قبل التنزيل.";};
previewMD();
const branchSteps=[
 ["أنشئ فرعًا","يبدأ الفرع الجديد بنسخة العنوان الموجودة في main. سنسمّيه my-card.","إنشاء فرع my-card"],
 ["عدّل في الفرع","غيّر العنوان على my-card ثم احفظ. سيبقى العنوان الأساسي كما هو.","حفظ التعديل"],
 ["افتح طلب دمج","اختر my-card مصدرًا وmain وجهة. فتح الطلب يعرض الفرق للمراجعة.","فتح Pull request"],
 ["راجع الفرق","راجع العنوانين. إذا كان النص الجديد مناسبًا، اضغط دمج ليصل إلى main.","دمج التغيير"],
 ["وصل التعديل إلى main","أصبح العنوانان متطابقين. جرّب الآن بناء بطاقة فعلية في المختبر.","فتح المختبر"]
];
let step=0,branchName="";
const original="حديقتي الصغيرة";
function branch(){
 const [title,desc,label]=branchSteps[step];
 $("branchTitle").textContent=title;$("branchDirection").textContent=desc;
 $("branchAction").textContent=label;$("retryBranch").hidden=step===0;
 $("branchStep").textContent=num(step)+" من 4";
 $("branchEdit").hidden=step!==1;$("branchError").textContent="";
 ["fork","node","merging"].forEach((id,i)=>$(id).classList.toggle("future",step<=i));
 document.querySelector(".graph").classList.toggle("merged",step===4);
 const safe=escapeText(branchName);
 $("branchState").innerHTML=`<p><bdi>main</bdi> · ${step===4?safe:original}</p>`+
 (step?`<p><bdi>my-card</bdi> · ${step<2?original:safe}</p>`:"")+
 (step===3?`<div class="diff old">− ${original}</div><div class="diff">+ ${safe}</div>`:"");
}
$("branchAction").onclick=()=>{
 if(step===4){navigate("#lab");return;}
 if(step===1){
  branchName=$("newTitle").value.trim();
  if(!branchName||branchName===original){$("branchError").textContent="اختر عنوانًا مختلفًا عن العنوان الأصلي.";return;}
 }
 step++;branch();if(step===4)finish("branch");
 if(step===1)$("newTitle").focus();else $("branchTitle").focus();
};
$("retryBranch").onclick=()=>{step=0;$("newTitle").value="";branch();$("branchTitle").focus();};
branch();
const tones=[["أخضر","#106451"],["أزرق","#2158a1"],["نحاسي","#994223"],["عنّابي","#95244a"],["كحلي","#27344c"]];
let tone=tones[0][1];
const originalBody=$("cardText").value;
function updateCard(){
 const name=$("cardName").value.trim(),body=$("cardText").value.trim();
 $("cardHeading").textContent=name||"عنوان بطاقتك";$("cardBody").textContent=body||"وصف هوايتك";
 $("card").style.setProperty("--tone",tone);
 $("source").textContent=`<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(name)}</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f6f6ef;color:#14372e;font:1.16rem/1.85 Tahoma,sans-serif}
main{background:white;width:min(88%,32rem);box-sizing:border-box;border-radius:20px;padding:2rem;border-top:9px solid ${tone};overflow-wrap:anywhere}
b{color:${tone}}p{white-space:pre-wrap;color:#36534c}
</style>
<main>
  <b>هوايتي</b>
  <h1>${escapeText(name)}</h1>
  <p>${escapeText(body)}</p>
</main>
</html>`;
 $("labTip").textContent="";$("labNext").hidden=true;
}
tones.forEach(([name,value])=>{
 const button=document.createElement("button");button.className="swatch";
 button.setAttribute("aria-label",name);button.title=name;button.style.setProperty("--swatch",value);
 button.onclick=()=>{tone=value;paintTones();updateCard();};$("colors").append(button);
});
function paintTones(){
 [...$("colors").children].forEach((b,i)=>{
  const chosen=tones[i][1]===tone;b.setAttribute("aria-pressed",String(chosen));b.innerHTML="<span>"+(chosen?icon("check"):"")+"</span>";
 });
}
$("viewSource").onclick=()=>{
 $("source").hidden=!$("source").hidden;
 $("viewSource").textContent=$("source").hidden?"عرض الشيفرة":"إخفاء الشيفرة";
 $("viewSource").setAttribute("aria-expanded",String(!$("source").hidden));
};
$("cardName").oninput=$("cardText").oninput=updateCard;
$("download").onclick=()=>{
 if(!$("cardName").value.trim()||!$("cardText").value.trim()){$("labTip").textContent="اكتب عنوانًا ووصفًا قبل التنزيل.";return;}
 updateCard();download("index.html",$("source").textContent,"text/html");
 if($("cardName").value.trim()===original&&$("cardText").value.trim()===originalBody&&tone===tones[0][1]){
  $("labTip").textContent="طلبت تنزيل المثال. غيّر العنوان أو الوصف أو اللون ثم نزّله لإكمال التمرين.";return;
 }
 finish("lab");$("labTip").textContent="افتح index.html من التنزيلات. للنشر تأكد أن اسمه مطابق حتى لو أضاف المتصفح رقمًا."; $("labNext").hidden=false;
};
paintTones();updateCard();
const questions=[
 ["publish","أي ملف تضعه في المستوى الأول لعرض الصفحة التي تدرّبت عليها؟",["website.zip","index.html","private-notes.txt"],1,"في مثالنا يفتح المتصفح صفحة index.html. نفك ضغط الأرشيف قبل الرفع ونستبعد الملاحظات الشخصية."],
 ["publish","حفظت موقعك في أول مستوى من main. أي مجلد تختار في Pages؟",["/(root)","/docs","/images"],0,"المجلد الرئيسي هو المستوى الذي وضعت فيه ملف البداية. نختار docs فقط إن كانت ملفات الموقع فيه."],
 ["publish","أين تحصل على رابط الصفحة الذي ترسله للزوّار؟",["أنسخ رابط تعديل الملف","أنسخ رابط المستودع","أفتح Visit site من Pages وأنسخ العنوان"],2,"رابط الموقع يعرض الصفحة النهائية. افتحه في نافذة خاصة لتتحقق مما يراه الزائر."],
 ["edit","غيّرت جملة وتريد حفظ نسخة موصوفة في السجلّ. ماذا تختار؟",["Preview","Commit changes","History"],1,"المعاينة للقراءة والسجلّ للمراجعة. يحفظ Commit changes نسخة مرتبطة برسالتك."],
 ["markdown","أي سطر يعرض مهمة مكتملة في ملف ماركداون؟",["- [x] قرأت الدرس","- [ ] قرأت الدرس","# قرأت الدرس"],0,"وجود x داخل المربع يعني الإتمام، بينما # متبوعة بمسافة تنشئ عنوانًا."],
 ["branch","حفظت العنوان في my-card. لماذا بقي العنوان القديم في main؟",["يلزم حذف main","لم تُعد تشغيل الجهاز","التعديل موجود في فرع منفصل"],2,"يظلّ التغيير في فرع التجربة إلى أن تدمجه في الفرع الأساسي."],
 ["branch","ما الخطوة المناسبة لمراجعة الفرق قبل دمج تعديلك؟",["فتح طلب دمج Pull request","تنزيل ملف ZIP","إنشاء مستودع آخر"],0,"طلب الدمج يعرض الفرق بين المصدر والوجهة ويتيح مراجعته قبل اعتماد التغيير."],
 ["lab","أي وسم يعدّل العنوان الرئيسي الظاهر داخل البطاقة؟",["<p>","<h1>","<title>"],1,"يظهر h1 داخل الصفحة. يصف p فقرة، ويظهر title في تبويب المتصفح."],
 ["edit","أردت نشر مثال ووجدت مفتاح خدمة في أحد ملفاته. ماذا تفعل؟",["أخفيه في تعليق","أغيّر اسم الملف","أستبعده وأفحص الملفات والسجلّ قبل النشر"],2,"الأسرار لا توضع في الشيفرة العامة. إن انكشف المفتاح بالفعل فألغِه واستبدله لدى مزوّد الخدمة."]
];
let round=[],results=[],pos=0;
function startTest(indexes=questions.map((_,i)=>i)){
 round=indexes.slice();results=[];pos=0;drawQuestion();
}
function drawQuestion(){
 const [target,text,options,right,why]=questions[round[pos]];
 $("test").innerHTML=`<p>السؤال ${num(pos+1)} من ${num(round.length)}</p><progress aria-label="الأسئلة المجابة" max="${round.length}" value="${pos}"></progress><h2 tabindex="-1">${text}</h2>${options.map(a=>`<button class="option"><bdi>${escapeText(a)}</bdi></button>`).join("")}<div role="status" id="feedback"></div><button id="next" hidden class="primary">${pos===round.length-1?"اعرض النتيجة":"السؤال التالي"}</button>`;
 const buttons=[...document.querySelectorAll(".option")];
 buttons.forEach((b,i)=>{
  b.onclick=()=>{
   if(results.length>pos)return;
   results.push({target,correct:i===right,index:round[pos]});
   buttons.forEach(option=>{option.disabled=true;});
   buttons[right].classList.add("correct");
   buttons[right].insertAdjacentHTML("afterbegin",icon("check"));
   if(i!==right)b.classList.add("wrong");
   $("feedback").className="answer";
   $("feedback").textContent=(i===right?"✅ إجابة صحيحة. ":"💡 الإجابة الصحيحة هي "+options[right]+". ")+why;
   $("next").hidden=false;$("next").focus();
   $("test").querySelector("progress").value=pos+1;
  };
 });
 $("next").onclick=()=>{pos++;if(pos<round.length)drawQuestion();else report();$("test").querySelector("h2").focus();};
}
function report(){
 const mistakes=results.filter(r=>!r.correct);
 const errors=[...new Set(mistakes.map(r=>r.target))];
 state.score=questions.length-mistakes.length;state.missed=errors;finish("quiz");
 $("test").innerHTML=`<h2 tabindex="-1">${mistakes.length?"نتيجة المراجعة":"🎉 أحسنت، جميع إجاباتك صحيحة"}</h2><p>أجبت بشكل صحيح عن ${num(round.length-mistakes.length)} من ${num(round.length)} في هذه الجولة.</p>${errors.length?"<p>راجع هذه الدروس بناءً على أخطائك.</p>":""}${errors.map(id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`).join("")}<div class="buttons">${errors.length?'<button class="primary" id="retry">أعد الأسئلة التي أخطأت فيها</button>':'<a class="btn primary" href="#home">شاهد تقدّمك</a>'}<button id="restart">اختبار كامل جديد</button></div>`;
 if($("retry"))$("retry").onclick=()=>{startTest(mistakes.map(m=>m.index));$("test").querySelector("h2").focus();};
 $("restart").onclick=()=>{startTest();$("test").querySelector("h2").focus();};
}
startTest();
const topics=[
 ["كيف أصنع مساعدي؟","Assistant","مساعد ذكي اصطناعي روبوت بوت اصنع انشئ ابني تدريب درب مساعدي","ابدأ بسؤال وجواب تعرفهما. أضف مثالًا آخر، ثم اسأل بصياغة مختلفة فيها كلمات مشتركة. جرّب سؤالًا بعيدًا حتى تعرف حدود المساعد.","build"],
 ["ما الفرق بين ChatGPT وCodex؟","Codex","كودكس كودس شات جي بي تي شاتجبت جبت شاتجبتي برمجه محادثه","اطلب من ChatGPT شرح الفكرة واقتراح الشيفرة. عند العمل على ملفات مشروع متاح، يمكن أن ينفّذ Codex التعديل ويشغّل الاختبارات ضمن صلاحياته. راجع النتيجة في الحالتين.","ai"],
 ["كيف أسأل Claude؟","Claude","كلود انثروبيك سؤال تلخيص","حدّد الهدف والجمهور وشكل النتيجة. جرّب طلب تلخيص نصّ عام في 3 نقاط، ثم قارنها بالأصل.","ai"],
 ["كم يكلّف تطبيقي؟","Costs","اشتراك اشتراكات تكلفه كلفه يكلف مجاني سعر اسعار مال ميزانيه","اجمع تكلفة البداية مع التشغيل ورسوم النشر. إذا استخدمت خدمة ذكاء عبر API فاحسب استهلاكها منفصلًا عن اشتراك المحادثة.","budget"],
 ["هل أبدأ بموقع أم بتطبيق هاتف؟","Platforms","اندرويد ايفون كمبيوتر تطبيقات ويب ابس هاتف منصه","جرّب الفكرة كرابط ويب على هاتف وكمبيوتر. إذا احتجت متجرًا أو ميزة خاصة بالجهاز فراجع متطلبات المنصّة قبل اختيار طريقة البناء.","platform"],
 ["أين أجد رابط موقعي؟","Visit site","نسخ الرابط الحصول اخذ رابط موقعي مشاركه زوار github io العنوان link url","من Settings في المستودع افتح Pages. بعد اكتمال النشر اضغط Visit site ثم انسخ عنوان الصفحة من المتصفح. افتح الرابط في نافذة خاصة وتأكد من أنه يعرض الموقع.","publish"],
 ["لماذا يظهر خطأ 404؟","404","404 لا يعمل صفحات نشر لم يفتح الرابط غير موجود صفحة بيضاء","راجع حالة آخر نشر في Actions. تأكد أن index.html موجود في مجلد النشر المحدد بالحروف نفسها. قد يستغرق النشر حتى 10 دقائق. افتح الرابط من Pages مباشرة.","publish"],
 ["ما الفرق بين الرفع والنشر؟","Upload / Publish","رفع نشر رفعت لم ينشر الفرق ملفات","الرفع يضيف الملفات إلى المستودع عند حفظ التغييرات. النشر يتيح للزوّار فتح الصفحة من رابط الموقع. في مثالنا نفعّل GitHub Pages بعد الحفظ.","publish"],
 ["كيف أحفظ التغييرات؟","Commit","تعديل اعدل اكتب حفظ احفظ تغييرات قلم commit changes edit رسالة نسخة","افتح الملف واضغط القلم. عدّل النص وراجعه في Preview، ثم اختر Commit changes واكتب وصفًا قصيرًا. تأكّد من الفرع قبل تأكيد الحفظ.","edit"],
 ["لماذا لم يتغير main؟","Branch","لم يتغير ما تغير حفظت لم يظهر لا يظهر اختفى التعديل وين راح الفرع branch main","تحقّق من اسم الفرع فوق الملفات وافتح History. إن حفظت على فرع مختلف فلن يصل تعديلك إلى main حتى تدمجه. الملف الذي عدّلته على جهازك فقط يحتاج رفعًا أيضًا.","branch"],
 ["كيف أنشر صفحتي؟","GitHub Pages","استضافة موقع نشر رابط نشر انشر كيف انشر صفحتي صفحة ويب pages عام public","جهّز مجلدًا مستقلًا بملفات عامة فقط وسمِّ الصفحة الرئيسية index.html. ارفعها لمستودع عام. من Settings ثم Pages اختر Deploy from a branch وحدّد main و ‎/(root)‎ ثم Save. افتح الرابط الذي تعرضه Pages بعد نجاح النشر. تجنّب نشر أي ملف خاص.","publish"],
 ["كيف أنشئ فرعًا؟","Create branch","انشاء فرع جديد فرع نسخه مستقله create branch","من تبويب Code اختر اسم الفرع الرئيسي فوق قائمة الملفات. اكتب اسمًا جديدًا مثل my-card ثم اختر Create branch. تأكد من ظهور الاسم الجديد قبل بدء التعديل.","branch"],
 ["ماذا يعني مستودع؟","Repository","repo repository مستودع مستودعات مشروع مجلد ملف جديد انشاء مستودع","يجمع ملفات مشروع واحد وسجلّ تعديلاتها. لإنشاء مساحة تدريب اختر New repository وحدّد Private للملفات الخاصة. أضف README لشرح المشروع.","edit"],
 ["ما الفرق بين النسخ والتنزيل؟","Clone","clone تنزيل نسخ zip استنساخ تحميل كمبيوتر جهاز","يعطيك Download ZIP نسخة من الملفات في لحظة محددة. ينشئ Clone نسخة عمل مع سجلّ Git واتصال بالمستودع البعيد، ويمكنك بعدها جلب تحديثات جديدة.","edit"],
 ["كيف أرفع ملفًا؟","Upload files","رفع ارفع ملفات اضاف اضافة ملف جهاز upload files add","من Code اختر Add file ثم Upload files. اختر ملفًا، وراجع اسمه وفرعه واكتب رسالة توضّح ما أضفت قبل Commit changes. استبعد أي ملفات شخصية من المشاريع العامة.","publish"],
 ["كيف أبلّغ عن مشكلة؟","Issue","مشكل عطل اقتراح ابلاغ خطا bug issue","إذا كان تبويب Issues متاحًا، افتح New issue. اكتب العنوان والخطوات والنتيجة المتوقعة وما ظهر فعلًا. احذف أي بيانات خاصة من الصور والنصوص قبل الإرسال.","edit"],
 ["كيف أنسّق بطاقة الهواية؟","CSS","css تصميم لون الوان شكل بطاقه تنسيق","غيّر عنوان البطاقة ووصفها ثم اختر إحدى دوائر اللون. افتح عرض الشيفرة لتشاهد أثر اللون في CSS، ثم نزّل ملف البطاقة لفتحه محليًا.","lab"],
 ["كيف أدمج فرعين؟","Pull request","دمج ادمج طلب سحب merge pull request مقارنة compare base pr","افتح Pull requests ثم New pull request. اختر الفرع الهدف في base وفرع التغيير في compare. راجع الفرق قبل إنشاء الطلب، ثم ادمج فقط إذا كان كل شيء صحيحًا.","branch"],
 ["كيف أستعيد نصًا قديمًا؟","History","استرجاع استعيد قديم مسحت خطا بالغلط تراجع رجوع سجل تاريخ history حذفت","افتح الملف ثم History لمراجعة النسخ السابقة. ابحث عن الجملة القديمة، وانسخها إلى أحدث نسخة كتعديل جديد. راجع الفرق كي لا تفقد عملًا لاحقًا.","edit"],
 ["كيف أكتب عنوانًا أو قائمة؟","Markdown","markdown md readme ماركداون عنوان قائمة مهمه تنسيق مربع مهام","اكتب # ثم مسافة ثم العنوان. ابدأ كل عنصر بقائمة بشرطة ومسافة. استخدم ‎- [ ]‎ لمهمة جديدة أو ‎- [x]‎ لمهمة مكتملة.","markdown"],
 ["لماذا تظهر الشيفرة بدل الصفحة؟","HTML","شيفرة كود html صفحة بطاقه فتح متصفح شفرة بدل تنزيل تحميل download zip","يعرض GitHub محتوى الملف البرمجي. نزّل ملف HTML من زر Download raw file ثم افتحه بمتصفحك. إذا نزّلت ZIP، فكّ الضغط أولًا.","lab"],
 ["ما الفرق بين Git وGitHub؟","Git","git github جيت هاب غيت هب الفرق ماهو تعريف بداية","يسجّل Git نسخ المشروع وتاريخ التغييرات. يستضيف GitHub المستودعات ويتيح التعاون والمراجعة عبر المتصفح. ابدأ بتعديل واحد دون تثبيت أدوات.","edit"],
 ["كيف أحافظ على خصوصيتي؟","Private","خاص private سري سر كلمة مرور امان مفاتيح بيانات حساب حماية api","احتفظ بكلمات المرور والمفاتيح خارج الملفات وسجل التعديلات. راجع ما تنشره في مستودع عام. إذا نشرت مفتاحًا بالخطأ فألغِه لدى مزوّده واستبدله فورًا.","edit"],
 ["ماذا أفعل عند تعارض التعديلات؟","Conflict","conflict تعارض نزاع دمج فرعين تغييرات مختلفه","عندما يعدّل شخصان الأسطر ذاتها قد يتوقف الدمج. قارن النسختين واختر النص الصحيح بالتنسيق مع صاحب التعديل. راجع النتيجة واختبرها قبل تأكيد الدمج.","branch"],
 ["كيف أصحح الكلمات المترجمة؟","Original","ترجمة عربي حروف مقلوبه كلمات كروم chrome متصفح","إذا غيّرت الترجمة التلقائية في Chrome أسماء الملفات العربية، اضغط رمز الترجمة بجانب العنوان واختر لغة الصفحة الأصلية لقراءة النص كما كُتب.","markdown"]
];
function normal(s){
 return s.toLowerCase().normalize("NFKC").replace(/[\u064B-\u065Fـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^a-z0-9ء-ي]+/g," ").trim();
}
function rank(input){
 const query=normal(input);
 if(!input.trim())return topics;
 if(!query)return [];
 const words=[...new Set(query.split(" ").map(v=>v.replace(/^ال/,"")).filter(v=>v.length>1&&!["ماذا","كيف","علي","من","هو","في","ما","عن","هي","لم","هل","لا","مع","الي","اريد","لماذا"].includes(v)))];
 return topics.map(t=>{
  const title=normal(t[0]+" "+t[1]),tags=normal(t[2]);
  const score=(title===query?30:0)+(tags.includes(query)&&query.includes(" ")?12:0)+words.reduce((n,w)=>n+(title.includes(w)?5:tags.split(" ").includes(w)?3:tags.includes(w)?1:0),0);
  return {t,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.t);
}
const linkTo=id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`;
function glossary(){
 const list=rank($("search").value);
 $("matches").textContent=list.length?"عدد النتائج "+num(list.length):"لم نجد تطابقًا. جرّب كلمة مثل فرع أو حفظ أو HTML.";
 $("glossary").innerHTML=list.map(([title,en,,answer,id],i)=>`<details ${i===0&&$("search").value?"open":""}><summary>${title} <bdi>${en}</bdi></summary><p>${answer}</p>${linkTo(id)}</details>`).join("");
}
$("search").oninput=glossary;glossary();
function ask(input){
 if(activeView!=="helper"){pendingQuestion=input;navigate("#helper");return;}
 if(input){$("question").value=input;window.answer(input);}else $("question").focus();
}
$("ask").onclick=()=>ask("");
document.querySelectorAll(".quick button").forEach(b=>b.insertAdjacentHTML("beforeend",icon("next")));
document.addEventListener("click",e=>{
 const button=e.target.closest("[data-query]");if(button)ask(button.dataset.query);

});
$("questionForm").onsubmit=e=>{e.preventDefault();window.answer($("question").value);};
// محاكاة محلية لخطوات النشر. كل الملفات والأسماء الظاهرة أمثلة داخل التمرين.
const phases=[
 ["أنشئ مكانًا للموقع","المستودع مجلد على GitHub يحفظ الملفات وتاريخ تغييراتها. اكتب اسمًا قصيرًا أو استخدم الاسم الجاهز.","لماذا أختار عامًّا؟","سننشر صفحة تجريبية بلا بيانات خاصة. تتطلب خدمة Pages في خطة GitHub المجانية مستودعًا عامًا. لا تغيّر خصوصية مشروعك الشخصي لأجل هذا التدريب."],
 ["اختر ملفات موقعك","افتح أداة الرفع، ثم اختر صفحة البداية وملف ألوانها من المجلد التجريبي.","كيف أعرف الملفات المطلوبة؟","يقرأ المتصفح index.html لعرض الصفحة، ويطبّق style.css ألوان هذا المثال. قد يكون موقعك الحقيقي ملفًا واحدًا إذا كان التصميم بداخله. في مستودع فيه ملفات ستجد Add file ثم Upload files."],
 ["ثبّت أول نسخة","راجع الملفين، واكتب جملة قصيرة تصف ما رفعت ثم احفظ.","ما معنى Commit؟","هو تسجيل نسخة من التعديل مع وصف. بعد الحفظ ستراها في سجلّ المشروع. ما زال علينا تشغيل النشر حتى يحصل الزائر على رابط."],
 ["افتح إعدادات الموقع","تأكد من ظهور الملفين داخل المستودع. افتح إعدادات المشروع ثم اختر خدمة الصفحات.","أين أجد الإعدادات؟","ابحث عن Settings أعلى مستودعك، وليس في إعدادات حسابك. قد تجدها داخل قائمة النقاط الثلاث على شاشة ضيقة. بعدها اختر Pages من القائمة الجانبية."],
 ["حدّد ما سيُنشر","اختر النشر من فرع، ثم اختر main والمجلد الرئيسي واضغط حفظ.","ما معنى الفرع والمجلد الرئيسي؟","الفرع نسخة عمل من مشروعك. ندعو الفرع الأساسي هنا main. المجلد الرئيسي /(root) هو أول مستوى تظهر فيه ملفات المشروع، قبل فتح أي مجلد داخله."],
 ["تحقّق من النشر","حفظت الإعدادات. انتظر في الموقع الحقيقي حتى تنتهي عملية النشر، ثم افتح صفحة الزوّار.","ماذا لو تأخر النشر؟","قد يستغرق النشر حتى 10 دقائق. راجع تبويب Actions. الدائرة الصفراء تعني أن العمل جارٍ، وعلامة الصح الخضراء تعني النجاح. عند ظهور خطأ افتح تفاصيل العملية لمعرفة سببه."],
 ["اختر الرابط الذي سيصل إلى الزائر","تخيّل أن صديقك يريد رؤية الصفحة النهائية. حدّد العنوان الذي سترسله له.","كيف أميّز الرابطين؟","في هذا المثال يعرض github.com ملفات المشروع، ويعرض github.io الموقع. في مشروعك الحقيقي اضغط Visit site ثم انسخ عنوان الصفحة التي تفتح، فقد يكون لها نطاق خاص."],
 ["اختبر الرابط قبل مشاركته","اضغط لصق في شريط العنوان التدريبي، ثم افتح الرابط هنا لتتأكد أن البطاقة تظهر للزائر.","لماذا نافذة خاصة؟","قد ترى ملفاتك بصفتك مالكًا للحساب. افتح الرابط في نافذة خاصة دون تسجيل دخول لتتأكد مما سيراه الزائر."],
 ["وصلت إلى صفحة الزائر","ظهر الموقع بدل قائمة الملفات. أصبحت تعرف كيف تختار العنوان الصحيح وتفحصه قبل إرساله.","كيف أعدّل الموقع بعد النشر؟","غيّر ملف البداية واحفظ التعديل على الفرع المنشور. بعد نجاح النشر افتح الرابط نفسه وحدّث الصفحة. لا تحتاج إلى مستودع جديد مع كل تعديل."]
];
const training={at:0,name:"my-site",pick:[],summary:"إضافة أول صفحة",sub:0,mode:"branch",folder:"root",ref:"none"};
const samples=[["index.html","صفحة البداية"],["style.css","تصميم الصفحة"],["private-notes.txt","ملاحظات شخصية"],["website.zip","نسخة مضغوطة"]];
const stage=$("practice");
const choice=(id,ar,en="")=>`<button id="${id}" class="primary">${ar} ${en?`<bdi lang="en">${en}</bdi>`:""}</button>`;
function simulate(next=training.at,focus=true){
 const t=training;
 $("publish").querySelector(".shareResult").replaceChildren();
 if(t.at!==next&&activeView==="publish"&&location.hash.includes("/")){
  try{history.replaceState(null,"","#publish");}catch{/* بعض المتصفحات تقيد سجل الملفات المحلية */}
 }
 if(t.at!==next)t.sub=0;
 t.at=next;
 const [title,tip,why,explain]=phases[next];
 const visitor=`https://your-name.github.io/${t.name}/`;
 const repository=`https://github.com/your-name/${t.name}`;
 const fileList=samples.slice(0,2).map(([name,info])=>`<div class="fileRow"><bdi>${name}</bdi><small>${info}</small></div>`).join("");
 const panels=[
 ()=>`<h3>مستودع جديد <bdi>New repository</bdi></h3>
 <label for="repoName">اسم المستودع <bdi>Repository name</bdi></label>
 <input id="repoName" dir="ltr" maxlength="32" autocomplete="off" spellcheck="false" value="${t.name}">
 <fieldset><legend>من يستطيع رؤية الملفات؟</legend><div class="radioLine"><label><input type="radio" name="visibility" value="public" checked>عام <bdi>Public</bdi></label><label><input type="radio" name="visibility" value="private">خاص <bdi>Private</bdi></label></div></fieldset>
 ${choice("createRepo","إنشاء","Create repository")}`,
 ()=>t.sub===0?`<div class="empty">${icon("download")}<h3>المستودع جاهز وفارغ</h3><p>في صفحة الإعداد السريع اختر رفع ملف موجود.</p>${choice("startUpload","رفع ملف موجود","uploading an existing file")}</div>`:t.sub===1?`<div class="empty">${icon("download")}<h3>إضافة الملفات</h3><p>سيفتح مجلدًا افتراضيًا داخل التدريب.</p>${choice("pickFiles","اختر ملفاتك","choose your files")}</div>`:`<h3>مجلد الموقع التجريبي</h3><div class="picker">${samples.map(([name,info],i)=>`<label><input type="checkbox" value="${i}" ${t.pick.includes(i)?"checked":""}><bdi>${name}</bdi><small>${info}</small></label>`).join("")}</div>${choice("openFiles","فتح المحدّد","Open")}`,
 ()=>`<h3>ملفّان جاهزان للحفظ</h3>${fileList}<label for="commitNote">رسالة الحفظ <bdi>Commit message</bdi></label><input id="commitNote" maxlength="80" placeholder="إضافة أول صفحة"><p class="note">سيُحفظ التعديل في الفرع الأساسي <bdi>main</bdi>.</p>${choice("commitFiles","حفظ التغييرات","Commit changes")}`,
 ()=>`<div class="mocktabs"><button id="showCode" aria-pressed="${!t.sub}">الملفات <bdi>Code</bdi></button><button id="settings" aria-pressed="${!!t.sub}">الإعدادات <bdi>Settings</bdi></button></div>${t.sub?`<h3>إعدادات المستودع</h3><p>خدمة الصفحات تحوّل ملفات الموقع إلى صفحة يمكن فتحها بالرابط.</p>${choice("pages","الصفحات","Pages")}`:`<p>✓ <bdi>main</bdi> · <span id="noteText"></span></p>${fileList}`}`,
 ()=>`<h3>البناء والنشر <bdi>Build and deployment</bdi></h3>
 <label for="mode">مصدر النشر <bdi>Source</bdi></label>
 <select id="mode" dir="ltr"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>الفرع <bdi>Branch</bdi><select id="ref" dir="ltr"><option value="none">None</option><option value="main">main</option></select></label><label>المجلد <bdi>Folder</bdi><select id="folder" dir="ltr"><option value="root">/(root)</option><option value="docs">/docs</option></select></label></div>${choice("savePages","حفظ","Save")}`,
 ()=>t.sub===0?`<h3>GitHub Pages</h3><div class="stateLine waiting">${icon("clock")} بانتظار اكتمال النشر</div><p>اختصرنا وقت الانتظار داخل التدريب. افحص النتيجة الآن.</p>${choice("buildStatus","تحقّق من الحالة")}`:`<h3>GitHub Pages</h3><div class="stateLine">${icon("check")} اكتمل النشر التجريبي</div><code class="url">${visitor}</code>${choice("visit","زيارة الموقع","Visit site")}`,
 ()=>`<h3>ما الرابط الذي ستنسخه؟</h3><button id="codeURL" class="address"><bdi>${repository}</bdi><span>نسخ</span></button><button id="siteURL" class="address"><bdi>${visitor}</bdi><span>نسخ</span></button><p class="note">الرابطان للتدريب فقط. النسخ هنا داخل المحاكاة ولا يغيّر حافظة جهازك.</p>`,
 ()=>`<h3>تجربة الزائر</h3><div class="fakeAddress"><bdi>${t.sub?visitor:""}</bdi>${t.sub?"":'<span>شريط عنوان المتصفح</span>'}</div>${t.sub?choice("openLink","فتح الرابط","Enter"):choice("paste","لصق الرابط","Paste")}`,
 ()=>`<div class="fakeAddress"><bdi>${visitor}</bdi></div><div class="sampleSite"><span>أول موقع لي</span><h3>أهلًا بك في صفحتي!</h3><p>تعلّمت كيف أنشر ملفًا وأشارك رابطًا.</p></div><div class="buttons"><a class="btn primary" href="#real">جرّب على حسابك</a><a class="btn" href="#edit">الدرس التالي</a></div><button class="plain" id="redoPublish">إعادة التجربة</button>`
 ];
 $("where").textContent=next===8?"اكتمل التدريب":`الخطوة ${next+1} من 8`;
 $("stations").innerHTML=phases.slice(0,8).map((_,i)=>`<span class="${i<next?"passed":i===next?"here":""}"></span>`).join("");
 $("prevStep").disabled=next===0;
 const label=next===0?"github.com/new":next===7?"معاينة الزائر":next>5?"معاينة محلية":"your-name / "+t.name+(next===4||next===5?" / Pages":"");
 stage.innerHTML=`<div class="coach"><h2 tabindex="-1" id="taskTitle"><span aria-hidden="true">${stepsIcons[next]}</span> ${title}</h2><p>${tip}</p><details><summary>${why}</summary><p>${explain}</p></details></div><div class="box mock"><div class="mockbar"><span aria-hidden="true"></span><bdi>${label}</bdi></div><div class="screen">${panels[next]()}<p id="coachError" role="alert" class="error"></p></div></div>`;
 const warn=text=>{$("coachError").textContent=text;$("coachError").scrollIntoView({block:"nearest"});};
 const bind=(id,action)=>{if($(id))$(id).onclick=action;};
 const sub=n=>{t.sub=n;simulate(t.at,false);const el=stage.querySelector(".screen button.primary")||stage.querySelector(".screen input,.screen button");el?.focus({preventScroll:true});el?.scrollIntoView({block:"nearest"});};
 bind("createRepo",()=>{
  const name=$("repoName").value.trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,31}$/.test(name))return warn("اختر اسمًا بسيطًا من حروف إنجليزية وأرقام وشرطات، مثل my-site. اترك المسافات خارج الاسم.");
  if(stage.querySelector('input[name="visibility"]:checked').value!=="public")return warn("الخاص مناسب لمعلوماتك الشخصية. لهذه التجربة المجانية اختر عامًّا لمشروع المثال فقط.");
  t.name=name;simulate(1);
 });
 bind("startUpload",()=>sub(1));bind("pickFiles",()=>sub(2));
 bind("openFiles",()=>{
  t.pick=[...stage.querySelectorAll("input:checked")].map(el=>Number(el.value));
  if(t.pick.includes(2))return warn("توقّف. الملاحظات الشخصية ستصبح متاحة للجميع. أزل علامة الاختيار بجوار private-notes.txt.");
  if(t.pick.includes(3))return warn("أزل اختيار website.zip. الملف المضغوط يحتاج إلى فكّه أولًا، وقد جهّزنا محتوياته لك.");
  if(!t.pick.includes(0))return warn("اختر index.html حتى يجد المتصفح صفحة البداية.");
  if(!t.pick.includes(1))return warn("أضف style.css أيضًا حتى تظهر ألوان الصفحة في هذا المثال.");
  simulate(2);
 });
 if($("commitNote"))$("commitNote").value=t.summary;
 bind("commitFiles",()=>{
  const note=$("commitNote").value.trim();
  if(!note)return warn("اكتب وصفًا قصيرًا لتتذكر سبب الحفظ، مثل إضافة أول صفحة.");
  t.summary=note;simulate(3);
 });
 if($("noteText"))$("noteText").textContent=t.summary;
 bind("showCode",()=>sub(0));bind("settings",()=>sub(1));bind("pages",()=>simulate(4));
 if(next===4)for(const field of ["mode","ref","folder"]){
  $(field).value=t[field];$(field).onchange=()=>{t[field]=$(field).value;$("coachError").textContent="";};
 }
 bind("savePages",()=>{
  if(t.mode!=="branch")return warn("اختر Deploy from a branch. خيار Actions يحتاج إعدادًا آخر لا نحتاجه لملف جاهز.");
  if(t.ref!=="main")return warn("None تعني أنك لم تحدّد فرعًا بعد. اختر main حيث حفظت الملفين.");
  if(t.folder!=="root")return warn("لا يوجد مجلد docs في مثالنا. اختر /(root) لأن الملفين في المستوى الأول.");
  simulate(5);
 });
 bind("buildStatus",()=>sub(1));bind("visit",()=>simulate(6));
 bind("codeURL",()=>warn("هذا عنوان المستودع. سيشاهد صديقك قائمة الملفات. اختر العنوان الذي يحتوي على github.io لعرض الموقع."));
 bind("siteURL",()=>simulate(7));bind("paste",()=>sub(1));
 bind("openLink",()=>{finish("publish");simulate(8);});
 bind("redoPublish",()=>{resetWalk();simulate(0);});
 enter(stage.querySelector(".mock"),-7,0);
 if(focus){
  $("taskTitle").focus({preventScroll:true});
  $("publish").querySelector(".wizard").scrollIntoView({block:"start"});
 }
}
function resetWalk(){
 Object.assign(training,{at:0,name:"my-site",pick:[],summary:"إضافة أول صفحة",sub:0,mode:"branch",folder:"root",ref:"none"});
 simulate(0,false);
}
$("prevStep").onclick=()=>{
 const t=training;
 if(t.sub>0){t.sub--;simulate();return;}
 if(t.at>0){
  t.at--;t.sub=({1:2,3:1,5:1,7:1})[t.at]||0;simulate();
 }
};
$("sample").onclick=()=>download("index.html",'<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أول موقع لي</title><style>body{min-height:100vh;display:grid;place-items:center;background:#f6f6ef;color:#153d34;font:18px/1.9 Tahoma,Arial;margin:0}main{max-width:30rem;padding:2rem;margin:1rem;border:1px solid #bedfce;border-top:8px solid #14614f;background:white;border-radius:22px}span{color:#106451}</style><main><span>أول موقع لي</span><h1>أهلًا بك في صفحتي!</h1><p>تعلّمت كيف أنشر ملفًا وأشارك رابطًا.</p></main></html>',"text/html");
simulate(0,false);

route();

// The single-file edition needs no registration and can open directly from disk.
if(location.protocol==="https:"||location.protocol==="http:"){
 const manifest=document.createElement("link");
 manifest.rel="manifest";manifest.href="./manifest.webmanifest";document.head.append(manifest);
 if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js").catch(()=>{});
}
