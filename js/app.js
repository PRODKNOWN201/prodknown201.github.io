/* KNOWN® — app (hash router, pages, motion). Content lives in data.js */
{
const D = window.KNOWN, P = D.profile;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const G = window.gsap, ST = window.ScrollTrigger;
if (G && ST) G.registerPlugin(ST);
const mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
const mqMobile = matchMedia("(max-width: 767px)");
const fine = matchMedia("(hover: hover) and (pointer: fine)");
const calm = () => mqReduce.matches || !G;
const view = $("#view");

/* ---------- data ---------- */
const WORKS = D.WORKS.map((w, i) => ({ ...w, no: "KN-" + String(i + 1).padStart(3, "0"), roles: w.roles || [] }));
const SELECTED = WORKS.filter(w => w.selected);
const FEAT = WORKS.filter(w => w.featured).sort((a, b) => a.featured - b.featured);
const PX = () => document.documentElement.classList.contains("px");
const roleCount = r => WORKS.filter(w => w.roles.includes(r)).length;
const roleLabel = { Composition: "Composition", Production: "Production", Arrangement: "Arrangement", Lyrics: "Lyrics", Guitar: "Guitar (Session)", Drums: "Drums (Session)" };
const rolesTxt = w => w.roles.length ? w.roles.map(r => roleLabel[r] || r).join(" · ") : "Credit role to be confirmed";
const artists = [...new Set(WORKS.map(w => w.artist))];
const fmt = t => !isFinite(t) ? "0:00" : `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
const cover = (w, cls = "") => w.cover
  ? `<img src="${esc(w.cover)}" alt="${esc((w.album || w.title) + " — " + w.artist)} cover" loading="lazy" width="640" height="640" class="${cls}">`
  : `<div class="tcov" role="img" aria-label="No artwork on file"><span class="n">${w.no} · NO ARTWORK ON FILE</span><span class="tt">${esc(w.title)}</span><span class="n">${esc(w.artist)}</span></div>`;
const lines = arr => arr.map(t => `<span class="ln"><span>${t}</span></span>`).join("");

/* ---------- shared bits ---------- */
/* Instagram wall on the last panel: [direction, style, seconds per loop, separator] */
const IGW = [["l", "", 46, "✦"], ["r", "o", 38, "↗"], ["l", "big", 30, "↗"], ["r", "", 52, "●"], ["l", "o", 42, "✦"]];
const footer = () => `
<footer class="foot wrap">
  <div class="grid">
    <p class="c1 mono mute">KNOWN®<br>${esc(P.role)}<br>${esc(P.location)}</p>
    <p class="c2 mono"><a href="${esc(P.instagram.url)}" target="_blank" rel="noopener">Instagram ${esc(P.instagram.label)}</a></p>
    <p class="c3 mono"><a href="#works">Works</a> · <a href="#about">About</a> · <a href="#contact">Contact</a></p>
  </div>
  <div class="big fit" aria-hidden="true">${[..."KNOWN"].map(c => `<span>${c}</span>`).join("")}</div>
  <div class="copy mono mute"><span>© ${new Date().getFullYear()} KNOWN. All rights reserved.</span><span>Sound is identity.</span></div>
</footer>`;

/* =====================================================================
   PAGES
   ===================================================================== */
const pages = {};

/* ---------------- HOME ---------------- */
pages.home = () => `
<div class="fp" id="deck">
<div class="panel p-hero">
<section class="hero" id="hero">
  <div class="hero-bg"><canvas class="hero-px" aria-hidden="true"></canvas><picture><source media="(max-width:767px)" srcset="${esc(D.images.heroMobile)}"><img src="${esc(D.images.hero)}" alt="" fetchpriority="high"></picture><canvas class="hero-noise" aria-hidden="true"></canvas></div>
  <div class="wrap grid hero-top">
    ${PX() ? `<h1 class="hero-h mono" id="heroLine">Sound is identity.</h1>` : `<h1 class="hero-h" data-head>${lines(["Sound is", "identity."])}</h1>`}
    <div class="hero-meta mono" data-fade>
      <p><span class="mute">Practice</span>Independent music<br>producer / composer</p>
      <p><span class="mute">Based</span>Seoul, South Korea<br>37.5665° N, 126.9780° E</p>
    </div>
  </div>
  <div class="wm">
    <div class="wrap hero-mid" data-fade>
      <p class="mono mute">Composition · Arrangement · Sound design · Session guitar</p>
      <span class="scrollcue mono"><i></i>Scroll</span>
    </div>
    <div class="wrap markbox"><h2 class="mark fit" id="mark" aria-label="KNOWN®">${[..."KNOWN"].map(c => `<span class="l">${c}</span>`).join("")}<sup>®</sup></h2></div>
  </div>
</section>
</div>
<div class="panel p-sel">
  <div class="hero-bg sel-bg" aria-hidden="true"><canvas class="hero-px" aria-hidden="true"></canvas><picture><source media="(max-width:767px)" srcset="${esc(D.images.heroMobile)}"><img src="${esc(D.images.hero)}" alt=""></picture><canvas class="hero-noise" aria-hidden="true"></canvas></div>
<section class="wrap home-sel" aria-labelledby="sw">
  <div class="grid sel-top">
    <h2 class="h1" id="sw" data-head>${lines(["Selected works"])}</h2>
    <p class="wk-meta" data-fade><b>${WORKS.length}</b><span class="mono mute">Records on file<br>★ ${FEAT.length} featured</span></p>
  </div>
  <div class="sel-stage feat-on">
  ${orbitHTML("o-home")}
  <div class="fcols" role="list" aria-label="대표작">
    ${FEAT.map((w, k) => `<a class="fcol" role="listitem" href="#work-${esc(w.id)}" data-k="${k}" draggable="false" aria-label="${esc(w.artist + " — " + w.title)}">
      <span class="fimg"><img class="fbg" src="${esc(w.cover)}" alt="" loading="lazy" draggable="false"><img class="fsq" src="${esc(w.cover)}" alt="" loading="lazy" draggable="false"></span>
      <span class="fno mono">${String(k + 1).padStart(2, "0")}</span>
      <span class="fvt">${esc(w.title.replace(/\s*\(.*\)$/, ""))}</span>
      <span class="fin">
        <span class="mono fa">${esc(w.artist)}</span>
        <span class="ftt">${esc(w.title)}</span>
        <span class="frole">KNOWN — ${w.roles.map(r => esc(roleLabel[r] || r)).join(" / ")}</span>
        <span class="mono mute fal">${w.album ? esc(w.album) + " · " : ""}${w.year || ""}</span>
        ${w.yt ? `<span class="fpl mono" role="button" tabindex="0" data-yt="${esc(w.yt)}" aria-label="${esc(w.title)} 영상 재생"><i class="pb" aria-hidden="true">▶</i><span class="fpl-t">Play video</span><span class="fpl-s" aria-hidden="true">YouTube</span></span>` : ""}
        <span class="mono fgo">View credit →</span>
      </span>
    </a>`).join("")}
  </div>
  <p class="feat-hint mono" aria-hidden="true"><i>↑</i> <span class="hm">Drag up</span><span class="ht">Swipe up</span> — all ${WORKS.length} works</p>
  <button class="feat-back mono" type="button">★ Back to featured</button>
  </div>
  <ol class="oidx mono" aria-label="크레딧 목록">${WORKS.map((w, i) => `<li${w.featured ? ' class="ft-li"' : ""}><button data-pick="${i}"><span class="mute">${w.no}</span> ${w.featured ? '<b class="ft">★</b> ' : ""}${esc(w.artist)} — ${esc(w.title)}</button></li>`).join("")}</ol>
  <div class="more"><span class="mono mute">${WORKS.length} records · 2022 — present</span></div>
</section>
</div>
<div class="panel p-stmt alt">
<section class="alt stmt ab3" aria-labelledby="st">
  <div class="wrap">
    <div class="ab3-top">
      <h2 id="st" data-head>${lines([esc(P.motto[0]), `<span class="in">${esc(P.motto[1])}</span>`])}</h2>
      <div class="ab-side"><a class="ig" href="${esc(P.instagram.url)}" target="_blank" rel="noopener" translate="no" aria-label="인스타그램 ${esc(P.instagram.label)} (새 탭)"><span class="ig-k mono">Instagram</span><span class="ig-h">${esc(P.instagram.label)}<i aria-hidden="true">↗</i></span></a><p class="mono mute">Profile</p><div class="lang" role="group" aria-label="소개 언어"><button data-lang="ko" aria-pressed="${lang === "ko"}">KOR</button><button data-lang="en" aria-pressed="${lang === "en"}">ENG</button></div></div>
    </div>
    <div class="ab3-mid">
      <div class="ab-bio" id="bio" data-rev>${bioHTML()}</div>
      <div class="ab-nums" data-rev>
        <div><b>${WORKS.length}</b><span class="mono mute">Credits on file</span></div>
        <div><b>5</b><span class="mono mute">Years in K-Pop</span></div>
        <div><b>${roleCount("Guitar")}</b><span class="mono mute">Session guitar credits</span></div>
      </div>
    </div>
    <dl class="ab-table" data-rev>
      <div><dt class="mono mute">Name</dt><dd>KNOWN</dd></div>
      <div><dt class="mono mute">Position</dt><dd>Composer · Producer · Session guitarist</dd></div>
      <div><dt class="mono mute">Affiliation</dt><dd>${esc(P.affiliation)}</dd></div>
      <div><dt class="mono mute">Background</dt><dd>${esc(P.education)}</dd></div>
      <div><dt class="mono mute">Fields</dt><dd>${P.fields.map(esc).join(", ")}</dd></div>
      <div><dt class="mono mute">Base</dt><dd>${esc(P.location)}</dd></div>
    </dl>
  </div>
</section>
</div>
<div class="panel p-end">
<figure class="band" style="margin:0"><img src="${esc(D.images.band)}" alt="" loading="lazy" data-par><figcaption class="mono">Reflection / Distortion / Structure</figcaption>
  <div class="ig-wall" style="--n:${IGW.length}">
${IGW.map((r, i) => `    <a class="igw ${r[1]} ${r[0]}"${i === 2 ? "" : ' tabindex="-1" aria-hidden="true"'} href="${esc(P.instagram.url)}" target="_blank" rel="noopener" translate="no" data-cursor="Follow"${i === 2 ? ` aria-label="인스타그램 ${esc(P.instagram.label)} 팔로우 (새 탭)"` : ""}><span class="igr" style="--d:${r[2]}s">${Array(2).fill(`<span class="seg">${Array(4).fill(`<b>${esc(P.instagram.label)}</b><i>${r[3]}</i>`).join("")}</span>`).join("")}</span></a>`).join("\n")}
  </div>
  <p class="igw-k mono" aria-hidden="true">Follow on Instagram <span>↗</span></p>
</figure>
${footer()}
</div>
</div>
<nav class="dots mono" id="dots" aria-label="섹션">${["Intro", "Works", "Statement", "End"].map((t, i) => `<button data-go="${i}" aria-label="${t}"><span>${String(i + 1).padStart(2, "0")}</span></button>`).join("")}</nav>`;

/* ---------------- WORKS ---------------- */
pages.works = () => `
<section class="ph wrap">
  <h1 data-head>${lines(["Credits"])}</h1>
  <div class="grid sub">
    <p class="wk-meta" data-fade><b>${WORKS.length}</b><span class="mono mute">Records on file · ${roleCount("Composition")} composition · ${roleCount("Arrangement")} arrangement · ${roleCount("Guitar")} session guitar</span></p>
    <p class="wk-desc" data-fade>참여한 앨범이 궤도를 따라 돌고 있어요. 드래그해서 돌리고, 앨범을 누르면 어떻게 참여했는지 볼 수 있어요.</p>
  </div>
</section>
<section class="wrap orbit-sec">${orbitHTML("o-works")}
  <ol class="oidx mono" aria-label="전체 크레딧 목록">${WORKS.map((w, i) => `<li${w.featured ? ' class="ft-li"' : ""}><button data-pick="${i}"><span class="mute">${w.no}</span> ${w.featured ? '<b class="ft">★</b> ' : ""}${esc(w.artist)} — ${esc(w.title)}</button></li>`).join("")}</ol>
</section>
<div style="height:clamp(80px,10vw,160px)"></div>
${footer()}`;
pages.work = id => pages.works();

/* ---------------- ORBIT (records on a tilted ring) ---------------- */
function orbitHTML(id) {
  return `<div class="orbit" id="${id}">
    <div class="ring" aria-hidden="true"></div>
    <div class="core" aria-live="polite"><canvas class="px"></canvas><div class="info"></div></div>
  </div>`;
}
function infoHTML(w) {
  const q = encodeURIComponent(`${w.artist} ${w.title}`), L = w.links || {};
  const tracks = w.tracks && w.tracks.length > 1 ? `<p class="trk2 mono mute">${w.tracks.map(t => esc(t.title) + (t.isTitle ? " ★" : "")).join(" / ")}</p>` : "";
  return `<p class="mono mute">${w.featured ? `<span class="ft">★ Featured</span> · ` : ""}${w.no}${w.year ? " · " + w.year : ""}</p>
    <h3>${esc(w.title)}</h3>
    <p class="by">${esc(w.artist)}${w.album ? `<span class="mute"> — ${esc(w.album)}${w.note ? ` (${esc(w.note)})` : ""}</span>` : ""}</p>
    <p class="role">${w.roles.length ? w.roles.map(r => esc(roleLabel[r] || r)).join(" / ") : '<span class="mute">Role to be confirmed</span>'}</p>
    ${tracks}
    <p class="lk mono">${w.yt ? `<a href="https://www.youtube.com/watch?v=${esc(w.yt)}" target="_blank" rel="noopener">Video ↗</a>` : ""}${L.video ? `<a href="${esc(L.video)}" target="_blank" rel="noopener">YouTube ↗</a>` : w.live ? "" : `<a href="${esc(L.spotify || "https://open.spotify.com/search/" + q)}" target="_blank" rel="noopener">Spotify ↗</a><a href="${esc(L.youtube || "https://music.youtube.com/search?q=" + q)}" target="_blank" rel="noopener">YouTube Music ↗</a><a href="${esc(L.melon || "https://www.melon.com/search/total/index.htm?q=" + q)}" target="_blank" rel="noopener">Melon ↗</a>`}</p>`;
}
const idleHTML = n => `<p class="mono mute">KNOWN® — ${n} records</p><h3 class="idle">Pick a record</h3><p class="mono mute">Drag to spin · Click to read the credit</p>`;

function orbit(el, list, pickId, opt = {}) {
  const ring = $(".ring", el), info = $(".info", el), px = $(".px", el);
  const N = list.length;
  ring.innerHTML = list.map((w, i) => `<button class="rec${w.featured ? " feat" : ""}" data-i="${i}" aria-label="${esc((w.featured ? "대표작: " : "") + w.artist + " — " + w.title)}">${w.featured ? `<i class="fb" aria-hidden="true">★</i>` : ""}${w.cover ? `<img src="${esc(w.cover)}" alt="" draggable="false">` : `<span class="tcov"><span class="n">${w.no}</span><span class="tt">${esc(w.title)}</span><span class="n">${esc(w.artist)}</span></span>`}</button>`).join("");
  const recs = $$(".rec", ring);
  const hv = list.map(() => 0), sv = list.map(() => 0); let dim = 0, spd = 1; const api = { shrink: 1 };
  let rot = 0, vel = calm() ? 0 : .0016, target = null, sel = -1, hover = -1, drag = null, raf = 0, W = 0, H = 0;
  const size = () => { W = el.clientWidth; H = el.clientHeight; };
  size(); addEventListener("resize", size);
  /* pixel-block dissolve over the info panel */
  function dissolve(html) {
    if (calm()) { info.innerHTML = html; return; }
    const r = px.getBoundingClientRect(), c = px.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
    px.width = r.width * dpr; px.height = r.height * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const bs = 14, cols = Math.ceil(r.width / bs), rows = Math.ceil(r.height / bs), cells = [];
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) cells.push([x, y, Math.random()]);
    const bg = getComputedStyle(document.body).getPropertyValue("--bg") || "#141614";
    let t0 = performance.now(), swapped = false;
    const step = t => {
      const k = Math.min(1, (t - t0) / 520);
      c.clearRect(0, 0, r.width, r.height); c.fillStyle = bg;
      const cover = k < .5 ? k * 2 : (1 - k) * 2;
      for (const [x, y, rnd] of cells) if (rnd < cover) c.fillRect(x * bs, y * bs, bs, bs);
      if (k >= .5 && !swapped) { swapped = true; info.innerHTML = html; }
      if (k < 1) requestAnimationFrame(step); else c.clearRect(0, 0, r.width, r.height);
    };
    requestAnimationFrame(step);
  }
  function pick(i) {
    sel = i; recs.forEach((b, k) => b.classList.toggle("on", k === i));
    if (i < 0) { dissolve(idleHTML(N)); return; }
    const a = -i / N * Math.PI * 2 + Math.PI / 2;           /* bring to front (bottom of ellipse) */
    let d = ((a - rot) % (Math.PI * 2) + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    target = rot + d; dissolve(infoHTML(list[i]));
  }
  function frame() {
    if (!document.body.contains(el)) { cancelAnimationFrame(raf); return; }
    if (target !== null) { rot += (target - rot) * .09; if (Math.abs(target - rot) < .0005) { rot = target; target = null; } }
    else if (!drag) { spd += ((sel < 0 && hover < 0 ? 1 : 0) - spd) * .035; rot += vel * spd; }
    const k_ = api.shrink, mob = W < 768, R = (mob ? W * .4 : Math.min(W * (opt.rf || .42), opt.max || 620)) * k_, cx = W / 2, cy = mob ? H * .3 : H / 2, base = (mob ? Math.max(66, W * .17) : Math.min(170, Math.max(84, W * .11))) * (N < 10 ? 1.3 : 1), tilt = mob ? .55 : (opt.tilt || .42);
    dim += ((sel >= 0 ? 1 : 0) - dim) * .1;
    recs.forEach((b, i) => {
      const a = rot + i / N * Math.PI * 2, x = Math.cos(a), z = Math.sin(a);       /* z: -1 back, +1 front */
      hv[i] += ((i === hover ? 1 : 0) - hv[i]) * .12; sv[i] += ((i === sel ? 1 : 0) - sv[i]) * .1;
      const lift = Math.max(hv[i], sv[i]), depth = (z + 1) / 2;
      /* phones: the picked record grows and rises into the middle of the ring, so it reads as the focus */
      const up = mob ? sv[i] : 0;
      const sc = (.62 + .38 * depth) * (1 + .14 * hv[i] + .24 * sv[i]) * (1 + .7 * up);
      const px_ = cx + x * R, py = cy + z * R * tilt * (1 - .95 * up) - 10 * hv[i] - up * base * .12;
      b.style.transform = `translate(${px_ - base / 2}px,${py - base / 2}px) scale(${sc * (.15 + .85 * k_)}) rotate(${x * -4 * (1 - lift)}deg)`;
      b.style.width = b.style.height = base + "px";
      b.style.zIndex = Math.round(depth * 100) + (i === sel ? 300 : i === hover ? 200 : 0);
      const op = .45 + .55 * depth;
      b.style.opacity = (op + (1 - op) * lift - dim * (1 - sv[i]) * (mob ? .55 : .35)) * Math.min(1, k_ * 1.6);
      const gs = (.55 + .45 * dim) * (1 - lift), br = (.55 + .45 * depth) + (1 - (.55 + .45 * depth)) * lift;
      b.style.filter = `grayscale(${gs.toFixed(3)}) brightness(${br.toFixed(3)})`;
    });
    raf = requestAnimationFrame(frame);
  }
  /* featured tour: when the ring comes into view it steps through the featured
     records on its own (front + info), until the visitor touches anything */
  const tourIdx = opt.tour && pickId == null ? list.map((w, i) => [w.featured, i]).filter(a => a[0]).sort((a, b) => a[0] - b[0]).map(a => a[1]) : [];
  let tourOn = tourIdx.length > 0 && !calm(), tourT = 0, tourK = 0, vis = false;
  const stopTour = () => { tourOn = false; clearTimeout(tourT); };
  const tourNext = () => {
    if (!tourOn || !vis || !document.body.contains(el)) return;
    if (hover >= 0) { tourT = setTimeout(tourNext, 1500); return; }   /* wait while a cover is under the mouse */
    pick(tourIdx[tourK % tourIdx.length]); tourK++; tourT = setTimeout(tourNext, 4600);
  };
  if (tourOn && "IntersectionObserver" in window) {
    const tio = new IntersectionObserver(es => {
      if (!document.body.contains(el)) { tio.disconnect(); return; }
      const v = es[0].isIntersecting;
      if (v && !vis) { vis = true; clearTimeout(tourT); tourT = setTimeout(tourNext, tourK ? 1400 : 900); }
      else if (!v && vis) { vis = false; clearTimeout(tourT); }
    }, { threshold: .45 });
    tio.observe(el);
  }
  /* input: drag to spin (with inertia), wheel spins, click picks */
  el.addEventListener("pointerdown", e => {
    /* links in the credit (YouTube / Spotify / Melon) must get their own click: don't grab the pointer for a spin */
    if (e.target.closest && e.target.closest(".info a, .info button")) return;
    stopTour(); drag = { x: e.clientX, r: rot, t: performance.now(), moved: 0 }; target = null; el.setPointerCapture(e.pointerId);
  });
  el.addEventListener("pointermove", e => {
    if (!drag) return;
    const dx = e.clientX - drag.x; drag.moved = Math.max(drag.moved, Math.abs(dx));
    /* spinning lets go of the picked record: it drops back into its slot and travels with the ring */
    if (sel >= 0 && drag.moved > 8) pick(-1);
    const nr = drag.r - dx / Math.max(W, 1) * Math.PI * 1.6; vel = (nr - rot) * .9 || vel; rot = nr;
  });
  const end = e => {
    if (!drag) return;
    const moved = drag.moved; drag = null;
    if (moved < 6) {
      const hit = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.classList && n.classList.contains("rec") && el.contains(n));
      if (hit) pick(+hit.dataset.i); else if (!e.target.closest(".info a")) pick(-1);
    } else { vel = Math.max(-.03, Math.min(.03, vel)); const decay = () => { if (drag || target !== null) return; vel *= .95; if (Math.abs(vel) > .0016) requestAnimationFrame(decay); else vel = calm() ? 0 : .0016 * Math.sign(vel || 1); }; decay(); }
  };
  el.addEventListener("pointerup", end); el.addEventListener("pointercancel", () => drag = null);
  el.addEventListener("wheel", e => { if (!e.shiftKey && Math.abs(e.deltaX) < Math.abs(e.deltaY)) return; e.preventDefault(); stopTour(); rot -= (e.deltaX || e.deltaY) * .002; }, { passive: false });
  recs.forEach((b, i) => {
    b.addEventListener("pointerenter", () => { hover = i; PX() && depix($("img", b), 380, 16); }); b.addEventListener("pointerleave", () => hover === i && (hover = -1));
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); stopTour(); pick(i); } });
  });
  el.tabIndex = -1;
  el.addEventListener("keydown", e => { stopTour(); if (e.key === "ArrowRight") pick(((sel < 0 ? -1 : sel) + 1) % N); if (e.key === "ArrowLeft") pick(((sel < 0 ? 0 : sel) - 1 + N) % N); if (e.key === "Escape") pick(-1); });
  info.innerHTML = idleHTML(N);
  frame();
  if (pickId != null) setTimeout(() => pick(pickId), 400);
  api.pick = i => { stopTour(); pick(i); }; api.stopTour = stopTour; return api;
}

/* ---------------- ABOUT ---------------- */
let lang = "ko";
pages.about = () => `
<section class="ab-hero wrap">
  <h1 data-head><span class="ln"><span>${esc(P.motto[0])}</span></span><span class="ln r"><span>${esc(P.motto[1])}</span></span></h1>
</section>
<section class="ab-spec wrap">
  <div class="grid">
    <div class="ab-side">
      <a class="ig" href="${esc(P.instagram.url)}" target="_blank" rel="noopener" translate="no" aria-label="인스타그램 ${esc(P.instagram.label)} (새 탭)"><span class="ig-k mono">Instagram</span><span class="ig-h">${esc(P.instagram.label)}<i aria-hidden="true">↗</i></span></a>
      <p class="mono mute">Profile</p>
      <div class="lang" role="group" aria-label="소개 언어"><button data-lang="ko" aria-pressed="${lang === "ko"}">KOR</button><button data-lang="en" aria-pressed="${lang === "en"}">ENG</button></div>
    </div>
    <div class="ab-bio" id="bio">${bioHTML()}</div>
    <div class="ab-nums" data-fade>
      <div><b>${WORKS.length}</b><span class="mono mute">Credits on file</span></div>
      <div><b>5</b><span class="mono mute">Years in K-Pop</span></div>
      <div><b>${roleCount("Guitar")}</b><span class="mono mute">Session guitar credits</span></div>
    </div>
  </div>
  <dl class="ab-table">
    <div data-rev><dt class="mono mute">Name</dt><dd>KNOWN</dd></div>
    <div data-rev><dt class="mono mute">Position</dt><dd>Composer · Producer · Session guitarist</dd></div>
    <div data-rev><dt class="mono mute">Affiliation</dt><dd>${esc(P.affiliation)}</dd></div>
    <div data-rev><dt class="mono mute">Background</dt><dd>${esc(P.education)}</dd></div>
    <div data-rev><dt class="mono mute">Fields</dt><dd>${P.fields.map(esc).join(", ")}</dd></div>
    <div data-rev><dt class="mono mute">Base</dt><dd>${esc(P.location)}</dd></div>
  </dl>
  <figure class="ab-img grid"><div class="fr"><img src="${esc(D.images.about)}" alt="" loading="lazy" data-par></div><figcaption class="mono mute">Form follows the sound.<br>소리가 형태를 만든다.</figcaption></figure>
</section>
<section class="alt pr sec">
  <div class="wrap">
    <p class="mono" style="margin:0 0 clamp(28px,4vw,56px)">Music direction</p>
    <div class="grid">${P.principles.map((p, i) => `<div data-rev><span class="mono">0${i + 1}</span><h3>${esc(p.k)}</h3><p lang="ko">${esc(p.t)}</p><p class="e">${esc(p.e)}</p></div>`).join("")}</div>
  </div>
</section>
${footer()}`;
function bioHTML() { return `<div lang="${lang}">${P.bio[lang].map(t => `<p>${esc(t)}</p>`).join("")}</div>`; }

/* ---------------- CONTACT ---------------- */
pages.contact = () => `
<section class="ct wrap">
  <div class="grid ct-top">
    <h1 data-head>${lines(["Let's make", "the next one."])}</h1>
    <p data-fade>곡 의뢰, 협업, 퍼블리싱 문의는 이메일로 보내 주세요.<br><span class="mute">For song requests, collaborations and publishing inquiries, please reach out by email.</span></p>
  </div>
  <div>
    <a class="mailbig fit" href="mailto:${esc(P.email)}" data-cursor="Write">${esc(P.email)}</a>
    <div class="ct-row">
      <div><span class="mono mute">Business email</span><b>${esc(P.email)}</b><button class="btn" id="copy" type="button">Copy email</button></div>
      <div><span class="mono mute">Instagram</span><b><a href="${esc(P.instagram.url)}" target="_blank" rel="noopener">${esc(P.instagram.label)} ↗</a></b></div>
      <div><span class="mono mute">SoundCloud</span>${P.soundcloud ? `<b><a href="${esc(P.soundcloud.url)}" target="_blank" rel="noopener">${esc(P.soundcloud.label)} ↗</a></b>` : `<b class="mute">Not linked yet</b>`}</div>
    </div>
  </div>
  <p class="mono mute" style="margin:40px 0 max(20px,env(safe-area-inset-bottom))">© ${new Date().getFullYear()} KNOWN · Seoul</p>
</section>`;

/* ---------------- 404 ---------------- */
pages.nf = () => `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="wavy"><feTurbulence id="turb" type="fractalNoise" baseFrequency="0.004 0.04" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="46" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
<section class="nf wrap"><h1 data-head style="filter:url(#wavy)">${lines(["404"])}</h1><p class="mono">Signal not found. 찾는 페이지가 없어요.</p><p><a class="btn" href="#home">Back to KNOWN <span class="arrow">→</span></a></p></section>`;

/* =====================================================================
   ROUTER + TRANSITIONS
   ===================================================================== */
const parse = () => {
  const h = decodeURIComponent(location.hash.slice(1));
  if (!h || h === "home" || h === "main") return { page: "home" };
  if (h.startsWith("work-")) return { page: "work", id: h.slice(5) };
  return ["works", "about", "contact"].includes(h) ? { page: h } : { page: "nf" };
};
const titles = { home: "KNOWN® — Sound is identity", works: "Credits — KNOWN®", about: "About — KNOWN®", contact: "Contact — KNOWN®", nf: "404 — KNOWN®" };
let current = null, busy = false, pendingRoute = false;

/* Safari's toolbar (iOS 26) takes its colour from the page background and does not notice
   panels that slide by transform, so the page colour follows the panel on screen */
function tint(light) {
  const cs = getComputedStyle(document.documentElement), c = (light ? cs.getPropertyValue("--alt") : cs.getPropertyValue("--bg")).trim() || "#131513";
  document.documentElement.style.backgroundColor = c; document.body.style.backgroundColor = c;
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = c;
}
function render(r) {
  tint(false);
  dropAway(true); deckAt = 0;
  deckOff(); noiseOff(); clearTimeout(heroGl);
  if (ST) ST.getAll().forEach(t => t.kill());
  view.innerHTML = r.page === "work" ? pages.work(r.id) : pages[r.page]();
  const w = r.page === "work" && WORKS.find(x => x.id === r.id);
  document.title = w ? `${w.title} — ${w.artist} | KNOWN®` : titles[r.page];
  $$("[data-nav]").forEach(a => a.toggleAttribute("aria-current", false));
  const nav = $(`[data-nav="${r.page === "work" ? "works" : r.page}"]`); if (nav) nav.setAttribute("aria-current", "page");
  document.body.dataset.page = r.page; current = r;
  window.scrollTo(0, 0);
  bind[r.page]?.(r);
  fitAll();
  if (PX()) { fitHeads(); pixify(); pixImages(); }
  enterMotion();
}

function go(first) {
  const r = parse();
  closeSheet();
  if (first || calm()) { render(r); if (!first) $("#main").focus({ preventScroll: true }); return; }
  if (busy) { pendingRoute = true; return; }
  busy = true;
  const done = () => { busy = false; if (pendingRoute) { pendingRoute = false; go(); } };
  const swap = () => { render(r); $("#main").focus({ preventScroll: true }); };
  if (PX() || r.page === "works" || r.page === "work") pixelSwap(swap, done);
  else G.timeline()
    .to(view, { opacity: 0, y: -10, duration: .32, ease: "power2.in" })
    .add(swap)
    .fromTo(view, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, ease: "power3.out", clearProps: "transform" })
    .add(done);
}
/* pixel-block glitch (Works only): the screen breaks into blocks, the page swaps
   underneath, then the blocks fall away in random order — a few flicker light */
function pixelSwap(swap, done) {
  const cv = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  cv.className = "pxwipe"; cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const bs = PX() ? Math.max(20, Math.round(W / 40)) : Math.max(22, Math.round(W / 48)), cols = Math.ceil(W / bs), rows = Math.ceil(H / bs);
  const bg = getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#131513";
  const cells = []; for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const dx = (x / cols - .5), dy = (y / rows - .5);                       /* bias: centre resolves first */
    cells.push({ x, y, t: Math.random() * .75 + Math.hypot(dx, dy) * .35, f: Math.random() < .06 });
  }
  const draw = (k, out) => {
    c.clearRect(0, 0, W, H);
    for (const e of cells) {
      const on = out ? e.t > k : e.t < k;
      if (!on) continue;
      const edge = Math.abs(e.t - k) < .08;                                    /* blocks at the front of the wave flicker */
      c.fillStyle = edge && e.f ? (PX() ? "#fff" : "#e9ece9") : edge && Math.random() < .35 ? (PX() ? "#1d1d1d" : "#2c312d") : bg;
      c.fillRect(e.x * bs, e.y * bs, bs + .5, bs + .5);
    }
  };
  const run = (dur, out, next) => { const t0 = performance.now(); const st = t => { const k = Math.min(1.12, (t - t0) / dur * 1.12); draw(k, out); if (k < 1.12) requestAnimationFrame(st); else next(); }; requestAnimationFrame(st); };
  run(380, false, () => { swap(); run(560, true, () => { cv.remove(); done(); }); });
}
addEventListener("hashchange", () => go());

/* "smear" typography: glyphs drawn solid at the bottom, a thin slice of them
   stretched upward into vertical light streaks (scan / photocopy drag) */
function smear(cv, text, opt = {}) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const fam = getComputedStyle(document.documentElement).getPropertyValue("--display");
  let fs = 200; c.font = `900 ${fs}px ${fam}`;
  fs = Math.min(fs * (W * (opt.fill || .92)) / c.measureText(text).width, H * .62);
  c.font = `900 ${fs}px ${fam}`; c.textBaseline = "alphabetic"; c.fillStyle = "#fff";
  const tw = c.measureText(text).width, x = opt.align === "left" ? 0 : (W - tw) / 2, base = H - fs * .12;
  c.fillText(text, x, base);
  const top = base - fs * .72, sy = top + fs * (opt.cut || .16), streak = top + fs * .1;
  c.globalAlpha = .9;
  c.drawImage(cv, x * dpr, sy * dpr, tw * dpr, 2 * dpr, x, 0, tw, sy);           // stretch one slice up
  c.globalAlpha = 1; c.globalCompositeOperation = "destination-out";
  const gr = c.createLinearGradient(0, 0, 0, streak); gr.addColorStop(0, "rgba(0,0,0,.92)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gr; c.fillRect(0, 0, W, streak);
  for (let i = 0; i < 26; i++) { const yy = Math.random() * sy; c.fillStyle = `rgba(0,0,0,${Math.random() * .6})`; c.fillRect(0, yy, W, 1 + Math.random() * 3); }
  c.globalCompositeOperation = "source-over";
}

/* hero: vertical light streaks rising off the real wordmark (same letters, same widths) */
function streaks(cv, mark) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = cv.clientWidth, H = cv.clientHeight;
  cv.width = W * dpr; cv.height = H * dpr;
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  const off = document.createElement("canvas"), mb = mark.getBoundingClientRect(), cb = cv.getBoundingClientRect();
  off.width = W; off.height = 40;
  const o = off.getContext("2d"); o.fillStyle = "#fff"; o.textBaseline = "top";
  const st = getComputedStyle(mark), fs = parseFloat(st.fontSize);
  o.font = `900 ${fs}px ${st.fontFamily}`;
  $$(".l", mark).forEach(l => { const r = l.getBoundingClientRect(); o.save(); o.translate(r.left - cb.left, 0); o.font = `900 ${fs}px ${st.fontFamily}`; o.fillText(l.textContent, 0, -fs * .2); o.restore(); });
  c.drawImage(off, 0, 8, W, 2, 0, 0, W, H);
  c.globalCompositeOperation = "destination-out";
  const gr = c.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "rgba(0,0,0,1)"); gr.addColorStop(.75, "rgba(0,0,0,.15)"); gr.addColorStop(1, "rgba(0,0,0,0)");
  c.fillStyle = gr; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 30; i++) { c.fillStyle = `rgba(0,0,0,${Math.random() * .7})`; c.fillRect(0, Math.random() * H, W, 1 + Math.random() * 4); }
  c.globalCompositeOperation = "source-over";
}

/* controlled glitch: three short slice offsets on a heading, then rest */
function glitch(el) {
  if (calm() || !el) return;
  const tl = G.timeline();
  [[8, 30, -14], [52, 18, 10], [24, 50, -6]].forEach(([top, h, x], i) => {
    tl.set(el, { clipPath: `inset(${top}% 0 ${100 - top - h}% 0)`, x }, i * .05);
  });
  tl.set(el, { clipPath: "none", x: 0 }, .16);
}

/* entrance + scroll reveals */
let noIntro = false;
function enterMotion() {
  /* coming back from pixel mode: leave the hero exactly as a fresh visit shows it (its small labels stay hidden) */
  if (noIntro) { if (!PX() && G) G.set(".p-hero [data-fade]", { opacity: 0 }); return; }
  if (calm()) return;
  if (PX()) {
    $$("[data-fade]").forEach(el => G.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .5, delay: .3, ease: "steps(5)", scrollTrigger: { trigger: el, start: "top 92%" } }));
    $$("[data-rev]").forEach(el => G.fromTo(el, { opacity: 0 }, { opacity: 1, duration: .5, ease: "steps(5)", scrollTrigger: { trigger: el, start: "top 90%" } }));
  } else {
  const heads = $$("[data-head]");
  heads.forEach((h, i) => {
    G.fromTo($$(".ln>span", h), { yPercent: 108, skewY: 7 }, { yPercent: 0, skewY: 0, duration: 1.15, ease: "expo.out", stagger: .08, delay: .05 + i * .05,
      scrollTrigger: i === 0 ? undefined : { trigger: h, start: "top 85%" } });
  });
  $$("[data-fade]").forEach(el => G.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .9, delay: .35, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 92%" } }));
  $$("[data-rev]").forEach(el => G.fromTo(el, { opacity: 0, y: 28 }, { opacity: 1, y: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%" } }));
  $$("[data-par]").forEach(img => G.fromTo(img, { yPercent: -10 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true } }));
  const big = $(".foot .big"); if (big) G.fromTo(big, { yPercent: 60 }, { yPercent: 16, ease: "none", scrollTrigger: { trigger: big, start: "top bottom", end: "bottom bottom", scrub: true } });
  }
}

/* ---------- pixel identity ---------- */
const PIXSET = [
  ["[data-head] .ln>span", { cpe: 22, gap: .1 }],
  [".wk-meta b, .ab-nums b", { cpe: 18, spread: 4, gap: .1 }],
  [".foot .big span", { cpe: 26, color: "#222", hover: false }],
  [".mailbig", { cpe: 22, gap: .1 }],
];
const pio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  const p = e.target._pix; if (!p) return;
  const decked = document.body.classList.contains("decked");
  if (e.isIntersecting) { if (!e.target._seen || decked) { e.target._seen = 1; p.reveal(); } }
  else if (decked) e.target._seen = 0;
}), { threshold: .25 }) : null;
/* pixel headings never wrap: shrink a heading until its longest line fits */
function fitHeads() {
  $$("[data-head]", view).forEach(h => {
    h.style.fontSize = "";
    let worst = 1;
    $$(".ln>span", h).forEach(s => { const rg = document.createRange(); rg.selectNodeContents(s); const w = rg.getBoundingClientRect().width, a = s.clientWidth; if (a && w > a) worst = Math.max(worst, w / a); });
    if (worst > 1) h.style.fontSize = parseFloat(getComputedStyle(h).fontSize) / worst * .97 + "px";
  });
}
function pixify() {
  if (!window.PIX) return;
  PIXSET.forEach(([sel, o]) => $$(sel, view).forEach(s => {
    const t = s.children.length === 1 && s.children[0].matches(".in") ? s.children[0] : s;
    if (t._pix) return;
    PIX.make(t, { ...o, reveal: !pio ? false : o.reveal });
    if (pio && !calm()) pio.observe(t); else PIX.get(t).show();
  }));
}
/* images resolve from coarse blocks to full resolution */
let pxN = 0;
function depix(el, dur = 700, from = 24) {
  if (!el || calm() || el._dpx) return;
  const src = $("#pixelate"), f = src.cloneNode(true), id = "pxf" + (++pxN);
  f.id = id; f.querySelectorAll("[id]").forEach(n => n.removeAttribute("id")); src.parentNode.appendChild(f);
  const [fl, co, , , mo] = f.children, base = getComputedStyle(el).filter;
  const set = n => { fl.setAttribute("x", n / 2); fl.setAttribute("y", n / 2); co.setAttribute("width", n); co.setAttribute("height", n); mo.setAttribute("radius", n / 2); };
  const steps = []; for (let n = from; n > 1.5; n = Math.round(n * .72)) steps.push(n);
  el._dpx = 1; set(steps[0]); el.style.filter = `url(#${id})` + (base && base !== "none" ? " " + base : "");
  const t0 = performance.now(); let k = -1;
  const tick = t => {
    const p = Math.max(0, Math.min(1, (t - t0) / dur)), w = Math.min(steps.length - 1, Math.floor(p * steps.length));
    if (w !== k) { k = w; set(steps[k]); }
    if (p < 1) requestAnimationFrame(tick); else { el.style.filter = ""; f.remove(); el._dpx = 0; }
  };
  requestAnimationFrame(tick);
}
const iio = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { iio.unobserve(e.target); depix(e.target, 900); } }), { threshold: .3 }) : null;
const pixImages = () => { blockImages(); iio && !calm() && $$(".band img, .ab-img img", view).forEach(i => iio.observe(i)); };
/* pixel mode shows every picture as a block field: each image is redrawn into a
   small canvas (nearest-neighbour), swapped in as a data URL, cached per source */
