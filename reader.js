/* MarkLearn | guided audio. Keep the textbook usable even when audio is unavailable. */
"use strict";
window.makeMarkGuide=({speech,hear,clip,t,pref,remember,stopSample,dispose,lang,rate,listen})=>{
 const q=(selector,parent=document)=>parent.querySelector(selector);
 const all=(selector,parent=document)=>Array.from(parent.querySelectorAll(selector));
 const label={
  name:t("دليل مارك الصوتي","Mark’s audio guide","Mark’ın sesli rehberi"),
  mark:t("مارك","Mark","Mark"),play:t("تشغيل","Play","Oynat"),pause:t("إيقاف مؤقت","Pause","Duraklat"),
  next:t("المقطع التالي","Next part","Sonraki bölüm"),prev:t("المقطع السابق","Previous part","Önceki bölüm"),
  close:t("إنهاء الاستماع","End narration","Anlatımı kapat"),stop:t("إيقاف","Stop","Kapat"),
  follow:t("متابعة","Follow","Takip et"),following:t("متابعة تلقائية","Auto follow","Otomatik takip"),
  seek:t("موضع الصوت","Audio position","Ses konumu"),restart:t("اسمع من جديد","Replay","Tekrar dinle"),
  load:t("أحضّر الشرح…","Loading audio…","Ses hazırlanıyor…"),
  done:t("خلص الشرح","All done","Tamamlandı"),try:t("دورك تجرّب","Your turn","Sıra sende"),
  blocked:t("اضغط تشغيل","Tap Play","Oynat’a dokun"),
  failed:t("تحقّق من الاتصال ثم اضغط تشغيل","Check your connection and press Play","Bağlantını kontrol edip Oynat’a bas"),
  drag:t("اسحب وجه مارك لتحريك المشغّل أو اضغط لتصغيره","Drag Mark to move the player, or tap to minimize","Taşımak için Mark’ı sürükle, küçültmek için dokun"),
  raise:t("انقل المشغّل للأعلى أو اسحبه","Move player up or drag","Oynatıcıyı yukarı taşı veya sürükle"),
  lower:t("انقل المشغّل للأسفل أو اسحبه","Move player down or drag","Oynatıcıyı aşağı taşı veya sürükle"),
  compact:t("تصغير المشغّل","Minimize player","Oynatıcıyı küçült"),expand:t("تكبير المشغّل","Expand player","Oynatıcıyı genişlet"),
  unsupported:t("تعذّر تشغيل الصوت في هذا المتصفح. جرّب متصفحًا آخر.","Audio unavailable. Try another browser.","Ses çalınamadı. Başka bir tarayıcı deneyin."),
  mode:t("وضع الاستماع","Listening mode","Dinleme modu"),
  read:t("اسمع هذا الجزء","Listen to this part","Bu bölümü dinle")
 };
 const glyphs={
  compact:"M6 9l6 6 6-6",expand:"M6 15l6-6 6 6",
  play:"M8 5l11 7-11 7Z",pause:"M8 5v14M16 5v14",prev:"M5 6v12M19 5 9 12l10 7Z",next:"M19 6v12M5 5l10 7-10 7Z",
  close:"M6 6l12 12M18 6 6 18",follow:"M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m13-5v3a2 2 0 0 1-2 2h-3M8 12h8m-4-4v8",
  audio:"M4 10v4m4-8v12m4-15v18m4-14v10m4-7v4",
  restart:"M4 11a8 8 0 1 1 2 6m-2-6V5m0 6h6"
 };
 const svg=k=>`<svg width="22" height="22" fill="none" viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" d="${glyphs[k]}"/></svg>`;
 const button=(k,action=k)=>`<button type="button" id="mr-${k}" title="${label[action]}" aria-label="${label[action]}">${svg(action)}</button>`;
 const options=[
  ["followRead",t("تتبّع الشرح على الصفحة","Follow the explanation on screen","Anlatımı ekranda takip et")],
  ["autoParts",t("تشغيل المقاطع تباعًا","Play parts in order","Bölümleri sırayla oynat")],
  ["autoReact",t("شرح النتائج والتنقّل بالصوت","Narrate answers and navigation","Yanıtları ve geçişleri seslendir")],
  ["keepScreen",t("إبقاء الشاشة مضاءة أثناء الشرح","Keep screen on while listening","Dinlerken ekran açık kalsın")],
  ["backgroundPlay",t("متابعة الصوت في الخلفية","Keep playing in the background","Arka planda oynat")],
  ["textCue",t("تمييز الكلمات المسموعة","Highlight spoken words","Sözcükleri vurgula")]
 ];
 $("readerPrefs").innerHTML=`<h3>${label.mode}</h3>${options.map(([key,text])=>`<label class="autoSetting"><input id="${key}" type="checkbox">${text}</label>`).join("")}<p class="note">${t("شغّل «اسمع مارك» مرة واحدة. يتوقّف عند دورك، ويتابع بعد اختيارك. مرّر بيدك لتستوقف حركة الصفحة.","Start Listen once. I’ll wait for your answer, then continue. Scroll by hand to take over.","Dinle’ye bir kez dokun. Yanıtını bekler, ardından devam ederim. Elle kaydırınca sayfa takibi durur.")}</p>`;
 $("readerPrefs").insertAdjacentHTML("beforeend",'<p id="screenNote" class="note" role="status"></p>');
 $("readerPrefs").insertAdjacentHTML("beforeend",`<p class="note">${t(
  "شغّل الشرح، ثم اقفل الشاشة أو افتح تطبيقًا آخر. اترك مارك مفتوحًا في الخلفية. يمكنك الإيقاف والمتابعة من شاشة القفل حسب دعم جهازك. يتوقّف الشرح عندما يحين دورك لتجرّب.",
  "Start listening, then lock your screen or switch apps. Leave Mark open in the background. Use the lock screen to pause or resume where supported. Narration waits when it’s your turn to practice.",
  "Dinlemeyi başlat, sonra ekranı kilitle veya başka bir uygulamaya geç. Mark arka planda açık kalsın. Desteklenen cihazlarda kilit ekranından duraklatıp sürdürebilirsin. Alıştırma sırası sana gelince anlatım bekler."
 )}</p>`);
 const on=id=>$(id).checked;
 for(const [id] of options){
  $(id).checked=pref(id,"on")==="on";
  $(id).onchange=()=>{
   remember(id,on(id)?"on":"off");
   if(id==="followRead")setFollow(on(id));
   if(id==="autoParts"&&enabled&&!course()&&!audio?.ended)start(index,audio?audio.currentTime-partStart:0);
   if(id==="textCue")speech.classList.toggle("noWord",!on(id));
   if(id==="autoReact"&&enabled&&!on(id))pause();
  };
 }
 speech.className="mrDock";
 speech.setAttribute("role","region");
 speech.setAttribute("aria-label",label.name);
 speech.innerHTML=`<div class="mrBody">
 <div class="mrBar"><div class="mrIdentity"><button type="button" id="mr-move"><i aria-hidden="true"></i>${q(".brand svg").outerHTML}</button><b>${label.mark}</b><bdi id="mr-count" dir="ltr"></bdi></div>
 <span role="status" id="mr-state"></span><button type="button" id="mr-follow">${svg("follow")}<span>${label.follow}</span></button>${button("compact")}${button("close")}</div>
 <p id="mr-words"></p>
 <div class="mrBottom"><div class="mrActions" dir="ltr">${button("prev")}${button("play")}${button("next")}</div>
 <div class="mrSeek" dir="ltr"><input type="range" min="0" max="1000" step="1" value="0" id="mr-pos" aria-label="${label.seek}"><bdi id="mr-time">0:00</bdi></div>
 <button id="mr-speed" type="button" dir="ltr"></button></div></div>`;
 const status=$("mr-state"),caption=$("mr-words"),playBtn=$("mr-play"),bar=$("mr-pos");
 const speedButton=$("mr-speed"),followButton=$("mr-follow");
 const clock=s=>Math.floor(s/60)+":"+String(Math.floor(s%60)).padStart(2,"0");
 const calm=()=>reduceMotion.matches||$("calmMode").checked;
 const enabledClass="markReading";
 const langCode=()=>lang()==="ar"?"rtl":"ltr";
 let enabled=false,manualPause=false,following=false,revision=0,session=[],index=0,audio=null,activeNode=null;
 let timer=0,viewTask=0,serial=0,highlight=-1,words=[],timings=[],sentences=[],readView="",scrollDelay=0;
 let lastTouch=0,firstX=0,folded=false,editing=false,touching=false;
 let scrollFrame=0,measureFrame=0,layoutFrame=0,settle=0,room=-1;
 let lineNodes=null,lines=[],lineHeight=0,lineTop=0,visibleRows=2,lastClock="",lastPosition=-1;
 const raf=fn=>window.requestAnimationFrame(fn);
 const cancel=id=>window.cancelAnimationFrame(id);
 const fold=$("mr-compact");
 const keyboardInput=el=>el?.matches?.("textarea:not([readonly]),[contenteditable=true],input:not([type=range],[type=checkbox],[type=radio],[type=file],[readonly])");
 function mini(){
  const collapsed=folded||editing;document.body.classList.toggle("typingMark",editing);
  speech.classList.toggle("mrMini",collapsed);
  const title=collapsed?"expand":"compact";
  fold.title=label[title];fold.setAttribute("aria-label",label[title]);
  fold.setAttribute("aria-expanded",String(!collapsed));fold.innerHTML=svg(title);
  speech.style.setProperty("--keyboard",Math.max(0,editing&&window.visualViewport?window.innerHeight-window.visualViewport.height-window.visualViewport.offsetTop:0)+"px");
  if(enabled){reposition();frame();layoutWords();}
 }
 // Relative to the free viewport so rotations and browser bars stay safe.
 const grip=$("mr-move");
 let drag=null,offsetX=0,offsetY=0,placeX=.5,placeY=0,motion=null,dragFrame=0,ignoreClick=false;
 const clamp=x=>Math.max(0,Math.min(1,x));
 function bounds(){
  const r=speech.getBoundingClientRect();
  return {span:Math.max(0,window.innerWidth-r.width-16),rise:Math.max(0,r.top-offsetY-q("header").getBoundingClientRect().bottom-8)};
 }
 const translate=(x,y)=>"translate3d("+x+"px,"+y+"px,0)";
 function place(limit){
  offsetX=limit?Math.round((placeX-.5)*limit.span):0;
  offsetY=limit?-Math.round(placeY*limit.rise):0;
  speech.style.transform=offsetX||offsetY?translate(offsetX,offsetY):"";
 }
 function reposition(){
  if(!enabled||drag?.moving)return;
  motion?.cancel();place(folded&&!editing?bounds():null);
  grip.title=!folded?label.drag:placeY>.5?label.lower:label.raise;
  grip.setAttribute("aria-label",grip.title);
 }
 function easeIn(before){
  if(!enabled||calm()||!speech.animate)return;
  const after=speech.getBoundingClientRect();
  const dx=before?before.left+before.width/2-after.left-after.width/2:0;
  const dy=before?Math.max(q("header").getBoundingClientRect().bottom+6-after.top,before.bottom-after.bottom):Math.min(window.innerHeight-after.bottom,10);
  motion=speech.animate([
   {transform:translate(offsetX+dx,offsetY+dy)},
   {transform:translate(offsetX,offsetY)}
  ],{duration:Math.abs(dy)>120?240:165,easing:"cubic-bezier(.2,.76,.23,1)"});
 }
 function foldPlayer(){
  if(drag?.moving)return;
  const before=speech.getBoundingClientRect();
  folded=!speech.classList.contains("mrMini");editing=false;mini();easeIn(before);
  clearTimeout(settle);settle=setTimeout(()=>{if(enabled)reveal();},260);
 }
 fold.onclick=foldPlayer;
 grip.onclick=e=>{
  if(ignoreClick&&e.detail){ignoreClick=false;return;}
  if(!folded){foldPlayer();return;}
  const before=speech.getBoundingClientRect();
  placeY=placeY>.5?0:1;placeX=.5;reposition();easeIn(before);
 };
 // Dragging only the portrait leaves caption seeking, buttons and scrubber alone.
 grip.onpointerdown=e=>{
  if(!e.isPrimary||e.button!==0||editing||drag)return;
  motion?.cancel();ignoreClick=false;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moving:false};
  grip.setPointerCapture(e.pointerId);
 };
 grip.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!drag.moving){
   if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
   stopScroll();ignoreClick=true;
   if(!folded){folded=true;mini();}
   drag.moving=true;drag.limit=bounds();
   const r=grip.getBoundingClientRect();
   drag.centerX=r.left+r.width/2-offsetX;drag.centerY=r.top+r.height/2-offsetY;
   speech.classList.add("mrDragging");
  }
  const limits=drag.limit;
  placeX=limits.span?clamp(.5+(e.clientX-drag.centerX)/limits.span):.5;
  placeY=limits.rise?clamp((drag.centerY-e.clientY)/limits.rise):0;
  if(!dragFrame)dragFrame=raf(()=>{dragFrame=0;if(drag?.moving)place(limits);});
 };
 function drop(e){
  if(!drag||(e&&e.pointerId!==drag.id))return;
  const moved=drag.moving;
  drag=null;cancel(dragFrame);dragFrame=0;
  speech.classList.remove("mrDragging");
  if(moved)reposition();
 }
 grip.onlostpointercapture=grip.onpointerup=grip.onpointercancel=drop;


 function screenChange(){
  if(!enabled)return;
  const input=document.activeElement;
  const typing=!!keyboardInput(input)&&(window.innerWidth<760||window.innerHeight<560);
  if(typing)stopScroll();
  if(editing!==typing||typing){editing=typing;mini();}
  clearTimeout(settle);
  settle=setTimeout(()=>{
   if(!enabled)return;
   reposition();layoutWords();frame();
   if(!typing){reveal();return;}
   if(!following||touching||document.activeElement!==input||!input.closest(".view"))return;
   const rect=input.getBoundingClientRect(),bottom=speech.getBoundingClientRect().top-8;
   const difference=Math.min(rect.bottom-bottom,rect.top-q("header").offsetHeight-6);
   if(difference>3)movePage(difference);
  },145);
 }
 document.addEventListener("focusin",e=>{if(keyboardInput(e.target)||editing)screenChange();});
 document.addEventListener("focusout",()=>{if(editing)raf(screenChange);});
 window.visualViewport?.addEventListener("resize",screenChange);
 window.addEventListener("resize",screenChange);
 const frame=()=>{
  const h=speech.hidden?0:Math.ceil(speech.getBoundingClientRect().height)+18;
  if(h!==room){room=h;document.documentElement.style.setProperty("--mark-room",h+"px");}
 };
 if(window.ResizeObserver){
  new window.ResizeObserver(frame).observe(speech);
  new window.ResizeObserver(()=>{if(enabled)layoutWords();}).observe(caption);
 }
 document.fonts?.ready.then(()=>{if(enabled)layoutWords()});
 const entry=(id,el,parts=[])=>({id,el,parts});
 const activeTool=()=>q("[data-tool][aria-pressed=true]")?.dataset.tool||"chatgpt";
 const toolKey=()=>({chatgpt:"aiChatgpt",codex:"aiCodex",claude:"aiClaude"})[activeTool()];
 const appPlatform=()=>q("[data-platform][aria-pressed=true]")?.dataset.platform||"web";
 const libEntries=()=>all("#libGrid article:not([hidden])").map(el=>entry("lib"+(1+Number(q("h2",el).id.slice(8))),el));
 // A hands-free alternative to interactive practice. Only the chapter key
 // and local playhead are saved. No learner responses enter a media title.
 const prefix=44+192,bytesPerSecond=8000;
 const series=(name,count)=>Array.from({length:count},(_,i)=>name+(i+1));
 const tracks=[
  ["journey",t("من الفكرة إلى النشر","From idea to launch","Fikirden yayına"),series("journey",8).flatMap((id,i)=>[id,"jWhy"+(i+1),"jHelp"+(i+1)])],
  ["ai",t("أدوات الذكاء الاصطناعي","AI tools","Yapay zekâ araçları"),["ai","aiCompare","aiPrivacy",...["aiChatgpt","aiClaude","aiCodex"].flatMap(k=>[k,k+"Prompt",k+"Reply"])]],
  ["build",t("اصنع مساعدك","Build an assistant","Asistanını oluştur"),["build","mkTeach","mkExample","mkTest","mkMatch","mkUnknown","mkEdit","mkDownload","mkGenerate"]],
  ["platform",t("الويب والهاتف والكمبيوتر","Web, mobile and desktop","Web, mobil ve masaüstü"),["platform",...["Web","Android","Ios","Desktop"].flatMap(k=>[...series("plat"+k,3),"plat"+k+"Tip"])]],
  ["budget",t("كلفة التطبيق والاشتراكات","Costs and subscriptions","Maliyet ve abonelikler"),["budget","costSetup","costStores","costTools","costUsage","costQuotes","costSales","costYear","costResult"]],
  ["publish",t("تدريب النشر","Publishing practice","Yayın alıştırması"),series("publish",9).flatMap((id,i)=>[id,"pubWhy"+(i+1)])],
  ["real",t("النشر الفعلي على GitHub","Publishing on GitHub","GitHub’da yayınlama"),["real","realSafe",...series("real",7),"realLink","wrongPath","noPages","noStyle"]],
  ["guide",t("دليل الأسئلة الشائعة","Common questions","Sık sorulan sorular"),series("coach",26)]
 ];
 const shelfTitle=t("مسارات صوتية","Audio courses","Sesli dersler");
 const resumeLabel=t("تابع الاستماع","Resume","Devam et");
 const beginLabel=t("اسمع المسار","Listen","Dinle");
 const shelf=document.createElement("div");
 shelf.id="mlShelf";
 shelf.innerHTML=`<label for="mlSeries">${svg("audio")}${shelfTitle}</label>
 <select id="mlSeries">${tracks.map(([key,title])=>`<option value="${key}">${title}</option>`).join("")}</select>
 <bdi id="mlLength" dir="ltr"></bdi><button id="mlListen" type="button" aria-controls="spoken"></button>`;
 $("startJourney").after(shelf);
 const selector=$("mlSeries"),listenBtn=$("mlListen");
 const shelfKey=pref("listening","journey");
 if(tracks.some(([key])=>key===shelfKey))selector.value=shelfKey;
 const selectedTrack=()=>tracks[selector.selectedIndex]||tracks[0];
 const course=()=>session[0]?.course;
 const timeKey=(key,loc)=>"listening."+loc+"."+key;
 const savedTime=()=>Math.max(0,Number(pref(timeKey(selector.value,lang()),"0"))||0);
 const totalTime=()=>selectedTrack()[2].reduce((sum,id)=>sum+(window.markBundles[lang()].index[id][1]-prefix),0)/bytesPerSecond;
 let lastSaved=-1;
 function bookmark(force=false){
  const active=course();
  if(!active||!audio||!Number.isFinite(audio.duration)||!timeline.length)return;
  const elapsed=audio.ended&&timeline.length===session.length?0:timeline[0].base+audio.currentTime;
  if(!force&&Math.abs(elapsed-lastSaved)<5)return;
  lastSaved=elapsed;
  remember(timeKey(active[0],session[0].loc),String(Math.floor(elapsed)));
 }
 function updateShelf(){
  const duration=totalTime(),saved=savedTime(),active=course()===selectedTrack();
  const resume=saved>0&&saved<duration-1;
  const running=active&&(!audio?status.textContent===label.load:!audio.paused)&&!manualPause;
  const action=running?label.pause:active&&audio?.ended?label.restart:resume||active?resumeLabel:beginLabel;
  listenBtn.innerHTML=svg(running?"pause":"play")+"<span>"+action+"</span>";
  listenBtn.setAttribute("aria-label",action+" · "+selectedTrack()[1]);
  $("mlLength").textContent=(resume&&!active?clock(saved)+" / ":"")+clock(duration);
 }
 selector.onchange=()=>{
  remember("listening",selector.value);
  if(course())close();
  updateShelf();
 };
 listenBtn.onclick=()=>{
  if(course()===selectedTrack()){playBtn.click();return;}
  const track=selectedTrack(),saved=savedTime();
  const items=track[2].map(id=>entry(id,shelf));
  items[0].course=track;items[0].loc=lang();
  launch(items,0,true,saved<totalTime()-1?saved:0);
 };
 updateShelf();

 const quizEntries=()=>{
  if($("restart"))return [entry($("retry")?"quizReview":"quizDone","#test h2")];
  const n=$("test").dataset.question;
  if($("feedback")?.classList.contains("answer"))return [
   entry(q("#test .wrong")?"quizNo":"quizYes","#test .correct"),entry("why"+n,"#feedback")];
  return [entry("quiz"+n,"#test h2",["#test h2",...all("#test .option")])];
 };
 const pubEntry=()=>{
  const n=training.at+1;
  const sub=n===2?(training.sub===1?"folderPick":"safeFiles"):({4:"clickPages",6:"clickVisit",8:"clickOpen"})[n];
  if(sub&&training.sub)return entry(sub,"#practice .screen");
  const byStep=[
   ["#taskTitle","#repoName","#practice fieldset","#createRepo"],["#startUpload"],["#commitNote","#commitFiles"],
   ["#taskTitle","#settings"],["#mode","#ref","#folder","#savePages"],["#buildStatus"],["#codeURL","#siteURL"],["#paste"],["#practice .sampleSite"]
  ];
  return entry("publish"+n,"#practice .screen",byStep[n-1]);
 };
 function helperEntry(){
  const key=$("response").dataset.narrate;
  return entry(key&&window.markTexts[lang()][key]?key:"helperFallback","#response .answer");
 }
 function price(){
  if($("cost-warning").textContent)return [entry("costError","#cost-warning")];
  const text=$("cost-year").textContent;
  if(text.includes("<"))return [entry("costYear",".cost-total")];
  const digits=text.replace(/[^\d.]/g,"").replace(/\.00$/,"");
  if(!Number(digits))return [entry("priceZero","#cost-year")];
  return [entry("priceDigits","#cost-year"),...Array.from(digits,d=>entry(d==="."?"pricePoint":"digit"+d,"#cost-year"))];
 }
 function list(){
  const E=entry;
  switch(activeView){
   case "tools":return window.markTools.entries().map(([id,target])=>entry(id,target));
   case "home":return [E("home","#home .hero"),E("homeJourney","#startJourney"),E("homeTools",".workshops",[".workshops a:nth-child(1)",".workshops a:nth-child(2)",".workshops a:nth-child(3)",".workshops a:nth-child(4)"]),E("homePath",".path h2"),E("homeNext","#suggest"),E("homeAsk","#home .quick"),E("homeLibrary","#utility")];
   case "journey":{
    const n=window.journey.step();
    const intro=E("journey"+n,"#jTitle");
    const add=[
      [E("startIdea",".jChoices"),E("ideaFields","#jName",["#jName","#jAudience","#jIdea","#jNext"])],
      [E("draftPrompt","#jText"),E("jHelp2","#jCopy")],
      [E("planAsk",".jQuestion")],
      [E("buildPrompt","#jText"),E("jHelp4","#jCopy")],
      [E("gotApp","#jDownload")],
      [E("repoUser","#jUser"),E("repoNameTip","#jRepo"),E("real2",".jWork .go"),E("real3",".jWork"),E("real4","#jRepoURL")],
      [E("pageSource","#jSource"),E("pageBranch","#jBranch"),E("pageRoot","#jFolder")],
      [E("realLink","#jCodeURL",["#jCodeURL","#jLiveURL","#jCheckURL"])]
    ];
    if(n===5)intro.parts=["#jTitle","#taskEntry","#jPreview","#jProof"];
    return [intro,...add[n-1]];
   }
   case "publish":return [pubEntry()];
   case "real":return [E("real","#real .how h2"),E("realSafe","#real .caution"),...all("#real .how li").map((li,i)=>E("real"+(i+1),li)),E("realLink","#real .guidance")];
   case "edit":return !$("committed").hidden?[E("editDone","#committed")]:!$("comparing").hidden?[E("editCompare","#comparing")]:[E("edit","#goal",["#goal","#goal","#preview","#preview"])];
   case "markdown":return [E("markdown","#md",["#md","#md","#md","#rendered"])];
   case "branch":return [E("branch"+$("branchTitle").dataset.stage,"#branchTitle",["#branchTitle","#branchAction"])];
   case "lab":return [E("lab","#cardName",["#cardName","#cardName","#cardText","#colors","#download"])];
   case "quiz":return quizEntries();
   case "ai":{
    const k=toolKey();
    return [E(k,"#aiStep"),E(k+"Prompt","#aiPrompt"),E("aiPrivacy","#aiPrivacy"),...($("aiReply").hidden?[]:[E(k+"Reply","#aiReply")]),E("aiCompare","#aiLessons aside h2"),E("aiQuiz","#aiQuiz")];
   }
   case "platform":{
    const k="plat"+appPlatform().replace(/^./,v=>v.toUpperCase());
    return [E("platform","#platform-name"),...all(".platform-step").map((el,i)=>E(k+(i+1),el)),E(k+"Tip",".platform-tip")];
   }
   case "helper":return $("question").value.trim()?[helperEntry()]:[E("helper","#question"),helperEntry()];
   case "guide":return [E("guide","#search"),...terms()];
   case "library":return [E("library",".libTools"),E("libFind","#libQuery"),...libEntries(),...($("libMore").hidden?[]:[E("libMoreCue","#libMore")]),E("videoShelf",".videoShelf h2"),E("sources",".videoShelf .sourceStrip")];
   case "install":return $("install").dataset.ready==="yes"?[E("uiPrivacy","#install h1")]:[E("install","#install h1"),...all("#install details[open]").map(el=>E("device"+el.dataset.device,el))];
   case "preferences":return ({
    downloads:[E("saveAudio","#packStatus"),E("audioBackup","#voiceBackup")],
    appearance:[E("uiTheme","#languagesPanel")],
    motion:[E("uiMotion","#calmMode")],
    device:[E("uiPrivacy","#deviceSettings")]
   })[$("prefsBody").dataset.category]||[E("preferences","#voiceName"),E("followHelp","#readerPrefs")];
   case "build":return [E("build","#botName"),E("mkTeach","#teachBot"),E("mkTest","#probeForm"),E("mkDownload","#downloadBot")];
   case "budget":return [E("budget","#costs h2"),E("costSetup",".cost-options h2"),E("costStores","#cost-play"),E("costTools","#cost-plus"),...($("cost-usage").hidden?[]:[E("costUsage","#cost-usage")]),E("costQuotes","#cost-build"),E("costSales","#cost-sell"),E("costYear",".cost-total"),...price(),...($("cost-revenue").hidden?[]:[E("costResult","#cost-revenue")])];
   default:return [E("home","#utility")];
  }
 }
 function terms(){
  const items=all("#glossary details").map(el=>entry(el.dataset.voiceTopic,el));
  return items.length?items:[entry("noResults","#matches")];
 }

 // The original MP3 is the only clock, including after seeking or a speed change.
 function setPlay(mode){
  playBtn.innerHTML=svg(mode);
  updateShelf();
  playBtn.title=label[mode];playBtn.setAttribute("aria-label",label[mode]);
 }
 function setSpeed(value){
  if(audio)audio.playbackRate=value;
  speedButton.textContent=value+"×";
  speedButton.setAttribute("aria-label",t("سرعة الصوت","Playback speed","Ses hızı")+" "+value+"×");
 }
 setSpeed(rate());
 speedButton.onclick=()=>{
  const speed=$("voiceRate");
  speed.selectedIndex=(speed.selectedIndex+1)%speed.options.length;
  speed.dispatchEvent(new window.Event("change",{bubbles:true}));
 };
 function stopScroll(){
  cancel(scrollFrame);cancel(measureFrame);scrollFrame=measureFrame=0;
 }
 function setFollow(value){
  following=value;followButton.setAttribute("aria-pressed",String(value));
  followButton.title=value?label.following:label.follow;
  followButton.setAttribute("aria-label",followButton.title);
  if(value&&enabled)reveal();else stopScroll();
 }
 // One cancellable move per change of cue. Touch takes priority, even before the finger moves.
 function movePage(distance){
  stopScroll();
  const from=window.scrollY;
  const limit=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
  const to=Math.min(limit,Math.max(0,from+distance));
  const delta=to-from;
  if(Math.abs(delta)<4)return;
  if(calm()){window.scrollTo(0,to);return;}
  const duration=Math.min(540,210+Math.sqrt(Math.abs(delta))*9);
  let startTime;
  function step(ts){
   if(!enabled||!following||touching||document.hidden||manualPause)return;
   startTime??=ts;
   const u=Math.min(1,(ts-startTime)/duration);
   window.scrollTo(0,from+delta*u*u*(3-2*u));
   scrollFrame=u<1?raf(step):0;
  }
  scrollFrame=raf(step);
 }
 function reveal(){
  if(measureFrame||!enabled||!following||touching||manualPause)return;
  measureFrame=raf(()=>{
   measureFrame=0;
   if(!enabled||!following||!activeNode?.isConnected||document.hidden||manualPause||touching||keyboardInput(document.activeElement))return;
   let top=q("header").getBoundingClientRect().bottom+15;
   const dock=speech.getBoundingClientRect();
   let end=dock.top-16;
   if(folded&&placeY>.5){
    top=dock.bottom+12;
    const nav=q("header nav").getBoundingClientRect();
    end=(nav.top>window.innerHeight/2?nav.top:window.innerHeight)-14;
   }
   if(end<=top)return;
   let r=activeNode.getBoundingClientRect();
   if(activeNode.id==="tpFollow"&&r.height>end-top){
    const screen=$("tpStage"),hit=$("tpHit");
    r=screen.getBoundingClientRect();
    if(r.height>end-top&&!hit.hidden)r=hit.getBoundingClientRect();
   }
   if(activeNode.matches("#test h2,#test .option")){
    const group=$("test").getBoundingClientRect();
    if(group.height<=end-top)r=group;
   }
   // Leave an already readable target still. Oversized cards align to their first line.
   if(r.top<top-4||r.bottom>end+4){
    const room=end-top-r.height;
    if(room>=0||Math.abs(r.top-top)>8)movePage(r.top-top-Math.max(0,room*.32));
   }
   const rail=activeNode.closest(".workshops");
   if(rail&&rail.scrollWidth>rail.clientWidth){
    const rect=rail.getBoundingClientRect();
    if(r.left<rect.left-3||r.right>rect.right+3)rail.scrollBy({left:(r.left+r.right-rect.left-rect.right)/2,behavior:calm()?"auto":"smooth"});
   }
  });
 }
 function light(ref){
  const el=typeof ref==="string"?q(ref):ref;
  if(el===activeNode||!el?.isConnected||!el.getClientRects().length)return;
  activeNode?.classList.remove("mrCurrent");
  stopScroll();activeNode=el;el.classList.add("mrCurrent");
  reveal();
 }
 function detach(){
  stopScroll();cancel(layoutFrame);clearTimeout(timer);
  bookmark(true);lastSaved=-1;
  timeline=[];partStart=partLength=0;
  if(audio){
   playback("none");
   const a=audio;audio=null;
   a.onloadedmetadata=null;
   a.onplaying=a.ontimeupdate=a.onpause=a.onseeked=a.onratechange=a.onended=a.onerror=null;
   quiet(a);dispose(a);a.remove();
  }
  document.body.classList.remove("isVoicing");
  activeNode?.classList.remove("mrCurrent");activeNode=null;
 }
 function close(){
  window.markTools?.mute?.();
  revision++;serial++;clearTimeout(settle);clearTimeout(viewTask);clearTimeout(scrollDelay);
  if(enabled)mediaControls(false);
  drop();motion?.cancel();motion=null;placeX=.5;placeY=0;
  detach();enabled=false;manualPause=false;folded=false;editing=false;speech.hidden=true;session=[];updateShelf();
  hear.setAttribute("aria-expanded","false");hear.lastElementChild.textContent=listen;
  document.body.classList.remove(enabledClass,"typingMark");
  lineNodes=null;words=[];lines=[];caption.replaceChildren();frame();window.scheduleSlides?.();
 }
 function pause(){
  stopScroll();manualPause=true;audio?.pause();setPlay("play");status.textContent=label.pause;
  clearTimeout(timer);
 }
 function showText(text){
  const tokens=text.trim().split(/\s+/);
  const fragment=document.createDocumentFragment();
  caption.replaceChildren();caption.dir=langCode();caption.lang=lang();
  let s=0;sentences=[];
  words=tokens.map((part,i)=>{
   const node=document.createElement("span");node.textContent=part;
   node.dataset.at=i;
   if(i)fragment.append(" ");
   fragment.append(node);sentences.push(s);
   if(/[.!?؟…]["”’»]?$/.test(part))s++;
   return node;
  });
  lineNodes=document.createElement("bdi");lineNodes.className="mrLines";lineNodes.dir=langCode();
  lineNodes.append(fragment);caption.append(lineNodes);
  highlight=-1;lineTop=0;lines=[];lastPosition=-1;lastClock="";layoutWords();
 }
 // Read word positions once per layout. Only the transcript strip moves, a single row at a time.
 function layoutWords(){
  cancel(layoutFrame);
  layoutFrame=raf(()=>{
   if(!enabled||!lineNodes||!caption.clientHeight)return;
   lineHeight=parseFloat(getComputedStyle(lineNodes).lineHeight);
   if(!lineHeight)return;
   visibleRows=Math.max(1,Math.round(caption.clientHeight/lineHeight));
   lines=words.map(el=>Math.round(el.offsetTop/lineHeight));
   paintLine(Math.max(0,highlight),true);
  });
 }
 function paintLine(at,instant=false){
  if(!lineNodes||!Number.isFinite(lines[at]))return;
  const desired=Math.max(0,lines[at]-visibleRows+1);
  if(!instant&&desired===lineTop)return;
  const y=desired*lineHeight;
  const snap=instant||calm()||Math.abs(lineTop-desired)>1||audio?.seeking;
  lineTop=desired;
  // Native scroll for reduced motion, including styles that disable transforms.
  if(calm()){
   lineNodes.style.transition="none";lineNodes.style.transform="none";caption.scrollTop=y;
  }else{
   if(caption.scrollTop)caption.scrollTop=0;
   lineNodes.style.transition=snap?"none":"transform 215ms cubic-bezier(.18,.65,.3,1)";
   lineNodes.style.transform="translate3d(0,"+(-y)+"px,0)";
  }
 }
 function paintWord(at){
  if(at===highlight||!words[at])return;
  if(words[highlight])words[highlight].classList.remove("mrActive");
  highlight=at;
  words[at].classList.add("mrActive");
  paintLine(at);
  const cue=session[index];
  if(!cue)return;
  if(cue.parts.length){
   const sentence=sentences[at];
   const part=cue.id==="homeTools"?Math.min(3,Math.floor(4*at/words.length)):Math.min(cue.parts.length-1,sentence);
   light(cue.parts[part]);
  }
 }
 function tick(){
  clearTimeout(timer);
  if(!audio||!Number.isFinite(audio.duration)||!audio.duration)return;
  syncPart();bookmark();
  if(document.hidden||!partLength)return;
  const now=Math.max(0,audio.currentTime-partStart)*1000;
  const progress=Math.min(1000,Math.round(now/partLength));
  if(progress!==lastPosition){
   if(readView.startsWith("tools")&&activeNode?.id==="tpFollow")window.markTools?.progress?.(progress/1000);
   lastPosition=progress;bar.value=progress;bar.style.setProperty("--position",(progress/10)+"%");speech.style.setProperty("--elapsed",progress/1000);
  }
  const stamp=clock(now/1000);
  if(lastClock!==stamp){
   lastClock=stamp;$("mr-time").textContent=stamp;bar.setAttribute("aria-valuetext",stamp+" / "+clock(partLength));
  }
  let at=0;
  if(timings.length){
   while(at+1<timings.length&&timings[at+1]<=now+38)at++;
  }else at=Math.min(words.length-1,Math.floor(progress*words.length/1000));
  paintWord(at);
  if(!audio.paused&&timings[at+1])timer=setTimeout(tick,Math.max(25,(timings[at+1]-now-32)/audio.playbackRate));
 }
 function fail(message=label.failed){
  stopScroll();clearTimeout(timer);status.textContent=message;setPlay("play");
  speech.classList.add("mrError");playback("none");
  document.body.classList.remove("isVoicing");
 }
 function requestPlay(a){
  manualPause=false;
  const run=revision;
  if(a.ended)seek(0);
  a.play().catch(error=>{
   if(run!==revision||a!==audio||manualPause)return;
   if(error.name==="NotSupportedError"||a.error?.code===4){fail(label.unsupported);return;}
   status.textContent=label.blocked;setPlay("play");
  });
 }
 // All narration files are verified at build time: ID3 (44 bytes), one
 // 192-byte Info frame, then constant-rate 24 kHz MPEG-2 Layer III frames.
 // Only concatenate the audio frames. A second Info tag would report the
 // wrong duration. One native timeline keeps playing if script is suspended.
 let timeline=[],partStart=0,partLength=0;
 const follows=n=>n+1<session.length&&(session[n].lesson||course()||on("autoParts")||
  (/^(?:priceDigits|digit\d|pricePoint)$/.test(session[n].id)&&/^(?:digit\d|pricePoint)$/.test(session[n+1].id)));
 function assemble(items,loc,run){
  const clips=[];
  let cursor=0,limit=items.length,loaded=0;
  // Installed lessons stay synchronous, including the original touch gesture.
  while(cursor<limit){
   const part=clip(loc,items[cursor].id);
   if(!(part instanceof Blob)){
    const first=cursor++;
    async function fill(i,pending){
     while(i<limit&&run===revision){
      try{clips[i]=await (pending||clip(loc,items[i].id));}
      catch{limit=Math.min(limit,i);return;}
      if(run!==revision)return;
      loaded++;
      if(course()&&!manualPause)$("mlLength").textContent=Math.floor(loaded*100/items.length)+"%";
      pending=null;i=cursor++;
     }
    }
    const workers=[fill(first,part)];
    const lanes=navigator.connection?.saveData?1:4;
    while(workers.length<lanes&&cursor<limit)workers.push(fill(cursor++));
    return Promise.all(workers).then(()=>clips.slice(0,limit));
   }
   clips[cursor++]=part;loaded++;
  }
  return clips;
 }
 function renderPart(n){
  index=n;
  const item=session[n],loc=lang();
  speech.dataset.track=item.id;
  $("mr-prev").disabled=n===0;
  $("mr-next").disabled=n+1>=session.length;
  $("mr-count").textContent=(n+1)+" / "+session.length;
  bar.value=0;bar.style.setProperty("--position","0%");speech.style.setProperty("--elapsed",0);$("mr-time").textContent="0:00";
  timings=window.markBundles[loc].index[item.id][3];
  showText(window.markTexts[loc][item.id]);frame();
  const target=readView.startsWith("tools")?window.markTools?.guided?.(item.id,item.el,session.length>1):null;
  light(target||item.el);
  if(target?.id==="tpFollow")reveal();
 }
 function syncPart(){
  if(!timeline.length||!audio)return;
  let i=timeline.length-1;
  while(i>0&&timeline[i].at>audio.currentTime+.0001)i--;
  const part=timeline[i];
  partStart=part.at;partLength=part.length;
  if(index!==part.n){
   renderPart(part.n);
   mediaTitle();position();
  }
 }
 function jump(n){
  if(!enabled||!session[n])return;
  const part=timeline.find(v=>v.n===n);
  if(!part||!audio||audio.error||!Number.isFinite(audio.duration)){start(n);return;}
  seek(part.at);
  if(audio.paused&&!manualPause)requestPlay(audio);
 }
 async function start(n,offset=0){
  if(!enabled||!session[n])return;
  const run=++revision,loc=lang();
  detach();speech.classList.remove("mrError");
  status.textContent=label.load;setPlay(manualPause?"play":"pause");bar.disabled=true;
  try{
   renderPart(n);
   let end=n;
   while(follows(end))end++;
   if(course()&&!manualPause)$("mlLength").textContent="0%";
   const candidate=assemble(session.slice(n,end+1),loc,run);
   const parts=Array.isArray(candidate)?candidate:await candidate;
   if(run!==revision||!enabled||loc!==lang())return;
   if(!parts.length||((course()||session[n].lesson)&&parts.length!==end-n+1))throw Error("missing audio");
   const joined=parts.length>1;
   const base=session.slice(0,n).reduce((sum,item)=>sum+(window.markBundles[loc].index[item.id][1]-prefix),0)/bytesPerSecond;
   let bytes=0;
   const payload=parts.map((part,i)=>{
    if(part.size<=prefix||(part.size-prefix)%192)throw Error("audio format");
    const size=part.size-prefix;
    timeline.push({n:n+i,base,at:bytes/bytesPerSecond,length:size/bytesPerSecond});
    bytes+=size;
    return joined?part.slice(prefix):part;
   });
   const node=player;
   audio=node;
   node.defaultPlaybackRate=rate();
   node.src=URL.createObjectURL(joined?new Blob(payload,{type:"audio/mpeg"}):parts[0]);
   node.playbackRate=rate();node.setAttribute("aria-label",label.name);
   speech.append(node);
   node.onloadedmetadata=()=>{
    if(run!==revision)return;
    if(!joined&&Number.isFinite(node.duration))timeline[0].length=node.duration;
    bar.disabled=false;position();tick();
   };
   node.onplaying=()=>{
    if(node!==audio||run!==revision||node.paused)return;
    document.body.classList.add("isVoicing");setPlay("pause");playback("playing");mediaTitle();
    status.textContent="";bar.disabled=false;tick();
   };
   node.onpause=()=>{
    if(node!==audio||run!==revision||!node.paused)return;
    if(!node.ended)manualPause=true;
    bookmark(true);playback("paused");document.body.classList.remove("isVoicing");clearTimeout(timer);
    setPlay("play");
   };
   node.onerror=()=>{if(run===revision)fail([3,4].includes(node.error?.code)?label.unsupported:label.failed);};
   node.ontimeupdate=tick;
   node.onseeked=node.onratechange=()=>{tick();position();};
   node.onended=()=>{
    if(run!==revision||node!==audio||!node.ended)return;
    document.body.classList.remove("isVoicing");
    tick();
    const last=timeline[timeline.length-1].n;
    if(follows(last)&&!manualPause&&(!document.hidden||on("backgroundPlay"))){
     start(last+1);
    }else{
     bookmark(true);playback("paused");setPlay("restart");
     status.textContent=last+1<session.length?label.done:["journey","quiz","edit","publish","ai","lab","branch","markdown","build"].includes(activeView)?label.try:label.done;
    }
   };
   if(offset>0&&offset<bytes/bytesPerSecond)node.currentTime=offset;
   if(!manualPause&&(!document.hidden||on("backgroundPlay")))requestPlay(node);else pause();
  }catch{if(run===revision)fail();}
 }

 const player=document.createElement("audio");
 player.preload="auto";player.hidden=true;player.setAttribute("playsinline","");
 // Keep one media element across actions, particularly on touch browsers.
 // Keep the display awake only for audible playback in a visible document.
 const screenNote=$("screenNote"),canWake=!!navigator.wakeLock?.request;
 let lock=null,acquiring=false,sounding=null,denied=false;
 const screenNeeded=()=>on("keepScreen")&&!document.hidden&&sounding?.isConnected&&!sounding.paused&&!sounding.ended;
 function screenStatus(){
  const value=!on("keepScreen")?"off":!canWake?"unsupported":lock?"active":denied?"denied":"idle";
  screenNote.dataset.state=value;
  screenNote.textContent=({
   off:t("ستتبع الشاشة إعدادات جهازك.","Your device controls screen timeout.","Ekran süresini cihazın belirler."),
   unsupported:t("متصفحك لا يدعم إبقاء الشاشة مضاءة.","This browser cannot keep the display on.","Bu tarayıcı ekranı açık tutamıyor."),
   active:t("الشاشة مضاءة حتى يتوقف الصوت.","The display stays on during playback.","Ses çalarken ekran açık kalır."),
   denied:t("لم يسمح الجهاز بإبقاء الشاشة مضاءة. تحقّق من توفير الطاقة.","The device declined. Check battery saver.","Cihaz izin vermedi. Pil tasarrufunu kontrol et."),
   idle:t("أثناء الشرح فقط، إذا سمح جهازك. قد يوقف النظام التشغيل في الخلفية.","Only while listening, if allowed. The system can suspend background audio.","Cihaz izin verirse yalnızca dinlerken. Sistem arka plan sesini durdurabilir.")
  })[value];
 }
 async function manageScreen(){
  if(!screenNeeded()){
   const old=lock;lock=null;
   if(old)old.release().catch(()=>{});
  }else if(canWake&&!lock&&!acquiring){
   acquiring=true;
   try{
    const next=await navigator.wakeLock.request("screen");
    if(!screenNeeded())next.release().catch(()=>{});
    else{
     lock=next;denied=false;
     next.addEventListener("release",()=>{
      if(lock!==next)return;
      lock=null;denied=!!screenNeeded();screenStatus();
     },{once:true});
    }
   }catch{denied=true;}
   finally{acquiring=false;}
  }
  screenStatus();
 }
 function quiet(node){
  if(node!==sounding)return;
  sounding=null;manageScreen();
 }
 for(const event of ["playing","pause","ended","error","waiting","emptied"]){
  document.addEventListener(event,e=>{
   const node=e.target;
   if(!node.closest?.("#spoken,#voiceSample")||node.tagName!=="AUDIO")return;
   if(event==="playing"&&!node.paused){sounding=node;manageScreen();}
   else if(node.paused||node.ended||event==="error"||event==="waiting")quiet(node);
  },true);
 }
 $("keepScreen").addEventListener("change",()=>{denied=false;manageScreen();});
 document.addEventListener("visibilitychange",()=>{
  manageScreen();
  if(document.hidden&&!on("backgroundPlay"))$("voiceSample").querySelector("audio")?.pause();
 });
 window.addEventListener("pagehide",()=>{sounding=null;manageScreen();});
 screenStatus();

 // System controls carry a lesson title, never text typed by a learner.
 const media=navigator.mediaSession;
 let previousMode=null;
 function outputMode(open){
  try{
   const session=navigator.audioSession;
   if(!session)return;
   if(open){
    previousMode=session.type;
    session.type="playback";
   }else if(previousMode!==null&&session.type==="playback"){
    session.type=previousMode;previousMode=null;
   }
  }catch{/* Optional audio routing hint on WebKit. */}
 }
 function position(clear=false){
  if(!media?.setPositionState)return;
  try{
   if(clear){media.setPositionState();return;}
   if(!audio||!Number.isFinite(audio.duration)||audio.duration<=0)return;
   media.setPositionState({duration:audio.duration,playbackRate:audio.playbackRate,
    position:Math.max(0,Math.min(audio.duration,audio.currentTime))});
  }catch{/* The browser can also derive the time from the audio element. */}
 }
 function playback(state){
  if(media)try{media.playbackState=state;}catch{/* Optional platform API. */}
  position(state==="none");
 }
 function seek(seconds){
  if(!audio||!Number.isFinite(audio.duration)||!Number.isFinite(seconds))return;
  audio.currentTime=Math.min(audio.duration,Math.max(0,seconds));
  tick();position();
 }
 function mediaControls(open){
  outputMode(open);
  if(!media)return;
  const handlers={
   play:()=>{if(enabled&&(!audio||audio.paused)&&status.textContent!==label.load)playBtn.click();},
   pause,stop:close,
   previoustrack:()=>{if(index>0)jump(index-1);else seek(0);},
   nexttrack:()=>jump(index+1),
   seekto:e=>seek(e.seekTime),
   seekbackward:e=>seek((audio?.currentTime||0)-(e.seekOffset||10)),
   seekforward:e=>seek((audio?.currentTime||0)+(e.seekOffset||10))
  };
  for(const [key,fn] of Object.entries(handlers)){
   try{media.setActionHandler(key,open?fn:null);}catch{/* Some actions are not supported on every OS. */}
  }
  if(!open){media.metadata=null;playback("none");}
 }

 function mediaTitle(){
  if(!media||!window.MediaMetadata)return;
  const title=course()?.[1]||$("sectionName")?.textContent||label.name;
  try{
   media.metadata=new window.MediaMetadata({
    title:title+" · "+"\u2066"+(index+1)+" / "+session.length+"\u2069",artist:"MarkLearn",
    artwork:location.protocol==="file:"?[]:[192,512].map(n=>({src:new URL("./icon-"+n+".png",location.href).href,sizes:n+"x"+n,type:"image/png"}))
   });
  }catch{/* The native audio element still provides normal controls. */}
 }


 function launch(items,n=0,user=false,offset=0){
  if(!items?.length||(!user&&(!enabled||manualPause)))return;
  clearTimeout(scrollDelay);clearTimeout(viewTask);serial++;
  stopSample();
  const opening=!enabled;
  if(opening){
   enabled=true;mediaControls(true);document.body.classList.add(enabledClass);
   window.scheduleSlides?.();setFollow(on("followRead"));
   speech.classList.toggle("noWord",!on("textCue"));
   hear.setAttribute("aria-expanded","true");
   hear.lastElementChild.textContent=label.stop;
  }
  speech.hidden=false;mini();screenChange();if(opening)easeIn();
  if(user)manualPause=false;
  if(course()||items[0].course)detach();
  session=items;readView=viewKey();
  start(n,offset);
 }
 // Add one relevant worked example to a correction, without supplying a
 // learner's answer or advancing the exercise on their behalf.
 const hints={
  planBad:"jWhy3",badLink:"realLink",needPlan:"jWhy2",pageBranch:"jWhy7",
  privateFile:"safeFiles",zipFile:"safeFiles",publicOnly:"realSafe",
  aiRetry:"aiQuiz",mkSaveError:"mkTeach",branchError:"branch2"
 };
 function feedback(id,target){
  if(!enabled||!on("autoReact")||manualPause||!window.markTexts[lang()][id])return;
  const reply=[entry(id,target)];
  if(hints[id]&&on("autoParts"))reply.push(entry(hints[id],target));
  launch(reply);
 }
 function changeLanguage(){
  if(course()){
   const target=index;
   detach();session[0].loc=lang();start(target);
  }else if(enabled)start(index);
  updateShelf();
 }
 function viewKey(){
  return [activeView,activeView==="tools"?location.hash:activeView==="preferences"?$("prefsBody").dataset.category:activeView==="journey"?window.journey.step():activeView==="publish"?training.at+"-"+training.sub:activeView==="ai"?activeTool():activeView==="platform"?appPlatform():""].join("/");
 }
 function refresh(){
  clearTimeout(viewTask);
  if(!enabled)return;
  const tag=++serial;
  const changed=readView!==viewKey();
  if(changed){revision++;detach();}
  viewTask=setTimeout(()=>{
   if(tag!==serial||!enabled)return;
   if(changed||readView!==viewKey()){
    if(!on("autoReact")){close();return;}
    if(manualPause){session=list();readView=viewKey();start(0);}
    else launch(list());
   }
  },35);
 }
 hear.onclick=()=>{
  if(enabled){close();return;}
  const items=list();
  if(pref("heardTour","no")!=="yes"&&activeView==="home"){
   items.unshift(entry("tour","#hearMark"));remember("heardTour","yes");
  }
  launch(items,0,true);
 };
 $("mr-close").onclick=()=>{
  const ref=activeNode;close();
  const restore=ref?.matches("button,a,input,summary")?ref:hear;
  restore.focus({preventScroll:true});
 };
 $("mr-prev").onclick=()=>{manualPause=false;jump(index-1);};
 $("mr-next").onclick=()=>{manualPause=false;jump(index+1);};
 followButton.onclick=()=>setFollow(!following);
 playBtn.onclick=()=>{
  if(audio&&!audio.paused&&!audio.error){pause();return;}
  if(!audio&&status.textContent===label.load){revision++;pause();return;}
  manualPause=false;
  if(!audio||audio.error){start(index);return;}
  reveal();
  requestPlay(audio);
 };
 bar.oninput=()=>{if(audio&&Number.isFinite(audio.duration)){seek(partStart+Number(bar.value)*partLength/1000);}};
 caption.onclick=e=>{
  if(!audio||e.target.dataset.at===undefined||!Number.isFinite(audio.duration))return;
  seek(partStart+(timings[Number(e.target.dataset.at)]||0)/1000);
 };
 function releaseScroll(e){
  if(enabled&&following&&e.target!==bar&&!grip.contains(e.target))setFollow(false);
 }
 document.addEventListener("wheel",releaseScroll,{passive:true});
 document.addEventListener("touchstart",e=>{
  const finger=e.touches[0];firstX=finger?.clientX||0;lastTouch=finger?.clientY||0;
  if(!enabled)return;
  touching=true;stopScroll();
 },{passive:true,capture:true});
 document.addEventListener("touchmove",e=>{
  const finger=e.touches[0];
  if(!finger)return;
  if(Math.abs(lastTouch-finger.clientY)>6||Math.abs(firstX-finger.clientX)>9)releaseScroll(e);
 },{passive:true,capture:true});
 function lift(e){if(!e.touches.length)touching=false;}
 document.addEventListener("touchend",lift,{passive:true,capture:true});
 document.addEventListener("touchcancel",lift,{passive:true,capture:true});
 reduceMotion.addEventListener("change",()=>{stopScroll();layoutWords()});
 $("calmMode").addEventListener("change",()=>{stopScroll();layoutWords()});
 document.addEventListener("keydown",e=>{
  if(!enabled)return;
  if(e.key==="Escape"&&!e.defaultPrevented)close();
  if(["PageUp","PageDown","Home","End"].includes(e.key))releaseScroll(e);
 });
 document.addEventListener("visibilitychange",()=>{
  if(!enabled)return;
  touching=false;
  if(document.hidden){bookmark(true);stopScroll();clearTimeout(timer);if(!on("backgroundPlay")&&(audio&&!audio.paused||status.textContent===label.load))pause();}
  else{tick();position();layoutWords();reveal();}
 });

 // Only hand-authored, local lesson keys may start audio. Never send learners' text to a service.
 function detailKey(el){
  if(el.dataset.voiceTopic)return el.dataset.voiceTopic;
  if(el.dataset.device!==undefined)return "device"+el.dataset.device;
  if(el.closest("#practice .coach"))return "pubWhy"+(training.at+1);
  if(el.closest("#course .coach")){
   const i=all("#course .coach details").indexOf(el);
   return i<2?(i?"jHelp":"jWhy")+window.journey.step():"sources";
  }
  if(el.closest("#real"))return ["wrongPath","noPages","noStyle"][all("#real details").indexOf(el)];
  if(el.closest("#jPreview,.jWork"))return "jWhy5";
  if(el.closest("#preferences"))return "audioBackup";
  if(el.id==="trainingSet")return "mkEdit";
  if(el.closest("#maker"))return el===all("#maker .guideRefs")[0]?"mkMatch":"mkGenerate";
  return "sources";
 }
 function enableButtons(){
  const add=(parent,make,desc)=>{
   if(!parent||q(".mrInline",parent))return;
   const btn=document.createElement("button");
   btn.className="mrInline";btn.type="button";
   btn.title=label.read;btn.setAttribute("aria-label",label.read+" · "+desc);
   btn.innerHTML=svg("audio");btn.onclick=()=>make(btn);parent.append(btn);
  };
  for(const el of all("#libGrid article")){
   const title=q("h2",el);
   add(q(".between",el),()=>{
    const cards=libEntries(),n=cards.findIndex(c=>c.el===el);
    if(!$("libMore").hidden)cards.push(entry("libMoreCue","#libMore"));
    launch(cards,Math.max(0,n),true);
   },title.textContent);
  }
  for(const el of all("#real .how li")){
   add(el,()=>{
    const items=list();launch(items,items.findIndex(item=>item.el===el),true);
   },q("h3",el).textContent);
  }
  add(q(".cost-total"),()=>launch(price(),0,true),q("#cost-title").textContent);
  add(q("#home .guidance"),()=>launch([entry("homeNext","#suggest")],0,true),q("#home .guidance h2").textContent);
 }
 if(document.readyState!=="complete")document.addEventListener("DOMContentLoaded",enableButtons,{once:true});else enableButtons();
 function showMatches(added=false){
  if(!enabled||manualPause||!on("autoReact"))return;
  if(activeView==="guide"){launch(terms());return;}
  if(activeView!=="library")return;
  const items=libEntries();
  if(!items.length){feedback("noResults","#libStatus");return;}
  const offset=added?Math.max(0,items.findIndex(i=>i.el.contains(document.activeElement))):0;
  if(!$("libMore").hidden)items.push(entry("libMoreCue","#libMore"));
  launch(items,offset);
 }
 function afterQuestion(){
  if(!enabled||manualPause||activeView!=="quiz"||!on("autoReact"))return;
  launch(quizEntries());
 }
 function priceNow(){
  if(!enabled||manualPause||!on("autoReact"))return;
  clearTimeout(scrollDelay);
  scrollDelay=setTimeout(()=>{
   if(enabled&&!manualPause&&activeView==="budget")launch(price());
  },370);
 }
 document.addEventListener("input",e=>{
  if(!enabled||manualPause||!on("autoReact"))return;
  const el=e.target;
  if(el.id==="libQuery"||el.id==="search"){
   clearTimeout(scrollDelay);scrollDelay=setTimeout(()=>showMatches(),600);
  }
  if(el.closest("#costs"))priceNow();
 });
 document.addEventListener("change",e=>{
  if(!enabled||manualPause||!on("autoReact"))return;
  const el=e.target;
  if(el.matches("#jPreview input[type=checkbox]")){
   feedback(q("#jProof b")?"listPassed":"ticked","#jProof");
  }
  if(el.id==="jRemember")feedback("draft",".jKeep");
  if(activeView==="preferences"&&el.matches("#autoPlay,#touchNext,#calmMode"))feedback("uiMotion","#motionPanel");
  if(activeView==="preferences"&&el.matches("#followRead,#textCue"))feedback("followHelp","#readerPrefs");
  if(el.matches(".platform-step input"))feedback(list()[1+all(".platform-step input").indexOf(el)].id,el.closest("label"));
 });
 document.addEventListener("submit",e=>{
  if(!enabled||manualPause||!on("autoReact"))return;
  const el=e.target;
  if(el.id==="questionForm")launch([helperEntry()]);
  if(el.id==="teachBot"){
   const saved=!$("botQuestion").value&&!$("botReply").value&&document.activeElement===$("probe");
   feedback(saved?"mkSaved":"mkError","#botHint");
  }
  if(el.id==="probeForm")feedback($("reply").dataset.matched==="true"?"mkMatch":"mkUnknown","#reply");
  if(el.closest("#jPreview"))feedback(q("#jProof b")?"listPassed":$("taskEntry").value.trim()||!q("#jPreview li")?"journey5":"added","#jProof");
 });
 document.addEventListener("click",e=>{
  if(!enabled||manualPause||!on("autoReact")||speech.contains(e.target))return;
  const el=e.target.closest("button,summary,a");
  if(!el||el.closest(".mrInline,#hearMark,#mlShelf,#aiFinder")||el.matches("[data-tool],[data-platform]"))return;
  if(el.matches("summary")){
   const d=el.parentElement;
   setTimeout(()=>{if(d.open&&d.isConnected&&!d.closest("[hidden]"))feedback(detailKey(d),d);},0);
   return;
  }
  const key=el.id;
  if(el.matches("[aria-controls=newHomeBody],[aria-controls=newDeviceBody]")&&el.getAttribute("aria-expanded")==="true"){
   launch([entry("toolIntro",el),entry("toolCost",el)]);return;
  }
  if(el.matches("[data-query]")&&activeView==="helper"){launch([helperEntry()]);return;}
  if(activeView==="quiz"&&(el.matches(".option")||["next","restart","retry"].includes(key))){afterQuestion();return;}
  if(activeView==="library"&&(el.matches("[data-filter]")||["libMore","libClear"].includes(key))){showMatches(key==="libMore");return;}
  if(activeView==="publish"){
   if($("coachError")?.textContent)feedback($("coachError").dataset.narrate,"#coachError");
   return;
  }
  if(activeView==="journey"){
   if(el.matches("[data-choose]"))feedback(el.dataset.choose==="test"?"planGood":"planBad","#jAnswer");
   else if(el.matches("[data-example]"))feedback("ideaFields","#jName");
   else if(key==="jNext"||el.matches("[data-jump]")){
    if($("jWarning")?.textContent){
     const prompt={jUser:"repoUser",jRepo:"repoNameTip",jPlan:"needPlan"};
     feedback(prompt[document.activeElement.id]||"ideaFields",document.activeElement);
    }
   }else if(key==="jVerify"){
    const id=$("jSource").value!=="branch"?"pageSource":$("jBranch").value!=="main"?"pageBranch":$("jFolder").value!=="/(root)"?"pageRoot":"pagesGood";
    feedback(id,"#jAnswer");
   }else if(key==="jCodeURL"||key==="jLiveURL")feedback(key==="jCodeURL"?"badLink":"goodLink","#jAnswer");
   else if(key==="jCheckURL")feedback($("jVisitor").hidden?"checkLink":"validLink","#jReport");
   else if(key==="jNotes")feedback("draft",".jKeep");
   else if(key==="jDownload")feedback("gotApp","#jSaved");
   else if(el.closest("#jPreview li")||el.dataset.remove)feedback(q("#jProof b")?"listPassed":"removed","#jProof");
   return;
  }
  if(activeView==="ai"){
   if(el.closest("#aiQuiz"))feedback($("aiFeedback").classList.contains("aiRetry")?"aiRetry":"aiCorrect","#aiFeedback");
   if(key==="aiTry"&&!$("aiReply").hidden)feedback(toolKey()+"Reply","#aiReply");
  }
  if(activeView==="branch"&&["branchAction","retryBranch"].includes(key)){
   if($("branchError").textContent)feedback("branchError","#branchError");else launch(list());
  }
  if(activeView==="edit"&&["idea","commit","preview","back","again"].includes(key)){
   if($("editError").textContent)feedback(({idea:"editDraft",commit:"editMessage"})[key]||"editGoal","#editError");else launch(list());
  }
  if(activeView==="markdown"){
   if(key==="checkMd")feedback(!q("#rendered h3")?"mdHeading":!q("#rendered .checked")?"mdTask":"mdDone","#mdFeedback");
   if(key==="mdHint")feedback("mdTask","#mdFeedback");
   if(key==="getMd"&&!$("md").value.trim())feedback("mdEmpty","#mdFeedback");
  }
  if(activeView==="lab"){
   if(key==="viewSource"&&!$("source").hidden)feedback("labSource","#source");
   if(key==="download")feedback(!$("cardName").value.trim()||!$("cardText").value.trim()?"labMissing":$("labNext").hidden?"labExample":"labDone","#labTip");
  }
  if(activeView==="build"){
   if(key==="giveExample")feedback("mkExample","#botHint");
   if(key==="downloadBot")feedback($("saveHint").dataset.exported==="yes"?"mkDownload":"mkSaveError","#saveHint");
   if(el.closest("#queries"))feedback($("reply").dataset.matched==="true"?"mkMatch":"mkUnknown","#reply");
  }
  if(activeView==="budget"&&key==="cost-reset")priceNow();
  if(el.closest("#home .slideControls")&&key!=="slidePlay"){
   const k=q("#home .hero").dataset.slide;
   feedback(["home","lab","branch","build"][Number(k)-1],"#home .hero");
  }
 });
 document.addEventListener("click",e=>{
  // Remember the origin before the form re-renders or removes its rows.
  const btn=e.target.closest("#jPreview li button");
  if(btn&&enabled)btn.dataset.remove="1";
 },true);
 window.markTools.changed=()=>{if(enabled&&readView.startsWith("tools"))close();};
 window.markTools.lesson=(items=window.markTools.entries())=>launch(items.map(([id,el])=>({...entry(id,el),lesson:true})),0,true);
 window.markTools.play=(id,el)=>launch([entry(id,el)],0,true);
 window.markClipFeedback=feedback;
 return {close,feedback,setSpeed,changeLanguage,refresh,quiet};
};

