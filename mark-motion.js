"use strict";
(() => {
  const root = document.documentElement;
  // WebKit may ignore viewport scale limits. Never intercept ordinary scroll or tap.
  if ("ongesturestart" in window || "GestureEvent" in window) {
    const keepScale = event => { if (event.cancelable) event.preventDefault(); };
    for (const name of ["gesturestart","gesturechange"]) {
      document.addEventListener(name,keepScale,{capture:true,passive:false});
    }
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const one = (s, scope=document) => scope.querySelector(s);
  const awake = () => !document.hidden && !reduced.matches && !root.matches(".calm,.paused");
  const playing = new Map();
  // Keep input, focus and history independent of animation completion.
  function play(el, frames, duration, delay=0) {
    if (!el?.animate || !awake()) return;
    playing.get(el)?.cancel();
    const job=el.animate(frames,{duration,delay,easing:"cubic-bezier(.21,.72,.32,1)",fill:"backwards"});
    playing.set(el,job);
    job.onfinish=job.oncancel=()=>{if(playing.get(el)===job)playing.delete(el)};
  }
  function cancel(){
    for(const job of playing.values()) job.cancel();
    playing.clear();
  }
  const face = one(".stage .illustration .markFace");
  const header = one("header .brand .markFace");
  function react(svg, wink=false) {
    if(!awake() || !svg || svg.closest("[hidden]")) return;
    play(svg,[{rotate:"0deg"},{rotate:"-7deg",offset:.35},{rotate:"3deg",offset:.7},{rotate:"0deg"}],460);
    play(one(".mkBrow path",svg),{translate:["0 0","0 -3px","0 0"]},460);
    if(!wink) return;
    const eyes=one(".eyeMarks",svg);
    if(!eyes) return;
    if(!one(".markWink",svg)) eyes.insertAdjacentHTML("afterend",'<path class="markWink" d="M20.8 42.8Q27.3 35.5 35.7 42"/>');
    for(const part of eyes.querySelectorAll("g>:first-child")){
      play(part,{transform:["scaleY(1)","scaleY(.02)","scaleY(.02)","scaleY(1)"],offset:[0,.23,.64,1]},510);
    }
    play(one(".markWink",svg),{opacity:[0,1,1,0],offset:[0,.22,.58,1]},510);
  }
  const lift=(node,delay=0)=>play(node,{translate:["0 7px","0 0"]},270,delay);
  let last="";
  function visit(view){
    const page=document.getElementById(view);
    if(!page) return;
    const key=view+location.hash;
    if(last===key)return;
    const changed=last.split("#")[0]!==view;
    last=key;
    cancel();
    if(!awake())return;
    const speaker=one("#hearMark .markFace");
    if(changed) {
      lift(one("#sectionName"));
      react(speaker&&!speaker.closest("[hidden]")?speaker:header,true);
    }
    // Replaced lesson content is committed by the router in this same task.
    requestAnimationFrame(()=>{
      if(last!==key||page.hidden||!awake())return;
      if(view==="home"){
        play(speaker,{translate:["12px 0","-1px 0","0 0"]},460);
        lift(one("#startJourney",page),60);
        return;
      }
      const title=one(".subhead, h1, .prefMenu",page);
      if(changed) lift(title);
      const body=one(".prefGroup:not([hidden]),.jGoal,.coach,.box,.toolFilters,.helperIntro,.card,.wizard,.learnArea,.learnFind,.labInput",page);
      if(body && !body.contains(title)) lift(body,changed?58:0);
      else if(!changed) lift(title);
      if(view==="helper")react(one("#helperTitle .markFace"));
    });
  }
  function visibility(){
    root.classList.toggle("markAway",document.hidden);
    if(!awake())cancel();
  }
  document.addEventListener("visibilitychange",visibility);
  reduced.addEventListener?.("change",visibility);
  document.addEventListener("change",event=>{if(event.target.id==="calmMode")visibility()});
  window.markMotion={visit,cancel,story:(manual)=>react(face||one("#hearMark .markFace"),manual)};
  const appPage=one(".view:not([hidden])");
  if(appPage)requestAnimationFrame(()=>{if(!appPage.hidden)visit(appPage.id)});
  document.addEventListener("click",event=>{
    const button=event.target.closest("a.brand,#hearMark,#ask,.commands .ask,#mr-play");
    if(button)react(one(".markFace",button),true);
  });
  if(!face)return;
  const stage=face.closest(".stage"),art=face.closest(".art");
  const actor=document.createElement("button");
  actor.className="markActor";
  actor.type="button";
  actor.setAttribute("aria-label",({ar:"المحطة التالية مع مارك",tr:"Mark ile sonraki adım",en:"Next step with Mark"})[root.lang]);
  actor.setAttribute("aria-controls","phrase");
  actor.innerHTML='<span class="markStride"><span class="markBounce"></span></span>';
  for(const item of art.querySelectorAll("i,.hat"))item.setAttribute("aria-hidden","true");
  art.removeAttribute("aria-hidden");
  face.before(actor);
  one(".markBounce",actor).append(face);
  actor.onclick=()=>{
    const next=one("[data-step][aria-pressed=true]",stage)?.nextElementSibling;
    (next||one("[data-step]",stage)).click();
  };
  let frame=0;
  stage.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse"||frame||!awake())return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      const box=actor.getBoundingClientRect();
      const limit=x=>Math.max(-1,Math.min(1,x));
      const x=limit((e.clientX-box.left-box.width*.5)/170);
      const y=limit((e.clientY-box.top-box.height*.5)/170);
      actor.style.setProperty("--lookX",(2.45*x).toFixed(1)+"px");
      actor.style.setProperty("--lookY",(1.55*y).toFixed(1)+"px");
    });
  },{passive:true});
  stage.addEventListener("pointerleave",()=>{
    window.cancelAnimationFrame(frame);frame=0;
    actor.style.removeProperty("--lookX");actor.style.removeProperty("--lookY");
  });
  const sample=one("#hello");
  for(const event of ["playing","pause","waiting","ended","error"])sample.addEventListener(event,()=>{
    document.body.classList.toggle("isVoicing",event==="playing");
    if(event==="playing")react(face,true);
  });
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.isIntersecting){
        const panel=entry.target;
        observer.unobserve(panel);
        lift(one("h2",panel));
        panel.querySelectorAll(".card").forEach((card,i)=>lift(card,Math.min(175,40+i*45)));
      }
    },{rootMargin:"0px 0px -5% 0px"});
    document.querySelectorAll(".panel").forEach(el=>observer.observe(el));
  }
  document.querySelectorAll("nav a").forEach(link=>link.addEventListener("click",()=>{
    react(header,true);
    if(link.hash==="#overview")react(face,true);
  }));
  document.querySelectorAll("details").forEach(item=>item.addEventListener("toggle",()=>{
    if(item.open)lift(item.querySelector("p"));
  }));
})();