const blockCache = new Map();
function blockImages() {
  $$("img", view).forEach(img => {
    if (img.classList.contains("pxi") || img.closest(".hero-bg")) return;
    const run = () => {
      const src = img.currentSrc || img.src; if (!img.naturalWidth || src.startsWith("data:")) return;
      const cover = !!img.closest(".rec,.tcov,.oc,.core,.cvr");
      const cols = cover ? 44 : Math.max(48, Math.round((img.clientWidth || 600) / 7));
      const key = src + "|" + cols;
      let url = blockCache.get(key);
      if (!url) {
        const rows = Math.max(1, Math.round(cols * img.naturalHeight / img.naturalWidth));
        const s = document.createElement("canvas"); s.width = cols; s.height = rows;
        const c = s.getContext("2d"); c.imageSmoothingQuality = "high"; c.drawImage(img, 0, 0, cols, rows);
        const o = document.createElement("canvas"); o.width = cols * 8; o.height = rows * 8;
        const d = o.getContext("2d"); d.imageSmoothingEnabled = false; d.drawImage(s, 0, 0, o.width, o.height);
        try { url = o.toDataURL("image/png"); } catch (e) { return; }
        blockCache.set(key, url);
      }
      img.dataset.src0 = src; img.srcset = ""; img.src = url; img.classList.add("pxi");
    };
    img.complete && img.naturalWidth ? run() : img.addEventListener("load", run, { once: true });
  });
}

