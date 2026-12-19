"use strict";
(()=>{
  const flag=(code,content)=>`<svg class="flag" aria-hidden="true" viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg" data-country="${code}">${content}</svg>`;
 const star='<path d="M0-5 1.123-1.545 4.755-1.545 1.817.59 2.94 4.045 0 1.91-2.94 4.045-1.817.59-4.755-1.545-1.123-1.545Z"/>';
 const flags={
 ar:flag("SY",'<path fill="#007a3d" d="M0 0h60v14H0z"/><path fill="#fff" d="M0 13.33h60v13.34H0z"/><path fill="#111" d="M0 26.67h60V40H0z"/>'+[15,30,45].map(x=>`<g fill="#ce1126" transform="translate(${x} 20)">${star}</g>`).join("")),
 tr:flag("TR",'<path fill="#e30a17" d="M0 0h60v40H0z"/><circle cx="21" cy="20" r="10" fill="white"/><circle cx="23.5" cy="20" r="8" fill="#e30a17"/><g fill="white" transform="translate(34.5 20) rotate(-18)">'+star+'</g>'),
 en:flag("GB",'<path fill="#012169" d="M0 0h60v40H0z"/><path stroke="#fff" stroke-width="8" d="M0 0l60 40M60 0 0 40"/><path stroke="#c8102e" stroke-width="3" d="M0 0l60 40M60 0 0 40"/><path stroke="#fff" stroke-width="13" d="M30 0v40M0 20h60"/><path stroke="#c8102e" stroke-width="8" d="M30 0v40M0 20h60"/>')
 };
 const langs={ar:"العربية",tr:"Türkçe",en:"English"};

 const $=id=>document.getElementById(id),root=document.documentElement,lang=root.lang;
 const mq=matchMedia("(prefers-reduced-motion: reduce)"),scheme=matchMedia("(prefers-color-scheme: dark)");
 const pref=(key)=>{try{return localStorage.getItem(key)}catch{return null}};
 const store=(key,v)=>{try{localStorage.setItem(key,v)}catch{/* Use session only. */}};
 const dark=()=>{
  const active=(pref("ml.course.theme")|| (scheme.matches?"dark":"light"))==="dark";
  root.classList.toggle("dark",active);
  $("theme").setAttribute("aria-pressed",String(active));
  document.querySelector('meta[name="theme-color"]').content=active?"#141211":"#ffffff";
 };
 dark();scheme.addEventListener?.("change",dark);
 $("theme").onclick=()=>{store("ml.course.theme",root.classList.contains("dark")?"light":"dark");dark()};
 const list=$("langs"),button=$("lang");
 button.insertAdjacentHTML("afterbegin",flags[lang]);
 for(const a of list.children)a.insertAdjacentHTML("afterbegin",flags[a.lang]);
 const language=open=>{list.hidden=!open;button.setAttribute("aria-expanded",String(open))};
 button.onclick=()=>language(list.hidden);
 document.addEventListener("click",e=>{if(!button.contains(e.target)&&!list.contains(e.target))language(false)});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!list.hidden){language(false);button.focus()}});
 document.addEventListener("focusin",e=>{if(!button.contains(e.target)&&!list.contains(e.target))language(false)});
 const url=document.querySelector('link[rel="canonical"]').href;
 const data={url,title:document.title};
 let messageTimer;
 const copy=async()=>{
  const note=$("status");clearTimeout(messageTimer);
  try{await navigator.clipboard.writeText(url);note.textContent=note.dataset.done}
  catch{note.textContent=url}
  note.hidden=false;messageTimer=setTimeout(()=>{note.hidden=true},4200);
 };
 $("copy").onclick=copy;
 for(const b of document.querySelectorAll("[data-send]"))b.onclick=async()=>{
  if(navigator.share){try{await navigator.share(data);return}catch(e){if(e.name==="AbortError")return}}
  await copy()
 };
 const qr=$("qr"),zoom=$("zoom");
 if(window.qrcode){
  const code=window.qrcode(0,"M");code.addData(url,"Byte");code.make();
  const n=code.getModuleCount(),canvas=qr.firstElementChild,ctx=canvas.getContext("2d"),s=10;
  canvas.width=canvas.height=(n+8)*s;
  ctx.fillStyle="#fff";ctx.fillRect(0,0,canvas.width,canvas.height);
  for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(code.isDark(y,x)){
   ctx.fillStyle=(x<7&&y<7||x>=n-7&&y<7||x<7&&y>=n-7)?"#713f2d":"#251d1c";ctx.fillRect((x+4)*s,(y+4)*s,s,s);
  }
  qr.onclick=zoom.onclick=()=>{
   const big=qr.parentElement.classList.toggle("big");
   qr.setAttribute("aria-expanded",String(big));
   zoom.lastElementChild.textContent=big?zoom.dataset.big:zoom.dataset.small;
   if(big)qr.scrollIntoView({block:"center"});
  };
 }else{qr.hidden=true;zoom.hidden=true}
 const nav=[...document.querySelectorAll("nav a")];
 const mark=()=>{let k=0;for(const [i,a] of nav.entries())if($(a.hash.slice(1)).getBoundingClientRect().top<=innerHeight*.45)k=i;
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)k=nav.length-1;
 nav.forEach((a,i)=>{if(i===k)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})};
 let frame=0;
 addEventListener("scroll",()=>{if(!frame)frame=requestAnimationFrame(()=>{frame=0;mark()})},{passive:true});
 mark();addEventListener("resize",mark);
 const steps=[...document.querySelectorAll("[data-step]")],phrases=JSON.parse($("phrases").textContent),stage=document.querySelector(".stage"),motion=$("motion");
 let idx=0,timer,animation,paused=(pref("ml.course.motion")||(pref("mark.calmMode")==="yes"?"off":"on"))==="off",inView=true;
 function change(i,manual=true){
  window.markMotion?.story(manual);
  idx=i;steps.forEach((s,j)=>s.setAttribute("aria-pressed",String(j===i)));
  $("phrase").textContent=phrases[i];animation?.cancel?.();
  if(!mq.matches&&!paused&&window.Motion?.animate)animation=window.Motion.animate($("phrase"),{y:[7,0]},{duration:.24});
 }
 function resume(){
  clearInterval(timer);const stopped=paused||mq.matches;
  root.classList.toggle("paused",stopped);
  root.classList.toggle("stageSleeping",!inView||document.hidden);
  if(stopped||document.hidden){animation?.cancel?.();window.markMotion?.cancel()}
  motion.hidden=mq.matches;
  motion.title=stopped?motion.dataset.start:motion.dataset.stop;
  motion.setAttribute("aria-label",motion.title);
  if(!stopped&&inView&&!document.hidden&&$("hello").paused)timer=setInterval(()=>change((idx+1)%steps.length,false),5600)
 }
 $("hello").addEventListener("play",resume);$("hello").addEventListener("pause",resume);
 motion.onclick=()=>{paused=!paused;store("ml.course.motion",paused?"off":"on");resume()};
 steps.forEach((b,i)=>b.onclick=()=>{change(i);resume()});
 let x=0,y=0,swiping=false;
 stage.addEventListener("touchstart",e=>{
  swiping=e.touches.length===1;
  if(swiping){x=e.touches[0].clientX;y=e.touches[0].clientY}
 },{passive:true});
 stage.addEventListener("touchcancel",()=>{swiping=false},{passive:true});
 stage.addEventListener("touchend",e=>{
  if(!swiping||e.touches.length)return;
  swiping=false;
  const dx=e.changedTouches[0].clientX-x;
  if(Math.abs(dx)>55&&Math.abs(e.changedTouches[0].clientY-y)<40){change((idx+steps.length+(dx>0?1:-1)*(lang==="ar"?1:-1))%steps.length);resume()}
 },{passive:true});
 if("IntersectionObserver" in window)new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;resume()}).observe(stage);
 mq.addEventListener?.("change",resume);document.addEventListener("visibilitychange",resume);resume();
 for(const el of document.querySelectorAll("details"))el.addEventListener("toggle",()=>{if(el.open)for(const d of document.querySelectorAll("details[open]"))if(d!==el)d.open=false});
 function installed(){
  document.querySelector(".install").hidden=Boolean(navigator.standalone||matchMedia("(display-mode:standalone)").matches||pref("marklearn.install.v1"));
 }
 addEventListener("storage",e=>{if(!e.key||e.key==="marklearn.install.v1")installed()});
 for(const a of list.children)a.addEventListener("click",()=>{
  const here=nav.find(n=>n.hasAttribute("aria-current"));
  if(here)a.hash=here.hash;
 });
 addEventListener("pageshow",installed);installed();
})();
/* Sample */
(()=>{
 const b=document.getElementById("listenSample"),a=document.getElementById("hello"),words=document.getElementById("greeting");
 const active=on=>{b.setAttribute("aria-pressed",String(on));words.hidden=!on};
 b.onclick=async()=>{
  if(!a.paused){a.pause();return}
  try{await a.play()}catch{active(false);words.hidden=false}
 };
 a.onplay=()=>active(true);
 a.onpause=a.onended=()=>active(false);
 addEventListener("pagehide",()=>a.pause());
})();