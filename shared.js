(() => {
  const PAGES = [["index.html","editing",'<svg viewBox="0 0 24 24"><path d="M4 7h11v10H4zM15 11l5-3v8l-5-3"/></svg>',"Editing"],["art.html","art",'<svg viewBox="0 0 24 24"><path d="M4 20l4-1 11-11-3-3L5 16zM13 8l3 3"/></svg>',"Art"],["photography.html","photo",'<svg viewBox="0 0 24 24"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',"Photography"]];
  const KEYS = {editing:"video caption shorts youtube edit ai silence cut",art:"thumbnail market art design graphics gpu card render sell",photo:"photo retouch preset color portrait overlay add-on filter"};
  const page = document.body.dataset.page;
  const mem = {};
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? mem[k] ?? d; } catch { return mem[k] ?? d; } };
  const set = (k, v) => { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };

  // Drawn cover art, seeded from the title so it never changes
  const art = (title) => {
    let h = 7; for (const ch of title) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const r = (n) => (h = (h * 1103515245 + 12345) >>> 0, (h >>> 8) % n);
    const C = ["#c81426","#6d28d9","#17171c","#9d174d","#4c1d95"], a = C[h % 5], b = C[(h % 5 + 2) % 5], id = "g" + h;
    const R = (x,y,w,ht,f="#fff",o=1,rot=0) => `<rect x="${x}" y="${y}" width="${w}" height="${ht}" rx="6" fill="${f}" opacity="${o}" transform="rotate(${rot} ${x+w/2} ${y+ht/2})"/>`;
    const O = (x,y,q,f="#fff",o=1) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" opacity="${o}"/>`;
    const t = title.toLowerCase(); let m = "";
    if (/caption/.test(t)) m = R(60,25,200,90,"#fff",.2)+R(90,82,140,12)+R(112,100,96,9,"#fff",.7);
    else if (/short/.test(t)) for (let i=0;i<5;i++) m += R(55+i*44,20+(i%2)*14,34,80,"#fff",.35+i*.13);
    else if (/graphics|3d|render/.test(t)) m = R(70,32,180,72,"#fff",.9)+O(115,68,27,a)+O(200,68,27,a)+O(115,68,8)+O(200,68,8)+R(90,104,100,10)+(/3d/.test(t)?'<path d="M265 20l30 17v34l-30 17-30-17V37z" fill="none" stroke="#fff" stroke-width="4"/>':"");
    else if (/thumbnail/.test(t)) for (let i=0;i<(/pack/.test(t)?5:2);i++) m += R(70+i*24,18+i*9,130,73,"#fff",.3+i*.14,-8+i*4)+(i?"":'<path d="M145 40l30 18-30 18z" fill="#fff"/>');
    else if (/video/.test(t)) { for (let i=0;i<6;i++) m += R(24+i*47,45+r(20),41,44,"#fff",.25+r(6)/10); m += R(155,20,5,110); }
    else if (/market|sell|listing/.test(t)) for (let i=0;i<3;i++) m += R(55+i*75,35+r(20),60,75,"#fff",.9)+O(85+i*75,70+r(10),16+r(8),C[(i+r(3))%5]);
    else if (/leak|preset|color/.test(t)) for (let i=0;i<6;i++) m += O(60+i*40,40+r(60),24+r(30),["#ff8a5c","#ffd166","#ff5d8f"][r(3)],.55);
    else if (/brush|remover/.test(t)) m = '<path d="M30 110Q110 10 170 75T300 40" fill="none" stroke="#fff" stroke-width="22" stroke-linecap="round" opacity=".55"/>'+O(225,65,30,"#fff",.9)+'<path d="M205 45l40 40" stroke="#c81426" stroke-width="6"/>';
    else if (/portrait/.test(t)) m = O(160,58,32)+'<path d="M95 150q10-60 65-60t65 60z" fill="#fff"/>'+O(230,35,6)+O(250,58,3);
    else if (/product/.test(t)) m = R(130,35,60,85)+R(145,15,30,22)+R(140,65,40,28,a)+O(235,35,10,"#fff",.6);
    else m = O(225+r(30),40,22,"#ffe9a8")+`<path d="M0 150L${60+r(50)} 55l60 60 50-${30+r(30)} 150 90v5H0z" fill="#fff" opacity=".75"/>`;
    const w = title.split(" "), cut = Math.ceil(w.length/2);
    return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="${id}" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><path fill="url(#${id})" d="M0 0h320v180H0z"/>${O(r(320),r(90),90,"#fff",.09)}${O(r(320),180,70,"#000",.2)}${m}<path d="M0 108h320v72H0z" fill="#000" opacity=".45"/><text fill="#fff" font-family="Bricolage Grotesque,sans-serif" font-weight="800" font-size="24"><tspan x="14" y="142">${w.slice(0,cut).join(" ")}</tspan><tspan x="14" y="168">${w.slice(cut).join(" ")}</tspan></text></svg>`;
  };
  const cover = (title, url) => { const f = document.createElement("span"); f.className = "cover"; f.innerHTML = art(title);
    if (url) { const i = new Image(); i.alt = ""; i.loading = "lazy"; i.onerror = () => i.remove(); i.src = url; f.append(i); } return f; };
  document.querySelectorAll(".card, .addon").forEach(c => c.prepend(cover(c.dataset.t || c.dataset.a, c.dataset.image)));

  const main = document.querySelector("main");
  const app = document.createElement("div");
  app.className = "app";
  app.innerHTML = `
    <div class="map" aria-hidden="true"><div class="grid"></div><span class="route r1"></span><span class="route r2"></span><span class="route r3"></span><span class="dot d1"></span><span class="dot d2"></span><span class="dot d3"></span></div>
    <button class="badge" id="badge" hidden></button>
    <header class="top"><h1 class="hello">Hello <span>Skillswap</span></h1><p class="sub">Find someone with the skills you need.</p><div class="stops">${PAGES.map(p=>`<a href="${p[0]}" class="${p[1]===page?"here":""}"><i>${p[2]}</i>${p[3]}</a>`).join("")}</div></header>
    <div class="search"><svg viewBox="0 0 24 24" width="20" height="20"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg><input id="search" type="search" placeholder="Skills services" autocomplete="off" aria-label="Search skills services"></div>
    <nav class="tabs">${PAGES.map(p=>`<a href="${p[0]}" class="${p[1]===page?"active":""}"><b>${p[2]}</b>${p[3]}</a>`).join("")}</nav>
    <div id="sheet" class="sheet" hidden><div class="sheet-body"><div class="grab"></div><h2 id="st"></h2><p id="sd"></p><p class="price" id="sp"></p><button id="go" class="go">Request this skill</button><button id="no" class="ghost">Not now</button></div></div>
    <div id="toast" class="toast"></div>`;
  document.body.prepend(app);
  app.insertBefore(main, app.querySelector(".tabs"));

  const toast = (m) => { const t = document.getElementById("toast"); t.textContent = m; t.classList.add("show"); setTimeout(()=>t.classList.remove("show"),2200); };
  window.SS = { toast, get, set };

  // requests
  const badge = document.getElementById("badge");
  const reqs = get("ss_requests", []);
  const drawBadge = () => { badge.hidden = !reqs.length; badge.textContent = `${reqs.length} request${reqs.length>1?"s":""}`; };
  drawBadge();
  badge.onclick = () => toast("Active: " + reqs.map(r=>r.t).slice(-3).join(", "));

  // sheet
  const sheet = document.getElementById("sheet"); let cur = null, timer;
  const close = () => { sheet.classList.remove("open"); timer = setTimeout(()=>sheet.hidden=true,250); };
  main.addEventListener("click", (e) => {
    const c = e.target.closest(".card"); if (!c) return;
    cur = { t:c.dataset.t, d:c.dataset.d, p:c.dataset.p };
    sheet.querySelector(".cover")?.remove(); st.before(cover(cur.t, c.dataset.image)); st.textContent = cur.t; sd.textContent = cur.d; sp.textContent = cur.p;
    go.textContent = reqs.some(r=>r.t===cur.t) ? "Already requested" : "Request this skill";
    clearTimeout(timer); sheet.hidden = false; requestAnimationFrame(()=>sheet.classList.add("open"));
  });
  no.onclick = close; sheet.onclick = (e)=>{ if(e.target===sheet) close(); };
  go.onclick = () => {
    if (!reqs.some(r=>r.t===cur.t)) { reqs.push({t:cur.t}); set("ss_requests", reqs); drawBadge(); toast("Requested: " + cur.t); }
    close();
  };

  // search + cross-page results
  const input = document.getElementById("search");
  const found = document.createElement("div"); found.className = "found"; main.appendChild(found);
  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase(); let n = 0;
    main.querySelectorAll(".card").forEach(c => { const hit = !q || (c.dataset.t+" "+c.dataset.d).toLowerCase().includes(q); c.hidden = !hit; if (hit) n++; });
    main.querySelectorAll(".group").forEach(g => { let s = g.nextElementSibling, any = false; while (s && s.classList.contains("card")) { if (!s.hidden) any = true; s = s.nextElementSibling; } g.hidden = !any; });
    found.innerHTML = "";
    if (q && !n) {
      const hits = PAGES.filter(p => p[1]!==page && KEYS[p[1]].split(" ").some(k => k.startsWith(q) || q.includes(k)));
      found.innerHTML = hits.length ? hits.map(p=>`<a class="link" href="${p[0]}?q=${encodeURIComponent(q)}">Search “${q}” in ${p[3]} <span>›</span></a>`).join("") : `<p class="empty">Nothing matches “${q}”. Try video, thumbnail or retouch.</p>`;
    }
  });
  const q0 = new URLSearchParams(location.search).get("q");
  if (q0) { input.value = q0; input.dispatchEvent(new Event("input")); }
})();
