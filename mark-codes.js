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
  const home="#helper/codes";
  const names={
    sku:[t("باركود المنتجات","Product barcode","Ürün barkodu"),t("رقم صنف أو مخزون","Item or stock ID","Stok veya ürün kodu"),"M3 5v14M6 4v14M10 3v14M12 3v14M15 4v14M19 5v14M21 6v14","MARK-1024"],
    url:[t("رابط موقع","Web link","Web adresi"),t("صفحة أو متجرك","Page or shop","Sayfa veya mağaza"),"M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2","https://waelsefo360-ai.github.io/start-here-ar/course.html"],
    wa:[t("واتساب","WhatsApp","WhatsApp"),t("رقم ورسالة","Number and message","Numara ve mesaj"),"M4 16a9 9 0 1 1 4 4l-5 1zM8 8c0 4 4 8 8 8l1-2-3-1-1 1-3-3 1-1-1-3z","+12025550143"],
    wifi:["Wi-Fi",t("مشاركة شبكة","Share a network","Ağ paylaş"),"M2 8a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8 16a6 6 0 0 1 8 0m-4 4v.1","Mark Guest"],
    text:[t("نص","Text","Metin"),t("ملاحظة أو تعليمات","Notes or instructions","Not veya talimat"),"M4 7V4h16v3M12 4v16m-4 0h8",t("أهلاً بك في مارك ليرن","Welcome to MarkLearn","MarkLearn’e hoş geldin")],
    tel:[t("اتصال","Phone call","Telefon"),t("رقم هاتف","Phone number","Telefon numarası"),"M6 3h3l2 5-3 2q2 4 6 6l2-3 5 2v3q0 3-3 3A17 17 0 0 1 3 6q0-3 3-3Z","+12025550182"],
    email:[t("بريد إلكتروني","Email","E-posta"),t("عنوان وموضوع","Address and subject","Adres ve konu"),"M3 6q0-2 2-2h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2zM3 6l9 7 9-7","hello@example.com"],
    scan:[t("قراءة QR","Read QR","QR oku"),t("من صورة عندك","From your photos","Fotoğraftan"),"M3 8V4h5m8 0h5v4m0 8v4h-5M8 20H3v-4M2 12h20M8 8h2m4 8h2"]
  };
  const swatches=[
    ["#38201c","#ae4822","#6c291c","#fffbf6",t("نحاس","Copper","Bakır")],
    ["#13224c","#006888","#183974","#f5fcff",t("محيط","Ocean","Okyanus")],
    ["#4b1640","#ac2754","#681e4b","#fff7fb",t("توت","Berry","Böğürtlen")],
    ["#29215e","#6341b1","#32266e","#faf8ff",t("بنفسج","Iris","İris")],
    ["#063241","#126354","#10403a","#f3fdf8",t("يشم","Jade","Yeşim")],
    ["#0f1117","#0f1117","#0f1117","#ffffff",t("أسود","Black","Siyah")]
  ];
  const panels={
   content:[t("المحتوى","Content","İçerik"),"M5 6h14M5 12h10M5 18h7"],
   shape:[t("الشكل","Style","Biçim"),"M4 11V5h6v6zM14 8a3 3 0 1 0 6 0 3 3 0 1 0-6 0M4 17q0-3 3-3h10q3 0 3 3t-3 3H7q-3 0-3-3"],
   color:[t("الألوان","Colors","Renk"),"M12 3a9 9 0 1 0 0 18c4 0-1-6 4-6s5-3 5-4q0-7-9-8M7 11v.3m4-4v.3m5 1v.3"],
   output:[t("الحفظ","Export","Kaydet"),"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"]
  };
  const shapes={
   wave:[t("متموّج","Wave","Dalga"),names.sku[2]],curved:[t("منحني","Flow","Kavis"),"M4 7a3 3 0 0 1 6 0v5a2 2 0 0 0 4 0V9a3 3 0 1 1 6 0v8a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3Z"],
   round:[t("ناعم","Soft","Yumuşak"),"M9 4h6a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9a5 5 0 0 1 5-5Z"],
   dots:[t("نقاط","Dots","Nokta"),"M5 6a1 1 0 1 0 2 0 1 1 0 1 0-2 0m12 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0M11 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0M5 18a1 1 0 1 0 2 0 1 1 0 1 0-2 0m12 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0"],
   square:[t("تقليدي","Classic","Klasik"),"M4 4h16v16H4Z"]
  };
  const colors=t("الحبر|التدرّج|الزوايا|الخلفية","Ink|Blend|Corners|Paper","Mürekkep|Geçiş|Köşeler|Zemin").split("|");
  const choose=t("توليفة ذكية","Smart palette","Akıllı palet"),example=t("جرّب مثالًا","Try example","Örnek dene");
  const clearLabel=t("مسح","Clear","Temizle");
  const labels={
    sku:t("رقم الصنف","Item code","Ürün kodu"),url:t("عنوان الموقع","Website","Site adresi"),text:t("نص الرسالة","Message","Mesaj"),
    tel:t("الرقم مع مفتاح البلد","International number","Ülke koduyla numara"),
    wifi:t("اسم الشبكة","Network name","Ağ adı"),email:names.email[0]
  };
  labels.wa=labels.tel;
  const formHint={
    sku:t("اكتب حتى 48 حرفًا إنجليزيًا أو رقمًا أو رمزًا مطبوعًا للمخزون الداخلي.","Up to 48 printable ASCII characters for internal inventory.","İç stok için en fazla 48 yazdırılabilir ASCII karakteri."),
    url:t("الصق رابطك. نضيف https:// إذا نسيتها.","Paste your link. We add https:// if missing.","Adresi yapıştır. Eksikse https:// eklenir."),
    text:t("أي شخص يمسح الرمز يستطيع قراءة النص.","Anyone scanning can read this text.","Kodu tarayan herkes metni okuyabilir."),
    tel:t("مثال ‎+90 ثم الرقم دون الصفر المحلي.","Use the country code and omit the local leading zero.","Ülke kodunu yaz, baştaki yerel sıfırı atla."),
    wifi:t("الرمز يحتوي على كلمة السر. شاركه فقط مع ضيوفك. نمسح البيانات عند المغادرة.","The code contains the password. Share only with guests. Fields clear when leaving.","Kod parolayı içerir. Sadece misafirlerle paylaş. Çıkınca alanlar temizlenir."),
    email:t("يفتح المسح رسالة جاهزة دون إرسالها.","Scanning prepares an email without sending it.","Tarama e-postayı hazırlar, göndermez.")
  };
  formHint.wa=t("تظهر الرسالة للمرسل قبل إرسالها. استخدم رمز البلد.","Include the country code. The sender reviews the message first.","Ülke kodunu ekle. Göndermeden önce mesaj görülür.");
  const entry=Object.entries(names).map(([key,[title,sub,path]])=>`<a href="${home}/${key}" data-code-type="${key}"><i>${glyph(path)}</i><span><b>${title}</b><small>${sub}</small></span>${icon("next")}</a>`).join("");
  const groupButtons=(type,choices)=>Object.entries(choices).map(([k,[name,svg]])=>`<button type="button" data-${type}="${k}">${glyph(svg)}<span>${name}</span></button>`).join("");
  const verifyLabel=t("اختبر قراءة الرمز","Test QR scan","QR kodunu sına");
  const dim=t("دقّة الحفظ","Export size","Çözünürlük");
  const label=t("عنوان أسفل الرمز","Caption below code","Kod altı başlık");
  root.innerHTML=`
    <div class="mcHome">
     <div class="mcIntro"><div><strong>${t("استوديو الرموز","Code studio","Kod stüdyosu")}</strong>
       <p>${t("اختر ما تريد مشاركته، وصمّم رمزك على جهازك.","Choose what to share. Make your code on this device.","Paylaşacağın içeriği seç, kodunu cihazında oluştur.")}</p></div>
       <svg viewBox="0 0 112 85" aria-hidden="true"><g transform="rotate(-9 54 42)"><rect x="9" y="8" width="94" height="66" rx="15" fill="#fffaf3"/><g fill="none" stroke="#763419" stroke-linecap="round">${[3,5,2,3,4,2,6,2,4,3,2,4].map((w,i)=>`<path stroke-width="${w}" d="M${23+i*6} ${25+Math.round(5*Math.cos(i*.5))}v25"/>`).join("")}</g><rect x="31" y="60" width="47" height="3" rx="1.5" fill="#ab5b3d"/></g></svg>
     </div>
     <div class="mcGrid">${entry}</div>
    </div>
    <div id="mcReader" class="mcShell" hidden></div>
    <div class="mcShell mcEdit" hidden>
      <div class="mcResult">
       <div class="mcCanvas"><canvas dir="ltr" id="codeCanvas" role="img" aria-label="${t("معاينة الرمز","Code preview","Kod önizleme")}" hidden></canvas>
        <div class="mcEmpty">${qrGlyph}<span>${t("اكتب المحتوى أو جرّب المثال","Enter content or try the example","İçerik gir veya örneği dene")}</span></div>
        <bdi dir="ltr" id="codeSize"></bdi>
       </div>
       <p id="codeStatus" role="status" aria-atomic="true"></p>
      </div>
      <div class="mcFields">
       <div class="mcTabs" role="group" aria-label="${t("التصميم","Design","Tasarım")}">${groupButtons("panel",panels)}</div>
       <div data-section="content">
        <div class="mcLine"><label for="codeInput"></label><button type="button" id="codeExample">${example}</button></div>
        <textarea rows="2" id="codeInput" autocomplete="off" autocapitalize="off" spellcheck="false" aria-describedby="codeHint codeStatus"></textarea>
        <div id="codeExtra"></div>
        <div class="mcLine"><small id="count462" dir="ltr"></small><button type="button" id="clear462">${clearLabel}</button></div>
        <p id="codeHint"></p>
       </div>
       <div data-section="shape" hidden>
        <div class="mcChoice" role="group" id="codeShapes"></div>
        <label id="mcEyes">${t("زوايا التعرّف","Finder style","Köşe deseni")}
         <select id="eyeStyle"><option value="soft">${t("منحنية","Curved","Kavisli")}</option><option value="square">${t("مربّعة","Square","Kare")}</option><option value="dots">${t("وسط دائري","Round center","Yuvarlak merkez")}</option></select>
        </label>
        <label id="mcWave">${t("ارتفاع التموج","Wave height","Dalga yüksekliği")}<input type="range" id="amplitude" min="1" max="10" value="7"></label>
        <label>${label}<input type="text" dir="auto" id="mcCaption" maxlength="42" autocomplete="off" placeholder="${t("اختياري","Optional","İsteğe bağlı")}"></label>
        <label id="mcNumber"><input type="checkbox" id="showNumber" checked>${t("إظهار رقم الصنف","Show item code","Ürün kodunu göster")}</label>
       </div>
       <div data-section="color" hidden>
        <div class="mcLine"><span id="presetName"></span><button type="button" id="smart462">${icon("spark")}${choose}</button></div>
        <div class="mcPalette">${swatches.map(([a,b,,bg,title],i)=>`<button type="button" aria-label="${title}" title="${title}" style="--paint:linear-gradient(130deg,${a},${b});--stock:${bg}" data-preset="${i}">${icon("check")}</button>`).join("")}</div>
        <div class="mcPicks">${colors.map((v,i)=>`<label>${v}<input type="color" data-ink="${i}"></label>`).join("")}</div>
        <label class="mcToggle"><input type="checkbox" id="useBlend" checked>${t("تدرّج لوني","Color gradient","Renk geçişi")}</label>
        <p id="contrast462" role="status"></p>
        <p>${t("اختر لون الحبر ثم اضغط «توليفة ذكية» لتجربة ألوان متناسقة معه.","Select an ink color, then use Smart palette for matching tones.","Mürekkep rengini seç, uyumlu tonlar için Akıllı palet’e dokun.")}</p>
       </div>
       <div data-section="output" hidden>
        <label>${dim}<select id="mcResolution"><option value="720">720 px</option><option value="1200" selected>1200 px</option><option value="2048">2048 px</option></select></label>
        <button type="button" id="verify462" disabled>${icon("check")}${verifyLabel}</button>
        <button type="button" id="svg462" disabled>${icon("download")}${t("تنزيل SVG للطباعة","Download print SVG","Baskı için SVG indir")}</button>
        <p>${t("اختبر المسح قبل الطباعة. حافظ على الهوامش الفاتحة ولا تمدّد الرمز.","Scan before printing. Keep the light margins and original proportions.","Baskıdan önce tara. Açık kenarları ve oranları koru.")}</p>
       </div>
       <div class="mcActions">
        <button type="button" class="primary" id="codeSave" disabled>${icon("download")}${t("تنزيل PNG","Save PNG","PNG indir")}</button>
        <button type="button" id="codeShare" disabled>${shareGlyph}${t("مشاركة","Share","Paylaş")}</button>
       </div>
      </div>
    </div>`;


  const input=q("#codeInput"),canvas=q("#codeCanvas"),save=q("#codeSave"),share=q("#codeShare"),status=q("#codeStatus"),size=q("#codeSize");
  const verify=q("#verify462"),vector=q("#svg462"),extra=q("#codeExtra"),caption=q("#mcCaption");
  let kind="",palette=0,paints=swatches[0].slice(0,4),shape="curved",reader,job,revision=0,timer,png,svg,payload="",cached;
  const sku=()=>kind==="sku";
  const rgb=hex=>[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
  const hex=rgbTriplet=>"#"+rgbTriplet.map(n=>Math.round(n).toString(16).padStart(2,"0")).join("");
  const lum=triplet=>triplet.reduce((sum,c,i)=>{
    c/=255;
    return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
  },0);
  function tones(){
    // Keep dark modules on light stock, including intermediate gradient colors.
    const bg=rgb(paints[3]);
    while(lum(bg)<.78)bg.forEach((v,i)=>{bg[i]=Math.ceil(v+(255-v)*.08)});
    let lowest=21,corrected=hex(bg)!==paints[3];
    const dark=paint=>{
      const a=rgb(paint);
      const ratio=()=>(lum(bg)+.05)/(lum(a)+.05);
      while(ratio()<5.5){a.forEach((v,i)=>{a[i]=Math.floor(v*.94)});corrected=true}
      lowest=Math.min(lowest,ratio());
      return hex(a);
    };
    const start=dark(paints[0]),end=q("#useBlend").checked?dark(paints[1]):start,eye=sku()?start:dark(paints[2]);
    q("#contrast462").textContent=(corrected?t("عدّلنا السطوع للحفاظ على وضوح الرمز","Adjusted brightness for readability","Okunabilirlik için parlaklık ayarlandı"):t("تباين الألوان","Color contrast","Renk kontrastı"))+" · \u2066"+lowest.toFixed(1)+"∶1\u2069";
    return {start,end,eye,bg:hex(bg)};
  }
  function box(x,y,w,h,a=0,b=a,c=a,d=a){
    if(!a&&!b&&!c&&!d)return `M${x} ${y}h${w}v${h}h-${w}Z`;
    const r=x+w,k=y+h;
    return `M${x+a} ${y}H${r-b}Q${r} ${y} ${r} ${y+b}V${k-c}Q${r} ${k} ${r-c} ${k}H${x+d}Q${x} ${k} ${x} ${k-d}V${y+a}Q${x} ${y} ${x+a} ${y}Z`;
  }
  function qrGeometry(bytes){
    const code=window.qrcode(0,"Q");
    code.addData(String.fromCharCode(...bytes),"Byte");code.make();
    const n=code.getModuleCount(),width=(n+10)*10;
    const on=(r,c)=>r>=0&&r<n&&c>=0&&c<n&&code.isDark(r,c);
    let path="",eyes="";
    for(let r=0;r<n;r++)for(let c=0;c<n;c++){
      if(!on(r,c)||(r<7&&(c<7||c>=n-7))||(c<7&&r>=n-7))continue;
      const x=10*(c+5),y=10*(r+5);
      if(shape==="square"||c===6||r===6)path+=box(x,y,10,10);
      else if(shape==="dots")path+=`M${x} ${y+5}a5 5 0 1 0 10 0a5 5 0 1 0-10 0Z`;
      else if(shape==="round")path+=box(x,y,10,10,2.5);
      else{
        const top=on(r-1,c),bottom=on(r+1,c),left=on(r,c-1),right=on(r,c+1);
        path+=box(x,y,10,10,top||left?0:5,top||right?0:5,bottom||right?0:5,bottom||left?0:5);
      }
    }
    const eye=q("#eyeStyle").value,soft=eye!=="square";
    for(const [x,y] of [[50,50],[width-120,50],[50,width-120]]){
      eyes+=box(x,y,70,70,soft?16:0)+box(x+10,y+10,50,50,soft?8:0)+box(x+20,y+20,30,30,eye==="dots"?15:soft?5:0);
    }
    return {path,eyes,width,height:width};
  }
  function barGeometry(value){
    const symbols=[104];
    let sum=104;
    for(let i=0;i<value.length;i++){
      const v=value.charCodeAt(i)-32;
      symbols.push(v);sum+=v*(i+1);
    }
    symbols.push(sum%103,106);
    const width=(24+(symbols.length-1)*11+13)*4,height=Math.max(150,Math.ceil(width*.36));
    let x=48,path="";
    const amplitude=shape==="wave"?height*.013*Number(q("#amplitude").value):0;
    // Only the tips shift. A continuous horizontal band preserves the encoded widths.
    for(const symbol of symbols){
      const pattern=widths[symbol];
      for(let i=0;i<pattern.length;i++){
        const w=Number(pattern[i])*4;
        if(i%2===0){
          const bend=Math.round(amplitude*Math.sin((x+w*.5-48)/(width-96)*Math.PI*2));
          const inset=Math.ceil(height*.07+amplitude);
          path+=box(x,inset+bend,w,height-2*inset,shape==="square"?0:w/2);
        }
        x+=w;
      }
    }
    return {path,eyes:"",width,height};
  }
  const escapeXML=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  function paintCode(value,bytes){
    const identity=[kind,value,shape,q("#eyeStyle").value,q("#amplitude").value].join("\n");
    if(cached?.identity!==identity)cached={identity,...(sku()?barGeometry(value):qrGeometry(bytes))};
    const {width,height,path,eyes}=cached;
    const {start,end,eye,bg}=tones();
    const rows=[];
    if(sku()&&q("#showNumber").checked)rows.push([value,"monospace"]);
    const text=caption.value.trim().replace(/[\u0000-\u001f\u007f]/g,"");
    if(text)rows.push([text,"sans-serif"]);
    const fontSize=Math.round(width*.048),line=Math.ceil(fontSize*1.75),h=height+line*rows.length;
    const target=Number(q("#mcResolution").value);
    const unit=sku()?4:10,scale=Math.max(2,Math.ceil(target*unit/width))/unit;
    canvas.width=Math.round(width*scale);canvas.height=Math.ceil(h*scale);
    const ctx=canvas.getContext("2d");
    ctx.fillStyle=bg;ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.scale(scale,scale);
    const grad=ctx.createLinearGradient(0,0,width,0);
    grad.addColorStop(0,start);grad.addColorStop(1,end);
    ctx.fillStyle=grad;ctx.fill(new window.Path2D(path));
    ctx.fillStyle=eye;if(eyes)ctx.fill(new window.Path2D(eyes),"evenodd");
    let lettering="";
    ctx.textAlign="center";
    rows.forEach(([v,family],i)=>{
      const y=height+line*i+fontSize,dir=family!=="monospace"&&/[\u0600-\u06FF]/.test(v)?"rtl":"ltr";
      ctx.direction=dir;ctx.font=`bold ${fontSize}px ${family}`;
      const font=+(fontSize*Math.min(1,width*.89/Math.max(1,ctx.measureText(v).width))).toFixed(2);
      ctx.font=`bold ${font}px ${family}`;ctx.fillText(v,width/2,y,width*.9);
      lettering+=`<text x="${width/2}" y="${y}" fill="${eye}" text-anchor="middle" direction="${dir}" font-weight="bold" font-size="${font}" font-family="${family}">${escapeXML(v)}</text>`;
    });
    svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${width} ${h}"><defs><linearGradient id="ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${width}" y2="0"><stop stop-color="${start}"/><stop offset="1" stop-color="${end}"/></linearGradient></defs><rect width="100%" height="100%" fill="${bg}"/><path fill="url(#ink)" d="${path}"/><path fill-rule="evenodd" fill="${eye}" d="${eyes}"/>${lettering}</svg>`;
  }


  // Keep scan pixels local and transfer ownership instead of cloning a large buffer.
  const canReadQR=()=>!!window.Worker&&!window.singleEdition&&location.protocol!=="file:";
  function decodeQRImage(source,signal){
    return new Promise((resolve,reject)=>{
      if(!canReadQR()||signal?.aborted)throw Error("unavailable");
      const w=source.naturalWidth||source.width,h=source.naturalHeight||source.height;
      if(!w||!h||w*h>32000000||Math.max(w,h)>16000)throw Error("dimensions");
      const scale=Math.min(1,(window.markResources?.light?1024:1440)/Math.max(w,h));
      const pad=document.createElement("canvas");
      const width=pad.width=Math.max(1,Math.round(w*scale));
      const height=pad.height=Math.max(1,Math.round(h*scale));
      const ctx=pad.getContext("2d");
      ctx.fillStyle="#fff";ctx.fillRect(0,0,width,height);
      ctx.drawImage(source,0,0,width,height);
      const pixels=ctx.getImageData(0,0,width,height).data;
      pad.width=pad.height=0;
      const worker=new window.Worker("./qr-reader.js");
      const fail=()=>finish(undefined);
      const deadline=setTimeout(fail,12000);
      function finish(text){
        clearTimeout(deadline);
        signal?.removeEventListener("abort",fail);
        worker.terminate();
        if(text===undefined)reject(Error("decoder"));else resolve(text);
      }
      worker.onmessage=({data})=>finish(data.text);
      worker.onerror=worker.onmessageerror=fail;
      signal?.addEventListener("abort",fail,{once:true});
      try{worker.postMessage({pixels,width,height},[pixels.buffer]);}catch{fail()}
    });
  }
  async function verifyQR(canvas,expectedText,signal){
    const text=await decodeQRImage(canvas,signal);
    return typeof text==="string"&&text===expectedText;
  }
  function mountReader(host){
    const wrap=document.createElement("div");
    wrap.className="mcFields";
    wrap.style.cssText="display:grid;gap:.8rem;min-width:0;max-width:36rem;margin-inline:auto;width:100%";
    host.append(wrap);
    const cleanup=()=>wrap.remove();
    if(!canReadQR()){
      wrap.textContent=t("افتح مارك ليرن من الموقع في متصفّح حديث لقراءة الرمز.","Open the MarkLearn website in a modern browser to read a QR code.","QR kodunu okumak için MarkLearn sitesini güncel bir tarayıcıda aç.");
      return cleanup;
    }
    wrap.innerHTML=`
      <p>${t("اختر صورة فيها رمز QR واحد. تبقى الصورة على جهازك، ولن تُفتح الروابط تلقائيًا.","Choose a photo with one QR code. The image stays on your device. Links never open automatically.","Tek bir QR kodu içeren fotoğraf seç. Görsel cihazında kalır, bağlantılar otomatik açılmaz.")}</p>
      <input hidden type="file" accept="image/png,image/jpeg,image/webp,image/avif,image/heic,image/heif">
      <button type="button" class="primary">${icon("folder")}${t("اختر صورة","Choose a photo","Fotoğraf seç")}</button>
      <p role="status" aria-atomic="true"></p>
      <textarea readonly hidden dir="auto" rows="4" spellcheck="false" autocomplete="off" style="width:100%;min-width:0;resize:vertical;overflow-wrap:anywhere" aria-label="${t("محتوى الرمز","QR contents","Kod içeriği")}"></textarea>
      <div class="mcActions" hidden>
        <button type="button">${t("نسخ النص","Copy text","Metni kopyala")}</button>
        <button type="button">${t("مسح النتيجة","Clear result","Sonucu temizle")}</button>
      </div>`;
    const field=wrap.querySelector("input"),out=wrap.querySelector("textarea");
    const note=wrap.querySelector("[role=status]"),actions=wrap.querySelector(".mcActions");
    const [pick,copy,clear]=wrap.querySelectorAll("button");
    const errorText=t("تعذّرت القراءة. جرّب لقطة شاشة واضحة بصيغة PNG أو JPG.","Couldn’t read the image. Try a clear PNG or JPG screenshot.","Görsel okunamadı. Net bir PNG veya JPG ekran görüntüsü dene.");
    let task;
    function reset(){
      task?.abort();task=null;
      field.value=out.value=note.textContent="";
      actions.hidden=out.hidden=true;
    }
    pick.onclick=()=>field.click();
    clear.onclick=()=>{reset();pick.focus()};
    field.onchange=async()=>{
      const file=field.files[0];if(!file)return;
      reset();
      if(!file.size||file.size>16*1024*1024||!/^image\/(png|jpeg|webp|avif|heic|heif)$/.test(file.type)){
        note.textContent=t("اختر صورة PNG أو JPG بحجم 16 MB أو أقل.","Choose a PNG or JPG up to 16 MB.","En fazla 16 MB boyutunda bir PNG veya JPG seç.");return;
      }
      const job=task=new AbortController();
      const image=new window.Image(),url=URL.createObjectURL(file);
      const release=()=>{image.removeAttribute("src");URL.revokeObjectURL(url)};
      job.signal.addEventListener("abort",release,{once:true});
      note.textContent=t("جارٍ قراءة الرمز…","Reading the code…","Kod okunuyor…");
      try{
        image.src=url;
        await image.decode();
        if(job.signal.aborted)return;
        const scan=decodeQRImage(image,job.signal);
        release();
        const value=await scan;
        if(job.signal.aborted)return;
        if(!value){
          note.textContent=t("لم أجد نصًا في رمز QR. قصّ الصورة حول الرمز واترك حوافّه كاملة.","No QR text found. Crop closer and keep the full border.","QR metni bulunamadı. Kenarları koruyarak kodun çevresini kırp.");return;
        }
        out.value=value;
        out.hidden=actions.hidden=false;
        note.textContent=t("تمّت القراءة. تأكّد من المصدر قبل استخدام النص.","QR code read. Check the source before using the text.","Kod okundu. Metni kullanmadan önce kaynağını kontrol et.");
      }catch{if(!job.signal.aborted)note.textContent=errorText}
      finally{job.signal.removeEventListener("abort",release);release()}
    };
    copy.onclick=async()=>{
      const job=task;
      if(!job||out.hidden)return;
      try{
        await navigator.clipboard.writeText(out.value);
        if(task===job)note.textContent=t("تم نسخ النص.","Text copied.","Metin kopyalandı.");
      }catch{
        if(task!==job)return;
        out.focus();out.select();
        note.textContent=t("النص محدّد. اختر نسخ من قائمة الجهاز.","Text selected. Use your device’s Copy command.","Metin seçildi. Cihazının Kopyala komutunu kullan.");
      }
    };
    window.addEventListener("pagehide",reset);
    return ()=>{window.removeEventListener("pagehide",reset);reset();cleanup()};
  }

  const supported=key=>Object.prototype.hasOwnProperty.call(names,key);
  const notice=(message,bad=false)=>{
    status.textContent=message;
    if(bad)input.setAttribute("aria-invalid","true");
  };
  function invalidate(clear=false){
    clearTimeout(timer);revision++;job?.abort();job=null;
    png=svg=null;payload="";
    save.disabled=share.disabled=vector.disabled=verify.disabled=true;
    size.textContent=status.textContent="";
    input.removeAttribute("aria-invalid");
    if(clear){canvas.hidden=true;canvas.width=canvas.height=0;cached=null}
  }
  function compose(){
    const raw=input.value, v=raw.trim();
    if(!v)return "";
    if(sku()){
      if(raw.length>48||/[^\x20-\x7e]/.test(raw))throw Error(formHint.sku);
      return raw;
    }
    if(kind==="url"){
      const value=/^https?:\/\//i.test(v)?v:"https://"+v;
      try{
        const link=new URL(value);
        if(!link.hostname.includes(".")||link.username||link.password||/[\s\\]/.test(v)||/^(?!https?:)[a-z][a-z\d+.-]*:/i.test(v)||!/^https?:\/\/[^/]/i.test(value))throw Error();
        return value;
      }catch{throw Error(t("تحقّق من عنوان الموقع. مثال example.com","Check the address, for example example.com","Adresi denetle. Örnek example.com"))}
    }
    const second=q("#codeMore")?.value||"";
    if(kind==="wa"||kind==="tel"){
      const tel=v.replace(/[\s().-]/g,"").replace(/^00/,"+");
      if(!/^\+?[1-9]\d{6,14}$/.test(tel))throw Error(formHint.tel);
      const digits=tel.replace(/^\+/,"");
      return kind==="tel"?"tel:+"+digits:"https://wa.me/"+digits+(second?"?text="+encodeURIComponent(second):"");
    }
    if(kind==="email"){
      if(!/^[\w.+%-]+@[\w.-]+\.[a-z]{2,}$/i.test(v)||/%/.test(v))throw Error(t("تأكّد من عنوان البريد.","Check the email address.","E-posta adresini kontrol et."));
      return "mailto:"+v+(second?"?subject="+encodeURIComponent(second):"");
    }
    if(kind==="wifi"){
      const escapeField=s=>s.replace(/[\\;,":]/g,"\\$&");
      if(/[\n\r]/.test(raw))throw Error(t("اكتب اسم الشبكة في سطر واحد.","Enter the network name on one line.","Ağ adını tek satırda yaz."));
      if(!q("#openWifi").checked&&!second)throw Error(t("أدخل كلمة السر أو اختر شبكة مفتوحة.","Enter the password or select an open network.","Parolayı gir veya açık ağı seç."));
      return "WIFI:T:"+(q("#openWifi").checked?"nopass":"WPA")+";S:"+escapeField(raw)+";"+(q("#openWifi").checked?"":"P:"+escapeField(second)+";")+";";
    }
    return raw;
  }
  function render(){
    let value;
    try{value=compose()}catch(e){invalidate(true);notice(e.message,true);return}
    if(!value){invalidate(true);return}
    const bytes=new TextEncoder().encode(value);
    if(bytes.length>480){
      invalidate(true);notice(t("اختصر المحتوى حتى 480 بايت.","Use up to 480 bytes.","En çok 480 bayt kullan."),true);return;
    }
    const ticket=revision;
    const failed=t("تعذّر الرسم. اختصر النص أو جرّب متصفّحًا أحدث.","Couldn’t draw. Shorten the text or try a newer browser.","Çizilemedi. Metni kısalt veya güncel tarayıcı kullan.");
    try{
      paintCode(value,bytes);
      payload=value;
      canvas.hidden=false;
      size.textContent=(sku()?"Code 128 B":"QR")+" · "+canvas.width+" × "+canvas.height+" px";
      vector.disabled=false;verify.disabled=false;
      canvas.toBlob(blob=>{
        if(ticket!==revision)return;
        if(!blob)return notice(failed);
        png=blob;save.disabled=share.disabled=false;
      },"image/png");
    }catch{invalidate(true);notice(failed)}
  }
  function refresh(delay=0){
    invalidate();
    q("#count462").textContent=sku()?input.value.length+" / 48":new TextEncoder().encode(input.value).length+" B";
    tones();
    if(delay)timer=setTimeout(render,delay);else render();
  }
  function download(file,ext,fallback=false){
    if(!file)return;
    const link=document.createElement("a"),url=URL.createObjectURL(file);
    link.href=url;link.download=(sku()?"mark-code128":"mark-qr")+"."+ext;
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    notice(fallback?t("المشاركة غير متاحة. شارك الصورة من التنزيلات.","Share the image from Downloads.","Görseli İndirilenler’den paylaş."):t("ستجد الملف في التنزيلات.","Look in Downloads.","İndirilenler’e bak."));
  }
  save.onclick=()=>download(png,"png");
  vector.onclick=()=>{if(svg)download(new Blob([svg],{type:"image/svg+xml;charset=utf-8"}),"svg")};
  share.onclick=async()=>{
    if(!png)return;
    const ticket=revision;
    try{
      if(!navigator.share||!navigator.canShare||!window.File)return download(png,"png",true);
      const data={files:[new window.File([png],sku()?"mark-code128.png":"mark-qr.png",{type:"image/png"})]};
      if(!navigator.canShare(data))return download(png,"png",true);
      await navigator.share(data);
    }catch(e){if(ticket===revision&&e.name!=="AbortError")notice(t("تعذّرت المشاركة. نزّل الصورة لتشاركها.","Save the image to share it.","Paylaşmak için görseli kaydet."))}
  };
  verify.onclick=async()=>{
    if(!payload||sku()||job)return;
    const ticket=revision;
    job=new AbortController();verify.disabled=true;
    notice(t("جارٍ فحص الصورة…","Checking the image…","Görsel denetleniyor…"));
    let ok=false;
    try{ok=await verifyQR(canvas,payload,job.signal)}catch{/* A failed check is never a success. */}
    if(ticket!==revision)return;
    job=null;verify.disabled=false;
    notice(ok?t("تمّت قراءة الصورة وتطابق المحتوى.","Scanned image matches your content.","Okunan içerik eşleşti."):t("تعذّرت المطابقة. اختر الشكل التقليدي أو اختصر النص.","Couldn’t verify. Try Classic or shorter text.","Doğrulanamadı. Klasik biçim veya kısa metin dene."));
  };
  function press(attr,key){
    root.querySelectorAll("["+attr+"]").forEach(el=>el.setAttribute("aria-pressed",String(el.getAttribute(attr)===String(key))));
  }
  function panel(name){
    press("data-panel",name);
    for(const el of root.querySelectorAll("[data-section]"))el.hidden=el.dataset.section!==name;
  }
  function colorState(){
    press("data-preset",palette);
    q("#presetName").textContent=swatches[palette]?.[4]||t("ألوانك","Custom","Özel");
    root.querySelectorAll("[data-ink]").forEach((el,i)=>{
      el.value=paints[i];el.parentElement.hidden=(i===2&&sku())||(i===1&&!q("#useBlend").checked);
    });
  }
  function applyPreset(i){
    harmony=0;palette=i;paints=swatches[i].slice(0,4);q("#useBlend").checked=paints[0]!==paints[1];colorState();refresh();
  }
  const styleState=()=>{
    press("data-code-shape",shape);
    q("#mcWave").hidden=shape!=="wave";q("#mcEyes").hidden=sku();q("#mcNumber").hidden=!sku();
  };
  // Build harmonies from the chosen ink instead of sending a brand color to a service.
  let harmony=0;
  function tone(hue,saturation,light){
    const f=n=>{
      const k=(n+hue/30)%12;
      return 255*(light-saturation*Math.min(light,1-light)*Math.max(-1,Math.min(k-3,9-k,1)));
    };
    return hex([f(0),f(8),f(4)]);
  }
  q("#smart462").onclick=()=>{
    const [red,green,blue]=rgb(paints[0]),mx=Math.max(red,green,blue),delta=mx-Math.min(red,green,blue);
    const hue=delta<6?213:((mx===red?(green-blue)/delta:mx===green?2+(blue-red)/delta:4+(red-green)/delta)*60+360)%360;
    const angle=[36,-38,163,-155,16][harmony++%5];
    const next=(hue+angle+360)%360;
    paints=[paints[0],tone(next,.68,.32),tone(hue,.62,.23),tone(next,.66,.974)];
    palette=-1;q("#useBlend").checked=true;colorState();refresh();
  };
  root.addEventListener("click",event=>{
    const control=event.target.closest("button");
    if(!control)return;
    const data=control.dataset;
    if(data.panel)panel(data.panel);
    if(data.preset!==undefined)applyPreset(Number(data.preset));
    if(data.codeShape){shape=data.codeShape;styleState();refresh()}
  });
  q(".mcEdit").addEventListener("input",event=>{
    const el=event.target;
    if(el.dataset.ink!==undefined){
      if(el.dataset.ink==="0")harmony=0;
      paints[Number(el.dataset.ink)]=el.value;palette=-1;colorState();
    }
    if(el.id==="useBlend")colorState();
    if(kind==="wifi"&&q("#codeMore")?.dataset.example){
      if(el===input)q("#codeMore").value="";
      if(el===input||el.id==="codeMore")delete q("#codeMore").dataset.example;
    }
    if(el.id==="openWifi"){
      const pass=q("#codeMore");pass.value="";pass.disabled=el.checked;pass.parentElement.hidden=el.checked;
    }
    refresh(el.type==="checkbox"||el.tagName==="SELECT"?0:110);
  });
  function reset(){
    invalidate(true);input.value="";caption.value="";extra.replaceChildren();
    q("#count462").textContent="";
  }
  function fields(){
    const more={wifi:t("كلمة سر الشبكة","Network password","Ağ parolası"),wa:t("رسالة اختيارية","Optional message","İsteğe bağlı mesaj"),email:t("موضوع اختياري","Optional subject","İsteğe bağlı konu")};
    if(more[kind])extra.innerHTML=`<label>${more[kind]}<input id="codeMore" type="${kind==="wifi"?"password":"text"}" dir="auto" spellcheck="false" autocomplete="${kind==="wifi"?"new-password":"off"}" maxlength="300"></label>`;
    if(kind==="wifi")extra.insertAdjacentHTML("beforeend",`<label class="mcToggle"><input type="checkbox" id="openWifi">${t("شبكة مفتوحة دون كلمة سر","Open network without a password","Parolasız açık ağ")}</label>`);
  }
  q("#codeExample").onclick=()=>{
    input.value=names[kind][3];
    if(q("#codeMore"))q("#codeMore").value=kind==="wifi"?"Mark-Guest-2026":t("أريد معرفة المزيد","I’d like to know more","Bilgi almak istiyorum");
    if(kind==="wifi"){q("#openWifi").checked=false;q("#codeMore").disabled=false;q("#codeMore").parentElement.hidden=false}
    if(kind==="wifi"&&q("#codeMore").value==="Mark-Guest-2026")q("#codeMore").dataset.example="yes";
    refresh();
  };
  q("#clear462").onclick=()=>{reset();fields();input.focus()};
  function sync(){
    const next=location.hash.startsWith(home+"/")?location.hash.slice(home.length+1):"";
    const type=supported(next)?next:"";
    if(type){
      const title=names[type][0];
      document.getElementById("helperTitle").lastChild.textContent=title;
      document.getElementById("sectionName").textContent=title;
    }
    if(type===kind)return;
    reader?.();reader=null;
    reset();kind=type;root.dataset.kind=kind;
    q(".mcHome").hidden=!!kind;q(".mcEdit").hidden=!kind||kind==="scan";
    q("#mcReader").hidden=kind!=="scan";
    if(!kind)return;
    if(kind==="scan"){reader=mountReader(q("#mcReader"));return}
    shape=sku()?"wave":"curved";
    fields();panel("content");
    input.dir=["text","wifi"].includes(kind)?"auto":"ltr";
    input.inputMode=kind==="url"?"url":kind==="email"?"email":["tel","wa"].includes(kind)?"tel":"text";
    input.placeholder=names[kind][3];
    input.maxLength=sku()?256:960;
    q("[for=codeInput]").textContent=labels[kind];q("#codeHint").textContent=formHint[kind];
    q("#codeShapes").innerHTML=groupButtons("code-shape",Object.fromEntries((sku()?["wave","round","square"]:["curved","round","dots","square"]).map(k=>[k,shapes[k]])));
    verify.hidden=sku()||!canReadQR();styleState();colorState();refresh();
  }
  window.addEventListener("pagehide",()=>{if(kind==="wifi"){reset();fields()}});
  window.markCodes={sync};
  sync();
})();

