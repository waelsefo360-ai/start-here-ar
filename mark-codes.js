"use strict";
(() => {
  const root=document.getElementById("codeStudio");
  if(!root)return;
  const lang=document.documentElement.lang;
  const t=(ar,en,tr)=>lang==="ar"?ar:lang==="tr"?tr:en;
  const q=selector=>root.querySelector(selector);
  const glyph=paths=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${paths}"/></svg>`;
  const qrGlyph=glyph("M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h4v4M14 20h2M21 14v.2");
  const shareGlyph=glyph("M12 15V2m-4 4 4-4 4 4M6 10H5q-2 0-2 2v7q0 2 2 2h14q2 0 2-2v-7q0-2-2-2h-1");
  const codes={
    url:[t("رابط","Link","Bağlantı"),icon("link"),t("رابط موقعك","Website address","Web adresin"),"https://waelsefo360-ai.github.io/start-here-ar/course.html",t("الصق الرابط كاملًا، ثم امسح الرمز بكاميرا الهاتف.","Paste a link starting with https:// and scan it with your phone.","https:// ile başlayan bir bağlantı yapıştır ve telefonunla tara.")],
    text:[t("نص","Text","Metin"),glyph("M4 7V4h16v3M12 4v16m-4 0h8"),t("النص داخل الرمز","Text to encode","Koddaki metin"),t("مرحبًا بك في مارك ليرن","Welcome to MarkLearn","MarkLearn’e hoş geldin"),t("اكتب رسالة قصيرة. أي شخص يمسح الرمز يقدر يقرأها.","Anyone who scans the code can read your message.","Kodu tarayan herkes mesajını okuyabilir.")],
    sku:[t("باركود","Barcode","Barkod"),glyph("M2 5v14M6 5v14M9 5v14M14 5v14M16 5v14M21 5v14"),t("رقم الصنف","Product code","Ürün kodu"),"MARK-1024",t("للمخزون الداخلي. استخدم حتى 48 حرفًا إنجليزيًا أو رقمًا أو رمزًا مطبوعًا.","For inventory. Use up to 48 English letters, digits or ASCII symbols.","Stok için en çok 48 İngilizce harf, rakam veya ASCII simgesi gir.")]
  };
  const colors=[
    ["#1b1716",t("فحمي","Charcoal","Kömür")],["#723116",t("نحاسي","Copper","Bakır")],
    ["#173c57",t("بحري","Navy","Lacivert")],["#662c43",t("عنّابي","Burgundy","Bordo")]
  ];
  const style=document.createElement("style");
  style.textContent=`
    #codeStudio {container-type:inline-size;max-width:58rem;margin:1rem auto;scroll-margin-block:calc(var(--bar-height,65px) + 14px) 90px}
    #codeStudio [hidden]{display:none!important}
    #codeStudio .mcShell{background:var(--layer,var(--surface));border:1px solid var(--line);box-shadow:var(--lift);border-radius:23px;padding:clamp(.72rem,3vw,1.5rem);display:grid;gap:.85rem;min-width:0}
    #codeStudio .mcFields,#codeStudio .mcResult{display:grid;gap:.68rem;align-content:center;min-width:0}
    #codeStudio h2{display:flex;align-items:center;gap:.55rem;font-size:1.19rem;line-height:1.55;margin:0;color:var(--ink)}
    #codeStudio svg{width:20px;height:20px;flex:none;pointer-events:none}
    #codeStudio h2 svg{width:26px;height:26px;color:var(--accent)}
    #codeStudio button{font-size:.82rem;min-width:44px;min-height:44px;padding:.45rem;line-height:1.5;justify-content:center;display:inline-flex;align-items:center;gap:.4rem;touch-action:manipulation;border-radius:13px;box-shadow:none;transition:transform .16s ease-out,background-color .16s ease-out;white-space:normal}
    #codeStudio button:not(.primary){color:var(--activeText);border:1px solid var(--line);background:var(--surface)}
    #codeStudio button:active:not(:disabled){transform:scale(.96)}
    #codeStudio button:disabled{opacity:.52;cursor:default}
    #codeStudio :is(textarea,button):focus-visible{outline:3px solid var(--focus,var(--accent));outline-offset:2px}
    #codeStudio .mcTabs,#codeStudio .mcActions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}
    #codeStudio .mcTabs{grid-template-columns:repeat(3,minmax(0,1fr));background:var(--paper);border:1px solid var(--line);padding:4px;border-radius:17px;gap:3px}
    #codeStudio .mcTabs button{background:none;border:0;color:var(--muted);font-weight:600;padding:.25rem}
    #codeStudio .mcTabs button[aria-pressed=true],#codeStudio .mcShape button[aria-pressed=true]{background:var(--activeFill);color:var(--activeText)}
    #codeStudio .mcLabel,#codeStudio .mcLine{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:.22rem;font-size:.85rem;font-weight:600;color:var(--ink)}
    #codeStudio .mcLabel label{margin:0}
    #codeStudio #codeExample{background:none;padding:.22rem .4rem;border:0;color:var(--accent);text-decoration:underline;text-underline-offset:4px;font-size:.8rem}
    #codeStudio #codeInput{width:100%;max-width:100%;min-width:0;min-height:60px;padding:.65rem .75rem;margin:0;background:var(--paper);color:var(--ink);border:1px solid var(--line);border-radius:14px;font:inherit;font-size:16px;line-height:1.55;resize:vertical;overflow-wrap:anywhere;scroll-margin-block:100px}
    #codeStudio #codeInput[aria-invalid=true]{border-color:var(--accent)}
    #codeStudio #codeCanvas:not([hidden]) ~ .mcEmpty,#codeStudio #codeSize:empty{display:none}
    #codeStudio #codeHint{margin-top:.35rem}
    #codeStudio p{margin:0;line-height:1.65;color:var(--muted);font-size:.8rem}
    #codeStudio .mcPalette,#codeStudio .mcShape{display:flex;align-items:center;gap:3px;flex-wrap:wrap}
    #codeStudio .mcPalette button{padding:4px;border-radius:50%;border:2px solid transparent;background:transparent}
    #codeStudio .mcPalette button[aria-pressed=true]{border-color:var(--accent)}
    #codeStudio .mcPalette span{display:grid;place-items:center;width:31px;height:31px;border-radius:50%;color:white;background:var(--swatch);box-shadow:inset 0 0 0 1px #ffffff66;forced-color-adjust:none}
    #codeStudio .mcPalette button[aria-pressed=false] svg{visibility:hidden}
    #codeStudio .mcShape button{padding:.35rem .75rem}
    #codeStudio .mcCanvas{display:grid;place-items:center;gap:.25rem;padding:.65rem;min-width:0;background:radial-gradient(ellipse at top,var(--tint),var(--paper));border:1px solid var(--line);border-radius:18px}
    #codeStudio #codeCanvas{display:block;border-radius:10px;max-width:100%;width:clamp(150px,27svh,250px);height:auto;background:white;box-shadow:0 4px 16px #51240911;forced-color-adjust:none}
    #codeStudio[data-kind=sku] #codeCanvas{width:100%}
    #codeStudio #codeSize{font-size:.73rem;line-height:1.65;color:var(--muted);font-variant-numeric:tabular-nums}
    #codeStudio #codeStatus{color:var(--activeText);font-weight:550;text-align:center}
    #codeStudio #codeStatus:empty{display:none}
    @container (min-width:640px){#codeStudio .mcShell{grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:1.4rem}#codeStudio #codeCanvas{width:min(100%,284px)}}
    @container (max-width:365px){#codeStudio .mcTabs button{flex-direction:column;gap:.15rem;font-size:.72rem}#codeStudio .mcActions button{font-size:.72rem}#codeStudio .mcShape button{padding:.34rem .48rem}}
    @media(prefers-reduced-motion:reduce){#codeStudio button{transition:none}}
    html.calm #codeStudio button{transition:none}
  `;
  document.head.append(style);
  const group=t("نوع الرمز","Code type","Kod türü");
  const inkLabel=t("الحبر","Ink","Renk");
  const shapeLabel=t("شكل الرمز","QR shape","QR biçimi");
  const preview=t("معاينة الرمز","Code preview","Kod önizleme");
  root.innerHTML=`<div class="mcShell">
    <div class="mcFields">
      <h2 tabindex="-1">${qrGlyph}${t("اصنع رمزك","Create a code","Kodunu oluştur")}</h2>
      <div class="mcTabs" role="group" aria-label="${group}">${Object.entries(codes).map(([key,v])=>`<button type="button" data-code-type="${key}">${v[1]}${v[0]}</button>`).join("")}</div>
      <div>
       <div class="mcLabel"><label for="codeInput"></label><button type="button" id="codeExample">${t("جرّب مثالًا","Try example","Örnek dene")}</button></div>
       <textarea rows="2" id="codeInput" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="codeHint codeStatus"></textarea>
       <p id="codeHint"></p>
      </div>
      <div class="mcLine"><span>${inkLabel}</span><div role="group" class="mcPalette" aria-label="${inkLabel}">${colors.map(([color,name])=>`<button type="button" aria-label="${name}" title="${name}" data-code-ink="${color}"><span style="--swatch:${color}">${icon("check")}</span></button>`).join("")}</div></div>
      <div class="mcLine" id="codeShapes"><span>${shapeLabel}</span><div role="group" class="mcShape" aria-label="${shapeLabel}">
       <button type="button" data-code-shape="square">${t("مربّع","Square","Kare")}</button><button type="button" data-code-shape="round">${t("ناعم","Soft","Yumuşak")}</button>
      </div></div>
    </div>
    <div class="mcResult">
      <div class="mcCanvas"><canvas dir="ltr" id="codeCanvas" role="img" aria-label="${preview}" hidden></canvas><bdi dir="ltr" id="codeSize"></bdi><p class="mcEmpty">${preview}</p></div>
      <p id="codeStatus" role="status" aria-atomic="true"></p>
      <div class="mcActions">
       <button id="codeSave" type="button" class="primary" disabled>${icon("download")}${t("تنزيل PNG","Save PNG","PNG indir")}</button>
       <button id="codeShare" type="button" disabled>${shareGlyph}${t("مشاركة","Share","Paylaş")}</button>
      </div>
      <p>${t("يُصنع الرمز على جهازك. جرّب مسحه قبل الطباعة، واترك الحواف البيضاء.","Created on this device. Keep the white border and scan before printing.","Kod cihazında üretilir. Beyaz kenarları koru ve yazdırmadan önce tara.")}</p>
    </div>
  </div>`;
  const input=q("#codeInput"),canvas=q("#codeCanvas"),save=q("#codeSave"),share=q("#codeShare"),status=q("#codeStatus"),size=q("#codeSize");
  const drafts={url:"",text:"",sku:""};
  let kind="url",ink=colors[0][0],shape="square",revision=0,timer,png;
  function paper(width,height){
    canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext("2d");
    ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);
    ctx.fillStyle=ink;
    return ctx;
  }
  function drawQR(bytes){
    // makers.js Byte mode reads one byte per code unit. Leave its global encoder untouched.
    const code=window.qrcode(0,"Q");
    code.addData(String.fromCharCode(...bytes),"Byte");code.make();
    const n=code.getModuleCount(),step=Math.ceil(1080/(n+10)),length=(n+10)*step;
    const ctx=paper(length,length);
    const soft=shape==="round"&&typeof ctx.roundRect==="function";
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      if(!code.isDark(r,c))continue;
      const x=(c+5)*step,y=(r+5)*step;
      const finder=(r<8&&(c<8||c>=n-8))||(c<8&&r>=n-8);
      if(soft&&!finder&&c!==6&&r!==6){
        ctx.beginPath();ctx.roundRect(x,y,step,step,step*.23);ctx.fill();
      }else ctx.fillRect(x,y,step,step);
    }
  }
  // Code 128 symbol widths. Each string alternates bars and spaces, starting with a bar.
  const widths=(
    "212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 "+
    "221312 231212 112232 122132 122231 113222 123122 123221 223211 221132 "+
    "221231 213212 223112 312131 311222 321122 321221 312212 322112 322211 "+
    "212123 212321 232121 111323 131123 131321 112313 132113 132311 211313 "+
    "231113 231311 112133 112331 132131 113123 113321 133121 313121 211331 "+
    "231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 "+
    "314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 "+
    "112412 122114 122411 142112 142211 241211 221114 413111 241112 134111 "+
    "111242 121142 121241 114212 124112 124211 411212 421112 421211 212141 "+
    "214121 412121 111143 111341 131141 114113 114311 411113 411311 113141 "+
    "114131 311141 411131 211412 211214 211232 2331112"
  ).split(" ");
  function drawSKU(value){
    const symbols=[104]; // Start B
    let sum=104;
    for(let i=0;i<value.length;i++){
      const v=value.charCodeAt(i)-32;
      symbols.push(v);sum+=v*(i+1);
    }
    symbols.push(sum%103,106);
    const margin=12,modules=margin*2+(symbols.length-1)*11+13;
    const unit=Math.ceil(1200/modules),bars=Math.max(260,Math.ceil(modules*unit*.22));
    const ctx=paper(modules*unit,bars+136);
    let x=margin*unit;
    for(const symbol of symbols){
      const pattern=widths[symbol];
      for(let i=0;i<pattern.length;i++){
        const w=Number(pattern[i])*unit;
        if(i%2===0)ctx.fillRect(x,36,w,bars);
        x+=w;
      }
    }
    ctx.textAlign="center";ctx.direction="ltr";ctx.font="bold 48px monospace";
    ctx.fillText(value,canvas.width/2,bars+102,canvas.width-2*margin*unit);
  }
  function invalidate(){
    clearTimeout(timer);revision++;
    png=null;save.disabled=true;share.disabled=true;
    canvas.hidden=true;canvas.width=0;canvas.height=0;
    size.textContent="";status.textContent="";
    input.removeAttribute("aria-invalid");
  }
  function notice(message,invalid=false){
    status.textContent=message;
    if(invalid)input.setAttribute("aria-invalid","true");
  }
  const failed=t("تعذّر إنشاء الصورة. جرّب من متصفح حديث.","Unable to create the image. Try a newer browser.","Görsel oluşturulamadı. Güncel bir tarayıcı dene.");
  function render(){
    const value=kind==="url"?input.value.trim():input.value;
    if(!value.trim())return notice(t("اكتب المحتوى أو جرّب المثال.","Enter a value or try the example.","Bir değer gir veya örneği dene."));
    if(kind==="sku"){
      if(value.length>48||/[^\x20-\x7e]/.test(value))return notice(codes.sku[4],true);
    }else if(kind==="url"){
      try{
        const address=new URL(value);
        if(!/^https?:\/\//i.test(value)||!address.hostname||address.username||address.password||/[\s\\]/.test(value))throw Error();
      }catch{return notice(t("اكتب رابطًا كاملًا مثل https://example.com دون مسافات أو بيانات دخول.","Use a full link like https://example.com, without spaces or sign-in details.","https://example.com gibi boşluksuz ve giriş bilgisi içermeyen tam bir adres yaz."),true);}
    }
    const bytes=new TextEncoder().encode(value);
    if(bytes.length>480)return notice(t("المحتوى طويل. اختصره حتى 480 بايت.","Shorten the content to 480 bytes or less.","İçeriği en fazla 480 bayta kısalt."),true);
    const ticket=revision;
    try{
      if(kind==="sku")drawSKU(value);else drawQR(bytes);
      canvas.hidden=false;
      size.textContent=(kind==="sku"?"Code 128 B":"QR")+" · "+canvas.width+" × "+canvas.height+" px";
      canvas.toBlob(blob=>{
        if(revision!==ticket)return;
        if(!blob)return notice(failed);
        png=blob;save.disabled=false;share.disabled=false;
      },"image/png");
    }catch{invalidate();notice(failed);}
  }
  const filename=()=>kind==="sku"?"mark-code128.png":"mark-qr.png";
  function download(fallback){
    if(!png)return;
    const link=document.createElement("a"),url=URL.createObjectURL(png);
    link.href=url;link.download=filename();
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),60000);
    notice(fallback?t("المشاركة المباشرة غير متاحة. شارك الصورة من التنزيلات.","Direct sharing unavailable. Share the image from Downloads.","Doğrudan paylaşım yok. Görseli İndirilenler’den paylaş."):t("ابحث عن الصورة في التنزيلات.","Look in Downloads for the image.","Görseli İndirilenler’de bulabilirsin."));
  }
  save.onclick=()=>download(false);
  share.onclick=async()=>{
    if(!png)return;
    const ticket=revision;
    try{
      if(!navigator.share||!navigator.canShare||!window.File)return download(true);
      const data={files:[new window.File([png],filename(),{type:"image/png"})]};
      if(!navigator.canShare(data))return download(true);
      await navigator.share(data);
    }catch(error){
      if(ticket===revision&&error.name!=="AbortError")notice(t("تعذّرت المشاركة. نزّل الصورة وشاركها من جهازك.","Sharing failed. Save the image and share it from your device.","Paylaşılamadı. Görseli kaydedip cihazından paylaş."));
    }
  };
  function sync(){
    invalidate();
    root.dataset.kind=kind;
    q("#codeShapes").hidden=kind==="sku";
    q(".mcLabel label").textContent=codes[kind][2];
    q("#codeHint").textContent=codes[kind][4];
    input.value=drafts[kind];input.placeholder=kind==="url"?"https://example.com":codes[kind][3];
    input.inputMode=kind==="url"?"url":"text";
    input.dir=kind==="text"?"auto":"ltr";
    for(const [attr,value] of [["type",kind],["shape",shape],["ink",ink]]){
      const key="data-code-"+attr;
      root.querySelectorAll("["+key+"]").forEach(el=>el.setAttribute("aria-pressed",String(el.getAttribute(key)===value)));
    }
    if(input.value)render();
  }
  root.querySelectorAll("[data-code-type]").forEach(el=>el.onclick=()=>{kind=el.dataset.codeType;sync();});
  root.querySelectorAll("[data-code-ink]").forEach(el=>el.onclick=()=>{ink=el.dataset.codeInk;sync();});
  root.querySelectorAll("[data-code-shape]").forEach(el=>el.onclick=()=>{shape=el.dataset.codeShape;sync();});
  q("#codeExample").onclick=()=>{drafts[kind]=codes[kind][3];sync();};
  input.addEventListener("input",()=>{
    invalidate();drafts[kind]=input.value;
    timer=setTimeout(render,140);
  });
  sync();
})();