/* fit text to its container width */
function fitAll() {
  $$(".fit").forEach(el => {
    el.style.fontSize = "100px"; el.style.width = "max-content";
    const w = el.getBoundingClientRect().width; el.style.width = "";
    const cs = getComputedStyle(el.parentElement), cw = el.parentElement.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (w) el.style.fontSize = (100 * cw / w) * (el.classList.contains("mailbig") ? (PX() ? (innerWidth < 768 ? .88 : .6) : .985) : 1) + "px";
  });
}
let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(() => { fitAll(); if (PX()) { fitHeads(); PIX.relayout(); } ST && ST.refresh(); }, 120); });
document.fonts && document.fonts.ready.then(() => { fitAll(); if (PX()) { fitHeads(); PIX.relayout(); } ST && ST.refresh(); });

/* =====================================================================
   PAGE BINDINGS
   ===================================================================== */
const bind = {};

bind.home = () => {
  bind.about();
  if (PX()) return homePixel();
  heroNoise();
  const mark = $("#mark"), letters = $$(".l", mark), hero = $("#hero");
  if (calm() || noIntro) { homeOrbit(); return; }
  /* entrance (motion graphic): a hairline draws, then KNOWN assembles from
     horizontal slices sliding in from both sides, blurred, then snaps sharp */
  fitAll();
  const box = mark.parentElement, N = 9;
  const line = document.createElement("i"); line.className = "hline"; box.appendChild(line);
  const slices = Array.from({ length: N }, (_, k) => {
    const c = mark.cloneNode(true); c.removeAttribute("id"); c.setAttribute("aria-hidden", "true"); c.classList.add("slice");
    const t = k / N * 100, b = 100 - (k + 1) / N * 100;
    c.style.clipPath = `inset(${t - .5}% 0 ${b - .5}% 0)`; box.appendChild(c); return c;
  });
  G.set(mark, { opacity: 0 });
  const tl = G.timeline({ delay: .2, onComplete: () => { slices.forEach(c => c.remove()); line.remove(); } });
  tl.fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: .55, ease: "expo.inOut" })
    .fromTo(slices, { x: k => (k % 2 ? 1 : -1) * innerWidth * (.35 + Math.random() * .4), opacity: 0, filter: "blur(10px)" },
      { x: 0, opacity: 1, filter: "blur(0px)", duration: 1.1, ease: "expo.out", stagger: { each: .04, from: "center" } }, "-=.15")
    .to(line, { opacity: 0, duration: .3 }, "-=.6")
    .set(mark, { opacity: 1 }).set(slices, { opacity: 0 });
  G.fromTo(".hero-bg img", { scale: 1.25, opacity: 0 }, { scale: 1.08, opacity: 1, duration: 2.2, ease: "power3.out" });
  /* scroll: wordmark stretches, background drifts */
  G.to(".hero-bg img", { yPercent: 12, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true } });
  homeOrbit();
};
/* living grain on the hero: film grain that re-rolls ~16 times a second,
   a few dust specks drifting through the light, and a faint scan band */
