// app.js
"use strict";
const $ = id => document.getElementById(id);
/* Lucide icons
ISC License

Copyright (c) 2026 Lucide Icons and Contributors

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted, provided that the above
copyright notice and this permission notice appear in all copies.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

---

The following Lucide icons are derived from the Feather project:

airplay, alert-circle, alert-octagon, alert-triangle, aperture, arrow-down-circle, arrow-down-left, arrow-down-right, arrow-down, arrow-left-circle, arrow-left, arrow-right-circle, arrow-right, arrow-up-circle, arrow-up-left, arrow-up-right, arrow-up, at-sign, calendar, cast, check, chevron-down, chevron-left, chevron-right, chevron-up, chevrons-down, chevrons-left, chevrons-right, chevrons-up, circle, clipboard, clock, code, columns, command, compass, corner-down-left, corner-down-right, corner-left-down, corner-left-up, corner-right-down, corner-right-up, corner-up-left, corner-up-right, crosshair, database, divide-circle, divide-square, dollar-sign, download, external-link, feather, frown, hash, headphones, help-circle, info, italic, key, layout, life-buoy, link-2, link, loader, lock, log-in, log-out, maximize, meh, minimize, minimize-2, minus-circle, minus-square, minus, monitor, moon, more-horizontal, more-vertical, move, music, navigation-2, navigation, octagon, pause-circle, percent, plus-circle, plus-square, plus, power, radio, rss, search, server, share, shopping-bag, sidebar, smartphone, smile, square, table-2, tablet, target, terminal, trash-2, trash, triangle, tv, type, upload, x-circle, x-octagon, x-square, x, zoom-in, zoom-out

The MIT License (MIT) (for the icons listed above)

Copyright (c) 2013-present Cole Bemis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
const icons={
"Bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"></path>", "BookmarkCheck": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\"></path><path d=\"m9 10 2 2 4-4\"></path>",
 "route": "<path d=\"M9 5h8.5a1 1 0 0 1 0 7h-11a1 1 0 0 0 0 7H15\"></path><circle cx=\"18\" cy=\"19\" r=\"3\"></circle><circle cx=\"6\" cy=\"5\" r=\"3\"></circle>",
 "code": "<path d=\"m18 16 4-4-4-4\"></path><path d=\"m6 8-4 4 4 4\"></path><path d=\"m14.5 4-5 16\"></path>",
 "book": "<path d=\"M12 5v16\"></path><path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"></path>",
 "quiz": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"m9 14 2 2 4-4\"></path>",
 "spark": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\"></path><path d=\"M20 2v4\"></path><path d=\"M22 4h-4\"></path><circle cx=\"4\" cy=\"20\" r=\"2\"></circle>",
 "moon": "<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\"></path>",
 "sun": "<circle cx=\"12\" cy=\"12\" r=\"4\"></circle><path d=\"M12 2v2\"></path><path d=\"M12 20v2\"></path><path d=\"m4.93 4.93 1.41 1.41\"></path><path d=\"m17.66 17.66 1.41 1.41\"></path><path d=\"M2 12h2\"></path><path d=\"M20 12h2\"></path><path d=\"m6.34 17.66-1.41 1.41\"></path><path d=\"m19.07 4.93-1.41 1.41\"></path>",
 "up": "<path d=\"M12 3v12\"></path><path d=\"m17 8-5-5-5 5\"></path><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path>",
 "calc": "<rect width=\"16\" height=\"20\" x=\"4\" y=\"2\" rx=\"2\"></rect><line x1=\"8\" x2=\"16\" y1=\"6\" y2=\"6\"></line><line x1=\"16\" x2=\"16\" y1=\"14\" y2=\"18\"></line><path d=\"M16 10h.01\"></path><path d=\"M12 10h.01\"></path><path d=\"M8 10h.01\"></path><path d=\"M12 14h.01\"></path><path d=\"M8 14h.01\"></path><path d=\"M12 18h.01\"></path><path d=\"M8 18h.01\"></path>",
 "link": "<path d=\"M9 17H7A5 5 0 0 1 7 7h2\"></path><path d=\"M15 7h2a5 5 0 1 1 0 10h-2\"></path><line x1=\"8\" x2=\"16\" y1=\"12\" y2=\"12\"></line>",
 "branch": "<path d=\"M15 6a9 9 0 0 0-9 9V3\"></path><circle cx=\"18\" cy=\"6\" r=\"3\"></circle><circle cx=\"6\" cy=\"18\" r=\"3\"></circle>",
 "edit": "<path d=\"M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7\"></path><path d=\"M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z\"></path>",
 "markdown": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\"></path><path d=\"M14 2v5a1 1 0 0 0 1 1h5\"></path><path d=\"M10 9H8\"></path><path d=\"M16 13H8\"></path><path d=\"M16 17H8\"></path>",
 "eye": "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>",
 "check": "<path d=\"M20 6 9 17l-5-5\"></path>",
 "clock": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"></path><path d=\"M3 3v5h5\"></path><path d=\"M12 7v5l4 2\"></path>",
 "download": "<path d=\"M12 15V3\"></path><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"></path><path d=\"m7 10 5 5 5-5\"></path>",
 "next": "<path d=\"m15 18-6-6 6-6\"></path>",
 "arrow": "<path d=\"m12 19-7-7 7-7\"></path><path d=\"M19 12H5\"></path>",
 "target": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><circle cx=\"12\" cy=\"12\" r=\"6\"></circle><circle cx=\"12\" cy=\"12\" r=\"2\"></circle>",
 "checked": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"></rect><path d=\"m16 9-5.5 5.5L8 12\"></path>",
 "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"></rect>",
 "rocket": "<path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"></path><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09\"></path><path d=\"M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z\"></path><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 .05 5 .05\"></path>",
 "folder": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\"></path>",
 "save": "<path d=\"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z\"></path><path d=\"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7\"></path><path d=\"M7 3v4a1 1 0 0 0 1 1h7\"></path>",
 "settings": "<path d=\"M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>",
 "search": "<path d=\"m21 21-4.34-4.34\"></path><circle cx=\"11\" cy=\"11\" r=\"8\"></circle>",
 "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"></path>",
 "award": "<path d=\"M10 14.66V17a1 1 0 0 1-1 1 2 2 0 0 0-2 2v2\"></path><path d=\"M14 14.66V17a1 1 0 0 0 1 1 2 2 0 0 1 2 2v2\"></path><path d=\"M17.916 10H19.5A2.5 2.5 0 0 0 22 7.5V5a1 1 0 0 0-1-1h-3\"></path><path d=\"M4 22h16\"></path><path d=\"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z\"></path><path d=\"M6.084 10H4.5A2.5 2.5 0 0 1 2 7.5V5a1 1 0 0 1 1-1h3\"></path>",
 "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"></path><path d=\"M2 12h20\"></path>",
 "bot": "<path d=\"M12 8V4H8\"></path><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"></rect><path d=\"M2 14h2\"></path><path d=\"M20 14h2\"></path><path d=\"M15 13v2\"></path><path d=\"M9 13v2\"></path>",
 "phone": "<rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\" ry=\"2\"></rect><path d=\"M12 18h.01\"></path>",
 "monitor": "<path d=\"M10 14v4\"></path><path d=\"M18 5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7\"></path><path d=\"M7 18h4\"></path><rect x=\"15\" y=\"9\" width=\"7\" height=\"12\" rx=\"2\"></rect>",
 "wallet": "<path d=\"M3 11h3.75a2 2 0 0 1 1.6.8l.45.6a4 4 0 0 0 6.4 0l.45-.6a2 2 0 0 1 1.6-.8H21\"></path><path d=\"M3 7h18\"></path><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"></rect>",
 "idea": "<path d=\"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5\"></path><path d=\"M9 18h6\"></path><path d=\"M10 22h4\"></path>",
 "chat": "<path d=\"M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z\"></path><path d=\"M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1\"></path>",
 "tools": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"></path>",
 "brain": "<path d=\"M12 13h4\"></path><path d=\"M12 18h6a2 2 0 0 1 2 2v1\"></path><path d=\"M12 8h8\"></path><path d=\"M12 9a4.17 4.17 0 0 1-3 4\"></path><path d=\"M16 8V5a2 2 0 0 1 2-2\"></path><path d=\"M6 18a4 4 0 0 1-2-7.465\"></path><path d=\"M6.004 5.125a4 4 0 0 0-2.526 5.77\"></path><path d=\"M6.294 6.294A3 3 0 1 1 12 5v13a4 4 0 1 1-7.967-.518\"></path><circle cx=\"16\" cy=\"13\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"18\" cy=\"3\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"20\" cy=\"21\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"20\" cy=\"8\" r=\".5\" fill=\"currentColor\"></circle>",
 "shopping": "<path d=\"m2.05 2.05 1.099-.028a1 1 0 0 1 1.008.815l2.69 14.347A1 1 0 0 0 7.83 18H18\"></path><path d=\"M4.563 5h16.435a1 1 0 0 1 .981 1.204l-1.026 6.226A2 2 0 0 1 18.962 14H6.25\"></path><circle cx=\"18\" cy=\"20\" r=\"2\"></circle><circle cx=\"8\" cy=\"20\" r=\"2\"></circle>",
 "test": "<path d=\"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2\"></path><path d=\"M6.453 15h11.094\"></path><path d=\"M8.5 2h7\"></path>",
 "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\"></path><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"></circle><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"></circle>",
 "list": "<path d=\"M13 5h8\"></path><path d=\"M13 12h8\"></path><path d=\"M13 19h8\"></path><path d=\"m3 17 2 2 4-4\"></path><path d=\"m3 7 2 2 4-4\"></path>",
 "laptop": "<path d=\"M18 5a2 2 0 0 1 2 2v8.526a2 2 0 0 0 .212.897l1.068 2.127a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45l1.068-2.127A2 2 0 0 0 4 15.526V7a2 2 0 0 1 2-2z\"></path><path d=\"M20.054 15.987H3.946\"></path>",
 "back": "<path d=\"M5 12h14\"></path><path d=\"m12 5 7 7-7 7\"></path>",
 "video": "<path d=\"M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z\"></path><circle cx=\"12\" cy=\"12\" r=\"10\"></circle>",
 "install": "<path d=\"M12 13V7\"></path><path d=\"m15 10-3 3-3-3\"></path><rect width=\"20\" height=\"14\" x=\"2\" y=\"3\" rx=\"2\"></rect><path d=\"M12 17v4\"></path><path d=\"M8 21h8\"></path>",
 "languages": "<path d=\"m5 8 6 6\"></path><path d=\"m4 14 6-6 2-3\"></path><path d=\"M2 5h12\"></path><path d=\"M7 2h1\"></path><path d=\"m22 22-5-10-5 10\"></path><path d=\"M14 18h6\"></path>",
 "phoneAdd": "<rect width=\"7\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"></rect><path d=\"M13 8.32a7.43 7.43 0 0 1 0 7.36\"></path><path d=\"M16.46 6.21a11.76 11.76 0 0 1 0 11.58\"></path><path d=\"M19.91 4.1a15.91 15.91 0 0 1 .01 15.8\"></path>",
 "close": "<path d=\"M18 6 6 18\"></path><path d=\"m6 6 12 12\"></path>",
 "external": "<path d=\"M7 7h10v10\"></path><path d=\"M7 17 17 7\"></path>",
};
const icon=name=>`<i aria-hidden="true" class="ic-${name}"><svg viewBox="0 0 24 24">${icons[name]}</svg></i>`;
document.querySelectorAll("[data-icon]").forEach(e=>{e.outerHTML=icon(e.dataset.icon);});
const num=n=>String(n);
const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)");
const moving=new WeakMap();
function enter(el,dx=0,dy=6){
 if(!el||reduceMotion.matches||document.documentElement.classList.contains("calm")||!window.Motion?.animate)return;
 moving.get(el)?.stop();
 const animation=window.Motion.animate(el,{x:[dx,0],y:[dy,0]},{duration:.22,ease:[.2,.74,.23,1]});
 moving.set(el,animation);
}
const escapeText=value=>String(value).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;");
const lessons=[
 ["publish","route","İlk siteni yayımla","Depo oluştur, bağlantını kopyala ve dene.","Pages","Yayımlamayı burada dene. Hesabına veya dosyalarına erişmeden her adımın nedenini açıklıyoruz."],
 ["edit","edit","İlk değişikliğini kaydet","Hedefini değiştir, sürümleri karşılaştır ve bir kayıt mesajı yaz.","Commit","Commit, yaptığın değişikliği ve nedenini açıklayan bir mesajı birlikte kaydeder. Bu sayfadaki örnek defterde dene."],
 ["markdown","markdown","Defterini biçimlendir","Başlık ve görev yaz, sonucu hemen gör.","Markdown","Markdown ile düz metni görev listesine dönüştür. Alıştırmayı bitirmek için bir görevi tamamlandı olarak işaretle."],
 ["branch","branch","Bir dal oluştur ve birleştir","Bir değişikliği ayrı bir daldan ana dala kadar izle.","Branch","Ayrı bir dalda başlığı değiştir. Farkı incele, ardından dalları birleştir ve ana dalın ne zaman değiştiğini gör."],
 ["lab","code","Hobi kartı hazırla","Türkçe bir sayfayı düzenle ve indir.","HTML","Başlık, açıklama ve bir rengin çevrimdışı çalışan tek bir HTML dosyasına nasıl dönüştüğünü gör."],
 ["quiz","quiz","Kendini sına","9 uygulamalı soru ve açıklamalı cevapları.","","9 kısa soruya cevap ver. Cevaplarına göre tekrarlayabileceğin dersler önereceğiz."]
];
const lesson=id=>lessons.find(item=>item[0]===id);
const key="start-here-ar.v1";
const state={done:[],missed:[],score:null,theme:null};
const media=matchMedia("(prefers-color-scheme: dark)");
const localWarning="Depolama kullanılamıyor. Sayfayı kapatınca ilerlemen silinecek.";
function persist(){
 try{localStorage.setItem(key,JSON.stringify(state));}
 catch{$("privacy").textContent=localWarning;}
}
try{
 const previous=JSON.parse(localStorage.getItem(key)||"{}");
 for(const prop of ["done","missed"]){
  if(Array.isArray(previous[prop]))state[prop]=Array.from(new Set(previous[prop].filter(id=>lesson(id))));
 }
 if(["dark","light"].includes(previous.theme))state.theme=previous.theme;
 if(Number.isInteger(previous.score)&&previous.score>=0&&previous.score<=9)state.score=previous.score;
}catch{$("privacy").textContent=localWarning;}
function theme(){
 const dark=state.theme?state.theme==="dark":media.matches;
 document.documentElement.classList.toggle("dark",dark);
 document.querySelector('meta[name="theme-color"]').content=dark?"#141211":"#fffaf7";
 $("theme").innerHTML=icon(dark?"sun":"moon");
 $("theme").setAttribute("aria-label",dark?"Açık temaya geç":"Koyu temaya geç");
}
$("theme").onclick=()=>{state.theme=document.documentElement.classList.contains("dark")?"light":"dark";theme();persist();};
media.addEventListener("change",theme);
theme();
function finish(id){
 if(!state.done.includes(id))state.done.push(id);
 persist();
}
let lastHome="";
function home(){
 const signature=JSON.stringify([state.done,state.missed,state.score,currentLesson]);
 if(lastHome===signature)return;
 lastHome=signature;
 const left=lessons.filter(([id])=>!state.done.includes(id));
 const first=left.find(l=>l[0]===currentLesson)||left[0]||lesson("quiz");
 const recommended=lesson(state.missed[0])||first;
 $("resume").href="#"+first[0];
 $("resume").innerHTML=(left.length===lessons.length&&!currentLesson?"Yayımlamayı dene":left.length?"Devam et":"Tekrar çöz")+icon("arrow");
 
 $("lessons").innerHTML=lessons.map(([id,,title,sub,term],idx)=>{
  const done=state.done.includes(id);
  return `<li class="${done?"done":first[0]===id?"current":""}"><span class="num">${done?icon("check")+'<span class="sr">Tamamlandı</span>':num(idx+1)}</span><a class="lesson" href="#${id}">${icon(lessonSymbols[id])}<span><b>${title}</b><small>${sub}</small></span><bdi class="meta">${term|| (state.score===null?"":num(state.score)+" / 9")}</bdi>${icon("next")}</a></li>`;
 }).join("");
 $("count").textContent=num(state.done.length)+" / 6 tamamlandı";
 $("segments").innerHTML=lessons.map(([id])=>state.done.includes(id)?'<span class="passed"></span>':'<span></span>').join("");
 const review=state.missed.length>0;
 $("insight").textContent=review?`Puanın ${num(state.score)} / 9. “${recommended[2]}” dersini gözden geçir ve testi tekrar çöz.`:left.length===lessons.length&&recommended[0]==="publish"?"Örnek bir hesap ve 2 dosyayla başla. Alıştırma bitince arkadaşına hangi bağlantıyı göndereceğini bileceksin.":left.length?recommended[5]:"Tüm dersleri bitirdin ve her soruyu doğru cevapladın. Şimdi kendi fikrinden bir kart tasarla.";
 const target=(!review&&!left.length)?lesson("lab"):recommended;
 $("suggest").href="#"+target[0];$("suggest").innerHTML=target[2]+icon("arrow");
}
const lessonSymbols={publish:"rocket",edit:"edit",markdown:"markdown",branch:"branch",lab:"palette",quiz:"award",real:"globe",guide:"book",journey:"compass",ai:"spark",build:"bot",platform:"monitor",budget:"calc"};
const stepsIcons=["folder","up","save","settings","branch","search","link","compass","award"];
const siteURL="https://waelsefo360-ai.github.io/start-here-ar/";
const positions=new Map();
let returning=false,backTimeout=0;
function record(hash,replace=false){
 const current=history.state?.mark;
 const parent=location.hash||"#home";
 const next=replace?current:{parent,depth:(current?.depth||0)+1};
 if(hash===parent&&!replace)return;
 try {
  if(!replace)history.replaceState({...history.state,mark:{...current,y:window.scrollY}},"",location.href);
  history[replace?"replaceState":"pushState"]({mark:next},"",hash);}
 catch{location.hash=hash;}
}
function goBack(){
 if(returning)return;
 if(history.state?.mark?.depth){
  returning=true;clearTimeout(backTimeout);backTimeout=setTimeout(()=>{returning=false;},650);
  history.back();return;
 }
 if(activeView==="helper"&&location.hash.startsWith("#helper/codes/")){record("#helper/codes",true);route();return;}
 if(activeView==="learn"&&location.hash.startsWith("#learn/")){record("#learn",true);route();return;}
 if(activeView==="tools"&&location.hash.startsWith("#tools/")){record("#tools",true);route();return;}
 if(activeView==="preferences"&&location.hash.startsWith("#settings/")){record("#settings",true);route();return;}
 if(activeView==="journey"&&window.journey?.step?.()>1){record("#journey/"+(window.journey.step()-1),true);route();return;}
 if(activeView==="publish"&&training.at>0){record("#publish/"+training.at,true);route();return;}
 record("#home",true);route();
}
let activeView="", helperFrom="home", currentLesson="", pendingQuestion="";
if("scrollRestoration" in history)history.scrollRestoration="manual";
// Use the same digits when the keyboard inserts Arabic-Indic numerals.
document.addEventListener("input",e=>{
 const el=e.target;
 if(e.isComposing||!el.matches("input[type=text],input:not([type]),input[type=search],textarea"))return;
 const value=el.value.replace(/[\u0660-\u0669\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)%16));
 if(value!==el.value){
  const {selectionStart,selectionEnd}=el;el.value=value;el.setSelectionRange(selectionStart,selectionEnd);
 }
},true);
const workshops={
 journey:["Fikirden yayına","Örneği burada dene veya adımları kendi hesaplarında uygula. Rehber metnini göndermez ve senin adına yayın yapmaz."],
 ai:["Yapay zekâ araçlarını öğren","Bir araç seç, açık bir istek yaz ve öğrendiklerini sına."],
 build:["Kendi asistanını yap","Asistanına ad ver, kendi örneklerinle eğit, ardından dene ve indir."],
 budget:["Uygulamanın maliyeti ne kadar?","Ücretsiz örnekle başla, ardından sayıları değiştirerek masraflarını hesapla."],
 platform:["Uygulaman nerede çalışacak?","Geliştirme ve yayımlama adımlarını görmek için cihaz seç."]
};
for(const [id,,title,,,description] of [...lessons,...Object.entries(workshops).map(([key,[name,detail]])=>[key,null,name,null,null,detail]),["real",null,"Hesabından yayımla",null,null,"Yeni bir projede yalnızca herkese açabileceğin dosyaları kullan. Hazır bir sayfan yoksa örneği indir."],["guide",null,"GitHub rehberi",null,null,"Bir düğmenin adını veya karşılaştığın sorunu ara. Her cevapla birlikte bir alıştırma bulacaksın."]]){
 $(id).insertAdjacentHTML("afterbegin",`<div class="subhead">
 <div class="between"><a class="crumb" href="#home">${icon("arrow")} Derslere dön</a>
 <button class="shareLesson" data-share="${id}">${icon("link")} ${id==="publish"||id==="journey"?"Adım":"Ders"} bağlantısını kopyala</button></div>
 <div class="shareResult" role="status"></div>
 <h1 tabindex="-1"><span aria-hidden="true">${icon(lessonSymbols[id])}</span> ${title}</h1><p>${description}</p></div>`);
 if(workshops[id])$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail tracks" role="navigation" aria-label="Uygulama atölyeleri">${["ai","build","platform","budget"].map((to,i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["Araçlar","Asistanım","Platform","Maliyet"][i]}</a>`).join("")}</div>`);
 if(lesson(id))$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail" role="navigation" aria-label="Dersler">${lessons.map(([to],i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["Yayımla","Düzenle","Biçim","Dallar","Atölye","Test"][i]}</a>`).join("")}</div>`);
}
async function copyLesson(button){
 const id=button.dataset.share;
 const result=$(id).querySelector(".shareResult");
 const selected=$(id).querySelector("[data-tool][aria-pressed=true],[data-platform][aria-pressed=true]");
 const step=id==="journey"?window.journey?.step?.():id==="publish"&&training.at<8?training.at+1:selected?.dataset.tool||selected?.dataset.platform;
 const url=siteURL+(document.documentElement.lang==="ar"?"":document.documentElement.lang+".html")+"#"+id+(step?"/"+step:"");
 result.replaceChildren();
 try{
  await navigator.clipboard.writeText(url);
  if(activeView===id)window.markClipFeedback?.("copied",result);
  result.textContent="Bağlantı kopyalandı. Şimdi paylaşabilirsin.";
 }catch{
  const input=document.createElement("input");
  input.readOnly=true;input.dir="ltr";input.value=url;
  input.setAttribute("aria-label","Paylaşım bağlantısı");
  result.append("Paylaşmak için bağlantıyı kopyala",input);
  if(activeView===id){input.focus();input.select();window.markClipFeedback?.("copyHelp",result);}
 }
}
function clearReset(){
 $("resetInline").hidden=true;
 $("reset").setAttribute("aria-expanded","false");
}
function route(event){
 const firstRoute=!activeView;
 returning=false;clearTimeout(backTimeout);
 if(location.hash==="#library")history.replaceState(history.state,"","#settings");
 const hash=location.hash.slice(1);
 
 const deep=/^publish\/([1-8])$/.exec(hash);
 const part=/^(ai)\/(chatgpt|claude|codex)$/.exec(hash)||/^(platform)\/(web|android|ios|desktop)$/.exec(hash);
 const trip=/^journey\/([1-8])$/.exec(hash);
 const finished=hash==="publish/done";
 const prefPath=/^settings(?:\/(?:audio|downloads|appearance|motion|device))?$/.test(hash);
 if(prefPath)positions.delete("preferences");
 const toolPath=/^tools(?:\/[a-z0-9]+)?$/.test(hash);
 if(toolPath)positions.delete("tools");
 const id=/^learn(?:\/[a-z0-9]+)?$/.test(hash)?"learn":/^helper\/(chat|image|video|codes(?:\/(?:url|sku|text|tel|email|wa|wifi|scan))?)$/.test(hash)?"helper":toolPath?"tools":prefPath?"preferences":finished?"publish":trip?"journey":part?part[1]:deep?"publish":lesson(hash)||["real","guide","helper","install","preferences",...Object.keys(workshops)].includes(hash)?hash:"home";
 if(activeView && activeView!==id)positions.set(activeView,window.scrollY);
 if(activeView!==id)document.querySelectorAll(".shareResult").forEach(el=>el.replaceChildren());
 if(id==="helper"&&activeView!=="helper"){
  helperFrom=activeView||"home";
  $("returnTo").href="#"+helperFrom;
  const names={journey:"Uygulama rehberi",guide:"Rehber",real:"Yayımlama adımları",home:"Dersler",ai:"Yapay zekâ",build:"Asistan atölyesi",budget:"Hesaplayıcı",platform:"Platformlar"};
  $("returnLabel").textContent="Geri dön · "+(names[helperFrom]||"Alıştırma");
 }
 clearReset();
 if(finished)simulate(8,false);
 if(hash==="publish"&&activeView==="publish"&&training.at!==0)simulate(0,false);
 if(deep && (training.at!==Number(deep[1])-1||!activeView)){
  const at=Number(deep[1])-1;
  Object.assign(training,{pick:at>=2?[0,1]:[],sub:0,ref:at>=5?"main":"none",mode:"branch",folder:"root"});
  simulate(at,false);
  positions.delete(id);
 }
 if(part||((id==="ai"||id==="platform")&&activeView===id)){
  const select=()=>{
   const button=$(id).querySelector(`[data-${id==="ai"?"tool":"platform"}="${part?part[2]:id==="ai"?"chatgpt":"web"}"]`);
   if(button&&button.getAttribute("aria-pressed")!=="true"){button.dataset.history="true";button.click();delete button.dataset.history;}
  };
  if(document.readyState==="loading"||!$(id).querySelector("button[aria-pressed]"))document.addEventListener("DOMContentLoaded",select,{once:true});else select();
  positions.delete(id);
 }
 if(id==="journey"&&window.journey?.open){
  if(trip)window.journey.open(Number(trip[1]));
  else if(activeView===id)window.journey.open(1);
  if(trip)positions.delete("journey");
 }
 if(lesson(id))currentLesson=id;
 if(id==="home")home();
 if(id==="guide"){
  const resume=$("guideReturn");
  resume.hidden=!currentLesson;
  if(currentLesson){
   resume.href="#"+currentLesson;
   resume.textContent="Alıştırmaya devam et · "+lesson(currentLesson)[2];
  }
 }
 if(activeView!==id)document.querySelectorAll(".view").forEach(el=>{if(el.hidden===(el.id===id))el.hidden=el.id!==id;});
 const parent=id==="journey"||id==="tools"?"ai":["edit","branch","markdown","quiz","lab"].includes(id)?"home":id==="platform"?"build":id==="real"?"publish":id;
 document.querySelectorAll("nav a,#ask").forEach(link=>{
  const active=link.id==="ask"?id==="helper"&&!/^helper\/(image|video|codes(?:\/(?:url|sku|text|tel|email|wa|wifi|scan))?)$/.test(hash):link.hash==="#"+parent;
  if(active)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
 });
 activeView=id;
 if($("pageBack"))$("pageBack").hidden=id==="home";
 window.markRefresh?.();
 if(id==="helper"&&hash==="helper"&&window.answer){
  $("question").value=pendingQuestion;
  window.answer(pendingQuestion,false);
  pendingQuestion="";
 }
 const title=$(id).querySelector(".welcome:not(.slideHidden) h1")||$(id).querySelector("h1");
 if(id!=="home"&&!title.hasAttribute("tabindex"))title.tabIndex=-1;
 document.title=title.textContent.trim()+" • MarkLearn";
 if(firstRoute)return;
 const previousY=event?.type==="hashchange"?history.state?.mark?.y:null;
 window.scrollTo(0,Number.isFinite(previousY)?previousY:id==="helper"||id==="learn"?0:positions.get(id)||0);
 title.focus({preventScroll:true});
}
// Keep hash links shareable while swapping sections without a page reload.
function navigate(hash){
 record(hash);
 route();
}
addEventListener("hashchange",route);
document.addEventListener("click",e=>{
 if(e.defaultPrevented||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 const option=e.target.closest("[data-tool],[data-platform]");
 if(option&&!option.dataset.history&&["ai","platform"].includes(activeView)){
  $(activeView).querySelector(".shareResult").replaceChildren();
  const hash="#"+activeView+"/"+(option.dataset.tool||option.dataset.platform);
  record(hash);window.markRefresh?.();
 }
 const share=e.target.closest("[data-share]");
 if(share){copyLesson(share);return;}
 const link=e.target.closest('a[href^="#"]');
 if(!link||link.classList.contains("skip"))return;
 e.preventDefault();
 if(link.matches("#returnTo,.coach-return")&&history.state?.mark?.parent?.split("/")[0]==="#"+helperFrom){goBack();return;}
 if(link.matches(".brand,nav a[href='#home']"))positions.delete("home");
 if(link.hash==="#learn"&&location.hash.startsWith("#learn/")){
  if(history.state?.mark?.parent==="#learn")goBack();else navigate("#learn");return;
 }
 if(link.hash==="#tools"&&location.hash.startsWith("#tools/")){
  if(history.state?.mark?.parent==="#tools")goBack();else navigate("#tools");return;
 }
 if(link.matches("header nav a")&&link.hash==="#"+activeView&&location.hash!==link.hash){
  navigate(link.hash);return;
 }
 if((link.hash==="#"+activeView&&!(["helper","learn"].includes(activeView)&&location.hash!=="#"+activeView))||link.hash==="#settings"&&location.hash==="#settings"){
  window.scrollTo({top:0,behavior:reduceMotion.matches?"auto":"smooth"});
  return;
 }
 navigate(link.hash);
});
document.querySelector(".skip").onclick=e=>{e.preventDefault();$("content").focus();};
$("reset").onclick=()=>{
 if(!$("resetInline").hidden){clearReset();return;}
 $("resetInline").hidden=false;
 $("reset").setAttribute("aria-expanded","true");
 $("cancelReset").focus();
};
$("cancelReset").onclick=()=>{clearReset();$("reset").focus();};
$("clearNow").onclick=()=>{
 state.done=[];state.missed=[];state.score=null;persist();
 clearReset();startTest();resetWalk();positions.clear();currentLesson="";
 if(activeView!=="home"){navigate("#home");positions.clear();}
 else{home();window.scrollTo(0,0);$("resume").focus({preventScroll:true});}
};

let lastGoal="Hedefimi buraya yazıyorum";
function showEditor(page){
 ["writing","comparing","committed"].forEach(id=>{$(id).hidden=id!==page;});
 $("editError").textContent="";
 if(page==="committed")$("committed").querySelector("h2").focus();
 else $(page==="writing"?"goal":"message").focus();
}
$("idea").onclick=()=>{
 if($("goal").value.trim()&&$("goal").value.trim()!==lastGoal){
  $("editError").textContent="Kaydetmediğin bir metin var. Önce önizle veya alanı temizle.";return;
 }
 const example="Hobimi tanıtan bir sayfa tasarlamak istiyorum.";
 $("goal").value=example===lastGoal?"Kartıma fotoğraf ekleyeceğim.":example;
 $("editError").textContent="";$("goal").focus();
};
$("preview").onclick=()=>{
 const goal=$("goal").value.trim();
 if(!goal||goal===lastGoal){
  $("editError").textContent=goal?"Metin kayıtlı sürümle aynı. Bir kelimeyi değiştir ve farkı önizle.":"Bir hedef yaz veya örneği kullan.";return;
 }
 $("before").textContent=lastGoal;$("after").textContent=goal;showEditor("comparing");
};
$("back").onclick=()=>showEditor("writing");
$("commit").onclick=()=>{
 const summary=$("message").value.trim();
 if(!summary){$("editError").textContent="Değişikliği kısaca açıkla.";return;}
 if(!$("records").querySelector(".record"))$("records").replaceChildren();
 lastGoal=$("after").textContent;
 $("records").insertAdjacentHTML("afterbegin",`<div class="record"><strong>${escapeText(summary)}</strong><p>${escapeText(lastGoal)}</p></div>`);
 $("message").value="";
 $("committed").querySelector("h2").textContent="Sürüm "+num($("records").children.length)+" alıştırmada kaydedildi";
 finish("edit");showEditor("committed");
};
$("again").onclick=()=>{showEditor("writing");$("goal").select();};
function download(name,content,type){
 const url=URL.createObjectURL(new Blob([content],{type:type+";charset=utf-8"}));
 const a=document.createElement("a");a.href=url;a.download=name;
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
function previewMD(){
 let heading=false,checked=false;
 $("rendered").innerHTML=$("md").value.split(/\r?\n/).map(line=>{
  const text=line.trim();if(!text)return "";
  const title=text.match(/^#{1,3}\s+(.+)/);
  if(title){heading=true;return "<h3>"+escapeText(title[1])+"</h3>";}
  const task=text.match(/^- \[([ xX])\]\s+(.+)/);
  if(task){
   const done=task[1]!==" ";checked=checked||done;
   return `<p class="${done?"checked":""}">${icon(done?"checked":"square")} ${escapeText(task[2])}</p>`;
  }
  return "<p>"+escapeText(text.replace(/^[-*] /,"• "))+"</p>";
 }).join("")||"<p>Yazdıkça önizleme görünecek.</p>";
 return {heading,checked};
}
$("md").oninput=()=>{previewMD();$("mdFeedback").textContent="";$("mdNext").hidden=true;};
$("mdHint").onclick=()=>{$("mdFeedback").textContent="Şu satırı dene · ‎- [x] Dersi okudum‎ · Üstüne bir başlık ekle. Başlık için önce # ve bir boşluk kullan.";};
$("checkMd").onclick=()=>{
 const {heading,checked}=previewMD();
 $("mdFeedback").textContent=!heading?"Başlık için önce # ve bir boşluk koy, sonra başlığı yaz.":!checked?"Görev satırında köşeli parantezlerin arasına x koy, boşluk bırak ve görevi yaz.":"Bravo! Başlık ve tamamlanmış görev birlikte görünüyor.";
 if(heading&&checked){finish("markdown");$("mdNext").hidden=false;}
};
$("getMd").onclick=()=>{if($("md").value.trim())download("README.md",$("md").value,"text/markdown");else $("mdFeedback").textContent="İndirmeden önce bir şey yaz.";};
previewMD();
const branchSteps=[
 ["Dal oluştur","Yeni dal, main dalındaki başlıkla başlar. Dalın adı my-card.","Dal oluştur my-card"],
 ["Dalı düzenle","my-card dalında başlığı değiştir ve kaydet. Ana daldaki başlık aynı kalır.","Değişikliği kaydet"],
 ["Birleştirme isteği aç","Kaynak olarak my-card, hedef olarak main seç. İsteği açınca farkı inceleyebilirsin.","İstek aç · Pull request"],
 ["Farkı incele","Başlıkları karşılaştır. Yeni başlık uygunsa değişikliği birleştir. Hedef dal main.","Birleştir"],
 ["Değişikliğin eklendiği dal main","Artık iki başlık aynı. Atölyede gerçek bir kart oluşturmayı dene.","Atölyeyi aç"]
];
let step=0,branchName="";
const original="Küçük bahçem";
function branch(){
 const [title,desc,label]=branchSteps[step];
 $("branchTitle").dataset.stage=String(step+1);
 $("branchTitle").textContent=title;$("branchDirection").textContent=desc;
 $("branchAction").textContent=label;$("retryBranch").hidden=step===0;
 $("branchStep").textContent=num(step)+" / 4";
 $("branchEdit").hidden=step!==1;$("branchError").textContent="";
 ["fork","node","merging"].forEach((id,i)=>$(id).classList.toggle("future",step<=i));
 document.querySelector(".graph").classList.toggle("merged",step===4);
 const safe=escapeText(branchName);
 $("branchState").innerHTML=`<p><bdi>main</bdi> · ${step===4?safe:original}</p>`+
 (step?`<p><bdi>my-card</bdi> · ${step<2?original:safe}</p>`:"")+
 (step===3?`<div class="diff old">− ${original}</div><div class="diff">+ ${safe}</div>`:"");
}
$("branchAction").onclick=()=>{
 if(step===4){navigate("#lab");return;}
 if(step===1){
  branchName=$("newTitle").value.trim();
  if(!branchName||branchName===original){$("branchError").textContent="İlk başlıktan farklı bir başlık seç.";return;}
 }
 step++;branch();if(step===4)finish("branch");
 if(step===1)$("newTitle").focus();else $("branchTitle").focus();
};
$("retryBranch").onclick=()=>{step=0;$("newTitle").value="";branch();$("branchTitle").focus();};
branch();
const tones=[["Çivit mavisi","#405bc4"],["Mavi","#2862ac"],["Bakır","#994223"],["Bordo","#95244a"],["Lacivert","#27344c"]];
let tone=tones[0][1];
const originalBody=$("cardText").value;
function updateCard(){
 const name=$("cardName").value.trim(),body=$("cardText").value.trim();
 $("cardHeading").textContent=name||"Kart başlığı";$("cardBody").textContent=body||"Hobini anlat";
 $("card").style.setProperty("--tone",tone);
 $("source").textContent=`<!doctype html>
<html lang="tr" dir="ltr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(name)}</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f4f6fc;color:#182849;font:1.16rem/1.85 Tahoma,sans-serif}
main{background:white;width:min(88%,32rem);box-sizing:border-box;border-radius:20px;padding:2rem;border-top:9px solid ${tone};overflow-wrap:anywhere}
b{color:${tone}}p{white-space:pre-wrap;color:#465776}
</style>
<main>
  <b>Hobim</b>
  <h1>${escapeText(name)}</h1>
  <p>${escapeText(body)}</p>
</main>
</html>`;
 $("labTip").textContent="";$("labNext").hidden=true;
}
tones.forEach(([name,value])=>{
 const button=document.createElement("button");button.className="swatch";
 button.setAttribute("aria-label",name);button.title=name;button.style.setProperty("--swatch",value);
 button.onclick=()=>{tone=value;paintTones();updateCard();};$("colors").append(button);
});
function paintTones(){
 [...$("colors").children].forEach((b,i)=>{
  const chosen=tones[i][1]===tone;b.setAttribute("aria-pressed",String(chosen));b.innerHTML="<span>"+(chosen?icon("check"):"")+"</span>";
 });
}
$("viewSource").onclick=()=>{
 $("source").hidden=!$("source").hidden;
 $("viewSource").textContent=$("source").hidden?"Kodu göster":"Kodu gizle";
 $("viewSource").setAttribute("aria-expanded",String(!$("source").hidden));
};
$("cardName").oninput=$("cardText").oninput=updateCard;
$("download").onclick=()=>{
 if(!$("cardName").value.trim()||!$("cardText").value.trim()){$("labTip").textContent="İndirmeden önce başlık ve açıklama ekle.";return;}
 updateCard();download("index.html",$("source").textContent,"text/html");
 if($("cardName").value.trim()===original&&$("cardText").value.trim()===originalBody&&tone===tones[0][1]){
  $("labTip").textContent="Örneği indirmeyi seçtin. Alıştırmayı tamamlamak için başlığı, açıklamayı veya rengi değiştir ve tekrar indir.";return;
 }
 finish("lab");$("labTip").textContent="İndirilenler klasöründe index.html dosyasını aç. Tarayıcı adına sayı eklediyse yayımlamadan önce adı tekrar index.html yap."; $("labNext").hidden=false;
};
paintTones();updateCard();
const questions=[
 ["publish","Örnekteki sayfayı göstermek için hangi dosyayı ana dizine koyarsın?",["website.zip","index.html","private-notes.txt"],1,"Örneğimizde tarayıcı index.html dosyasını açar. Yüklemeden önce arşivi aç ve kişisel notları çıkar."],
 ["publish","Site dosyaların main dalının ana dizininde. Pages için hangi klasörü seçersin?",["/(root)","/docs","/images"],0,"Ana sayfayı kök dizine koydun. Yalnızca site dosyaların docs içindeyse o klasörü seç."],
 ["publish","Ziyaretçilerle paylaşacağın bağlantıyı nereden alırsın?",["Dosya düzenleme bağlantısını kopyalarım","Depo bağlantısını kopyalarım","Pages bölümünde Visit site seçeneğine tıklayıp adresi kopyalarım"],2,"Site bağlantısı bitmiş sayfayı açar. Ziyaretçilerin ne gördüğünü gizli pencerede kontrol et."],
 ["edit","Bir cümleyi değiştirdin. Geçmişe açıklamalı bir kayıt eklemek için ne seçersin?",["Preview","Commit changes","History"],1,"Preview sonucu, History önceki sürümleri gösterir. Commit changes yeni sürümü mesajınla birlikte kaydeder."],
 ["markdown","Hangi Markdown satırı tamamlanmış bir görevi gösterir?",["- [x] Dersi okudum","- [ ] Dersi okudum","# Dersi okudum"],0,"Köşeli parantez içinde x görevin bittiğini gösterir. # işaretinden sonra boşluk bırakırsan başlık oluşur."],
 ["branch","Başlığı my-card dalında kaydettin. Neden main dalında hâlâ eski başlık var?",["Şu dalı silmen gerekiyor main","Cihazı yeniden başlatmadın","Değişiklik ayrı bir dalda"],2,"Değişiklik, ana dalla birleştirilene kadar deneme dalında kalır."],
 ["branch","Birleştirmeden önce farkı nasıl inceleyebilirsin?",["Birleştirme isteği aç · Pull request","Arşiv indir · ZIP","Yeni bir depo oluştur"],0,"Birleştirme isteği kaynak ve hedef arasındaki farkları gösterir. Böylece onaylamadan önce değişiklikleri inceleyebilirsin."],
 ["lab","Kartta görünen ana başlığı hangi etiket değiştirir?",["<p>","<h1>","<title>"],1,"h1 sayfadaki başlığı, p paragrafı belirtir. title tarayıcı sekmesinde görünür."],
 ["edit","Yayımlamak istediğin örnekte bir API anahtarı buldun. Ne yaparsın?",["Yorum satırına gizlerim","Dosyanın adını değiştiririm","Anahtarı çıkarır, yayımlamadan önce dosyaları ve geçmişi kontrol ederim"],2,"Herkese açık kodda gizli bilgi tutma. Anahtar açığa çıktıysa hizmet sağlayıcından hemen iptal edip yenisini al."]
];
let round=[],results=[],pos=0;
function startTest(indexes=questions.map((_,i)=>i)){
 round=indexes.slice();results=[];pos=0;drawQuestion();
}
function drawQuestion(){
 const [target,text,options,right,why]=questions[round[pos]];
 $("test").dataset.question=String(round[pos]+1);
 $("test").innerHTML=`<p>Soru ${num(pos+1)} / ${num(round.length)}</p><progress aria-label="Cevaplanan sorular" max="${round.length}" value="${pos}"></progress><h2 tabindex="-1">${text}</h2>${options.map(a=>`<button class="option"><bdi>${escapeText(a)}</bdi></button>`).join("")}<div role="status" id="feedback"></div><button id="next" hidden class="primary">${pos===round.length-1?"Sonucu gör":"Sonraki soru"}</button>`;
 const buttons=[...document.querySelectorAll(".option")];
 buttons.forEach((b,i)=>{
  b.onclick=()=>{
   if(results.length>pos)return;
   results.push({target,correct:i===right,index:round[pos]});
   buttons.forEach(option=>{option.disabled=true;});
   buttons[right].classList.add("correct");
   buttons[right].insertAdjacentHTML("afterbegin",icon("check"));
   if(i!==right)b.classList.add("wrong");
   $("feedback").className="answer";
   $("feedback").textContent=(i===right?"Doğru cevap. ":"Doğru cevap "+options[right]+". ")+why;
   $("next").hidden=false;$("next").focus();
   $("test").querySelector("progress").value=pos+1;
  };
 });
 $("next").onclick=()=>{pos++;if(pos<round.length)drawQuestion();else report();$("test").querySelector("h2").focus();};
}
function report(){
 const mistakes=results.filter(r=>!r.correct);
 const errors=[...new Set(mistakes.map(r=>r.target))];
 state.score=questions.length-mistakes.length;state.missed=errors;finish("quiz");
 $("test").innerHTML=`<h2 tabindex="-1">${mistakes.length?"Test sonucu":"Tebrikler, tüm cevapların doğru"}</h2><p>Doğru sayın ${num(round.length-mistakes.length)} / ${num(round.length)} oldu.</p>${errors.length?"<p>Cevaplarına göre şu dersleri tekrar et.</p>":""}${errors.map(id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`).join("")}<div class="buttons">${errors.length?'<button class="primary" id="retry">Yanlışlarını tekrar çöz</button>':'<a class="btn primary" href="#home">İlerlemeni gör</a>'}<button id="restart">Tüm testi yeniden çöz</button></div>`;
 if($("retry"))$("retry").onclick=()=>{startTest(mistakes.map(m=>m.index));$("test").querySelector("h2").focus();};
 $("restart").onclick=()=>{startTest();$("test").querySelector("h2").focus();};
}
startTest();
const topics=[
 ["Fikrimi nasıl uygulamaya dönüştürürüm?","Idea to app","fikrim fikir istek proje nasıl başlarım tasarım uygulama sıfırdan bağlantı yaparım","Uygulamayı kimin, ne amaçla kullanacağını yaz. ChatGPT’den kısa bir plan iste. Planı incele, ardından Codex’ten index.html dosyasını oluşturup test etmesini iste. Rehberde bir örnek deneyip kendi dosyanı adım adım yayımlayacaksın.","journey"],
 ["Kendi asistanımı nasıl yaparım?","Assistant","asistan yapay zekâ zeka robot bot oluştur yap eğit asistanım sohbet","Cevabını bildiğin bir soru ve cevapla başla. İkinci bir örnek ekle. Bazı kelimeleri aynı tutarak soruyu farklı biçimde sor. Asistanın sınırlarını görmek için alakasız bir soru da dene.","build"],
 ["ChatGPT ve Codex arasındaki fark nedir?","Codex","codex chat gpt chatgpt kod yazılım programlama sohbet farkı","ChatGPT’den fikrini açıklamasını veya kod önermesini iste. Codex, projen için gerekli izinlere sahipse dosyaları düzenleyip test çalıştırabilir. Her iki durumda da sonucu kontrol et.","ai"],
 ["Claude’a nasıl soru sorarım?","Claude","claude anthropic soru özet özetleme istem","Amacı, hedef kitleyi ve istediğin biçimi belirt. Herkese açık bir metni 3 maddede özetlemesini iste ve aslıyla karşılaştır.","ai"],
 ["Uygulamam ne kadar tutar?","Costs","abonelik ücret fiyat ücretsiz maliyet masraf para bütçe fiyatlar","Kurulum, işletme ve yayımlama giderlerini topla. Yapay zekâ API’si kullanıyorsan kullanım maliyetini sohbet aboneliğinden ayrı hesapla.","budget"],
 ["Web sitesiyle mi mobil uygulamayla mı başlamalıyım?","Platforms","android iphone bilgisayar masaüstü uygulama web mobil telefon platform","Önce fikrini bir web bağlantısıyla telefonda ve bilgisayarda dene. Mağaza veya cihaza özel bir özellik gerekiyorsa geliştirme yöntemini seçmeden önce platformun koşullarını incele.","platform"],
 ["Site bağlantımı nerede bulurum?","Visit site","kopyala bağlantı bağlantımı link site sitem paylaş ziyaretçi github io adres link url","Deponun Settings menüsünden Pages bölümünü aç. Yayın tamamlanınca Visit site seçeneğine tıkla ve tarayıcıdaki adresi kopyala. Bağlantıyı gizli pencerede dene.","publish"],
 ["Neden 404 hatası görüyorum?","404","404 çalışmıyor sayfalar yayımla yayın açılmıyor bulunamadı boş sayfa hata","Actions bölümünde son yayının durumuna bak. Seçtiğin klasörde index.html dosyasını ve adındaki büyük küçük harfleri kontrol et. Yayımlama 10 dakika sürebilir. Bağlantıyı doğrudan Pages bölümünden aç.","publish"],
 ["Yükleme ve yayımlama arasındaki fark nedir?","Upload / Publish","yükleme yükledim yayımlama yayınlanmadı fark dosyalar","Yüklediğin dosyalar değişiklikleri kaydettiğinde depoya eklenir. Yayımlayınca ziyaretçiler site bağlantısını açabilir. Örneğimizde kayıttan sonra GitHub Pages’i etkinleştiriyoruz.","publish"],
 ["Değişiklikleri nasıl kaydederim?","Commit","düzenle yaz kaydet değişiklik kalem commit changes edit mesaj sürüm","Dosyayı açıp kaleme tıkla. Metni düzenle ve Preview ile kontrol et. Commit changes seçeneğine tıklayıp kısa bir açıklama yaz. Onaylamadan önce dalı kontrol et.","edit"],
 ["main dalı neden değişmedi?","Branch","değişmedi kaydettim görünmüyor kayboldu değişiklik nerede dal branch main","Dosyaların üzerinde dal adını kontrol et ve History bölümünü aç. Başka daldaki bir değişiklik ancak birleştirmeden sonra main dalına geçer. Sadece cihazında yaptığın değişiklikleri de yükle.","branch"],
 ["Sayfamı nasıl yayımlarım?","GitHub Pages","barındırma site yayımla yayınla bağlantı sayfam web pages genel açık public","Ayrı bir klasöre yalnızca herkese açabileceğin dosyaları koy. Ana sayfaya index.html adını ver ve dosyaları herkese açık bir depoya yükle. Settings altında Pages menüsünde Deploy from a branch seç. Dal ve klasör olarak sırayla main ve ‎/(root)‎ seçip Save düğmesine tıkla. Yayımlama tamamlanınca Pages bağlantısını aç. Özel dosyaları yayımlama.","publish"],
 ["Nasıl dal oluştururum?","Create branch","yeni dal oluştur bağımsız kopya sürüm create branch","Code sekmesinde dosyaların üstündeki ana dal adını seç. my-card gibi yeni bir ad yaz ve Create branch seçeneğine tıkla. Düzenlemeden önce yeni adı gördüğünden emin ol.","branch"],
 ["Depo nedir?","Repository","repo repository depo depolar repo proje klasör dosya yeni oluştur","Depo, bir projenin dosyalarını ve değişiklik geçmişini saklar. Denemek için New repository seç. Kişisel dosyalar için Private seçeneğini kullan. Projeyi tanıtmak için README ekle.","edit"],
 ["Klonlama ve indirme arasındaki fark nedir?","Clone","clone indir kopya zip klonla indirme bilgisayar cihaz","Download ZIP dosyaların o anki kopyasını verir. Clone, Git geçmişiyle birlikte uzak depoya bağlı bir çalışma kopyası oluşturur. Böylece sonraki güncellemeleri alabilirsin.","edit"],
 ["Nasıl dosya yüklerim?","Upload files","yükle yükleme dosya dosyalar ekle ekleme cihaz upload files add","Code sekmesinde Add file, ardından Upload files seç. Dosyayı seçip adını ve dalını kontrol et. Commit changes düğmesine basmadan önce ne eklediğini yaz. Kişisel dosyaları herkese açık projelere ekleme.","publish"],
 ["Nasıl sorun bildiririm?","Issue","sorun arıza öneri bildir hata bug issue","Issues sekmesi varsa New issue seç. Başlığı, adımları, beklediğin sonucu ve gerçekte olanı yaz. Göndermeden önce görsellerden ve metinden özel bilgileri çıkar.","edit"],
 ["Hobi kartımı nasıl tasarlarım?","CSS","css tasarım renk renkler görünüm kart biçim","Başlığı ve açıklamayı düzenleyip bir renk dairesi seç. Kodu göster düğmesiyle CSS içindeki değişikliği incele. Kartı indirip cihazında aç.","lab"],
 ["2 dalı nasıl birleştiririm?","Pull request","birleştirme birleştir istek merge pull request karşılaştır compare base pr","Pull requests menüsünde New pull request seç. base için hedef dalı, compare için değiştirdiğin dalı seç. İsteği oluşturmadan önce farkları incele. Her şey doğruysa birleştir.","branch"],
 ["Eski bir metni nasıl geri getiririm?","History","kurtar geri getir eski sildim yanlışlıkla geri al geçmiş history","Dosyayı açıp History bölümüne gir. Eski sürümdeki cümleyi bul ve güncel sürüme yeni bir düzenleme olarak kopyala. Sonraki çalışmalarını korumak için kaydetmeden önce farkı incele.","edit"],
 ["Başlık veya liste nasıl yazılır?","Markdown","markdown md readme markdown başlık liste görev biçim kutu görevler","Önce # işaretini yaz, boşluk bırak ve başlığı ekle. Her liste öğesine kısa çizgi ve boşlukla başla. Yeni görev için ‎- [ ]‎ ve tamamlanmış görev için ‎- [x]‎ kullan.","markdown"],
 ["Sayfanın yerine neden kod görüyorum?","HTML","kaynak kod html sayfa kart aç tarayıcı indirme download zip","GitHub dosyanın kodunu gösterir. Download raw file ile HTML dosyasını indir ve tarayıcıda aç. ZIP indirdiysen önce arşivi aç.","lab"],
 ["Git ve GitHub arasındaki fark nedir?","Git","git github git github fark nedir başlangıç","Git proje sürümlerini ve değişiklikleri izler. GitHub depoları barındırır, tarayıcıdan birlikte çalışmanı ve değişiklikleri incelemeni sağlar. Kurulum yapmadan bir düzenleme dene.","edit"],
 ["Gizliliğimi nasıl korurum?","Private","özel gizli parola şifre güvenlik anahtar veri hesap koruma api","Şifrelerini ve anahtarlarını dosyalardan ve kayıt geçmişinden uzak tut. Herkese açık depolarda paylaşacaklarını incele. Bir anahtar açığa çıkarsa sağlayıcı üzerinden hemen iptal et ve yenisini al.","edit"],
 ["Değişiklikler çakışırsa ne yapmalıyım?","Conflict","conflict çakışma uyuşmazlık birleştirme dallar farklı değişiklikler","2 kişi aynı satırları değiştirirse birleştirme durabilir. Sürümleri karşılaştır ve diğer kişiyle doğru metni belirle. Birleştirmeden önce sonucu incele ve test et.","branch"],
 ["Yanlış çevrilen kelimeleri nasıl düzeltirim?","Original","çeviri dil türkçe harf ters kelime chrome tarayıcı","Chrome dosya adlarını çevirirse adresin yanındaki çeviri simgesine dokun. Adları yazıldığı gibi görmek için sayfanın özgün dilini seç.","markdown"]
];
function normal(s){
 return s.toLocaleLowerCase("tr").normalize("NFKC").replace(/[\u064B-\u065Fـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^a-z0-9à-ÿçğıöşü]+/g," ").trim();
}
function rank(input){
 const query=normal(input);
 if(!input.trim())return topics;
 if(!query)return [];
 const words=[...new Set(query.split(" ").map(v=>v.replace(/^ال/,"")).filter(v=>v.length>1&&!["ne","nasıl","ben","/","bu","için","mi","ile","bir","mı","mu","mü","ve","bana","istiyorum","neden"].includes(v)))];
 return topics.map(t=>{
  const title=normal(t[0]+" "+t[1]),tags=normal(t[2]);
  const score=(title===query?30:0)+(tags.includes(query)&&query.includes(" ")?12:0)+words.reduce((n,w)=>n+(title.includes(w)?5:tags.split(" ").includes(w)?3:tags.includes(w)?1:0),0);
  return {t,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.t);
}
const linkTo=id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`;
function glossary(){
 const list=rank($("search").value);
 $("matches").textContent=list.length?"Sonuç sayısı "+num(list.length):"Sonuç yok. Şunları dene · dal, kaydet veya HTML.";
 $("glossary").innerHTML=list.map(([title,en,,answer,id],i)=>`<details data-voice-topic="coach${topics.findIndex(topic=>topic[0]===title)+1}" ${i===0&&$("search").value?"open":""}><summary>${title} <bdi>${en}</bdi></summary><p>${answer}</p>${linkTo(id)}</details>`).join("");
}
$("search").oninput=glossary;glossary();
function ask(input){
 if(activeView!=="helper"||location.hash!=="#helper"){pendingQuestion=input;navigate("#helper");return;}
 if(input){$("question").value=input;window.answer(input);}else $("question").focus();
}
$("ask").onclick=()=>ask("");
document.querySelectorAll(".quick button").forEach(b=>b.insertAdjacentHTML("beforeend",icon("next")));
document.addEventListener("click",e=>{
 const button=e.target.closest("[data-query]");if(button)ask(button.dataset.query);

});
$("questionForm").onsubmit=e=>{e.preventDefault();window.answer($("question").value);};
// Yayımlamayı cihazında dene. Buradaki tüm dosyalar ve adlar örnektir.
const phases=[
 ["Siten için depo oluştur","GitHub deposu dosyaları ve değişiklik geçmişini saklar. Kısa bir ad yaz veya önerilen adı kullan.","Neden herkese açık?","Örnek sayfada özel bilgi yok. Ücretsiz planda GitHub Pages için herkese açık bir depo gerekir. Bu alıştırma için kişisel projelerinin gizlilik ayarlarını değiştirme."],
 ["Site dosyalarını seç","Yükleme aracını aç. Örnek klasörden ana sayfayı ve renklerini belirleyen stil dosyasını seç.","Hangi dosyalar gerekli?","Tarayıcı sayfayı index.html dosyasından, renkleri style.css dosyasından alır. Stiller sayfanın içindeyse tek dosya yeter. Depoda dosya varsa şu sırayla ilerle · Add file, ardından Upload files."],
 ["İlk sürümü kaydet","İki dosyayı da incele, ne yüklediğini kısaca yaz ve kaydet.","Commit nedir?","Commit, değişikliklerini açıklamayla birlikte proje geçmişine kaydeder. Ziyaretçi bağlantısı almak için yayımlamayı da etkinleştirmen gerekir."],
 ["Site ayarlarını aç","Depoda iki dosyanın da göründüğünü doğrula. Proje ayarlarını açıp Pages bölümünü seç.","Ayarlar nerede?","Deponun üstünde Settings bölümünü bul. Küçük ekranlarda üç noktalı menüye bak. Yan menüde Pages seçeneğini seç."],
 ["Ne yayımlayacağını seç","Deploy from a branch seçeneğini seç. main dalını ve kök klasörü belirleyip Save düğmesine bas.","Dal ve kök klasör nedir?","Dal, projenin bir çalışma sürümüdür. Ana dalın adı burada main. Kök klasör /(root), bir alt klasörü açmadan önce gördüğün ilk düzeydir."],
 ["Yayını kontrol et","Ayarlar kaydedildi. GitHub’da yayımlamanın tamamlanmasını bekle ve ziyaretçi sayfasını aç.","İşlem uzarsa ne yapmalıyım?","Yayımlama 10 dakika sürebilir. Actions sekmesine bak. Sarı daire işlemin sürdüğünü, onay işareti başarıyla bittiğini gösterir. Hata görürsen işlemin ayrıntılarını aç."],
 ["Ziyaretçi bağlantısını seç","Arkadaşın bitmiş sayfanı görmek istiyor. Ona göndereceğin adresi seç.","Bağlantıları nasıl ayırt ederim?","Burada github.com proje dosyalarını, github.io siteyi gösterir. Kendi projende Visit site düğmesine bas ve açılan adresi kopyala. Özel bir alan adı kullanıyor olabilir."],
 ["Paylaşmadan önce dene","Deneme adres çubuğunda Yapıştır düğmesine bas. Bağlantıyı burada açıp ziyaretçilerin kartı görebildiğini doğrula.","Neden gizli pencere?","Hesap sahibi olarak özel dosyaları görebilirsin. Ziyaretçilerin ne gördüğünü anlamak için bağlantıyı oturum açmadan gizli pencerede dene."],
 ["Ziyaretçi sayfasına ulaştın","Yayımlanan siteyi görüyorsun. Artık hangi adresi paylaşacağını ve önce nasıl test edeceğini biliyorsun.","Yayımlanan siteyi nasıl güncellerim?","Ana sayfayı düzenle ve yayındaki dala kaydet. Yayımlama bitince aynı bağlantıyı yenile. Aynı depoyu kullanmaya devam edebilirsin."]
];
const training={at:0,name:"my-site",pick:[],summary:"İlk sayfayı ekle",sub:0,mode:"branch",folder:"root",ref:"none"};
const samples=[["index.html","Ana sayfa"],["style.css","Sayfa stili"],["private-notes.txt","Kişisel notlar"],["website.zip","Sıkıştırılmış dosya"]];
const stage=$("practice");
const choice=(id,ar,en="")=>`<button id="${id}" class="primary">${ar} ${en&&en.toLowerCase()!==ar.toLowerCase()?`<bdi lang="en">${en}</bdi>`:""}</button>`;
function simulate(next=training.at,focus=true){
 const t=training;
 $("publish").querySelector(".shareResult").replaceChildren();
 if(activeView==="publish"&&focus){
  const dest=next===8?"#publish/done":"#publish/"+(next+1);
  record(dest,next===0);
 }
 if(t.at!==next)t.sub=0;
 t.at=next;
 if(activeView==="publish")window.markRefresh?.();
 const [title,tip,why,explain]=phases[next];
 const visitor=`https://your-name.github.io/${t.name}/`;
 const repository=`https://github.com/your-name/${t.name}`;
 const fileList=samples.slice(0,2).map(([name,info])=>`<div class="fileRow"><bdi>${name}</bdi><small>${info}</small></div>`).join("");
 const panels=[
 ()=>`<h3>Yeni depo <bdi>New repository</bdi></h3>
 <label for="repoName">Depo adı <bdi>Repository name</bdi></label>
 <input id="repoName" dir="ltr" maxlength="32" autocomplete="off" spellcheck="false" value="${t.name}">
 <fieldset><legend>Dosyaları kimler görebilir?</legend><div class="radioLine"><label><input type="radio" name="visibility" value="public" checked>Herkese açık <bdi>Public</bdi></label><label><input type="radio" name="visibility" value="private">Özel <bdi>Private</bdi></label></div></fieldset>
 ${choice("createRepo","Oluştur","Create repository")}`,
 ()=>t.sub===0?`<div class="empty">${icon("download")}<h3>Boş depon hazır</h3><p>Hızlı kurulum sayfasında mevcut dosya yükleme seçeneğini seç.</p>${choice("startUpload","Mevcut dosyayı yükle","uploading an existing file")}</div>`:t.sub===1?`<div class="empty">${icon("download")}<h3>Dosya ekle</h3><p>Alıştırmada örnek bir klasör açılacak.</p>${choice("pickFiles","Dosyaları seç","choose your files")}</div>`:`<h3>Örnek site klasörü</h3><div class="picker">${samples.map(([name,info],i)=>`<label><input type="checkbox" value="${i}" ${t.pick.includes(i)?"checked":""}><bdi>${name}</bdi><small>${info}</small></label>`).join("")}</div>${choice("openFiles","Seçilenleri aç","Open")}`,
 ()=>`<h3>2 dosya kayda hazır</h3>${fileList}<label for="commitNote">Kayıt mesajı <bdi>Commit message</bdi></label><input id="commitNote" maxlength="80" placeholder="İlk sayfayı ekle"><p class="note">Değişikliğin kaydedileceği ana dal <bdi>main</bdi>.</p>${choice("commitFiles","Değişiklikleri kaydet","Commit changes")}`,
 ()=>`<div class="mocktabs"><button id="showCode" aria-pressed="${!t.sub}">Dosyalar <bdi>Code</bdi></button><button id="settings" aria-pressed="${!!t.sub}">Ayarlar <bdi>Settings</bdi></button></div>${t.sub?`<h3>Depo ayarları</h3><p>Pages, dosyalarını bağlantıyla açılabilen bir web sayfasına dönüştürür.</p>${choice("pages","Sayfalar","Pages")}`:`<p><bdi>main</bdi> · <span id="noteText"></span></p>${fileList}`}`,
 ()=>`<h3>Derleme ve yayımlama <bdi>Build and deployment</bdi></h3>
 <label for="mode">Yayın kaynağı <bdi>Source</bdi></label>
 <select id="mode" dir="ltr"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>Dal <bdi>Branch</bdi><select id="ref" dir="ltr"><option value="none">None</option><option value="main">main</option></select></label><label>Klasör <bdi>Folder</bdi><select id="folder" dir="ltr"><option value="root">/(root)</option><option value="docs">/docs</option></select></label></div>${choice("savePages","Kaydet","Save")}`,
 ()=>t.sub===0?`<h3>GitHub Pages</h3><div class="stateLine waiting">${icon("clock")} Yayının tamamlanması bekleniyor</div><p>Alıştırmada bekleme süresini kısalttık. Şimdi sonucu kontrol et.</p>${choice("buildStatus","Durumu kontrol et")}`:`<h3>GitHub Pages</h3><div class="stateLine">${icon("check")} Deneme yayını tamamlandı</div><code class="url">${visitor}</code>${choice("visit","Siteyi aç","Visit site")}`,
 ()=>`<h3>Hangi bağlantıyı kopyalayacaksın?</h3><button id="codeURL" class="address"><bdi>${repository}</bdi><span>Kopyala</span></button><button id="siteURL" class="address"><bdi>${visitor}</bdi><span>Kopyala</span></button><p class="note">İki bağlantı da örnektir. Burada kopyalama sadece alıştırmada çalışır ve cihazının panosunu değiştirmez.</p>`,
 ()=>`<h3>Ziyaretçi görünümü</h3><div class="fakeAddress"><bdi>${t.sub?visitor:""}</bdi>${t.sub?"":'<span>Tarayıcı adres çubuğu</span>'}</div>${t.sub?choice("openLink","Bağlantıyı aç","Enter"):choice("paste","Bağlantıyı yapıştır","Paste")}`,
 ()=>`<div class="fakeAddress"><bdi>${visitor}</bdi></div><div class="sampleSite"><span>İlk sitem</span><h3>Sayfama hoş geldin!</h3><p>Bir dosya yayımlamayı ve bağlantı paylaşmayı öğrendim.</p></div><div class="buttons"><a class="btn primary" href="#real">Hesabında dene</a><a class="btn" href="#edit">Sonraki ders</a></div><button class="plain" id="redoPublish">Tekrar dene</button>`
 ];
 $("where").textContent=next===8?"Alıştırma bitti":`Adım ${next+1} / 8`;
 $("stations").innerHTML=phases.slice(0,8).map((_,i)=>`<span class="${i<next?"passed":i===next?"here":""}"></span>`).join("");
 $("prevStep").disabled=next===0;
 const label=next===0?"github.com/new":next===7?"Ziyaretçi önizlemesi":next>5?"Yerel önizleme":"your-name / "+t.name+(next===4||next===5?" / Pages":"");
 stage.innerHTML=`<div class="coach"><h2 tabindex="-1" id="taskTitle"><span aria-hidden="true">${icon(stepsIcons[next])}</span> ${title}</h2><p>${tip}</p><details><summary>${why}</summary><p>${explain}</p></details></div><div class="box mock"><div class="mockbar"><span aria-hidden="true"></span><bdi>${label}</bdi></div><div class="screen">${panels[next]()}<p id="coachError" role="alert" class="error"></p></div></div>`;
 const warn=(clipId,text)=>{$("coachError").dataset.narrate=clipId;$("coachError").textContent=text;$("coachError").scrollIntoView({block:"nearest"});};
 const bind=(id,action)=>{if($(id))$(id).onclick=action;};
 const sub=n=>{t.sub=n;simulate(t.at,false);const el=stage.querySelector(".screen button.primary")||stage.querySelector(".screen input,.screen button");el?.focus({preventScroll:true});el?.scrollIntoView({block:"nearest"});};
 bind("createRepo",()=>{
  const name=$("repoName").value.trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,31}$/.test(name))return warn("repoNameTip","my-site gibi basit bir ad seç. İngilizce harf, sayı ve kısa çizgi kullan. Boşluk bırakma.");
  if(stage.querySelector('input[name="visibility"]:checked').value!=="public")return warn("publicOnly","Kişisel bilgiler için Özel uygundur. Bu ücretsiz alıştırmada yalnızca örnek projeyi Herkese açık yap.");
  t.name=name;simulate(1);
 });
 bind("startUpload",()=>sub(1));bind("pickFiles",()=>sub(2));
 bind("openFiles",()=>{
  t.pick=[...stage.querySelectorAll("input:checked")].map(el=>Number(el.value));
  if(t.pick.includes(2))return warn("privateFile","Dur. Kişisel notların herkese görünür. Şu dosyanın işaretini kaldır private-notes.txt.");
  if(t.pick.includes(3))return warn("zipFile","website.zip seçimini kaldır. Önce arşivi açman gerekir. İçindeki dosyaları burada hazırladık.");
  if(!t.pick.includes(0))return warn("indexFile","Tarayıcının ana sayfayı bulması için index.html dosyasını seç.");
  if(!t.pick.includes(1))return warn("cssFile","Sayfanın renklerini görmek için style.css dosyasını da seç.");
  simulate(2);
 });
 if($("commitNote"))$("commitNote").value=t.summary;
 bind("commitFiles",()=>{
  const note=$("commitNote").value.trim();
  if(!note)return warn("saveNote","Daha sonra hatırlamak için kısa bir açıklama yaz. Örneğin İlk sayfayı ekle.");
  t.summary=note;simulate(3);
 });
 if($("noteText"))$("noteText").textContent=t.summary;
 bind("showCode",()=>sub(0));bind("settings",()=>sub(1));bind("pages",()=>simulate(4));
 if(next===4)for(const field of ["mode","ref","folder"]){
  $(field).value=t[field];$(field).onchange=()=>{t[field]=$(field).value;$("coachError").textContent="";};
 }
 bind("savePages",()=>{
  if(t.mode!=="branch")return warn("pageSource","Deploy from a branch seçeneğini seç. Actions bu örnekte gerek olmayan ek ayarlar ister.");
  if(t.ref!=="main")return warn("pageBranch","None henüz dal seçmediğini gösterir. İki dosyayı kaydettiğin main dalını seç.");
  if(t.folder!=="root")return warn("pageRoot","Burada docs klasörü yok. İki dosya da ana dizinde olduğu için /(root) seç.");
  simulate(5);
 });
 bind("buildStatus",()=>sub(1));bind("visit",()=>simulate(6));
 bind("codeURL",()=>warn("badLink","Bu depo adresi. Arkadaşın bir dosya listesi görür. Siteyi göstermek için github.io içeren adresi seç."));
 bind("siteURL",()=>simulate(7));bind("paste",()=>sub(1));
 bind("openLink",()=>{finish("publish");simulate(8);});
 bind("redoPublish",()=>{resetWalk();simulate(0);});
 enter(stage.querySelector(".mock"),-7,0);
 if(focus){
  $("taskTitle").focus({preventScroll:true});
  window.scrollTo(0,0);
 }
}
function resetWalk(){
 Object.assign(training,{at:0,name:"my-site",pick:[],summary:"İlk sayfayı ekle",sub:0,mode:"branch",folder:"root",ref:"none"});
 simulate(0,false);
}
$("prevStep").onclick=()=>{
 const t=training;
 if(t.sub>0){t.sub--;simulate();return;}
 if(t.at>0){
  if(["#publish/"+t.at,t.at===1?"#publish":"-"].includes(history.state?.mark?.parent)){goBack();return;}
  t.at--;t.sub=({1:2,3:1,5:1,7:1})[t.at]||0;simulate();
 }
};
$("sample").onclick=()=>download("index.html",'<!doctype html><html lang="tr" dir="ltr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>İlk sitem</title><style>body{min-height:100vh;display:grid;place-items:center;background:#f4f6fc;color:#192e59;font:18px/1.9 Tahoma,Arial;margin:0}main{max-width:30rem;padding:2rem;margin:1rem;border:1px solid #c8d6f4;border-top:8px solid #3856bf;background:white;border-radius:22px}span{color:#405bc4}</style><main><span>İlk sitem</span><h1>Sayfama hoş geldin!</h1><p>Bir dosya yayımlamayı ve bağlantı paylaşmayı öğrendim.</p></main></html>',"text/html");
simulate(0,false);

route();

// The single-file edition needs no registration and can open directly from disk.
if(location.protocol==="https:"||location.protocol==="http:"){
 const manifest=document.createElement("link");
 manifest.rel="manifest";manifest.href="./manifest.webmanifest";document.head.append(manifest);
 if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>{});
}

// slides.js
(() => {
  const hero = document.querySelector("#home .hero");
  if (!hero || hero.dataset.slide) return;
  const panels = [hero.querySelector(".welcome")];
  const artwork = [hero.querySelector(".art")];
  const slides = [
    {
      id:"lab", symbol:"code", tag:"Sayfa atölyesi", title:"Hobin için kart tasarla",
      detail:"Başlık yaz ve bir renk seç. Kartını hemen gör, indir ve tarayıcıda aç.",
      action:"Kartımı tasarla", more:"real", link:"Yayınlama adımları",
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
      id:"branch", symbol:"branch", tag:"Dalları keşfet", title:"Fikrini bir dalda dene",
      detail:"Bir dalda güvenle değişiklik yapabilirsin. Sayfa başlığını değiştir ve birleştirmeden önce iki sürümü karşılaştır.",
      action:"Dal oluştur", more:"guide", link:"Terimler",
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
      id:"build",symbol:"spark",tag:"Yapay zekâ atölyesi",title:"İlk asistanını oluştur",
      detail:"Bir ad seç ve kendi sorularınla eğit. Asistanını dene ve çevrimdışı kullanmak için indir.",
      action:"Atölyeyi aç",more:"ai",link:"Araçları tanı",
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
  hero.setAttribute("aria-roledescription","Slayt gösterisi");
  hero.setAttribute("aria-label","Önerilen etkinlikler");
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
      <button id="slidePrev" aria-label="Önceki slayt">${symbol("m9 5 7 7-7 7")}</button>
      ${titles.map((title,i)=>`<button class="slidePick" data-index="${i}" aria-label="${i+1} / ${titles.length}, ${title}"><span></span></button>`).join("")}
      <button id="slideNext" aria-label="Sonraki slayt">${symbol("m15 5-7 7 7 7")}</button>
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
    play.setAttribute("aria-label",on ? "Slayt gösterisini duraklat" : "Slayt gösterisini oynat");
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
    if (!auto) status.textContent = `${active+1} / ${titles.length}, ${titles[active]}`;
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
// coach.js
(() => {
  "use strict";
  const panel = $("helper"), response = $("response"), field = $("question");
  const bot = document.querySelector(".brand .markFace").cloneNode(true);
  bot.classList.add("coach-bot");
  $("helperTitle").querySelector("i").replaceWith(bot);
  $("ask").querySelector("i").outerHTML=icon("chat");
  $("ask").setAttribute("aria-label", "Mark’a sor");
  panel.querySelector("p").textContent = "Yanıtları bu cihazdaki derslerde arıyorum. Sorunu başka yere göndermem ve hesabına erişmem.";
  field.placeholder = "Sitemi nasıl yayımlarım?";
  field.autocomplete = "off";
  response.setAttribute("aria-atomic", "true");
  const byName = new Map(topics.map(topic => [topic[1], topic]));
  const publish = "GitHub Pages", upload = "Upload files", visit = "Visit site";
  const related = {
    [publish]: [upload, visit], [upload]: ["Commit", publish], [visit]: ["404", publish],
    "404": [visit, "Branch"], "Upload / Publish": [upload, publish],
    Commit: ["History", "Branch"], History: ["Commit", "Branch"],
    Branch: ["Create branch", "Pull request"], "Create branch": ["Pull request", "Branch"],
    "Pull request": ["Conflict", "Branch"], Conflict: ["Pull request", "History"],
    CSS: ["HTML", publish], HTML: ["CSS", publish], Markdown: ["Commit", "History"],
    Private: ["Repository", publish], Repository: ["Private", upload], Git: ["Repository", "Commit"]
  };
  const aliases = {
    [publish]: "yayın yayımla yayınla yayınlamak yayımlamak yayınlarım yayımlarım yayınlama yayımlama kur barındırma hosting sayfa sitem site ücretsiz bedava pages githubpages settings",
    [upload]: "yükle yükleme yüklerim yüklenir yükledim dosya dosyaları dosyalarımı klasör ekle seç upload",
    [visit]: "link linki bağlantı bağlantım bağlantısı bağlantıyı adres adresi kopyala paylaş paylaşırım gönder ziyaretçi url",
    Repository: "repo depo depom depolar depomu proje repository",
    Commit: "kaydet kaydederim kayıt kaydettim kaydetme commit save",
    Branch: "dal dallar dalım ana branch main", Private: "gizli gizlilik şifre parola özel anahtar password",
    "Pull request": "birleştir birleştirme birleştiririm merge", "404": "bozuk çalışmıyor açılmıyor boş beyaz",
    Markdown: "readme markdown biçim biçimlendirme", History: "geri kurtar geçmiş kayıp kayboldu silindi kurtarırım"
  };
  // Allow one inserted, missing, substituted or transposed letter in longer words.
  function closeWord(a, b) {
    if (Math.min(a.length, b.length) < 4 || Math.abs(a.length - b.length) > 1) return false;
    if (a.length < b.length) return closeWord(b, a);
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length !== b.length) return a.slice(i + 1) === b.slice(i);
    return a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2));
  }
  const ignore = new Set(normal("nasıl ne nerede kim zaman neden benim bir bu şu için ve veya ile mi mı mu mü sonra hangi bana isterim lütfen istiyorum yapabilirim").split(" "));
  const words = text => [...new Set(normal(text).split(" ").map(w => w.replace(/^bir(?: )|^bu(?: )/, ""))
    .filter(w => w.length > 1 && !ignore.has(w)))];
  const index = topics.map(([title, name, tags]) => ({
    title: normal(title), name, keys: words(title + " " + name + " " + tags),
    synonyms: words(aliases[name] || "")
  }));
  function resolve(query) {
    const exact = index.find(item => item.title === query || normal(item.name) === query);
    if (exact) return exact.name;
    if (/404|site (açılmıyor|yüklenmiyor|çalışmıyor|bulunamadı|yanıt vermiyor)|çalışmıyor|açılmıyor|çalışmadı|yüklenmedi/.test(query)) return "404";
    if (/özel|gizli (anahtar|bilgi)|şifre|parola/.test(query)) return "Private";
    if (/değişmedi|değişmiyor|görünmüyor|görünmedi/.test(query)) return "Branch";
    if (/yükle.*yayı|yayı.*yükle/.test(query) && /fark|yükledim.*(neden |henüz )/.test(query)) return "Upload / Publish";
    if (/yükledim.*(sonra|sıradaki|yayımla|yayınla)/.test(query)) return publish;
    if (/bağlantı|link|github io|visit site|\burl\b/.test(query)) return visit;
    if (/oluştur.*dal|yeni dal|create branch/.test(query)) return "Create branch";
    if (/oluştur.*depo|yeni depo|depo oluştur/.test(query)) return "Repository";
    const tokens = words(query);
    let best = 0, result;
    for (const {name, keys, synonyms} of index) {
      let score = 0;
      for (const word of tokens) {
        if (synonyms.includes(word)) score += 6;
        else if (keys.includes(word)) score += 4;
        else if ([...keys, ...synonyms].some(k => closeWord(word, k))) score += 2;
      }
      if (score > best) { best = score; result = name; }
    }
    return result;
  }

  function current(view) {
    if (view==="journey"&&window.journey?.hint) return {...window.journey.hint(),target:view,suggestions:["Codex","Upload files","Visit site"]};
    if (Object.hasOwn(workshops,view)) return {title:workshops[view][0],text:workshops[view][1],target:view,suggestions:["Assistant","Codex","Costs"]};
    if (view === "publish") {
      const {at, sub} = training;
      const [title, , why, explanation] = phases[at];
      const hints = [
        "Önerilen adı koru ve yalnızca bu örnek için Public seç. Create repository düğmesine bas. Gerçek dosyaların değişmez.",
        ["Boş depo mesajının altında Mevcut dosyayı yükle seçeneğine tıkla.", "Alıştırma klasörünü açmak için Dosyalarını seç düğmesine bas.",
          "Sadece index.html ve style.css dosyalarını seç. Seçilenleri aç düğmesine bas. Kişisel notları ve ZIP dosyasını seçme."][sub],
        "Kayıt mesajına “İlk sayfayı ekle” yaz. Sürümü kaydetmek için Commit changes düğmesine bas.",
        sub ? "Yayın ayarlarını açmak için Pages seçeneğine tıkla." : "Deneme deposunda Code yanındaki Settings sekmesine tıkla.",
        "Önce Deploy from a branch seç. Ardından main ve‎/(root)‎seçeneklerini kullan. index.html ana dizindedir. Son adım Save.",
        sub ? "Deneme yayını hazır. Ziyaretçinin gördüğü sayfayı açmak için Visit site düğmesine bas." : "Yayının tamamlanıp tamamlanmadığını görmek için Durumu kontrol et düğmesine bas.",
        "Siteyi açmak için github.io adresini seç. github.com adresi proje dosyalarını gösterir.",
        sub ? "Bağlantıyı açmak için Enter tuşuna bas. Sayfanın açıldığını kontrol et." : "Adresi deneme tarayıcısına aktarmak için Bağlantıyı yapıştır düğmesine bas.",
        "Alıştırmayı bitirdin. Bu bir örnek bağlantı. Paylaşabileceğin gerçek bir bağlantı almak için yayın rehberini aç."
      ];
      const next = ["Private", upload, "Commit", publish, publish, "404", visit, visit, publish][at];
      return {title: "Adım " + (at + 1) + " · " + title, text: hints[at], why, explanation,
        target: at === 8 ? "real" : view, suggestions: [next]};
    }
    if (view === "branch") {
      const [title, text] = branchSteps[step];
      return {title, text, target: step === 4 ? "lab" : view, suggestions: ["Create branch", "Pull request"]};
    }
    if (view === "edit") {
      const text = !$("writing").hidden ? "Yeni hedef yaz veya örneği dene. Kaydetmeden önce değişikliği gözden geçir."
        : !$("comparing").hidden ? "İki metni karşılaştır. Kayıt mesajında değişikliğin nedenini yaz ve onayla."
        : "Sürüm geçmişini incele. Artık defterini biçimlendirebilirsin.";
      return {title: lesson(view)[2], text, target: $("committed").hidden ? view : "markdown", suggestions: ["Commit", "History"]};
    }
    if (view === "real") return {title: "Alıştırmadan yayına", text: "Yalnızca herkese açık dosyalar içeren ayrı bir proje kullan. Buradaki adımları izle ve ziyaretçi bağlantısını dene.", target: view, suggestions: [upload, visit]};
    if (lesson(view)) return {title: lesson(view)[2], text: lesson(view)[5], target: view,
      suggestions: view === "lab" ? ["CSS", "HTML"] : view === "markdown" ? ["Markdown", "Commit"] : ["Repository", "Branch"]};
    const next = lesson(state.missed[0]) || lessons.find(([id]) => !state.done.includes(id));
    return next ? {title: next[2], text: next[3], target: next[0], suggestions: ["Repository", upload, publish]}
      : {title: "Eğitimi tamamladın", text: "Paylaşabileceğin dosyalarla gerçek bir sayfa yayımlamayı dene.", target: "real", suggestions: [publish, visit]};
  }

  // app.js routes the header, quick questions and submitted searches through this handler.
  window.answer = (input, focus=true) => {
    const view = helperFrom;
    const context = current(view);
    const query = normal(input);
    const guidance = !input.trim() || /^(ne yapmalıyım( şimdi)?|şimdi ne (yapmalıyım)?|nereden başlayayım|nasıl başlarım|nereden başlamalıyım|sonraki adım|yardım et|nerede kaldım|sıradaki|peki sonra|sonra ne|sırada ne var|sıradaki adım ne|ne yapayım|nereye tıklayayım)$/.test(query);
    const explain = context.why && (query === normal(context.why) || /^(neden|niçin|daha fazla açıkla)$/.test(query));
    const name = !guidance && !explain ? resolve(query) : null;
    const topic = byName.get(name);
    const {title, text, target} = topic ? {title: topic[0], text: topic[3], target: topic[4]} :
      explain ? {title: context.why, text: context.explanation, target: view} : context;
    const message = !guidance && !explain && !topic ? "<p>Tam bir eşleşme bulamadım. Devam etmek için şu öneriyi dene.</p>" : "";
    const action = target === view ? '<a href="#'+view+'" class="go coach-return">Kaldığın yerden devam et</a>' :
      target === "real" ? '<a class="go" href="#real">Gerçek yayın adımları</a>' :
      topic ? linkTo(target) : '<a class="go" href="#' + target + '">Alıştırmaya başla ' + icon("arrow") + '</a>';
    const followups = (related[name] || context.suggestions).filter(key => key !== name).map(key => byName.get(key)?.[0]).filter(Boolean);
    if (topic || explain) followups.unshift("Şimdi ne yapmalıyım?");
    else if (context.why) followups.unshift(context.why);
    for (const button of panel.querySelectorAll(".quick button")) {
      button.hidden=followups.some(label=>normal(label)===normal(button.dataset.query))||normal(button.dataset.query)===normal(title);
    }
    response.dataset.narrate=topic?"coach"+(topics.indexOf(topic)+1):!explain&&!guidance?"helperFallback":view==="publish"?(explain?"pubWhy":"publish")+(training.at+1):view==="journey"?(explain?"jWhy":"journey")+window.journey.step():view;
    response.innerHTML = `${message}<div class="answer"><h3 tabindex="-1">${title}</h3><p>${text}</p>${action}</div><div class="coach-prompts"></div>`;
    for (const label of followups) {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = button.dataset.query = label;
      response.lastElementChild.append(button);
    }
    if (focus && !panel.hidden) {
      response.querySelector("h3").focus({preventScroll: true});
      response.querySelector(".answer").scrollIntoView({block: "nearest"});
    }
    panel.classList.toggle("coach-reply");
  };
  if(!panel.hidden)window.answer(field.value,false);
})();

// ai.js
(() => {
  const root = document.getElementById("aiLessons");
  if (!root) return;
  const chatGuide = "https://help.openai.com/tr-tr/articles/10032626-prompt-engineering-best-practices-for-chatgpt";
  const codeGuide = "https://help.openai.com/tr-tr/articles/11369540-using-codex-with-your-chatgpt-plan";
  const tools = [
    {
      key:"chatgpt", name:"ChatGPT", symbol:"chat", title:"Fikrini ChatGPT’ye anlat",
      step:"Sohbet aç. Ne istediğini, kimin için istediğini ve yanıtın nasıl olmasını beklediğini yaz. Gönder. Anlamadığın adımları aynı sohbette daha basit anlatmasını iste.",
      url:"https://chatgpt.com/", guide:chatGuide, source:"Açık bir istek nasıl yazılır?",
      prompt:"Yeni başlıyorum. Telefon için bir görev uygulaması yapmak istiyorum. 3 temel özellik öner. Her birini kod yazmadan kısa bir Türkçe cümleyle açıkla.",
      example:"Adını yazarak bir görev ekle. Bugünün görevlerini listele. Biten görevleri işaretle.",
      follow:"İlk özelliği bir öğrencinin gününden örnek vererek anlat. Sonra diğer adıma hazır olup olmadığımı sor."
    },
    {
      key:"claude", name:"Claude", symbol:"markdown", title:"Notlarını Claude ile düzenle",
      step:"Claude, Anthropic’in 18 yaş ve üzeri için sunduğu sohbet asistanıdır. Notlarını yapıştır ve istediğin sonucu kendi dilinde anlat. Ne anladığını kontrol et ve yanlış varsayımları düzelt.",
      url:"https://claude.ai/", guide:"https://support.claude.com/en/articles/8114491-get-started-with-claude", source:"Claude’a giriş",
      prompt:"Görev uygulaması için fikirlerimi şimdi gerekenler ve bekleyebilecekler olarak ayır. Görev eklemek, tamamlandı diye işaretlemek ve arka plan rengini değiştirmek istiyorum. Hangisi neden bekleyebilir?",
      example:"Önce görev ekleme ve tamamlama olsun. Uygulama arka plan rengini değiştirmeden de çalıştığı için bu özellik bekleyebilir.",
      follow:"İlk sürümü 2 satırda anlat. Yalnızca gerekli özelliklere yer ver."
    },
    {
      key:"codex", name:"Codex", symbol:"tools", title:"Codex ile değişiklik yap",
      step:"ChatGPT hesabınla giriş yap. Düzenleme iznin olan bir deneme projesi seç. Değişikliği ve nasıl sınanacağını anlat. Değişen dosyaları incele ve sonucu kendin dene.",
      url:"https://chatgpt.com/codex", guide:codeGuide, source:"Codex’e giriş",
      prompt:"Bu görev uygulamasını incele. Her görevin yanına tamamlandı olarak işaretlemek için bir düğme ekle. İki kez basınca ilk duruma döndüğünü test et. Değişen dosyaları ve yapamadığın testleri belirt. Yayınlama.",
      example:"Kendin dene. Bir sayfa oku adlı bir görev ekle ve tamamlama düğmesine iki kez bas. Görev ilk durumuna döndü mü?",
      follow:"Değişiklikleri göster ve yayınlamadan önce telefonumda nasıl deneyeceğimi anlat."
    }
  ];
  root.innerHTML = `
    <div class="aiChooser" role="group" aria-label="Denemek için bir araç seç">
      ${tools.map(t=>`<button data-tool="${t.key}" aria-controls="aiDemo"><span aria-hidden="true">${icon(t.symbol)}</span><bdi>${t.name}</bdi></button>`).join("")}
    </div>
    <div class="split">
      <article class="box" id="aiDemo">
        <h2 id="aiTitle" aria-live="polite"></h2>
        <p id="aiStep"></p>
        <a class="aiSource" id="aiGuide"></a>
        <label for="aiPrompt">Bu isteği düzenlemeyi dene</label>
        <textarea rows="4" id="aiPrompt" maxlength="1600" aria-describedby="aiPrivacy"></textarea>
        <p id="aiPrivacy">Bu alıştırma cihazında çalışır. Metnin hiçbir araca gönderilmez. Parola veya gizli bilgi yazma.</p>
        <div class="buttons">
          <button id="aiCopy" class="primary">${icon("edit")} İsteği kopyala</button>
          <a id="aiLaunch" class="btn"></a>
        </div>
        <p id="aiCopied" role="status"></p>
        <button id="aiTry" aria-expanded="false" aria-controls="aiReply">${icon("eye")} Devam örneğini gör</button>
        <div id="aiReply" class="answer" hidden></div>
      </article>
      <aside class="box">
        <h2>${icon("spark")} Hangi aracı ne zaman kullanmalıyım?</h2>
        <p>Bir görev uygulaması düşün. Plan ve kod açıklamaları için bir seçenek <bdi>ChatGPT</bdi>, fikirlerini düzenlemek için bir diğer seçenek de <bdi>Claude</bdi>. İkisi de açıklama ve yazma konusunda yardımcı olur.</p>
        <p>Programlamada <bdi>Codex</bdi> uzmanlaşmıştır. Gerekli erişim ve izinlerle proje dosyalarını düzenleyebilir ve test çalıştırabilir. Sohbette kod görmek uygulamanın değiştiği anlamına gelmez.</p>
        <div class="aiSources">${icon("book")} <a class="aiSource" href="${chatGuide}">İstek yazma</a><a class="aiSource" href="https://openai.com/codex/">Codex görevleri</a><a class="aiSource" href="${tools[1].guide}">Claude özellikleri</a></div>
        <div id="aiQuiz" role="group" aria-labelledby="aiQuestion">
          <h3 id="aiQuestion">Projendeki bir düğmeyi düzeltmek istiyorsun. Hangi istek hem değişikliği hem de nasıl sınanacağını belirtir?</h3>
          <button>Düğmelerin nasıl çalıştığını anlat.</button>
          <button>Projedeki Ekle düğmesini düzelt. Her basışta yalnızca bir görev eklendiğini test et.</button>
          <p id="aiFeedback" role="status"></p>
        </div>
        <a href="#journey" class="go">Fikrini uygulamaya dönüştür ${icon("arrow")}</a>
      </aside>
    </div>`;
  const get = id=>root.querySelector("#"+id);
  const field = get("aiPrompt");
  const chooser = [...root.querySelectorAll(".aiChooser button")];
  const drafts = tools.map(t=>t.prompt);
  let current = 0;
  function choose(index) {
    current = index;
    const t = tools[index];
    chooser.forEach((btn,i)=>btn.setAttribute("aria-pressed",String(i===index)));
    get("aiTitle").textContent=t.title;
    get("aiStep").textContent=t.step;
    get("aiGuide").href=t.guide;
    get("aiGuide").textContent=t.source;
    get("aiLaunch").href=t.url;
    get("aiLaunch").innerHTML=`Aracı aç · <bdi>${t.name}</bdi>`;
    field.value=drafts[index];
    get("aiCopied").textContent="";
    get("aiReply").hidden=true;
    get("aiTry").setAttribute("aria-expanded","false");
    get("aiReply").innerHTML=`<b>İlk isteğe örnek yanıt</b><p>${t.example}</p><b>Aynı sohbette şunu sor</b><p>${t.follow}</p>`;
    if (!root.closest("[hidden]")) enter(get("aiDemo"),0,5);
  }
  chooser.forEach((btn,i)=>btn.onclick=()=>choose(i));
  choose(0);
  field.oninput=()=>{
    drafts[current]=field.value;
    get("aiCopied").textContent="";
  };
  get("aiCopy").onclick=async()=>{
    const text=field.value.trim(), index=current;
    if (!text) {
      get("aiCopied").textContent="Önce bir istek yaz.";
      field.focus();
      return;
    }
    const unchanged=()=>index===current && field.value.trim()===text && !root.closest("[hidden]");
    try {
      await navigator.clipboard.writeText(text);
      if (unchanged())window.markClipFeedback?.("copied","#aiCopied");
      if (unchanged()) get("aiCopied").textContent="İstek kopyalandı. Aracı aç, mesaj kutusuna yapıştır ve göndermeden önce kontrol et.";
    } catch {
      if (!unchanged()) return;
      field.focus();
      field.select();window.markClipFeedback?.("copyHelp","#aiCopied");
      get("aiCopied").textContent="Otomatik kopyalama başarısız oldu. Seçili metin için Kopyala’yı seç.";
    }
  };
  get("aiTry").onclick=()=>{
    const reply=get("aiReply");
    reply.hidden=!reply.hidden;
    get("aiTry").setAttribute("aria-expanded",String(!reply.hidden));
    if(!reply.hidden) enter(reply);
  };
  const answers=[...get("aiQuiz").querySelectorAll("button")];
  answers.forEach((btn,i)=>btn.onclick=()=>{
    answers.forEach(b=>b.setAttribute("aria-pressed",String(btn===b)));
    const feedback=get("aiFeedback");
    feedback.textContent=i===1?"Doğru. Hangi düğme olduğunu ve düzeltmeyi nasıl sınayacağını belirttin.":"Bu bir açıklama isteği. Düğmeyi ve sorunun çözüldüğünü nasıl kontrol edeceğini belirten seçeneği dene.";
    feedback.classList.toggle("aiRetry",i===0);
    enter(feedback);
  });
})();

// budget.js
(() => {
  "use strict";
  const root = document.getElementById("costs");
  if (!root) return;
  const get = name => root.querySelector("#cost-" + name);
  const check = (name, title, amount) => `
    <label><input id="cost-${name}" type="checkbox"><span>${title}</span><b>${amount}</b></label>`;
  const field = (name, title, value = 0, whole = false) => `
    <label>${title}<input type="text" inputmode="${whole ? "numeric" : "decimal"}" dir="ltr"
      id="cost-${name}" autocomplete="off" spellcheck="false" value="${value}" aria-describedby="cost-warning"></label>`;

  root.innerHTML = `
    <div class="cost-compact" aria-hidden="true">İlk yıl, komisyon hariç <bdi dir="ltr" id="cost-compact"></bdi></div>
    <div class="box cost-options">
      <div class="between"><h2>${icon("route")} İhtiyaçlarını seç</h2><button type="button" id="cost-reset">Sıfırla</button></div>
      <p>Eğitim sayfanı ücretsiz yayımlamak için <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits">GitHub Pages</a> ve herkese açık bir depo kullan. Çevrimiçi mağaza veya ücretli hizmet için uygun bir ticari barındırma hizmeti seç.</p>
      <fieldset class="picker">
        <legend>İsteğe bağlı geliştirici hesapları</legend>
        ${check("play", "Google Play", "Tek seferlik 25 $")}
        ${check("apple", "Apple Developer", "Yıllık 99 $")}
      </fieldset>
      <p class="note">Bunlar hesap ücretleridir. <a href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=ar">Daha önce Google</a> kayıt ücretini ödediysen kutuyu boş bırak. <a href="https://developer.apple.com/programs/enroll/">Güncel Apple</a> üyelik ücretini yerel para biriminde kontrol et.</p>

      <fieldset class="picker">
        <legend>Yapay zekâyı kim kullanacak?</legend>
        ${check("plus", "Ben · ChatGPT Plus", "Aylık 20 $")}
        ${check("claude", "Ben · Claude Pro", "Aylık 20 $")}
        ${check("api", "Kullanıcılarım · API", "Kullandıkça öde")}
      </fieldset>
      <p class="note"><a href="https://help.openai.com/tr-tr/articles/6950777-what-is-chatgpt-plus">ChatGPT Plus</a> ve <a href="https://claude.com/pricing">Claude Pro</a> kişisel aboneliklerdir. İkisini de aylık fiyatla hesaplarız. Derslere abonelik olmadan başlayabilirsin. Uygulamanın OpenAI API çağrıları ayrıca ücretlendirilir.</p>
      <div id="cost-usage" class="cost-inset" hidden>
        ${field("requests", "Aylık istek sayısı", 10000, true)}
        <p>Her kısa istek için önbellek olmadan 1000 girdi ve 200 ücretli çıktı birimi varsayalım. Bu metin birimine token denir.</p>
        <p><a href="https://developers.openai.com/api/docs/pricing">GPT-6 Luna standart tarifesine</a> göre 1 milyon girdi birimi 0,10 $, 1 milyon çıktı birimi 0,50 $ tutar. Gerçek metin uzunluğu değişebilir. Bu örnek yalnızca metin içindir.</p>
        <strong>Tahmini aylık kullanım maliyeti <bdi id="cost-ai" dir="ltr"></bdi></strong>
      </div>

      <fieldset>
        <legend>Aldığın teklifleri ABD doları olarak gir</legend>
        <div class="cost-grid">
          ${field("build", "Tasarım ve yazılım, tek seferlik")}
          ${field("hosting", "Sunucu ve bakım, aylık")}
          ${field("domain", "Alan adı ve hizmetler, yıllık")}
        </div>
      </fieldset>

      <div class="picker">${check("sell", "Uygulamamda abonelik satıyorum", "Örnek dene")}</div>
      <div id="cost-sales" class="cost-inset" hidden>
        <p>Bunlar örnek değerlerdir. Teklifine ve ödeme ücretlerine göre düzenle. Her hesaplamada tek bir satış kanalının komisyonunu kullan.</p>
        <div class="cost-grid">
          ${field("price", "Aylık fiyat (USD)", 5)}
          ${field("count", "Abone sayısı", 20, true)}
          ${field("fee", "Komisyon %", 15)}
        </div>
        <p>Mağazaya göre ücretler farklıdır. <a href="https://support.google.com/googleplay/android-developer/answer/112622?hl=ar">Örneğin Google Play</a> ücretleri pazara ve satış koşullarına göre değişir. <a href="https://developer.apple.com/help/app-store-connect/manage-subscriptions/offer-auto-renewable-subscriptions/">Apple</a> payının programa ve abonelik süresine göre nasıl değiştiğini açıklar.</p>
      </div>
      <p id="cost-warning" role="alert"></p>
    </div>
    <div class="cost-report">
      <section class="cost-total" aria-labelledby="cost-title">
        <h2 id="cost-title">Satış komisyonu hariç ilk yıl maliyeti</h2>
        <strong id="cost-year" dir="ltr"></strong>
        <dl>
          <div><dt>Tek seferlik</dt><dd id="cost-once"></dd></div>
          <div><dt>Aylık</dt><dd id="cost-monthly"></dd></div>
          <div><dt>Yıllık</dt><dd id="cost-annual"></dd></div>
          <div><dt>Aynı fiyatlarla gelecek yıl</dt><dd id="cost-later"></dd></div>
        </dl>
        <p>Kurulumu, yıllık ücretleri ve 12 aylık işletme giderlerini toplarız. Tüm tutarlar ABD dolarıdır.</p>
      </section>
      <div class="box" id="cost-revenue" hidden>
        <h2>${icon("quiz")} İlk 12 ayın sonucu</h2>
        <dl>
          <div><dt>Toplam satış</dt><dd id="cost-gross"></dd></div>
          <div><dt>Satış komisyonu</dt><dd id="cost-commission"></dd></div>
          <div><dt>Komisyon sonrası</dt><dd id="cost-proceeds"></dd></div>
          <div><dt>Komisyon ve giderler sonrası</dt><dd id="cost-net"></dd></div>
        </dl>
        <p id="cost-even"></p>
        <p class="note">Abone sayısının ve işletme giderlerinin yıl boyu sabit kaldığını varsayıyoruz. Kullanım artarsa API istek sayısını değiştir. Vergiler ve iadeler hariçtir.</p>
      </div>
      <p class="note">Hesaplama cihazında yapılır, satın alma işlemi yoktur. Yalnızca seçilen kalemler toplanır ve en yakın sente yuvarlanır. Örnek fiyatlar 19 Aralık 2026 tarihinde kontrol edildi. Ödeme yapmadan önce resmî bağlantıları incele.</p>
      <p class="sr" role="status" aria-atomic="true" id="cost-live"></p>
    </div>`;

  // Keep integer cents for money and 1/10000 cents for API and percentage calculations.
  const dollars = new Intl.NumberFormat("en-US", {style: "currency", currency: "USD"});
  const unit = 10000;
  function display(id, amount) {
    const value = Math.round(Math.abs(amount) / unit);
    get(id).textContent = amount && !value ? (amount < 0 ? "> -$0.01" : "< $0.01")
      : dollars.format(Math.sign(amount) * value / 100);
  }
  function read(name, whole = false, limit = 999999) {
    const field = get(name);
    const text = field.value.trim().replace(",", ".");
    const valid = !text || ((whole ? /^\d+$/ : /^(?:\d+(?:\.\d{0,2})?|\.\d{1,2})$/).test(text) && Number(text) <= limit);
    field.setAttribute("aria-invalid", String(!valid));
    return valid ? Math.round(Number(text) * (whole ? 1 : 100)) : NaN;
  }
  function calculate() {
    const api = get("api").checked, sell = get("sell").checked;
    get("usage").hidden = !api;
    get("sales").hidden = get("revenue").hidden = !sell;
    const requests = api ? read("requests", true, 99999999) : 0;
    const once = read("build") + (get("play").checked ? 2500 : 0);
    const annual = read("domain") + (get("apple").checked ? 9900 : 0);
    const monthly = read("hosting") + (get("plus").checked ? 2000 : 0) + (get("claude").checked ? 2000 : 0);
    const price = sell ? read("price", false, 9999) : 0;
    const count = sell ? read("count", true, 50000) : 0;
    const fee = sell ? read("fee", false, 100) : 0;
    const invalid = Array.from(root.querySelectorAll('input[aria-invalid=true]')).find(el => !el.closest("[hidden]"));
    if (invalid) {
      const max = {fee: 100, count: 50000, price: 9999, requests: 99999999}[invalid.id.slice(5)] || 999999;
      get("warning").textContent = "Şu alanı kontrol et “" + invalid.parentElement.textContent.trim() + "”. Şu türde bir değer gir · " +
        (invalid.inputMode === "numeric" ? "tam sayı" : "en fazla 2 ondalık basamaklı sayı") + " · Aralık 0–" + max + " · Rakamlar 0–9.";
      root.querySelectorAll("dd, #cost-year, #cost-ai, #cost-compact").forEach(el => { el.textContent = "—"; });
      get("live").textContent = get("even").textContent = "";
      return;
    }
    get("warning").textContent = "";
    const usage = requests * (1000 * 0.10 + 200 * 0.50);
    const recurring = monthly * unit + usage;
    const nextYear = annual * unit + recurring * 12;
    const year = nextYear + once * unit;
    display("ai", usage);
    display("once", once * unit);
    display("annual", annual * unit);
    display("monthly", recurring);
    display("year", year);
    display("compact", year);
    display("later", nextYear);
    if (sell) {
      const gross = price * count * 12 * unit;
      const commission = price * count * 12 * fee;
      const perCustomer = price * 12 * (unit - fee);
      display("gross", gross);
      display("commission", commission);
      display("proceeds", gross - commission);
      display("net", gross - commission - year);
      get("even").textContent = !year ? "Karşılanacak bir gider seçilmedi." : !perCustomer ?
        "Giderleri karşılayacak gelir kalmadı. Fiyatı ve komisyonu kontrol et." :
        "Giderleri karşılamak için " + Math.ceil(year / perCustomer).toLocaleString("en-US") + " abonenin yıl boyu ödeme yapması gerekir.";
    }
    get("live").textContent = "İlk yıl maliyeti " + get("year").textContent +
      (sell ? " ve giderler sonrası kalan " + get("net").textContent : "");
  }
  root.addEventListener("input", calculate);
  get("reset").onclick = () => {
    root.querySelectorAll("input").forEach(input => {
      if (input.type === "checkbox") input.checked = false;
      else input.value = input.defaultValue;
      input.removeAttribute("aria-invalid");
    });
    calculate();
    enter(get("year"));
  };
  calculate();
})();

// platforms.js
(() => {
  "use strict";
  const host = document.getElementById("platforms");
  if (!host) return;
  const flutter = "https://docs.flutter.dev/";
  const chrome = "https://support.google.com/chrome/answer/9658361?hl=tr&co=GENIE.Platform%3D";
  const routes = {
    web: {
      symbol: "globe", label: "Web", title: "Telefon ve bilgisayar için tek bağlantı", result: "Site bağlantısı",
      steps: [
        ["Asistanını eğit", "Atölyeyi aç, paylaşabileceğin örnekler ekle ve yeni bir soru sor. Yanıtı beğenirsen dosyayı indir. Dosya türü HTML."],
        ["Sayfayı yükle", "Dosyayı index.html olarak adlandır ve herkese açık deponun en üst düzeyine koy. Herkes dosyayı okuyabilir. Tüm eğitim örneklerini paylaşabileceğinden emin ol."],
        ["Yayınla ve dene", "Yayınlama kılavuzunu izleyerek GitHub Pages’i etkinleştir. Bağlantıyı paylaşmadan önce telefonunda açıp bir soru sor."]
      ],
      shortcut: "Bazı siteleri tarayıcıdan web uygulaması olarak yükleyebilirsin. Bu kılavuzda dene. Tek başına bir HTML dosyası, yayınlandıktan sonra kurulum veya çevrimdışı kullanım garantisi vermez.",
      sources: [
        ["Site yayınlama · GitHub", "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"],
        ["Web uygulaması yükleme", "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing"]
      ]
    },
    android: {
      symbol: "phone", label: "Android", title: "Mağaza hedefi · Google Play", result: "Paket · AAB",
      steps: [
        ["Araçları hazırla", "Bilgisayarına Flutter ve Android Studio araçlarını kur. Yeni bir proje oluştur ve Android telefonda veya emülatörde çalıştır."],
        ["Sohbet ekranını oluştur", "Soru alanı, gönder düğmesi ve yanıt bölümü ekle. Asistanın çalışma mantığını aktar. Telefonda soruları ve Türkçe karakterleri dene."],
        ["Mağaza sürümünü hazırla", "Geliştirici hesabı aç. Kaynağını doğrulamak için AAB uygulama paketini imzala. Play Console’a yükle ve yayın talebinden önce test şartlarını yerine getir."]
      ],
      shortcut: "Yalnızca bir simge istiyorsan siteyi Chrome’da aç. Diğer menüsünde yükleme veya ana ekrana kısayol ekleme seçeneğini ara.",
      sources: [["Android araçları", flutter + "platform-integration/android/setup"], ["Uygulamayı yayınlama", flutter + "deployment/android"], ["Kurulum · Chrome", chrome + "Android"]]
    },
    ios: {
      symbol: "phoneAdd", label: "iPhone", title: "Mağaza hedefi · App Store", result: "Sürüm · iOS",
      steps: [
        ["Geliştirme ortamı · Mac", "Flutter ve Apple’ın uygulama geliştirme aracı Xcode’u kur. Projeni oluştur ve iPhone simülatöründe çalıştır."],
        ["Asistanını dene", "Soru ve yanıt ekranını oluştur ve asistanın çalışma mantığını ekle. iPhone’da dene ve klavyenin gönder düğmesini kapatmadığından emin ol."],
        ["İncelemeye gönder", "Mağazada yayınlamak için Apple Developer üyeliğini ve uygulama imzasını hazırla. Uygulamayı App Store Connect’e yükle. İncelemeye göndermeden önce TestFlight ile deneyebilirsin."]
      ],
      shortcut: "Ana ekrana simge eklemek için siteyi Safari’de aç. Paylaş’a, sonra Ana Ekrana Ekle’ye dokun. Varsa Web Uygulaması Olarak Aç seçeneğini aç ve Ekle’ye dokun.",
      sources: [["Yayınlama · iOS", flutter + "deployment/ios"], ["iPhone ana ekranına site ekleme", "https://support.apple.com/guide/iphone/iph42ab2f3a7/ios"]]
    },
    desktop: {
      symbol: "laptop", label: "Bilgisayar", title: "Masaüstü uygulaması", result: "Her sistem için bir sürüm",
      steps: [
        ["Bir sistem seç", "Kullandığın sistemle başla. Flutter ile Windows, macOS ve Linux için uygulama geliştirebilirsin. Sistemine uygun araçları kur."],
        ["Boyutu değişebilen pencere tasarla", "Masaüstü projesi oluştur. Asistan ekranını ve yanıt mantığını ekle. Pencere boyutunu değiştir. Soruyu göndermek için şu tuşu dene · Enter."],
        ["Uygulamayı paketle", "Yayın sürümünü derle ve dosyaları sisteme uygun bir pakette topla. Aynı sistemi kullanan başka bir bilgisayarda kurulumu dene. Her ek sistem için işlemi tekrarla."]
      ],
      shortcut: "Siteyi ayrı pencerede kullanmak için Chrome’da aç. Diğer menüsünde Sayfayı uygulama olarak yükle seçeneğini ara. Adres çubuğunda da yükleme düğmesi olabilir.",
      sources: [["Masaüstü uygulaması geliştirme", flutter + "platform-integration/desktop"], ["Bilgisayara yükleme", chrome + "Desktop"]]
    }
  };
  const checked = new Set();
  host.innerHTML = `
    <div class="platform-choice" role="group" aria-label="Platform seç">
      ${Object.entries(routes).map(([id, route]) => `<button type="button" data-platform="${id}" aria-controls="platform-path" aria-pressed="false"><span aria-hidden="true">${icon(route.symbol)}</span>${route.label}</button>`).join("")}
    </div>
    <div id="platform-path"></div>`;
  const path = host.querySelector("#platform-path");
  const buttons = host.querySelectorAll("[data-platform]");
  function update() {
    const count = path.querySelectorAll("input:checked").length;
    path.querySelector("progress").value = count;
    path.querySelector("[role=status]").textContent = count === 3 ? "3 adımı da tamamladın" : "İncelenen " + count + " / 3";
  }
  function choose(id) {
    const route = routes[id];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.platform === id));
    path.innerHTML = `
      <section class="box" aria-labelledby="platform-name">
        <div class="between"><h2 id="platform-name">${route.title}</h2><strong class="platform-result">${route.result}</strong></div>
        <p>${id === "web" ? "Başlamanın kolay yolu. Ziyaretçilerin eğitim asistanını kullanmak için yalnızca bir tarayıcıya ihtiyacı var." :
          'HTML dosyası tarayıcıda açılır. Bağımsız bir uygulama için burada kullandığımız araç <a href="' + flutter + 'reference/supported-platforms">Flutter</a>. Bu araç birden çok platformu destekler. Yeni bir proje oluşturman gerekir.'}</p>
        <fieldset>
          <legend>Anladığın her adımı işaretle</legend>
          ${route.steps.map(([title, text], i) => `
            <label class="platform-step"><input type="checkbox" value="${id}-${i}" ${checked.has(id + "-" + i) ? "checked" : ""}>
            <span><b>${i+1} · ${title}</b><span>${text}</span></span></label>`).join("")}
        </fieldset>
        <div class="platform-progress"><progress aria-label="İncelenen adımlar" max="3"></progress><span role="status"></span></div>
      </section>
      <div class="platform-side">
        <div class="platform-tip">
          <h2>${icon("spark")} ${id === "web" ? "Bağlantıdan simgeye" : "Web uygulaması yeterli mi?"}</h2>
          <p>${route.shortcut}</p>
          <a class="btn sun" href="#build">Asistanını oluştur ${icon("arrow")}</a>
          <a class="lightlink" href="#real">HTML dosyanı yayımla</a>
        </div>
        <div class="box">
          <h2>${icon("book")} Platform kaynakları</h2>
          ${route.sources.map(([title, url]) => `<a class="platform-ref" href="${url}">${title} ${icon("next")}</a>`).join("")}
          <a class="go" href="#budget">Uygulama maliyetini hesapla ${icon("arrow")}</a>
        </div>
      </div>`;
    update();
    if (!host.closest("[hidden]")) enter(path);
  }
  path.addEventListener("change", event => {
    const {value} = event.target;
    if (event.target.checked) checked.add(value);
    else checked.delete(value);
    update();
  });
  for (const button of buttons) button.onclick = () => {
    if (button.getAttribute("aria-pressed") !== "true") choose(button.dataset.platform);
  };
  choose("web");
})();

// maker.js
(() => {
 "use strict";
 // A one-nearest-neighbour classifier with binary word vectors and a rejection rule.
 function tokens(text){
  const words=text.normalize("NFKC").toLocaleLowerCase("tr").replace(/[\u064b-\u065f‐]/g,"").replace(/[âáà]/g,"a").replace(/î/g,"i").replace(/û/g,"u").split(/[^a-z0-9à-ÿçğıöşü]+/);
  return [...new Set(words.map(w=>w.replace(/^bir(?: )/,"")).filter(w=>w.length>1&&!["ne","olan","olarak","mi","içinde","kim","zaman","nerede","kaç","nasıl","mı","hangi","ile","bana","hakkında","mü","istiyorum","öğrenmek","eğer","sen","lütfen","şimdi"].includes(w)))];
 }
 function nearest(examples,query){
  const words=tokens(query);
  const candidates=examples.map(([question,answer])=>{
   const features=tokens(question);
   const common=features.filter(w=>words.includes(w));
   const score=common.length/Math.sqrt(words.length*features.length||1);
   return {question,answer,score,common};
  }).sort((a,b)=>b.score-a.score);
  const best=candidates[0];
  if(!best||best.score<.45)return {answer:"Henüz bilmiyorum. Örneklere daha yakın sözcükler dene.",reason:"Yeterince benzer bir örnek bulamadım."};
  const other=candidates.find(item=>item.answer!==best.answer);
  if(other&&best.score-other.score<.04)return {answer:"Birden fazla yanıt olabilir. Sorunu biraz daha açık yazar mısın?",reason:"Birbirine yakın iki örneğin yanıtları farklıydı."};
  return {answer:best.answer,reason:"Seçtiğim örnek “"+best.question+"” Ortak kelimelere göre benzerlik oranı "+Math.round(100*best.score)+"%. Bu oran yanıtın doğruluğunu garanti etmez."};
 }
 const examples=[
  ["Kulüp saat kaçta açılıyor?","Örnek kulübümüz sabah 9’da açılıyor."],
  ["Kulübün yeri nerede?","Örnek kulüp kütüphanenin yanında."],
  ["Kayıt ücreti ne kadar?","Bu örnekte kayıt ücretsiz."]
 ];
 const root=$("maker");
 const bot=$("helperTitle").querySelector("svg")?.outerHTML||icon("bot");
 root.innerHTML=`
 <div class="miniSteps" aria-label="Atölye ilerlemesi"><span>1 Örnek ekle</span><span>←</span><span>2 Dene</span><span>←</span><span>3 İndir</span></div>
 <div class="split">
 <article class="box"><h2>${icon("book")} Asistanına öğret <small id="botSize"></small></h2>
 <p>Hayalî bir kulüple başla veya örnekleri projene uyarla. Her sorunun yanıtını sen yazarsın.</p>
 <label for="botName">Asistanın adı</label><input maxlength="50" id="botName" value="Kulüp Arkadaşı" autocomplete="off">
 <form id="teachBot" novalidate>
 <label for="botQuestion">Sık sorulan soru</label><input id="botQuestion" maxlength="140" placeholder="Antrenman hangi günler?" autocomplete="off">
 <label for="botReply">Doğru yanıt</label><textarea rows="2" id="botReply" maxlength="500" placeholder="Cumartesi günleri antrenman yapıyoruz."></textarea>
 <div class="buttons"><button class="primary" id="teach">Örneği ekle</button><button type="button" id="giveExample">Örnek dene</button><button type="button" id="cancelEdit" hidden>İptal</button></div>
 <p class="note" id="botHint" role="status"></p></form>
 <details id="trainingSet"><summary>Örnekleri düzenle veya sil</summary><div id="botRows"></div></details>
 <p class="note">Örnekler sayfayı yenileyene kadar burada kalır. Saklamak için bir kopyasını indir. Gizli veya kişisel bilgi ekleme.</p>
 </article>
 <article class="box">
 <div class="botFace">${bot}<div><h3 id="botTitle"></h3><p>Abonelik olmadan cihazında çalışır</p></div></div>
 <form id="probeForm"><label for="probe">Yeni bir soru yaz veya bir öneri seç</label>
 <input id="probe" maxlength="200" autocomplete="off" placeholder="Kulüp sabah saat kaçta açılıyor?">
 <div id="queries" class="sampleButtons"></div>
 <button class="primary" id="askBot">Yanıtı dene ${icon("arrow")}</button></form>
 <div id="reply" role="status" class="answer"><p>Örneğe benzer bir soru sor. Sonra hava durumunu sor.</p></div>
 <p id="reason" class="note"></p>
 <div class="buttons"><button id="downloadBot">${icon("download")} Asistanımı HTML olarak indir</button></div>
 <p id="saveHint" class="note" role="status">Dosya tüm örneklerini içerir ve çevrimdışı çalışır.</p>
 <a class="go" href="#platform">Uygulamam nerede çalışacak? ${icon("arrow")}</a>
 </article></div>
 <details class="guideRefs"><summary>${icon("brain")} Yanıtı nasıl seçiyor?</summary>
 <p>Sorundaki kelimeleri her örneğin kelimeleriyle karşılaştırırız. En yakın komşu yöntemi en çok benzeyen örneğin yanıtını seçer. Benzerlik düşükse veya farklı yanıtların puanları çok yakınsa asistan ayrıntı ister. Tek bir kelime anlamı değiştirip yanlış yanıta yol açabilir.</p>
 <p>Önce “Kulübün yeri nerede?” sonra “Nerede buluşuyoruz?” diye sor. İkinci soruyu yanıtıyla ekle ve yeniden dene. Asistanın aynı sorunun farklı ifadelerini örneklerden öğrenir.</p>
 <a href="https://scikit-learn.org/stable/modules/neighbors.html">En yakın komşu yöntemi</a><a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html">Benzerlik ölçümü</a></details>
 <details class="guideRefs"><summary>${icon("chat")} Yeni yanıtlar nasıl üretebilir?</summary>
 <p>Bu atölyede yazdığın yanıtlar kullanılır. Yeni metin üretmek için uygulamanı hazır bir dil modeline bağlayabilirsin. Soruyu sunucuna gönder. Sunucu modeli çağırıp yanıtı iletir. Servis anahtarını sunucuda tut ve kullanım sınırı belirle.</p>
 <p>Yeni bir sohbette bu istemi dene. Yalnızca herkese açık bilgiler kullan.</p>
 <p class="answer">Bir eğitim kulübünün asistanısın. Sadece şu bilgileri kullan. Sabah 9’da açılıyoruz ve kayıt ücretsiz. Tek cümleyle yanıt ver. Bilgi eksikse açıklama iste. Kulübün yerini söyle</p>
 <p>Yanıtı incele. Konumu belirtmedik. Asistanın tahminde bulunmadan konumu sorması gerekir.</p>
 <a href="#ai">Sohbet araçlarını dene</a><a href="#budget">Kullanım maliyetini hesapla</a><a href="https://developers.openai.com/api/docs/quickstart/">Uygulamanı modele bağla</a><a href="https://help.openai.com/tr-tr/articles/5112595-best-practices-for-api-key-safety">Servis anahtarını koru</a></details>`;
 let editing=-1, revision=0, tested=-1;
 const progress=step=>root.querySelectorAll(".miniSteps span:nth-child(odd)").forEach((el,i)=>el.classList.toggle("done",i<step));
 const botName=()=>$("botName").value.trim()||"Asistanım";
 $("botName").oninput=()=>{$("botTitle").textContent=botName();};
 $("botName").oninput();
 function resetForm(){
  editing=-1;
  $("botQuestion").value=$("botReply").value="";
  $("teach").textContent="Örneği ekle";$("cancelEdit").hidden=true;$("giveExample").hidden=false;
 }
 function render(){
  const rows=$("botRows"),queries=$("queries");
  rows.replaceChildren();queries.replaceChildren();
  $("botSize").textContent="Örnek sayısı "+examples.length;
  const btn=(text,onclick,aria)=>{
   const b=document.createElement("button");b.type="button";b.textContent=text;b.onclick=onclick;
   if(aria)b.setAttribute("aria-label",aria);
   return b;
  };
  examples.forEach(([question,answer],i)=>{
   const row=document.createElement("div");row.className="trainingRow";
   const title=document.createElement("span");title.textContent=question;
   row.append(title,btn("Düzenle",()=>{
    editing=i;$("botQuestion").value=question;$("botReply").value=answer;
    $("teach").textContent="Değişikliği kaydet";$("giveExample").hidden=true;$("cancelEdit").hidden=false;
    $("botHint").textContent="";$("botQuestion").focus();
   },"Örneği düzenle "+(i+1)),btn("Sil",()=>{
    examples.splice(i,1);resetForm();changed("Örnek silindi.");
    const undo=btn("Geri al",()=>{examples.splice(i,0,[question,answer]);resetForm();changed("Örnek geri yüklendi.");});
    $("botHint").append(" ",undo);undo.focus();
   },"Örneği sil "+(i+1)));
   rows.append(row);
  });
  for(const [question] of examples.slice(-2).reverse()){
   queries.append(btn(question,()=>probe(question)));
  }
  queries.append(btn("Hava nasıl?",()=>probe("Hava nasıl?")));
 }
 function changed(message){
  revision++;render();progress(1);
  $("botHint").textContent=message;
  $("reply").firstElementChild.textContent="Örnekler değişti. Yanıtı yeniden dene.";
  $("reason").textContent="";$("saveHint").textContent="İndirilen dosya son kaydettiğin örnekleri içerir.";
 }
 $("cancelEdit").onclick=()=>{resetForm();$("botHint").textContent="";};
 $("giveExample").onclick=()=>{
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("botHint").textContent="Önce değişikliği kaydet veya iki örnek alanını da temizle.";return;}
  $("botQuestion").value="Antrenman hangi günler?";$("botReply").value="Cumartesi günleri antrenman yapıyoruz.";
  $("botHint").textContent="Yanıtı düzenle ve şu düğmeye bas “Örneği ekle”.";$("botReply").focus();
 };
 $("teachBot").onsubmit=e=>{
  e.preventDefault();
  const question=$("botQuestion").value.trim(),answer=$("botReply").value.trim();
  if(!tokens(question).length||!answer){$("botHint").textContent="Belirgin bir anahtar kelime içeren soru yaz ve yanıtını ekle.";return;}
  if(examples.some(([q],i)=>i!==editing&&tokens(q).sort().join(" ")===tokens(question).sort().join(" "))){
   $("botHint").textContent="Bu anahtar kelimelerle bir örnek zaten var. Listeden düzenle veya soruyu ayırt edecek bir kelime ekle.";return;
  }
  if(editing<0&&examples.length>=60){$("botHint").textContent="60 örneğe ulaştın. Birini düzenle veya sil.";return;}
  examples[editing<0?examples.length:editing]=[question,answer];
  resetForm();changed("Asistanın örneği öğrendi. Soruyu farklı bir şekilde sor.");
  $("probe").value=question;$("probe").focus();$("probe").select();
 };
 function probe(q){
  $("probe").value=q;
  const result=nearest(examples,q);
  $("reply").firstElementChild.textContent=result.answer;
  $("reason").textContent=result.reason;
  $("reply").dataset.matched=String(examples.some(pair=>pair[1]===result.answer));
  enter($("reply"),0,5);
  if(examples.length&&q.trim()){tested=revision;progress(2);}
  $("reason").scrollIntoView({block:"nearest"});
 }
 $("probeForm").onsubmit=e=>{e.preventDefault();probe($("probe").value.trim());};
 function portableApp(data){
  const byId=id=>document.getElementById(id);
  byId("questions").onsubmit=e=>{
   e.preventDefault();
   const result=nearest(data,byId("q").value);
   byId("result").textContent=result.answer;
   byId("explanation").textContent=result.reason;
  };
  for(const [text] of data){
   const button=document.createElement("button");button.type="button";button.textContent=text;
   button.onclick=()=>{byId("q").value=text;byId("q").focus();};
   byId("examples").append(button);
  }
 }
 $("downloadBot").onclick=()=>{
  $("saveHint").dataset.exported="no";
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("saveHint").textContent="Önce yarım kalan örneği kaydet.";$("botQuestion").focus();return;}
  if(!examples.length){$("saveHint").textContent="Önce bir örnek ekle.";return;}
  if(tested!==revision){$("saveHint").textContent="İndirmeden önce son değişikliği bir soruyla dene.";$("probe").focus();return;}
  const data=JSON.stringify(examples).replace(/</g,"\\u003c");
  const name=escapeText(botName());
  const file=`<!doctype html><html lang="tr" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><title>${name}</title>
  <style>*{box-sizing:border-box}body{margin:0;background:#f4f6fc;color:#1c315f;font:1.08rem/1.9 Tahoma,Arial,sans-serif}main{width:min(94%,38rem);margin:5vh auto;background:white;padding:clamp(1rem,4vw,2rem);border-radius:23px;border-top:7px solid #405bc4;overflow-wrap:anywhere}button,input{font:inherit;min-height:46px;border:1px solid #637ba5;border-radius:13px;padding:.4rem .75rem;color:inherit;background:#fff;max-width:100%}input{display:block;width:100%}button{margin:.5rem 0 0 .4rem;cursor:pointer}form button{background:#405bc4;color:white;border:none}p{background:#e4edff;padding:1rem;border-radius:14px;white-space:pre-wrap}small{display:block;margin:1rem 0}summary{cursor:pointer}</style></head>
  <body><main><h1>${name}</h1><form id="questions"><label for="q">Nasıl yardımcı olabilirim?</label><input id="q" maxlength="200" required autocomplete="off"><button>Sor</button></form>
  <div aria-live="polite"><p id="result">Cihazındaki kayıtlı örneklere göre yanıt veririm.</p><small id="explanation"></small></div><details><summary>Örnek soru dene</summary><div id="examples"></div></details>
  <small>MarkLearn atölyesinde oluşturuldu · Yazılım ve geliştirme · Muhammed Kul</small></main><script>${tokens.toString()}\n${nearest.toString()}\n(${portableApp.toString()})(${data});<\/script></body></html>`;
  download("index.html",file,"text/html");progress(3);$("saveHint").dataset.exported="yes";
  $("saveHint").textContent="İndirilenler klasöründen index.html dosyasını aç. Başkaları dosyayı ancak sen paylaştığında veya yayımladığında görebilir.";
 };
 render();
})();

// journey.js
(() => {
 "use strict";
 const root=$("course");
 const sources={
  plan:["Açık bir istek yazma · OpenAI","https://help.openai.com/tr-tr/articles/10032626-prompt-engineering-best-practices-for-chatgpt"],
  start:["Klasörde çalışmaya başlama · OpenAI","https://learn.chatgpt.com/docs/quickstart"],
  codex:["Kullanım · Codex · OpenAI","https://help.openai.com/tr-tr/articles/11369540-using-codex-with-your-chatgpt-plan"],
  store:["Tarayıcıda depolama · MDN","https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
  upload:["Dosya yükleme · GitHub","https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository"],
  branch:["Yayın kaynağını ayarlama · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site"],
  pages:["Site bağlantısı · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"]
 };
 const chapters=[
  ["Fikir","idea","Fikrini kendi sözlerinle anlat","Bir kişi ve bir sorunla başla. Alanları doldurmak için bir örnek seç ve kendi fikrine göre düzenle.","Kullanıcının yapabileceği ilk işi anlatan bir cümle.",
   "Neden tek bir özellikle başlamalıyım?","“Harika bir uygulama istiyorum” dersen neyi test edeceğin belirsiz kalır. “Ödevlerimi unutuyorum. Bir listeye yazıp bitirdiklerimi işaretlemek istiyorum” demeyi dene. Hesapları ve bildirimleri sonraya bırak.",
   "Deneyim veya hesap gerekir mi?","Buradaki alıştırma için tarayıcı yeterli. Gerçek projede planlama için ChatGPT, bilgisayarındaki klasörde çalışmak için Codex, yayınlamak için GitHub hesabı kullanacaksın. Araçlar ve sınırlar hesaba göre değişebilir.",["plan"]],
  ["İstek","chat","ChatGPT ile ilk sohbetin","İsteği kopyala. Yeni bir sohbet aç, metni mesaj kutusuna yapıştır ve kontrol et. Gönder’e bas. Yanıtı okuduktan sonra bu derse dön.","Tek ekranı ve deneyebileceğin adımları anlatan bir plan.",
   "İsteğimi nasıl netleştiririm?","Kullanıcıları, sorunu ve en temel ihtiyaçları anlat. Yanıtın biçimini ve test yöntemini belirt. Bilmediğin bir ayrıntı sorulursa en basit seçeneği önermesini ve nedenini açıklamasını iste.",
   "Yanıt fazla karmaşıksa ne yazayım?","Aynı sohbete şunu yaz. “İlk projemi açıyormuşum gibi anlat. Planı kendim deneyebileceğim 3 adıma indir. Her dokunuşta ekranda ne göreceğim?”",["plan"]],
  ["Plan","quiz","Kod yazmadan önce planı incele","Önerilen planı oku. İstersen ChatGPT yanıtından seçtiğin kısımların özetini yaz. Bu planı kullanacak araç Codex.","Kendi başına kontrol edebileceğin kısa bir liste.",
   "Planın uygulanabilir olduğunu nasıl anlarım?","Uygulamayı ilk kez açtığını düşün. Ne yazarsın? Nereye basarsın? Ne değişir? “Kolay” kişisel bir yorumdur. “Ekle’ye basınca bir satır geliyor” ise test edilebilir.",
   "Ne zaman sunucu gerekir?","Örnek, veriyi her kullanıcının kendi tarayıcısına kaydeder. Hesaplar, cihazlar arası veri paylaşımı veya gizli bir yapay zekâ anahtarı için uygun bir sunucu hizmeti gerekir. Önce örnek verilerle çalışan bir deneme sürümü iste.",["plan","store"]],
  ["Geliştir","tools","Planını Codex’e ver","Bilgisayarında my-first-app adlı boş bir klasör oluştur. ChatGPT masaüstü uygulamasına giriş yap, Codex’i seç ve klasörü proje olarak aç. Görevi yapıştır ve gönder.","Klasörde bir index.html dosyası ve gerçekten yapılan testlerin özeti.",
   "Tek dosya nasıl çalışır?","HTML ekranda nelerin görüneceğini belirler. CSS görünümü düzenler, JavaScript düğmeleri çalıştırır. Üçünü index.html içinde birleştirip komut yazmadan veya kitaplık kurmadan tarayıcıda açabilirsin.",
   "Codex’i veya dosyayı bulamıyorum","Hesabında Codex erişimini ve masaüstü uygulamasının sürümünü kontrol et. Doğru klasörü açtığını doğrula ve izin isteklerini incele. Sadece açıklama geldiyse “Dosyayı açık klasörde oluştur ve yerini söyle” yaz. Bu alıştırmayı telefondan da tamamlayabilirsin.",["codex","start"]],
  ["Dene","test","Yayınlamadan önce dene","Codex’in oluşturduğu dosyaya çift tıkla. Düğmeleri dene ve tarayıcı penceresini daralt. Burada da bir öğe ekleyip tamamlandı diye işaretleyebilir ve silebilirsin.","Denediğin çalışan bir uygulama ve yüklemeye hazır bir dosya.",
   "Codex’e bir hatayı nasıl anlatırım?","Ne yaptığını, ne beklediğini ve ne olduğunu yaz. Örneğin “Ekle’ye bir kere basınca iki satır çıkıyor. Tasarımı koruyarak bunu düzelt. Tıklamayı ve Enter tuşunu dene, sonucu bildir”. Güncel dosyayı açıp tekrar dene.",
   "Başka bir cihazda listem neden görünmüyor?","Örnek, izin varsa listeyi bu tarayıcıya kaydeder. Cihazlar arasında eşitleme yapmaz. Tarayıcılar yerel dosyalarda depolamayı kısıtlayabilir. Yayınladıktan sonra sayfayı yenileyip listeyi kontrol et.",["store","codex"]],
  ["Yükle","up","Dosyanı GitHub deposuna yükle","Depo, değişiklik geçmişini tutan bir proje klasörüdür. Gerekirse bir GitHub hesabı aç ve giriş yap. Örnek için yeni bir depo oluştur ve yalnızca index.html dosyasını yükle.","Code sekmesinde index.html doğrudan görünür. Dal adı main.",
   "Yükleme ile yayınlama arasındaki fark nedir?","Yükleme dosyayı GitHub’a aktarır. Commit işlemi bir sürümünü kaydeder. Sonraki adımda yayınlayınca ziyaretçiler ayrı bir bağlantıdan uygulamanı tarayıcıda açabilir.",
   "Zaten bir depom veya birden fazla dosyam var","Mevcut depoda Add file, sonra Upload files seç. Codex ek dosyalar oluşturduysa gerekenleri klasörleriyle yükle veya örneği tek dosyada birleştirmesini iste. ZIP arşivi, parola veya özel ayar dosyası yükleme. Her dosyayı kontrol et.",["upload","pages"]],
  ["Yayınla","rocket","GitHub Pages’i etkinleştir","Depoda Settings bölümünden Pages sayfasını aç. Build and deployment altında Deploy from a branch seç. Dosyanın konumunu belirtip Save’e bas. Önce bu ayarları burada dene.","Actions bölümünde yayınlama başlar. Başarılı olunca Visit site görünür.",
   "Dal ve kök klasör nedir?","Dal, projedeki bir değişiklik dizisini izler. Dosyayı main dalına yükledik. Kök, deponun en üst düzeyidir. Hiçbir klasör açmadan index.html dosyasını görüyorsan dosya köktedir.",
   "Pages veya dalım görünmüyor","Depo ayarlarını aç ve yönetici yetkini kontrol et. Dalın görünmesi için ilk dosyanı kaydet. Ücretsiz planda gizli bilgi içermeyen yeni bir açık depo kullan. Dalın adı farklıysa giriş sayfanın bulunduğu dalı seç.",["branch","pages"]],
  ["Bağlantı","link","Ziyaretçi bağlantısını al ve dene","Settings bölümünden Pages sayfasına dön. Visit site görününce tıkla ve açılan sayfanın adresini kopyala. Oturum açmadan dene. Uygulamanın çalıştığını kontrol etmek için bir öğe ekle.","Başkalarının uygulamanı açabildiği ve dosyaları güncellediğinde değişmeyen bir bağlantı.",
   "404 hatası alıyorum veya eski sürümü görüyorum","Yayınlama 10 dakika sürebilir. Actions bölümünde işlemin başarılı olduğunu ve seçilen kaynakta index.html adının küçük harfle yazıldığını kontrol et. Visit site ile bağlantıyı kopyala ve yayın tamamlanınca sayfayı yenile.",
   "Uygulamayı sonra nasıl güncellerim?","Aynı klasörde Codex’e değişikliği anlat. Güncel dosyayı dene ve adıyla konumunu değiştirmeden aynı depoya yükle. Yayın dalında değişiklikleri kaydet. Yayın tamamlandığında eski bağlantını aç.",["pages","branch"]]
 ];
 const examples={
  tasks:["Bugünkü görevlerim","ödevlerini unutan bir öğrenci","Ödevlerimi yazmak, bitirdiklerimi işaretlemek ve gerektiğinde silmek istiyorum.","Fen dersini tekrar et"],
  shopping:["Haftalık alışveriş","haftalık alışverişini planlayan biri","Evdeki eksikleri yazmak, aldıklarımı işaretlemek ve artık gerekmeyenleri silmek istiyorum.","Süt"]
 };
 const data={kind:"tasks",name:"",audience:"",idea:"",plan:"",user:"",repo:"my-first-app",address:"",note:""};
 let at=1,keep=false,notice="",preview=[],proof=[false,false,false];
 const sessionKey="start-here-ar.journey.1";
 function preset(key){
  data.kind=key;
  [data.name,data.audience,data.idea]=examples[key]||["","",""];
  data.plan="";
 }
 preset("tasks");
 const maximum={name:56,audience:100,idea:500,plan:1200,user:39,repo:60,address:240,note:350};
 try{
  const saved=JSON.parse(window.sessionStorage.getItem(sessionKey));
  if(saved&&["tasks","shopping","custom"].includes(saved.kind)){
   keep=true;data.kind=saved.kind;
   for(const k of Object.keys(maximum))if(typeof saved[k]==="string")data[k]=saved[k].slice(0,maximum[k]);
   if(Number.isInteger(saved.at)&&saved.at>=1&&saved.at<=8)at=saved.at;
  }
 }catch{/* The course also works without browser storage. */}
 const persist=()=>{
  try{
   if(keep)window.sessionStorage.setItem(sessionKey,JSON.stringify({...data,at}));
   else window.sessionStorage.removeItem(sessionKey);
   notice="";
  }catch{keep=false;notice="Taslak bu sekmede kaydedilemedi. Ayrılmadan önce notlarını indir.";}
  if($("jPrivacy"))$("jPrivacy").textContent=notice|| (keep?"Taslak bu sekmede kaydedildi. Kayıtlı kopyayı silmek için işareti kaldır.":"Siteden ayrılınca yazdıkların kaybolabilir. Metni indir veya bu sekmede kaydet.");
 };
 const clean=k=>data[k].trim();
 const userName=()=>clean("name")||"Uygulamam";
 const taskName=()=>examples[data.kind]?.[3]||examples.tasks[3];
 const idea=()=>clean("idea")||"günlük görevleri yazmak ve bitenleri işaretlemek";
 const audience=()=>clean("audience")||"yeni başlayan biri";
 const request=()=>`Yeni başlıyorum. Uygulama fikrimin adı “${userName()}” ve hedef kullanıcım ${audience()}.
Kendi sözlerimle fikrim
${idea()}

Telefon ve bilgisayarda çalışan Türkçe bir web uygulamasının ilk sürümünü planlamama yardım et. Hesap veya sunucu gerektirmeyen tek ekran istiyorum. Açıklama gerekiyorsa bir soru sor.
Ekranı anlat ve 3 temel işlem öner. Her işlemde kullanıcının ne yaptığını ve ardından ne gördüğünü yaz. Basit bir test ver ve neleri erteleyebileceğimizi belirt. Şimdilik yalnızca planı hazırla.`;
 const defaultPlan=()=>data.kind==="custom"?`Hedefim ${idea()}
Bu amaç için tek bir ekran tasarla. İlk işlemi, ekrandaki sonucu ve alan boş bırakılırsa ne olacağını belirt. Yalnızca örnek veri kullan.`:
 `Ekranın başlığı “${userName()}” ve içinde bir metin alanı, Ekle düğmesi ve liste var.
1. “${taskName()}” yazıp Ekle’ye basarım. Tek öğe görünür. Boş metni yok say.
2. Kutuyu işaretleyince öğenin görünümü ve tamamlananların sayısı değişir. İşareti kaldırabilirim.
3. Sil’e bastığımda yalnızca o öğe kaybolur.
Mümkünse listeyi bu tarayıcıya kaydet. Oturum açmayı ve eşitlemeyi sonraya bırak.`;
 const plan=()=>clean("plan")||defaultPlan();
 const build=()=>`Yalnızca açık proje klasöründe çalış. Türkçe bir web uygulaması oluştur. Adı “${userName()}” ve hedef kullanıcısı ${audience()}.
Hedef
${idea()}

İncelediğim plan
${plan()}

HTML, CSS ve JavaScript içeren tek bir index.html dosyası oluştur. Soldan sağa yazı ve 0–9 rakamlarını kullan. Düğmelere dokunmak kolay olsun. Dosya kurulum, harici hizmet veya gizli anahtar gerektirmeden doğrudan açılsın. Var olan dosyaları değiştirmeden önce bana sor.
Mümkünse temel işlemleri ve boş girişi telefon ve bilgisayar genişliklerinde test et. Neleri denediğini ve neleri deneyemediğini yaz. Dosyanın yerini, nasıl açıp kontrol edeceğimi anlat. Dosya yükleme veya yayınlama.`;
 const field=(k,id,label,extra="",rows=0)=>`<label for="${id}">${label}</label>${rows?`<textarea`:`<input type="text"`} id="${id}" data-jkey="${k}" maxlength="${maximum[k]}" autocomplete="off" ${extra}${rows?` rows="${rows}"></textarea>`:">"}`;
 const ticks=list=>`<ol class="jActions">${list.map(line=>`<li>${line}</li>`).join("")}</ol>`;
 const callout=txt=>`<p class="jTip">${txt}</p>`;
 const pad=(text,label)=>`<textarea id="jText" dir="ltr" readonly aria-label="${label}" rows="9">${escapeText(text)}</textarea>
 <div class="buttons"><button id="jCopy" class="primary">${icon("link")} ${label}</button></div><p id="jCopied" role="status" class="note"></p>`;
 const pages=[
 ()=>`<h3>Başlangıç noktanı seç</h3><div class="jChoices">${[["tasks","Görevler"],["shopping","Alışveriş"],["custom","Fikrim"]].map(([k,label])=>`<button data-example="${k}" aria-pressed="${data.kind===k}">${icon({tasks:"list",shopping:"shopping",custom:"edit"}[k])}${label}</button>`).join("")}</div>
 ${field("name","jName","Uygulama adı",'placeholder="Örneğin Bugünkü görevlerim"')}
 ${field("audience","jAudience","Kim kullanacak?",'placeholder="Örneğin bir öğrenci"')}
 ${field("idea","jIdea","Sorun ne ve ne yapmak istiyorsun?",'placeholder="Ödevlerimi unutuyorum. Yazıp bitirdiklerimi işaretlemek istiyorum."',3)}
 <p class="note">Örneği düzenleyebilirsin. Yalnızca paylaşabileceğin bilgiler kullan.</p>`,
 ()=>`<h3>ChatGPT’ye ilk mesajın</h3>${pad(request(),"Plan isteğini kopyala")}
 <a href="https://chatgpt.com/" class="go" rel="noreferrer">ChatGPT’yi bu sekmede aç ↗</a>
 ${callout("Hesapsız denemek için sonraki adımdaki örnek planı kullan. Metni burada, cihazında hazırlıyoruz.")}`,
 ()=>`<h3>Tam olarak ne yapacaksın?</h3><p class="note">Örnek taslağı düzenle veya ChatGPT’nin yanıtından seçtiğin bölümleri yapıştır.</p>
 ${field("plan","jPlan","Codex’e göndereceğin plan","",8)}
 <div class="jQuestion"><h3>Hangi ifadeyi test edebilirsin?</h3><button data-choose="vague">Uygulamayı harika yap.</button><button data-choose="test">Bir dokunuşla yalnızca bir öğe eklenir.</button><p class="note" id="jAnswer" role="status"></p></div>`,
 ()=>`<h3>Codex için hazırladığın görev</h3>${pad(build(),"Geliştirme görevini kopyala")}
 ${callout("İş bitince klasörü kendin aç. Yanıtta kod olması dosyanın oluştuğunu göstermez.")}
 <a class="go" rel="noreferrer" href="https://learn.chatgpt.com/docs/quickstart">Masaüstü uygulamasını hazırla ↗</a>`,
 ()=>`<h3>${data.kind==="custom"?"Ayrı bir görev listesiyle dene":"Listeyi şimdi dene"}</h3>
 <p class="note">Bu örnek cihazında çalışır. ${data.kind==="custom"?"Kendi fikrin için Codex’in oluşturduğu dosyayı dene.":"Alanlardan yalnızca uygulama adını alır. Codex’in dosyasını da aynı şekilde dene."}</p>
 <div class="jPreview" id="jPreview"></div><div id="jProof" class="jProof" role="status"></div>
 <button id="jDownload" class="btn">${icon("download")} Liste şablonunu indir · <bdi>index.html</bdi></button>
 <p class="note" id="jSaved" role="status">Dosya boş bir listeyle başlar. Fikrinin açıklaması ve deneme öğeleri dosyaya girmez.</p>
 <details><summary>Bir sorunu çözmek için yardım istiyorum</summary><div class="jInside">${field("note","jBug","Ne yaptın, ne bekledin ve ne oldu?",'placeholder="Sil’e basınca tüm liste kayboldu. Yalnızca bir öğenin silinmesini bekliyordum."',3)}
 <button id="jRepair">Düzeltme isteğini kopyala</button><p class="note" id="jCopied" role="status"></p></div></details>`,
 ()=>`<h3>GitHub’daki proje adın</h3>
 ${field("user","jUser","GitHub kullanıcı adın",'dir="ltr" placeholder="your-name" autocapitalize="none" spellcheck="false"')}
 ${field("repo","jRepo","Yeni depo adı",'dir="ltr" autocapitalize="none" spellcheck="false"')}
 <p class="note">Örneği kullanmak için kullanıcı adını boş bırak. E-posta veya parola yazma.</p>
 <p id="jRepoURL" class="jTip"></p>
 ${ticks(['<bdi>New repository</bdi> sayfasını aç ve depo adını yaz. Yalnızca herkesin görebileceği dosyalar için <bdi>Public</bdi> seç. README ekleme seçeneğini kapalı tut ve <bdi>Create repository</bdi> düğmesine bas.','<bdi>uploading an existing file</bdi> bağlantısını aç. <bdi>choose your files</bdi> düğmesine bas ve klasöründen <bdi>index.html</bdi> dosyasını seç.','Dosya adını kontrol et. “İlk sürümü ekle” yaz ve <bdi>Commit changes</bdi> düğmesine bas. Dosyayı <bdi>Code</bdi> sekmesinde kontrol et.'])}
 <a class="go" rel="noreferrer" href="https://github.com/new">Yeni depo oluştur · GitHub ↗</a>`,
 ()=>`<h3>Yayın ayarlarını dene</h3><p class="note">Önce burada ayarları seç, sonra gerçek deponda tekrarla.</p>
 <div class="jFiles" dir="ltr"><b>main</b> / <bdi id="jFolderName"></bdi> / <strong>index.html</strong></div>
 <label for="jSource">Yayın kaynağı · Source</label><select dir="ltr" id="jSource"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>Dal · Branch<select id="jBranch" dir="ltr"><option>None</option><option>main</option></select></label><label>Klasör · Folder<select dir="ltr" id="jFolder"><option>/(root)</option><option>/docs</option></select></label></div>
 <button id="jVerify" class="primary">Kaydetmeyi dene · Save</button><p class="note" id="jAnswer" role="status"></p>
 ${callout("GitHub’da Actions bölümünü aç. Pages yayınının yanındaki yeşil onay işareti başarıyı gösterir. İşlem sürüyorsa bitmesini bekle.")}`,
 ()=>`<h3>Arkadaşına hangi bağlantıyı gönderirsin?</h3><p class="note">Uygulama bağlantısını seç. Adresi GitHub’dan kopyaladığın bağlantıyla karşılaştır.</p>
 <button class="jURL" dir="ltr" id="jCodeURL"></button><button class="jURL" dir="ltr" id="jLiveURL"></button><p class="note" id="jAnswer" role="status"></p>
 ${field("address","jAddress","Visit site ile aldığın bağlantıyı yapıştır",'dir="ltr" placeholder="https://your-name.github.io/my-first-app/" spellcheck="false" autocapitalize="none"')}
 <button id="jCheckURL">Bağlantı biçimini kontrol et</button><p class="note" id="jReport" role="status"></p>
 <div id="jVisitor" hidden><button class="primary" id="jCopyURL">Ziyaretçi bağlantısını kopyala</button><p class="note" id="jCopied" role="status"></p></div>
 ${callout("Bu örnek, standart bir proje adresini tahmin eder. Çalıştığını doğrulamak için gerçek bağlantıyı aç. Özel alan adı kullanıyorsan Visit site ile açılan sayfanın adresini kullan.")}
 <a class="go" href="#real">Gerçek yayın adımlarına göz at ${icon("arrow")}</a>`
 ];


 // The exported list and the exercise intentionally share the same behaviour.
 function listApp(host,title,placeholder,items,onTest){
  const key="list-course.v1."+location.pathname+"."+title;
  let writable=!onTest;
  if(writable)try{
   const raw=JSON.parse(localStorage.getItem(key)||"[]");
   if(Array.isArray(raw))items=raw.filter(v=>typeof v?.name==="string"&&typeof v.done==="boolean").slice(0,100);
  }catch{writable=false;}
  host.innerHTML='<h3></h3><form><label for="taskEntry">Yeni öğe</label><div><input id="taskEntry" type="text" maxlength="100" autocomplete="off"><button class="primary">Ekle</button></div></form><p role="status"></p><ul></ul>';
  const field=host.querySelector("input"),list=host.querySelector("ul"),status=host.querySelector("p");
  host.querySelector("h3").textContent=title;
  field.placeholder=placeholder;
  function render(action){
   if(onTest&&action!==undefined)onTest(action);
   if(writable)try{localStorage.setItem(key,JSON.stringify(items));}catch{writable=false;}
   const count=items.filter(t=>t.done).length;
   status.textContent=(items.length?"Tamamlanan "+count+" / "+items.length:"Liste boş. İlk öğeni ekle.")+(!onTest&&!writable?" Bu tarayıcıda kayıt yapılamıyor.":"");
   list.replaceChildren();
   items.forEach((item,i)=>{
    const li=document.createElement("li"),label=document.createElement("label"),check=document.createElement("input"),del=document.createElement("button");
    check.type="checkbox";check.checked=item.done;
    check.onchange=()=>{
     item.done=check.checked;render(1);list.children[i].querySelector("input").focus({preventScroll:true});
    };
    label.append(check,item.name);
    del.type="button";del.textContent="Sil";del.setAttribute("aria-label","Sil "+item.name);
    del.onclick=()=>{items.splice(i,1);render(2);field.focus({preventScroll:true});};
    li.append(label,del);list.append(li);
   });
  }
  host.querySelector("form").onsubmit=e=>{
   e.preventDefault();
   const name=field.value.trim();
   if(!name){status.textContent="Önce bir öğe adı yaz.";field.focus();return;}
   if(items.length>=100){status.textContent="100 öğeye ulaştın. Birini silip tekrar dene.";return;}
   items.push({name,done:false});field.value="";render(0);field.focus({preventScroll:true});
  };
  render();
 }
 const exampleTitle=()=>data.kind==="custom"?examples.tasks[0]:userName();
 function saveExample(){
  const name=escapeText(exampleTitle());
  const file=`<!doctype html><html lang="tr" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src data:;style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><link rel="icon" href="data:,"><title>${name}</title>
 <style>*{box-sizing:border-box}body{background:#f2f5fc;color:#1c2d4e;font:1rem/1.8 Tahoma,Arial,sans-serif;margin:0}article{max-width:33rem;padding:clamp(1rem,5vw,2rem);width:94%;margin:7vh auto;border-top:6px solid #4465cd;background:white;border-radius:22px;box-shadow:0 16px 32px #1a305010;overflow-wrap:anywhere}h3{font-size:1.6rem;margin:0 0 1rem}input,button{font:inherit;border-radius:12px;border:1px solid #939eb7;min-width:0;min-height:46px;padding:.45rem .7rem}input[type=text]{flex:1}input[type=checkbox]{width:1.25rem;accent-color:#395bcc;flex:none}button{cursor:pointer;background:#edf1ff;color:#2e4ba4;border:none}button.primary{background:#3458c2;color:white}form div,label,li{display:flex;gap:.5rem;align-items:center}li{justify-content:space-between;padding:.5rem 0;border-top:1px solid #bec9df}label:has(:checked){text-decoration:line-through;color:#697187}ul{padding:0;margin:0}p{color:#4b5f82}small{display:block;margin-top:.8rem}@media(prefers-color-scheme:dark){body{background:#111827;color:#edf2ff}article{background:#1b273c}input{color:#f3f6ff;background:#121d32}p,label:has(:checked){color:#b6c6e7}}</style></head>
 <body><article><main></main><small>Depolama izni varsa öğeler yalnızca bu tarayıcıda kaydedilir.</small></article><script>(${listApp.toString()})(document.querySelector('main'),document.title,${JSON.stringify(taskName())},[]);<\/script></body></html>`;
  download("index.html",file,"text/html");
  $("jSaved").textContent="Dosyayı İndirilenler’den aç. Yüklemeden önce adının ek rakam içermeyen index.html olduğundan emin ol.";
 }
 const validAccount=v=>/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(v)&&!v.includes("--");
 const validProject=v=>/^[a-z0-9][a-z0-9_-]{0,59}$/i.test(v);
 function addresses(){
  const who=validAccount(clean("user"))?clean("user").toLowerCase():"your-name";
  const repo=validProject(clean("repo"))?clean("repo"):"my-first-app";
  return ["https://github.com/"+who+"/"+repo,"https://"+who+".github.io/"+repo+"/"];
 }
 function reviewURL(){
  const result=$("jReport");
  $("jVisitor").hidden=true;
  let u;
  try{u=new URL(clean("address"));}catch{result.textContent="Visit site ile açılan adresin tamamını https ile başlayacak şekilde kopyala.";return;}
  if(u.hostname==="github.com"){result.textContent="Bu bağlantı proje dosyalarını gösterir. Pages bölümüne dön, Visit site düğmesine tıkla ve açılan sayfanın adresini kopyala.";return;}
  const host=u.hostname.split(".")[0];
  if(u.protocol!=="https:"||!validAccount(host)||u.hostname!==host+".github.io"||u.port||u.username||u.password||u.search||u.hash||!/^\/[a-zA-Z0-9_-]+\/?$/.test(u.pathname)){
   result.textContent="Burada yalnızca https://your-name.github.io/my-first-app/ gibi ek içermeyen standart proje bağlantılarını kontrol ediyoruz.";return;
  }
  if(host==="your-name"){result.textContent="Bu bir örnek ad. Gerçek adresini şuradan al · Visit site.";return;}
  if(clean("user")&&host!==clean("user").toLowerCase()||clean("repo")&&u.pathname.split("/")[1]!==clean("repo")){
   result.textContent="Kullanıcı adı veya depo 6. adımdan farklı. Bağlantındaki iki adı kontrol et.";return;
  }
  result.textContent="Biçim örnekle eşleşiyor. Paylaşmadan önce siteyi açıp yayında olduğunu doğrula. Bu kılavuz sitene bağlanmaz.";
  $("jVisitor").hidden=false;
 }
 async function copy(text){
  const result=$("jCopied");
  result.replaceChildren();
  try{await navigator.clipboard.writeText(text);result.textContent="Kopyalandı.";if(result.isConnected&&activeView==="journey")window.markClipFeedback?.("copied",result);}
  catch{
   const area=document.createElement("textarea");area.value=text;area.readOnly=true;area.rows=4;
   area.setAttribute("aria-label","Kopyalanacak metin");result.append("Metni seç ve Kopyala’ya dokun.",area);
   if(result.isConnected){area.focus();area.select();if(activeView==="journey")window.markClipFeedback?.("copyHelp",result);}
  }
 }
 function open(n,focus=false){
  if(n<1||n>8||!Number.isInteger(n))return;
  at=n;
  const [label,symbol,title,instruction,outcome,why,detail,trouble,fix,refs]=chapters[at-1];
  $("journey").querySelector(".shareResult").replaceChildren();
  $("journeyLabel").textContent=at===1?"Sıfırdan başla":"Devam et · Adım "+at;
  root.innerHTML=`<div class="jRoute" role="navigation" aria-label="Uygulama geliştirme adımları">${chapters.map(([text,ico],i)=>`<button data-jump="${i+1}" ${i===at-1?'aria-current="step"':""} aria-label="${i+1} · ${text}">${icon(ico)}<span>${text}</span></button>`).join("")}</div>
  <div class="wizard" id="jStage"><div class="between"><span class="training">${icon(symbol)} ${label}</span><span class="note">Adım ${at} / 8</span></div>
  <div class="rail" aria-hidden="true">${chapters.map((_,i)=>`<span class="${i<at-1?"passed":i===at-1?"here":""}"></span>`).join("")}</div>
  <div class="jWorkspace">
   <div class="coach"><h2 tabindex="-1" id="jTitle">${title}</h2><p>${instruction}</p>
   <div class="jGoal"><strong>${icon("target")} Ne görmeliyim?</strong><p>${outcome}</p></div>
   <details><summary>${why}</summary><p>${detail}</p></details>
   <details><summary>${trouble}</summary><p>${fix}</p></details>
   <details><summary>Resmî kaynaklar</summary>${refs.map(k=>`<a href="${sources[k][1]}" rel="noreferrer">${sources[k][0]} ↗</a>`).join("")}</details>
   </div>
   <div class="jWork screen">${pages[at-1]()}</div>
  </div>
  <p id="jWarning" class="error" role="alert"></p>
  <div class="between controls"><button type="button" id="jBack" ${at===1?"disabled":""}>Geri</button>${at===8?'<a href="#home" class="btn primary">Yoluma dön</a>':`<button class="primary" id="jNext">${["ChatGPT isteğini hazırla","Planı incele","Codex görevini hazırla","Uygulamayı dene","Dosyayı yükle","Yayını etkinleştir","Bağlantıyı al"][at-1]} ${icon("arrow")}</button>`}</div>
  </div>
  <div class="jKeep"><label><input id="jRemember" type="checkbox" ${keep?"checked":""}>Taslağımı bu sekmede sakla</label><button id="jNotes">${icon("download")} Proje notlarımı indir</button>
  <p id="jPrivacy" class="note"></p></div>`;
  const on=(id,f)=>{if($(id))$(id).onclick=f;};
  root.querySelectorAll("[data-jkey]").forEach(el=>{
   const k=el.dataset.jkey;
   el.value=k==="plan"?plan():data[k];
   el.oninput=()=>{
    if(["name","idea","audience"].includes(k)&&el.value!==data[k])data.plan="";
    data[k]=el.value;
    if(k==="user"||k==="repo")$("jRepoURL").textContent=addresses()[0];
    if(k==="address"){$("jVisitor").hidden=true;$("jReport").textContent="";$("jCopied").replaceChildren();}
    $("jWarning").textContent="";persist();
   };
  });
  root.querySelectorAll("[data-example]").forEach(b=>b.onclick=()=>{
   const k=b.dataset.example;
   if(k===data.kind)return;
   drafts[data.kind]=[data.name,data.audience,data.idea,data.plan];
   if(drafts[k]){data.kind=k;[data.name,data.audience,data.idea,data.plan]=drafts[k];}else preset(k);
   preview=[];proof=[false,false,false];open(1);
   if(k==="custom")$("jName").focus();else root.querySelector('[data-example="'+k+'"]').focus({preventScroll:true});
  });
  root.querySelectorAll("[data-choose]").forEach(b=>b.onclick=()=>{
   $("jAnswer").textContent=b.dataset.choose==="test"?"Doğru. Tek dokunuştan sonra öğeleri sayabilirsin.":"Harika olmayı nasıl ölçersin? Sonucu açıkça görülen bir işlem ara.";
  });
  root.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>move(Number(b.dataset.jump)));
  on("jBack",()=>move(at-1));on("jNext",()=>move(at+1));
  on("jCopy",()=>copy($("jText").value));
  on("jRemember",()=>{keep=$("jRemember").checked;persist();$("jRemember").checked=keep;});
  on("jNotes",()=>download("my-project.txt",[userName(),"\n1. İstek · ChatGPT",request(),"\n2. Görev · Codex",build(),"\n3. Test","index.html dosyasını aç. Temel işlemleri, boş girişi ve dar ekranı dene.","\n4. Yükleme ve yayınlama","Yalnızca uygulama dosyalarını yükle. Pages altında Deploy from a branch, ardından main ve /(root) seç. Save’e bas. Yayın tamamlanınca Visit site ile açılan sayfanın adresini kopyala.","Yalnızca tahmini adresler",...addresses(),"\nDers bağlantısı",siteURL+"tr.html#journey/"+at].join("\n"),"text/plain"));
  if(at===5){
   const updateProof=action=>{
    if(action!==undefined)proof[action]=true;
    $("jProof").innerHTML=["Ekle","Tamamla","Sil"].map((s,i)=>`<span class="${proof[i]?"passed":""}">${icon(proof[i]?"checked":"square")}<span class="sr">${proof[i]?"Tamamlandı":"Dene"}</span>${s}</span>`).join("");
    if(proof.every(Boolean))$("jProof").insertAdjacentHTML("beforeend","<b>Tüm testler başarılı</b>");
   };
   updateProof();listApp($("jPreview"),exampleTitle(),taskName(),preview,updateProof);
   on("jDownload",saveExample);
   on("jRepair",()=>copy("Mevcut projeyi denerken bu sorunu yaşadım.\n"+(clean("note")||"Sil’e basınca tüm liste kayboldu. Yalnızca bir öğenin silinmesini bekliyordum.")+"\nSorunu tekrar oluştur ve diğer özellikleri etkilemeden nedenini gider. Düzeltmeyi test et. Neyin değiştiğini ve nasıl kontrol edebileceğimi anlat."));
  }
  if(at===6)$("jRepoURL").textContent=addresses()[0];
  if(at===7){
   $("jFolderName").textContent=clean("repo")||"my-first-app";
   $("jSource").value=selection.source;$("jBranch").value=selection.branch;$("jFolder").value=selection.folder;
   for(const k of ["Source","Branch","Folder"]){
    $("j"+k).onchange=e=>{selection[k.toLowerCase()]=e.target.value;$("jAnswer").textContent="";};
   }
   on("jVerify",()=>{
    $("jAnswer").textContent=selection.source!=="branch"?"Hazır sayfa için Deploy from a branch seçeneğini işaretle.":selection.branch!=="main"?"Dosyan main dalında olduğu için main seç.":selection.folder!=="/(root)"?"Dosyan en üst düzeyde. /(root) seçeneğini işaretle.":"Deneme ayarları doğru. Gerçekten yayınlamak için bunları GitHub’da uygula ve orada Save’e bas.";
   });
  }
  if(at===8){
   const [code,live]=addresses();
   $("jCodeURL").textContent=code;$("jLiveURL").textContent=live;
   on("jCodeURL",()=>{$("jAnswer").textContent="Bu depo bağlantısı. Ziyaretçi dosya listesini görür. Diğer bağlantıyı dene.";});
   on("jLiveURL",()=>{$("jAnswer").textContent="Doğru. Ziyaretçi adresi genellikle github.io içerir. Bu bir örnek. Visit site ile açılan sayfanın gerçek adresini kopyala.";});
   on("jCheckURL",reviewURL);on("jCopyURL",()=>copy(clean("address")));
  }
  if(activeView==="journey")window.markRefresh?.();
  if(focus){
   record("#journey/"+at);
   $("jTitle").focus({preventScroll:true});
   window.scrollTo(0,0);
   enter($("jStage"),0,6);
  }
  persist();
 }
 function move(to){
  const warning=(id,message)=>{
   $("jWarning").textContent=message;$(id).focus();$(id).scrollIntoView({block:"center"});
  };
  if(to===at)return;
  if(to===at-1&&["#journey/"+to,to===1?"#journey":"-"].includes(history.state?.mark?.parent)){
   goBack();return;
  }
  if(to>at){
   if(at===1){
    if(!clean("name"))return warning("jName","Uygulaman için basit bir ad seç.");
    if(!clean("audience"))return warning("jAudience","Uygulamayı kimin kullanacağını yaz. Örneğin bir öğrenci.");
    if(!clean("idea"))return warning("jIdea","Sorunu veya istenen işlemi bir cümleyle anlat.");
   }
   if(at===3&&!$("jPlan").value.trim())return warning("jPlan","Planını yaz. Tek cümle bile yeterli.");
   if(at===6){
    if(clean("user")&&!validAccount(clean("user")))return warning("jUser","Kullanıcı adını @ işareti olmadan yaz veya örnek için alanı boş bırak.");
    if(!validProject(clean("repo")))return warning("jRepo","my-first-app gibi boşluksuz bir ad dene. İngilizce harf, rakam ve kısa çizgi kullan.");
   }
  }
  if(location.hash==="#journey"&&at>1)record("#journey/"+at,true);
  open(to,true);
 }
 const drafts=Object.create(null);
 const selection={source:"branch",branch:"None",folder:"/(root)"};
 window.journey={open,step:()=>at,hint:()=>{
  const [, ,title,text,,why,explanation]=chapters[at-1];
  return {title:"Adım "+at+" · "+title,text,why,explanation};
 }};
 const direct=/^#journey\/([1-8])$/.exec(location.hash);
 open(direct?Number(direct[1]):at);
})();

