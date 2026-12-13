/* KNOWN® — pixel type engine.
   Takes real DOM text (still there for layout, selection and screen readers),
   rasterises it in the page's own grotesk at a coarse cell size, and draws it
   back as square cells on a canvas. Cells can assemble (reveal), scatter in from
   a field (hero), shift in row bands (controlled glitch) and get pushed by the
   pointer (hover distortion). Nothing runs when nothing moves. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const all = new Set();
  const ease = t => 1 - Math.pow(1 - t, 3);
  const rnd = (a, b) => a + Math.random() * (b - a);
  let raf = 0;
  const loop = () => {
    raf = 0; const now = performance.now(); let busy = false;
    all.forEach(p => { if (!p.el.isConnected) { p.kill(); return; } if (p.dirty || p.active(now)) { p.draw(now); busy = busy || p.active(now); } });
    if (busy) kick();
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };

  function Pix(el, o = {}) {
    if (el._pix) { el._pix.layout(); return el._pix; }
    const p = this; el._pix = p; p.el = el; p.o = o;
    p.cv = document.createElement("canvas"); p.cv.className = "pxc"; p.cv.setAttribute("aria-hidden", "true");
    p.ctx = p.cv.getContext("2d");
    p.color = o.color || getComputedStyle(el).color;
    el.classList.add("pxd"); el.appendChild(p.cv);
    p.cells = []; p.mode = "hidden"; p.t0 = 0; p.dur = 0; p.hov = 0; p.mx = -1e4; p.my = -1e4; p.glx = null; p.dirty = true;
    if (o.hover !== false && matchMedia("(hover: hover)").matches) {
      const host = o.hoverHost || el;
      host.addEventListener("pointermove", e => { const r = p.cv.getBoundingClientRect(); p.mx = e.clientX - r.left; p.my = e.clientY - r.top; p.hovOn = true; kick(); });
      host.addEventListener("pointerleave", () => { p.hovOn = false; kick(); });
    }
    p.layout(); all.add(p);
    if (o.reveal === false || reduce.matches) p.show(); else p.dirty = true;
    kick();
  }
  Pix.prototype.kill = function () { all.delete(this); };
  Pix.prototype.layout = function () {
    const el = this.el, cs = getComputedStyle(el), fs = parseFloat(cs.fontSize);
    if (!fs) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const cell = this.cell = Math.max(2, Math.round(fs / (this.o.cpe || 14) * dpr) / dpr);
    const font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
    const m = document.createElement("canvas").getContext("2d"); m.font = font;
    const ls = parseFloat(cs.letterSpacing) || 0; if ("letterSpacing" in m) m.letterSpacing = ls + "px";
    const text = (this.o.text || el.textContent).replace(/\s+/g, " ").trim();
    const mt = m.measureText(text), asc = mt.fontBoundingBoxAscent || fs * .9, desc = mt.fontBoundingBoxDescent || fs * .25;
    const r = el.getBoundingClientRect(), disp = cs.display;
    /* where the DOM puts the baseline inside the element box */
    const base = disp === "inline" ? asc : (parseFloat(cs.paddingTop) || 0) + (Math.min(r.height, parseFloat(cs.lineHeight) || r.height) - (asc + desc)) / 2 + asc;
    const pad = this.pad = Math.round((this.o.pad || 0) * fs / cell) * cell;
    let x0 = parseFloat(cs.paddingLeft) || 0;
    if (cs.textAlign === "center") x0 = (r.width - mt.width) / 2; else if (cs.textAlign === "right" || cs.textAlign === "end") x0 = r.width - (parseFloat(cs.paddingRight) || 0) - mt.width;
    const top = Math.floor((base - asc - fs * .08) / cell) * cell;
    const W = Math.ceil((mt.width + Math.max(0, x0) + cell * 2) / cell), Hh = Math.ceil((asc + desc + fs * .16) / cell);
    /* low-res raster: one canvas pixel per cell */
    /* supersampled raster: draw 6x larger, then measure how much of each cell the glyph covers.
       Cleaner than letting the browser hint tiny text, and keeps counters open. */
    const SS = 6, s = document.createElement("canvas"); s.width = W * SS; s.height = Hh * SS;
    const c = s.getContext("2d", { willReadFrequently: true }); c.font = `${cs.fontStyle} ${cs.fontWeight} ${fs / cell * SS}px ${cs.fontFamily}`;
    if ("letterSpacing" in c) c.letterSpacing = ls / cell * SS + "px";
    c.fillStyle = "#fff"; c.textBaseline = "alphabetic"; c.fillText(text, Math.max(0, x0) / cell * SS, (base - top) / cell * SS);
    const d = c.getImageData(0, 0, W * SS, Hh * SS).data, th = (this.o.th || .5) * SS * SS * 255, RW = W * SS;
    const old = this.cells; this.cells = [];
    for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) {
      let a = 0; for (let j = 0; j < SS; j++) { const row = ((y * SS + j) * RW + x * SS) * 4 + 3; for (let i = 0; i < SS; i++) a += d[row + i * 4]; }
      if (a > th) this.cells.push({ x, y });
    }
    this.cols = W; this.rows = Hh;
    this.cv.style.left = Math.min(0, x0) - pad + "px"; this.cv.style.top = top - pad + "px";
    const cw = W * cell + pad * 2, ch = Hh * cell + pad * 2;
    this.cv.style.width = cw + "px"; this.cv.style.height = ch + "px";
    this.cv.width = Math.round(cw * dpr); this.cv.height = Math.round(ch * dpr); this.dpr = dpr; this.cw = cw; this.ch = ch;
    if (old.length && this.mode !== "hidden") this.seed(this.mode);
    this.dirty = true; kick();
  };
  Pix.prototype.seed = function (mode) {
    const C = this.cols, R = this.rows, padC = this.pad / this.cell;
    const band = Array.from({ length: R }, () => Math.round(rnd(-1, 1) * (this.o.spread || 9)));
    this.cells.forEach(e => {
      if (mode === "scatter") {
        e.d = rnd(0, .45) + Math.hypot(e.x / C - .5, e.y / R - .5) * .25;
        e.sx = Math.round(rnd(-padC, C + padC)) - e.x; e.sy = Math.round(rnd(-padC, R + padC)) - e.y;
      } else { e.d = e.x / C * .45 + rnd(0, .3); e.sx = band[e.y] * (Math.random() < .7 ? 1 : 0); e.sy = 0; }
    });
  };
  Pix.prototype.reveal = function (mode = "sweep", dur) {
    if (reduce.matches) return this.show();
    this.seed(mode); this.mode = mode; this.t0 = performance.now(); this.dur = (dur || (mode === "scatter" ? 1.6 : .95)) * 1000; this.dirty = true; kick();
  };
  Pix.prototype.show = function () { this.mode = "shown"; this.dirty = true; kick(); };
  Pix.prototype.hide = function () { this.mode = "hidden"; this.dirty = true; kick(); };
  Pix.prototype.glitch = function (bands) {
    if (reduce.matches) return;
    this.glx = { until: performance.now() + 110, bands }; kick();
  };
  Pix.prototype.active = function (now) {
    return (this.mode !== "hidden" && this.mode !== "shown" && now - this.t0 < this.dur) || this.hovOn || this.hov > .01 || (this.glx && now < this.glx.until + 20);
  };
  Pix.prototype.draw = function (now) {
    this.dirty = false;
    const c = this.ctx, k = this.cell, pad = this.pad, gap = Math.max(.6, k * (this.o.gap ?? .12));
    c.setTransform(this.dpr, 0, 0, this.dpr, 0, 0); c.clearRect(0, 0, this.cw, this.ch);
    if (this.mode === "hidden") return;
    this.hov += ((this.hovOn ? 1 : 0) - this.hov) * .14;
    const anim = this.mode !== "shown", T = anim ? (now - this.t0) / this.dur : 2;
    if (anim && T >= 1) this.mode = "shown";
    const gl = this.glx && now < this.glx.until ? this.glx.bands : null;
    const R = this.rows, rad = k * (this.o.rad || 7), h = this.hov;
    c.fillStyle = this.color;
    for (const e of this.cells) {
      let x = e.x, y = e.y;
      if (anim) {
        const lt = (T - e.d) / .45; if (lt <= 0) continue;
        const q = lt >= 1 ? 1 : ease(lt);
        /* stepped travel: positions snap to the cell grid while they converge */
        x += Math.round(e.sx * (1 - q)); y += Math.round(e.sy * (1 - q));
        if (lt < .12 && Math.random() < .5) continue;
      }
      if (gl) { const f = e.y / R; for (const b of gl) if (f >= b[0] && f < b[1]) x += b[2]; }
      let px = x * k + pad, py = y * k + pad;
      if (h > .01) {
        const dx = px + k / 2 - this.mx, dy = py + k / 2 - this.my, dd = Math.hypot(dx, dy);
        if (dd < rad) { const f = (1 - dd / rad) ** 2 * h; px += Math.round(dx / (dd || 1) * f * 2.2) * k; py += Math.round(dy / (dd || 1) * f * 1.2) * k; }
      }
      c.fillRect(px, py, k - gap, k - gap);
    }
  };

  /* fragmented text: characters resolve left to right through block glyphs */
  const BL = "▖▗▘▝▚▞▙▛▜▟█▓▒░";
  function scramble(el, dur = 420) {
    if (reduce.matches || el._scr || el.children.length) return;
    const txt = el.dataset.txt || (el.dataset.txt = el.textContent), n = txt.length, t0 = performance.now(); el._scr = 1;
    const st = t => {
      const k = Math.min(1, (t - t0) / dur);
      let out = ""; for (let i = 0; i < n; i++) { const ch = txt[i]; out += ch === " " || i / n < k * 1.15 - .15 ? ch : BL[(Math.random() * BL.length) | 0]; }
      el.textContent = k < 1 ? out : txt;
      if (k < 1) requestAnimationFrame(st); else el._scr = 0;
    };
    requestAnimationFrame(st);
  }

  window.PIX = {
    make: (el, o) => new Pix(el, o),
    get: el => el._pix,
    unmake: el => { const p = el && el._pix; if (!p) return; p.kill(); p.cv.remove(); el.classList.remove("pxd"); delete el._pix; },
    relayout: () => all.forEach(p => p.el.isConnected ? p.layout() : p.kill()),
    scramble,
  };
})();
