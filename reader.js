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
  ["textCue",t("تمييز الكلمات المسموعة","Highlight spoken words","Sözcükleri vurgula")]
 ];
 $("readerPrefs").innerHTML=`<h3>${label.mode}</h3>${options.map(([key,text])=>`<label class="autoSetting"><input id="${key}" type="checkbox">${text}</label>`).join("")}<p class="note">${t("شغّل «اسمع مارك» مرة واحدة. يتوقّف عند دورك، ويتابع بعد اختيارك. مرّر بيدك لتستوقف حركة الصفحة.","Start Listen once. I’ll wait for your answer, then continue. Scroll by hand to take over.","Dinle’ye bir kez dokun. Yanıtını bekler, ardından devam ederim. Elle kaydırınca sayfa takibi durur.")}</p>`;
 const on=id=>$(id).checked;
 for(const [id] of options){
  $(id).checked=pref(id,"on")==="on";
  $(id).onchange=()=>{
   remember(id,on(id)?"on":"off");
   if(id==="followRead")setFollow(on(id));
   if(id==="textCue")speech.classList.toggle("noWord",!on(id));
   if(id==="autoReact"&&enabled&&!on(id))pause();
  };
 }
 speech.className="mrDock";
 speech.setAttribute("role","region");
 speech.setAttribute("aria-label",label.name);
 speech.innerHTML=`<div class="mrBody">
 <div class="mrBar"><div class="mrIdentity">${q(".brand svg").outerHTML}<b>${label.mark}</b><bdi id="mr-count" dir="ltr"></bdi></div>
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
 let lastTouch=0,folded=false,editing=false;
 const fold=$("mr-compact");
 const keyboardInput=el=>el?.matches?.("textarea:not([readonly]),[contenteditable=true],input:not([type=range],[type=checkbox],[type=radio],[type=file],[readonly])");
 function mini(){
  const collapsed=folded||editing;
  speech.classList.toggle("mrMini",collapsed);
  const title=collapsed?"expand":"compact";
  fold.title=label[title];fold.setAttribute("aria-label",label[title]);
  fold.setAttribute("aria-expanded",String(!collapsed));fold.innerHTML=svg(title);
  speech.style.setProperty("--keyboard",Math.max(0,editing&&window.visualViewport?window.innerHeight-window.visualViewport.height-window.visualViewport.offsetTop:0)+"px");
  if(enabled)frame();
 }
 fold.onclick=()=>{folded=!speech.classList.contains("mrMini");editing=false;mini();};
 function screenChange(){
  if(!enabled)return;
  const input=document.activeElement;
  const typing=!!keyboardInput(input)&&(window.innerWidth<760||window.innerHeight<560);
  if(editing!==typing||typing){editing=typing;mini();}
  if(!typing||!following||!input.closest(".view"))return;
  const rect=input.getBoundingClientRect(),bottom=speech.getBoundingClientRect().top-8;
  if(rect.bottom>bottom&&rect.top>q("header").offsetHeight)window.scrollBy({top:Math.min(rect.bottom-bottom,rect.top-q("header").offsetHeight-6),behavior:"instant"});
 }
 document.addEventListener("focusin",screenChange);
 document.addEventListener("focusout",()=>{if(editing)window.requestAnimationFrame(screenChange);});
 window.visualViewport?.addEventListener("resize",screenChange);
 window.addEventListener("resize",screenChange);
 const frame=()=>{
  const h=speech.hidden?0:Math.ceil(speech.getBoundingClientRect().height)+18;
  document.documentElement.style.setProperty("--mark-room",h+"px");
 };
 if(window.ResizeObserver)new window.ResizeObserver(frame).observe(speech);
 const entry=(id,el,parts=[])=>({id,el,parts});
 const activeTool=()=>q("[data-tool][aria-pressed=true]")?.dataset.tool||"chatgpt";
 const toolKey=()=>({chatgpt:"aiChatgpt",codex:"aiCodex",claude:"aiClaude"})[activeTool()];
 const appPlatform=()=>q("[data-platform][aria-pressed=true]")?.dataset.platform||"web";
 const libEntries=()=>all("#libGrid article:not([hidden])").map(el=>entry("lib"+(1+Number(q("h2",el).id.slice(8))),el));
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
   case "install":return [E("install","#install h1"),...all("#install details[open]").map(el=>E("device"+el.dataset.device,el))];
   case "preferences":return [E("preferences","#voiceName"),E("followHelp","#readerPrefs"),E("saveAudio","#packStatus"),E("audioBackup",".prefGroup details"),E("uiTheme","#languagesPanel"),E("uiMotion","#calmMode"),E("uiPrivacy","#deviceSettings")];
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
 function setFollow(value){
  following=value;followButton.setAttribute("aria-pressed",String(value));
  followButton.title=label.following;
  followButton.setAttribute("aria-label",label.following);
  if(value&&enabled)reveal();
 }
 function reveal(){
  if(!following||!activeNode?.isConnected||document.hidden||manualPause)return;
  if(keyboardInput(document.activeElement))return;
  const r=activeNode.getBoundingClientRect();
  const top=q("header").getBoundingClientRect().height+14;
  const end=speech.getBoundingClientRect().top-14;
  if(end<=top)return;
  const behavior=calm()?"instant":"smooth";
  if(activeNode.matches("#test h2,#test .option")){
   const group=$("test").getBoundingClientRect();
   if(group.height<=end-top){
    if(group.top<top||group.bottom>end)window.scrollBy({top:group.top-top-4,behavior});
    return;
   }
  }
  if(r.top<top||r.bottom>end){
   const offset=r.top-top-Math.max(0,(end-top-r.height)*.35);
   if(Math.abs(offset)>5)window.scrollBy({top:offset,behavior});
  }
  if(r.left<0||r.right>document.documentElement.clientWidth)activeNode.scrollIntoView({inline:"center",block:"nearest",behavior});
 }
 function light(ref){
  const el=typeof ref==="string"?q(ref):ref;
  if(el===activeNode||!el?.isConnected||!el.getClientRects().length)return;
  activeNode?.classList.remove("mrCurrent");
  activeNode=el;el.classList.add("mrCurrent");
  reveal();
 }
 function detach(){
  clearTimeout(timer);
  if(audio){
   const a=audio;audio=null;
   a.onplaying=a.ontimeupdate=a.onpause=a.onseeked=a.onratechange=a.onended=a.onerror=null;
   dispose(a);a.remove();
  }
  document.body.classList.remove("isVoicing");
  activeNode?.classList.remove("mrCurrent");activeNode=null;
 }
 function close(){
  revision++;serial++;clearTimeout(viewTask);clearTimeout(scrollDelay);
  detach();enabled=false;manualPause=false;folded=false;editing=false;speech.hidden=true;session=[];
  hear.setAttribute("aria-expanded","false");hear.lastElementChild.textContent=listen;
  document.body.classList.remove(enabledClass);
  caption.replaceChildren();frame();window.scheduleSlides?.();
 }
 function pause(){
  manualPause=true;audio?.pause();setPlay("play");status.textContent=label.pause;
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
  caption.append(fragment);caption.scrollTop=0;highlight=-1;
 }
 function paintWord(at){
  if(at===highlight||!words[at])return;
  if(words[highlight])words[highlight].classList.remove("mrActive");
  highlight=at;
  const word=words[at];
  word.classList.add("mrActive");
  const h=caption.clientHeight;
  if(word.offsetTop-caption.scrollTop<0||word.offsetTop+word.offsetHeight-caption.scrollTop>h){
   caption.scrollTop=Math.max(0,word.offsetTop);
  }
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
  if(!audio||!Number.isFinite(audio.duration)||!audio.duration||document.hidden)return;
  const now=audio.currentTime*1000;
  const progress=Math.round(now/audio.duration);
  bar.value=progress;bar.style.setProperty("--position",(progress/10)+"%");
  $("mr-time").textContent=clock(now/1000);
  bar.setAttribute("aria-valuetext",clock(now/1000)+" / "+clock(audio.duration));
  let at=0;
  if(timings.length){
   while(at+1<timings.length&&timings[at+1]<=now+38)at++;
  }else at=Math.min(words.length-1,Math.floor(progress*words.length/1000));
  paintWord(at);
  if(!audio.paused&&timings[at+1])timer=setTimeout(tick,Math.max(25,(timings[at+1]-now-32)/audio.playbackRate));
 }
 function fail(message=label.failed){
  clearTimeout(timer);setPlay("play");status.textContent=message;
  speech.classList.add("mrError");
  document.body.classList.remove("isVoicing");
 }
 function requestPlay(a){
  manualPause=false;
  const run=revision;
  a.play().catch(error=>{
   if(run!==revision||a!==audio||manualPause)return;
   if(error.name==="NotSupportedError"||a.error?.code===4){fail(label.unsupported);return;}
   status.textContent=label.blocked;setPlay("play");
  });
 }
 async function start(n){
  if(!enabled||!session[n])return;
  const run=++revision;
  detach();index=n;speech.classList.remove("mrError");
  const item=session[n],loc=lang();
  const pack=window.markBundles[loc];
  const text=window.markTexts[loc][item.id];
  speech.dataset.track=item.id;
  $("mr-prev").disabled=n===0;
  $("mr-next").disabled=n+1>=session.length;
  $("mr-count").textContent=(n+1)+" / "+session.length;
  status.textContent=label.load;setPlay(manualPause?"play":"pause");
  bar.value=0;bar.disabled=true;bar.style.setProperty("--position","0%");$("mr-time").textContent="0:00";
  if(!text){fail();return;}
  timings=pack.index[item.id][3];
  showText(text);frame();light(item.el);
  const prevFocus=activeNode;
  window.requestAnimationFrame(()=>{if(run===revision&&prevFocus===activeNode)reveal();});
  try{
   const blob=await (item.pending||clip(loc,item.id));
   item.pending=null;
   if(run===revision){
    // Keep only one small clip ahead. Reuse it if the next button is pressed.
    const next=session[n+1];
    const sequential=on("autoParts")||/^(pricePoint|digit\d)$/.test(next?.id);
    if(next&&sequential&&!next.pending&&!navigator.connection?.saveData&&(!navigator.connection?.effectiveType?.includes("2g"))){
     next.pending=clip(loc,next.id).catch(()=>{next.pending=null;return null;});
    }
   }
   if(run!==revision||!enabled||loc!==lang())return;
   if(!blob){start(n);return;}
   const node=player;
   audio=node;
   node.src=URL.createObjectURL(blob);
   node.playbackRate=rate();node.setAttribute("aria-label",label.name);
   speech.append(node);
   node.onplaying=()=>{
    if(node!==audio||run!==revision)return;
    document.body.classList.add("isVoicing");setPlay("pause");
    status.textContent="";bar.disabled=false;tick();
   };
   node.onpause=()=>{
    if(node!==audio)return;
    document.body.classList.remove("isVoicing");clearTimeout(timer);
    setPlay("play");
   };
   node.onerror=()=>{if(run===revision)fail([3,4].includes(node.error?.code)?label.unsupported:label.failed);};
   node.ontimeupdate=node.onseeked=node.onratechange=tick;
   node.onended=()=>{
    if(run!==revision||node!==audio)return;
    document.body.classList.remove("isVoicing");
    tick();
    const pricePart=/^(?:priceDigits|digit\d|pricePoint)$/.test(item.id)&&/^(?:digit\d|pricePoint)$/.test(session[n+1]?.id);
    if(n+1<session.length&&(on("autoParts")||pricePart)&&!manualPause&&!document.hidden){
     start(n+1);
    }else{
     setPlay("restart");
     status.textContent=n+1<session.length?label.done:["journey","quiz","edit","publish","ai","lab","branch","markdown","build"].includes(activeView)?label.try:label.done;
    }
   };
   if(!manualPause)requestPlay(node);else status.textContent=label.pause;
  }catch{if(run===revision)fail();}
 }
 const player=document.createElement("audio");
 player.preload="auto";player.hidden=true;player.setAttribute("playsinline","");
 // Keep one media element across actions, particularly on touch browsers.
 function launch(items,n=0,user=false){
  if(!items?.length||(!user&&(!enabled||manualPause)))return;
  clearTimeout(scrollDelay);clearTimeout(viewTask);serial++;
  stopSample();
  if(!enabled){
   enabled=true;document.body.classList.add(enabledClass);
   window.scheduleSlides?.();setFollow(on("followRead"));
   speech.classList.toggle("noWord",!on("textCue"));
   hear.setAttribute("aria-expanded","true");
   hear.lastElementChild.textContent=label.stop;
  }
  speech.hidden=false;mini();screenChange();
  if(user)manualPause=false;
  session=items;readView=viewKey();
  start(n);
 }
 function feedback(id,target){
  if(enabled&&on("autoReact")&&!manualPause)launch([entry(id,target)]);
 }
 function changeLanguage(){
  if(enabled){session.forEach(item=>{item.pending=null;});start(index);}
 }
 function viewKey(){
  return [activeView,activeView==="journey"?window.journey.step():activeView==="publish"?training.at+"-"+training.sub:activeView==="ai"?activeTool():activeView==="platform"?appPlatform():""].join("/");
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
 $("mr-prev").onclick=()=>{manualPause=false;start(index-1);};
 $("mr-next").onclick=()=>{manualPause=false;start(index+1);};
 followButton.onclick=()=>setFollow(!following);
 playBtn.onclick=()=>{
  if(audio&&!audio.paused){pause();return;}
  if(!audio&&status.textContent===label.load){pause();return;}
  manualPause=false;
  if(!audio||audio.error){start(index);return;}
  if(audio.ended)audio.currentTime=0;
  requestPlay(audio);
 };
 bar.oninput=()=>{if(audio&&Number.isFinite(audio.duration)){audio.currentTime=Number(bar.value)*audio.duration/1000;tick();}};
 caption.onclick=e=>{
  if(!audio||e.target.dataset.at===undefined||!Number.isFinite(audio.duration))return;
  audio.currentTime=(timings[Number(e.target.dataset.at)]||0)/1000;tick();
 };
 function releaseScroll(e){
  if(enabled&&following&&e.target!==bar)setFollow(false);
 }
 document.addEventListener("wheel",releaseScroll,{passive:true});
 document.addEventListener("touchstart",e=>{lastTouch=e.touches[0]?.clientY||0;},{passive:true});
 document.addEventListener("touchmove",e=>{
  if(Math.abs(lastTouch-e.touches[0]?.clientY)>8)releaseScroll(e);
 },{passive:true});
 document.addEventListener("keydown",e=>{
  if(!enabled)return;
  if(e.key==="Escape"&&!e.defaultPrevented)close();
  if(["PageUp","PageDown","Home","End"].includes(e.key))releaseScroll(e);
 });
 document.addEventListener("visibilitychange",()=>{
  if(!enabled)return;
  if(document.hidden){if(audio&&!audio.paused||status.textContent===label.load)pause();}
  else tick();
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
  if(!el||el.closest(".mrInline,#hearMark")||el.matches("[data-tool],[data-platform]"))return;
  if(el.matches("summary")){
   const d=el.parentElement;
   setTimeout(()=>{if(d.open&&d.isConnected&&!d.closest("[hidden]"))feedback(detailKey(d),d);},0);
   return;
  }
  const key=el.id;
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
 window.markClipFeedback=feedback;
 return {close,feedback,setSpeed,changeLanguage,refresh};
};