let noiseOff = () => {};
function heroNoise() {
  noiseOff();
  const offs = $$(".hero-noise").map(cv => grainOn(cv, cv.closest(".panel") || cv.closest("#hero") || cv.parentElement));
  noiseOff = () => offs.forEach(f => f && f());
}
function grainOn(cv, hero) {
  const c = cv.getContext("2d"), T = 192, tiles = [];
  for (let n = 0; n < 6; n++) {
    const t = document.createElement("canvas"); t.width = t.height = T;
    const x = t.getContext("2d"), im = x.createImageData(T, T), d = im.data;
    for (let i = 0; i < d.length; i += 4) { const v = (Math.random() + Math.random() + Math.random()) / 3 * 255; d[i] = d[i + 1] = d[i + 2] = v; d[i + 3] = 255; }
    x.putImageData(im, 0, 0); tiles.push(c.createPattern(t, "repeat"));
  }
  let W = 0, H = 0, dust = [];
  const size = () => {
    W = cv.width = Math.ceil(cv.clientWidth / 2); H = cv.height = Math.ceil(cv.clientHeight / 2);
    dust = Array.from({ length: Math.round(W * H / 9000) }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() < .85 ? .6 : 1.2, vx: (Math.random() - .5) * .08, vy: -.02 - Math.random() * .06, p: Math.random() * 6.28 }));
  };
  size();
  let band = -1, raf = 0, last = 0, vis = true;
  const frame = ts => {
    raf = requestAnimationFrame(frame);
    if (!vis || ts - last < 110) return; last = ts;
    const k = tiles[(Math.random() * tiles.length) | 0];
    c.save(); c.translate(-Math.random() * T | 0, -Math.random() * T | 0);
    c.fillStyle = k; c.fillRect(0, 0, W + T, H + T); c.restore();
    /* a light flicker over the whole frame, like an old projector */
    c.fillStyle = `rgba(${Math.random() < .5 ? "255,255,255" : "0,0,0"},${Math.random() * .02})`; c.fillRect(0, 0, W, H);
    for (const p of dust) {
      p.x += p.vx * 3; p.y += p.vy * 3; p.p += .12;
      if (p.y < -2) { p.y = H + 2; p.x = Math.random() * W; } if (p.x < -2) p.x = W + 2; if (p.x > W + 2) p.x = -2;
      const a = .35 + .45 * Math.abs(Math.sin(p.p)); c.fillStyle = `rgba(255,255,255,${a})`; c.fillRect(p.x, p.y, p.r, p.r);
    }
    if (band < 0 && Math.random() < .004) band = 0;
    if (band >= 0) { const y = band * H; c.fillStyle = "rgba(255,255,255,.22)"; c.fillRect(0, y, W, 2); c.fillStyle = "rgba(255,255,255,.06)"; c.fillRect(0, y - 10, W, 10); band += .03; if (band > 1.05) band = -1; }
  };
  if (calm()) { frame(1e9); cancelAnimationFrame(raf); return null; }
  raf = requestAnimationFrame(frame);
  const io = new IntersectionObserver(e => vis = e[0].isIntersecting); io.observe(hero);
  const rs = () => size(); addEventListener("resize", rs);
  return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener("resize", rs); };
}

function homePixel() {
  const mark = $("#mark"), hero = $("#hero");
  fitAll();
  heroBg();
  const letters = window.PIX ? $$(".l", mark).map(l => PIX.make(l, { cpe: 34, gap: .09, pad: .35, spread: 7, rad: 10, reveal: false })) : [];
  if (calm() || noIntro) { letters.forEach(p => p.show()); homeOrbit(); return; }
  /* the one orchestrated moment: KNOWN assembles out of a field of cells,
     snapping to the grid as it lands, then a single controlled glitch */
  letters.forEach(p => p.hide());
  setTimeout(() => letters.forEach((p, i) => setTimeout(() => p.reveal("scatter", 1.7), i * 70)), 250);
  PIX.scramble($("#heroLine"), 900);
  const glitchAll = () => {
    const bands = Array.from({ length: 2 + (Math.random() * 2 | 0) }, () => { const a = Math.random() * .85; return [a, a + .06 + Math.random() * .14, Math.round((Math.random() < .5 ? -1 : 1) * (1 + Math.random() * 3))]; });
    letters.forEach(p => p.glitch(bands)); setTimeout(() => letters.forEach(p => p.glitch(bands.map(b => [b[0], b[1], -Math.sign(b[2])]))), 150);
  };
  setTimeout(glitchAll, 2500);
  const loopG = () => { heroGl = setTimeout(() => { if (!mark.isConnected) return; if (document.body.dataset.page === "home" && !document.hidden) glitchAll(); loopG(); }, 5000 + Math.random() * 4000); };
  clearTimeout(heroGl); loopG();
  homeOrbit();
}
let heroGl = 0;
/* the misty photo, reduced to a coarse block field behind the wordmark */
function heroBg() {
  $$(".hero-bg").forEach((bg, n) => {
    const cv = $(".hero-px", bg), img = $("img", bg); if (!cv || !img) return;
    const draw = () => {
      const W = cv.clientWidth, H = cv.clientHeight; if (!W || !img.naturalWidth) return;
      const cols = Math.max(24, Math.round(W / 12)), rows = Math.round(cols * H / W);
      cv.width = cols; cv.height = rows;
      const c = cv.getContext("2d"), ir = img.naturalWidth / img.naturalHeight, cr = cols / rows;
      let sw = img.naturalWidth, sh = img.naturalHeight, sx = 0, sy = 0;
      if (ir > cr) { sw = sh * cr; sx = (img.naturalWidth - sw) / 2; } else { sh = sw / cr; sy = (img.naturalHeight - sh) / 2; }
      c.filter = "grayscale(1) contrast(1.15)"; c.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    };
    img.complete ? draw() : img.addEventListener("load", draw, { once: true });
    heroBg._d = heroBg._d || []; if (heroBg._d[n]) removeEventListener("resize", heroBg._d[n]); heroBg._d[n] = draw; addEventListener("resize", draw);
    if (!calm() && n === 0) G.fromTo(cv, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "steps(6)" });
  });
}
let lastMX = -1, lastMY = -1;
addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; requestAnimationFrame(() => { lastMX = e.clientX; lastMY = e.clientY; }); }, { passive: true });
/* featured layer: five columns sit in front of the archive ring. One opens at a
   time (hover / tap). Dragging the layer up (or the first scroll/swipe forward)
   sends the columns up and away and brings the ring forward; scrolling back
   drops them in again. */
const FL = { on: () => false, ready: () => false, hide() {}, show() {}, arrive() {}, reset() {}, step: () => false };
function featCols() {
  const stage = $(".sel-stage"), wrap = $(".fcols"); if (!stage || !wrap) { FL.ready = () => false; return; }
  const cols = $$(".fcol", wrap), ring = $(".orbit", stage), touch = matchMedia("(hover: none)").matches;
  let on = true, busy = false;
  /* phones: the cover is sized to leave room for the text below it, so they never overlap */
  const fitText = c => { const f = $(".fin", c); if (f) c.style.setProperty("--finh", f.scrollHeight + "px"); };
  const open = c => {
    if (c.classList.contains("open")) return;
    cols.forEach(x => x.classList.toggle("open", x === c)); wrap.classList.add("has-open");
    if (innerWidth < 768) fitText(c);
    if (!calm() && innerWidth >= 768) depix($("img.fsq", c), 520, 22);
  };
  /* the group widens as a column opens, so columns slide under a still cursor:
     after each open, wait for the layout to settle, then open whatever is under the pointer */
  let settle = 0, px_ = 0, py_ = 0;
  wrap.addEventListener("pointermove", e => { px_ = e.clientX; py_ = e.clientY; });
  const hoverOpen = c => {
    if (performance.now() < settle) return;
    open(c); settle = performance.now() + 180;
    setTimeout(() => { const u = document.elementFromPoint(px_, py_); const cc = u && u.closest && u.closest(".fcol"); if (cc && cc !== c && wrap.contains(cc) && !drag) hoverOpen(cc); }, 200);
  };
  cols.forEach(c => {
    /* open only on a real mouse movement: when the page slides in under a still cursor the
       browser reports the column as hovered, which must not open it */
    c.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse" || drag || c.classList.contains("open")) return;
      if (e.clientX === lastMX && e.clientY === lastMY) return;
      px_ = e.clientX; py_ = e.clientY; hoverOpen(c);
    });
    c.addEventListener("focus", () => open(c));
    c.addEventListener("click", e => {
      if (moved > 6) { e.preventDefault(); return; }
      /* only "View credit" leads to the credit page; a click anywhere else on the column stays here
         (keyboard Enter on the focused column still opens the credit) */
      if (e.detail !== 0 && !e.target.closest(".fgo")) { e.preventDefault(); if (!c.classList.contains("open")) open(c); return; }
      if (touch && !c.classList.contains("open")) { e.preventDefault(); open(c); }
    });
  });
  /* video: the bar in the open column loads YouTube in the empty space above the title (only on press).
     Phones hand the video to the YouTube app. Closing the column, lifting the layer or leaving the page stops it. */
  const stopVid = c => { if (!c.classList.contains("vid")) return; const f = $(".fvid", c); if (f) f.remove(); c.classList.remove("vid"); const b = $(".fpl", c); if (b) { $(".fpl-t", b).textContent = "Play video"; $(".pb", b).textContent = "▶"; b.setAttribute("aria-pressed", "false"); } };
  const stopAll = () => cols.forEach(stopVid);
  const playVid = (c, b) => {
    if (c.classList.contains("vid")) return stopVid(c);
    if (touch || innerWidth < 768) return void window.open(`https://www.youtube.com/watch?v=${b.dataset.yt}`, "_blank", "noopener");
    stopAll();
    const v = document.createElement("span"); v.className = "fvid";
    v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0&modestbranding=1&playsinline=1" title="${esc(b.getAttribute("aria-label"))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
    $(".fin", c).prepend(v); c.classList.add("vid");
    $(".fpl-t", b).textContent = "Close video"; $(".pb", b).textContent = "✕"; b.setAttribute("aria-pressed", "true");
  };
  cols.forEach(c => {
    const b = $(".fpl", c); if (!b) return;
    const go = e => { e.preventDefault(); e.stopPropagation(); if (!c.classList.contains("open")) return; playVid(c, b); };
    b.addEventListener("click", go);
    b.addEventListener("pointerdown", e => e.stopPropagation());
    b.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") go(e); });
    new MutationObserver(() => { if (!c.classList.contains("open")) stopVid(c); }).observe(c, { attributes: true, attributeFilter: ["class"] });
  });
  if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) stopAll(); }), { threshold: .2 }).observe(stage);
  addEventListener("hashchange", stopAll);
  wrap.addEventListener("pointerleave", e => { if (e.pointerType !== "mouse" || drag || cols.some(x => x.classList.contains("vid"))) return; cols.forEach(x => x.classList.remove("open")); wrap.classList.remove("has-open"); });
  /* phones and tablets: nothing is open on arrival; a moment after the page settles the first work opens by itself */
  let arriveT = 0;
  FL.arrive = () => {
    if (!(touch || innerWidth < 768) || !on || cols.some(x => x.classList.contains("open"))) return;
    clearTimeout(arriveT); arriveT = setTimeout(() => { if (on && !cols.some(x => x.classList.contains("open"))) open(cols[0]); }, calm() ? 0 : 550);
  };
  FL.reset = () => { if (!(touch || innerWidth < 768)) return; clearTimeout(arriveT); cols.forEach(x => x.classList.remove("open")); wrap.classList.remove("has-open"); };
  const H = () => stage.clientHeight + 120;
  const hide = () => {
    if (!on || busy) return; stopAll(); on = false; busy = true; stage.classList.remove("feat-on"); stage.classList.add("feat-off");
    if (homeO) homeO.stopTour && homeO.stopTour();
    if (calm()) { G.set(cols, { y: -H(), opacity: 0 }); G.set(ring, { opacity: 1, scale: 1 }); busy = false; return; }
    G.to(cols, { y: -H(), opacity: 0, duration: .75, ease: "power3.in", stagger: { each: .07, from: "start" }, onComplete: () => busy = false });
    G.to(ring, { opacity: 1, scale: 1, duration: 1, delay: .35, ease: "expo.out" });
  };
  const show = () => {
    if (on || busy) return; on = true; busy = true; stage.classList.add("feat-on"); stage.classList.remove("feat-off");
    if (calm()) { G.set(cols, { y: 0, opacity: 1 }); G.set(ring, { opacity: .1, scale: .9 }); busy = false; return; }
    G.to(ring, { opacity: .1, scale: .9, duration: .6, ease: "power2.out" });
    G.fromTo(cols, { y: -H(), opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "expo.out", stagger: { each: .07, from: "end" }, onComplete: () => busy = false });
  };
  G.set(ring, { opacity: .1, scale: .9 });
  FL.on = () => on; FL.ready = () => document.body.contains(stage); FL.hide = hide; FL.show = show;
  FL.step = d => {
    const k = cols.findIndex(x => x.classList.contains("open")), n = (k < 0 ? 0 : k) + d;
    if (k < 0 && d > 0) { open(cols[0]); return true; }
    if (n < 0 || n >= cols.length) return false;
    open(cols[n]); return true;
  };
  addEventListener("resize", () => { const c = cols.find(x => x.classList.contains("open")); if (c && innerWidth < 768) fitText(c); });
  $(".feat-back", stage).addEventListener("click", show);
  /* drag up with the mouse: the columns follow the hand, release past the line to lift them away */
  let drag = null, moved = 0;
  wrap.addEventListener("dragstart", e => e.preventDefault());
  wrap.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button !== 0 || !on || busy) return; drag = { y: e.clientY }; moved = 0; });
  addEventListener("pointermove", e => {
    if (!drag) return;
    const dy = Math.min(0, e.clientY - drag.y); moved = Math.max(moved, -dy);
    if (moved > 6) { wrap.classList.add("dragging"); cols.forEach((c, k) => G.set(c, { y: dy * (1 + k * .08), opacity: Math.max(.2, 1 + dy / 420) })); G.set(ring, { opacity: .1 + Math.min(.9, -dy / 300), scale: .9 + Math.min(.1, -dy / 3000) }); }
  });
  addEventListener("pointerup", () => {
    if (!drag) return; drag = null; wrap.classList.remove("dragging");
    if (moved > 90) hide();
    else if (moved > 6) { G.to(cols, { y: 0, opacity: 1, duration: .6, ease: "expo.out" }); G.to(ring, { opacity: .1, scale: .9, duration: .5 }); }
    setTimeout(() => moved = 0, 0);
  });
}

function homeOrbit() {
  setTimeout(deck, 0);
  featCols();
  const o = homeO = orbit($("#o-home"), WORKS, null, { rf: .36, max: 520, tilt: .55 });
  $$(".home-sel [data-pick]").forEach(b => b.onclick = () => { o.pick(+b.dataset.pick); $("#o-home").scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }); });
}

