"use strict";
(() => {
  // The original SVG hosts keep their size, labels and interaction targets.
  // Each 24-unit glyph has a tinted silhouette and a contrasting detail.
  const glyphs = {
    home: ["M3 10.9q0-1.6 1.4-2.7l5.6-4.5q2-1.6 4 0l5.6 4.5q1.4 1.1 1.4 2.7v7.3q0 3-3 3h-3v-6a3 3 0 0 0-6 0v6H6q-3 0-3-3Z","M10.3 8.4h3.4"],
    publish: ["M7 19H6a4.25 4.25 0 0 1-.85-8.42A6.9 6.9 0 0 1 18.8 10a4.55 4.55 0 0 1-.8 9h-1","M12 21V10m-4 4 4-4 4 4"],
    ai: ["M10.6 4.2C12 10.4 12.6 11 19 12.4c.8.2.8 1.3 0 1.5-6.4 1.4-7 2-8.4 8.1-.2.8-1.3.8-1.5 0C7.7 15.9 7.1 15.3 1.6 14c-.8-.2-.8-1.3 0-1.5C7.1 11 7.7 10.4 9.1 4.2c.2-.8 1.3-.8 1.5 0Z","M18.6 2v6.2M15.5 5.1h6.2M19 18.6v2.8M17.6 20h2.8"],
    build: ["M6.5 4h11Q22 4 22 8v8q0 4-4.5 4h-11Q2 20 2 16V8q0-4 4.5-4Z","m8 9.4-2.6 2.7L8 14.7M16 9.4l2.6 2.7-2.6 2.6M13.1 8l-2.2 8"],
    budget: ["M8 2.3h8q4 0 4 4v11.4q0 4-4 4H8q-4 0-4-4V6.3q0-4 4-4Z","M8 7h8M8 12h.2m3.7 0h.2m3.7 0h.2M8 16.7h.2m3.7 0h.2M16 16.7h.1"],
    guide: ["M12 6C9.6 4 6.5 3.6 2 4.4V19c3.8-.7 7.1-.5 10 1.5 2.9-2 6.2-2.2 10-1.5V4.4C17.5 3.6 14.4 4 12 6Zm0 0v14.5","M5.5 9q1.9-.2 3.5.6m-3.5 3.2q1.9-.2 3.5.6M15.5 5v6l1.8-1.6L19 11V4.2"],
    chat: ["M3 9.5C3 5.2 6.8 2.9 12 2.9s9 2.3 9 6.6v2.9c0 4.1-3.4 6.7-8.6 6.7H10L5.1 22l.5-4.9C3.9 16 3 14.5 3 12.4Z","M8.5 9v1m7-1v1m-6.7 3.5q3.2 3.2 6.4 0"],
    settings: ["m9.4 4 .7-2h3.8l.7 2 2.1.9 2-.9 2.6 2.7-.9 2.1.9 2.1 1.2.5v2.2l-1.9.9-.8 2 .8 2-2.5 2.4-2-.8-2.1.8-.6 1.1h-2.8l-.6-1.1-2.1-.8-2 .8-2.5-2.4.8-2-.8-2-1.9-.9v-2.2l1.2-.5.9-2.1-.9-2.1L5.3 4l2 .9Z","M15.3 12a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 1 1 6.6 0Z"],
    bot: ["M7 6h10q4 0 4 4v6q0 4-4 4H7q-4 0-4-4v-6q0-4 4-4ZM12 6V2M10.7 2h2.6M1 12v3m22-3v3","M8.3 11.4V13m7.4-1.6V13m-6 3q2.3 1.9 4.6 0"],
    compass: ["M21.8 12A9.8 9.8 0 1 1 2.2 12a9.8 9.8 0 1 1 19.6 0Z","M16.8 7.2 14 14l-6.8 2.8L10 10ZM10 10l4 4"],
    platform: ["M12.5 18H5Q2 18 2 15V6q0-3 3-3h12q3 0 3 3v1m-10 11v3m-3 0h6M2 14h10","M17 9h3q2 0 2 2v8.5q0 2-2 2h-3q-2 0-2-2V11q0-2 2-2Zm1.3 9.6h.4"],
    audio: ["M6 12H5a2 2 0 0 0-2 2v3a3 3 0 0 0 3 3h1V12ZM17 12h2a2 2 0 0 1 2 2v3a3 3 0 0 1-3 3h-1ZM3 14v-2a9 9 0 1 1 18 0v2","M10.5 11v4m3-6v8"],
    downloads: ["M3 14v3q0 4 4 4h10q4 0 4-4v-3Z","M12 2v12m-4.5-4.5L12 14l4.5-4.5"],
    appearance: ["M12 2.7a9.6 9.6 0 0 0 0 19.2q2.6 0 1.5-2.8-1.1-3.7 3.1-3.7c3.5 0 5.4-1.6 5.4-4.5 0-4.5-4.2-8.2-10-8.2Z","M6.4 12h.25M9 8h.25M13.5 7h.25m3.3 3h.25"],
    motion: ["M11 6.5h4.5a5.5 5.5 0 1 1 0 11H11a5.5 5.5 0 1 1 0-11Z","M2 3h6m-6 9h.8M2 21h6m5-11 3 2-3 2Z"],
    device: ["M8.5 2h7Q19 2 19 5.5v13q0 3.5-3.5 3.5h-7Q5 22 5 18.5v-13Q5 2 8.5 2Z","M10 5h4m-3 13.5h2"],
    overview: ["m1.5 9 10.5-6 10.5 6L12 14.5ZM5 11v5.5q7 6 14 0V11","M22 9v7.5"],
    team: ["M15 8.2a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM3 20q.3-5.8 8-5.8 7.8 0 8 5.8Z","M18 5a3.6 3.6 0 0 1 0 6.7m2 3.1q2.2 1 2.3 4"]
  };
  const style=document.createElement("style");
  style.textContent=`
    svg.markGlyph{stroke:currentColor;fill:none;stroke-linecap:round;stroke-linejoin:round;pointer-events:none}
    svg.markGlyph .mgShell{fill:var(--mgTint,#d97a3d);fill-opacity:.18;stroke-width:1.85}
    svg.markGlyph .mgDetail{stroke:var(--mgInk,#a3461d);stroke-width:2.1;transform-box:fill-box;transform-origin:center}
    .dark svg.markGlyph{--mgTint:#ffa565;--mgInk:#ffbd93}
    .tdArt svg.markGlyph,.features [aria-pressed=true] svg.markGlyph{--mgTint:#fff1dc;--mgInk:#fff}
    [aria-current] svg.markGlyph .mgShell{fill-opacity:.31;stroke-width:2.05}
    :is([aria-current],.workshops) svg.markGlyph .mgDetail{stroke:currentColor}
    :is([data-glyph="budget"],[data-glyph="appearance"]) .mgDetail{stroke-width:2.85}
    @media(forced-colors:active){svg.markGlyph .mgDetail{stroke:currentColor}svg.markGlyph .mgShell{fill:none}}
    @media(prefers-reduced-motion:no-preference){
      html:not(.paused,.calm) :is(a,button):active .markGlyph .mgDetail{transform:scale(.82)}
      html:not(.paused,.calm) :is(a[aria-current],button[aria-pressed=true]) .markGlyph .mgDetail{animation:markGlyphIn 330ms ease-out}
      html:not(.paused,.calm) :is(a,button):is(:hover,:focus-visible) [data-glyph="settings"]{rotate:30deg;transition:rotate .32s}
    }
    @keyframes markGlyphIn{0%{transform:translateY(1px) scale(.75)}65%{transform:translateY(-.7px) scale(1.06)}}
  `;
  document.head.append(style);
  function paint(svg, key){
    const paths=glyphs[key];
    if(!svg||!paths)return;
    svg.classList.add("markGlyph");
    svg.dataset.glyph=key;
    svg.setAttribute("aria-hidden","true");
    svg.setAttribute("focusable","false");
    svg.innerHTML=`<path class="mgShell" d="${paths[0]}"/><path class="mgDetail" d="${paths[1]}"/>`;
  }
  const aliases={lessons:"guide",devices:"platform"};
  for(const link of document.querySelectorAll("header nav a,.prefMenu a,.workshops a")){
    const key=link.hash.split("/").pop().replace("#","");
    paint(link.querySelector("svg"),key==="build"&&link.closest(".workshops")?"bot":aliases[key]||key);
  }
  for(const [selector,key] of [
    ["#ask .ic-chat svg,.features .ic.chat","chat"],
    ["#prefs i svg,#quickSettings i svg","settings"],
    [".tdArt .ic-compass svg","compass"],
    [".features .ic.code","build"],[".features .ic.cloud","publish"]
  ]){
    document.querySelectorAll(selector).forEach(svg=>paint(svg,key));
  }
})();
