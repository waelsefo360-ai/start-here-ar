(() => {
  const hero = document.querySelector("#home .hero");
  if (!hero || hero.dataset.slide) return;
  const panels = [hero.querySelector(".welcome")];
  const artwork = [hero.querySelector(".art")];
  const slides = [
    {
      id:"lab", symbol:"code", tag:"مختبر الصفحات", title:"صمّم بطاقة لهوايتك",
      detail:"اكتب عنوانًا واختر لونًا. شاهد النتيجة فورًا، ثم نزّل بطاقتك وافتحها في المتصفح.",
      action:"صمّم بطاقتي", more:"real", link:"خطوات نشر الصفحة",
      drawing:`
        <rect x="112" y="45" width="244" height="218" rx="22" fill="#102246"/>
        <rect x="103" y="35" width="244" height="218" rx="22" fill="#fcfdff"/>
        <rect x="123" y="55" width="204" height="111" rx="12" fill="#c3d5ff"/>
        <circle cx="270" cy="90" r="19" fill="#ffd48b"/>
        <path d="M123 142q54-81 119-11t85-5v28q0 12-12 12H135q-12 0-12-12Z" fill="#9bb8fd"/>
        <path d="M197 166q56-77 130-43v31q0 12-12 12Z" fill="#5878dd"/>
        <path d="M151 191h143M187 210h107" stroke-width="7"/>
        <rect x="50" y="201" width="133" height="56" rx="28" fill="#102246"/>
        <rect x="45" y="195" width="133" height="56" rx="28" fill="#edf3ff"/>
        <circle cx="75" cy="223" r="12" fill="#ffd48b"/>
        <circle cx="111" cy="223" r="12" fill="#9bb8fd"/>
        <circle cx="147" cy="223" r="12" fill="#fa9e76"/>
        <path d="m313 179 51-104q8-16 24-8t8 24l-51 104-32 25Z" fill="#ffd48b"/>
        <path d="m313 179 32 16-32 25Z" fill="#fcfdff"/>
        <path d="m313 202 13 7-13 11Z" fill="#102246"/>
        <path d="m359 85 32 16m-62 86 46-94"/>
        <path d="m359 85 5-10q8-16 24-8t8 24l-5 10Z" fill="#fa9e76"/>
        <path d="m74 106-23-5m33-13L70 69m-3 56-11 7" stroke="#9bb8fd"/>`
    },
    {
      id:"branch", symbol:"branch", tag:"تجربة الفروع", title:"جرّب فكرتك على فرع",
      detail:"الفرع نسخة تعمل عليها بأمان. غيّر عنوان الصفحة، وقارن النسختين قبل دمج التعديل.",
      action:"جرّب الفروع", more:"guide", link:"دليل المصطلحات",
      drawing:`
        <rect x="43" y="60" width="376" height="192" rx="24" fill="#102246"/>
        <rect x="35" y="51" width="376" height="192" rx="24" fill="#edf3ff"/>
        <path d="M80 111h279M121 111c46 0 18 81 76 81h56c56 0 31-81 79-81" stroke-width="9"/>
        <path d="M121 111c46 0 18 81 76 81h56c56 0 31-81 79-81" stroke="#e8a434" stroke-width="4"/>
        <circle cx="88" cy="111" r="18" fill="#9bb8fd"/>
        <circle cx="216" cy="111" r="14" fill="#9bb8fd"/>
        <circle cx="187" cy="192" r="16" fill="#ffd48b"/>
        <circle cx="264" cy="192" r="16" fill="#ffd48b"/>
        <circle cx="357" cy="111" r="34" fill="#9bb8fd"/>
        <path d="m341 110 12 12 21-24" stroke-width="6"/>
        <rect x="57" y="21" width="88" height="48" rx="14" fill="#102246"/>
        <rect x="52" y="16" width="88" height="48" rx="14" fill="#ffd48b"/>
        <path d="m77 32-8 8 8 8m37-16 8 8-8 8M101 28 90 52" stroke-width="4"/>
        <path d="m350 164 13 34 29 7-42 37Z" fill="#fcfdff"/>
        <path d="m350 164 33 53-33 25Z" fill="#ffd48b"/>
        <path d="m409 65 16-12m-28-2 6-18" stroke="#9bb8fd"/>`
    },
    {
      id:"build",symbol:"spark",tag:"ورشة الذكاء الاصطناعي",title:"اصنع مساعدك الأول",
      detail:"اختر له اسمًا. علّمه بأسئلة من عالمك، ثم جرّبه ونزّله ليعمل دون إنترنت.",
      action:"ابدأ الورشة",more:"ai",link:"تعرّف إلى الأدوات",
      drawing:`
       <g transform="rotate(-5 236 150)" stroke-width="5">
       <path d="M230 84V42" stroke="#adc6ff" stroke-width="12"/>
       <circle cx="230" cy="35" r="14" fill="#ffd48b"/>
       <rect x="73" y="123" width="317" height="77" rx="22" fill="#ffd48b"/>
       <rect x="101" y="78" width="264" height="181" rx="60" fill="#14264d"/>
       <rect x="95" y="68" width="264" height="181" rx="60" fill="#fcfdff"/>
       <rect x="118" y="96" width="217" height="110" rx="41" fill="#1c315f"/>
       <g fill="var(--mkIris)" stroke="none"><rect x="165" y="120" width="27" height="43" rx="13.5"/><rect x="262" y="120" width="27" height="43" rx="13.5"/><g fill="white"><circle cx="175" cy="132" r="6"/><circle cx="272" cy="132" r="6"/></g></g>
       <path d="M206 168q20 21 42 0" stroke="#ffd48b" stroke-width="8"/>
       <path d="M185 226h82" stroke="#9bb8fd" stroke-width="7"/>
       <g transform="translate(319 42) rotate(15)"><path d="M0 0h83q14 0 14 14v42q0 14-14 14H39L14 90V70H0q-14 0-14-14V14Q-14 0 0 0Z" fill="#ffd48b"/><path d="m21 33 14 14 27-28" stroke-width="7"/></g>
       <path d="M43 98 20 82m38 0-7-25" stroke="#adc6ff"/></g>`
    }
  ];
  hero.classList.add("showcase");
  hero.setAttribute("role","region");
  hero.setAttribute("aria-roledescription","عرض شرائح");
  hero.setAttribute("aria-label","تجارب مقترحة");
  for (const s of slides) {
    hero.insertAdjacentHTML("beforeend",`
      <div class="welcome">
        <span class="eyeline">${icon(s.symbol)}${s.tag}</span>
        <h1 tabindex="-1">${s.title}</h1><p>${s.detail}</p>
        <div class="buttons"><a class="btn sun" href="#${s.id}">${s.action}</a>
          <a class="lightlink" href="#${s.more}">${s.link}</a>
        </div>
      </div>
      <svg class="art" aria-hidden="true" viewBox="0 0 460 294" fill="none">
        <rect width="460" height="294" fill="url(#grid)"/>
        <g stroke="#102246" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s.drawing}</g>
        <use href="#star" x="30" y="158"/><use href="#star" x="314" y="23"/>
        <use href="#star" x="390" y="267"/>
      </svg>`);
    artwork.push(hero.lastElementChild);
    panels.push(hero.lastElementChild.previousElementSibling);
  }
  const symbol = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const titles = panels.map(p=>p.querySelector("h1").textContent);
  hero.insertAdjacentHTML("beforeend",`
    <div class="slideControls">
      <button id="slidePrev" aria-label="الشريحة السابقة">${symbol("m9 5 7 7-7 7")}</button>
      ${titles.map((title,i)=>`<button class="slidePick" data-index="${i}" aria-label="${i+1} من ${titles.length}، ${title}"><span></span></button>`).join("")}
      <button id="slideNext" aria-label="الشريحة التالية">${symbol("m15 5-7 7 7 7")}</button>
      <button id="slidePlay"></button>
      <span class="sr" role="status"></span>
    </div>`);
  const play = hero.querySelector("#slidePlay");
  const picks = [...hero.querySelectorAll(".slidePick")];
  const status = hero.querySelector('[role="status"]');
  let active = 0, timer, start, visible=true;
  let running=!reduceMotion.matches;
  try{if(localStorage.getItem("mark.slides")==="off")running=false;}catch{/* Optional preference */}
  function schedule(){
    clearTimeout(timer);
    if(running&&!document.querySelector("dialog[open]")&&!document.body.matches(".markReading,.isVoicing")&&visible&&!document.hidden&&!hero.closest("[hidden]")&&!hero.querySelector(".welcome a:focus"))
      timer=setTimeout(()=>show(active+1,true),6900);
  }
  function playback(on) {
    running=on; schedule();
    play.setAttribute("aria-label",on ? "إيقاف عرض الشرائح" : "تشغيل عرض الشرائح");
    play.innerHTML = symbol(on ? "M9 5v14m6-14v14" : "M7 4v16l12-8Z");
  }
  function show(index,auto=false,initial=false) {
    const previous = active;
    active = (index+panels.length)%panels.length;
    if (previous!==active) {
      for (const el of [panels[previous],artwork[previous]]) {
        el.getAnimations?.().forEach(animation=>animation.finish());
      }
    }
    hero.dataset.slide = String(active+1);
    panels.forEach((panel,i)=>{
      panel.classList.toggle("slideHidden",i!==active);
      artwork[i].classList.toggle("slideHidden",i!==active);
      picks[i].setAttribute("aria-current",String(i===active));
    });
    playback(running);
    if (initial || previous===active) return;
    if (!auto) status.textContent = `${active+1} من ${titles.length}، ${titles[active]}`;
    const dir = index>previous ? -1 : 1;
    window.markMotion?.story(!auto);
    enter(artwork[active],dir*14,0);
  }
  show(0,false,true);
  play.onclick = ()=>{
    playback(!running);
    try{localStorage.setItem("mark.slides",running?"on":"off");}catch{/* Optional */}
  };
  hero.querySelector("#slidePrev").onclick = ()=>show(active-1);
  hero.querySelector("#slideNext").onclick = ()=>show(active+1);
  picks.forEach((button,i)=>button.onclick=()=>show(i));
  hero.addEventListener("keydown",event=>{
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const target = {ArrowLeft:active+(document.dir==="rtl"?1:-1),ArrowRight:active+(document.dir==="rtl"?-1:1),Home:0,End:panels.length-1}[event.key];
    if (!Number.isInteger(target)) return;
    event.preventDefault();
    show(target);
    picks[active].focus({preventScroll:true});
  });
  hero.addEventListener("pointerdown",event=>{
    start = event.isPrimary && !event.target.closest("button,a") ? event : null;
  });
  hero.addEventListener("pointercancel",()=>{start=null;});
  hero.addEventListener("pointerup",event=>{
    if (!start || event.pointerId!==start.pointerId) return;
    const dx=event.clientX-start.clientX, dy=event.clientY-start.clientY;
    start=null;
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.5) show(active+Math.sign(dx)*(document.dir==="rtl"?1:-1));
  });
  hero.addEventListener("focusin",schedule);
  hero.addEventListener("focusout",()=>setTimeout(schedule,0));
  document.addEventListener("visibilitychange",schedule);
  reduceMotion.addEventListener("change",event=>{if(event.matches)playback(false);});
  let speaking=false;
  const audioState=new window.MutationObserver(()=>{
    const now=document.body.matches(".markReading,.isVoicing");
    if(speaking!==now){speaking=now;schedule();}
  });
  audioState.observe(document.body,{attributes:true,attributeFilter:["class"]});
  window.scheduleSlides=schedule;
  window.slidesRunning=()=>running;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();}).observe(hero);
  }
})();