/* full-screen panels on the home page: one small wheel / swipe / key = next panel */
let deckOff = () => {}, homeO = null, deckAt = 0;
function deck() {
  deckOff(); deckOff = () => {};
  const d = $("#deck"); if (!d) return;
  /* full-screen panels on every screen tall enough (phones included): one swipe or wheel step = one page */
  const on = innerHeight >= 480 && (innerWidth >= 768 ? innerHeight >= 560 : true);
  const setPH = () => document.body.style.setProperty("--ph", innerHeight + "px"); setPH();
  document.body.classList.toggle("decked", on);
  if (!on) return;
  if (ST) ST.getAll().forEach(t => t.kill());
  if (G) { G.set(".panel:not(.p-hero) [data-rev], .panel:not(.p-hero) [data-fade]", { opacity: 1, y: 0 }); G.set(".panel:not(.p-hero) .ln>span", { yPercent: 0, skewY: 0 }); }
  const panels = $$(".panel", d), dots = $$("#dots button");
  let idx = 0, lock = 0;
  const show = () => { deckAt = idx; if (idx) dropAway(); setPH();
    if (FL.ready()) { if (panels[idx].classList.contains("p-sel")) FL.arrive(); else if (idx === 0) FL.reset(); }
    tint(panels[idx].classList.contains("p-stmt")); d.style.transform = `translate3d(0,${-idx * innerHeight}px,0)`; dots.forEach((b, k) => b.toggleAttribute("aria-current", k === idx)); };
  const goTo = i => {
    if (cdLock) return;
    i = Math.max(0, Math.min(panels.length - 1, i));
    if (i === idx || performance.now() < lock) return;
    if (panels[idx].classList.contains("p-sel") && FL.ready()) {
      /* phones: each swipe steps through the five featured works (1 -> 5) before the page moves on */
      if (innerWidth < 768 && FL.on() && FL.step(Math.sign(i - idx))) { lock = performance.now() + 620; return; }
      if (i > idx && FL.on()) { FL.hide(); lock = performance.now() + 600; return; }
      if (i < idx && !FL.on() && i === idx - 1) { FL.show(); lock = performance.now() + 600; return; }
    }
    const from = idx; idx = i;
    const mark_ = () => dots.forEach((b, k) => b.toggleAttribute("aria-current", k === idx));
    if (!calm() && from === 0 && i === 1) { const m = innerWidth < 768; lock = performance.now() + (m ? 760 : 1500); (m ? signalInLite : signalIn)(d, panels[1], show); mark_(); return; }
    if (!calm() && from === 1 && i === 2) { lock = performance.now() + 1400; lightIn(d, panels[2], show); mark_(); return; }
    if (!calm() && from === 2 && i === 3) { lock = performance.now() + 1500; focusIn(d, panels[3], show); mark_(); return; }
    if (!calm() && from === 1 && i === 0) { const m = innerWidth < 768; lock = performance.now() + (m ? 760 : 1500); (m ? signalInLite : signalIn)(d, panels[0], show); mark_(); return; }
    if (!calm() && from === 2 && i === 1) { lock = performance.now() + 1100; lightOut(d, panels[1], show); mark_(); return; }
    if (!calm() && from === 3 && i === 2) { lock = performance.now() + 1500; focusIn(d, panels[2], show); mark_(); return; }
    lock = performance.now() + (calm() ? 120 : 1250); show();
    if (!calm()) G.fromTo($$(".ln>span", panels[i]), { yPercent: 108, skewY: 6 }, { yPercent: 0, skewY: 0, duration: 1.1, delay: .35, ease: "expo.out", stagger: .07 });
  };
  const wheel = e => { if (e.ctrlKey || Math.abs(e.deltaY) < 4 || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return; e.preventDefault(); if (performance.now() < lock) { lock = Math.max(lock, performance.now() + 120); return; } goTo(idx + Math.sign(e.deltaY)); };
  const key = e => {
    if (e.target.closest("input,textarea")) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); goTo(idx + 1); }
    if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); goTo(idx - 1); }
    if (e.key === "Home") goTo(0); if (e.key === "End") goTo(panels.length - 1);
  };
  let ty = null, tx = 0;
  /* phones, all-credits view (featured lifted away): sideways drags only turn the ring.
     - a swipe counts as vertical only if it is steep (about 60°) and long
     - for half a second after turning the ring, vertical swipes are ignored
     - going back to the featured works is a pull: the view stretches down, a bar fills,
       and letting go at the end goes back; letting go earlier springs back */
  const archive = () => innerWidth < 768 && FL.ready() && !FL.on() && panels[idx].classList.contains("p-sel");
  let g = null, ringAt = 0, pullEl = null;
  const pullUI = () => {
    if (pullEl && pullEl.isConnected) return pullEl;
    pullEl = document.createElement("div"); pullEl.className = "pull-back mono"; pullEl.setAttribute("aria-hidden", "true");
    pullEl.innerHTML = '<span class="pb-t">↓ Pull for featured</span><i><b></b></i>';
    $(".p-sel").appendChild(pullEl); return pullEl;
  };
  const pullSet = (k, done) => {
    const el = pullUI(), view = $(".p-sel .home-sel");
    el.style.opacity = Math.min(1, k * 1.6).toFixed(2); $("b", el).style.transform = `scaleX(${Math.min(1, k).toFixed(3)})`;
    el.classList.toggle("ready", k >= 1); $(".pb-t", el).textContent = k >= 1 ? "Release for featured ↑" : "↓ Pull for featured";
    if (view) view.style.transform = `translateY(${(110 * (1 - Math.exp(-k * 1.2))).toFixed(1)}px)`;
    if (done) { if (view) G ? G.to(view, { y: 0, duration: .45, ease: "power3.out", clearProps: "transform" }) : view.style.transform = ""; G ? G.to(el, { opacity: 0, duration: .25 }) : el.style.opacity = 0; }
  };
  const ts = e => { ty = e.touches[0].clientY; tx = e.touches[0].clientX; g = archive() ? { lock: null, k: 0 } : null; };
  const te = e => {
    if (ty == null) return;
    const dy = ty - e.changedTouches[0].clientY, dx = tx - e.changedTouches[0].clientX; ty = null;
    if (g) {
      const G_ = g; g = null;
      if (G_.lock === "x") { ringAt = performance.now(); return; }
      if (G_.lock === "pull") { const go = G_.k >= 1; pullSet(go ? 1 : G_.k, true); if (go) goTo(idx - 1); return; }
      if (performance.now() - ringAt < 500) return;
      if (dy > 80 && dy > Math.abs(dx) * 1.7) goTo(idx + 1);
      return;
    }
    if (Math.abs(dy) > 40 && Math.abs(dy) > Math.abs(dx) * 1.2) goTo(idx + Math.sign(dy));
  };
  /* keep the page itself still: the swipe decides, the browser doesn't scroll */
  const tm = e => {
    if (e.touches.length === 1 && !e.target.closest(".orbit")) e.preventDefault();
    if (!g || ty == null) return;
    const down = e.touches[0].clientY - ty, side = e.touches[0].clientX - tx;
    if (!g.lock && Math.hypot(down, side) > 12) g.lock = (down > 0 && down > Math.abs(side) * 1.7 && performance.now() - ringAt > 500) ? "pull" : Math.abs(side) > Math.abs(down) ? "x" : "y";
    if (g.lock === "pull") { g.k = Math.max(0, down) / 140; pullSet(g.k); }
  };
  const resize = () => { if (innerHeight < 480 || (innerWidth >= 768 && innerHeight < 560)) { deckOff(); return; } setPH(); d.style.transition = "none"; show(); void d.offsetWidth; d.style.transition = ""; };
  addEventListener("wheel", wheel, { passive: false }); addEventListener("keydown", key); addEventListener("touchstart", ts, { passive: true }); addEventListener("touchmove", tm, { passive: false }); addEventListener("touchend", te); addEventListener("resize", resize);
  dots.forEach((b, k) => b.onclick = () => goTo(k));
  show();
  deckOff = () => { removeEventListener("wheel", wheel); removeEventListener("keydown", key); removeEventListener("touchstart", ts); removeEventListener("touchmove", tm); removeEventListener("touchend", te); removeEventListener("resize", resize); document.body.classList.remove("decked"); d.style.transform = ""; };
}

/* phone version of 1 <-> 2: no full-screen SVG filter (too heavy on mobile GPUs).
   A quick dip to black, the page swaps, then a coarse grid of black cells falls
   away in random order and shrinks as it goes: low-res to sharp in ~0.6s */
function signalInLite(deckEl, panel, show) {
  const W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
  const cv = document.createElement("canvas"); cv.className = "px-shatter"; cv.style.pointerEvents = "none";
  cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const c = cv.getContext("2d"); c.scale(dpr, dpr);
  const bs = Math.ceil(W / 14), cols = Math.ceil(W / bs), rows = Math.ceil(H / bs), cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) cells.push({ x: x * bs, y: y * bs, d: Math.random() * .7 });
  const IN = 170, OUT = 520, t0 = performance.now(); let jumped = false;
  const frame = t => {
    const e = t - t0; c.clearRect(0, 0, W, H);
    if (e < IN) { c.fillStyle = `rgba(0,0,0,${e / IN})`; c.fillRect(0, 0, W, H); }
    else {
      if (!jumped) { jumped = true; deckEl.style.transition = "none"; show(); void deckEl.offsetWidth; deckEl.style.transition = ""; }
      const p = (e - IN) / OUT; c.fillStyle = "#000";
      for (const k of cells) { const q = (p - k.d) / .3; if (q >= 1) continue; const s = q <= 0 ? bs : bs * (1 - q); c.fillRect(k.x + (bs - s) / 2, k.y + (bs - s) / 2, s + .5, s + .5); }
    }
    if (e < IN + OUT) requestAnimationFrame(frame); else cv.remove();
  };
  requestAnimationFrame(frame);
}

/* 1 -> 2: fast soft blackout, then the next panel arrives as a weak signal —
   heavy pixelation + fine static that resolves into a sharp picture */
function signalIn(deckEl, panel, show) {
  const dark = document.createElement("div"); dark.className = "fp-dark"; document.body.appendChild(dark);
  const fe = $("#pxMorph"), comp = $("#pxComp"), flood = $("#pxFlood");
  const setPx = n => { flood.setAttribute("x", n / 2); flood.setAttribute("y", n / 2); comp.setAttribute("width", n); comp.setAttribute("height", n); fe.setAttribute("radius", n / 2); };
  G.timeline()
    .fromTo(dark, { opacity: 0 }, { opacity: 1, duration: .35, ease: "power2.inOut" })
    .add(() => {
      deckEl.style.transition = "none"; show(); void deckEl.offsetWidth; deckEl.style.transition = "";
      const steps = [32, 24, 18, 14, 11, 8, 6, 4, 3, 2]; let k = 0, t0 = performance.now();
      setPx(steps[0]); panel.style.filter = "url(#pixelate)";
      const tick = t => {
        const p = Math.max(0, Math.min(1, (t - t0) / 1100)), want = Math.min(steps.length - 1, Math.floor(p ** .8 * steps.length));
        if (want !== k) { k = want; setPx(steps[k]); }
        if (p < 1) requestAnimationFrame(tick); else panel.style.filter = "";
      };
      requestAnimationFrame(tick);
    })
    .to(dark, { opacity: 0, duration: .9, ease: "power2.out", onComplete: () => dark.remove() });
  if (!calm() && !PX()) G.fromTo($$(".ln>span", panel), { yPercent: 108 }, { yPercent: 0, duration: 1.1, delay: .7, ease: "expo.out", stagger: .07 });
}

const jump = (deckEl, show) => { deckEl.style.transition = "none"; show(); void deckEl.offsetWidth; deckEl.style.transition = ""; };
/* 2 -> 3: the records are pulled into the centre, collapse to a white point,
   and that point opens into the white statement page */
function lightIn(deckEl, panel, show) {
  const dot = document.createElement("div"); dot.className = "fp-dot"; document.body.appendChild(dot);
  const D = Math.hypot(innerWidth, innerHeight) * 1.05;
  G.set(dot, { width: D, height: D, xPercent: -50, yPercent: -50, scale: 0 });
  const tl = G.timeline();
  if (homeO) tl.to(homeO, { shrink: 0, duration: .4, ease: "power3.in" });
  tl.to(dot, { scale: .012, duration: .1, ease: "power2.out" }, "-=.1")
    .to(dot, { scale: 1, duration: .7, ease: "power3.inOut" }, "+=.03")
    .add(() => { jump(deckEl, show); if (homeO) homeO.shrink = 1; })
    .to(dot, { opacity: 0, duration: .35, ease: "power1.out", onComplete: () => dot.remove() })
    .add(() => { if (PX()) G.fromTo($$("[data-rev]", panel), { opacity: 0 }, { opacity: 1, duration: .5, ease: "steps(5)", stagger: .08 });
      else { G.fromTo($$(".ln>span", panel), { yPercent: 108 }, { yPercent: 0, duration: 1.1, ease: "expo.out", stagger: .08 }); G.fromTo($$("[data-rev]", panel), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .8, ease: "power3.out", stagger: .08, delay: .3 }); } }, "-=.25");
}
/* 3 -> 2: the white page folds back into a point, which bursts open into the orbit */
function lightOut(deckEl, panel, show) {
  const dot = document.createElement("div"); dot.className = "fp-dot"; document.body.appendChild(dot);
  const D = Math.hypot(innerWidth, innerHeight) * 1.05;
  G.set(dot, { width: D, height: D, xPercent: -50, yPercent: -50, scale: 1 });
  if (homeO) homeO.shrink = 0;
  jump(deckEl, show);
  G.timeline()
    .to(dot, { scale: .012, duration: .5, ease: "expo.inOut" })
    .to(dot, { scale: 0, duration: .1, ease: "power2.in", onComplete: () => dot.remove() })
    .add(() => { if (homeO) G.to(homeO, { shrink: 1, duration: .65, ease: "expo.out" }); }, "-=.06");
}
/* 3 -> 4: the next frame arrives out of focus and is pulled sharp */
function focusIn(deckEl, panel, show) {
  const veil = document.createElement("div"); veil.className = "fp-veil"; document.body.appendChild(veil);
  G.timeline()
    .fromTo(veil, { opacity: 0 }, { opacity: 1, duration: .3, ease: "power2.inOut" })
    .add(() => { jump(deckEl, show); G.fromTo(panel, { filter: "blur(26px)", scale: 1.06 }, { filter: "blur(0px)", scale: 1, duration: 1.3, ease: "power3.out", clearProps: "filter,transform" }); })
    .to(veil, { opacity: 0, duration: .9, ease: "power2.out", onComplete: () => veil.remove() });
}

/* floating cover that follows the cursor over a list */
function peek(list, sel) {
  if (!list || !fine.matches || mqMobile.matches || calm()) return;
  const el = document.createElement("div"); el.className = "peek"; el.innerHTML = "<img alt=''>"; view.appendChild(el);
  const img = el.firstChild, qx = G.quickTo(el, "x", { duration: .6, ease: "power3" }), qy = G.quickTo(el, "y", { duration: .6, ease: "power3" });
  list.addEventListener("pointermove", e => { qx(e.clientX + 24); qy(e.clientY - el.offsetHeight / 2); });
  const hide = () => G.to(el, { opacity: 0, duration: .2, overwrite: true });
  list.addEventListener("pointerout", e => { const a = e.target.closest(sel), to = e.relatedTarget && e.relatedTarget.closest ? e.relatedTarget.closest(sel) : null; if (a && to !== a) hide(); });
  addEventListener("scroll", hide, { passive: true });
  addEventListener("blur", hide);
  list.addEventListener("click", hide);
  list.addEventListener("pointerover", e => {
    const a = e.target.closest(sel); if (!a || !list.contains(a)) return;
    const src = a.dataset.cover;
    if (!src) { G.to(el, { opacity: 0, duration: .2 }); return; }
    if (img.getAttribute("src") !== src) img.src = src;
    G.fromTo(el, { clipPath: "inset(0 0 100% 0)", rotate: -3 }, { clipPath: "inset(0 0 0% 0)", rotate: 0, opacity: 1, duration: .55, ease: "expo.out", overwrite: true });
  });
  list.addEventListener("pointerleave", () => G.to(el, { opacity: 0, duration: .25 }));
}

