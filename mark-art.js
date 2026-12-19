"use strict";
(()=>{
  // The scene is a pure function of its plan, aspect ratio and loop position.
  // Keep geometry in short-edge units so a portrait never crops the subject.
  const tau=Math.PI*2;
  const {sin,cos}=Math;
  const pigments={
    gold:["#ffb642","#ef6627","#ffeca6","#613440"],
    coral:["#ff7965","#d33e42","#ffe3b4","#66274b"],
    violet:["#b391ff","#7943bc","#ffb9db","#472559"],
    blue:["#66ccff","#2964cc","#9df5ff","#233465"],
    mint:["#65e4c2","#169496","#cffdbd","#12565c"]
  };
  const schemes={
    day:["#2776ac","#85d8e4","#fff6cd","#237185","#103649"],
    dawn:["#404c92","#efa2ac","#ffe3b5","#755e83","#1d294b"],
    sunset:["#46326b","#fb7768","#ffcd81","#8e4961","#241634"],
    night:["#070f32","#253779","#6096b8","#253d66","#0a0e2a"]
  };
  function mix(a,b,p){
    const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);
    const ch=k=>Math.round(((A>>k)&255)*(1-p)+((B>>k)&255)*p);
    return "#"+((ch(16)<<16)+(ch(8)<<8)+ch(0)).toString(16).padStart(6,"0");
  }
  const shapes=new Map();
  function path(d){
    if(!shapes.has(d))shapes.set(d,new window.Path2D(d));
    return shapes.get(d);
  }

  window.markDraw=function(canvas,plan={},t=0){
    const c=canvas.getContext("2d");
    if(!c||!canvas.width||!canvas.height)return;
    const scale=Math.min(canvas.width,canvas.height)/540;
    const w=canvas.width/scale,h=canvas.height/scale;
    const {scene="sea",subject="none",time="sunset",color="coral"}=plan;
    const [accent,deep,lit,base]=Array.isArray(pigments[color])?pigments[color]:pigments.coral;
    const [zenith,mid,haze,ridge,ink]=Array.isArray(schemes[time])?schemes[time]:schemes.sunset;
    let seed=(Number(plan.seed)|0)^0x63b9a673;
    const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    const cycle=Number.isFinite(t)?t%1:0;
    const phase=tau*cycle,motion=sin(phase),drift=cos(phase);
    const space=scene==="space",night=time==="night",dark=night||space;
    const sun=subject==="moon"||night;
    const water=subject==="boat"||scene==="sea"||scene==="city";
    const horizon=h*(scene==="sea"? .59:.69);
    const near=mix(ink,base,.15),far=mix(ridge,accent,.18),mist=mix(haze,lit,.22);
    const high=mix(zenith,deep,.19),warm=mix(mid,accent,.33);
    const sunX=w*(.62+rnd()*.12),sunY=h*((sun||space? .22:.285)+.09*rnd())+4*motion;
    const sunR=(subject==="moon"?85:55)+rnd()*14;
    const hero=w*(.295+rnd()*.115);
    const mirrored=rnd()<.5;
    const stops=(gradient,colors)=>{
      colors.forEach((color,i)=>gradient.addColorStop(i/(colors.length-1),color));
      return gradient;
    };
    const grad=(top,bottom,...colors)=>stops(c.createLinearGradient(0,top,0,bottom),colors);
    const rect=(color,x,y,b,d)=>{c.fillStyle=color;c.fillRect(x,y,b,d)};
    const oval=(color,x,y,rx,ry=rx,rotation=0)=>{
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,rotation,0,tau);c.fill();
    };
    const glow=(color,x,y,r)=>{
      const light=c.createRadialGradient(x,y,0,x,y,r);
      light.addColorStop(0,color);light.addColorStop(1,color.slice(0,7)+"00");
      rect(light,x-r,y-r,r*2,r*2);
    };
    const poly=(color,...points)=>{
      c.fillStyle=color;c.beginPath();c.moveTo(points[0],points[1]);
      for(let i=2;i<points.length;i+=2)c.lineTo(points[i],points[i+1]);
      c.closePath();c.fill();
    };
    const fill=(color,d)=>{c.fillStyle=color;c.fill(path(d))};
    const line=(color,width,d)=>{c.strokeStyle=color;c.lineWidth=width;c.stroke(path(d))};
    const at=(x,y,size,angle,draw)=>{
      c.save();c.translate(x,y);c.rotate(angle);c.scale(size,size);draw();c.restore();
    };
    const twinkle=(x,y,r)=>at(x,y,r,0,()=>fill("#fffcde","M0 -1 Q.05 -.08 .72 0 Q.05 .08 0 1 Q-.05 .08 -.72 0 Q-.05 -.08 0 -1"));
    c.save();
    c.setTransform(mirrored?-scale:scale,0,0,scale,mirrored?canvas.width:0,0);
    c.lineCap="round";c.lineJoin="round";
    c.globalAlpha=1;c.globalCompositeOperation="source-over";
    rect(space?grad(0,h,"#080d2c",mix("#311954",deep,.51),mix("#391956",accent,.6),"#100d2f"):
      grad(0,horizon,high,warm,mist),0,0,w,h);
    glow(space?accent+"91":lit+"b8",sunX,sunY,sunR*4.5);

    if(space||time!=="day"){
      for(let i=0;i<(space?420:night?175:56);i++){
        const x=rnd()*w,y=rnd()*h*(space?1:night? .53:.25),z=rnd();
        c.globalAlpha=(dark? .7:.4)+.23*sin(phase*2+x);
        if(z>.95)twinkle(x,y,1.6+z*3.8+sin(phase*2+y));
        else oval("#fff9da",x,y,.26+z);
      }
      c.globalAlpha=1;
    }
    glow(sun?"#dafbff80":"#fff7a9b3",sunX,sunY,sunR*2.1);
    oval(sun?grad(sunY-sunR,sunY+sunR,"#fffbe8","#c5dcea"):
      grad(sunY-sunR,sunY+sunR,"#fffdf1","#fff0b1","#ffbb75"),sunX,sunY,sunR);
    if(sun){
      for(let i=0;i<15;i++){
        const a=rnd()*tau,r=rnd()*sunR*.79;
        oval("#7f86a91b",sunX+cos(a)*r,sunY+sin(a)*r,sunR*(.018+.105*rnd()));
      }
    }
    if(space){
      if(!sun){
        at(sunX,sunY,sunR/60,-.28,()=>{
          fill(grad(-27,40,accent,deep,near),"M-60 0A60 60 0 0 0 60 0Q33 -24 -60 0");
          fill(lit+"b5","M-58 -15Q-10 -27 57 -18Q-8 -15 -60 -5Z");
          fill("#fffad5bd","M-59 -9C-190 23 -57 41 98 9Q150 -5 59 -11Q176 -11 102 15C-43 60 -214 22 -59 -9Z");
          line("#fff7d888",1,"M-67 -15C-248 27 8 58 115 15Q165 -8 66 -15");
        });
      }
      for(let i=0;i<4;i++){
        const x=w*(.06+.85*rnd())+motion*6,y=h*(.07+.64*rnd())+drift*4,r=5+rnd()*17;
        if(Math.abs(x-sunX)>sunR*1.5)oval(grad(y-r,y+r,lit,deep,ink),x,y,r);
      }
    }else{
      for(let j=0;j<10;j++){
        const x=rnd()*w+motion*(12+j),y=h*(.07+.39*rnd());
        at(x,y,.45+rnd(),0,()=>{
          fill(grad(-28,0,"#fffae455",lit+"19"),"M-123 0Q-89 -6 -71 -5 Q-50 -21 -29 -15Q-2 -42 29 -17 Q55 -16 68 -7Q97 -8 118 0Z");
          fill("#ffedd851","M-100 4Q-11 1 85 4Q3 7 -100 4");
        });
      }
    }

    function pine(x,y,size,paint){
      c.beginPath();c.moveTo(x,y-size);
      for(const side of [1,-1]){
        for(let j=0;j<8;j++){
          const f=side===1?j:7-j;
          const ly=y-size*(.82-f*.095),width=size*(.057+.021*f);
          if(side===1){c.lineTo(x+width,ly);c.lineTo(x+width*.5,ly-.017*size)}
          else{c.lineTo(x-width*.5,ly-.017*size);c.lineTo(x-width,ly)}
        }
        if(side===1){c.lineTo(x+size*.02,y);c.lineTo(x-size*.02,y)}
      }
      c.fillStyle=paint;c.fill();
    }
    function mountain(x,y,size){
      at(x,y,size,0,()=>{
        fill(grad(0,230,far,near),"M-270 240L-121 104L-76 84L-47 41L-32 39L0 0L26 34L49 41L86 94L155 137L263 240Z");
        fill(mix(mist,far,.52),"M0 0L26 34L49 41L86 94L155 137L263 240L48 173L77 151L25 102L36 99L5 48L17 62Z");
        fill(mist,"M-76 84L-47 41L-32 39L0 0L26 34L49 41L86 94L46 65L43 73L16 43L29 74L-3 38L-19 60L-17 47L-47 70L-35 48Z");
        fill("#fff9ef85","M0 0L26 34L49 41L86 94L46 65L43 73L16 43L29 74L-3 38Z");
      });
    }
    function skyline(){
      for(let layer=0;layer<3;layer++){
        const depth=layer/2;
        for(let x=-10;x<w;){
          const b=11+rnd()*(20+29*depth);
          const height=h*(.036+(.15+.2*(1-depth))*rnd());
          const y=horizon-height,wall=mix(far,near,.18+.82*depth);
          rect(grad(y,horizon,wall,mix(wall,lit,.14)),x,y,b,height+1);
          rect(lit+"30",x+b*.74,y,b*.26,height);
          if(rnd()<.4){
            rect(wall,x+b*.25,y-8,b*.5,8);
            rect(wall,x+b*.48,y-27,1.5,22);
            oval("#ff875f",x+b*.48,y-27,1.25+.5*motion);
          }
          for(let u=x+4;u<x+b-4;u+=7)for(let v=y+5;v<horizon;v+=10){
            if(rnd()<.43)rect(rnd()<.68?"#fff2a6ac":"#ffffff55",u,v,3,4);
          }
          x+=b+rnd()*5;
        }
      }
    }
    // Overlapping contours keep the horizon filled at all aspect ratios.
    function contour(y,amplitude,paint,phaseOffset,trees=false){
      const top=x=>y+amplitude*(sin(6*x/w+phaseOffset)+.32*sin(14*x/w-3*phaseOffset));
      c.beginPath();c.moveTo(0,h);
      for(let x=0;x<w+5;x+=4)c.lineTo(x,top(x));
      c.lineTo(w,h);c.fillStyle=paint;c.fill();
      if(trees){
        for(let x=0;x<w;x+=5+rnd()*7)pine(x,top(x)+6,18+rnd()*49,paint);
      }
    }
    if(scene==="mountain"||scene==="forest"){
      for(let i=0;i<6;i++)mountain(w*(i/5)+30*(rnd()-.5),h*(.27+rnd()*.19),h/520*(.82+.27*rnd()));
      rect(grad(h*.37,h*.64,mist+"00",mist+"aa"),0,h*.37,w,h*.27);
    }
    if(scene==="city")skyline();
    else if(scene==="desert"){
      for(let i=0;i<6;i++){
        const y=h*(.49+.096*i),a=h*(.074+.004*i);
        const paint=mix(mix("#ed9453",accent,.35),near,.08+.15*i);
        const offset=1.4*i+rnd();
        contour(y,a,grad(y-a,y+a*1.7,mix(paint,mist,.38),paint),offset);
        c.save();c.clip();
        const x=w*(.3+rnd()*.4);
        at(x,y+a*(sin(6*x/w+offset)+.32*sin(14*x/w-3*offset)),1,0,()=>{
          fill(ink+"2d","M0 0Q-64 44 -250 169L-50 138Q-61 81 0 0");
        });
        c.restore();
      }
    }else{
      const forest=scene==="forest";
      for(let i=0;i<4;i++){
        const y=h*((scene==="sea"? .54:forest? .55:.51)+i*(scene==="sea"? .042:.103));
        const paint=space?mix(base,"#090e23",.37+.2*i):mix(far,near,.15+.26*i);
        contour(y,h*(.04+.009*i),grad(y-50,y+110,paint,mix(paint,mist,.26)),rnd()*5,forest);
      }
    }
    if(water){
      rect(grad(horizon,h,mix(mist,far,.26),mix(near,"#0b7192",night? .23:.55),near),0,horizon,w,h-horizon);
      c.save();c.beginPath();c.rect(0,horizon,w,h-horizon);c.clip();
      glow(lit+"84",sunX,horizon,sunR*2.7);
      for(let i=0;i<325;i++){
        const f=rnd(),x=rnd()*w,y=horizon+(h-horizon)*f*f;
        const length=(.24+f)*(.4+39*rnd());
        oval(i%4?lit+"41":ink+"31",x+sin(y+phase)*f*11,y+sin(phase*2+x)*f*2,length,.25+f*1.7);
      }
      for(let i=0;i<95;i++){
        const f=rnd(),x=sunX+(rnd()-.5)*(52+f*114)+sin(i+phase)*6;
        const y=horizon+(h-horizon)*.91*f*f;
        c.globalAlpha=(.78+.22*sin(phase*3+i))*(1-f*.78);
        oval("#fff2c6",x,y,rnd()*(12+f*18),.65+f);
        if(i%9===0)twinkle(x,y,3+2*sin(phase*3+i));
      }
      c.restore();
    }

    function sailboat(){
      oval(near+"88",0,8,99,6);
      fill(near,"M-100 -23Q-68 -16 100 -25L76 0H-66Q-87 -7 -100 -23");
      fill(accent,"M-98 -22Q-25 -16 100 -26L94 -21Q10 -12 -95 -19");
      rect(near,-6,-195,4,177);
      fill(grad(-176,-42,"#fffee8",lit),"M-10 -181 Q-30 -126 -93 -36L-10 -39Z");
      fill(grad(-179,-39,lit,accent,deep),"M1 -173Q83 -75 89 -36L1 -42Q21 -88 1 -173");
      fill("#fff7dfb0","M13 -151Q27 -86 11 -50L80 -43Q63 -86 13 -151");
      fill(accent,"M-6 -194L-44 -184L-6 -174Z");
      line("#ffefbd",2,"M-6 -185L-99 -23M-4 -38L-84 -35");
      rect(deep,-21,-32,53,11);rect(lit,-17,-31,43,5);
      for(let i=0;i<14;i++)oval(i%3?near+"99":lit+"90",sin(i+phase)*13,12+i*4,65-3*i,1.1);
    }
    function cottage(){
      fill(near,"M-100 0V-64L-40 -116L52 -116L99 -61V0Z");
      fill(grad(-92,0,"#f7bb78","#b7593d"),"M-95 0V-61L-40 -110L15 -61V0Z");
      rect(ink,52,-125,18,56);
      fill(grad(-118,-58,deep,base),"M-40 -116H55L110 -58H15Z");
      for(let i=0;i<8;i++)rect("#ffecb93a",-32+i*7,-112+i*7,93,2);
      line("#ffdfaa",6,"M-106 -54L-40 -116L22 -54H110");
      rect(near,-55,-44,28,44);
      for(const x of [-82,-16,33,69]){
        rect(base,x-3,-46,23,31);rect("#ffdf8d",x,-43,17,24);
        rect(deep,x+7,-43,2,24);rect(deep,x,-33,17,2);
        glow("#ffd07260",x+8,-31,29);
      }
      oval(lit,-40,-73,8);oval(ink,-40,-73,5);
      for(let i=0;i<9;i++){
        const f=(i+cycle*9)%9;
        c.globalAlpha=.32*(1-f/9)*Math.min(1,f);
        oval("#fff1dd",60+f*4+sin(f+phase)*4,-125-f*8,4+f*1.5);
      }
      c.globalAlpha=1;
    }
    function balloon(){
      line(ink,1.8,"M-23 67L-13 102M23 67L13 102M0 67V103");
      fill(near,"M-17 96H17L13 116H-13Z");
      rect("#d98b42",-18,95,36,5);
      fill(grad(-95,66,accent,deep,base),"M-24 74C-39 42 -92 17 -87 -33C-82 -126 82 -126 87 -33C92 17 39 42 24 74Z");
      for(const side of [1,-1]){
        c.save();c.scale(side,1);
        fill(grad(-90,73,"#fff8d6",lit,"#d98250"),"M11 73C19 35 85 -78 1 -98C105 -87 48 20 21 73Z");
        c.restore();
      }
      fill(grad(-97,73,"#fffce9",lit,"#db915a"),"M-5 73C-12 1 -26 -92 0 -98C26 -92 12 1 5 73Z");
      fill("#29173334","M39 -91C144 -38 40 40 24 74H-22Q65 14 39 -91");
      rect(near,-24,70,48,7);
      glow("#fff7c44f",-34,-61,66);
    }
    function rocket(){
      const flame=54+9*sin(phase*7);
      glow("#ff8538c0",0,89,75);
      poly("#ff7846",-17,61,0,67+flame,17,61);
      poly("#ffec91",-10,62,0,60+flame*.73,10,62);
      fill(deep,"M-17 -3Q-65 7 -54 75L-18 39M17 -3Q65 7 54 75L18 39");
      rect(near,-22,49,44,17);
      fill(stops(c.createLinearGradient(-32,0,32,0),["#c8cee4","#fffde4","#ffeedc","#b899bb"]),"M0 -108Q-48 -56 -23 52H23Q48 -56 0 -108");
      fill(accent,"M0 -108Q-18 -87 -23 -62H23Q18 -87 0 -108");
      oval(deep,0,-21,21);oval(near,0,-21,16);oval("#4abfdf",0,-21,13);
      oval("#ecffff",-4,-25,5);rect(accent,-26,34,52,9);
    }
    if(subject==="boat"){
      at(hero+motion*15,h*.801+drift*4,1+.06*rnd(),.038*sin(phase*2),sailboat);
    }else if(subject==="house"){
      at(hero,h*.812,.94,0,()=>{
        if(water){
          fill(near,"M-216 33Q-164 13 -108 -7Q-10 -11 115 -9L210 27Q70 42 -216 33");
          oval(near+"75",6,42,131,3);
          oval(near+"69",39,51,94,2);
        }else{
          fill(grad(0,168,near,mix(ink,base,.38)),"M-820 290V194Q-253 130 -134 -5Q-12 -14 134 -5C229 11 345 234 820 175V290Z");
          fill(lit+"2a","M-54 0Q-98 11 -30 27C120 59 -168 73 -210 260H-8C-38 115 168 57 -4 23Q-77 9 -27 0Z");
        }
        if(scene!=="desert"&&!space){pine(133,-1,154,near);pine(-124,7,107,near)}
        cottage();
      });
    }else if(subject==="balloon"){
      at(hero+16*motion,h*.335+15*drift,.96,.048*motion,balloon);
    }else if(subject==="rocket"){
      at(hero+17*motion,h*.356-23*motion,1.04,.57+.08*drift,rocket);
    }
    if(!space){
      const x=(subject==="balloon"||subject==="rocket"? .77:.23)*w;
      for(let i=0;i<5;i++){
        const y=h*(.144+.036*(i%3))+6*sin(phase+i);
        at(x+i*22+motion*24,y,.42+.39*rnd(),.14*sin(i),()=>{
          const f=sin(phase*3+i)*6;
          c.beginPath();c.moveTo(-14,f);c.quadraticCurveTo(-6,-3,0,5);
          c.quadraticCurveTo(6,-4,14,f);c.lineWidth=2.3;c.strokeStyle=near;c.stroke();
        });
      }
    }
    if(scene==="forest"||scene==="mountain"){
      for(const sign of [1,-1]){
        for(let i=0;i<7;i++){
          const x=i*17+6*rnd(),size=(1-i/7)*h*(.26+rnd()*.24);
          pine(sign===1?x:w-x,h+6,size,ink);
        }
      }
    }
    if(!water&&scene!=="city"){
      contour(h*.976,h*.039,grad(h*.92,h,near,mix("#020413",near,.58)),rnd()*tau);
      for(let i=0;i<58;i++){
        const v=rnd()*tau;
        c.globalAlpha=.29+.28*sin(v+phase);
        oval(lit,rnd()*w+sin(phase+v)*9,h*(.58+.4*rnd())+cos(phase+v)*6,1+rnd()*1.6);
      }
    }
    c.restore();
  };
})();
