"use strict";
// Localized practice videos and sources are part of the existing guide.
window.markPracticeVideos=(ar,tr,t)=>{
 const videos=ar?[
 ["zVhZfY4NHug","ابدأ محادثتك الأولى","Elish Tech","#journey/2","اكتب طلبك ثم قارن جوابك بالخطة."],
 ["LbChVEs_mLs","ارفع ملفاتك وانشر موقعك","Joe Network","#journey/6","جرّب من المتصفح. تثبيت Git اختياري."],
 ["yva0nyI32vE","تطبيق آيفون مع Codex","سامر حداد","#platform/ios","مثال متقدّم اختياري يستخدم Xcode."]]:tr?[
 ["vRo3UER1iPQ","ChatGPT ile ilk konuşman","Web Wizards Academy","#journey/2","İlk isteğini yaz ve yanıtı kontrol et."],
 ["Dd1b-l7UKG4","GitHub Pages ile yayınla","Fedai AI","#journey/6","Dosyanı yükle ve bağlantını al."]]:
 [["b2r9Cdvssi0","GitHub Pages for beginners","GitHub","#journey/7","Explore GitHub Actions. For one HTML file, start with the branch exercise."]];
 const media=document.createElement("section");
 media.className="videoShelf";
 media.innerHTML=`<h2>${icon("video")} ${t("شاهد وطبّق بالعربية","Watch and practice","İzle ve uygula")}</h2><div class="videoGrid">${videos.map(([id,title,by,where,hint])=>`<article><small>YouTube · ${by}</small><a href="https://www.youtube.com/watch?v=${id}" rel="noreferrer">${title} ${icon("external")}</a><p>${hint}</p><a href="${where}" class="go">${t("جرّب الدرس","Practice","Derse geç")} ${icon("arrow")}</a></article>`).join("")}</div>`;
 $("guide").append(media);
 const sources=`<div class="sourceStrip"><a href="https://learn.microsoft.com/${t("ar-sa","en-us","tr-tr")}/training/modules/introduction-to-github/" rel="noreferrer">${icon("book")} ${t("أساسيات GitHub","GitHub basics","GitHub’a giriş")} · Microsoft Learn</a><a href="https://help.openai.com/${t("ar","en","tr-tr")}/articles/9260256-chatgpt-capabilities-overview" rel="noreferrer">${icon("chat")} ${t("إمكانات ChatGPT","ChatGPT features","ChatGPT özellikleri")} · OpenAI</a></div>`;
 media.insertAdjacentHTML("beforeend",sources);
 if(ar)media.insertAdjacentHTML("beforeend",`<div class="sourceStrip"><a href="https://elzero.org/courses/html" rel="noreferrer">${icon("code")} أساسيات HTML بالعربية · الزيرو</a><a href="https://github.com/EbookFoundation/free-programming-books/blob/main/courses/free-courses-ar.md" rel="noreferrer">${icon("book")} دورات عربية مجانية على GitHub</a></div>`);
 return videos;
};