bind.works = r => {
  const i = r && r.id ? WORKS.findIndex(w => w.id === r.id) : -1;
  const o = orbit($("#o-works"), WORKS, i >= 0 ? i : null, { tour: true });
  $$(".oidx [data-pick]").forEach(b => b.onclick = () => { o.pick(+b.dataset.pick); $("#o-works").scrollIntoView({ behavior: calm() ? "auto" : "smooth", block: "center" }); });
};
bind.work = bind.works;

bind.about = () => {
  $$("[data-lang]").forEach(b => b.onclick = () => {
    lang = b.dataset.lang; $$("[data-lang]").forEach(x => x.setAttribute("aria-pressed", x === b));
    const bio = $("#bio");
    if (calm()) { bio.innerHTML = bioHTML(); return; }
    G.to(bio, { opacity: 0, y: 8, duration: .2, onComplete: () => { bio.innerHTML = bioHTML(); G.to(bio, { opacity: 1, y: 0, duration: .35 }); } });
  });
};

bind.contact = () => {
  const btn = $("#copy");
  btn.onclick = async () => {
    try { await navigator.clipboard.writeText(P.email); btn.textContent = "Copied ✓"; }
    catch { const r = document.createRange(); r.selectNodeContents($(".ct-row b")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); btn.textContent = "Selected — press Ctrl/⌘ C"; }
    setTimeout(() => btn.textContent = "Copy email", 2200);
  };
};

/* =====================================================================
   GLOBAL: cursor, clock, mobile sheet
   ===================================================================== */
if (fine.matches && G && !mqReduce.matches) {
  document.body.classList.add("cur");
  const c = $("#cursor"), lab = $("b", c), qx = G.quickTo(c, "x", { duration: .25, ease: "power3" }), qy = G.quickTo(c, "y", { duration: .25, ease: "power3" });
  addEventListener("pointermove", e => { if (PX()) { qx(Math.round(e.clientX / 4) * 4); qy(Math.round(e.clientY / 4) * 4); } else { qx(e.clientX); qy(e.clientY); } });
  document.addEventListener("pointerover", e => {
    const t = e.target.closest("[data-cursor],a,button,label");
    c.classList.toggle("on", !!(t && t.dataset.cursor));
    lab.textContent = t && t.dataset.cursor ? t.dataset.cursor : "";
  });
}
document.addEventListener("pointerover", e => {
  if (!PX()) return;
  const t = e.target.closest && e.target.closest("a,button"); if (!t || t.classList.contains("pxbtn") || t._scrT && performance.now() - t._scrT < 600) return;
  t._scrT = performance.now();
  const leaves = t.children.length ? $$("span,b", t).filter(n => !n.children.length && n.textContent.trim().length > 1 && !n.closest(".pxd")) : [t];
  leaves.slice(0, 3).forEach(n => !n.classList.contains("pxd") && PIX.scramble(n, 360));
});
/* small header logo follows the mode */
function brandMode() {
  const bt = $(".brand .bt"); if (!bt || !window.PIX) return;
  if (PX()) PIX.make(bt, { cpe: 11, reveal: false, hover: false, gap: 0, th: .42 }); else PIX.unmake(bt);
}

/* =====================================================================
   HIDDEN SWITCH — pull the hero down and a pixel button drops in from
   the top. Pressing it shatters the screen into cells from the button
   outward, swaps the whole site between the original and pixel identity,
   and the cells fall away again.
   ===================================================================== */
const pxBtn = document.createElement("button");
pxBtn.type = "button"; pxBtn.className = "pxbtn"; pxBtn.hidden = true; pxBtn.setAttribute("aria-label", "디자인 모드 전환");
const pxCv = document.createElement("canvas"); pxBtn.appendChild(pxCv); document.body.appendChild(pxBtn);
function drawPxButton(pressed) {
  /* arcade push button on a 32x24 grid, drawn in layers:
     bezel ring -> dark well -> red cylinder side -> lighter top face -> specular */
  const W = 32, H = 24, c = pxCv.getContext("2d"); pxCv.width = W; pxCv.height = H; c.clearRect(0, 0, W, H);
  const cx = 16, inE = (x, y, ex, ey, rx, ry) => ((x + .5 - ex) / rx) ** 2 + ((y + .5 - ey) / ry) ** 2 <= 1;
  const P = (x, y, col) => { c.fillStyle = col; c.fillRect(x, y, 1, 1); };
  const each = (test, fn) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (test(x, y)) fn(x, y); };
  const rx = 10, ry = 3.3, bot = 15, top = pressed ? 12.6 : 10;
  /* bezel */
  const bz = (x, y) => inE(x, y, cx, 17.6, 14.6, 4.9);
  each(bz, (x, y) => {
    const edge = !bz(x - 1, y) || !bz(x + 1, y) || !bz(x, y - 1) || !bz(x, y + 1);
    P(x, y, edge ? (y + .5 < 17.6 ? "#6b6b6b" : "#070707") : y + .5 < 17.6 ? "#3c3c3c" : "#232323");
  });
  each((x, y) => inE(x, y, cx, bot + .4, rx + 1.3, ry + 1), (x, y) => P(x, y, "#0b0b0b"));
  /* cylinder side */
  const face = (x, y) => inE(x, y, cx, top, rx, ry);
  const side = (x, y) => !face(x, y) && (inE(x, y, cx, bot, rx, ry) || (Math.abs(x + .5 - cx) <= rx && y + .5 >= top && y + .5 <= bot));
  const all = (x, y) => face(x, y) || side(x, y);
  each(side, (x, y) => { const u = (x + .5 - cx) / rx; P(x, y, u < -.72 ? "#6e080d" : u < -.3 ? "#9c1118" : u < .45 ? "#b8171e" : u < .8 ? "#a31219" : "#7c0a10"); });
  /* top face */
  each(face, (x, y) => P(x, y, inE(x, y, cx - 1.2, top - .5, rx - 3.2, ry - 1.2) ? "#f25258" : "#e2303a"));
  each(face, (x, y) => { if (!face(x, y + 1) && side(x, y + 1)) P(x, y, "#c92029"); });
  /* outline */
  each(all, (x, y) => { if (!all(x - 1, y) || !all(x + 1, y) || !all(x, y - 1) || !all(x, y + 1)) P(x, y, "#330306"); });
  /* specular */
  const t = Math.round(top);
  [[cx - 6, t - 1], [cx - 5, t - 2], [cx - 4, t - 2]].forEach(([x, y]) => P(x, y, "#ffb8bb"));
  P(cx - 5, t - 1, "#fff");
  /* cracks: each hit adds a branch, drawn as dark seams with a pale lip */
  const dy = pressed ? 2 : 0;
  CRACKS.slice(0, crackLvl).forEach(path => path.forEach(([x, y], i) => {
    const yy = y + (y < 13 ? dy : 0);
    if (!all(x, yy)) return;
    P(x, yy, "#1c0103");
    if (i % 2 && all(x + 1, yy - 1) && face(x + 1, yy - 1)) P(x + 1, yy - 1, "#ff8a8f");
  }));
}
let crackLvl = 0;
const CRACKS = [
  [[16, 9], [15, 10], [14, 10], [13, 11], [12, 12], [12, 13], [11, 14]],
  [[16, 9], [17, 10], [18, 10], [19, 11], [20, 11], [21, 12], [19, 12], [19, 13], [20, 14], [20, 15]],
  [[13, 11], [11, 11], [10, 12], [8, 12], [7, 13], [17, 10], [17, 12], [16, 13], [16, 14], [15, 15], [22, 11], [24, 12], [25, 13]]
];
drawPxButton(false);
let btnUp = false;
function dropIn() {
  if (btnUp) return; btnUp = true; crackLvl = 0; toy.dragged = false; toy.drag = null; drawPxButton(false); G.set(pxBtn, { x: 0, rotation: 0 }); pxBtn.hidden = false; prepInside();
  if (calm()) { G.set(pxBtn, { xPercent: -50, y: innerHeight * .24 }); return; }
  G.fromTo(pxBtn, { xPercent: -50, y: -160, rotation: -8 }, { y: innerHeight * .24, rotation: 0, duration: 1.05, ease: "bounce.out", onComplete: () => btnUp && !switching && startCountdown() });
}
function dropAway(now) {
  if (cd) cd.stop("quiet");
  if (!btnUp) return; btnUp = false; if (!switching) setTimeout(() => { if (!btnUp && !switching) killInside(); }, 500);
  stopToy();
  if (now || calm()) { G.killTweensOf(pxBtn); pxBtn.hidden = true; G.set(pxBtn, { x: 0, rotation: 0 }); return; }
  G.to(pxBtn, { y: -160, duration: .45, ease: "power3.in", onComplete: () => { if (!btnUp) { pxBtn.hidden = true; G.set(pxBtn, { x: 0, rotation: 0 }); } } });
}
/* pulling: mouse drag or touch on the hero, or scrolling up past the top */
let pull = 0, pullT = 0;
const atTop = () => document.body.classList.contains("decked") ? deckAt === 0 : scrollY <= 2;
const setPull = v => { pull = Math.max(0, Math.min(420, v)); const h = $("#hero"); if (h) G.set(h, { y: 150 * (1 - Math.exp(-pull / 230)) }); };
const release = () => {
  const h = $("#hero"); if (pull > 110) { if (performance.now() < repairUntil) repairNote(); else dropIn(); }
  pull = 0; if (h) G.to(h, { y: 0, duration: .8, ease: "elastic.out(1,.55)", clearProps: "transform" });
};
let dragY = null;
addEventListener("pointerdown", e => {
  if (e.pointerType === "touch" || e.button !== 0 || document.body.dataset.page !== "home" || !atTop()) return;
  if (!e.target.closest("#hero") || e.target.closest("a,button,input")) return;
  dragY = e.clientY; e.preventDefault(); audio_();
});
addEventListener("pointermove", e => { if (dragY != null) setPull(e.clientY - dragY); });
addEventListener("pointerup", () => { if (dragY != null) { dragY = null; release(); } });
let tY = null;
addEventListener("touchstart", e => { tY = document.body.dataset.page === "home" && atTop() && e.target.closest("#hero") ? e.touches[0].clientY : null; if (tY != null) audio_(); }, { passive: true });
addEventListener("touchmove", e => { if (tY == null) return; const dy = e.touches[0].clientY - tY; if (dy > 0 && scrollY <= 0) { e.preventDefault(); setPull(dy); } }, { passive: false });
addEventListener("touchend", () => { if (tY != null) { tY = null; if (pull) release(); } });
addEventListener("scroll", () => { if (btnUp && scrollY > innerHeight * .5) dropAway(); }, { passive: true });

/* =====================================================================
   COUNTDOWN — once the button lands there are ten seconds to press it.
   Pixel digits count down behind it; the page drains to red from the edges,
   pushes in toward the button, and a heartbeat speeds up. Nothing else on
   the site responds until it's pressed or time runs out ("TOO LATE.").
   ===================================================================== */
let cd = null, cdLock = false;
const FONT5 = {
  "0": ["01110","10001","10011","10101","11001","10001","01110"], "1": ["00100","01100","00100","00100","00100","00100","01110"],
  "2": ["01110","10001","00001","00010","00100","01000","11111"], "3": ["11110","00001","00001","01110","00001","00001","11110"],
  "4": ["00010","00110","01010","10010","11111","00010","00010"], "5": ["11111","10000","11110","00001","00001","10001","01110"],
  "6": ["00110","01000","10000","11110","10001","10001","01110"], "7": ["11111","00001","00010","00100","01000","01000","01000"],
  "8": ["01110","10001","10001","01110","10001","10001","01110"], "9": ["01110","10001","10001","01111","00001","00010","01100"],
  "T": ["11111","00100","00100","00100","00100","00100","00100"], "O": ["01110","10001","10001","10001","10001","10001","01110"],
  "L": ["10000","10000","10000","10000","10000","10000","11111"], "A": ["01110","10001","10001","11111","10001","10001","10001"],
  "E": ["11111","10000","10000","11110","10000","10000","11111"], ".": ["00000","00000","00000","00000","00000","01100","01100"],
  " ": ["00000","00000","00000","00000","00000","00000","00000"]
};
function drawPixelText(cv, str, cx, cy, cell, col) {
  const dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, W, H);
  if (!str) return;
  const cols = str.length * 6 - 1, x0 = Math.round(cx - cols * cell / 2), y0 = Math.round(cy - 3.5 * cell), g = Math.max(1, cell * .1);
  c.fillStyle = col;
  [...str].forEach((ch, n) => (FONT5[ch] || FONT5[" "]).forEach((row, y) => [...row].forEach((b, x) => { if (b === "1") c.fillRect(x0 + (n * 6 + x) * cell, y0 + y * cell, cell - g, cell - g); })));
}
/* sound: your files if set in data.js, otherwise a small synth */
let AC = null;
/* one master volume for every sound on the site (the pixel-mode music and the effects).
   Five steps: off + four bars, remembered between visits. */
const VOL = (() => {
  /* effects use LV; the music uses BG, spaced ~6 dB apart (about -35 / -28 / -22 / -16 LUFS for this track) */
  const LV = [0, .35, .6, .8, 1], BG = [0, .067, .15, .3, .6];
  let lv = 2, last = 2;
  try { const v = localStorage.getItem("known-vol"); if (v != null && LV[+v] != null) { lv = +v; last = lv || 2; } } catch (e) {}
  return { LV, get level() { return lv; }, gain: () => LV[lv], bg: () => BG[lv], set(n) { lv = n; if (n) last = n; try { localStorage.setItem("known-vol", n); } catch (e) {} }, last: () => last };
})();
let MASTER = null;
function OUT() { const a = AC; if (!MASTER) { MASTER = a.createGain(); MASTER.gain.value = VOL.gain(); MASTER.connect(a.destination); } return MASTER; }
function audio_() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === "suspended") AC.resume(); } catch (e) { AC = null; } return AC; }
const SND = D.sounds || {};
function playFile(src, vol = .9) { if (!VOL.gain()) return null; try { const a = new Audio(src); a.volume = Math.min(1, vol * VOL.gain()); a.play().catch(() => {}); return a; } catch (e) { return null; } }
function tone(type, f0, f1, dur, vol, when = 0) {
  const a = AC; if (!a) return;
  const t = a.currentTime + when, o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
  o.connect(g).connect(OUT()); o.start(t); o.stop(t + dur + .05);
}
const sfx = {
  beat(k) { tone("sine", 62, 38, .22, .5 + .35 * k); tone("sine", 52, 34, .2, .32 + .3 * k, .17); },
  tick(k) { tone("square", 1500 + 600 * k, 1400, .035, .035 + .04 * k); },
  drone() {
    const a = AC; if (!a) return null;
    const t = a.currentTime, g = a.createGain(), f = a.createBiquadFilter(), o1 = a.createOscillator(), o2 = a.createOscillator();
    o1.type = o2.type = "sawtooth"; o1.frequency.value = 55; o2.frequency.value = 55.8;
    f.type = "lowpass"; f.frequency.setValueAtTime(140, t); f.frequency.exponentialRampToValueAtTime(1100, t + 10);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.11, t + 10);
    o1.connect(f); o2.connect(f); f.connect(g).connect(OUT()); o1.start(); o2.start();
    return { stop(fade = .25) { const n = a.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(0, n + fade); o1.stop(n + fade + .05); o2.stop(n + fade + .05); } };
  },
  fail() { if (SND.fail) return playFile(SND.fail); tone("sawtooth", 320, 45, 1.1, .16); tone("square", 90, 40, .9, .1, .05); },
  success() { if (SND.success) return playFile(SND.success); tone("triangle", 220, 1760, .55, .14); tone("sine", 880, 2640, .7, .08, .08); }
};
/* ---------- pixel-mode music ----------
   Starts with the switch into pixel mode (fades in), stops when leaving it,
   pauses while the tab is hidden, ducks under the countdown. The little
   speaker + four bars in the top bar set the volume for every sound. */
