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
 ["publish","route","Publish your first website","Create a repository, copy your link and test it.","Pages","Practice publishing in a simulation. Learn why each step matters without giving us access to your account or files."],
 ["edit","edit","Save your first edit","Edit a goal, compare versions and write a commit message.","Commit","A commit saves a change with a message explaining why you made it. Try it in the practice notebook on this page."],
 ["markdown","markdown","Format your notebook","Type a heading and a task for an instant preview.","Markdown","Turn plain text into a task list with Markdown. Check off a task to finish the exercise."],
 ["branch","branch","Try a branch and merge it","Follow an edit from a separate branch to the main one.","Branch","Change a title on a separate branch. Review the difference, then merge and see when the main branch changes."],
 ["lab","code","Make a hobby card","Customize a page in English and download it.","HTML","See how a title, a description and a color become a single HTML file that works offline."],
 ["quiz","quiz","Test your knowledge","9 realistic situations with answers explained.","","Answer 9 short questions. Your answers will help us suggest lessons to revisit."]
];
const lesson=id=>lessons.find(item=>item[0]===id);
const key="start-here-ar.v1";
const state={done:[],missed:[],score:null,theme:null};
const media=matchMedia("(prefers-color-scheme: dark)");
const localWarning="Storage unavailable. Progress will be lost when you close the page.";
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
 $("theme").setAttribute("aria-label",dark?"Use light mode":"Use dark mode");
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
 $("resume").innerHTML=(left.length===lessons.length&&!currentLesson?"Try publishing":left.length?"Keep learning":"Retake quiz")+icon("arrow");
 
 $("lessons").innerHTML=lessons.map(([id,,title,sub,term],idx)=>{
  const done=state.done.includes(id);
  return `<li class="${done?"done":first[0]===id?"current":""}"><span class="num">${done?icon("check")+'<span class="sr">Complete</span>':num(idx+1)}</span><a class="lesson" href="#${id}">${icon(lessonSymbols[id])}<span><b>${title}</b><small>${sub}</small></span><bdi class="meta">${term|| (state.score===null?"":num(state.score)+" / 9")}</bdi>${icon("next")}</a></li>`;
 }).join("");
 $("count").textContent=num(state.done.length)+" of 6 complete";
 $("segments").innerHTML=lessons.map(([id])=>state.done.includes(id)?'<span class="passed"></span>':'<span></span>').join("");
 const review=state.missed.length>0;
 $("insight").textContent=review?`You scored ${num(state.score)} out of 9. Review “${recommended[2]}” then try the quiz again.`:left.length===lessons.length&&recommended[0]==="publish"?"Start with a mock account and 2 sample files. By the end, you will know which link to share with a friend.":left.length?recommended[5]:"You finished the course and got every answer right. Try making a card of your own.";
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
 journey:["From idea to live app","Try the example here or follow along in your own accounts. This guide never sends your text or publishes on your behalf."],
 ai:["Learn to use AI tools","Pick a tool, write a clear prompt and test what you learned."],
 build:["Build your own assistant","Name your assistant, teach it with your examples, then test and download it."],
 budget:["How much will your app cost?","Start with the free example, then adjust the numbers to estimate your costs."],
 platform:["Where will your app run?","Choose a device to see how to build and publish."]
};
for(const [id,,title,,,description] of [...lessons,...Object.entries(workshops).map(([key,[name,detail]])=>[key,null,name,null,null,detail]),["real",null,"Publish from your account",null,null,"Use a new project with files anyone can see. Download the example if you need a page to start with."],["guide",null,"GitHub guide",null,null,"Search for a button name or describe a problem. Each answer includes a practice exercise."]]){
 $(id).insertAdjacentHTML("afterbegin",`<div class="subhead">
 <div class="between"><a class="crumb" href="#home">${icon("arrow")} Back to course</a>
 <button class="shareLesson" data-share="${id}">${icon("link")} Copy ${id==="publish"||id==="journey"?"step":"lesson"} link</button></div>
 <div class="shareResult" role="status"></div>
 <h1 tabindex="-1"><span aria-hidden="true">${icon(lessonSymbols[id])}</span> ${title}</h1><p>${description}</p></div>`);
 if(workshops[id])$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail tracks" role="navigation" aria-label="App workshops">${["ai","build","platform","budget"].map((to,i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["Tools","Assistant","Platform","Costs"][i]}</a>`).join("")}</div>`);
 if(lesson(id))$(id).insertAdjacentHTML("beforeend",`<div class="lessonTrail" role="navigation" aria-label="Course lessons">${lessons.map(([to],i)=>`<a href="#${to}" ${to===id?'aria-current="page"':''}><span aria-hidden="true">${icon(lessonSymbols[to])}</span>${["Publish","Edit","Format","Branches","Lab","Quiz"][i]}</a>`).join("")}</div>`);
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
  result.textContent="Link copied. You can share it now.";
 }catch{
  const input=document.createElement("input");
  input.readOnly=true;input.dir="ltr";input.value=url;
  input.setAttribute("aria-label","Share link");
  result.append("Copy this link to share it",input);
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
  const names={journey:"App walkthrough",guide:"Guide",real:"Publishing steps",home:"Course",ai:"AI tools",build:"Assistant workshop",budget:"Calculator",platform:"Platforms"};
  $("returnLabel").textContent="Back to "+(names[helperFrom]||"Exercise");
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
   resume.textContent="Resume exercise · "+lesson(currentLesson)[2];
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

let lastGoal="My goal goes here";
function showEditor(page){
 ["writing","comparing","committed"].forEach(id=>{$(id).hidden=id!==page;});
 $("editError").textContent="";
 if(page==="committed")$("committed").querySelector("h2").focus();
 else $(page==="writing"?"goal":"message").focus();
}
$("idea").onclick=()=>{
 if($("goal").value.trim()&&$("goal").value.trim()!==lastGoal){
  $("editError").textContent="You have unsaved text. Preview it or clear the field first.";return;
 }
 const example="I want to design a page about my hobby.";
 $("goal").value=example===lastGoal?"I will add a photo to my card.":example;
 $("editError").textContent="";$("goal").focus();
};
$("preview").onclick=()=>{
 const goal=$("goal").value.trim();
 if(!goal||goal===lastGoal){
  $("editError").textContent=goal?"This matches your saved version. Change a word and preview the difference.":"Write a goal or use the example.";return;
 }
 $("before").textContent=lastGoal;$("after").textContent=goal;showEditor("comparing");
};
$("back").onclick=()=>showEditor("writing");
$("commit").onclick=()=>{
 const summary=$("message").value.trim();
 if(!summary){$("editError").textContent="Briefly describe your change.";return;}
 if(!$("records").querySelector(".record"))$("records").replaceChildren();
 lastGoal=$("after").textContent;
 $("records").insertAdjacentHTML("afterbegin",`<div class="record"><strong>${escapeText(summary)}</strong><p>${escapeText(lastGoal)}</p></div>`);
 $("message").value="";
 $("committed").querySelector("h2").textContent="Saved version "+num($("records").children.length)+" in this exercise";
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
 }).join("")||"<p>The preview will appear as you type.</p>";
 return {heading,checked};
}
$("md").oninput=()=>{previewMD();$("mdFeedback").textContent="";$("mdNext").hidden=true;};
$("mdHint").onclick=()=>{$("mdFeedback").textContent="Try a line like ‎- [x] I read the lesson‎ under a heading that starts with # and a space.";};
$("checkMd").onclick=()=>{
 const {heading,checked}=previewMD();
 $("mdFeedback").textContent=!heading?"Start the heading with # and a space, then type the heading.":!checked?"Put x between the brackets on the task line, then add a space and the task text.":"Well done! Your heading and completed task are both visible.";
 if(heading&&checked){finish("markdown");$("mdNext").hidden=false;}
};
$("getMd").onclick=()=>{if($("md").value.trim())download("README.md",$("md").value,"text/markdown");else $("mdFeedback").textContent="Write something before downloading.";};
previewMD();
const branchSteps=[
 ["Create a branch","The new branch starts with the title from main. We will call it my-card.","Create branch my-card"],
 ["Edit the branch","Change the title on my-card and save. The original title stays the same.","Save edit"],
 ["Open a pull request","Use my-card as the source and main as the destination. Open the request to compare the versions.","Open Pull request"],
 ["Review the difference","Compare the titles. If the new one looks right, merge it into main.","Merge change"],
 ["Change merged into main","Both titles now match. Try building a real card in the lab.","Open lab"]
];
let step=0,branchName="";
const original="My little garden";
function branch(){
 const [title,desc,label]=branchSteps[step];
 $("branchTitle").dataset.stage=String(step+1);
 $("branchTitle").textContent=title;$("branchDirection").textContent=desc;
 $("branchAction").textContent=label;$("retryBranch").hidden=step===0;
 $("branchStep").textContent=num(step)+" of 4";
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
  if(!branchName||branchName===original){$("branchError").textContent="Choose a different title.";return;}
 }
 step++;branch();if(step===4)finish("branch");
 if(step===1)$("newTitle").focus();else $("branchTitle").focus();
};
$("retryBranch").onclick=()=>{step=0;$("newTitle").value="";branch();$("branchTitle").focus();};
branch();
const tones=[["Indigo","#405bc4"],["Blue","#2862ac"],["Copper","#994223"],["Burgundy","#95244a"],["Navy","#27344c"]];
let tone=tones[0][1];
const originalBody=$("cardText").value;
function updateCard(){
 const name=$("cardName").value.trim(),body=$("cardText").value.trim();
 $("cardHeading").textContent=name||"Card title";$("cardBody").textContent=body||"Describe your hobby";
 $("card").style.setProperty("--tone",tone);
 $("source").textContent=`<!doctype html>
<html lang="en" dir="ltr">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escapeText(name)}</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;background:#f4f6fc;color:#182849;font:1.16rem/1.85 Tahoma,sans-serif}
main{background:white;width:min(88%,32rem);box-sizing:border-box;border-radius:20px;padding:2rem;border-top:9px solid ${tone};overflow-wrap:anywhere}
b{color:${tone}}p{white-space:pre-wrap;color:#465776}
</style>
<main>
  <b>My hobby</b>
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
 $("viewSource").textContent=$("source").hidden?"Show code":"Hide code";
 $("viewSource").setAttribute("aria-expanded",String(!$("source").hidden));
};
$("cardName").oninput=$("cardText").oninput=updateCard;
$("download").onclick=()=>{
 if(!$("cardName").value.trim()||!$("cardText").value.trim()){$("labTip").textContent="Add a title and description before downloading.";return;}
 updateCard();download("index.html",$("source").textContent,"text/html");
 if($("cardName").value.trim()===original&&$("cardText").value.trim()===originalBody&&tone===tones[0][1]){
  $("labTip").textContent="You requested the sample. Change the title, description or color and download again to finish the exercise.";return;
 }
 finish("lab");$("labTip").textContent="Open index.html in Downloads. If the browser added a number, rename the file to index.html before publishing."; $("labNext").hidden=false;
};
paintTones();updateCard();
const questions=[
 ["publish","Which file belongs at the top level to display the page from this exercise?",["website.zip","index.html","private-notes.txt"],1,"The browser opens index.html in our example. Unzip archives before uploading and leave out personal notes."],
 ["publish","Your site files are at the top level of main. Which Pages folder do you choose?",["/(root)","/docs","/images"],0,"The root is where you put the home page. Choose docs only when it contains your site files."],
 ["publish","Where do you get the link to share with visitors?",["Copy the file editing link","Copy the repository link","Select Visit site in Pages and copy the address"],2,"The site link shows the finished page. Open it in a private window to check what visitors see."],
 ["edit","You edited a sentence. How do you save it with a description in the history?",["Preview","Commit changes","History"],1,"Preview shows the result. History shows earlier versions. Commit changes saves a version with your message."],
 ["markdown","Which Markdown line shows a completed task?",["- [x] I read the lesson","- [ ] I read the lesson","# I read the lesson"],0,"An x in brackets marks a task complete. A # followed by a space creates a heading."],
 ["branch","You saved a new title on my-card. Why does main still show the old one?",["You need to delete main","You have not restarted your device","The edit is on a separate branch"],2,"Your change stays on the test branch until you merge it into the main branch."],
 ["branch","How can you review the difference before merging?",["Open a Pull request","Download a ZIP","Create another repository"],0,"A pull request shows how the source and destination differ so you can review changes before accepting them."],
 ["lab","Which tag changes the main heading on the card?",["<p>","<h1>","<title>"],1,"h1 shows a heading on the page, p marks a paragraph and title appears in the browser tab."],
 ["edit","You found an API key in a sample you want to publish. What should you do?",["Hide it in a comment","Rename the file","Remove it and check the files and history before publishing"],2,"Keep secrets out of public code. If a key was exposed, revoke and replace it through the provider."]
];
let round=[],results=[],pos=0;
function startTest(indexes=questions.map((_,i)=>i)){
 round=indexes.slice();results=[];pos=0;drawQuestion();
}
function drawQuestion(){
 const [target,text,options,right,why]=questions[round[pos]];
 $("test").dataset.question=String(round[pos]+1);
 $("test").innerHTML=`<p>Question ${num(pos+1)} of ${num(round.length)}</p><progress aria-label="Questions answered" max="${round.length}" value="${pos}"></progress><h2 tabindex="-1">${text}</h2>${options.map(a=>`<button class="option"><bdi>${escapeText(a)}</bdi></button>`).join("")}<div role="status" id="feedback"></div><button id="next" hidden class="primary">${pos===round.length-1?"See results":"Next question"}</button>`;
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
   $("feedback").textContent=(i===right?"Correct. ":"The correct answer is "+options[right]+". ")+why;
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
 $("test").innerHTML=`<h2 tabindex="-1">${mistakes.length?"Review results":"Well done! You got them all right"}</h2><p>You got ${num(round.length-mistakes.length)} of ${num(round.length)} right this round.</p>${errors.length?"<p>Based on your answers, revisit these lessons.</p>":""}${errors.map(id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`).join("")}<div class="buttons">${errors.length?'<button class="primary" id="retry">Retry missed questions</button>':'<a class="btn primary" href="#home">See your progress</a>'}<button id="restart">Restart full quiz</button></div>`;
 if($("retry"))$("retry").onclick=()=>{startTest(mistakes.map(m=>m.index));$("test").querySelector("h2").focus();};
 $("restart").onclick=()=>{startTest();$("test").querySelector("h2").focus();};
}
startTest();
const topics=[
 ["How do I turn an idea into an app?","Idea to app","idea prompt project start design build app from scratch application link beginner","Describe who will use it and what they need to do. Ask ChatGPT for a short plan. Review it, then ask Codex to build and test an index.html file. The walkthrough takes you from a working example to publishing your own file.","journey"],
 ["How do I build my own assistant?","Assistant","assistant smart artificial intelligence robot bot make create build train chatbot","Start with a question and answer you know. Add a second example. Reword the question using some of the same words. Try an unrelated question to see the limits.","build"],
 ["How do ChatGPT and Codex differ?","Codex","codex chat gpt chatgpt coding programming conversation difference","Ask ChatGPT to explain your idea or suggest code. If Codex has access to your project and the right permissions, it can edit files and run tests. Review the results in both cases.","ai"],
 ["How do I ask Claude a question?","Claude","claude anthropic question summarize summary prompt","Describe the goal, audience and format. Ask for a 3-point summary of a public text and compare it with the original.","ai"],
 ["How much will my app cost?","Costs","subscription subscriptions cost free price prices money budget fees","Add up setup, running and publishing costs. If your app uses an AI API, estimate its usage separately from your chat subscription.","budget"],
 ["Should I start with a website or a mobile app?","Platforms","android iphone computer desktop applications web apps mobile phone platform","Test a web link on a phone and computer. If you need an app store or a device feature, check platform requirements before choosing how to build.","platform"],
 ["Where is my site link?","Visit site","copy find get website site link share visitors github io address link url","Open Settings in your repository and select Pages. After deployment, choose Visit site and copy the browser address. Test the link in a private window.","publish"],
 ["Why do I see a 404 error?","404","404 broken pages publish open missing blank page error link","Check the latest deployment in Actions. Make sure index.html is in your chosen folder with exactly that capitalization. Deployment can take up to 10 minutes. Open the link from Pages.","publish"],
 ["How do uploading and publishing differ?","Upload / Publish","upload publish uploaded unpublished difference files","Uploading adds files to a repository once you commit. Publishing makes the page available at a web address. In this example, turn on GitHub Pages after committing.","publish"],
 ["How do I save changes?","Commit","modify write save pencil commit changes edit message version","Open the file and click the pencil. Edit the text, check Preview, then choose Commit changes and describe the edit. Check the branch before confirming.","edit"],
 ["Why has main stayed the same?","Branch","unchanged saved missing edit disappeared where branch branch main","Check the branch name above the files and open History. A change on another branch reaches main only after a merge. Upload any edits made only on your device.","branch"],
 ["How do I publish my page?","GitHub Pages","hosting website publish link deploy page pages public public","Put only public files in a separate folder. Name your home page index.html and upload the files to a public repository. In Settings, open Pages and choose Deploy from a branch. Select main and ‎/(root)‎ then click Save. Once deployment succeeds, open the link in Pages. Keep private files out of your site.","publish"],
 ["How do I create a branch?","Create branch","create new branch separate version copy create branch","On the Code tab, select the main branch name above the files. Type a new name such as my-card and click Create branch. Check that the new name appears before editing.","branch"],
 ["What is a repository?","Repository","repo repository repository repositories repo project folder file new create","A repository holds one project’s files and change history. Choose New repository to practice. Use Private for personal files and add a README to explain the project.","edit"],
 ["How does cloning differ from downloading?","Clone","clone download copy zip clone computer device","Download ZIP gives you a snapshot of the files. Clone creates a working copy with Git history and a link to the remote repository so you can fetch updates later.","edit"],
 ["How do I upload a file?","Upload files","upload files add file device upload files add","On the Code tab, choose Add file, then Upload files. Select a file, check its name and branch, and describe it before clicking Commit changes. Keep personal files out of public projects.","publish"],
 ["How do I report a problem?","Issue","problem failure suggestion report error bug issue","If Issues is available, choose New issue. Add a title, steps, expected result and what actually happened. Remove private data from images and text before sending.","edit"],
 ["How do I style my hobby card?","CSS","css design color colors style card format","Edit the title and description and pick a color circle. Select Show code to see how the CSS changes. Download the card and open it on your device.","lab"],
 ["How do I merge 2 branches?","Pull request","merge pull request compare branches compare base pr","Open Pull requests, then New pull request. Set base to the target branch and compare to the branch with your changes. Review the differences before creating the request. Merge only if everything looks right.","branch"],
 ["How do I recover older text?","History","recover restore old deleted mistake undo revert history","Open the file and click History. Find the sentence in an earlier version, then copy it into the latest version as a new edit. Compare before saving to preserve later work.","edit"],
 ["How do I write a heading or a list?","Markdown","markdown md readme markdown heading title list task format checkbox tasks","Type # then a space and the heading. Start each list item with a dash and a space. Use ‎- [ ]‎ for a new task or ‎- [x]‎ for a completed task.","markdown"],
 ["Why do I see code instead of the page?","HTML","source code html page card open browser download download zip","GitHub displays the source. Click Download raw file to save the HTML file and open it in your browser. If you downloaded a ZIP, extract it first.","lab"],
 ["How do Git and GitHub differ?","Git","git github git github difference definition start","Git tracks project versions and changes. GitHub hosts repositories for collaboration and review in your browser. Try one edit without installing anything.","edit"],
 ["How do I protect my privacy?","Private","private secret password security keys data account protect api","Keep passwords and keys out of your files and commit history. Review what you publish in public repositories. If you expose a key, revoke and replace it immediately through the provider.","edit"],
 ["What if changes conflict?","Conflict","conflict conflict merge branches different changes","If 2 people edit the same lines, merging can pause. Compare both versions and agree on the right text with the other author. Review and test the result before merging.","branch"],
 ["How do I fix mistranslated words?","Original","translation language letters reversed chrome browser","If Chrome translates a file name, select the translate icon next to the address. Choose the original language to read the name as written.","markdown"]
];
function normal(s){
 return s.toLocaleLowerCase("en").normalize("NFKC").replace(/[\u064B-\u065Fـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").replace(/[^a-z0-9à-ÿçğıöşü]+/g," ").trim();
}
function rank(input){
 const query=normal(input);
 if(!input.trim())return topics;
 if(!query)return [];
 const words=[...new Set(query.split(" ").map(v=>v.replace(/^ال/,"")).filter(v=>v.length>1&&!["what","how","on","of","it","in","is","about","the","did","do","not","with","to","want","why"].includes(v)))];
 return topics.map(t=>{
  const title=normal(t[0]+" "+t[1]),tags=normal(t[2]);
  const score=(title===query?30:0)+(tags.includes(query)&&query.includes(" ")?12:0)+words.reduce((n,w)=>n+(title.includes(w)?5:tags.split(" ").includes(w)?3:tags.includes(w)?1:0),0);
  return {t,score};
 }).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).map(x=>x.t);
}
const linkTo=id=>`<a class="go" href="#${id}">${(lesson(id)?.[2]||workshops[id][0])} ${icon("arrow")}</a>`;
function glossary(){
 const list=rank($("search").value);
 $("matches").textContent=list.length?"Results found "+num(list.length):"No matches. Try branch, save or HTML.";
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
// Practice publishing locally. All files and names shown here are examples.
const phases=[
 ["Create a home for your site","A GitHub repository stores files and their history. Enter a short name or use the suggested one.","Why choose Public?","Our sample page contains no private data. GitHub Pages requires a public repository on the free plan. Keep your personal projects private during this exercise."],
 ["Choose your site files","Open the upload tool. Select the home page and its stylesheet from the sample folder.","Which files do I need?","The browser reads index.html to show the page and style.css for its colors. One file is enough if it includes the styles. If the repository already has files, choose Add file and then Upload files."],
 ["Save the first version","Review both files, briefly describe the upload and save.","What is a commit?","A commit records your changes with a description in the project history. You still need to enable publishing to get a link for visitors."],
 ["Open site settings","Check that both files appear in the repository. Open the project settings and select Pages.","Where are the settings?","Look for Settings at the top of your repository. On a small screen, check the three-dot menu. Choose Pages from the sidebar."],
 ["Choose what to publish","Choose Deploy from a branch, select main and the root folder, then click Save.","What are a branch and the root folder?","A branch is a working version of your project. Our main branch is called main. The root folder /(root) is the first level you see before opening any subfolders."],
 ["Check deployment","Your settings are saved. On GitHub, wait for deployment to finish, then open the visitor page.","What if it takes a while?","Deployment can take up to 10 minutes. Check Actions. A yellow circle means work is in progress. A check mark means success. Open the run details if you see an error."],
 ["Choose the visitor link","A friend wants to see your finished page. Pick the address you would send.","How do I tell the links apart?","Here github.com shows the project files and github.io shows the site. In your own project, choose Visit site and copy the address that opens. It might use a custom domain."],
 ["Test before sharing","Click Paste in the practice address bar. Open the link here to check that visitors can see the card.","Why use a private window?","As the owner, you might see private files. Open the link in a private window without signing in to check what visitors see."],
 ["You reached the visitor page","You see the finished site. Now you know which address to share and how to test it first.","How do I update a published site?","Edit your home page and commit to the published branch. After deployment, refresh the same link. You can keep using the same repository."]
];
const training={at:0,name:"my-site",pick:[],summary:"Add home page",sub:0,mode:"branch",folder:"root",ref:"none"};
const samples=[["index.html","Home page"],["style.css","Page styles"],["private-notes.txt","Personal notes"],["website.zip","ZIP archive"]];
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
 ()=>`<h3>New repository</h3>
 <label for="repoName">Repository name</label>
 <input id="repoName" dir="ltr" maxlength="32" autocomplete="off" spellcheck="false" value="${t.name}">
 <fieldset><legend>Who can see the files?</legend><div class="radioLine"><label><input type="radio" name="visibility" value="public" checked>Public</label><label><input type="radio" name="visibility" value="private">Private</label></div></fieldset>
 ${choice("createRepo","Create repository")}`,
 ()=>t.sub===0?`<div class="empty">${icon("download")}<h3>Your empty repository is ready</h3><p>In Quick setup, choose uploading an existing file.</p>${choice("startUpload","uploading an existing file")}</div>`:t.sub===1?`<div class="empty">${icon("download")}<h3>Add files</h3><p>This opens a practice folder inside the exercise.</p>${choice("pickFiles","choose your files")}</div>`:`<h3>Sample site folder</h3><div class="picker">${samples.map(([name,info],i)=>`<label><input type="checkbox" value="${i}" ${t.pick.includes(i)?"checked":""}><bdi>${name}</bdi><small>${info}</small></label>`).join("")}</div>${choice("openFiles","Open")}`,
 ()=>`<h3>2 files ready to save</h3>${fileList}<label for="commitNote">Commit message</label><input id="commitNote" maxlength="80" placeholder="Add home page"><p class="note">This saves the change to <bdi>main</bdi>.</p>${choice("commitFiles","Commit changes","Commit changes")}`,
 ()=>`<div class="mocktabs"><button id="showCode" aria-pressed="${!t.sub}">Code</button><button id="settings" aria-pressed="${!!t.sub}">Settings</button></div>${t.sub?`<h3>Repository settings</h3><p>Pages turns your site files into a web page that visitors can open with a link.</p>${choice("pages","Pages","Pages")}`:`<p><bdi>main</bdi> · <span id="noteText"></span></p>${fileList}`}`,
 ()=>`<h3>Build and deployment</h3>
 <label for="mode">Source</label>
 <select id="mode" dir="ltr"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>Branch<select id="ref" dir="ltr"><option value="none">None</option><option value="main">main</option></select></label><label>Folder<select id="folder" dir="ltr"><option value="root">/(root)</option><option value="docs">/docs</option></select></label></div>${choice("savePages","Save","Save")}`,
 ()=>t.sub===0?`<h3>GitHub Pages</h3><div class="stateLine waiting">${icon("clock")} Waiting for deployment</div><p>We shortened the wait for this exercise. Check the result now.</p>${choice("buildStatus","Check status")}`:`<h3>GitHub Pages</h3><div class="stateLine">${icon("check")} Practice deployment complete</div><code class="url">${visitor}</code>${choice("visit","Visit site","Visit site")}`,
 ()=>`<h3>Which link will you copy?</h3><button id="codeURL" class="address"><bdi>${repository}</bdi><span>Copy</span></button><button id="siteURL" class="address"><bdi>${visitor}</bdi><span>Copy</span></button><p class="note">Both links are examples. Copying here only affects the simulation and leaves your clipboard untouched.</p>`,
 ()=>`<h3>Visitor experience</h3><div class="fakeAddress"><bdi>${t.sub?visitor:""}</bdi>${t.sub?"":'<span>Browser address bar</span>'}</div>${t.sub?choice("openLink","Open link","Enter"):choice("paste","Paste")}`,
 ()=>`<div class="fakeAddress"><bdi>${visitor}</bdi></div><div class="sampleSite"><span>My first site</span><h3>Welcome to my page!</h3><p>I learned to publish a file and share a link.</p></div><div class="buttons"><a class="btn primary" href="#real">Use your own account</a><a class="btn" href="#edit">Next lesson</a></div><button class="plain" id="redoPublish">Try again</button>`
 ];
 $("where").textContent=next===8?"Exercise complete":`Step ${next+1} of 8`;
 $("stations").innerHTML=phases.slice(0,8).map((_,i)=>`<span class="${i<next?"passed":i===next?"here":""}"></span>`).join("");
 $("prevStep").disabled=next===0;
 const label=next===0?"github.com/new":next===7?"Visitor preview":next>5?"Local preview":"your-name / "+t.name+(next===4||next===5?" / Pages":"");
 stage.innerHTML=`<div class="coach"><h2 tabindex="-1" id="taskTitle"><span aria-hidden="true">${icon(stepsIcons[next])}</span> ${title}</h2><p>${tip}</p><details><summary>${why}</summary><p>${explain}</p></details></div><div class="box mock"><div class="mockbar"><span aria-hidden="true"></span><bdi>${label}</bdi></div><div class="screen">${panels[next]()}<p id="coachError" role="alert" class="error"></p></div></div>`;
 const warn=(clipId,text)=>{$("coachError").dataset.narrate=clipId;$("coachError").textContent=text;$("coachError").scrollIntoView({block:"nearest"});};
 const bind=(id,action)=>{if($(id))$(id).onclick=action;};
 const sub=n=>{t.sub=n;simulate(t.at,false);const el=stage.querySelector(".screen button.primary")||stage.querySelector(".screen input,.screen button");el?.focus({preventScroll:true});el?.scrollIntoView({block:"nearest"});};
 bind("createRepo",()=>{
  const name=$("repoName").value.trim();
  if(!/^[a-zA-Z0-9][a-zA-Z0-9-]{0,31}$/.test(name))return warn("repoNameTip","Choose a simple name like my-site. Use English letters, digits and hyphens without spaces.");
  if(stage.querySelector('input[name="visibility"]:checked').value!=="public")return warn("publicOnly","Use Private for personal material. Choose Public only for this free sample project.");
  t.name=name;simulate(1);
 });
 bind("startUpload",()=>sub(1));bind("pickFiles",()=>sub(2));
 bind("openFiles",()=>{
  t.pick=[...stage.querySelectorAll("input:checked")].map(el=>Number(el.value));
  if(t.pick.includes(2))return warn("privateFile","Stop. Your personal notes would be visible to everyone. Uncheck private-notes.txt.");
  if(t.pick.includes(3))return warn("zipFile","Uncheck website.zip. You need to extract archives first. The files are already available here.");
  if(!t.pick.includes(0))return warn("indexFile","Select index.html so the browser can find the home page.");
  if(!t.pick.includes(1))return warn("cssFile","Select style.css too so the sample page shows its colors.");
  simulate(2);
 });
 if($("commitNote"))$("commitNote").value=t.summary;
 bind("commitFiles",()=>{
  const note=$("commitNote").value.trim();
  if(!note)return warn("saveNote","Describe the change briefly so you remember it later. Try Add home page.");
  t.summary=note;simulate(3);
 });
 if($("noteText"))$("noteText").textContent=t.summary;
 bind("showCode",()=>sub(0));bind("settings",()=>sub(1));bind("pages",()=>simulate(4));
 if(next===4)for(const field of ["mode","ref","folder"]){
  $(field).value=t[field];$(field).onchange=()=>{t[field]=$(field).value;$("coachError").textContent="";};
 }
 bind("savePages",()=>{
  if(t.mode!=="branch")return warn("pageSource","Select Deploy from a branch. Actions requires extra setup that this example does not need.");
  if(t.ref!=="main")return warn("pageBranch","None means no branch is selected. Choose main where you saved both files.");
  if(t.folder!=="root")return warn("pageRoot","This example has no docs folder. Choose /(root) because both files are at the top level.");
  simulate(5);
 });
 bind("buildStatus",()=>sub(1));bind("visit",()=>simulate(6));
 bind("codeURL",()=>warn("badLink","That is the repository address. Your friend would see a list of files. Choose the github.io address to show your site."));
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
 Object.assign(training,{at:0,name:"my-site",pick:[],summary:"Add home page",sub:0,mode:"branch",folder:"root",ref:"none"});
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
$("sample").onclick=()=>download("index.html",'<!doctype html><html lang="en" dir="ltr"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My first site</title><style>body{min-height:100vh;display:grid;place-items:center;background:#f4f6fc;color:#192e59;font:18px/1.9 Tahoma,Arial;margin:0}main{max-width:30rem;padding:2rem;margin:1rem;border:1px solid #c8d6f4;border-top:8px solid #3856bf;background:white;border-radius:22px}span{color:#405bc4}</style><main><span>My first site</span><h1>Welcome to my page!</h1><p>I learned to publish a file and share a link.</p></main></html>',"text/html");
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
      id:"lab", symbol:"code", tag:"Page lab", title:"Make a card for your hobby",
      detail:"Type a title and choose a color. Preview your card, download it and open it in your browser.",
      action:"Make my card", more:"real", link:"How to publish",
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
      id:"branch", symbol:"branch", tag:"Try branches", title:"Try your idea on a branch",
      detail:"A branch lets you make changes safely. Edit the page title and compare both versions before merging.",
      action:"Try a branch", more:"guide", link:"Glossary",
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
      id:"build",symbol:"spark",tag:"AI workshop",title:"Build your first assistant",
      detail:"Pick a name and teach it with your own questions. Test it, then download it for offline use.",
      action:"Start building",more:"ai",link:"Explore the tools",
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
  hero.setAttribute("aria-roledescription","Slideshow");
  hero.setAttribute("aria-label","Suggested activities");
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
      <button id="slidePrev" aria-label="Previous slide">${symbol("m9 5 7 7-7 7")}</button>
      ${titles.map((title,i)=>`<button class="slidePick" data-index="${i}" aria-label="${i+1} of ${titles.length}, ${title}"><span></span></button>`).join("")}
      <button id="slideNext" aria-label="Next slide">${symbol("m15 5-7 7 7 7")}</button>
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
    play.setAttribute("aria-label",on ? "Pause slideshow" : "Play slideshow");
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
    if (!auto) status.textContent = `${active+1} of ${titles.length}, ${titles[active]}`;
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
  $("ask").setAttribute("aria-label", "Ask Mark");
  panel.querySelector("p").textContent = "I look for answers in the lessons on this device. Your question stays here and I never access your account.";
  field.placeholder = "How do I publish my site?";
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
    [publish]: "publish publishing published deploy deployment host hosting pages page githubpages free online settings",
    [upload]: "upload uploads uploaded uploading add files file folder choose select",
    [visit]: "link links address share send copy visitor visitors live url",
    Repository: "repo repository repositories project folder",
    Commit: "commit commits saved saving message save",
    Branch: "branch branches main branching", Private: "private privacy password secret credentials",
    "Pull request": "merge merging merged pull", "404": "broken unavailable blank missing",
    Markdown: "readme markdown format", History: "undo recover restore lost deleted revert"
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
  const ignore = new Set(normal("how what where who when why my do does can i to the an a me from for is at in on it or and then after find this please want need should").split(" "));
  const words = text => [...new Set(normal(text).split(" ").map(w => w.replace(/^the(?: )|^an(?: )/, ""))
    .filter(w => w.length > 1 && !ignore.has(w)))];
  const index = topics.map(([title, name, tags]) => ({
    title: normal(title), name, keys: words(title + " " + name + " " + tags),
    synonyms: words(aliases[name] || "")
  }));
  function resolve(query) {
    const exact = index.find(item => item.title === query || normal(item.name) === query);
    if (exact) return exact.name;
    if (/404|cannot (open|load|connect|browse|see my site)|not working|not opening|does not work|will not load/.test(query)) return "404";
    if (/private|secret (key|token)|password|api key/.test(query)) return "Private";
    if (/has not changed|did not change|not showing|did not appear/.test(query)) return "Branch";
    if (/upload.*publish|publish.*upload/.test(query) && /difference|uploaded.*(not |never )/.test(query)) return "Upload / Publish";
    if (/uploaded.*(then|next|publish|deploy)/.test(query)) return publish;
    if (/link|address|github io|visit site|\burl\b/.test(query)) return visit;
    if (/create.*branch|new branch|create branch/.test(query)) return "Create branch";
    if (/create.*repository|new repo|make a repo/.test(query)) return "Repository";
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
        "Keep the suggested name and choose Public for this example only. Click Create repository. Your real files stay unchanged.",
        ["In the empty repository, click Upload an existing file.", "Click Choose your files to open the practice folder.",
          "Select only index.html and style.css, then click Open selected. Leave out your personal notes and the ZIP file."][sub],
        "Enter “Add first page” as the commit message. Click Commit changes to save this version.",
        sub ? "Choose Pages to open publishing settings." : "In the practice repository, click Settings next to Code.",
        "Choose Deploy from a branch, then main and‎/(root)‎, since index.html is at the top level. Click Save.",
        sub ? "The practice site is ready. Click Visit site to see the page as a visitor." : "Click Check status to see whether publishing is complete.",
        "Select the github.io address to open the site. The github.com address shows the project files.",
        sub ? "Press Enter to open the link and check that the page appears." : "Click Paste link to put the address into the practice browser.",
        "Practice complete. This link is a sample. Follow the publishing guide to get a real link you can share."
      ];
      const next = ["Private", upload, "Commit", publish, publish, "404", visit, visit, publish][at];
      return {title: "Step " + (at + 1) + " · " + title, text: hints[at], why, explanation,
        target: at === 8 ? "real" : view, suggestions: [next]};
    }
    if (view === "branch") {
      const [title, text] = branchSteps[step];
      return {title, text, target: step === 4 ? "lab" : view, suggestions: ["Create branch", "Pull request"]};
    }
    if (view === "edit") {
      const text = !$("writing").hidden ? "Write a new goal or use the example. Preview your changes before saving."
        : !$("comparing").hidden ? "Compare both texts. Explain why you made the change in the commit message, then confirm."
        : "Review the version history. You can now format your notebook.";
      return {title: lesson(view)[2], text, target: $("committed").hidden ? view : "markdown", suggestions: ["Commit", "History"]};
    }
    if (view === "real") return {title: "From practice to publishing", text: "Use a separate project containing only public files. Follow the steps here and test the visitor link.", target: view, suggestions: [upload, visit]};
    if (lesson(view)) return {title: lesson(view)[2], text: lesson(view)[5], target: view,
      suggestions: view === "lab" ? ["CSS", "HTML"] : view === "markdown" ? ["Markdown", "Commit"] : ["Repository", "Branch"]};
    const next = lesson(state.missed[0]) || lessons.find(([id]) => !state.done.includes(id));
    return next ? {title: next[2], text: next[3], target: next[0], suggestions: ["Repository", upload, publish]}
      : {title: "You completed the path", text: "Try publishing a real page with files you can share.", target: "real", suggestions: [publish, visit]};
  }

  // app.js routes the header, quick questions and submitted searches through this handler.
  window.answer = (input, focus=true) => {
    const view = helperFrom;
    const context = current(view);
    const query = normal(input);
    const guidance = !input.trim() || /^(what do i do( now)?|what should i do( now)?|where do i start|how do i start|where to start|next step|help me|where am i|next|and then|then what|what next|what is next|what can i do|what do i click)$/.test(query);
    const explain = context.why && (query === normal(context.why) || /^(why|how come|explain more)$/.test(query));
    const name = !guidance && !explain ? resolve(query) : null;
    const topic = byName.get(name);
    const {title, text, target} = topic ? {title: topic[0], text: topic[3], target: topic[4]} :
      explain ? {title: context.why, text: context.explanation, target: view} : context;
    const message = !guidance && !explain && !topic ? "<p>I found no exact answer. Here is a suggestion to keep learning.</p>" : "";
    const action = target === view ? '<a href="#'+view+'" class="go coach-return">Resume where you left off</a>' :
      target === "real" ? '<a class="go" href="#real">Real publishing steps</a>' :
      topic ? linkTo(target) : '<a class="go" href="#' + target + '">Start exercise ' + icon("arrow") + '</a>';
    const followups = (related[name] || context.suggestions).filter(key => key !== name).map(key => byName.get(key)?.[0]).filter(Boolean);
    if (topic || explain) followups.unshift("What do I do now?");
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
  const chatGuide = "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt";
  const codeGuide = "https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan";
  const tools = [
    {
      key:"chatgpt", name:"ChatGPT", symbol:"chat", title:"Explain your idea to ChatGPT",
      step:"Open a chat. Say what you want, who it is for and how you want the answer formatted. Send it. If anything is unclear, ask for a simpler explanation in the same chat.",
      url:"https://chatgpt.com/", guide:chatGuide, source:"How to write a clear prompt",
      prompt:"I am a beginner building a task app for phones. Suggest 3 key features. Explain each in one short English sentence without code.",
      example:"Type a task name to add it. Show today’s tasks in a list. Check off each task when done.",
      follow:"Explain the first feature with an example from a student’s day. Then ask if I am ready for the next step."
    },
    {
      key:"claude", name:"Claude", symbol:"markdown", title:"Organize your notes with Claude",
      step:"Claude is a chat assistant from Anthropic for people aged 18 and up. Paste your notes and describe the result you want in your language. Check its interpretation and correct any assumptions.",
      url:"https://claude.ai/", guide:"https://support.claude.com/en/articles/8114491-get-started-with-claude", source:"Getting started with Claude",
      prompt:"Sort my task app ideas into essentials and things that can wait. I want to add a task, mark it done and change the background color. Explain what can wait and why.",
      example:"Start with adding tasks and marking them done. Changing the background can wait because the app works without it.",
      follow:"Describe the first version in 2 lines. Include only the essential features."
    },
    {
      key:"codex", name:"Codex", symbol:"tools", title:"Make a change with Codex",
      step:"Sign in with your ChatGPT account. Choose a practice project you can edit. Describe the change and how to test it. Review the edited files and try it yourself.",
      url:"https://chatgpt.com/codex", guide:codeGuide, source:"Getting started with Codex",
      prompt:"Inspect this task app. Add a button beside each task to mark it done. Test that pressing it twice restores the original state. List the files you changed and any tests you could not run. Do not publish.",
      example:"Test it yourself. Add a task called Read a page and press the completion button twice. Did the task return to its original state?",
      follow:"Show me the changes and tell me how to test them on my phone before publishing."
    }
  ];
  root.innerHTML = `
    <div class="aiChooser" role="group" aria-label="Choose a tool to practice with">
      ${tools.map(t=>`<button data-tool="${t.key}" aria-controls="aiDemo"><span aria-hidden="true">${icon(t.symbol)}</span><bdi>${t.name}</bdi></button>`).join("")}
    </div>
    <div class="split">
      <article class="box" id="aiDemo">
        <h2 id="aiTitle" aria-live="polite"></h2>
        <p id="aiStep"></p>
        <a class="aiSource" id="aiGuide"></a>
        <label for="aiPrompt">Try editing this prompt</label>
        <textarea rows="4" id="aiPrompt" maxlength="1600" aria-describedby="aiPrivacy"></textarea>
        <p id="aiPrivacy">Local practice only. Your text stays on this device. Keep passwords and secrets out of prompts.</p>
        <div class="buttons">
          <button id="aiCopy" class="primary">${icon("edit")} Copy prompt</button>
          <a id="aiLaunch" class="btn"></a>
        </div>
        <p id="aiCopied" role="status"></p>
        <button id="aiTry" aria-expanded="false" aria-controls="aiReply">${icon("eye")} See a follow-up example</button>
        <div id="aiReply" class="answer" hidden></div>
      </article>
      <aside class="box">
        <h2>${icon("spark")} Which tool should I use?</h2>
        <p>Take a task app. You can plan it and ask for code explanations in <bdi>ChatGPT</bdi>, or organize your ideas with <bdi>Claude</bdi>. Both can explain ideas and help you write.</p>
        <p>For coding, try <bdi>Codex</bdi> with your project. With access and permission, it can edit files and run tests. Code in a chat reply alone does not change your app.</p>
        <div class="aiSources">${icon("book")} <a class="aiSource" href="${chatGuide}">Writing prompts</a><a class="aiSource" href="https://openai.com/codex/">Codex tasks</a><a class="aiSource" href="${tools[1].guide}">Claude features</a></div>
        <div id="aiQuiz" role="group" aria-labelledby="aiQuestion">
          <h3 id="aiQuestion">You need to fix a button in your project. Which prompt describes the change and how to test it?</h3>
          <button>Explain how buttons work.</button>
          <button>Fix the Add button in the project. Test that each press adds exactly one task.</button>
          <p id="aiFeedback" role="status"></p>
        </div>
        <a href="#journey" class="go">Turn an idea into an app ${icon("arrow")}</a>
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
    get("aiLaunch").innerHTML=`Open <bdi>${t.name}</bdi>`;
    field.value=drafts[index];
    get("aiCopied").textContent="";
    get("aiReply").hidden=true;
    get("aiTry").setAttribute("aria-expanded","false");
    get("aiReply").innerHTML=`<b>Sample response to the original prompt</b><p>${t.example}</p><b>Then ask in the same chat</b><p>${t.follow}</p>`;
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
      get("aiCopied").textContent="Write a prompt first.";
      field.focus();
      return;
    }
    const unchanged=()=>index===current && field.value.trim()===text && !root.closest("[hidden]");
    try {
      await navigator.clipboard.writeText(text);
      if (unchanged())window.markClipFeedback?.("copied","#aiCopied");
      if (unchanged()) get("aiCopied").textContent="Prompt copied. Open the tool, paste it in the message box and review before sending.";
    } catch {
      if (!unchanged()) return;
      field.focus();
      field.select();window.markClipFeedback?.("copyHelp","#aiCopied");
      get("aiCopied").textContent="Automatic copy failed. Choose Copy for the selected text.";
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
    feedback.textContent=i===1?"Exactly. You identified the button and described how to verify the fix.":"That asks for an explanation. Try the option that names the button and tells you how to check the fix.";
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
    <div class="cost-compact" aria-hidden="true">First year before commission <bdi dir="ltr" id="cost-compact"></bdi></div>
    <div class="box cost-options">
      <div class="between"><h2>${icon("route")} Choose what you need</h2><button type="button" id="cost-reset">Reset calculator</button></div>
      <p>Publish a learning project free on <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits">GitHub Pages</a> from a public repository. For an online store or paid service, use appropriate commercial hosting.</p>
      <fieldset class="picker">
        <legend>Optional developer accounts</legend>
        ${check("play", "Google Play", "$25 once")}
        ${check("apple", "Apple Developer", "$99 per year")}
      </fieldset>
      <p class="note">These are account fees. If you already paid for <a href="https://support.google.com/googleplay/android-developer/answer/6112435?hl=ar">registration with Google</a> leave it unchecked. Check the cost of <a href="https://developer.apple.com/programs/enroll/">membership with Apple</a> in your local currency.</p>

      <fieldset class="picker">
        <legend>Who uses AI?</legend>
        ${check("plus", "My ChatGPT Plus plan", "$20 per month")}
        ${check("claude", "My Claude Pro plan", "$20 per month")}
        ${check("api", "API calls from my app", "Pay per use")}
      </fieldset>
      <p class="note"><a href="https://help.openai.com/en/articles/6950777-what-is-chatgpt-plus">ChatGPT Plus</a> and <a href="https://claude.com/pricing">Claude Pro</a> are personal subscriptions. We use monthly billing for both. You can try these lessons without subscribing. Calls from your app to the OpenAI API are billed separately.</p>
      <div id="cost-usage" class="cost-inset" hidden>
        ${field("requests", "Requests per month", 10000, true)}
        <p>For each short request, assume 1000 input tokens and 200 billable output tokens, with no caching. A token is a small unit of text.</p>
        <p>At <a href="https://developers.openai.com/api/docs/pricing">standard GPT-6 Luna rates</a> one million input tokens cost $0.10, and one million output tokens cost $0.50. Actual text length varies. This example covers text only.</p>
        <strong>Estimated monthly usage cost <bdi id="cost-ai" dir="ltr"></bdi></strong>
      </div>

      <fieldset>
        <legend>Enter your quotes in US dollars</legend>
        <div class="cost-grid">
          ${field("build", "Design and development, once")}
          ${field("hosting", "Hosting and maintenance, monthly")}
          ${field("domain", "Domain and services, yearly")}
        </div>
      </fieldset>

      <div class="picker">${check("sell", "I sell subscriptions in my app", "Try an example")}</div>
      <div id="cost-sales" class="cost-inset" hidden>
        <p>These are sample figures. Adjust them to your offer and payment fees. Use one sales channel and its commission at a time.</p>
        <div class="cost-grid">
          ${field("price", "Monthly price in USD", 5)}
          ${field("count", "Subscribers", 20, true)}
          ${field("fee", "Commission %", 15)}
        </div>
        <p>Check the <a href="https://support.google.com/googleplay/android-developer/answer/112622?hl=ar">fees for Google Play</a> for your market and sales terms. <a href="https://developer.apple.com/help/app-store-connect/manage-subscriptions/offer-auto-renewable-subscriptions/">Apple</a> explains how your share varies by program and subscription length.</p>
      </div>
      <p id="cost-warning" role="alert"></p>
    </div>
    <div class="cost-report">
      <section class="cost-total" aria-labelledby="cost-title">
        <h2 id="cost-title">First-year costs before sales commission</h2>
        <strong id="cost-year" dir="ltr"></strong>
        <dl>
          <div><dt>One time</dt><dd id="cost-once"></dd></div>
          <div><dt>Monthly</dt><dd id="cost-monthly"></dd></div>
          <div><dt>Yearly</dt><dd id="cost-annual"></dd></div>
          <div><dt>Next year at the same rates</dt><dd id="cost-later"></dd></div>
        </dl>
        <p>We add setup, annual fees and 12 months of operating costs. All amounts are in US dollars.</p>
      </section>
      <div class="box" id="cost-revenue" hidden>
        <h2>${icon("quiz")} First 12 months</h2>
        <dl>
          <div><dt>Gross sales</dt><dd id="cost-gross"></dd></div>
          <div><dt>Sales commission</dt><dd id="cost-commission"></dd></div>
          <div><dt>After commission</dt><dd id="cost-proceeds"></dd></div>
          <div><dt>After commission and costs</dt><dd id="cost-net"></dd></div>
        </dl>
        <p id="cost-even"></p>
        <p class="note">We assume steady subscriber numbers and operating costs all year. Adjust the API request count if usage grows. Taxes and refunds are excluded.</p>
      </div>
      <p class="note">This calculator runs locally without making a purchase. It sums only selected items and rounds to the nearest cent. Reference prices were checked on 19 December 2026. Check the official links before paying.</p>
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
      get("warning").textContent = "Check the field “" + invalid.parentElement.textContent.trim() + "”. Enter " +
        (invalid.inputMode === "numeric" ? "a whole number" : "a number with up to 2 decimal places") + " in the range 0–" + max + " using digits 0–9.";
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
      get("even").textContent = !year ? "There are no selected costs to cover." : !perCustomer ?
        "No income remains to cover costs. Check the price and commission." :
        "To cover costs you need " + Math.ceil(year / perCustomer).toLocaleString("en-US") + " subscribers paying all year.";
    }
    get("live").textContent = "First-year cost " + get("year").textContent +
      (sell ? " and net after expenses " + get("net").textContent : "");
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
  const chrome = "https://support.google.com/chrome/answer/9658361?hl=en&co=GENIE.Platform%3D";
  const routes = {
    web: {
      symbol: "globe", label: "Web", title: "One link for phone and desktop", result: "Site link",
      steps: [
        ["Train your assistant", "Open the workshop, add examples you can share and ask a new question. If the answer is useful, download the file in HTML."],
        ["Upload the page", "Name the file index.html and put it at the top level of the public repository. Anyone can read it, so check that all training examples are safe to share."],
        ["Publish and test", "Follow the publishing guide to enable GitHub Pages. Open the public link on your phone and ask a question before sharing it."]
      ],
      shortcut: "Some websites can be installed as web apps from a browser. Try it with this guide. An HTML file alone does not guarantee installation or offline access after publishing.",
      sources: [
        ["Publish a site on GitHub", "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"],
        ["Install web apps", "https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Installing"]
      ]
    },
    android: {
      symbol: "phone", label: "Android", title: "App for Google Play", result: "Package · AAB",
      steps: [
        ["Set up your tools", "Install Flutter and the Android Studio tools on your computer. Create a project and run it on an Android phone or emulator."],
        ["Build the chat screen", "Add a question field, a send button and space for the reply. Bring over the assistant logic. Test questions and typing in English on your phone."],
        ["Prepare the store release", "Set up a developer account. Sign your AAB app bundle to identify its source. Upload it to Play Console and meet the testing requirements before requesting publication."]
      ],
      shortcut: "If you only want an icon, open the site in Chrome. Look in the More menu for the option to install or add a shortcut to your home screen.",
      sources: [["Android tools", flutter + "platform-integration/android/setup"], ["Release the app", flutter + "deployment/android"], ["Install with Chrome", chrome + "Android"]]
    },
    ios: {
      symbol: "phoneAdd", label: "iPhone", title: "App for the App Store", result: "Build · iOS",
      steps: [
        ["Set up your Mac", "Install Flutter and Xcode, Apple’s app development tool. Create your project and run it in the iPhone simulator."],
        ["Test your assistant", "Build a question and answer screen and add the assistant logic. Test on an iPhone and check that the keyboard leaves the send button visible."],
        ["Submit for review", "To publish in the store, set up your Apple Developer membership and app signing. Upload your app to App Store Connect. You can test with TestFlight before submitting for review."]
      ],
      shortcut: "For a home screen icon, open the site in Safari. Tap Share, then Add to Home Screen. Turn on Open as Web App if available and tap Add.",
      sources: [["Release for iOS", flutter + "deployment/ios"], ["Add a site to your iPhone home screen", "https://support.apple.com/guide/iphone/iph42ab2f3a7/ios"]]
    },
    desktop: {
      symbol: "laptop", label: "Desktop", title: "Build a desktop app", result: "One build per system",
      steps: [
        ["Choose one system", "Start with the system you use. Flutter can build apps for Windows, macOS and Linux. Set up the tools for your system."],
        ["Design a resizable window", "Create a desktop project. Add the assistant screen and reply logic. Resize the window and try sending a question by pressing Enter."],
        ["Package the app", "Build a release and package the files for that system. Test the installation on another device running the same system. Repeat for each additional system."]
      ],
      shortcut: "To open the site in its own window, open it in Chrome and look for Install page as app in the More menu. You may also see an install button in the address bar.",
      sources: [["Build a desktop app", flutter + "platform-integration/desktop"], ["Install on desktop", chrome + "Desktop"]]
    }
  };
  const checked = new Set();
  host.innerHTML = `
    <div class="platform-choice" role="group" aria-label="Select a platform">
      ${Object.entries(routes).map(([id, route]) => `<button type="button" data-platform="${id}" aria-controls="platform-path" aria-pressed="false"><span aria-hidden="true">${icon(route.symbol)}</span>${route.label}</button>`).join("")}
    </div>
    <div id="platform-path"></div>`;
  const path = host.querySelector("#platform-path");
  const buttons = host.querySelectorAll("[data-platform]");
  function update() {
    const count = path.querySelectorAll("input:checked").length;
    path.querySelector("progress").value = count;
    path.querySelector("[role=status]").textContent = count === 3 ? "All 3 steps reviewed" : "Reviewed " + count + " of 3";
  }
  function choose(id) {
    const route = routes[id];
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.platform === id));
    path.innerHTML = `
      <section class="box" aria-labelledby="platform-name">
        <div class="between"><h2 id="platform-name">${route.title}</h2><strong class="platform-result">${route.result}</strong></div>
        <p>${id === "web" ? "A simple way to start. Visitors only need a browser to use your learning assistant." :
          'An HTML file opens in a browser. For a standalone app, we use <a href="' + flutter + 'reference/supported-platforms">Flutter</a>, a framework for multiple platforms. You will need a new project.'}</p>
        <fieldset>
          <legend>Check each step as you understand it</legend>
          ${route.steps.map(([title, text], i) => `
            <label class="platform-step"><input type="checkbox" value="${id}-${i}" ${checked.has(id + "-" + i) ? "checked" : ""}>
            <span><b>${i+1} · ${title}</b><span>${text}</span></span></label>`).join("")}
        </fieldset>
        <div class="platform-progress"><progress aria-label="Steps reviewed" max="3"></progress><span role="status"></span></div>
      </section>
      <div class="platform-side">
        <div class="platform-tip">
          <h2>${icon("spark")} ${id === "web" ? "From link to icon" : "Would a web app be enough?"}</h2>
          <p>${route.shortcut}</p>
          <a class="btn sun" href="#build">Build your assistant ${icon("arrow")}</a>
          <a class="lightlink" href="#real">Publish your HTML file</a>
        </div>
        <div class="box">
          <h2>${icon("book")} Platform resources</h2>
          ${route.sources.map(([title, url]) => `<a class="platform-ref" href="${url}">${title} ${icon("next")}</a>`).join("")}
          <a class="go" href="#budget">Estimate app costs ${icon("arrow")}</a>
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
  const words=text.normalize("NFKC").toLocaleLowerCase("en").replace(/[\u064b-\u065f‐]/g,"").replace(/[áàâ]/g,"a").replace(/é/g,"e").replace(/ó/g,"o").split(/[^a-z0-9à-ÿçğıöşü]+/);
  return [...new Set(words.map(w=>w.replace(/^the(?: )/,"")).filter(w=>w.length>1&&!["what","is","are","do","in","from","when","where","much","how","does","which","on","me","about","can","want","know","if","you","please","now"].includes(w)))];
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
  if(!best||best.score<.45)return {answer:"I do not know yet. Try words closer to the examples.",reason:"No example was close enough."};
  const other=candidates.find(item=>item.answer!==best.answer);
  if(other&&best.score-other.score<.04)return {answer:"Several answers might fit. Could you be more specific?",reason:"Two similar examples had different answers."};
  return {answer:best.answer,reason:"I chose the example “"+best.question+"” because the words matched. Similarity "+Math.round(100*best.score)+"%. This score does not guarantee a correct answer."};
 }
 const examples=[
  ["When does the club open?","Our example club opens at 9 am."],
  ["Where is the club located?","The example club is next to the library."],
  ["How much does registration cost?","Registration is free in this example."]
 ];
 const root=$("maker");
 const bot=$("helperTitle").querySelector("svg")?.outerHTML||icon("bot");
 root.innerHTML=`
 <div class="miniSteps" aria-label="Workshop progress"><span>1 Add an example</span><span>←</span><span>2 Test</span><span>←</span><span>3 Download</span></div>
 <div class="split">
 <article class="box"><h2>${icon("book")} Teach your assistant <small id="botSize"></small></h2>
 <p>Start with a fictional club or adapt the examples to your project. You write the answer to each question.</p>
 <label for="botName">Assistant name</label><input maxlength="50" id="botName" value="Club Buddy" autocomplete="off">
 <form id="teachBot" novalidate>
 <label for="botQuestion">Common question</label><input id="botQuestion" maxlength="140" placeholder="Which days do we train?" autocomplete="off">
 <label for="botReply">Correct answer</label><textarea rows="2" id="botReply" maxlength="500" placeholder="We train on Saturdays."></textarea>
 <div class="buttons"><button class="primary" id="teach">Add example</button><button type="button" id="giveExample">Try an example</button><button type="button" id="cancelEdit" hidden>Cancel</button></div>
 <p class="note" id="botHint" role="status"></p></form>
 <details id="trainingSet"><summary>Edit or delete examples</summary><div id="botRows"></div></details>
 <p class="note">Examples stay here until you refresh the page. Download a copy to keep them. Leave out secrets and personal details.</p>
 </article>
 <article class="box">
 <div class="botFace">${bot}<div><h3 id="botTitle"></h3><p>Runs on your device without a subscription</p></div></div>
 <form id="probeForm"><label for="probe">Ask a new question or pick a suggestion</label>
 <input id="probe" maxlength="200" autocomplete="off" placeholder="When does the club open in the morning?">
 <div id="queries" class="sampleButtons"></div>
 <button class="primary" id="askBot">Test the answer ${icon("arrow")}</button></form>
 <div id="reply" role="status" class="answer"><p>Ask something close to an example. Then ask about the weather.</p></div>
 <p id="reason" class="note"></p>
 <div class="buttons"><button id="downloadBot">${icon("download")} Download my assistant · HTML</button></div>
 <p id="saveHint" class="note" role="status">The file includes all your examples and works offline.</p>
 <a class="go" href="#platform">Where will my app run? ${icon("arrow")}</a>
 </article></div>
 <details class="guideRefs"><summary>${icon("brain")} How does it choose an answer?</summary>
 <p>We compare the words in your question with the words in each example. This nearest neighbor method picks the closest stored answer. If the match is weak or two different answers are nearly tied, the assistant asks for clarification. A single word can change the meaning and lead to a mistake.</p>
 <p>Try “Where is the club located?” and then “Where do we meet?” Add the second question with its answer and test again. Each new example helps your assistant recognize another way to ask.</p>
 <a href="https://scikit-learn.org/stable/modules/neighbors.html">Nearest neighbor method</a><a href="https://scikit-learn.org/stable/modules/generated/sklearn.metrics.pairwise.cosine_similarity.html">Measuring similarity</a></details>
 <details class="guideRefs"><summary>${icon("chat")} How can it write new answers?</summary>
 <p>This workshop uses the answers you wrote. To generate new text, connect your app to an existing language model. Send the question to your server, which calls the model and returns the reply. Keep the service key on the server and set usage limits.</p>
 <p>Try this prompt in a new chat using only public information.</p>
 <p class="answer">You help people at a learning club. Use only these facts. We open at 9 am and registration is free. Answer in one sentence. If you need more information, ask for it. Tell me where the club is located</p>
 <p>Check the reply. We left out the location, so the assistant should ask for it instead of guessing.</p>
 <a href="#ai">Try chat tools</a><a href="#budget">Estimate usage costs</a><a href="https://developers.openai.com/api/docs/quickstart/">Connect your app to a model</a><a href="https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety">Protect your service key</a></details>`;
 let editing=-1, revision=0, tested=-1;
 const progress=step=>root.querySelectorAll(".miniSteps span:nth-child(odd)").forEach((el,i)=>el.classList.toggle("done",i<step));
 const botName=()=>$("botName").value.trim()||"My assistant";
 $("botName").oninput=()=>{$("botTitle").textContent=botName();};
 $("botName").oninput();
 function resetForm(){
  editing=-1;
  $("botQuestion").value=$("botReply").value="";
  $("teach").textContent="Add example";$("cancelEdit").hidden=true;$("giveExample").hidden=false;
 }
 function render(){
  const rows=$("botRows"),queries=$("queries");
  rows.replaceChildren();queries.replaceChildren();
  $("botSize").textContent="Examples "+examples.length;
  const btn=(text,onclick,aria)=>{
   const b=document.createElement("button");b.type="button";b.textContent=text;b.onclick=onclick;
   if(aria)b.setAttribute("aria-label",aria);
   return b;
  };
  examples.forEach(([question,answer],i)=>{
   const row=document.createElement("div");row.className="trainingRow";
   const title=document.createElement("span");title.textContent=question;
   row.append(title,btn("Edit",()=>{
    editing=i;$("botQuestion").value=question;$("botReply").value=answer;
    $("teach").textContent="Save changes";$("giveExample").hidden=true;$("cancelEdit").hidden=false;
    $("botHint").textContent="";$("botQuestion").focus();
   },"Edit example "+(i+1)),btn("Delete",()=>{
    examples.splice(i,1);resetForm();changed("Example deleted.");
    const undo=btn("Undo",()=>{examples.splice(i,0,[question,answer]);resetForm();changed("Example restored.");});
    $("botHint").append(" ",undo);undo.focus();
   },"Delete example "+(i+1)));
   rows.append(row);
  });
  for(const [question] of examples.slice(-2).reverse()){
   queries.append(btn(question,()=>probe(question)));
  }
  queries.append(btn("How is the weather?",()=>probe("How is the weather?")));
 }
 function changed(message){
  revision++;render();progress(1);
  $("botHint").textContent=message;
  $("reply").firstElementChild.textContent="Examples changed. Test the answer again.";
  $("reason").textContent="";$("saveHint").textContent="The download includes your latest saved examples.";
 }
 $("cancelEdit").onclick=()=>{resetForm();$("botHint").textContent="";};
 $("giveExample").onclick=()=>{
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("botHint").textContent="Save your changes or clear both example fields first.";return;}
  $("botQuestion").value="Which days do we train?";$("botReply").value="We train on Saturdays.";
  $("botHint").textContent="Edit the answer and click “Add example”.";$("botReply").focus();
 };
 $("teachBot").onsubmit=e=>{
  e.preventDefault();
  const question=$("botQuestion").value.trim(),answer=$("botReply").value.trim();
  if(!tokens(question).length||!answer){$("botHint").textContent="Enter a question with a specific keyword and provide its answer.";return;}
  if(examples.some(([q],i)=>i!==editing&&tokens(q).sort().join(" ")===tokens(question).sort().join(" "))){
   $("botHint").textContent="An example already uses these keywords. Edit it in the list or add a word to distinguish this question.";return;
  }
  if(editing<0&&examples.length>=60){$("botHint").textContent="You reached 60 examples. Edit or delete one.";return;}
  examples[editing<0?examples.length:editing]=[question,answer];
  resetForm();changed("Your assistant learned the example. Try asking in a different way.");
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
  if($("botQuestion").value.trim()||$("botReply").value.trim()){$("saveHint").textContent="Save your unfinished example first.";$("botQuestion").focus();return;}
  if(!examples.length){$("saveHint").textContent="Add an example first.";return;}
  if(tested!==revision){$("saveHint").textContent="Test a question after your latest change before downloading.";$("probe").focus();return;}
  const data=JSON.stringify(examples).replace(/</g,"\\u003c");
  const name=escapeText(botName());
  const file=`<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none';style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><title>${name}</title>
  <style>*{box-sizing:border-box}body{margin:0;background:#f4f6fc;color:#1c315f;font:1.08rem/1.9 Tahoma,Arial,sans-serif}main{width:min(94%,38rem);margin:5vh auto;background:white;padding:clamp(1rem,4vw,2rem);border-radius:23px;border-top:7px solid #405bc4;overflow-wrap:anywhere}button,input{font:inherit;min-height:46px;border:1px solid #637ba5;border-radius:13px;padding:.4rem .75rem;color:inherit;background:#fff;max-width:100%}input{display:block;width:100%}button{margin:.5rem 0 0 .4rem;cursor:pointer}form button{background:#405bc4;color:white;border:none}p{background:#e4edff;padding:1rem;border-radius:14px;white-space:pre-wrap}small{display:block;margin:1rem 0}summary{cursor:pointer}</style></head>
  <body><main><h1>${name}</h1><form id="questions"><label for="q">How can I help?</label><input id="q" maxlength="200" required autocomplete="off"><button>Ask</button></form>
  <div aria-live="polite"><p id="result">I answer from examples saved on your device.</p><small id="explanation"></small></div><details><summary>Try a question</summary><div id="examples"></div></details>
  <small>Made in the MarkLearn workshop · Developed by Muhammad Kul</small></main><script>${tokens.toString()}\n${nearest.toString()}\n(${portableApp.toString()})(${data});<\/script></body></html>`;
  download("index.html",file,"text/html");progress(3);$("saveHint").dataset.exported="yes";
  $("saveHint").textContent="Open index.html from Downloads. Others can see it only when you share or publish it.";
 };
 render();
})();

