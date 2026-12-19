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
        <rect x="112" y="45" width="244" height="218" rx="22" fill="#092b26"/>
        <rect x="103" y="35" width="244" height="218" rx="22" fill="#fffefa"/>
        <rect x="123" y="55" width="204" height="111" rx="12" fill="#bfeedd"/>
        <circle cx="270" cy="90" r="19" fill="#ffda78"/>
        <path d="M123 142q54-81 119-11t85-5v28q0 12-12 12H135q-12 0-12-12Z" fill="#80e3b3"/>
        <path d="M197 166q56-77 130-43v31q0 12-12 12Z" fill="#209579"/>
        <path d="M151 191h143M187 210h107" stroke-width="7"/>
        <rect x="50" y="201" width="133" height="56" rx="28" fill="#092b26"/>
        <rect x="45" y="195" width="133" height="56" rx="28" fill="#e4f7e9"/>
        <circle cx="75" cy="223" r="12" fill="#ffda78"/>
        <circle cx="111" cy="223" r="12" fill="#80e3b3"/>
        <circle cx="147" cy="223" r="12" fill="#fa9e76"/>
        <path d="m313 179 51-104q8-16 24-8t8 24l-51 104-32 25Z" fill="#ffda78"/>
        <path d="m313 179 32 16-32 25Z" fill="#fffefa"/>
        <path d="m313 202 13 7-13 11Z" fill="#092b26"/>
        <path d="m359 85 32 16m-62 86 46-94"/>
        <path d="m359 85 5-10q8-16 24-8t8 24l-5 10Z" fill="#fa9e76"/>
        <path d="m74 106-23-5m33-13L70 69m-3 56-11 7" stroke="#80e3b3"/>`
    },
    {
      id:"branch", symbol:"branch", tag:"تجربة الفروع", title:"جرّب فكرتك على فرع",
      detail:"الفرع نسخة تعمل عليها بأمان. غيّر عنوان الصفحة، وقارن النسختين قبل دمج التعديل.",
      action:"جرّب الفروع", more:"guide", link:"دليل المصطلحات",
      drawing:`
        <rect x="43" y="60" width="376" height="192" rx="24" fill="#092b26"/>
        <rect x="35" y="51" width="376" height="192" rx="24" fill="#e4f7e9"/>
        <path d="M80 111h279M121 111c46 0 18 81 76 81h56c56 0 31-81 79-81" stroke-width="9"/>
        <path d="M121 111c46 0 18 81 76 81h56c56 0 31-81 79-81" stroke="#e8a434" stroke-width="4"/>
        <circle cx="88" cy="111" r="18" fill="#80e3b3"/>
        <circle cx="216" cy="111" r="14" fill="#80e3b3"/>
        <circle cx="187" cy="192" r="16" fill="#ffda78"/>
        <circle cx="264" cy="192" r="16" fill="#ffda78"/>
        <circle cx="357" cy="111" r="34" fill="#80e3b3"/>
        <path d="m341 110 12 12 21-24" stroke-width="6"/>
        <rect x="57" y="21" width="88" height="48" rx="14" fill="#092b26"/>
        <rect x="52" y="16" width="88" height="48" rx="14" fill="#ffda78"/>
        <path d="m77 32-8 8 8 8m37-16 8 8-8 8M101 28 90 52" stroke-width="4"/>
        <path d="m350 164 13 34 29 7-42 37Z" fill="#fffefa"/>
        <path d="m350 164 33 53-33 25Z" fill="#ffda78"/>
        <path d="m409 65 16-12m-28-2 6-18" stroke="#80e3b3"/>`
    },
    {
      id:"build",symbol:"spark",tag:"ورشة الذكاء الاصطناعي",title:"اصنع مساعدك الأول",
      detail:"اختر له اسمًا. علّمه بأسئلة من عالمك، ثم جرّبه ونزّله ليعمل دون إنترنت.",
      action:"ابدأ الورشة",more:"ai",link:"تعرّف إلى الأدوات",
      drawing:`
       <g transform="rotate(-5 236 150)" stroke-width="5">
       <path d="M230 84V42" stroke="#9ae4c8" stroke-width="12"/>
       <circle cx="230" cy="35" r="14" fill="#ffda78"/>
       <rect x="73" y="123" width="317" height="77" rx="22" fill="#ffda78"/>
       <rect x="101" y="78" width="264" height="181" rx="60" fill="#082f25"/>
       <rect x="95" y="68" width="264" height="181" rx="60" fill="#fffefa"/>
       <rect x="118" y="96" width="217" height="110" rx="41" fill="#103e34"/>
       <g fill="#9ae4c8" stroke="none"><rect x="167" y="123" width="22" height="43" rx="11"/><rect x="265" y="123" width="22" height="43" rx="11"/></g>
       <path d="M206 168q20 21 42 0" stroke="#ffda78" stroke-width="8"/>
       <path d="M185 226h82" stroke="#80e3b3" stroke-width="7"/>
       <g transform="translate(319 42) rotate(15)"><path d="M0 0h83q14 0 14 14v42q0 14-14 14H39L14 90V70H0q-14 0-14-14V14Q-14 0 0 0Z" fill="#ffda78"/><path d="m21 33 14 14 27-28" stroke-width="7"/></g>
       <path d="M43 98 20 82m38 0-7-25" stroke="#9ae4c8"/></g>`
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
        <g stroke="#092b26" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s.drawing}</g>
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
  let active = 0, timer, start;
  function playback(on) {
    clearTimeout(timer);
    timer = on ? setTimeout(()=>show(active+1,true),8000) : null;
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
    playback(auto);
    if (initial || previous===active) return;
    if (!auto) status.textContent = `${active+1} من ${titles.length}، ${titles[active]}`;
    const dir = index>previous ? -1 : 1;
    enter(panels[active],dir*24,0);
    enter(artwork[active],dir*48,0);
  }
  show(0,false,true);
  play.onclick = ()=>playback(!timer);
  hero.querySelector("#slidePrev").onclick = ()=>show(active-1);
  hero.querySelector("#slideNext").onclick = ()=>show(active+1);
  picks.forEach((button,i)=>button.onclick=()=>show(i));
  hero.addEventListener("keydown",event=>{
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const target = {ArrowLeft:active+1,ArrowRight:active-1,Home:0,End:panels.length-1}[event.key];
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
    if (Math.abs(dx)>42 && Math.abs(dx)>Math.abs(dy)*1.5) show(active+Math.sign(dx));
  });
  const pause = ()=>{if(timer) playback(false);};
  hero.addEventListener("focusin",event=>{if(event.target!==play) pause();});
  document.addEventListener("visibilitychange",()=>{if(document.hidden) pause();});
  window.addEventListener("hashchange",()=>show(0,false,true),true);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry])=>{if(!entry.isIntersecting) pause();}).observe(hero);
  }
})();
