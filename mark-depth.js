"use strict";
(()=>{
  // As in mark-cut, the same local script runs in a dedicated worker.
  if(typeof document==="undefined"){
    const raster=rasterizer();
    let mesh;
    globalThis.onmessage=({data})=>{
      if(data.mesh)mesh=data.mesh;
      const {id,revision}=data;
      globalThis.postMessage({id,revision,image:raster(mesh,data)});
    };
    return;
  }
  const lang=document.documentElement.lang;
  const t=(ar,en,tr)=>lang==="ar"?ar:lang==="tr"?tr:en;
  const script=document.currentScript?.src;

  // Downsample once. Transparent regions have no faces and no exported vertices.
  function relief(image){
    const w=image.naturalWidth||image.width,h=image.naturalHeight||image.height;
    if(!(w>0&&h>0))return;
    const scale=152/Math.max(w,h);
    const cols=Math.max(2,Math.round(w*scale)), rows=Math.max(2,Math.round(h*scale));
    const surface=document.createElement("canvas");
    surface.width=cols;surface.height=rows;
    const ctx=surface.getContext("2d");
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(image,0,0,cols,rows);
    const pixels=ctx.getImageData(0,0,cols,rows).data;
    const ids=new Int32Array(cols*rows).fill(-1),colors=[],points=[],levels=[],indices=[];
    function vertex(i){
      if(ids[i]>=0)return ids[i];
      points.push((2*(i%cols)/(cols-1)-1)*w/Math.max(w,h),(1-2*Math.floor(i/cols)/(rows-1))*h/Math.max(w,h),0);
      colors.push(pixels[i*4],pixels[i*4+1],pixels[i*4+2],255);
      let total=0,weight=0;
      for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
        if(i%cols+dx<0||i%cols+dx>=cols)continue;
        const j=4*(i+dy*cols+dx);
        if(!(pixels[j+3]>=96))continue;
        const factor=(dx?1:2)*(dy?1:2);
        total+=factor*(.2126*pixels[j]+.7152*pixels[j+1]+.0722*pixels[j+2]);
        weight+=factor;
      }
      ids[i]=levels.length;
      levels.push(total/(255*weight)-.5);
      return ids[i];
    }
    function face(a,b,c){
      if(pixels[a*4+3]>=96&&pixels[b*4+3]>=96&&pixels[c*4+3]>=96)
        indices.push(vertex(a),vertex(b),vertex(c));
    }
    for(let y=0;y<rows-1;y++)for(let x=0;x<cols-1;x++){
      const a=y*cols+x,b=a+1,c=a+cols,d=c+1;
      if(pixels[a*4+3]>=96&&pixels[d*4+3]>=96){face(a,c,d);face(a,d,b)}
      else{face(a,c,b);face(b,c,d)}
    }
    if(!indices.length)return;
    return {xyz:new Float32Array(points),rgb:new Uint8Array(colors),faces:new Uint32Array(indices),
      levels:new Float32Array(levels),view:new Float32Array(points.length)};
  }

  // Orthographic projection with a software depth buffer also works without WebGL.
  function renderer(W,H){
    const zBuffer=new Float32Array(W*H),frame=new globalThis.ImageData(W,H),rgba=frame.data;
    return function render({xyz,rgb,faces,view:v},yaw,pitch,zoom){
      const sy=Math.sin(yaw),cy=Math.cos(yaw),sx=Math.sin(pitch),cx=Math.cos(pitch);
      const k=H*.412*zoom;
      zBuffer.fill(-Infinity);rgba.fill(0);
      for(let i=0;i<xyz.length;i+=3){
        const x=xyz[i],y=xyz[i+1],z=xyz[i+2],d=z*cy-x*sy;
        v[i]=W/2+k*(x*cy+z*sy);
        v[i+1]=H/2-k*(y*cx-d*sx);
        v[i+2]=k*(y*sx+d*cx);
      }
      for(let i=0;i<faces.length;i+=3){
        const a=faces[i]*3,b=faces[i+1]*3,c=faces[i+2]*3;
        const x=v[a],y=v[a+1],z=v[a+2];
        const u=v[b]-x,s=v[b+1]-y,g=v[b+2]-z;
        const r=v[c]-x,f=v[c+1]-y,h=v[c+2]-z;
        const det=u*f-r*s;
        if(Math.abs(det)<.0001)continue;
        const nx=s*h-g*f,ny=g*r-u*h;
        const shade=.68+.44*Math.abs((.39*nx+.46*ny-.798*det)/Math.sqrt(nx*nx+ny*ny+det*det));
        const x0=Math.max(0,Math.ceil(Math.min(x,v[b],v[c]))),x1=Math.min(W-1,Math.max(x,v[b],v[c]));
        const y0=Math.max(0,Math.ceil(Math.min(y,v[b+1],v[c+1]))),y1=Math.min(H-1,Math.max(y,v[b+1],v[c+1]));
        const A=faces[i]*4,B=faces[i+1]*4,C=faces[i+2]*4;
        const inv=1/det;
        for(let py=y0;py<=y1;py++)for(let px=x0;px<=x1;px++){
          const m=((px-x)*f-(py-y)*r)*inv,n=((py-y)*u-(px-x)*s)*inv;
          if(m<-.00001||n<-.00001||m+n>1.00001)continue;
          const dist=z+m*g+n*h,p=py*W+px;
          if(dist<=zBuffer[p])continue;
          zBuffer[p]=dist;
          for(let j=0;j<3;j++)rgba[p*4+j]=((1-m-n)*rgb[A+j]+m*rgb[B+j]+n*rgb[C+j])*shade;
          rgba[p*4+3]=255;
        }
      }
      return frame;
    };
  }

  function setDepth(mesh,amount){
    if(mesh.amount===amount)return;
    for(let i=0;i<mesh.levels.length;i++)mesh.xyz[3*i+2]=mesh.levels[i]*amount;
    mesh.amount=amount;
  }
  function rasterizer(){
    const sizes=new Map();
    return (mesh,{width,amount,yaw,pitch,zoom})=>{
      if(!sizes.has(width))sizes.set(width,renderer(width,width*3/4));
      setDepth(mesh,amount);
      return sizes.get(width)(mesh,yaw,pitch,zoom);
    };
  }

  // GLB 2.0, independent of camera zoom. Vertex colors use linear RGB.
  function modelBlob({xyz,rgb,faces}){
    const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
    xyz.forEach((v,i)=>{const j=i%3;min[j]=Math.min(v,min[j]);max[j]=Math.max(v,max[j])});
    const color=Float32Array.from(rgb,v=>{
      const x=v/255;
      return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;
    });
    let bytes=0;
    const bufferViews=[xyz,color,faces].map(({byteLength},i)=>{
      const byteOffset=bytes;bytes+=byteLength;
      return {buffer:0,byteOffset,byteLength,target:i===2?34963:34962};
    });
    const spec={
      asset:{version:"2.0",generator:"MarkLearn"},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0}],
      meshes:[{primitives:[{attributes:{POSITION:0,COLOR_0:1},indices:2,material:0}]}],
      materials:[{doubleSided:true,pbrMetallicRoughness:{metallicFactor:0,roughnessFactor:.85}}],
      buffers:[{byteLength:bytes}],bufferViews,accessors:[
        {bufferView:0,componentType:5126,count:xyz.length/3,type:"VEC3",min,max},
        {bufferView:1,componentType:5126,count:color.length/4,type:"VEC4"},
        {bufferView:2,componentType:5125,count:faces.length,type:"SCALAR"}
      ]
    };
    const encoded=new TextEncoder().encode(JSON.stringify(spec));
    const json=new Uint8Array(Math.ceil(encoded.length/4)*4).fill(32);json.set(encoded);
    const header=new Uint32Array([0x46546c67,2,28+json.length+bytes,json.length,0x4e4f534a]);
    return new Blob([header,json,new Uint32Array([bytes,0x004e4942]),xyz,color,faces],{type:"model/gltf-binary"});
  }

  async function decode(blob){
    if(window.createImageBitmap){
      try{return await window.createImageBitmap(blob)}catch{/* Browser image decoder fallback. */}
    }
    return new Promise((resolve,reject)=>{
      const r=new FileReader(),image=new window.Image();
      image.onload=()=>resolve(image);image.onerror=reject;r.onerror=reject;
      r.onload=()=>{image.src=r.result};r.readAsDataURL(blob);
    });
  }

  function sample(){
    const c=document.createElement("canvas");
    c.width=480;c.height=360;
    const ctx=c.getContext("2d");
    ctx.beginPath();ctx.arc(240,180,176,0,Math.PI*2);ctx.clip();
    if(window.markDraw)window.markDraw(c,{scene:"mountain",time:"sunset",subject:"balloon",color:"gold",seed:288},0);
    else{
      const g=ctx.createRadialGradient(190,135,12,240,180,175);
      g.addColorStop(0,"#fff7dd");g.addColorStop(.63,"#d78647");g.addColorStop(1,"#29314a");
      ctx.fillStyle=g;ctx.fillRect(0,0,480,360);
    }
    return c;
  }

  function mount(host){
    const add=(parent,tag,text)=>{
      const el=document.createElement(tag);
      if(text)el.textContent=text;
      parent.append(el);return el;
    };
    const row=()=>{const div=add(host,"div");div.className="learnRow";return div};
    const button=(wrap,text,doIt)=>{
      const b=add(wrap,"button",text);b.type="button";
      b.addEventListener("click",doIt);return b;
    };
    const file=add(add(host,"label",t("اختر صورة من جهازك","Choose a local image","Cihazından bir görsel seç")),"input");
    file.type="file";file.accept="image/png,image/jpeg,image/webp,image/avif,image/gif,image/heic,image/heif";
    Object.assign(file.style,{width:"100%",minWidth:"0",boxSizing:"border-box"});
    const note=add(host,"small");note.setAttribute("role","status");
    const canvas=add(host,"canvas");canvas.width=640;canvas.height=480;canvas.tabIndex=0;
    const instructions=t("اسحب للتدوير أو استخدم الأسهم. قرّب بإصبعين أو بالمنزلق.","Drag or use arrow keys to rotate. Pinch or use the slider to zoom.","Döndürmek için sürükle veya ok tuşlarını kullan. İki parmakla ya da kaydırıcıyla yakınlaştır.");
    canvas.setAttribute("aria-label",instructions);
    Object.assign(canvas.style,{width:"100%",display:"block",borderRadius:"16px",background:"radial-gradient(ellipse at center,var(--layer),var(--tint))",border:"1px solid var(--line)",boxSizing:"border-box",touchAction:"none",cursor:"grab",userSelect:"none"});
    add(host,"small",instructions);
    const controls=add(host,"div");
    Object.assign(controls.style,{display:"grid",gap:".72rem",gridTemplateColumns:"repeat(auto-fit,minmax(min(13rem,100%),1fr))"});
    function slider(name,min,max,value){
      const label=add(controls,"label"),caption=add(label,"span"),s=add(label,"input");
      Object.assign(s,{type:"range",min,max,value,dir:"ltr"});
      Object.assign(s.style,{minHeight:"44px",width:"100%",margin:"0",padding:"0",accentColor:"var(--accent)",boxSizing:"border-box"});
      s.setAttribute("aria-label",name);
      const update=()=>{caption.textContent=name+"  "+s.value+"%";s.setAttribute("aria-valuetext",s.value+"%")};
      s.addEventListener("input",()=>{update();queue()});
      update();return {s,update};
    }
    const depth=slider(t("عمق البروز","Relief depth","Kabartma derinliği"),0,100,42);
    const zoom=slider(t("التكبير","Zoom","Yakınlaştırma"),40,240,100);
    const actions=row();
    const inverse=add(add(actions,"label"),"input");inverse.type="checkbox";
    Object.assign(inverse.style,{width:"20px",height:"20px",minHeight:"0",padding:"0",margin:"0",flex:"none",accentColor:"var(--accent)"});
    inverse.parentElement.style.flex="1 0 auto";
    inverse.parentElement.append(t("إبراز الداكن","Raise dark areas","Koyu yerleri yükselt"));
    inverse.addEventListener("change",queue);
    button(actions,t("إعادة الضبط","Reset","Sıfırla"),reset);
    const downloads=row();
    let mesh,frame=0,yaw,pitch,serial=0,closed=false,busy=false;
    const ctx=canvas.getContext("2d"),preview=document.createElement("canvas");
    const fallback=rasterizer();
    let worker,waiting=false,dirty=false,sent=0,refine=0,revision=0,complete=-1;
    const amount=()=>depth.s.valueAsNumber*(inverse.checked?-.008:.008);
    const camera=width=>({id:serial,revision,width,amount:amount(),yaw,pitch,zoom:zoom.s.valueAsNumber/100});
    function paint({id,revision:version,image}){
      if(closed||!mesh||id!==serial||version<=complete)return;
      if(image.width===canvas.width){
        if(version!==revision)return;
        ctx.putImageData(image,0,0);complete=version;
      }else{
        if(preview.width!==image.width){preview.width=image.width;preview.height=image.height}
        preview.getContext("2d").putImageData(image,0,0);
        ctx.clearRect(0,0,canvas.width,canvas.height);
        ctx.drawImage(preview,0,0,canvas.width,canvas.height);
      }
    }
    function stopWorker(){
      worker?.terminate();worker=null;waiting=false;
    }
    if(window.Worker&&script&&location.protocol!=="file:"){
      try{
        worker=new window.Worker(script);
        worker.onmessage=({data})=>{
          waiting=false;paint(data);
          if(dirty)schedule();
        };
        worker.onerror=worker.onmessageerror=()=>{stopWorker();schedule()};
      }catch{stopWorker()}
    }
    const save=(blob,name)=>{
      if(!blob||closed)return;
      const a=document.createElement("a");
      const url=URL.createObjectURL(blob);
      a.href=url;a.download="mark-relief."+name;
      host.append(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(url),30000);
    };
    const glb=button(downloads,t("تنزيل مجسّم GLB","Save GLB model","GLB modeli indir"),()=>{
      if(mesh&&!busy){setDepth(mesh,amount());save(modelBlob(mesh),"glb")}
    });
    glb.className="primary";
    const png=button(downloads,t("حفظ المنظر PNG","Save PNG view","PNG görünümünü indir"),()=>{
      if(!mesh||busy)return;
      if(complete!==revision)paint({id:serial,revision,image:fallback(mesh,camera(canvas.width))});
      canvas.toBlob(blob=>save(blob,"png"),"image/png");
    });
    add(host,"small",t("ملف GLB يحفظ السطح الملوّن بعمقه، وملف PNG يحفظ زاوية العرض الحالية. تبقى الصورة على جهازك.","GLB saves the colored relief. PNG captures the current view. Your image stays on your device.","GLB renkli kabartmayı, PNG ise mevcut görünümü kaydeder. Görselin cihazında kalır."));
    // Keep one job in flight. Intermediate pointer positions never queue up.
    function draw(){
      frame=0;dirty=false;
      if(!mesh||closed||busy||complete===revision)return;
      const width=refine?(window.markResources?.light||!worker?224:320):canvas.width;
      const state=camera(width);
      if(worker){
        if(sent!==serial){state.mesh=mesh;sent=serial}
        try{worker.postMessage(state);waiting=true;return}catch{stopWorker()}
      }
      paint({...state,image:fallback(mesh,state)});
    }
    function schedule(){
      if(closed)return;
      if(waiting){dirty=true;return}
      if(!frame)frame=requestAnimationFrame(draw);
    }
    function queue(){
      revision++;clearTimeout(refine);
      refine=setTimeout(()=>{refine=0;schedule()},150);
      schedule();
    }
    function reset(){
      yaw=-.41;pitch=.29;inverse.checked=false;
      zoom.s.value=100;depth.s.value=42;
      depth.update();zoom.update();
      revision++;clearTimeout(refine);refine=0;schedule();
    }
    const clamp=(v,limit)=>Math.max(-limit,Math.min(v,limit));
    const pointers=new Map();
    const distance=()=>{
      const [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y);
    };
    canvas.addEventListener("pointerdown",e=>{
      if(pointers.size>=2||e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
      canvas.style.cursor="grabbing";
    });
    canvas.addEventListener("pointermove",e=>{
      const last=pointers.get(e.pointerId);if(!last)return;
      const prev=pointers.size===2?distance():0;
      const dx=e.clientX-last.x,dy=e.clientY-last.y;
      last.x=e.clientX;last.y=e.clientY;
      if(prev>1){
        zoom.s.value=Math.round(zoom.s.valueAsNumber*distance()/prev);
        zoom.update();
      }else{
        const ratio=3/Math.max(1,canvas.clientWidth);
        yaw=clamp(yaw+dx*ratio,1.48);pitch=clamp(pitch+dy*ratio,1.42);
      }
      queue();
    });
    for(const event of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(event,e=>{
      pointers.delete(e.pointerId);
      if(!pointers.size)canvas.style.cursor="grab";
    });
    canvas.addEventListener("keydown",e=>{
      if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown","Home"].includes(e.key))return;
      e.preventDefault();
      if(e.key==="Home"){reset();return}
      yaw=clamp(yaw+(e.key==="ArrowRight"?.12:e.key==="ArrowLeft"?-.12:0),1.48);
      pitch=clamp(pitch+(e.key==="ArrowDown"?.12:e.key==="ArrowUp"?-.12:0),1.42);
      queue();
    });
    async function load(source,description){
      const id=++serial;
      busy=glb.disabled=png.disabled=true;
      note.textContent=t("جار تحضير السطح...","Building the mesh...","Yüzey hazırlanıyor...");
      let img;
      try{
        img=source instanceof Blob?await decode(source):source;
        if(id!==serial||closed)return;
        const next=relief(img);
        if(!next)throw new Error();
        mesh=next;
        note.textContent=description+" · "+mesh.faces.length/3+" "+t("مثلث","triangles","üçgen");
        reset();
      }catch{
        if(id!==serial||closed)return;
        mesh=null;
        canvas.getContext("2d").clearRect(0,0,canvas.width,canvas.height);
        note.textContent=t("تعذّر إنشاء سطح. اختر صورة PNG أو JPG فيها تفاصيل ظاهرة.","Could not create a surface. Choose a PNG or JPG with visible content.","Yüzey oluşturulamadı. Görünür içerikli bir PNG veya JPG seç.");
      }finally{
        if(img&&img.close&&source instanceof Blob)img.close();
        if(id===serial&&!closed){busy=false;glb.disabled=png.disabled=!mesh}
      }
    }
    file.addEventListener("change",()=>{
      if(file.files[0])load(file.files[0],t("صورتك","Your image","Görselin"));
    });
    if(window.markCutResult)load(window.markCutResult,t("بعد إزالة الخلفية","Background removed","Arka plan kaldırıldı"));
    else load(sample(),t("مثال للتجربة","Sample image","Örnek görsel"));
    return ()=>{
      closed=true;serial++;mesh=null;pointers.clear();
      clearTimeout(refine);if(frame)window.cancelAnimationFrame(frame);
      stopWorker();
    };
  }

  window.markDepth={id:"depth",group:"media",
    title:t("صورة إلى مجسّم 3D","Image to 3D relief","Görselden 3B kabartma"),
    hint:t("ارفع المناطق الفاتحة حسب سطوعها لتصنع سطحاً بارزاً، من دون إعادة بناء الجوانب المخفية.","Brightness raises parts of the image into a relief without reconstructing hidden sides.","Parlaklığa göre kabartma oluşturur, görünmeyen yüzeyleri yeniden kurmaz."),
    mount};
})();

