"use strict";
(()=>{
  const lang=document.documentElement.lang;
  const t=(ar,en,tr)=>lang==="ar"?ar:lang==="tr"?tr:en;
  const examples=[];
  const add=(parent,tag,text)=>{
    const node=document.createElement(tag);
    if(text!==undefined)node.textContent=text;
    parent.append(node);
    return node;
  };
  const css=(node,styles)=>Object.assign(node.style,styles);
  const welcome=t("أهلاً بك في موقعي","Welcome to my site","Siteme hoş geldin");
  const invalid=t("تحقّق من القيم المدخلة.","Check the values you entered.","Girdiğin değerleri kontrol et.");
  const escape=s=>s.replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
  function tool(group,id,title,hint,setup){
    examples.push({group,id,title,hint,mount(host){
      const card=add(host,"div");
      css(card,{display:"grid",gap:".82rem",minWidth:"0",gridTemplateColumns:"minmax(0,1fr)"});
      const field=(name,value,type="text",options={})=>{
        const label=add(card,"label");
        css(label,{display:"grid",gap:".32rem",minWidth:"0"});
        const caption=add(label,"span",name);
        const input=add(label,Array.isArray(type)?"select":type==="area"?"textarea":"input");
        if(input.tagName==="SELECT"){
          for(const [key,display] of type)add(input,"option",display).value=key;
        }else if(type==="area"){input.rows=4;input.maxLength=8000}
        else{input.type=type;if(type==="text")input.maxLength=256}
        Object.assign(input,options);
        input.value=value;
        input.dir=type==="text"||type==="area"?"auto":"ltr";
        css(input,{display:"block",width:"100%",minWidth:"0",minHeight:"44px",boxSizing:"border-box",accentColor:"var(--accent)"});
        if(type==="range"){
          const sync=()=>{caption.textContent=name+" · "+input.value};
          input.addEventListener("input",sync);sync();
        }
        return input;
      };
      const range=(name,value,min,max)=>field(name,value,"range",{min,max});
      const preview=()=>{
        const view=add(card,"div");
        css(view,{border:"1px solid var(--line)",borderRadius:"15px",background:"var(--tint)",padding:"1rem",overflowWrap:"anywhere",overflow:"hidden",minWidth:"0"});
        return view;
      };
      const status=()=>{
        const out=add(card,"output");
        out.setAttribute("aria-live","polite");css(out,{display:"block",whiteSpace:"pre-wrap",overflowWrap:"anywhere"});
        return out;
      };
      const actions=()=>{
        const bar=add(card,"div");
        css(bar,{display:"flex",flexWrap:"wrap",gap:".5rem"});
        return (text,click,primary=false)=>{
          const b=add(bar,"button",text);b.type="button";b.onclick=click;
          if(primary)b.className="primary";
          css(b,{minWidth:"44px",minHeight:"44px",whiteSpace:"normal"});
          return b;
        };
      };
      const snippet=(copy=true)=>{
        const code=add(card,"pre");
        code.dir="ltr";code.tabIndex=0;
        css(code,{whiteSpace:"pre-wrap",overflowWrap:"anywhere",maxHeight:"18rem",overflow:"auto",textAlign:"left",userSelect:"text"});
        if(copy){
          const label=t("نسخ النتيجة","Copy result","Sonucu kopyala");
          const b=actions()(label,async()=>{
            const text=code.textContent;
            try{
              await navigator.clipboard.writeText(text);
              if(code.textContent===text)b.textContent=t("تم النسخ","Copied","Kopyalandı");
            }catch{
              const select=window.getSelection(),r=document.createRange();r.selectNodeContents(code);
              select?.removeAllRanges();select?.addRange(r);
              b.textContent=t("انسخ النص المحدد","Copy the selected text","Seçilen metni kopyala");
            }
          });
          card.addEventListener("input",()=>{b.textContent=label});
        }
        return code;
      };
      const live=draw=>{card.addEventListener("input",draw);draw()};
      setup({field,range,preview,status,actions,snippet,live});
    }});
  }
  const px=n=>n+"px";
  const rgb=t("لون النص","Text color","Metin rengi"),bg=t("لون الخلفية","Background color","Arka plan rengi");
  const sample=t("نص تجريبي","Sample text","Örnek metin");
  tool("web","tagcraft",t("اصنع عنصر HTML","HTML element builder","HTML öğesi oluştur"),
    t("اختر وسمًا وغيّر النص لتشاهد النتيجة والكود معًا.","Choose a tag and edit the text to see the result and its code.","Etiketi seç ve metni değiştirerek sonucu ve kodunu gör."),
    ({field,preview,snippet,live})=>{
      const tag=field(t("نوع العنصر","Element","Öğe"),"h2",[["h2",t("عنوان","Heading","Başlık")],["p",t("فقرة","Paragraph","Paragraf")],["strong",t("تأكيد","Strong emphasis","Vurgu")],["mark",t("تحديد","Highlight","İşaretle")],["code",t("كود","Code","Kod")]]);
      const text=field(sample,welcome),view=preview(),code=snippet();
      live(()=>{
        const name=tag.value;
        view.replaceChildren();add(view,name,text.value);
        code.textContent="<"+name+">"+escape(text.value)+"</"+name+">";
      });
    });
  tool("web","boxmodel",t("حدود البطاقة ومساحتها","Box model lab","Kutu modeli"),
    t("غيّر المساحة الداخلية والحدود لتعرف كيف يتغيّر عرض البطاقة.","Adjust padding and border to see how they affect total width.","İç boşluğu ve kenarlığı değiştirerek toplam genişliği gör."),
    ({range,preview,snippet,status,live})=>{
      const padding=range("Padding · px",12,0,32),border=range("Border · px",3,0,10),round=range("Radius · px",12,0,36);
      const outer=preview(),inner=add(outer,"div"),content=add(inner,"div","120 px");
      css(inner,{boxSizing:"content-box",width:"120px",margin:"auto",background:"#ffd9ad",maxWidth:"calc(100% - 84px)"});
      css(content,{background:"#643724",color:"white",textAlign:"center",lineHeight:"42px"});
      const out=status(),code=snippet();
      live(()=>{
        const p=+padding.value,b=+border.value,r=+round.value;
        css(inner,{border:b+"px solid #bc653f",padding:px(p),borderRadius:px(r)});
        const width=inner.offsetWidth-2*(p+b);
        content.textContent=width+" px";
        out.textContent=t("العرض الكلي","Total width","Toplam genişlik")+" = "+width+" + 2 × ("+p+" + "+b+") = "+inner.offsetWidth+" px";
        code.textContent=".card { box-sizing: content-box; width: "+px(width)+"; padding: "+px(p)+"; border: "+px(b)+" solid #bc653f; border-radius: "+px(r)+"; }";
      });
    });
  tool("web","contrastcheck",t("هل اللون مقروء؟","Contrast checker","Kontrast ölçer"),
    t("اختر لونين لاختبار معيار WCAG AA للنص العادي.","Test two colors against WCAG AA for normal text.","Normal metin için iki rengin WCAG AA uyumunu ölç."),
    ({field,preview,status,live,snippet})=>{
      const a=field(rgb,"#fff9ef","color"),b=field(bg,"#8f4226","color"),view=preview(),out=status(),code=snippet();
      const light=hex=>[1,3,5].reduce((sum,i,j)=>{
        const x=parseInt(hex.slice(i,i+2),16)/255;
        return sum+[.2126,.7152,.0722][j]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
      },0);
      view.textContent=welcome;
      live(()=>{
        const x=light(a.value),y=light(b.value),ratio=(Math.max(x,y)+.05)/(Math.min(x,y)+.05);
        css(view,{background:b.value,color:a.value});
        out.textContent=(Math.floor(ratio*100)/100).toFixed(2)+" / 1 · "+(ratio>=4.5?t("مناسب للنص العادي","Pass for normal text","Normal metne uygun"):t("زد التباين إلى 4.5 أو أكثر","Increase contrast to at least 4.5","Kontrastı en az 4.5 yap"));
        code.textContent="color: "+a.value+";\nbackground: "+b.value+";";
      });
    });
  tool("web","gridlab",t("شبكة بطاقات مرنة","Responsive card grid","Esnek kart ızgarası"),
    t("جرّب عرض هاتف أو حاسوب ولاحظ متى تنتقل البطاقات إلى صف جديد.","Simulate different screen widths and see the cards wrap.","Ekran genişliğini değiştir ve kartların satırlara ayrılışını gör."),
    ({range,preview,status,snippet,live})=>{
      const width=range(t("عرض الحاوية","Container width","Kapsayıcı genişliği"),760,300,1400),min=range(t("أقل عرض للبطاقة","Minimum card width","En az kart genişliği"),185,100,300),space=range("Gap · px",12,0,32);
      const grid=preview(),out=status(),code=snippet();
      css(grid,{display:"grid",padding:".45rem"});
      for(let i=1;i<=12;i++)css(add(grid,"span",i),{display:"grid",placeItems:"center",background:i%2?"#965034":"#703a29",color:"#fff",borderRadius:"6px",fontSize:".73rem",minHeight:"33px"});
      live(()=>{
        const cols=Math.min(12,Math.floor((+width.value + +space.value)/(+min.value + +space.value)));
        css(grid,{gridTemplateColumns:"repeat("+cols+", minmax(0,1fr))",gap:px(240*space.value/width.value)});
        out.textContent=t("أعمدة","Columns","Sütun")+" "+cols+" · "+t("صفوف","Rows","Satır")+" "+Math.ceil(12/cols);
        code.textContent=".cards { display: grid; gap: "+px(space.value)+"; grid-template-columns: repeat(auto-fit, minmax(min(100%, "+px(min.value)+"), 1fr)); }";
      });
    });
  tool("web","gradientlab",t("استوديو التدرّج","Gradient studio","Renk geçişi"),
    t("امزج لونين ودوّر اتجاه الإضاءة ثم انسخ الخلفية.","Mix two colors, turn the light and copy the background.","İki rengi karıştır, açıyı ayarla ve arka planı kopyala."),
    ({field,range,preview,snippet,live})=>{
      const a=field(t("البداية","Start","Başlangıç"),"#ffc57f","color"),b=field(t("النهاية","End","Bitiş"),"#783321","color"),angle=range(t("الزاوية","Angle","Açı"),135,0,360);
      const view=preview(),code=snippet();view.style.height="9rem";
      live(()=>{view.style.background="linear-gradient("+angle.value+"deg, "+a.value+", "+b.value+")";code.textContent="background: "+view.style.background+";"});
    });
  tool("web","typeclamp",t("حجم الخط المرن","Fluid typography","Akışkan yazı boyutu"),
    t("اختر حجمًا للهاتف وآخر للحاسوب وجرّب عرضًا بينهما.","Choose phone and desktop sizes and test the widths in between.","Telefon ve bilgisayar boyutunu seç, ara genişlikleri dene."),
    ({range,field,preview,snippet,status,live})=>{
      const text=field(sample,welcome),lo=range("360 px",18,12,24),hi=range("1200 px",42,24,68),width=range(t("عرض الشاشة","Viewport width","Ekran genişliği"),640,280,1440);
      const view=preview(),out=status(),code=snippet();
      live(()=>{
        const a=+lo.value,b=+hi.value,slope=(b-a)/840,intercept=a-slope*360;
        const value=Math.min(b,Math.max(a,intercept+width.value*slope)).toFixed(1);
        view.textContent=text.value;view.style.fontSize=px(value);
        out.textContent=width.value+" px → "+value+" px";
        code.textContent="font-size: clamp("+px(a)+", "+intercept.toFixed(4)+"px + "+(100*slope).toFixed(4)+"vw, "+px(b)+");";
      });
    });

  const reset=t("إعادة","Reset","Sıfırla"),next=t("خطوة تالية","Next step","Sonraki adım");
  tool("code","tracevar",t("راقب المتغيّر","Trace a variable","Değişkeni izle"),
    t("نفّذ العمليات بالترتيب وتتبّع قيمة المتغيّر بعد كل سطر.","Apply operations and trace the value after each line.","İşlemleri yap ve her satırdaki yeni değeri izle."),
    ({actions,status,snippet})=>{
      const log=[["let x = 1;",1]],out=status(),press=actions(),code=snippet(false);
      function refresh(){out.textContent="x = "+log[log.length-1][1];code.textContent=log.slice(-8).map(([s,n])=>s+"  // "+n).join("\n")}
      for(const [operator,op] of [["+=",x=>x+2],["-=",x=>x-2],["*=",x=>x*2]]){
        press("x "+operator+" 2",()=>{
          const n=op(log[log.length-1][1]);
          if(!Number.isSafeInteger(n)){out.textContent=invalid;return}
          log.push(["x "+operator+" 2;",n]);if(log.length>100)log.splice(1,1);refresh();
        });
      }
      press(t("تراجع","Undo","Geri al"),()=>{if(log.length>1)log.pop();refresh()});
      press(reset,()=>{log.length=1;refresh()});refresh();
    });
  tool("code","iflab",t("تتبّع الشرط","Explore if and else","Koşulu incele"),
    t("غيّر الدرجة وحدّ النجاح واختبر الفرق بين أكبر وأكبر أو يساوي.","Change a score and compare greater than with greater than or equal.","Puanı değiştir ve büyük ile büyük eşit farkını dene."),
    ({range,field,status,snippet,live})=>{
      const x=range(t("الدرجة","Score","Puan"),50,0,100),op=field(t("المقارنة","Comparison","Karşılaştırma"),">=",[[">=",">="],[">",">"]]),limit=range(t("حدّ النجاح","Pass mark","Geçme notu"),50,0,100);
      const out=status(),code=snippet();
      live(()=>{
        const pass=op.value===">"?+x.value>+limit.value:+x.value>=+limit.value;
        out.textContent=pass?t("تحقّق الشرط، نجحت.","True. You pass.","Doğru. Geçtin."):t("لم يتحقّق الشرط، حاول مجددًا.","False. Try again.","Yanlış. Tekrar dene.");
        code.textContent="const score = "+x.value+";\nif (score "+op.value+" "+limit.value+") {\n  console.log('Pass');\n} else {\n  console.log('Retry');\n}\n// "+pass;
      });
    });
  tool("code","loopsteps",t("الحلقة خطوة بخطوة","Loop stepper","Döngüyü adımla"),
    t("حدّد النهاية ومقدار الزيادة ثم نفّذ الحلقة دورة بدورة.","Choose a limit and increment, then run one iteration at a time.","Sınırı ve artışı seç, döngüyü tek tek çalıştır."),
    ({range,actions,status,snippet,live})=>{
      const end=range(t("نهاية الحلقة","Limit","Sınır"),10,1,25),step=range(t("الزيادة","Increment","Artış"),2,1,6);
      const press=actions(),out=status(),code=snippet();let i=0;const values=[];
      function show(){
        button.disabled=i>+end.value;
        out.textContent="i = "+i+" · "+(button.disabled?t("انتهت الحلقة","Loop complete","Döngü bitti"):t("الشرط صحيح","Condition true","Koşul doğru"));
        code.textContent="for (let i = 0; i <= "+end.value+"; i += "+step.value+") {\n  console.log(i);\n}\n// "+values.join(", ");
      }
      const button=press(next,()=>{values.push(i);i+=+step.value;show()},true);
      function restart(){i=0;values.length=0;show()}
      press(reset,restart);live(restart);
    });
  tool("code","jsoncheck",t("فحص وتنسيق JSON","JSON checker","JSON denetleyici"),
    t("جرّب حذف فاصلة ثم أصلح النص وبدّل بين تنسيق واضح ومضغوط.","Remove a comma, fix the data and switch between readable and compact JSON.","Bir virgülü kaldır, düzelt ve okunaklı veya sıkıştırılmış biçim seç."),
    ({field,status,snippet,live})=>{
      const input=field("JSON",'{"title":"Mark","steps":[1,2,3]}',"area"),mode=field(t("التنسيق","Format","Biçim"),"2",[["2",t("مرتب","Pretty","Düzenli")],["0",t("مضغوط","Compact","Sıkışık")]]);
      const out=status(),code=snippet();
      live(()=>{
        try{
          const data=JSON.parse(input.value),s=JSON.stringify(data,null,+mode.value);
          if(s.length>100000)throw new RangeError();
          code.textContent=s;out.textContent=t("صيغة سليمة","Valid JSON","Geçerli JSON");
        }catch(e){
          code.textContent="";
          const pos=/position (\d+)/.exec(e.message);
          out.textContent=e instanceof RangeError?t("خفّف تداخل العناصر.","Reduce nesting.","İç içe öğeleri azalt."):t("راجع الفواصل والأقواس وعلامات التنصيص المزدوجة.","Check commas, brackets and double quotes.","Virgül, parantez ve çift tırnakları kontrol et.")+(pos?" · "+t("موضع","Position","Konum")+" "+(1+Number(pos[1])):"");
        }
      });
    });
  tool("code","numberlist",t("فرز وتصفية الأرقام","Filter and sort numbers","Sayıları süz ve sırala"),
    t("اكتب قائمة أرقام واحتفظ بالقيم فوق الحد ثم رتّبها.","Keep numbers above a threshold, then sort them.","Sınırın üstündeki sayıları seç ve sırala."),
    ({field,status,snippet,live})=>{
      const values=field(t("أرقام مفصولة بفاصلة","Comma-separated numbers","Virgülle ayrılmış sayılar"),"4, 25, 12, 8, 50, 7");
      const min=field(t("أكبر من","Greater than","Büyüktür"),6,"number"),dir=field(t("الترتيب","Order","Sıralama"),"up",[["up",t("تصاعدي","Ascending","Artan")],["down",t("تنازلي","Descending","Azalan")]]);
      const out=status(),code=snippet();
      live(()=>{
        const list=values.value.trim().split(/[,،\s]+/).map(x=>x?Number(x):NaN),n=min.valueAsNumber,asc=dir.value==="up";
        if(![...list,n].every(Number.isFinite)){out.textContent=invalid;code.textContent="";return}
        const sorted=list.filter(x=>x>n).sort((a,b)=>asc?a-b:b-a);
        out.textContent=t("النتيجة","Result","Sonuç")+" · ["+sorted.join(", ")+"]";
        code.textContent="const numbers = ["+list.join(", ")+"];\nnumbers.filter(x => x > "+n+").sort((a,b) => "+(asc?"a-b":"b-a")+");";
      });
    });
  tool("code","brackets",t("مصحّح الأقواس","Bracket debugger","Parantez denetimi"),
    t("اكتشف أول قوس غير متوازن في تعبير بسيط دون تشغيل الكود.","Find the first mismatched bracket in a simple expression without running it.","Basit bir ifadede kod çalıştırmadan ilk uyumsuz parantezi bul."),
    ({field,status,actions,live})=>{
      const input=field(t("تعبير بسيط","Simple expression","Basit ifade"),"total = (4 + 2] * 5","area");
      input.dir="ltr";const out=status(),press=actions();let index=0;
      const locate=press(t("حدّد الموضع","Select position","Konumu seç"),()=>{input.focus();input.setSelectionRange(index,index+1)});
      live(()=>{
        const stack=[],s=input.value,pairs={"(":")","[":"]","{":"}"};
        let quote="",start=0;
        const err=(pos,want)=>{
          index=pos;locate.disabled=false;
          out.textContent=t("السطر","Line","Satır")+" "+s.slice(0,pos).split("\n").length+" · "+t("العمود","Column","Sütun")+" "+(pos-s.lastIndexOf("\n",pos-1))+" · "+(want?t("المطلوب","Expected","Beklenen")+" "+want:t("قوس زائد","Unexpected closing bracket","Fazla kapatma parantezi"));
        };
        for(let i=0;i<s.length;i++){
          const ch=s[i];
          if(quote){if(ch==="\\")i++;else if(ch===quote)quote="";continue}
          if(ch==='"'||ch==="'"||ch.charCodeAt(0)===96){quote=ch;start=i;continue}
          if(pairs[ch])stack.push([i,pairs[ch]]);
          if(")]}".includes(ch)){
            const top=stack.pop();if(!top||ch!==top[1])return err(i,top?.[1]);
          }
        }
        if(quote)return err(start,quote);
        if(stack.length)return err(...stack.pop());
        locate.disabled=true;out.textContent=t("الأقواس متوازنة.","Brackets are balanced.","Parantezler dengeli.");
      });
    });

  const project=t("اسم المستودع","Repository name","Depo adı");
  tool("publish","pageurl",t("رابط GitHub Pages","GitHub Pages URL","GitHub Pages adresi"),
    t("توقّع رابط النشر الافتراضي دون نطاق مخصص. هذا لا ينشر ملفاتك.","Predict the default address without a custom domain. This does not publish files.","Özel alan adı olmadan adresi hesapla. Dosya yayımlanmaz."),
    ({field,status,snippet,live})=>{
      const owner=field(t("اسم حساب GitHub","GitHub username","GitHub kullanıcı adı"),"your-name"),repo=field(project,"first-site");
      const out=status(),code=snippet();
      live(()=>{
        const name=owner.value.trim().toLowerCase(),r=repo.value.trim(),host=name+".github.io";
        if(!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/.test(name)||name.includes("--")||!/^[\w.-]{1,100}$/.test(r)||/^\.+$/.test(r)){
          out.textContent=t("اكتب الاسمين فقط دون روابط أو مسافات.","Use names only, without URLs or spaces.","Yalnızca adları gir, adres veya boşluk kullanma.");code.textContent="";return;
        }
        const root=r.toLowerCase()===host;
        out.textContent=root?t("موقع الحساب","Account site","Hesap sitesi"):t("موقع المشروع","Project site","Proje sitesi");
        code.textContent="https://"+host+"/"+(root?"":r+"/");
      });
    });
  tool("publish","fileaudit",t("فحص ملفات النشر","Publishing file check","Yayın dosyası denetimi"),
    t("اكتب أسماء ملفات موقع HTML الثابت، كل مسار بسطر. لا تضع محتوى الملفات.","List one static site path per line. Never paste file contents.","Statik site yollarını satır satır yaz. Dosya içeriği yapıştırma."),
    ({field,status,live})=>{
      const files=field(t("مسارات من مجلد النشر","Paths in the publishing folder","Yayın klasöründeki yollar"),"Index.html\nstyle.css\nimages/hero card.png\n.env","area"),out=status();
      live(()=>{
        const seen=new Set(),warnings=[];
        const list=files.value.split("\n").map(s=>s.trim().replaceAll("\\","/").replace(/^\.\//,"")).filter(Boolean);
        if(!list.includes("index.html"))warnings.push(t("ضع index.html بأحرف صغيرة في جذر النشر.","Place lowercase index.html at the publishing root.","Yayın köküne küçük harfle index.html koy."));
        for(const file of list){
          if(/(^|\/)(\.env(?:\..*)?|\.git|id_rsa|.*\.(key|pem|p12|sql))($|\/)/i.test(file))warnings.push(t("استبعد الملف الحساس","Exclude sensitive file","Hassas dosyayı çıkar")+" · "+file);
          if(/[\s?#]/.test(file))warnings.push(t("بسّط الاسم","Simplify this name","Adı sadeleştir")+" · "+file);
          if(seen.has(file.toLowerCase()))warnings.push(t("اسم متكرّر","Duplicate name","Yinelenen ad")+" · "+file);
          seen.add(file.toLowerCase());
        }
        out.textContent=warnings.length?warnings.slice(0,12).join("\n"):t("يوجد index.html. راجع محتوى الملفات قبل النشر.","index.html found. Review file contents before publishing.","index.html bulundu. Yayımlamadan önce içeriği incele.");
      });
    });
  tool("publish","assetpath",t("أين يبحث المتصفح عن الصورة؟","Resolve a relative link","Göreli bağlantıyı çöz"),
    t("قارن مسار الصورة مع الشرطة المائلة الأولى وبدونها، دون طلب أي ملف.","Try an image path with and without its leading slash. No files are fetched.","Görsel yolunu başında eğik çizgi varken ve yokken dene. Dosya indirilmez."),
    ({field,status,snippet,live})=>{
      const base=field(t("رابط الصفحة","Page URL","Sayfa adresi"),"https://your-name.github.io/demo/about/index.html"),path=field("src","../images/photo.jpg");
      const out=status(),code=snippet();
      live(()=>{
        try{
          const page=new URL(base.value),target=new URL(path.value,page);
          if(!path.value.trim()||[page,target].some(u=>!["https:","http:"].includes(u.protocol)||u.username||u.password))throw Error();
          code.textContent=target.href;
          out.textContent=page.origin!==target.origin?t("المصدر مختلف.","Different origin.","Farklı kaynak."):path.value.trim().startsWith("/")?t("يبدأ من جذر الموقع.","Starts from the site root.","Site kökünden başlar."):t("المسار النهائي بعد معالجة المجلدات.","Final path after resolving folders.","Klasörler çözüldükten sonraki yol.");
        }catch{out.textContent=invalid;code.textContent=""}
      });
    });
  tool("publish","branchlab",t("جرّب فرعًا مستقلًا","Practice branching","Dal denemesi"),
    t("حرّر عنوان الصفحة في فرع ثم قارن التغيير قبل دمجه محليًا.","Edit a title on a branch and compare it before a local merge.","Bir dalda başlığı değiştir ve yerel birleştirme öncesinde karşılaştır."),
    ({field,actions,status,snippet,live})=>{
      const input=field("feature",welcome),press=actions(),out=status(),code=snippet(false);
      let main=welcome,saved=main;
      const commit=press("Commit",()=>{saved=input.value.trim();show()},true);
      const merge=press("Merge",()=>{main=saved;show()});
      press(reset,()=>{main=saved=input.value=welcome;show()});
      function show(){
        const draft=input.value.trim();
        commit.disabled=!draft||draft===saved;merge.disabled=main===saved||saved!==draft;
        code.textContent="main\n  "+main+"\nfeature\n  "+saved;
        out.textContent=!draft?invalid:draft!==saved?t("ثبّت التعديل على الفرع أولًا.","Commit the branch edit first.","Önce değişikliği dala kaydet."):main!==saved?t("جاهز للدمج في main.","Ready to merge into main.","main ile birleştirmeye hazır."):t("الفرعان متطابقان. غيّر العنوان للتجربة.","Branches match. Edit the title to try it.","Dallar aynı. Başlığı değiştir.");
      }
      live(show);
    });
  tool("publish","httphelp",t("تشخيص أخطاء HTTP","HTTP status helper","HTTP durum yardımcısı"),
    t("أدخل رمز الاستجابة الذي تراه في المتصفح لتعرف ما الذي تفحصه أولًا.","Enter a browser response code to find out what to check first.","Nereden başlayacağını görmek için tarayıcıdaki yanıt kodunu gir."),
    ({field,status,live})=>{
      const fieldCode=field("HTTP",404,"number",{min:100,max:599,step:1}),out=status();
      const advice={
        401:t("تحقّق من تسجيل الدخول.","Check your sign-in.","Oturumunu kontrol et."),
        403:t("راجِع صلاحيات الوصول وإعدادات النشر.","Review access rights and publishing settings.","Erişim izinlerini ve yayın ayarlarını kontrol et."),
        404:t("قارن الرابط باسم الملف وحالة الأحرف. افحص index.html ومجلد النشر.","Match the URL to file names and case. Check index.html and the publishing folder.","Adres ve dosya adlarını karşılaştır. Büyük harflere, index.html ve yayın klasörüne bak."),
        429:t("خفّف الطلبات وانتظر مدة Retry-After إن وُجدت.","Reduce requests. Respect Retry-After if present.","İstekleri azalt. Varsa Retry-After süresini bekle."),
        304:t("يستخدم المتصفح النسخة المحفوظة. افحص ذاكرة التخزين.","The browser can reuse a cached copy. Check its cache.","Tarayıcı önbellekteki kopyayı kullanabilir. Önbelleği kontrol et.")
      };
      const classes=[null,t("استجابة أولية، انتظر النتيجة النهائية.","Interim response. Wait for the final one.","Geçici yanıt. Sonucu bekle."),t("نجح الطلب. افحص استجابة الملفات الأخرى إن بقيت المشكلة.","Success. Check other assets if the problem remains.","Başarılı. Sorun sürerse diğer dosyalara bak."),t("راجع عنوان التحويل في Location.","Check the redirect address in Location.","Location yönlendirmesini kontrol et."),t("راجع عنوان الطلب وبياناته.","Check the request address and data.","İstek adresini ve verilerini kontrol et."),t("افحص حالة الخادم وسجلاته.","Check server health and logs.","Sunucu durumunu ve günlüklerini incele.")];
      live(()=>{const n=fieldCode.valueAsNumber;out.textContent=Number.isInteger(n)&&n>=100&&n<=599?advice[n]||classes[Math.floor(n/100)]:invalid});
    });
  tool("publish","readmebuilder",t("اكتب تعريف المشروع","README builder","README oluştur"),
    t("صف مشروعك واكتب طريقة تجربته ثم انسخ ملف README.md.","Describe the project and how to try it, then copy the README.md text.","Projeyi ve nasıl deneneceğini yaz, README.md içeriğini kopyala."),
    ({field,snippet,live})=>{
      const name=field(project,"first-site"),desc=field(t("فكرة المشروع","Description","Açıklama"),welcome);
      const usage=t("طريقة التجربة","How to try it","Nasıl denenir");
      const steps=field(usage,t("افتح index.html في المتصفح.","Open index.html in a browser.","index.html dosyasını tarayıcıda aç."),"area"),code=snippet();
      const clean=s=>escape(s.trim()).replace(/[\\[\]*_~!`#]/g,ch=>"\\"+ch);
      live(()=>{code.textContent="# "+clean(name.value)+"\n\n"+clean(desc.value)+"\n\n## "+usage+"\n\n"+steps.value.split("\n").filter(x=>x.trim()).map((x,i)=>(i+1)+". "+clean(x)).join("\n")});
    });
  window.markPractice=examples;
})();