const BGM = (() => {
  let el = null, src = null, g = null, an = null, bins = null, on = false, duck = 1, raf = 0;
  const target = () => (on && VOL.level ? VOL.bg() * duck : 0);
  const build = () => {
    if (el || !SND.bgm) return !!el;
    el = new Audio(); el.src = SND.bgm; el.loop = true; el.preload = "auto"; el.crossOrigin = "anonymous";
    const a = audio_();
    if (a) { try { src = a.createMediaElementSource(el); g = a.createGain(); g.gain.value = 0; an = a.createAnalyser(); an.fftSize = 64; bins = new Uint8Array(an.frequencyBinCount); src.connect(g).connect(an).connect(a.destination); } catch (e) { src = null; } }
    if (!src) el.volume = 0;
    return true;
  };
  const ramp = (v, t) => {
    if (g && AC) { const n = AC.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.linearRampToValueAtTime(v, n + t); }
    else if (el) G ? G.to(el, { volume: Math.min(1, v), duration: t, overwrite: true }) : el.volume = Math.min(1, v);
  };
  const play = () => { if (!el || document.hidden || !VOL.level) return; audio_(); const p = el.play(); if (p) p.catch(() => armGesture()); };
  let armed = false;
  const armGesture = () => { if (armed) return; armed = true; const go = () => { armed = false; removeEventListener("pointerdown", go, true); removeEventListener("keydown", go, true); if (on) { play(); ramp(target(), 1.5); } }; addEventListener("pointerdown", go, true); addEventListener("keydown", go, true); };
  const meter = () => {
    cancelAnimationFrame(raf);
    const bars = $$("#vol .vb i");
    const tick = () => {
      if (an && on && el && !el.paused && !calm()) {
        an.getByteFrequencyData(bins);
        bars.forEach((b, i) => { const k = bins[[1, 3, 6, 11][i]] / 255; b.style.setProperty("--j", (.45 + .55 * k).toFixed(2)); });
        raf = requestAnimationFrame(tick);
      } else bars.forEach(b => b.style.removeProperty("--j"));
    };
    raf = requestAnimationFrame(tick);
  };
  /* called inside the click that flips the mode, so phones allow playback */
  const prime = () => { if (!build()) return; const p = el.play(); if (p) p.then(() => { if (!on) el.pause(); }).catch(() => {}); };
  const start = () => { if (!build()) return; on = true; if (!VOL.level) return; play(); ramp(target(), 1.8); meter(); };
  const stop = () => { on = false; if (!el) return; ramp(0, .6); setTimeout(() => { if (!on && el) el.pause(); }, 650); };
  const sync = () => { if (!el) return; if (on && VOL.level) { if (el.paused) play(); ramp(target(), .25); meter(); } else { ramp(0, .25); if (!VOL.level) setTimeout(() => { if (!VOL.level && el) el.pause(); }, 300); } };
  document.addEventListener("visibilitychange", () => { if (!el) return; if (document.hidden) el.pause(); else if (on && VOL.level) { play(); meter(); } });
  return { prime, start, stop, sync, duck(d) { duck = d ? .3 : 1; if (el && on) ramp(target(), d ? .4 : 1); } };
})();
function setVolume(n) {
  VOL.set(n);
  if (MASTER && AC) { const t = AC.currentTime; MASTER.gain.cancelScheduledValues(t); MASTER.gain.setValueAtTime(MASTER.gain.value, t); MASTER.gain.linearRampToValueAtTime(VOL.gain(), t + .15); }
  BGM.sync(); drawVol();
}
function drawVol() {
  const v = $("#vol"); if (!v) return; const n = VOL.level;
  v.classList.toggle("muted", !n);
  $$(".vb", v).forEach(b => { const l = +b.dataset.l; b.classList.toggle("on", l <= n); b.setAttribute("aria-pressed", l === n ? "true" : "false"); });
  const s = $(".vol-spk", v); s.setAttribute("aria-pressed", n ? "false" : "true"); s.setAttribute("aria-label", n ? "소리 끄기" : "소리 켜기");
}
(() => {
  const v = $("#vol"); if (!v) return;
  $(".vol-spk", v).addEventListener("click", () => setVolume(VOL.level ? 0 : VOL.last()));
  $$(".vb", v).forEach(b => b.addEventListener("click", () => { const l = +b.dataset.l; setVolume(VOL.level === l && l === 1 ? 0 : l); }));
  addEventListener("keydown", e => { if ((e.key === "m" || e.key === "M") && !e.metaKey && !e.ctrlKey && !e.altKey && !e.target.closest("input,textarea") && PX()) setVolume(VOL.level ? 0 : VOL.last()); });
  drawVol();
})();

/* while locked: links, keys and scrolling go nowhere (the button still works) */
document.addEventListener("click", e => { if (cdLock && !e.target.closest(".pxbtn")) { e.preventDefault(); e.stopPropagation(); } }, true);
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && btnUp && !switching) { e.preventDefault(); e.stopPropagation(); if (cd) cd.stop("cancel"); dropAway(); return; }
  if (cdLock && !(document.activeElement === pxBtn && (e.key === "Enter" || e.key === " "))) { e.preventDefault(); e.stopPropagation(); } }, true);
addEventListener("wheel", e => { if (cdLock) { e.preventDefault(); e.stopImmediatePropagation(); } }, { passive: false, capture: true });
addEventListener("touchmove", e => { if (cdLock) e.preventDefault(); }, { passive: false, capture: true });

function startCountdown() {
  if (cd || switching || document.body.dataset.page !== "home") return;
  cdLock = true; document.documentElement.classList.add("cd-lock"); BGM.duck(true);
  const box = document.createElement("div"); box.className = "cd";
  box.innerHTML = '<div class="cd-tint"></div><div class="cd-red"></div><canvas class="cd-num"></canvas>';
  document.body.appendChild(box);
  const tint = $(".cd-tint", box), red = $(".cd-red", box), num = $(".cd-num", box);
  const br = pxBtn.getBoundingClientRect(), ox = br.left + br.width / 2, oy = br.top + br.height / 2;
  box.style.setProperty("--ox", ox + "px"); box.style.setProperty("--oy", oy + "px");
  const stage = $(".p-hero") || $("#hero"), sr = stage.getBoundingClientRect();
  stage.style.transformOrigin = `${ox - sr.left}px ${oy - sr.top}px`;
  const noise = $(".hero-noise"), line = $(".hero-h"), calmMode = calm();
  const cell = Math.max(10, Math.floor(Math.min(innerHeight * .52 / 7, innerWidth * .62 / 11)));
  const T = 10000, t0 = performance.now();
  let last = -1, beatAt = t0, pv = 0, raf = 0, file = null, drone = null;
  audio_();
  if (SND.countdown) file = playFile(SND.countdown); else drone = calmMode ? null : sfx.drone();
  const frame = t => {
    const e = t - t0, k = Math.min(1, e / T), n = Math.max(0, Math.ceil((T - e) / 1000));
    if (n !== last) {
      last = n; drawPixelText(num, n ? String(n) : "", ox, innerWidth < 768 ? br.bottom + cell * 3.5 + 18 : Math.max(oy, cell * 3.5 + 24), cell, n <= 3 ? "rgba(227,20,28,.95)" : "rgba(242,242,238,.9)");
      if (!SND.countdown && n) sfx.tick(k);
      if (!calmMode) G.fromTo(num, { scale: 1.06 }, { scale: 1, duration: .45, ease: "power2.out", transformOrigin: `${ox}px ${oy}px` });
    }
    if (!calmMode) {
      const gap = 1000 - 640 * k * k;
      if (t - beatAt > gap) { beatAt = t; pv = 1; if (!SND.countdown) sfx.beat(k); }
      pv *= .9;
      const ink = Math.pow(k, 1.5);
      tint.style.opacity = (ink * .75 + pv * .08 * k).toFixed(3);
      red.style.opacity = (Math.min(1, ink * 1.05 + pv * .22 * (.3 + k))).toFixed(3);
      const sh = k > .7 ? (k - .7) / .3 * 5 : 0, z = 1 + .16 * Math.pow(k, 2.2) + pv * .006 * (1 + k);
      stage.style.transform = `translate(${((Math.random() - .5) * sh).toFixed(2)}px,${((Math.random() - .5) * sh).toFixed(2)}px) scale(${z.toFixed(4)})`;
      if (noise) noise.style.opacity = (.38 + .5 * k).toFixed(3);
      if (line && k > .35 && Math.random() < .025 * k) { line.classList.add("glx"); setTimeout(() => line.classList.remove("glx"), 70 + Math.random() * 90); }
    }
    if (e >= T) { stop("fail"); return; }
    raf = requestAnimationFrame(frame);
  };
  const reset = (dur) => {
    if (dur) {
      G.to([tint, red], { opacity: 0, duration: dur, ease: "power2.out" });
      G.to(stage, { scale: 1, x: 0, y: 0, duration: dur * 1.6, ease: "elastic.out(1,.5)", onComplete: () => { stage.style.transform = ""; } });
    } else { stage.style.transform = ""; }
    if (noise) G.to(noise, { opacity: .38, duration: dur || .01 });
  };
  const stop = how => {
    if (!cd) return;
    cancelAnimationFrame(raf); cd = null; cdLock = false; document.documentElement.classList.remove("cd-lock"); BGM.duck(false);
    if (drone) drone.stop(how === "success" ? .15 : .4); if (file) { file.pause(); }
    stage.style.transform = stage.style.transform.replace(/translate\([^)]*\)\s*/, "");
    if (how === "success") {
      sfx.success(); drawPixelText(num, "", 0, 0, 1, "#fff"); reset(.35);
      setTimeout(() => box.remove(), 700);
    } else if (how === "fail") {
      sfx.fail(); reset(.7);
      drawPixelText(num, "TOO LATE.", innerWidth / 2, oy, Math.max(6, Math.floor(innerWidth * .78 / 53)), "rgba(227,20,28,.95)");
      G.fromTo(num, { opacity: 1 }, { opacity: 0, duration: .5, delay: 1.2, onComplete: () => box.remove() });
      dropAway();
    } else if (how === "cancel") {
      reset(.5); drawPixelText(num, "", 0, 0, 1, "#fff"); setTimeout(() => box.remove(), 700);
    } else { reset(0); box.remove(); }
  };
  cd = { stop };
  raf = requestAnimationFrame(frame);
}

/* the switch itself */
let switching = false;
pxBtn.addEventListener("click", () => {
  if (toy.dragged || toy.dead) return;
  if (switching) return; switching = true; stopToy();
  if (!PX()) BGM.prime();
  if (cd) cd.stop("success");
  drawPxButton(true); setTimeout(() => drawPxButton(false), 140);
  const r = pxBtn.getBoundingClientRect(), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
  const flip = () => { document.documentElement.classList.toggle("px"); PX() ? BGM.start() : BGM.stop(); dropAway(true); noIntro = true; render(current); noIntro = false; brandMode(); if (window.PIX) $$(".pxd").forEach(n => { n._seen = 1; n._pix && n._pix.show(); }); };
  if (calm()) { flip(); switching = false; return; }
  setTimeout(() => {
    if (inside && inside._ready) tear(ox, oy, flip, () => switching = false);
    else if (inside) { const t0 = performance.now(); const wait = () => { if (inside && inside._ready) tear(ox, oy, flip, () => switching = false); else if (performance.now() - t0 > 2500) { killInside(); shatter(ox, oy, flip, () => switching = false); } else setTimeout(wait, 60); }; wait(); }
    else shatter(ox, oy, flip, () => switching = false);
  }, 160);
});

/* ---------- the button is a toy ----------
   Hold it and move: it comes off its spot and follows the hand. Let go and it
   flies, falls and bounces off the edges of the screen. Hard hits and hard
   shaking crack it (three stages); the third crack shatters it into its own
   pixels and the switch is called off. Escape also calls it off.
   After a break a new button takes a few seconds to arrive. */