// journey.js
(() => {
 "use strict";
 const root=$("course");
 const sources={
  plan:["Write a clear prompt · OpenAI","https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt"],
  start:["Start working in a folder · OpenAI","https://learn.chatgpt.com/docs/quickstart"],
  codex:["Using Codex · OpenAI","https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan"],
  store:["Browser storage · MDN","https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage"],
  upload:["Upload files · GitHub","https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository"],
  branch:["Set up the publishing source · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site"],
  pages:["Site link · GitHub","https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"]
 };
 const chapters=[
  ["Idea","idea","Describe your idea in your own words","Start with one person and one problem. Choose an example to fill the fields, then adapt it to your idea.","A sentence describing the first thing a user can do.",
   "Why start with just one feature?","“I want a great app” gives you nothing specific to test. Try “I forget my homework. I want to list assignments and check them off”. Save accounts and reminders for later.",
   "Do I need experience or an account?","All you need here is a browser. For a real project, use ChatGPT to plan, Codex to work in a folder on your computer, and a GitHub account to publish. Tools and limits vary by account.",["plan"]],
  ["Prompt","chat","Start a chat with ChatGPT","Copy the prompt. Start a new chat, paste the text into the message box and review it. Press Send. Read the reply, then come back to this lesson.","A plan for one screen with steps you can test.",
   "What makes a prompt clear?","Describe your users, their problem and the minimum they need. Specify how you want the answer and how to test it. If you are unsure about a detail, ask for the simplest option and the reason behind it.",
   "What if the reply is too complicated?","In the same chat, ask “Explain this as if it were my first project. Give me just 3 actions I can try myself. What will I see after each tap?”",["plan"]],
  ["Plan","quiz","Review the plan before coding","Read the suggested plan. You can replace it with a summary of the parts you liked in the ChatGPT reply. This text will go into your prompt for Codex.","A short checklist you can verify yourself.",
   "How do I know the plan will work?","Imagine opening the app for the first time. What do you type? What do you press? What changes? “Easy” is an opinion. “I press Add and one row appears” is something you can test.",
   "When do I need a server?","This example saves data in each user’s browser. Accounts, shared data across devices or a private AI key need a suitable backend service. Start by asking for a demo with sample data.",["plan","store"]],
  ["Build","tools","Give your plan to Codex","Create an empty folder called my-first-app on your computer. Sign in to the ChatGPT desktop app, select Codex and open that folder as a project. Paste the task and send it.","An index.html file in the folder and a report of the tests actually run.",
   "How does one file work?","HTML defines what appears on screen. CSS styles it and JavaScript makes the buttons work. You can combine them in index.html and open it in a browser without commands or extra libraries.",
   "I cannot find Codex or the file","Check your account access to Codex and your desktop app version. Confirm the open folder and review any permission requests. If you only got instructions, ask “Create the file in the open folder and tell me where it is”. You can finish this practice on your phone.",["codex","start"]],
  ["Test","test","Test before publishing","Double-click the file Codex created. Try the buttons and narrow the browser window. You can also practice here by adding an item, marking it done and deleting it.","A working app you have tested and a file ready to upload.",
   "How do I report a bug to Codex?","Describe what you did, what you expected and what happened. Try “I press Add once and get two rows. Fix the duplicate without changing the design. Test clicking and pressing Enter, then report the results”. Open the updated file and try again.",
   "Why is my list missing on another device?","The example saves your list in this browser when storage is available. It cannot sync devices. Browsers may limit storage for local files. Once published, refresh the site to test that the list stays.",["store","codex"]],
  ["Upload","up","Store your file in a repository on GitHub","A repository is a project folder with a history of changes. Create a GitHub account if needed and sign in. Make a new repository for this example and upload only index.html.","You can see index.html directly in the Code tab on the branch named main.",
   "How is uploading different from publishing?","Uploading puts your file on GitHub. Committing records a version of it. Publishing in the next step gives visitors a separate link to open your app in their browser.",
   "I already have a repository or several files","In an existing repository, choose Add file, then Upload files. Upload any other files Codex needs with their folders, or ask it to combine the demo into one file. Review each file. Keep ZIP archives, passwords and private settings out of the upload.",["upload","pages"]],
  ["Publish","rocket","Enable GitHub Pages","In your repository open Settings, then Pages. Under Build and deployment choose Deploy from a branch. Select the file location and press Save. Practice choosing the settings here.","Deployment starts in Actions. Visit site appears when it succeeds.",
   "What are a branch and a root folder?","A branch tracks a line of changes. We uploaded our file to the main branch. The root is the top level of the repository. If index.html appears there without opening any folders, it is in the root.",
   "I cannot find Pages or my branch","Open the repository settings and check that you have admin access. Commit your first file to create a branch. On the free plan, use a new public repository with no secrets. Choose the branch containing your home page even if it has another name.",["branch","pages"]],
  ["Link","link","Get your public link and test it","Go back to Settings, then Pages. Click Visit site when it appears and copy the address of the page that opens. Try it while signed out. Add an item to check that the app works.","A link that opens your app for others and stays the same when you update the files.",
   "I see a 404 error or an older version","Publishing can take up to 10 minutes. Check that Actions shows success and that index.html is lowercase in the selected source. Copy the link from Visit site and refresh after deployment.",
   "How do I update my app later?","Describe the change to Codex in the same folder. Test the updated file and upload it to the same repository with the same name and path. Commit to the publishing branch. Wait for success, then open the original link.",["pages","branch"]]
 ];
 const examples={
  tasks:["Today’s tasks","a student who forgets homework","I want to list my assignments, check off finished ones and delete them when needed.","Review the science lesson"],
  shopping:["Weekly shopping","someone planning groceries for the week","I want to list what we need, check off purchases and remove items we no longer need.","Milk"]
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
  }catch{keep=false;notice="This tab could not save your draft. Download your notes before leaving.";}
  if($("jPrivacy"))$("jPrivacy").textContent=notice|| (keep?"Draft saved in this tab. Uncheck the box to erase the saved copy.":"You might lose your text when you leave. Download it or save it in this tab.");
 };
 const clean=k=>data[k].trim();
 const userName=()=>clean("name")||"My app";
 const taskName=()=>examples[data.kind]?.[3]||examples.tasks[3];
 const idea=()=>clean("idea")||"track daily tasks and mark them done";
 const audience=()=>clean("audience")||"a beginner";
 const request=()=>`I am a beginner. My app is called “${userName()}” and I am building it for ${audience()}.
My idea in my own words
${idea()}

Help me plan the first version of a web app in English for phones and computers. I want one screen with no accounts or server. Ask one question if you need clarification.
Describe the screen and suggest 3 key actions. For each, explain what users do and what they see next. Give me a simple test and tell me what can wait. For now, give me only the plan.`;
 const defaultPlan=()=>data.kind==="custom"?`My idea
${idea()}
Design one screen for this goal. Explain the first action, the visible result and what happens if the field stays empty. Use sample data only.`:
 `A screen titled “${userName()}” with a text field, an Add button and a list.
1. I type “${taskName()}” and press Add. One item appears. Ignore blank input.
2. I check the box. The item’s appearance and completed count change. I can uncheck it.
3. I press Delete and only that item disappears.
Save the list in this browser if possible. Leave sign-in and syncing for later.`;
 const plan=()=>clean("plan")||defaultPlan();
 const build=()=>`Work only inside the open project folder. Build a web app in English called “${userName()}” for ${audience()}.
Goal
${idea()}

The plan I reviewed
${plan()}

Create one file called index.html containing HTML, CSS and JavaScript. Use left-to-right text and digits 0–9. Make buttons easy to tap. The file must open directly without installation, external services or secret keys. Ask before replacing any existing file.
If possible, test the main actions and empty input at phone and desktop widths. Report what you tested and what you could not test. Tell me where to find the file and how to open and check it myself. Do not upload or publish anything.`;
 const field=(k,id,label,extra="",rows=0)=>`<label for="${id}">${label}</label>${rows?`<textarea`:`<input type="text"`} id="${id}" data-jkey="${k}" maxlength="${maximum[k]}" autocomplete="off" ${extra}${rows?` rows="${rows}"></textarea>`:">"}`;
 const ticks=list=>`<ol class="jActions">${list.map(line=>`<li>${line}</li>`).join("")}</ol>`;
 const callout=txt=>`<p class="jTip">${txt}</p>`;
 const pad=(text,label)=>`<textarea id="jText" dir="ltr" readonly aria-label="${label}" rows="9">${escapeText(text)}</textarea>
 <div class="buttons"><button id="jCopy" class="primary">${icon("link")} ${label}</button></div><p id="jCopied" role="status" class="note"></p>`;
 const pages=[
 ()=>`<h3>Choose a starting point</h3><div class="jChoices">${[["tasks","Tasks"],["shopping","Shopping"],["custom","My idea"]].map(([k,label])=>`<button data-example="${k}" aria-pressed="${data.kind===k}">${icon({tasks:"list",shopping:"shopping",custom:"edit"}[k])}${label}</button>`).join("")}</div>
 ${field("name","jName","App name",'placeholder="For example, Today’s tasks"')}
 ${field("audience","jAudience","Who will use it?",'placeholder="For example, a student"')}
 ${field("idea","jIdea","What is the problem and what do you want to do?",'placeholder="I forget my homework. I want to list it and check off what I finish."',3)}
 <p class="note">You can edit the example. Use only information you can share.</p>`,
 ()=>`<h3>Your first message to ChatGPT</h3>${pad(request(),"Copy planning prompt")}
 <a href="https://chatgpt.com/" class="go" rel="noreferrer">Open ChatGPT in this tab ↗</a>
 ${callout("To practice without an account, use the suggested plan in the next step. This text is generated on your device.")}`,
 ()=>`<h3>What exactly will you build?</h3><p class="note">Edit this sample or replace it with your chosen parts of the reply from ChatGPT.</p>
 ${field("plan","jPlan","Plan to send to Codex","",8)}
 <div class="jQuestion"><h3>Which statement can you test?</h3><button data-choose="vague">Make the app great.</button><button data-choose="test">One tap adds exactly one item.</button><p class="note" id="jAnswer" role="status"></p></div>`,
 ()=>`<h3>Your task for Codex</h3>${pad(build(),"Copy build instructions")}
 ${callout("Check your folder after the task finishes. A reply containing code does not prove a file was created.")}
 <a class="go" rel="noreferrer" href="https://learn.chatgpt.com/docs/quickstart">Set up the desktop app ↗</a>`,
 ()=>`<h3>${data.kind==="custom"?"Practice with a separate task list":"Try the list now"}</h3>
 <p class="note">This sample runs on your device. ${data.kind==="custom"?"For your own idea, test the file created by Codex.":"Only the app name comes from your entries. Test the file from Codex the same way."}</p>
 <div class="jPreview" id="jPreview"></div><div id="jProof" class="jProof" role="status"></div>
 <button id="jDownload" class="btn">${icon("download")} Download list template · <bdi>index.html</bdi></button>
 <p class="note" id="jSaved" role="status">The file starts with an empty list. Your description and practice items stay out of it.</p>
 <details><summary>I need help fixing a problem</summary><div class="jInside">${field("note","jBug","What did you do, what did you expect and what happened?",'placeholder="I pressed Delete and the whole list disappeared. I expected only one item to disappear."',3)}
 <button id="jRepair">Copy repair prompt</button><p class="note" id="jCopied" role="status"></p></div></details>`,
 ()=>`<h3>Your project name on GitHub</h3>
 ${field("user","jUser","Username on GitHub",'dir="ltr" placeholder="your-name" autocapitalize="none" spellcheck="false"')}
 ${field("repo","jRepo","New repository name",'dir="ltr" autocapitalize="none" spellcheck="false"')}
 <p class="note">Leave the username blank to use an example. Never enter your email or password.</p>
 <p id="jRepoURL" class="jTip"></p>
 ${ticks(['Open <bdi>New repository</bdi> and enter the repository name. Choose <bdi>Public</bdi> for files anyone may see. Leave Add README off and click <bdi>Create repository</bdi>.','Click <bdi>uploading an existing file</bdi> then <bdi>choose your files</bdi>. Select <bdi>index.html</bdi> from your folder.','Check the name, type “Add first version” and click <bdi>Commit changes</bdi>. Open <bdi>Code</bdi> to review the file.'])}
 <a class="go" rel="noreferrer" href="https://github.com/new">Create a repository on GitHub ↗</a>`,
 ()=>`<h3>Practice deployment settings</h3><p class="note">Choose settings here first, then repeat in your real repository.</p>
 <div class="jFiles" dir="ltr"><b>main</b> / <bdi id="jFolderName"></bdi> / <strong>index.html</strong></div>
 <label for="jSource">Source</label><select dir="ltr" id="jSource"><option value="branch">Deploy from a branch</option><option value="actions">GitHub Actions</option></select>
 <div class="selectPair"><label>Branch<select id="jBranch" dir="ltr"><option>None</option><option>main</option></select></label><label>Folder<select dir="ltr" id="jFolder"><option>/(root)</option><option>/docs</option></select></label></div>
 <button id="jVerify" class="primary">Save these practice settings</button><p class="note" id="jAnswer" role="status"></p>
 ${callout("Open Actions on GitHub. A green check next to the Pages deployment means it succeeded. If it is running, wait until it finishes.")}`,
 ()=>`<h3>Which link would you share with a friend?</h3><p class="note">Choose the app link and compare it with the address you copied from GitHub.</p>
 <button class="jURL" dir="ltr" id="jCodeURL"></button><button class="jURL" dir="ltr" id="jLiveURL"></button><p class="note" id="jAnswer" role="status"></p>
 ${field("address","jAddress","Paste the link you got from Visit site",'dir="ltr" placeholder="https://your-name.github.io/my-first-app/" spellcheck="false" autocapitalize="none"')}
 <button id="jCheckURL">Check link format</button><p class="note" id="jReport" role="status"></p>
 <div id="jVisitor" hidden><button class="primary" id="jCopyURL">Copy public link</button><p class="note" id="jCopied" role="status"></p></div>
 ${callout("The example predicts a standard project URL. Open the real link to verify it works. If you use a custom domain, use the address from Visit site.")}
 <a class="go" href="#real">Review the real publishing steps ${icon("arrow")}</a>`
 ];


 // The exported list and the exercise intentionally share the same behaviour.
 function listApp(host,title,placeholder,items,onTest){
  const key="list-course.v1."+location.pathname+"."+title;
  let writable=!onTest;
  if(writable)try{
   const raw=JSON.parse(localStorage.getItem(key)||"[]");
   if(Array.isArray(raw))items=raw.filter(v=>typeof v?.name==="string"&&typeof v.done==="boolean").slice(0,100);
  }catch{writable=false;}
  host.innerHTML='<h3></h3><form><label for="taskEntry">New item</label><div><input id="taskEntry" type="text" maxlength="100" autocomplete="off"><button class="primary">Add</button></div></form><p role="status"></p><ul></ul>';
  const field=host.querySelector("input"),list=host.querySelector("ul"),status=host.querySelector("p");
  host.querySelector("h3").textContent=title;
  field.placeholder=placeholder;
  function render(action){
   if(onTest&&action!==undefined)onTest(action);
   if(writable)try{localStorage.setItem(key,JSON.stringify(items));}catch{writable=false;}
   const count=items.filter(t=>t.done).length;
   status.textContent=(items.length?"Done "+count+" of "+items.length:"The list is empty. Add your first item.")+(!onTest&&!writable?" This browser cannot save your list.":"");
   list.replaceChildren();
   items.forEach((item,i)=>{
    const li=document.createElement("li"),label=document.createElement("label"),check=document.createElement("input"),del=document.createElement("button");
    check.type="checkbox";check.checked=item.done;
    check.onchange=()=>{
     item.done=check.checked;render(1);list.children[i].querySelector("input").focus({preventScroll:true});
    };
    label.append(check,item.name);
    del.type="button";del.textContent="Delete";del.setAttribute("aria-label","Delete "+item.name);
    del.onclick=()=>{items.splice(i,1);render(2);field.focus({preventScroll:true});};
    li.append(label,del);list.append(li);
   });
  }
  host.querySelector("form").onsubmit=e=>{
   e.preventDefault();
   const name=field.value.trim();
   if(!name){status.textContent="Enter an item name first.";field.focus();return;}
   if(items.length>=100){status.textContent="You have 100 items. Delete one and try again.";return;}
   items.push({name,done:false});field.value="";render(0);field.focus({preventScroll:true});
  };
  render();
 }
 const exampleTitle=()=>data.kind==="custom"?examples.tasks[0]:userName();
 function saveExample(){
  const name=escapeText(exampleTitle());
  const file=`<!doctype html><html lang="en" dir="ltr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none';img-src data:;style-src 'unsafe-inline';script-src 'unsafe-inline';form-action 'none';base-uri 'none'"><link rel="icon" href="data:,"><title>${name}</title>
 <style>*{box-sizing:border-box}body{background:#f2f5fc;color:#1c2d4e;font:1rem/1.8 Tahoma,Arial,sans-serif;margin:0}article{max-width:33rem;padding:clamp(1rem,5vw,2rem);width:94%;margin:7vh auto;border-top:6px solid #4465cd;background:white;border-radius:22px;box-shadow:0 16px 32px #1a305010;overflow-wrap:anywhere}h3{font-size:1.6rem;margin:0 0 1rem}input,button{font:inherit;border-radius:12px;border:1px solid #939eb7;min-width:0;min-height:46px;padding:.45rem .7rem}input[type=text]{flex:1}input[type=checkbox]{width:1.25rem;accent-color:#395bcc;flex:none}button{cursor:pointer;background:#edf1ff;color:#2e4ba4;border:none}button.primary{background:#3458c2;color:white}form div,label,li{display:flex;gap:.5rem;align-items:center}li{justify-content:space-between;padding:.5rem 0;border-top:1px solid #bec9df}label:has(:checked){text-decoration:line-through;color:#697187}ul{padding:0;margin:0}p{color:#4b5f82}small{display:block;margin-top:.8rem}@media(prefers-color-scheme:dark){body{background:#111827;color:#edf2ff}article{background:#1b273c}input{color:#f3f6ff;background:#121d32}p,label:has(:checked){color:#b6c6e7}}</style></head>
 <body><article><main></main><small>Items are saved only in this browser when storage is available.</small></article><script>(${listApp.toString()})(document.querySelector('main'),document.title,${JSON.stringify(taskName())},[]);<\/script></body></html>`;
  download("index.html",file,"text/html");
  $("jSaved").textContent="Open the file from Downloads. Before uploading, check that it is named index.html with no extra numbers.";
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
  try{u=new URL(clean("address"));}catch{result.textContent="Copy the entire address from Visit site, starting with https.";return;}
  if(u.hostname==="github.com"){result.textContent="This link shows project files. Return to Pages and copy the address of the page opened by Visit site.";return;}
  const host=u.hostname.split(".")[0];
  if(u.protocol!=="https:"||!validAccount(host)||u.hostname!==host+".github.io"||u.port||u.username||u.password||u.search||u.hash||!/^\/[a-zA-Z0-9_-]+\/?$/.test(u.pathname)){
   result.textContent="We check only standard project links such as https://your-name.github.io/my-first-app/ with nothing added.";return;
  }
  if(host==="your-name"){result.textContent="This is a placeholder name. Get your actual address from Visit site.";return;}
  if(clean("user")&&host!==clean("user").toLowerCase()||clean("repo")&&u.pathname.split("/")[1]!==clean("repo")){
   result.textContent="The username or repository differs from step 6. Check both in your link.";return;
  }
  result.textContent="The format matches the example. Open the site yourself before sharing to make sure it is live. This guide does not contact your site.";
  $("jVisitor").hidden=false;
 }
 async function copy(text){
  const result=$("jCopied");
  result.replaceChildren();
  try{await navigator.clipboard.writeText(text);result.textContent="Copied.";if(result.isConnected&&activeView==="journey")window.markClipFeedback?.("copied",result);}
  catch{
   const area=document.createElement("textarea");area.value=text;area.readOnly=true;area.rows=4;
   area.setAttribute("aria-label","Text ready to copy");result.append("Select the text and choose Copy.",area);
   if(result.isConnected){area.focus();area.select();if(activeView==="journey")window.markClipFeedback?.("copyHelp",result);}
  }
 }
 function open(n,focus=false){
  if(n<1||n>8||!Number.isInteger(n))return;
  at=n;
  const [label,symbol,title,instruction,outcome,why,detail,trouble,fix,refs]=chapters[at-1];
  $("journey").querySelector(".shareResult").replaceChildren();
  $("journeyLabel").textContent=at===1?"Start from scratch":"Resume step "+at;
  root.innerHTML=`<div class="jRoute" role="navigation" aria-label="Steps to build your app">${chapters.map(([text,ico],i)=>`<button data-jump="${i+1}" ${i===at-1?'aria-current="step"':""} aria-label="${i+1} · ${text}">${icon(ico)}<span>${text}</span></button>`).join("")}</div>
  <div class="wizard" id="jStage"><div class="between"><span class="training">${icon(symbol)} ${label}</span><span class="note">Step ${at} of 8</span></div>
  <div class="rail" aria-hidden="true">${chapters.map((_,i)=>`<span class="${i<at-1?"passed":i===at-1?"here":""}"></span>`).join("")}</div>
  <div class="jWorkspace">
   <div class="coach"><h2 tabindex="-1" id="jTitle">${title}</h2><p>${instruction}</p>
   <div class="jGoal"><strong>${icon("target")} What should I see?</strong><p>${outcome}</p></div>
   <details><summary>${why}</summary><p>${detail}</p></details>
   <details><summary>${trouble}</summary><p>${fix}</p></details>
   <details><summary>Official resources</summary>${refs.map(k=>`<a href="${sources[k][1]}" rel="noreferrer">${sources[k][0]} ↗</a>`).join("")}</details>
   </div>
   <div class="jWork screen">${pages[at-1]()}</div>
  </div>
  <p id="jWarning" class="error" role="alert"></p>
  <div class="between controls"><button type="button" id="jBack" ${at===1?"disabled":""}>Back</button>${at===8?'<a href="#home" class="btn primary">Back to my path</a>':`<button class="primary" id="jNext">${["Write a prompt for ChatGPT","Review the plan","Prepare a task for Codex","Test the app","Upload the file","Enable publishing","Get the link"][at-1]} ${icon("arrow")}</button>`}</div>
  </div>
  <div class="jKeep"><label><input id="jRemember" type="checkbox" ${keep?"checked":""}>Remember my draft in this tab</label><button id="jNotes">${icon("download")} Download project notes</button>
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
   $("jAnswer").textContent=b.dataset.choose==="test"?"Correct. You can count the items after one tap.":"How would you measure great? Look for an action with a visible result.";
  });
  root.querySelectorAll("[data-jump]").forEach(b=>b.onclick=()=>move(Number(b.dataset.jump)));
  on("jBack",()=>move(at-1));on("jNext",()=>move(at+1));
  on("jCopy",()=>copy($("jText").value));
  on("jRemember",()=>{keep=$("jRemember").checked;persist();$("jRemember").checked=keep;});
  on("jNotes",()=>download("my-project.txt",[userName(),"\n1. Prompt for ChatGPT",request(),"\n2. Task for Codex",build(),"\n3. Testing","Open index.html. Test the main actions, empty input and a narrow screen.","\n4. Upload and publish","Upload only the app files. In Pages choose Deploy from a branch, then main and /(root). Click Save. Wait for success and copy the address from Visit site.","Expected addresses only",...addresses(),"\nLesson link",siteURL+"en.html#journey/"+at].join("\n"),"text/plain"));
  if(at===5){
   const updateProof=action=>{
    if(action!==undefined)proof[action]=true;
    $("jProof").innerHTML=["Add","Complete","Delete"].map((s,i)=>`<span class="${proof[i]?"passed":""}">${icon(proof[i]?"checked":"square")}<span class="sr">${proof[i]?"Completed":"Try"}</span>${s}</span>`).join("");
    if(proof.every(Boolean))$("jProof").insertAdjacentHTML("beforeend","<b>All tests passed</b>");
   };
   updateProof();listApp($("jPreview"),exampleTitle(),taskName(),preview,updateProof);
   on("jDownload",saveExample);
   on("jRepair",()=>copy("I found this problem while testing the current project.\n"+(clean("note")||"I pressed Delete and the whole list disappeared. I expected only one item to disappear.")+"\nReproduce the problem and fix its cause without affecting other features. Test the fix. Tell me what changed and how to check it myself."));
  }
  if(at===6)$("jRepoURL").textContent=addresses()[0];
  if(at===7){
   $("jFolderName").textContent=clean("repo")||"my-first-app";
   $("jSource").value=selection.source;$("jBranch").value=selection.branch;$("jFolder").value=selection.folder;
   for(const k of ["Source","Branch","Folder"]){
    $("j"+k).onchange=e=>{selection[k.toLowerCase()]=e.target.value;$("jAnswer").textContent="";};
   }
   on("jVerify",()=>{
    $("jAnswer").textContent=selection.source!=="branch"?"For a ready-made page, choose Deploy from a branch.":selection.branch!=="main"?"Choose main because that is where your file is.":selection.folder!=="/(root)"?"Your file is at the top level. Choose /(root).":"Practice settings are correct. Apply them on GitHub and click Save there to publish for real.";
   });
  }
  if(at===8){
   const [code,live]=addresses();
   $("jCodeURL").textContent=code;$("jLiveURL").textContent=live;
   on("jCodeURL",()=>{$("jAnswer").textContent="That is the repository. Visitors would see the file list. Try the other link.";});
   on("jLiveURL",()=>{$("jAnswer").textContent="Correct. Visitors usually see a github.io address. This one is an example. Copy your real address from Visit site.";});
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
    if(!clean("name"))return warning("jName","Choose a simple name for your app.");
    if(!clean("audience"))return warning("jAudience","Say who will use the app, such as a student.");
    if(!clean("idea"))return warning("jIdea","Describe the problem or action in one sentence.");
   }
   if(at===3&&!$("jPlan").value.trim())return warning("jPlan","Write a plan. Even one sentence will do.");
   if(at===6){
    if(clean("user")&&!validAccount(clean("user")))return warning("jUser","Enter just your username without @ or leave it blank to use the example.");
    if(!validProject(clean("repo")))return warning("jRepo","Try a name like my-first-app using English letters, digits and hyphens with no spaces.");
   }
  }
  if(location.hash==="#journey"&&at>1)record("#journey/"+at,true);
  open(to,true);
 }
 const drafts=Object.create(null);
 const selection={source:"branch",branch:"None",folder:"/(root)"};
 window.journey={open,step:()=>at,hint:()=>{
  const [, ,title,text,,why,explanation]=chapters[at-1];
  return {title:"Step "+at+" · "+title,text,why,explanation};
 }};
 const direct=/^#journey\/([1-8])$/.exec(location.hash);
 open(direct?Number(direct[1]):at);
})();

