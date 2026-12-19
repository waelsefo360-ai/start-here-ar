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
 ["publish","route","انشر أول موقع لك","من إنشاء مستودع إلى نسخ الرابط وتجربته.","Pages","جرّب النشر على نسخة تدريبية. نوضح سبب كل خطوة، دون الوصول إلى حسابك أو ملفاتك."],
 ["edit","edit","احفظ أول تعديل","غيّر هدفك وقارن النسختين واكتب رسالة حفظ.","Commit","النسخة المحفوظة تربط التغيير برسالة تشرح سببه. جرّب ذلك على دفتر افتراضي داخل هذه الصفحة."],
 ["markdown","markdown","نسّق دفتر التعلّم","اكتب عنوانًا ومهمة وشاهد النتيجة فورًا.","Markdown","حوّل نصًا بسيطًا إلى قائمة مهام باستخدام تنسيق ماركداون. أنهِ مهمة واحدة للحصول على علامة الإنجاز."],
 ["branch","branch","جرّب فرعًا وادمجه","تتبّع التعديل من فرع مستقل إلى النسخة الأساسية.","Branch","جرّب تعديل عنوان في فرع منفصل. راجع الفرق ثم ادمج التعديل ولاحظ متى يتغيّر الفرع الأساسي."],
 ["lab","code","اصنع بطاقة لهوايتك","خصّص صفحة عربية ونزّلها لجهازك.","HTML","شاهد كيف يتحول عنوان ووصف ولون إلى ملف HTML مستقل يعمل دون اتصال."],
 ["quiz","quiz","اختبر ما تعلّمت","9 مواقف عملية مع شرح لكل إجابة.","","أجب عن 9 أسئلة قصيرة. سنقترح عليك الدروس التي تستحق مراجعة بناءً على إجاباتك."]
];
const lesson=id=>lessons.find(item=>item[0]===id);
const key="start-here-ar.v1";
const state={done:[],missed:[],score:null,theme:null};
const media=matchMedia("(prefers-color-scheme: dark)");
const localWarning="التخزين غير متاح. يبقى التقدّم حتى إغلاق الصفحة فقط.";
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
 $("theme").setAttribute("aria-label",dark?"استخدم المظهر الفاتح":"استخدم المظهر الداكن");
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
 $("resume").innerHTML=(left.length===lessons.length&&!currentLesson?"جرّب النشر الآن":left.length?"تابع التعلّم":"أعد الاختبار")+icon("arrow");
 
 $("lessons").innerHTML=lessons.map(([id,,title,sub,term],idx)=>{
  const done=state.done.includes(id);
  return `<li class="${done?"done":first[0]===id?"current":""}"><span class="num">${done?icon("check")+'<span class="sr">مكتمل</span>':num(idx+1)}</span><a class="lesson" href="#${id}">${icon(lessonSymbols[id])}<span><b>${title}</b><small>${sub}</small></span><bdi class="meta">${term|| (state.score===null?"":num(state.score)+" / 9")}</bdi>${icon("next")}</a></li>`;
 }).join("");
 $("count").textContent=num(state.done.length)+" من 6 مكتملة";
 $("segments").innerHTML=lessons.map(([id])=>state.done.includes(id)?'<span class="passed"></span>':'<span></span>').join("");
 const review=state.missed.length>0;
 $("insight").textContent=review?`نتيجتك ${num(state.score)} من 9. راجع «${recommended[2]}» ثم أعد الاختبار لتتأكد من فهمك.`:left.length===lessons.length&&recommended[0]==="publish"?"ابدأ بمحاكاة النشر. لديك ملفان جاهزان وحساب افتراضي. ستعرف في النهاية أي رابط ترسله لصديقك.":left.length?recommended[5]:"أتممت المسار وأجبت عن كل الأسئلة بشكل صحيح. جرّب تصميم بطاقة جديدة من فكرتك.";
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
 journey:["من فكرتك إلى رابط تطبيقك","جرّب المثال هنا أو اتبع الخطوات على حساباتك. لا يُرسل الدليل نصوصك ولا ينشر شيئًا بالنيابة عنك."],
 ai:["تعلّم أدوات الذكاء الاصطناعي","اختر أداة، جرّب صياغة طلب واضح، ثم اختبر ما فهمت."],
 build:["اصنع مساعدك الخاص","سمِّ مساعدك، علّمه بأمثلة من اختيارك، ثم جرّبه ونزّله."],
 budget:["كم يكلّف تطبيقك؟","ابدأ بالمثال المجاني، ثم غيّر الأرقام لتقدّر مصاريف مشروعك."],
 platform:["أين سيعمل تطبيقك؟","اختر الجهاز لتعرف خطوات البناء والنشر."]
};
for(const [id,,title,,,description] of [...lessons,...Object.entries(workshops).map(([key,[name,detail]])=>[key,null,name,null,null,detail]),["real",null,"دليل النشر على حسابك",null,null,"طبّق الخطوات على مشروع جديد بملفات عامة فقط. إذا لم تكن لديك صفحة بعد، نزّل المثال الجاهز."],["guide",null,"دليل GitHub بالعربية",null,null,"ابحث باسم الزر أو بالمشكلة التي واجهتها. تجد مع كل إجابة تمرينًا مناسبًا."]]){
 $(id).insertAdjacentHTML("afterbegin",`<div class="subhead">
 <div class="between"><a class="crumb" href="#home">${icon("arrow")} العودة إلى المسار</a>
 <button class="shareLesson" data-share="${id}">${icon("link")} نسخ رابط ${id==="publish"||id==="journey"?"الخطوة":"الدرس"}</button></div>
 <div class="shareResult" role="status"></div>
 <h1 tabindex="-1"><span aria-hidden="true">${icon(lessonSymbols[id])}</span> ${title}</h1><p>${description}</p></div>`);
 if(workshops[id])$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail tracks" role="navigation" aria-label="ورش بناء التطبيقات">${["ai","build","platform","budget"].map((to,i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["الأدوات","مساعدي","المنصّة","الكلفة"][i]}</a>`).join("")}</div>`);
 if(lesson(id))$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail" role="navigation" aria-label="دروس المسار">${lessons.map(([to],i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["النشر","التعديل","التنسيق","الفروع","المختبر","الاختبار"][i]}</a>`).join("")}</div>`);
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
  result.textContent="نُسخ الرابط. يمكنك إرساله الآن.";
 }catch{
  const input=document.createElement("input");
  input.readOnly=true;input.dir="ltr";input.value=url;
  input.setAttribute("aria-label","رابط المشاركة");
  result.append("انسخ هذا الرابط لمشاركته",input);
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
  const names={journey:"رحلة تطبيقك",guide:"الدليل",real:"خطوات النشر",home:"المسار",ai:"أدوات الذكاء",build:"ورشة المساعد",budget:"الحاسبة",platform:"المنصّات"};
  $("returnLabel").textContent="العودة إلى "+(names[helperFrom]||"التمرين");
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
   resume.textContent="تابع تمرينك · "+lesson(currentLesson)[2];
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
 document.title=title.textContent.trim()+" • مارك ليرن";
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

let lastGoal="أكتب هدفي هنا";
function showEditor(page){
 ["writing","comparing","committed"].forEach(id=>{$(id).hidden=id!==page;});
 $("editError").textContent="";
 if(page==="committed")$("committed").querySelector("h2").focus();
 else $(page==="writing"?"goal":"message").focus();
}
$("idea").onclick=()=>{
 if($("goal").value.trim()&&$("goal").value.trim()!==lastGoal){
  $("editError").textContent="لديك نص لم تحفظه. جرّب المعاينة أو أفرغ الحقل أولًا.";return;
 }
 const example="أريد تصميم صفحة تعرّف بهوايتي.";
 $("goal").value=example===lastGoal?"سأضيف صورة إلى بطاقتي.":example;
 $("editError").textContent="";$("goal").focus();
};
$("preview").onclick=()=>{
 const goal=$("goal").value.trim();
 if(!goal||goal===lastGoal){
  $("editError").textContent=goal?"النص مطابق للنسخة المحفوظة. غيّر كلمة ثم عاين الفرق.":"اكتب هدفًا أو استخدم المثال.";return;
 }
 $("before").textContent=lastGoal;$("after").textContent=goal;showEditor("comparing");
};
$("back").onclick=()=>showEditor("writing");
$("commit").onclick=()=>{
 const summary=$("message").value.trim();
 if(!summary){$("editError").textContent="اكتب رسالة قصيرة تصف ما غيّرت.";return;}
 if(!$("records").querySelector(".record"))$("records").replaceChildren();
 lastGoal=$("after").textContent;
 $("records").insertAdjacentHTML("afterbegin",`<div class="record"><strong>${escapeText(summary)}</strong><p>${escapeText(lastGoal)}</p></div>`);
 $("message").value="";
 $("committed").querySelector("h2").textContent="حُفظت النسخة "+num($("records").children.length)+" في التدريب";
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
 }).join("")||"<p>ستظهر المعاينة عند الكتابة.</p>";
 return {heading,checked};
}
$("md").oninput=()=>{previewMD();$("mdFeedback").textContent="";$("mdNext").hidden=true;};
$("mdHint").onclick=()=>{$("mdFeedback").textContent="جرّب كتابة سطر مثل ‎- [x] قرأت الدرس‎ تحت عنوان يبدأ بعلامة # ومسافة.";};
$("checkMd").onclick=()=>{
 const {heading,checked}=previewMD();
 $("mdFeedback").textContent=!heading?"أضف عنوانًا يبدأ بعلامة # ومسافة ثم اكتب نص العنوان.":!checked?"ضع x بين القوسين في سطر المهمة، ثم مسافة ونص المهمة.":"أحسنت! ظهر العنوان وعلامة إتمام المهمة معًا.";
 if(heading&&checked){finish("markdown");$("mdNext").hidden=false;}
};
$("getMd").onclick=()=>{if($("md").value.trim())download("README.md",$("md").value,"text/markdown");else $("mdFeedback").textContent="اكتب شيئًا قبل التنزيل.";};
previewMD();
const branchSteps=[
 ["أنشئ فرعًا","يبدأ الفرع الجديد بنسخة العنوان الموجودة في main. سنسمّيه my-card.","إنشاء فرع my-card"],
 ["عدّل في الفرع","غيّر العنوان على my-card ثم احفظ. سيبقى العنوان الأساسي كما هو.","حفظ التعديل"],
 ["افتح طلب دمج","اختر my-card مصدرًا وmain وجهة. فتح الطلب يعرض الفرق للمراجعة.","فتح Pull request"],
 ["راجع الفرق","راجع العنوانين. إذا كان النص الجديد مناسبًا، اضغط دمج ليصل إلى main.","دمج التغيير"],
 ["وصل التعديل إلى main","أصبح العنوانان متطابقين. جرّب الآن بناء بطاقة فعلية في المختبر.","فتح المختبر"]
];
let step=0,branchName="";
const original="حديقتي الصغيرة";
function branch(){
 const [title,desc,label]=branchSteps[step];
 $("branchTitle").dataset.stage=String(step+1);
 $("branchTitle").textContent=title;$("branchDirection").textContent=desc;
 $("branchAction").textContent=label;$("retryBranch").hidden=step===0;
 $("branchStep").textContent=num(step)+" من 4";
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
  if(!branchName||branchName===original){$("branchError").textContent="اختر عنوانًا مختلفًا عن العنوان الأصلي.";return;}
 }
 step++;branch();if(step===4)finish("branch");
 if(step===1)$("newTitle").focus();else $("branchTitle").focus();
};
$("retryBranch").onclick=()=>{step=0;$("newTitle").value="";branch();$("branchTitle").focus();};
branch();
const tones=[["نيلي","#405bc4"],["أزرق","#2862ac"],["نحاسي","#994223"],["عنّابي","#95244a"],["كحلي","#27344c"]];
let tone=tones[0][1];
const originalBody=$("cardText").value;
function updateCard(){
 const name=$("cardName").value.trim(),body=$("cardText").value.trim();
 $("cardHeading").textContent=name||"عنوان بطاقتك";$("cardBody").textContent=body||"وصف هوايتك";
 $("card").style.setProperty("--tone",tone);
 $("source").textContent=`<!doctype html>
<html lang="ar" dir="rtl">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(name)}</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f4f6fc;color:#182849;font:1.16rem/1.85 Tahoma,sans-serif}
main{background:white;width:min(88%,32rem);box-sizing:border-box;border-radius:20px;padding:2rem;border-top:9px solid ${tone};overflow-wrap:anywhere}
b{color:${tone}}p{white-space:pre-wrap;color:#465776}
</style>
<main>
  <b>هوايتي</b>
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
 $("viewSource").textContent=$("source").hidden?"عرض الشيفرة":"إخفاء الشيفرة";
 $("viewSource").setAttribute("aria-expanded",String(!$("source").hidden));
};
$("cardName").oninput=$("cardText").oninput=updateCard;
$("download").onclick=()=>{
 if(!$("cardName").value.trim()||!$("cardText").value.trim()){$("labTip").textContent="اكتب عنوانًا ووصفًا قبل التنزيل.";return;}
 updateCard();download("index.html",$("source").textContent,"text/html");
 if($("cardName").value.trim()===original&&$("cardText").value.trim()===originalBody&&tone===tones[0][1]){
  $("labTip").textContent="طلبت تنزيل المثال. غيّر العنوان أو الوصف أو اللون ثم نزّله لإكمال التمرين.";return;
 }
 finish("lab");$("labTip").textContent="افتح index.html من التنزيلات. للنشر تأكد أن اسمه مطابق حتى لو أضاف المتصفح رقمًا."; $("labNext").hidden=false;
};
paintTones();updateCard();
const questions=[
 ["publish","أي ملف تضعه في المستوى الأول لعرض الصفحة التي تدرّبت عليها؟",["website.zip","index.html","private-notes.txt"],1,"في مثالنا يفتح المتصفح صفحة index.html. نفك ضغط الأرشيف قبل الرفع ونستبعد الملاحظات الشخصية."],
 ["publish","حفظت موقعك في أول مستوى من main. أي مجلد تختار في Pages؟",["/(root)","/docs","/images"],0,"المجلد الرئيسي هو المستوى الذي وضعت فيه ملف البداية. نختار docs فقط إن كانت ملفات الموقع فيه."],
 ["publish","أين تحصل على رابط الصفحة الذي ترسله للزوّار؟",["أنسخ رابط تعديل الملف","أنسخ رابط المستودع","أفتح Visit site من Pages وأنسخ العنوان"],2,"رابط الموقع يعرض الصفحة النهائية. افتحه في نافذة خاصة لتتحقق مما يراه الزائر."],
 ["edit","غيّرت جملة وتريد حفظ نسخة موصوفة في السجلّ. ماذا تختار؟",["Preview","Commit changes","History"],1,"المعاينة للقراءة والسجلّ للمراجعة. يحفظ Commit changes نسخة مرتبطة برسالتك."],
 ["markdown","أي سطر يعرض مهمة مكتملة في ملف ماركداون؟",["- [x] قرأت الدرس","- [ ] قرأت الدرس","# قرأت الدرس"],0,"وجود x داخل المربع يعني الإتمام، بينما # متبوعة بمسافة تنشئ عنوانًا."],
 ["branch","حفظت العنوان في my-card. لماذا بقي العنوان القديم في main؟",["يلزم حذف main","لم تُعد تشغيل الجهاز","التعديل موجود في فرع منفصل"],2,"يظلّ التغيير في فرع التجربة إلى أن تدمجه في الفرع الأساسي."],
 ["branch","ما الخطوة المناسبة لمراجعة الفرق قبل دمج تعديلك؟",["فتح طلب دمج Pull request","تنزيل ملف ZIP","إنشاء مستودع آخر"],0,"طلب الدمج يعرض الفرق بين المصدر والوجهة ويتيح مراجعته قبل اعتماد التغيير."],
 ["lab","أي وسم يعدّل العنوان الرئيسي الظاهر داخل البطاقة؟",["<p>","<h1>","<title>"],1,"يظهر h1 داخل الصفحة. يصف p فقرة، ويظهر title في تبويب المتصفح."],
 ["edit","أردت نشر مثال ووجدت مفتاح خدمة في أحد ملفاته. ماذا تفعل؟",["أخفيه في تعليق","أغيّر اسم الملف","أستبعده وأفحص الملفات والسجلّ قبل النشر"],2,"الأسرار لا توضع في الشيفرة العامة. إن انكشف المفتاح بالفعل فألغِه واستبدله لدى مزوّد الخدمة."]
];
let round=[],results=[],pos=0;
function startTest(indexes=questions.map((_,i)=>i)){
 round=indexes.slice();results=[];pos=0;drawQuestion();
}
function drawQuestion(){
 const [target,text,options,right,why]=questions[round[pos]];
 $("test").dataset.question=String(round[pos]+1);
 $("test").innerHTML=`<p>السؤال ${num(pos+1)} من ${num(round.length)}</p><progress aria-label="الأسئلة المجابة" max="${round.length}" value="${pos}"></progress><h2 tabindex="-1">${text}</h2>${options.map(a=>`<button class="option"><bdi>${escapeText(a)}</bdi></button>`).join("")}<div role="status" id="feedback"></div><button id="next" hidden class="primary">${pos===round.length-1?"اعرض النتيجة":"السؤال التالي"}</button>`;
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
   $("feedback").textContent=(i===right?"إجابة صحيحة. ":"الإجابة الصحيحة هي "+options[right]+". ")+why;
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
 $("test").innerHTML=`<h2 tabindex="-1">${mistakes.length?"نتيجة المراجعة":"أحسنت، جميع إجاباتك صحيحة"}</h2><p>أجبت بشكل صحيح عن ${num(round.length-mistakes.length)} من ${num(round.length)} في هذه الجولة.</p>${errors.length?"<p>راجع هذه الدروس بناءً على أخطائك.</p>":""}${errors.map(id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`).join("")}<div class="buttons">${errors.length?'<button class="primary" id="retry">أعد الأسئلة التي أخطأت فيها</button>':'<a class="btn primary" href="#home">شاهد تقدّمك</a>'}<button id="restart">اختبار كامل جديد</button></div>`;
 if($("retry"))$("retry").onclick=()=>{startTest(mistakes.map(m=>m.index));$("test").querySelector("h2").focus();};
 $("restart").onclick=()=>{startTest();$("test").querySelector("h2").focus();};
}
startTest();
const topics=[
 ["كيف أحوّل فكرتي إلى تطبيق؟","Idea to app","فكرتي فكره طلب برومبت مشروع كيف ابدا اصمم ابرمج تطبيق بنفسي من الصفر رابط تطبيقي","اكتب مَن سيستخدمه وماذا يريد إنجازه. اطلب من ChatGPT خطة صغيرة، راجعها واطلب من Codex بناء ملف index.html واختباره. في الرحلة ستجرّب مثالًا وتنشر ملفك خطوة خطوة.","journey"],
 ["كيف أصنع مساعدي؟","Assistant","مساعد ذكي اصطناعي روبوت بوت اصنع انشئ ابني تدريب درب مساعدي","ابدأ بسؤال وجواب تعرفهما. أضف مثالًا آخر، ثم اسأل بصياغة مختلفة فيها كلمات مشتركة. جرّب سؤالًا بعيدًا حتى تعرف حدود المساعد.","build"],
 ["ما الفرق بين ChatGPT وCodex؟","Codex","كودكس كودس شات جي بي تي شاتجبت جبت شاتجبتي برمجه محادثه","اطلب من ChatGPT شرح الفكرة واقتراح الشيفرة. عند العمل على ملفات مشروع متاح، يمكن أن ينفّذ Codex التعديل ويشغّل الاختبارات ضمن صلاحياته. راجع النتيجة في الحالتين.","ai"],
 ["كيف أسأل Claude؟","Claude","كلود انثروبيك سؤال تلخيص","حدّد الهدف والجمهور وشكل النتيجة. جرّب طلب تلخيص نصّ عام في 3 نقاط، ثم قارنها بالأصل.","ai"],
 ["كم يكلّف تطبيقي؟","Costs","اشتراك اشتراكات تكلفه كلفه يكلف مجاني سعر اسعار مال ميزانيه","اجمع تكلفة البداية مع التشغيل ورسوم النشر. إذا استخدمت خدمة ذكاء عبر API فاحسب استهلاكها منفصلًا عن اشتراك المحادثة.","budget"],
 ["هل أبدأ بموقع أم بتطبيق هاتف؟","Platforms","اندرويد ايفون كمبيوتر تطبيقات ويب ابس هاتف منصه","جرّب الفكرة كرابط ويب على هاتف وكمبيوتر. إذا احتجت متجرًا أو ميزة خاصة بالجهاز فراجع متطلبات المنصّة قبل اختيار طريقة البناء.","platform"],
 ["أين أجد رابط موقعي؟","Visit site","نسخ الرابط الحصول اخذ رابط موقعي مشاركه زوار github io العنوان link url","من Settings في المستودع افتح Pages. بعد اكتمال النشر اضغط Visit site ثم انسخ عنوان الصفحة من المتصفح. افتح الرابط في نافذة خاصة وتأكد من أنه يعرض الموقع.","publish"],
 ["لماذا يظهر خطأ 404؟","404","404 لا يعمل صفحات نشر لم يفتح الرابط غير موجود صفحة بيضاء","راجع حالة آخر نشر في Actions. تأكد أن index.html موجود في مجلد النشر المحدد بالحروف نفسها. قد يستغرق النشر حتى 10 دقائق. افتح الرابط من Pages مباشرة.","publish"],
 ["ما الفرق بين الرفع والنشر؟","Upload / Publish","رفع نشر رفعت لم ينشر الفرق ملفات","الرفع يضيف الملفات إلى المستودع عند حفظ التغييرات. النشر يتيح للزوّار فتح الصفحة من رابط الموقع. في مثالنا نفعّل GitHub Pages بعد الحفظ.","publish"],
 ["كيف أحفظ التغييرات؟","Commit","تعديل اعدل اكتب حفظ احفظ تغييرات قلم commit changes edit رسالة نسخة","افتح الملف واضغط القلم. عدّل النص وراجعه في Preview، ثم اختر Commit changes واكتب وصفًا قصيرًا. تأكّد من الفرع قبل تأكيد الحفظ.","edit"],
 ["لماذا لم يتغير main؟","Branch","لم يتغير ما تغير حفظت لم يظهر لا يظهر اختفى التعديل وين راح الفرع branch main","تحقّق من اسم الفرع فوق الملفات وافتح History. إن حفظت على فرع مختلف فلن يصل تعديلك إلى main حتى تدمجه. الملف الذي عدّلته على جهازك فقط يحتاج رفعًا أيضًا.","branch"],
 ["كيف أنشر صفحتي؟","GitHub Pages","استضافة موقع نشر رابط نشر انشر كيف انشر صفحتي صفحة ويب pages عام public","جهّز مجلدًا مستقلًا بملفات عامة فقط وسمِّ الصفحة الرئيسية index.html. ارفعها لمستودع عام. من Settings ثم Pages اختر Deploy from a branch وحدّد main و ‎/(root)‎ ثم Save. افتح الرابط الذي تعرضه Pages بعد نجاح النشر. تجنّب نشر أي ملف خاص.","publish"],
 ["كيف أنشئ فرعًا؟","Create branch","انشاء فرع جديد فرع نسخه مستقله create branch","من تبويب Code اختر اسم الفرع الرئيسي فوق قائمة الملفات. اكتب اسمًا جديدًا مثل my-card ثم اختر Create branch. تأكد من ظهور الاسم الجديد قبل بدء التعديل.","branch"],
 ["ماذا يعني مستودع؟","Repository","repo repository مستودع مستودعات مشروع مجلد ملف جديد انشاء مستودع","يجمع ملفات مشروع واحد وسجلّ تعديلاتها. لإنشاء مساحة تدريب اختر New repository وحدّد Private للملفات الخاصة. أضف README لشرح المشروع.","edit"],
 ["ما الفرق بين النسخ والتنزيل؟","Clone","clone تنزيل نسخ zip استنساخ تحميل كمبيوتر جهاز","يعطيك Download ZIP نسخة من الملفات في لحظة محددة. ينشئ Clone نسخة عمل مع سجلّ Git واتصال بالمستودع البعيد، ويمكنك بعدها جلب تحديثات جديدة.","edit"],
 ["كيف أرفع ملفًا؟","Upload files","رفع ارفع ملفات اضاف اضافة ملف جهاز upload files add","من Code اختر Add file ثم Upload files. اختر ملفًا، وراجع اسمه وفرعه واكتب رسالة توضّح ما أضفت قبل Commit changes. استبعد أي ملفات شخصية من المشاريع العامة.","publish"],
 ["كيف أبلّغ عن مشكلة؟","Issue","مشكل عطل اقتراح ابلاغ خطا bug issue","إذا كان تبويب Issues متاحًا، افتح New issue. اكتب العنوان والخطوات والنتيجة المتوقعة وما ظهر فعلًا. احذف أي بيانات خاصة من الصور والنصوص قبل الإرسال.","edit"],
 ["كيف أنسّق بطاقة الهواية؟","CSS","css تصميم لون الوان شكل بطاقه تنسيق","غيّر عنوان البطاقة ووصفها ثم اختر إحدى دوائر اللون. افتح عرض الشيفرة لتشاهد أثر اللون في CSS، ثم نزّل ملف البطاقة لفتحه محليًا.","lab"],
 ["كيف أدمج فرعين؟","Pull request","دمج ادمج طلب سحب merge pull request مقارنة compare base pr","افتح Pull requests ثم New pull request. اختر الفرع الهدف في base وفرع التغيير في compare. راجع الفرق قبل إنشاء الطلب، ثم ادمج فقط إذا كان كل شيء صحيحًا.","branch"],
 ["كيف أستعيد نصًا قديمًا؟","History","استرجاع استعيد قديم مسحت خطا بالغلط تراجع رجوع سجل تاريخ history حذفت","افتح الملف ثم History لمراجعة النسخ السابقة. ابحث عن الجملة القديمة، وانسخها إلى أحدث نسخة كتعديل جديد. راجع الفرق كي لا تفقد عملًا لاحقًا.","edit"],
 ["كيف أكتب عنوانًا أو قائمة؟","Markdown","markdown md readme ماركداون عنوان قائمة مهمه تنسيق مربع مهام","اكتب # ثم مسافة ثم العنوان. ابدأ كل عنصر بقائمة بشرطة ومسافة. استخدم ‎- [ ]‎ لمهمة جديدة أو ‎- [x]‎ لمهمة مكتملة.","markdown"],
 ["لماذا تظهر الشيفرة بدل الصفحة؟","HTML","شيفرة كود html صفحة بطاقه فتح متصفح شفرة بدل تنزيل تحميل download zip","يعرض GitHub محتوى الملف البرمجي. نزّل ملف HTML من زر Download raw file ثم افتحه بمتصفحك. إذا نزّلت ZIP، فكّ الضغط أولًا.","lab"],
 ["ما الفرق بين Git وGitHub؟","Git","git github جيت هاب غيت هب الفرق ماهو تعريف بداية","يسجّل Git نسخ المشروع وتاريخ التغييرات. يستضيف GitHub المستودعات ويتيح التعاون والمراجعة عبر المتصفح. ابدأ بتعديل واحد دون تثبيت أدوات.","edit"],
 ["كيف أحافظ على خصوصيتي؟","Private","خاص private سري سر كلمة مرور امان مفاتيح بيانات حساب حماية api","احتفظ بكلمات المرور والمفاتيح خارج الملفات وسجل التعديلات. راجع ما تنشره في مستودع عام. إذا نشرت مفتاحًا بالخطأ فألغِه لدى مزوّده واستبدله فورًا.","edit"],
 ["ماذا أفعل عند تعارض التعديلات؟","Conflict","conflict تعارض نزاع دمج فرعين تغييرات مختلفه","عندما يعدّل شخصان الأسطر ذاتها قد يتوقف الدمج. قارن النسختين واختر النص الصحيح بالتنسيق مع صاحب التعديل. راجع النتيجة واختبرها قبل تأكيد الدمج.","branch"],
 ["كيف أصحح الكلمات المترجمة؟","Original","ترجمة عربي حروف مقلوبه كلمات كروم chrome متصفح","إذا غيّرت الترجمة التلقائية في Chrome أسماء الملفات العربية، اضغط رمز الترجمة بجانب العنوان واختر لغة الصفحة الأصلية لقراءة النص كما كُتب.","markdown"]
];
function normal(s){
 return s.toLowerCase().normalize("NFKC").replace(/[\u064B-\u065Fـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^a-z0-9ء-ي]+/g," ").trim();
}
function rank(input){
 const query=normal(input);
 if(!input.trim())return topics;
 if(!query)return [];
 const words=[...new Set(query.split(" ").map(v=>v.replace(/^ال/,"")).filter(v=>v.length>1&&!["ماذا","كيف","علي","من","هو","في","ما","عن","هي","لم","هل","لا","مع","الي","اريد","لماذا"].includes(v)))];
 return topics.map(t=>{
  const title=normal(t[0]+" "+t[1]),tags=normal(t[2]);
  const score=(title===query?30:0)+(tags.includes(query)&&query.includes(" ")?12:0)+words.reduce((n,w)=>n+(title.includes(w)?5:tags.split(" ").includes(w)?3:tags.includes(w)?1:0),0);
  return {t,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.t);
}
const linkTo=id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`;
function glossary(){
 const list=rank($("search").value);
 $("matches").textContent=list.length?"عدد النتائج "+num(list.length):"لم نجد تطابقًا. جرّب كلمة مثل فرع أو حفظ أو HTML.";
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
// محاكاة محلية لخطوات النشر. كل الملفات والأسماء الظاهرة أمثلة داخل التمرين.
const phases=[
 ["أنشئ مكانًا للموقع","المستودع مجلد على GitHub يحفظ الملفات وتاريخ تغييراتها. اكتب اسمًا قصيرًا أو استخدم الاسم الجاهز.","لماذا أختار عامًّا؟","سننشر صفحة تجريبية بلا بيانات خاصة. تتطلب خدمة Pages في خطة GitHub المجانية مستودعًا عامًا. لا تغيّر خصوصية مشروعك الشخصي لأجل هذا التدريب."],
 ["اختر ملفات موقعك","افتح أداة الرفع، ثم اختر صفحة البداية وملف ألوانها من المجلد التجريبي.","كيف أعرف الملفات المطلوبة؟","يقرأ المتصفح index.html لعرض الصفحة، ويطبّق style.css ألوان هذا المثال. قد يكون موقعك الحقيقي ملفًا واحدًا إذا كان التصميم بداخله. في مستودع فيه ملفات ستجد Add file ثم Upload files."],
 ["ثبّت أول نسخة","راجع الملفين، واكتب جملة قصيرة تصف ما رفعت ثم احفظ.","ما معنى Commit؟","هو تسجيل نسخة من التعديل مع وصف. بعد الحفظ ستراها في سجلّ المشروع. ما زال علينا تشغيل النشر حتى يحصل الزائر على رابط."],
 ["افتح إعدادات الموقع","تأكد من ظهور الملفين داخل المستودع. افتح إعدادات المشروع ثم اختر خدمة الصفحات.","أين أجد الإعدادات؟","ابحث عن Settings أعلى مستودعك، وليس في إعدادات حسابك. قد تجدها داخل قائمة النقاط الثلاث على شاشة ضيقة. بعدها اختر Pages من القائمة الجانبية."],
 ["حدّد ما سيُنشر","اختر النشر من فرع، ثم اختر main والمجلد الرئيسي واضغط حفظ.","ما معنى الفرع والمجلد الرئيسي؟","الفرع نسخة عمل من مشروعك. ندعو الفرع الأساسي هنا main. المجلد الرئيسي /(root) هو أول مستوى تظهر فيه ملفات المشروع، قبل فتح أي مجلد داخله."],
 ["تحقّق من النشر","حفظت الإعدادات. انتظر في الموقع الحقيقي حتى تنتهي عملية النشر، ثم افتح صفحة الزوّار.","ماذا لو تأخر النشر؟","قد يستغرق النشر حتى 10 دقائق. راجع تبويب Actions. الدائرة الصفراء تعني أن العمل جارٍ، وعلامة الصح الخضراء تعني النجاح. عند ظهور خطأ افتح تفاصيل العملية لمعرفة سببه."],
 ["اختر الرابط الذي سيصل إلى الزائر","تخيّل أن صديقك يريد رؤية الصفحة النهائية. حدّد العنوان الذي سترسله له.","كيف أميّز الرابطين؟","في هذا المثال يعرض github.com ملفات المشروع، ويعرض github.io الموقع. في مشروعك الحقيقي اضغط Visit site ثم انسخ عنوان الصفحة التي تفتح، فقد يكون لها نطاق خاص."],
 ["اختبر الرابط قبل مشاركته","اضغط لصق في شريط العنوان التدريبي، ثم افتح الرابط هنا لتتأكد أن البطاقة تظهر للزائر.","لماذا نافذة خاصة؟","قد ترى ملفاتك بصفتك مالكًا للحساب. افتح الرابط في نافذة خاصة دون تسجيل دخول لتتأكد مما سيراه الزائر."],
 ["وصلت إلى صفحة الزائر","ظهر الموقع بدل قائمة الملفات. أصبحت تعرف كيف تختار العنوان الصحيح وتفحصه قبل إرساله.","كيف أعدّل الموقع بعد النشر؟","غيّر ملف البداية واحفظ التعديل على الفرع المنشور. بعد نجاح النشر افتح الرابط نفسه وحدّث الصفحة. لا تحتاج إلى مستودع جديد مع كل تعديل."]
];
const training={at:0,name:"my-site",pick:[],summary:"إضافة أول صفحة",sub:0,mode:"branch",folder:"root",ref:"none"};
const samples=[["index.html","صفحة البداية"],["style.css","تصميم الصفحة"],["private-notes.txt","ملاحظات شخصية"],["website.zip","نسخة مضغوطة"]];
const stage=$("practice");
const choice=(id,ar,en="")=>`<button id="${id}" class="primary">${ar} ${en?`<bdi lang="en">${en}</bdi>`:""}</button>`;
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
 ()=>`<h3>مستودع جديد <bdi>New repository</bdi></h3>
 <label for="repoName">اسم المستودع <bdi>Repository name</bdi></label>
 <input id="repoName" dir="ltr" maxlength="32" autocomplete="off" spellcheck="false" value="${t.name}">
 <fieldset><legend>من يستطيع رؤية الملفات؟</legend><div class="radioLine"><label><input type="radio" name="visibility" value="public" checked>عام <bdi>Public</bdi></label><label><input type="radio" name="visibility" value="private">خاص <bdi>Private</bdi></label></div></fieldset>
 ${choice("createRepo","إنشاء","Create repository")}`,
 ()=>t.sub===0?`<div class="empty">${icon("download")}<h3>المستودع جاهز وفارغ</h3><p>في صفحة الإعداد السريع اختر رفع ملف موجود.</p>${choice("startUpload","رفع ملف موجود","uploading an existing file")}</div>`:t.sub===1?`<div class="empty">${icon("download")}<h3>إضافة الملفات</h3><p>سيفتح مجلدًا افتراضيًا داخل التدريب.</p>${choice("pickFiles","اختر ملفاتك","choose your files")}</div>`:`<h3>مجلد الموقع التجريبي</h3><div class="picker">${samples.map(([name,info],i)=>`<label><input type="checkbox" value="${i}" ${t.pick.includes(i)?"checked":""}><bdi>${name}</bdi><small>${info}</small></label>`).join("")}</div>${choice("openFiles","فتح المحدّد","Open")}`,
 ()=>`<h3>ملفّان جاهزان للحفظ</h3>${fileList}<label for="commitNote">رسالة الحفظ <bdi>Commit message</bdi></label><input id="commitNote" maxlength="80" placeholder="إضافة أول صفحة"><p class="note">سيُحفظ التعديل في الفرع الأساسي <bdi>main</bdi>.</p>${choice("commitFiles","حفظ التغييرات","Commit changes")}`,
 ()=>`<div class="mocktabs"><button id="showCode" aria-pressed="${!t.sub}">الملفات <bdi>Code</bdi></button><button id="settings" aria-pressed="${!!t.sub}">الإعدادات <bdi>Settings</bdi></button></div>${t.sub?`<h3>إعدادات المستودع</h3><p>خدمة الصفحات تحوّل ملفات الموقع إلى صفحة يمكن فتحها بالرابط.</p>${choice("pages","الصفحات","Pages")}`:`<p><bdi>main</bdi> · <span id="noteText"></span></p>${fileList}`}`,
 ()=>`<h3>البناء والنشر <bdi>Build and deployment</bdi></h3>
 <label for="mode">مصدر النشر <bdi>Source</bdi></label>
 <select id="mode" dir="ltr"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>الفرع <bdi>Branch</bdi><select id="ref" dir="ltr"><option value="none">None</option><option value="main">main</option></select></label><label>المجلد <bdi>Folder</bdi><select id="folder" dir="ltr"><option value="root">/(root)</option><option value="docs">/docs</option></select></label></div>${choice("savePages","حفظ","Save")}`,
 ()=>t.sub===0?`<h3>GitHub Pages</h3><div class="stateLine waiting">${icon("clock")} بانتظار اكتمال النشر</div><p>اختصرنا وقت الانتظار داخل التدريب. افحص النتيجة الآن.</p>${choice("buildStatus","تحقّق من الحالة")}`:`<h3>GitHub Pages</h3><div class="stateLine">${icon("check")} اكتمل النشر التجريبي</div><code class="url">${visitor}</code>${choice("visit","زيارة الموقع","Visit site")}`,
 ()=>`<h3>ما الرابط الذي ستنسخه؟</h3><button id="codeURL" class="address"><bdi>${repository}</bdi><span>نسخ</span></button><button id="siteURL" class="address"><bdi>${visitor}</bdi><span>نسخ</span></button><p class="note">الرابطان للتدريب فقط. النسخ هنا داخل المحاكاة ولا يغيّر حافظة جهازك.</p>`,
 ()=>`<h3>تجربة الزائر</h3><div class="fakeAddress"><bdi>${t.sub?visitor:""}</bdi>${t.sub?"":'<span>شريط عنوان المتصفح</span>'}</div>${t.sub?choice("openLink","فتح الرابط","Enter"):choice("paste","لصق الرابط","Paste")}`,
 ()=>`<div class="fakeAddress"><bdi>${visitor}</bdi></div><div class="sampleSite"><span>أول موقع لي</span><h3>أهلًا بك في صفحتي!</h3><p>تعلّمت كيف أنشر ملفًا وأشارك رابطًا.</p></div><div class="buttons"><a class="btn primary" href="#real">جرّب على حسابك</a><a class="btn" href="#edit">الدرس التالي</a></div><button class="plain" id="redoPublish">إعادة التجربة</button>`
 ];
 $("where").textContent=next===8?"اكتمل التدريب":`الخطوة ${next+1} من 8`;
 $("stations").innerHTML=phases.slice(0,8).map((_,i)=>`<span class="${i<next?"passed":i===next?"here":""}"></span>`).join("");
 $("prevStep").disabled=next===0;
 const label=next===0?"github.com/new":next===7?"معاينة الزائر":next>5?"معاينة محلية":"your-name / "+t.name+(next===4||next===5?" / Pages":"");
 stage.innerHTML=`<div class="coach"><h2 tabindex="-1" id="taskTitle"><span aria-hidden="true">${icon(stepsIcons[next])}</span> ${title}</h2><p>${tip}</p><details><summary>${why}</summary><p>${explain}</p></details></div><div class="box mock"><div class="mockbar"><span aria-hidden="true"></span><bdi>${label}</bdi></div><div class="screen">${panels[next]()}<p id="coachError" role="alert" class="error"></p></div></div>`;
 const warn=(clipId,text)=>{$("coachError").dataset.narrate=clipId;$("coachError").textContent=text;$("coachError").scrollIntoView({block:"nearest"});};
 const bind=(id,action)=>{if($(id))$(id).onclick=action;};
 const sub=n=>{t.sub=n;simulate(t.at,false);const el=stage.querySelector(".screen button.primary")||stage.querySelector(".screen input,.screen button");el?.focus({preventScroll:true});el?.scrollIntoView({block:"nearest"});};
 bind("createRepo",()=>{
  const name=$("repoName").value.trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,31}$/.test(name))return warn("repoNameTip","اختر اسمًا بسيطًا من حروف إنجليزية وأرقام وشرطات، مثل my-site. اترك المسافات خارج الاسم.");
  if(stage.querySelector('input[name="visibility"]:checked').value!=="public")return warn("publicOnly","الخاص مناسب لمعلوماتك الشخصية. لهذه التجربة المجانية اختر عامًّا لمشروع المثال فقط.");
  t.name=name;simulate(1);
 });
 bind("startUpload",()=>sub(1));bind("pickFiles",()=>sub(2));
 bind("openFiles",()=>{
  t.pick=[...stage.querySelectorAll("input:checked")].map(el=>Number(el.value));
  if(t.pick.includes(2))return warn("privateFile","توقّف. الملاحظات الشخصية ستصبح متاحة للجميع. أزل علامة الاختيار بجوار private-notes.txt.");
  if(t.pick.includes(3))return warn("zipFile","أزل اختيار website.zip. الملف المضغوط يحتاج إلى فكّه أولًا، وقد جهّزنا محتوياته لك.");
  if(!t.pick.includes(0))return warn("indexFile","اختر index.html حتى يجد المتصفح صفحة البداية.");
  if(!t.pick.includes(1))return warn("cssFile","أضف style.css أيضًا حتى تظهر ألوان الصفحة في هذا المثال.");
  simulate(2);
 });
 if($("commitNote"))$("commitNote").value=t.summary;
 bind("commitFiles",()=>{
  const note=$("commitNote").value.trim();
  if(!note)return warn("saveNote","اكتب وصفًا قصيرًا لتتذكر سبب الحفظ، مثل إضافة أول صفحة.");
  t.summary=note;simulate(3);
 });
 if($("noteText"))$("noteText").textContent=t.summary;
 bind("showCode",()=>sub(0));bind("settings",()=>sub(1));bind("pages",()=>simulate(4));
 if(next===4)for(const field of ["mode","ref","folder"]){
  $(field).value=t[field];$(field).onchange=()=>{t[field]=$(field).value;$("coachError").textContent="";};
 }
 bind("savePages",()=>{
  if(t.mode!=="branch")return warn("pageSource","اختر Deploy from a branch. خيار Actions يحتاج إعدادًا آخر لا نحتاجه لملف جاهز.");
  if(t.ref!=="main")return warn("pageBranch","None تعني أنك لم تحدّد فرعًا بعد. اختر main حيث حفظت الملفين.");
  if(t.folder!=="root")return warn("pageRoot","لا يوجد مجلد docs في مثالنا. اختر /(root) لأن الملفين في المستوى الأول.");
  simulate(5);
 });
 bind("buildStatus",()=>sub(1));bind("visit",()=>simulate(6));
 bind("codeURL",()=>warn("badLink","هذا عنوان المستودع. سيشاهد صديقك قائمة الملفات. اختر العنوان الذي يحتوي على github.io لعرض الموقع."));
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
 Object.assign(training,{at:0,name:"my-site",pick:[],summary:"إضافة أول صفحة",sub:0,mode:"branch",folder:"root",ref:"none"});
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
$("sample").onclick=()=>download("index.html",'<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>أول موقع لي</title><style>body{min-height:100vh;display:grid;place-items:center;background:#f4f6fc;color:#192e59;font:18px/1.9 Tahoma,Arial;margin:0}main{max-width:30rem;padding:2rem;margin:1rem;border:1px solid #c8d6f4;border-top:8px solid #3856bf;background:white;border-radius:22px}span{color:#405bc4}</style><main><span>أول موقع لي</span><h1>أهلًا بك في صفحتي!</h1><p>تعلّمت كيف أنشر ملفًا وأشارك رابطًا.</p></main></html>',"text/html");
simulate(0,false);

route();

// The single-file edition needs no registration and can open directly from disk.
if(location.protocol==="https:"||location.protocol==="http:"){
 const manifest=document.createElement("link");
 manifest.rel="manifest";manifest.href="./manifest.webmanifest";document.head.append(manifest);
 if("serviceWorker" in navigator)navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"}).catch(()=>{});
}