const toy = { on: false, drag: null, dragged: false, dead: false, cx: 0, cy: 0, vx: 0, vy: 0, rot: 0, vr: 0, bx: 0, by: 0, raf: 0, stress: 0, lastHit: 0 };
let repairUntil = 0;
const sndHit = k => { if (SND.hit) return playFile(SND.hit, .4 + .5 * k); tone("sine", 150, 55, .14, .18 + .3 * k); noiseBurst(.05, 900, .08 + .14 * k); };
const sndCrack = () => { if (SND.crack) return playFile(SND.crack); noiseBurst(.09, 2600, .3); tone("square", 2400, 900, .05, .06); tone("triangle", 1800, 1200, .08, .05, .03); };
const sndShatter = () => {
  if (SND.shatter) return playFile(SND.shatter);
  noiseBurst(.7, 3200, .38); tone("sine", 120, 40, .35, .3);
  for (let i = 0; i < 9; i++) tone("triangle", 2200 + Math.random() * 3200, 1600 + Math.random() * 1500, .12 + Math.random() * .25, .04, .03 + i * .045);
};
function noiseBurst(dur, freq, vol) {
  const a = AC; if (!a) return;
  const n = Math.floor(a.sampleRate * dur), buf = a.createBuffer(1, n, a.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.5);
  const src = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  src.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = .7; g.gain.value = vol;
  src.connect(f).connect(g).connect(OUT()); src.start();
}
function toyPlace() { G.set(pxBtn, { x: toy.cx - toy.bx, y: toy.cy - toy.by, rotation: toy.rot }); }
function toyMeasure() {
  const r = pxBtn.getBoundingClientRect(), x = +G.getProperty(pxBtn, "x") || 0, y = +G.getProperty(pxBtn, "y") || 0;
  toy.cx = r.left + r.width / 2; toy.cy = r.top + r.height / 2; toy.bx = toy.cx - x; toy.by = toy.cy - y;
  toy.rot = +G.getProperty(pxBtn, "rotation") || 0;
  toy.hw = pxBtn.offsetWidth / 2 * .82; toy.hh = pxBtn.offsetHeight / 2 * .62;
}
function stopToy() { cancelAnimationFrame(toy.raf); toy.raf = 0; toy.drag = null; pxBtn.classList.remove("grab"); }
function crack(strength) {
  if (toy.dead) return;
  crackLvl++; drawPxButton(false);
  if (crackLvl >= 3) return shatterBtn();
  sndCrack();
  G.fromTo(pxBtn, { scale: 1.08 }, { scale: 1, duration: .3, ease: "power2.out" });
}
function hit(speed) {
  const now = performance.now(), k = Math.min(1, speed / 2600);
  if (speed < 260 || now - toy.lastHit < 90) return; toy.lastHit = now;
  sndHit(k);
  if (speed > 1300) crack(speed);
}
function shatterBtn() {
  toy.dead = true; stopToy(); sndShatter();
  const r = pxBtn.getBoundingClientRect(), W = 32, H = 24, sx = pxBtn.offsetWidth / W, sy = pxBtn.offsetHeight / H;
  const data = pxCv.getContext("2d").getImageData(0, 0, W, H).data, ang = toy.rot * Math.PI / 180, ca = Math.cos(ang), sa = Math.sin(ang);
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2, parts = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4; if (data[i + 3] < 10) continue;
    const lx = (x + .5 - W / 2) * sx, ly = (y + .5 - H / 2) * sy, px = cx + lx * ca - ly * sa, py = cy + lx * sa + ly * ca;
    const d = Math.hypot(lx, ly) + 1, sp = 260 + Math.random() * 620;
    parts.push({ x: px, y: py, vx: lx / d * sp + toy.vx * .35 + (Math.random() - .5) * 160, vy: ly / d * sp - 380 * Math.random() + toy.vy * .35, c: `rgb(${data[i]},${data[i + 1]},${data[i + 2]})`, s: Math.max(sx, sy) * (.9 + Math.random() * .3), life: .9 + Math.random() * .9 });
  }
  pxBtn.hidden = true; G.set(pxBtn, { x: 0, rotation: 0, scale: 1 });
  const cv = document.createElement("canvas"); cv.className = "px-shards"; document.body.appendChild(cv);
  const dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  let t0 = performance.now(), prev = t0;
  const step = t => {
    const dt = Math.min(.033, (t - prev) / 1000), age = (t - t0) / 1000; prev = t;
    c.clearRect(0, 0, innerWidth, innerHeight); let alive = 0;
    parts.forEach(p => {
      p.vy += 2100 * dt; p.vx *= .995; p.x += p.vx * dt; p.y += p.vy * dt;
      if (p.y > innerHeight - p.s && p.vy > 0) { p.y = innerHeight - p.s; p.vy *= -.32; p.vx *= .7; }
      const a = Math.max(0, 1 - age / p.life); if (a <= 0) return; alive++;
      c.globalAlpha = a; c.fillStyle = p.c; c.fillRect(Math.round(p.x), Math.round(p.y), Math.ceil(p.s), Math.ceil(p.s));
    });
    if (alive) requestAnimationFrame(step); else cv.remove();
  };
  requestAnimationFrame(step);
  const hero = $(".p-hero") || $("#hero");
  if (hero && !calm()) G.fromTo(hero, { x: -6 }, { x: 0, duration: .5, ease: "elastic.out(1,.3)", clearProps: "x" });
  if (cd) cd.stop("cancel");
  repairUntil = performance.now() + 5000;
  btnUp = false; setTimeout(() => { if (!btnUp && !switching) killInside(); }, 500);
  setTimeout(() => { toy.dead = false; crackLvl = 0; drawPxButton(false); }, 600);
}
let repairEl = null;
function repairNote() {
  if (!repairEl) { repairEl = document.createElement("p"); repairEl.className = "px-repair mono"; repairEl.setAttribute("role", "status"); document.body.appendChild(repairEl); }
  const tick = () => {
    const left = Math.ceil((repairUntil - performance.now()) / 1000);
    repairEl.textContent = left > 0 ? `New button on the way — ${left}s` : "Ready. Pull again.";
    repairEl.classList.add("on");
    if (left > 0) repairEl._t = setTimeout(tick, 250); else repairEl._t = setTimeout(() => repairEl.classList.remove("on"), 1600);
  };
  clearTimeout(repairEl._t); tick();
}
function toyLoop(t) {
  const dt = Math.min(.033, (t - (toy.t || t)) / 1000); toy.t = t;
  if (!toy.drag) {
    toy.vy += 2300 * dt; toy.vx *= .999;
    toy.cx += toy.vx * dt; toy.cy += toy.vy * dt; toy.rot += toy.vr * dt; toy.vr *= .985;
    const L = toy.hw, R = innerWidth - toy.hw, T = toy.hh, B = innerHeight - toy.hh;
    if (toy.cx < L) { toy.cx = L; hit(Math.abs(toy.vx)); toy.vx = Math.abs(toy.vx) * .55; toy.vr = -toy.vy * .3; }
    if (toy.cx > R) { toy.cx = R; hit(Math.abs(toy.vx)); toy.vx = -Math.abs(toy.vx) * .55; toy.vr = toy.vy * .3; }
    if (toy.cy < T) { toy.cy = T; hit(Math.abs(toy.vy)); toy.vy = Math.abs(toy.vy) * .55; }
    if (toy.cy > B) {
      toy.cy = B; hit(Math.abs(toy.vy)); toy.vy = -Math.abs(toy.vy) * .45; toy.vx *= .8; toy.vr = toy.vx * .25;
      if (Math.abs(toy.vy) < 60) { toy.vy = 0; toy.rot *= .8; }
      if (Math.abs(toy.vx) < 15 && toy.vy === 0 && Math.abs(toy.rot) < .5) { toy.rot = 0; toyPlace(); toy.raf = 0; return; }
    }
    if (toy.dead) return;
    toyPlace();
  }
  toy.raf = requestAnimationFrame(toyLoop);
}
pxBtn.addEventListener("pointerdown", e => {
  if (calm() || switching || toy.dead || e.button !== 0) return;
  toy.drag = { x0: e.clientX, y0: e.clientY, id: e.pointerId, moving: false, samples: [] };
});
pxBtn.addEventListener("pointermove", e => {
  const d = toy.drag; if (!d || e.pointerId !== d.id) return;
  if (!d.moving) {
    if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 7) return;
    d.moving = true; toy.dragged = true; G.killTweensOf(pxBtn); toyMeasure(); pxBtn.setPointerCapture(e.pointerId); pxBtn.classList.add("grab");
    d.ox = toy.cx - e.clientX; d.oy = toy.cy - e.clientY; toy.vx = toy.vy = 0; toy.stress = 0;
    if (btnUp && !cd && !switching) startCountdown();
    if (!toy.raf) { toy.t = 0; toy.raf = requestAnimationFrame(toyLoop); }
  }
  const now = performance.now();
  let nx = e.clientX + d.ox, ny = e.clientY + d.oy;
  const L = toy.hw, R = innerWidth - toy.hw, T = toy.hh, B = innerHeight - toy.hh;
  d.samples.push({ x: nx, y: ny, t: now }); while (d.samples.length > 2 && now - d.samples[0].t > 60) d.samples.shift();
  const s0 = d.samples[0], span = (now - s0.t) / 1000 || .016, vx = (nx - s0.x) / span, vy = (ny - s0.y) / span, sp = Math.hypot(vx, vy);
  /* slamming it into an edge while holding it counts as a hit */
  if (nx < L || nx > R || ny < T || ny > B) hit(sp * .8);
  nx = Math.max(L, Math.min(R, nx)); ny = Math.max(T, Math.min(B, ny));
  /* hard shaking: a fast reversal of direction adds stress; enough stress cracks it */
  if (d.pvx != null && sp > 1200 && vx * d.pvx + vy * d.pvy < 0) {
    if (now - (d.rev || 0) > 700) toy.stress = 0;
    d.rev = now; toy.stress++; sndHit(.25);
    G.fromTo(pxCv, { x: (Math.random() - .5) * 6 }, { x: 0, duration: .15, clearProps: "x" });
    if (toy.stress >= 3) { toy.stress = 0; crack(sp); if (toy.dead) return; }
  }
  if (sp > 1200) { d.pvx = vx; d.pvy = vy; }
  toy.rot = Math.max(-35, Math.min(35, toy.rot * .8 + vx * .004));
  toy.vx = vx; toy.vy = vy; toy.cx = nx; toy.cy = ny; toyPlace();
});
const toyUp = e => {
  const d = toy.drag; if (!d || e.pointerId !== d.id) return;
  toy.drag = null; pxBtn.classList.remove("grab");
  if (d.moving) {
    const sp = Math.hypot(toy.vx, toy.vy); if (sp > 4200) { toy.vx *= 4200 / sp; toy.vy *= 4200 / sp; }
    toy.vr = toy.vx * .2;
    if (!toy.raf) { toy.t = 0; toy.raf = requestAnimationFrame(toyLoop); }
  }
  setTimeout(() => { toy.dragged = false; }, 0);
};
pxBtn.addEventListener("pointerup", toyUp);
pxBtn.addEventListener("pointercancel", toyUp);
pxBtn.addEventListener("dragstart", e => e.preventDefault());

/* ---------- the tear ----------
   The other design is loaded ahead of time in a frame laid over the page but
   cut to nothing. On press the page splits from the button: a hairline crack
   runs up and down, then the edges pull apart and the other design shows
   through the opening, live. Torn fibres and a soft shadow line the edges.
   When the opening covers the screen the page itself switches underneath and
   the frame is removed. */
let inside = null;
function prepInside() {
  if (inside || calm()) return;
  const f = document.createElement("iframe");
  f.className = "px-inside"; f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
  f.src = location.pathname + "?px=" + (PX() ? 0 : 1) + "&still=1#home";
  f.style.clipPath = "polygon(0 0,0 0,0 0)";
  f.addEventListener("load", () => setTimeout(() => { f._ready = true; }, 450), { once: true });
  document.body.appendChild(f); inside = f;
}
function killInside() { if (inside) { inside.remove(); inside = null; } }
function tear(ox, oy, mid, end) {
  /* a round opening grows from the button; its rim is drawn on the pixel grid
     (a stepped, slightly ragged circle) with cells sparking along it, and the
     other design is live inside */
  const f = inside, W = innerWidth, H = innerHeight, dpr = Math.min(2, devicePixelRatio || 1);
  const cv = document.createElement("canvas"); cv.className = "px-tearedge"; cv.width = W * dpr; cv.height = H * dpr;
  document.body.appendChild(cv); const c = cv.getContext("2d"); c.scale(dpr, dpr);
  const bs = Math.max(12, Math.round(W / 90)), rows = Math.ceil(H / bs) + 1;
  const jag = Array.from({ length: rows }, () => [Math.random(), Math.random()]);
  const far = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + bs * 3;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const DUR = 1700, t0 = performance.now(); let swapped = false;
  const frame = t => {
    const e = t - t0, k = Math.min(1, e / DUR), r = ease(k) * far;
    const L = [], R = [], rim = [];
    for (let i = 0; i < rows; i++) {
      const y0 = i * bs, yc = y0 + bs / 2, dy = Math.abs(yc - oy);
      if (dy >= r) continue;
      const w = Math.sqrt(r * r - dy * dy);
      /* quantise to the cell grid, nudged a cell in or out so the circle reads as pixels, not a curve */
      const nl = Math.round((w + (jag[i][0] - .5) * bs * 1.6) / bs), nr = Math.round((w + (jag[i][1] - .5) * bs * 1.6) / bs);
      const xl = Math.round(ox / bs) * bs - nl * bs, xr = Math.round(ox / bs) * bs + nr * bs;
      if (xr <= xl) continue;
      L.push([xl, y0], [xl, y0 + bs]); R.push([xr, y0], [xr, y0 + bs]); rim.push([xl, xr, y0]);
    }
    if (L.length) f.style.clipPath = "polygon(" + L.concat(R.reverse()).map(q => q[0] + "px " + q[1] + "px").join(",") + ")";
    c.clearRect(0, 0, W, H);
    if (k < 1) {
      /* sparks: cells flicker just outside and just inside the rim, top and bottom rows included */
      const spark = (x, y, a) => { const v = 150 + Math.random() * 105 | 0; c.fillStyle = `rgba(${v},${v},${v},${a})`; c.fillRect(x + 1, y + 1, bs - 2, bs - 2); };
      rim.forEach(([xl, xr, y], n) => {
        for (let s2 = 0; s2 < 3; s2++) {
          if (Math.random() < .5) spark(xl - (s2 + 1) * bs, y, (.75 - s2 * .25) * (1 - k * .6));
          if (Math.random() < .5) spark(xr + s2 * bs, y, (.75 - s2 * .25) * (1 - k * .6));
        }
        if (Math.random() < .35) { c.fillStyle = "rgba(0,0,0,.55)"; c.fillRect(xl, y, bs, bs); c.fillRect(xr - bs, y, bs, bs); }
        if ((n === 0 || n === rim.length - 1)) for (let x = xl; x < xr; x += bs) if (Math.random() < .45) spark(x, n === 0 ? y - bs : y + bs, .6 * (1 - k * .6));
      });
      requestAnimationFrame(frame); return;
    }
    if (!swapped) {
      swapped = true; f.style.clipPath = "none"; mid();
      requestAnimationFrame(() => requestAnimationFrame(() => { cv.remove(); killInside(); end(); }));
    }
  };
  requestAnimationFrame(frame);
}
function shatter(ox, oy, mid, end) {
  /* a monochrome pixel iris: square cells grow out of the button as a soft
     wave (bright at the leading edge, settling to black), the site swaps
     underneath, then the cells shrink away outward in the same order */
  const cv = document.createElement("canvas"), dpr = Math.min(2, devicePixelRatio || 1), W = innerWidth, H = innerHeight;
  cv.className = "px-shatter"; cv.width = W * dpr; cv.height = H * dpr; document.body.appendChild(cv);
  const c = cv.getContext("2d"); c.scale(dpr, dpr);
  const bs = Math.max(12, Math.round(W / 96)), cols = Math.ceil(W / bs), rows = Math.ceil(H / bs);
  const far = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)), cells = [];
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const d = Math.hypot(x * bs + bs / 2 - ox, y * bs + bs / 2 - oy) / far;
    cells.push({ x: x * bs + bs / 2, y: y * bs + bs / 2, d: d + (Math.random() - .5) * .05 });
  }
  const io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2, eo = t => 1 - Math.pow(1 - t, 3);
  /* one movement: cells grow out from the button and cover the screen, the site swaps
     underneath, and the cover lifts in a single short fade with the new design in place */
  const IN = 640, BAND = .22, t0 = performance.now(); let swapped = false;
  const frame = t => {
    const e = t - t0; c.clearRect(0, 0, W, H);
    if (e < IN) {
      const p = io(e / IN) * (1 + BAND);
      for (const k of cells) {
        const q = Math.min(1, (p - k.d) / BAND); if (q <= 0) continue;
        const s = bs * eo(q), v = Math.round(235 * (1 - q) ** 1.6);
        c.fillStyle = `rgb(${v},${v},${v})`; c.fillRect(k.x - s / 2, k.y - s / 2, s, s);
      }
      requestAnimationFrame(frame); return;
    }
    c.fillStyle = "#000"; c.fillRect(0, 0, W, H);
    if (!swapped) {
      swapped = true; mid();
      cv.style.transition = "opacity .32s ease-out"; requestAnimationFrame(() => cv.style.opacity = "0");
      setTimeout(() => { cv.remove(); end(); }, 380);
    }
  };
  requestAnimationFrame(frame);
}

const clock = $("#clock");
const tickClock = () => clock.textContent = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Seoul", hour: "2-digit", minute: "2-digit", second: "2-digit" }).format(new Date());
tickClock(); setInterval(tickClock, 1000);

function closeSheet() {}
$$(".links a span").forEach(s => s.dataset.t = s.textContent);

mqReduce.addEventListener?.("change", () => render(parse()));
/* ?px=1 opens in pixel mode, ?still=1 skips entrances (used for the page seen through the tear) */
const QS = new URLSearchParams(location.search);
if (QS.get("px") === "1") document.documentElement.classList.add("px");
if (QS.has("still")) { noIntro = true; document.documentElement.classList.add("still"); }
if (PX() && !QS.has("still")) BGM.start();
go(true);
if (PX()) (document.fonts ? document.fonts.ready : Promise.resolve()).then(brandMode);
}
