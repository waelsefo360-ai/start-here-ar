(() => {
  'use strict';
  const side = 320, count = side * side;
  // This file doubles as a dedicated inference worker. No photo data leaves the device.
  if (typeof document === 'undefined') {
    const worker = globalThis;
    worker.onmessage = async ({data}) => {
      try {
        worker.importScripts('./ort.wasm.min.js');
        const ort = worker.ort;
        Object.assign(ort.env.wasm, {numThreads:1, simd:false, proxy:false, wasmPaths:new URL('./',location.href).href});
        const session = await ort.InferenceSession.create(new URL('./u2netp.onnx',location.href).href,
          {executionProviders:['wasm'], executionMode:'sequential'});
        worker.postMessage('processing');
        const input = new Float32Array(count * 3);
        let max = 1;
        for (let i=0;i<data.length;i+=4) max = Math.max(max,data[i],data[i+1],data[i+2]);
        for (let p=0;p<count;p++) {
          input[p] = (data[4*p]/max - .485)/.229;
          input[count+p] = (data[4*p+1]/max - .456)/.224;
          input[2*count+p] = (data[4*p+2]/max - .406)/.225;
        }
        const output = session.outputNames[0];
        const results = await session.run({[session.inputNames[0]]:new ort.Tensor('float32',input,[1,3,side,side])},[output]);
        const mask = results[output].data;
        let lo = Infinity, hi = -Infinity;
        for (const value of mask) { lo = Math.min(lo,value); hi = Math.max(hi,value); }
        if (!(hi-lo > .08)) { worker.postMessage('unclear'); return; }
        const alpha = new Uint8ClampedArray(count);
        for (let p=0;p<count;p++) alpha[p] = (mask[p]-lo)*255/(hi-lo);
        worker.postMessage(alpha,[alpha.buffer]);
      } catch {
        worker.postMessage('error');
      }
    };
    return;
  }

  const lang = document.documentElement.lang;
  const t = (ar,en,tr) => lang === 'en' ? en : lang === 'tr' ? tr : ar;
  const title = t('إزالة الخلفية بالذكاء الاصطناعي','AI background removal','Yapay zekâ ile arka planı kaldır');
  const hint = t('اختر صورة بموضوع واضح واحفظها بخلفية شفافة من دون رفعها إلى خادم.',
    'Pick a photo with a clear subject and save a transparent PNG without uploading it.',
    'Belirgin bir nesne içeren fotoğraf seç ve sunucuya göndermeden şeffaf PNG olarak kaydet.');
  const advice = t('تعذّر تمييز العنصر. جرّب صورة أوضح بإضاءة جيدة.','No clear subject found. Try a well-lit photo.','Nesne algılanamadı. Aydınlık bir fotoğraf dene.');
  const error = t('تعذّر تشغيل النموذج. تحقق من اتصالك وأعد المحاولة في متصفح حديث.','Could not run the model. Check your connection and retry in a recent browser.','Model çalışmadı. Bağlantını kontrol et ve güncel bir tarayıcıda tekrar dene.');
  const format = t('اختر صورة صالحة ضمن الحدود الموضحة.','Choose a supported photo within the limits.','Belirtilen sınırlar içinde geçerli bir fotoğraf seç.');
  function add(parent,tag,text = '') {
    const el = document.createElement(tag);
    el.textContent = text;
    parent.append(el);
    return el;
  }
  function mount(host) {
    const picker = add(add(host,'label',t('الصورة','Photo','Fotoğraf') + ' · JPG / PNG / WebP · 12 MB · 24 MP'),'input');
    picker.type = 'file';
    picker.accept = 'image/png,image/jpeg,image/webp';
    add(host,'small',t('عند أول تشغيل ينزّل المتصفح حوالي 14.4 MB. أطول ضلع للنتيجة 2048 بكسل كحد أقصى.',
      'First run downloads about 14.4 MB. Output is limited to 2048 px on the longest side.',
      'İlk kullanımda yaklaşık 14.4 MB indirilir. Çıktının uzun kenarı en fazla 2048 pikseldir.'));
    if(location.protocol==='file:'){
      const back=add(host,'a',t('افتح العزل على الموقع','Open the online edition','Sitede aç'));
      back.href='https://waelsefo360-ai.github.io/start-here-ar/'+(lang==='ar'?'':lang+'.html')+'#learn/cutout';
      picker.disabled=true;return;
    }
    const canvas = add(host,'canvas');
    canvas.role = 'img';
    canvas.setAttribute('aria-label',t('معاينة الصورة','Photo preview','Fotoğraf önizlemesi'));
    canvas.style.cssText = 'max-width:100%;max-height:42vh;width:auto;height:auto;justify-self:center;margin:auto;border-radius:12px;background:repeating-conic-gradient(#d6d7db 0% 25%,#fff 25% 50%) 0 0/20px 20px';
    const ctx = canvas.getContext('2d');
    const small = document.createElement('canvas');
    small.width = small.height = side;
    const low = small.getContext('2d',{willReadFrequently:true});
    const start = add(host,'button',t('إزالة الخلفية','Remove background','Arka planı kaldır'));
    start.className = 'primary';
    const status = add(host,'output');
    status.setAttribute('aria-live','polite');
    const progress=add(host,'progress');progress.max=100;progress.hidden=true;progress.setAttribute('aria-label',title);
    const pack=window.markPacks.packs.cut;
    let pending=null;
    const showProgress=()=>{
      if(!pending)return;
      progress.hidden=!pack.pending;progress.value=pack.last;
      status.textContent=pack.pending?pack.name+' · '+pack.readout.textContent:pack.message;
    };
    const unsubscribe=window.markPacks.subscribe(changed=>{if(changed===pack)showProgress()});
    const adjust = add(host,'label',t('حدود العنصر','Edge adjustment','Kenar ayarı'));
    const edge = add(adjust,'input');
    Object.assign(edge,{type:'range',min:-40,max:40,value:0});
    edge.style.accentColor = 'var(--activeText)';
    const original = t('اعرض الأصل','Show original','Orijinali göster');
    const compare = add(host,'button',original);
    const save = add(host,'button',t('تنزيل PNG شفاف','Download transparent PNG','Şeffaf PNG indir'));
    save.className = 'primary';
    const depth = add(host,'button',t('جرّبها بتأثير 3D','Try the 3D effect','3D efektini dene'));
    const busy = t('إلغاء المعالجة','Cancel processing','İşlemi iptal et');
    const run = start.textContent;
    for (const b of [start,compare,save,depth]) b.type = 'button';

    let worker, image, reader, mask, blob, timeout, frame, encodeTimer, revision = 0, before = false;
    function visible(el,show) { el.style.display = show ? '' : 'none'; }
    function loaded(show) {
      for (const el of [compare,adjust,save,depth]) visible(el,show);
      visible(start,!show);
    }
    function stop(message) {
      pending=null;progress.hidden=true;
      clearTimeout(timeout);
      worker?.terminate();
      worker = null;
      start.textContent = run;
      status.textContent = message;
    }
    function clear() {
      stop('');
      revision++;
      clearTimeout(encodeTimer);
      window.cancelAnimationFrame(frame);
      reader?.abort();
      if (image) image.onload = image.onerror = null;
      image = reader = mask = blob = null;
      start.disabled = true;
      edge.value = '0';
      before = false;
      compare.textContent = original;
      canvas.width = 0;
      visible(canvas,false);
      loaded(false);
    }
    function drawPhoto() {
      ctx.clearRect(0,0,canvas.width,canvas.height);
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
    }
    function render() {
      drawPhoto();
      if (before) return;
      const pixels = low.createImageData(side,side);
      const offset = Number(edge.value);
      for (let i=0;i<count;i++) {
        const a = Math.max(0,Math.min(1,(mask[i] + offset - 45)/165));
        pixels.data[i*4+3] = 255 * a * a * (3-2*a);
      }
      low.putImageData(pixels,0,0);
      ctx.globalCompositeOperation = 'destination-in';
      ctx.drawImage(small,0,0,canvas.width,canvas.height);
      ctx.globalCompositeOperation = 'source-over';
      if (blob) return;
      encodeTimer = setTimeout(encode,120);
    }
    function encode() {
      const current = revision;
      canvas.toBlob(file => {
        if (current !== revision) return;
        blob = file;
        save.disabled = depth.disabled = compare.disabled = !file;
        status.textContent = file ? t('راجع الحواف قبل التنزيل. المربعات تشير إلى الشفافية.','Check the edges before saving. Squares indicate transparency.','Kaydetmeden önce kenarları kontrol et. Kareler şeffaf alanı gösterir.') : format;
      },'image/png');
    }
    function redraw() {
      revision++;
      clearTimeout(encodeTimer);
      window.cancelAnimationFrame(frame);
      before = false;
      compare.textContent = original;
      save.disabled = depth.disabled = compare.disabled = true;
      blob = null;
      frame = requestAnimationFrame(render);
    }
    picker.onchange = () => {
      clear();
      const file = picker.files[0];
      if (!file) return;
      const fail = () => { clear(); status.textContent = format; };
      if (file.size > 12000000 || !picker.accept.split(',').includes(file.type)) return fail();
      const source = reader = new FileReader();
      source.onerror = fail;
      source.onload = () => {
        if (reader !== source) return;
        const photo = image = new window.Image();
        photo.onerror = fail;
        photo.onload = () => {
          const w = photo.naturalWidth, h = photo.naturalHeight;
          if (w*h > 24000000 || !w || !h) return fail();
          const scale = Math.min(1,2048/Math.max(w,h));
          canvas.width = Math.max(1,Math.round(w*scale));
          canvas.height = Math.max(1,Math.round(h*scale));
          drawPhoto();
          visible(canvas,true);
          start.disabled = false;
          status.textContent = canvas.width + ' × ' + canvas.height + ' px';
        };
        photo.src = source.result;
      };
      source.readAsDataURL(file);
    };
    start.onclick = async () => {
      if(pending){pack.pending?.abort();stop(t('أُوقف التنزيل','Stopped','Durduruldu'));return}
      if (worker) { stop(''); return; }
      try {
        if(!pack.ready&&window.caches&&location.protocol!=='file:'){
          const active=pending={};
          start.textContent=t('إلغاء التنزيل','Cancel download','İndirmeyi iptal et');
          try{const waiting=window.markPacks.start('cut');showProgress();await waiting}
          catch{if(active===pending)stop(pack.message||error);return}
          if(active!==pending)return;
          pending=null;progress.hidden=true;
        }
        low.fillStyle = '#fff';
        low.fillRect(0,0,side,side);
        low.drawImage(canvas,0,0,side,side);
        const data = low.getImageData(0,0,side,side).data;
        const task = worker = new window.Worker('./mark-cut.js');
        start.textContent = busy;
        status.textContent = t('تجهيز نموذج العزل…','Preparing the model…','Model hazırlanıyor…');
        timeout = setTimeout(() => stop(error),120000);
        task.onerror = () => { if (task === worker) stop(error); };
        task.onmessage = event => {
          if (worker !== task) return;
          if (event.data === 'processing') {
            status.textContent = t('يجري عزل العنصر على جهازك…','Isolating the subject on your device…','Nesne cihazında ayrılıyor…');
            return;
          }
          if (event.data === 'unclear') return stop(advice);
          if (!(event.data instanceof Uint8ClampedArray)) return stop(error);
          mask = event.data;
          stop('');
          loaded(true);
          redraw();
        };
        task.postMessage(data,[data.buffer]);
      } catch { stop(error); }
    };
    edge.oninput = redraw;
    compare.onclick = () => {
      before = !before;
      compare.textContent = before ? t('اعرض النتيجة','Show result','Sonucu göster') : original;
      if (before) drawPhoto();
      else render();
    };
    save.onclick = () => {
      if (!blob) return;
      const link = add(host,'a');
      link.href = URL.createObjectURL(blob);
      link.download = 'mark-cutout.png';
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href),30000);
    };
    depth.onclick = () => {
      if (!blob) return;
      window.markCutResult = blob;
      navigate('#learn/depth');
    };
    clear();
    return ()=>{unsubscribe();clear()};
  }
  window.markCut = {id:'cutout',group:'media',title,hint,mount};
})();

