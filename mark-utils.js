(() => {
  'use strict';
  const lang = document.documentElement.lang.split('-')[0];
  const t = (ar, en, tr) => lang === 'en' ? en : lang === 'tr' ? tr : ar;
  const tools = [];
  function register(group, id, title, hint, mount) {
    tools.push({ group, id: 'util' + id, title, hint, mount });
  }
  function element(parent, tag, value = '') {
    const el = document.createElement(tag);
    el.textContent = value;
    parent.append(el);
    return el;
  }
  function action(host, name, run, primary = false) {
    const button = element(host, 'button', name);
    button.type = 'button';
    if (primary) button.className = 'primary';
    button.addEventListener('click', run);
    return button;
  }
  function field(host, [label, type, value = '', max = 120]) {
    const wrap = element(host, 'label', label);
    const el = element(wrap, Array.isArray(type) ? 'select' : type === 'area' ? 'textarea' : 'input');
    if (Array.isArray(type)) {
      type.forEach((name, i) => { element(el, 'option', name).value = String(i); });
    } else if (type === 'number') {
      Object.assign(el, {type, min: 1, max, step: 1, value, dir:'ltr', inputMode:'numeric'});
    } else {
      Object.assign(el, {dir:'auto', maxLength:type === 'area' ? 20000 : max, placeholder:value});
      if (type === 'area') el.rows = 5;
    }
    return el;
  }
  function download(blob, filename) {
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(link.href), 30000);
  }
  const copy = t('نسخ النتيجة','Copy result','Sonucu kopyala');
  const save = t('تنزيل','Download','İndir');
  const empty = t('أدخل البيانات لترى النتيجة هنا.','Fill the fields to see the result here.','Sonucu görmek için alanları doldur.');
  const invalid = t('أدخل أرقامًا صحيحة ضمن الحدود الموضحة.','Enter whole numbers within the limits.','Belirtilen aralıkta tam sayı gir.');
  const input = [t('النص','Text','Metin'), 'area'];
  const lines = [t('كل سطر على حدة','One item per line','Her satıra bir öğe'), 'area'];
  const clean = s => s.split(/\r?\n/).map(v => v.trim()).filter(Boolean);
  const ok = inputs => inputs.every(el => el.value.trim() && el.validity.valid);
  function calculator(id, title, hint, fields, calculate, group = 'text') {
    register(group, id, title, hint, host => {
      const controls = fields.map(f => field(host, f));
      const preview = element(host, 'pre');
      preview.dir = 'auto';
      preview.style.whiteSpace = 'pre-wrap';
      preview.style.overflowWrap = 'anywhere';
      preview.style.maxHeight = '19rem';
      preview.style.overflowY = 'auto';
      preview.tabIndex = 0;
      let result;
      const clipboard = action(host, copy, async () => {
        try {
          await navigator.clipboard.writeText(result);
          status.textContent = t('تم النسخ','Copied','Kopyalandı');
        } catch {
          window.getSelection()?.selectAllChildren(preview);
          status.textContent = t('انسخ النص المحدد يدويًا.','Copy the selection manually.','Seçimi elle kopyala.');
        }
      }, true);
      const extension = id === 'captions' ? '.srt' : id === 'checklist' ? '.md' : '.txt';
      const file = action(host, save + ' ' + extension, () => download(new Blob([result], {type:'text/plain;charset=utf-8'}), 'mark-' + id + extension));
      const status = element(host, 'output');
      function update() {
        status.textContent = '';
        result = ok(controls) ? calculate(...controls.map(el => el.type === 'number' ? el.valueAsNumber : el.value)) : '';
        preview.textContent = result || (controls.some(el => !el.validity.valid) ? invalid : empty);
        clipboard.disabled = file.disabled = !result;
      }
      controls.forEach(el => el.addEventListener('input', update));
      update();
    });
  }

  const promptFields = [
    [t('ماذا تريد أن تنجز؟','Task','Görev'), 'area', t('اشرح لي تصميم تطبيق','Explain app design','Uygulama tasarımını açıkla')],
    [t('لمن؟','Audience','Hedef kitle'), 'text', t('مبتدئ يستخدم الهاتف','A beginner on mobile','Telefon kullanan yeni başlayan')],
    [t('شكل الإجابة','Format','Yanıt biçimi'), 'text', t('3 خطوات ومثال','3 steps and an example','3 adım ve bir örnek')]
  ];
  calculator('brief', t('صانع الطلب','Prompt builder','İstem oluşturucu'),
    t('حدّد المهمة والجمهور والنتيجة ثم انسخ طلبك لأي مساعد.','Set a task, audience and format, then copy your prompt into any assistant.','Görevi, kitleyi ve biçimi belirle, istemini istediğin asistana kopyala.'),
    promptFields, (...values) => values.map((v,i) => promptFields[i][0] + '\n' + v.trim()).join('\n\n') + '\n\n' +
      t('إذا نقصتك معلومة مهمة، اسألني قبل البدء.','Ask me first if essential information is missing.','Gerekli bilgi eksikse başlamadan önce bana sor.'));
  calculator('mask', t('إخفاء بيانات التواصل','Mask contact details','İletişim bilgilerini gizle'),
    t('يخفي البريد وأرقام الهاتف المحتملة، راجع النتيجة قبل مشاركتها.','Masks likely emails and phone numbers. Check the result before sharing.','Olası e-posta ve telefonları gizler. Paylaşmadan önce sonucu gözden geçir.'),
    [input], s => s.replace(/[^\s<>]+/gu, token => token.includes('@') && token.slice(token.indexOf('@')+1).includes('.') ? '[' + t('بريد','email','e-posta') + ']' : token)
      .replace(/\+?\(?\p{Nd}(?:[ ().-]*\p{Nd}){6,}/gu,'[' + t('رقم','number','numara') + ']'));
  calculator('unique', t('تنظيف القوائم','Clean up lists','Listeyi temizle'),
    t('احذف السطور الفارغة والمكررة مع إبقاء الترتيب.','Remove blank and duplicate lines in their original order.','Sırayı koruyarak boş ve tekrarlanan satırları kaldır.'),
    [lines], s => [...new Set(clean(s))].join('\n'));
  calculator('speech', t('مدة الإلقاء','Speaking time','Konuşma süresi'),
    t('قدّر طول تسجيل شرحك حسب سرعتك.','Estimate how long your narration will take.','Anlatımının ne kadar süreceğini hesapla.'),
    [input,[t('كلمة في الدقيقة','Words per minute','Dakikada kelime') + ' (1–400)','number',135,400]], (s, speed) => {
      const n = s.trim().split(/\s+/u).length;
      const duration = Math.ceil(n * 60 / speed);
      return t('عدد الكلمات','Words','Kelime sayısı') + '  ' + n + '\n' + t('دقيقة','Minutes','Dakika') + '  ' + Math.floor(duration/60) + '   ' + t('ثانية','Seconds','Saniye') + '  ' + duration % 60;
    });
  calculator('replace',t('تعديل المصطلحات','Replace terms','Terimleri değiştir'),
    t('استبدل كل تطابق حرفي في نص الدرس دفعة واحدة.','Replace every exact match in a lesson at once.','Dersteki tüm tam eşleşmeleri tek seferde değiştir.'),
    [input,[t('ابحث عن','Find','Ara'),'text'],[t('استبدله بـ','Replace with','Yerine yaz'),'text']], (s,a,b) => s.split(a).join(b));
  calculator('compare', t('مقارنة قائمتين','Compare lists','Listeleri karşılaştır'),
    t('ضع كل فكرة في سطر لتعرف ما أضيف وما حُذف.','Write one idea per line to find additions and removals.','Eklenen ve çıkarılanları bulmak için her fikri ayrı satıra yaz.'),
    [[t('قبل','Before','Önce'),'area'],[t('بعد','After','Sonra'),'area']], (a,b) => {
      const first = new Set(clean(a)), last = new Set(clean(b));
      const diff = (x,y) => [...x].filter(v => !y.has(v)).join('\n') || '—';
      return t('أُضيف','Added','Eklenen') + '\n' + diff(last,first) + '\n\n' + t('حُذف','Removed','Çıkarılan') + '\n' + diff(first,last);
    });
  calculator('checklist', t('قائمة مهام Markdown','Markdown checklist','Markdown görev listesi'),
    t('حوّل خطوات الدرس إلى مهام تتبّعها في GitHub.','Turn steps into tasks you can track on GitHub.','Adımları GitHub üzerinde izleyebileceğin görevlere dönüştür.'),
    [lines], s => clean(s).map(v => '- [ ] ' + v.replace(/^[-*]\s+(?:\[ \]\s+)?/u,'')).join('\n'));
  function stamp(seconds) {
    return [Math.floor(seconds/3600), Math.floor(seconds/60)%60,seconds%60].map(v => String(v).padStart(2,'0')).join(':') + ',000';
  }
  calculator('captions',t('كتابة نص فيديو SRT','SRT subtitles','SRT altyazı'),
    t('اكتب كل جملة في سطر وحدد مدتها الثابتة، ثم نزّل ملف الترجمة.','Type one sentence per line, set a fixed duration and download subtitles.','Her satıra bir cümle yaz, sabit süreyi ayarla ve altyazıyı indir.'),
    [lines,[t('ثوانٍ لكل سطر','Seconds per line','Satır başına saniye') + ' (1–30)','number',4,30]],
    (s,d) => clean(s).map((line,i) => [i+1,stamp(d*i) + ' --> ' + stamp(d*(i+1)),line].join('\n')).join('\n\n'));

  calculator('ratio', t('نسبة الأبعاد','Aspect ratio','En boy oranı'),
    t('احسب الارتفاع المناسب لعرض جديد من دون تمديد الصورة.','Calculate height at a new width without stretching an image.','Görseli germeden yeni genişliğe uygun yüksekliği hesapla.'),
    [t('العرض الأصلي','Original width','İlk genişlik'),t('الارتفاع الأصلي','Original height','İlk yükseklik'),t('العرض الجديد','New width','Yeni genişlik')].map((v,i) => [v + ' (1–16000 px)','number',[1920,1080,1280][i],16000]),
    (w,h,x) => {
      const gcd = (a,b) => b ? gcd(b,a%b) : a;
      const factor = gcd(w,h);
      return w/factor + ':' + h/factor + '\n' + x + ' × ' + Math.max(1, Math.round(x*h/w)) + ' px';
    },'media');
  calculator('bitrate', t('حجم الفيديو','Video size','Video boyutu'),
    t('قدّر حجم الملف من المدة ومجموع معدلي نقل الصوت والصورة.','Estimate file size from duration and combined audio and video bitrate.','Süre ve toplam ses ve görüntü bit hızından dosya boyutunu tahmin et.'),
    [[t('المدة بالثواني','Seconds','Saniye') + ' (1–86400)','number',60,86400],[t('المعدل الكلي','Total bitrate','Toplam bit hızı') + ' (1–500000 kbps)','number',4000,500000]],
    (d,b) => '≈ ' + (d*b/8000).toFixed(3) + ' MB','media');


  const size = bytes => bytes < 1000000 ? (bytes/1000).toFixed(2) + ' KB' : (bytes/1000000).toFixed(3) + ' MB';
  const imageHint = t('اختر صورة من جهازك','Choose an image','Görsel seç') + ' · PNG / JPEG / WebP · 12 MB · 24 MP';
  const limit = t('أقصى طول للضلع','Longest side','En uzun kenar') + ' (1–2048 px)';
  function picture(id, title, hint, fields, draw) {
    register('media',id,title,hint,host => {
      const picker = element(element(host,'label',imageHint),'input');
      picker.type = 'file';
      picker.accept = 'image/png,image/jpeg,image/webp';
      const controls = fields.map(f => field(host,f));
      const canvas = element(host,'canvas');
      canvas.style.cssText = 'max-width:100%;max-height:19rem;object-fit:contain;margin:auto;border-radius:12px';
      canvas.hidden = true;
      canvas.setAttribute('aria-label',title);
      canvas.setAttribute('role','img');
      const status = element(host,'output');
      const colors = element(host,'div');
      colors.style.cssText = 'display:flex;gap:8px;flex-wrap:wrap';
      let image, reader, current, frame, generation = 0;
      const jpeg = id === 'compress';
      const palette = id === 'palette';
      const extension = jpeg ? '.jpg' : palette ? '.txt' : '.png';
      const saveBtn = action(host,save + ' ' + extension, () => {
        if (current) download(current,'mark-' + id + extension);
      }, true);
      const problem = t('تعذّر فتح الصورة أو تصديرها. جرّب صورة أصغر بصيغة مدعومة.','Unable to read or export. Try a smaller supported image.','Görsel açılamadı veya kaydedilemedi. Desteklenen daha küçük bir görsel seç.');
      function reset() {
        window.cancelAnimationFrame(frame);
        generation++;
        current = null;
        saveBtn.disabled = true;
        colors.replaceChildren();
        status.textContent = '';
      }
      function dispose() {
        reset();
        reader?.abort();
        if (image) image.onload = image.onerror = null;
        reader = image = null;
        canvas.width = 0;
        canvas.hidden = true;
      }
      function render() {
        reset();
        if (!image?.naturalWidth) return;
        if (!ok(controls)) {
          canvas.hidden = true;
          status.textContent = controls.some(el => !el.validity.valid) ? invalid : empty;
          return;
        }
        const version = generation;
        frame = requestAnimationFrame(() => {
          try {
            const values = controls.map(el => el.type === 'text' ? el.value.trim() : Number(el.value));
            const w = image.naturalWidth, h = image.naturalHeight;
            const max = id === 'resize' ? values[0] : palette ? 128 : 2048;
            const scale = Math.min(1,max/Math.max(w,h));
            const width = Math.max(1, Math.round(w*scale)), height = Math.max(1, Math.round(h*scale));
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            const swatches = draw(ctx,image,width,height,...values);
            canvas.hidden = false;
            if (palette) {
              if (!swatches.length) { status.textContent = problem; return; }
              for (const hex of swatches) {
                const label = element(colors,'span');
                label.style.cssText = 'display:inline-flex;gap:6px;align-items:center;direction:ltr;user-select:all';
                const chip = element(label,'span');
                chip.style.cssText = 'display:inline-block;height:26px;width:26px;border:1px solid var(--line);border-radius:8px;background:' + hex;
                label.append(hex);
              }
              current = new Blob([swatches.join('\n')],{type:'text/plain'});
              saveBtn.disabled = false;
            } else {
              canvas.toBlob(blob => {
                if (version !== generation) return;
                if (!blob) { status.textContent = problem; return; }
                current = blob;
                saveBtn.disabled = false;
                status.dir = 'ltr';
                status.textContent = w + ' × ' + h + ' · ' + size(picker.files[0].size) + ' → ' + canvas.width + ' × ' + canvas.height + ' · ' + size(blob.size);
              },jpeg ? 'image/jpeg' : 'image/png',jpeg ? values[0]/100 : undefined);
            }
          } catch {
            canvas.hidden = true;
            status.textContent = problem;
          }
        });
      }
      saveBtn.disabled = true;
      picker.addEventListener('change', () => {
        dispose();
        const file = picker.files[0];
        if (!file) return;
        const fail = () => { dispose(); status.textContent = problem; };
        if (file.size > 12000000 || !['image/jpeg','image/webp','image/png'].includes(file.type)) return fail();
        status.textContent = t('جارٍ تجهيز الصورة…','Preparing image…','Görsel hazırlanıyor…');
        const source = reader = new FileReader();
        source.onerror = fail;
        source.onload = () => {
          if (source !== reader) return;
          const photo = image = new window.Image();
          photo.onerror = fail;
          photo.onload = () => photo.naturalWidth * photo.naturalHeight > 24000000 ? fail() : render();
          photo.src = source.result;
        };
        source.readAsDataURL(file);
      });
      controls.forEach(el => el.addEventListener('input',render));
      return dispose;
    });
  }

  picture('resize', t('تصغير الصور','Resize images','Görseli küçült'),
    t('قلّل أبعاد الصورة مع حفظ تناسبها وشفافيتها.','Shrink an image while preserving proportions and transparency.','Oranı ve şeffaflığı koruyarak görseli küçült.'),
    [[limit,'number',1080,2048]],(ctx,image,w,h) => ctx.drawImage(image,0,0,w,h));
  picture('compress', t('ضغط JPEG','JPEG compression','JPEG sıkıştırma'),
    t('جرّب مستوى الجودة وقارن الحجم مع الأصل بخلفية بيضاء وحد 2048 بكسل.','Adjust quality and compare sizes with a white background and a 2048 px cap.','Beyaz zeminde ve en fazla 2048 px ile kaliteyi ayarla, boyutları karşılaştır.'),
    [[t('الجودة','Quality','Kalite') + ' (1–100)','number',78,100]],(ctx,image,w,h) => {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0,0,w,h);
      ctx.drawImage(image,0,0,w,h);
    });
  picture('avatar',t('صورة ملف شخصي','Profile photo','Profil fotoğrafı'),
    t('حوّل وسط الصورة إلى دائرة بخلفية شفافة.','Crop a circle from the center of a photo with a transparent background.','Fotoğrafın ortasını şeffaf zeminli bir daire olarak kırp.'),
    [[t('القطر','Diameter','Çap') + ' (1–2048 px)','number',512,2048]],(ctx,image,w,h,d) => {
      const side = Math.min(image.naturalWidth,image.naturalHeight);
      ctx.canvas.width = ctx.canvas.height = d;
      ctx.arc(d/2,d/2,d/2,0,Math.PI*2);
      ctx.clip();
      ctx.drawImage(image,(image.naturalWidth-side)/2,(image.naturalHeight-side)/2,side,side,0,0,d,d);
    });
  picture('palette',t('ألوان من صورة','Image palette','Görsel paleti'),
    t('استخرج حتى 6 ألوان شائعة واحفظ أكواد HEX.','Extract up to 6 common colors and save their HEX codes.','En sık görülen 6 renge kadar seç ve HEX kodlarını kaydet.'),
    [], (ctx,image,w,h) => {
      ctx.drawImage(image,0,0,w,h);
      const {data} = ctx.getImageData(0,0,w,h);
      const bins = new Map();
      for (let i=0;i<data.length;i+=4) {
        if (data[i+3] < 128) continue;
        const key = (data[i]>>5)*64 + (data[i+1]>>5)*8 + (data[i+2]>>5);
        const bin = bins.get(key) || {n:0,rgb:[0,0,0]};
        for (let j=0;j<3;j++) bin.rgb[j] += data[i+j];
        bin.n++;
        bins.set(key,bin);
      }
      return [...bins.values()].sort((a,b)=>b.n-a.n).slice(0,6).map(bin => '#' + bin.rgb.map(c => Math.round(c/bin.n).toString(16).padStart(2,'0')).join('').toUpperCase());
    });
  picture('credit',t('توقيع الصور','Photo credit','Görsele imza ekle'),
    t('ضع اسمك أعلى الصورة أو أسفلها واحفظ نسخة حتى 2048 بكسل.','Add your name to the top or bottom and save a copy up to 2048 px.','Adını üste veya alta ekle ve en fazla 2048 px olarak kaydet.'),
    [[t('التوقيع','Signature','İmza'),'text','Mark',60],[t('الموقع','Position','Konum'),[t('أسفل','Bottom','Alt'),t('أعلى','Top','Üst')]]],
    (ctx,image,w,h,name,top) => {
      ctx.drawImage(image,0,0,w,h);
      const size = Math.max(1,Math.round(Math.min(w,h)*.062));
      const y = top ? 0 : h-size*2;
      ctx.fillStyle = 'rgba(0,0,0,.65)';
      ctx.fillRect(0,y,w,size*2);
      ctx.fillStyle = '#fff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = 'bold ' + size + 'px sans-serif';
      ctx.fillText(name,w/2,y+size,w*.92);
    });
  picture('turn',t('تدوير وعكس','Rotate and mirror','Döndür ve yansıt'),
    t('صحّح اتجاه الصورة واحفظ نسخة حتى 2048 بكسل.','Correct orientation and save a copy up to 2048 px.','Yönü düzelt ve en fazla 2048 px olarak kaydet.'),
    [[t('الاتجاه','Orientation','Yön'),[t('يمين','Right','Sağ') + ' 90°',t('يسار','Left','Sol') + ' 90°','180°',t('مرآة أفقية','Mirror horizontally','Yatay yansıt')]]],
    (ctx,image,w,h,mode) => {
      if (mode < 2) { ctx.canvas.width = h; ctx.canvas.height = w; }
      ctx.translate(ctx.canvas.width/2,ctx.canvas.height/2);
      if (mode === 3) ctx.scale(-1,1);
      else ctx.rotate([.5,-.5,1][mode]*Math.PI);
      ctx.drawImage(image,-w/2,-h/2,w,h);
    });

  window.markUtils = tools;
})();

