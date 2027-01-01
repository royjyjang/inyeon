/* INYEON SEOUL: one card that behaves like a card, and somebody living in it.
   Everything moves on one clock, by springs, with transform and opacity only.
   The drawing is the decided one: at rest every part stands exactly where it stands in the flat picture. */
const Alive = (() => {
  const { P, F, list } = CH, FACES = ["wave", "wave", "wow", "wow", "heart", "heart", "fist", "fist", "hm", "hm"];
  const RARE = new Set([17, 24, 29, 30, 34, 35, 40, 47, 59]);
  const two = (n) => String(n).padStart(2, "0"), clamp = (v, a = -1, b = 1) => Math.min(b, Math.max(a, v)), D = Math.PI / 180;

  /* ---------- colour: the same three numbers, read on the wider scale of a phone that has one ---------- */
  const wide = matchMedia("(color-gamut: p3)").matches && CSS.supports("color", "color(display-p3 1 1 1)");
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => { const B = hex(b); return "#" + hex(a).map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, "0")).join(""); };
  const css = (h) => wide ? `color(display-p3 ${hex(h).map((v) => (v / 255).toFixed(4)).join(" ")})` : h;

  /* ---------- the character, taken apart into the pieces that move ---------- */
  F.hm = F.tear.replace(/<path d="M54 38c[^>]*>/, ""); /* the face on the decided Ocean and Rain cards: the same, without the drop */
  const tags = (s) => s.match(/<[^>]+>/g) || [];
  const at = (t) => { const m = /cx="(-?[\d.]+)" cy="(-?[\d.]+)"/.exec(t) || / d="M(-?[\d.]+)[ ,](-?[\d.]+)/.exec(t); return [+m[1], +m[2]]; };
  const ink = (s, k) => s.replace(/stroke-width="([\d.]+)"/g, (_, v) => `stroke-width="${Math.max(2, v * (v > 6 ? .902 : .776)).toFixed(2)}"`).split("#a0b0c0").join("var(--c)").split("#83909d").join("var(--cs)").split("#1d1a2b").join("#342325").split("url(#k)").join(`url(#${k})`);
  function pieces(face) {
    const o = { brow: "", eyes: "", shut: "", cheek: "", mouth: "", hl: "", hr: "", ex: "", cy: 24 };
    for (const t of tags(F[face])) {
      const [x, y] = at(t), round = t.startsWith("<ellipse");
      if (t.includes("#a0b0c0")) o[x < 0 ? "hl" : "hr"] += t;
      else if (t.includes("#ffb3c8")) o.cheek += t;
      else if (round && Math.abs(x) === 36) { o.eyes += t; o.cy = y; } else if (t.startsWith("<circle")) o.eyes += t;
      else if (x > 100 || t.includes("#ff8fab") || t.includes("#bfe3ff")) o.ex += t;
      else if (y === 24) o.shut += t;
      else if (y < 10) o.brow += t; else o.mouth += t;
    }
    o.sleepy = !o.eyes; if (!o.shut) { const y = o.cy + 3; o.shut = `<path d="M-49 ${y} q13 9 26 0 M23 ${y} q13 9 26 0" fill="none" stroke="#1d1a2b" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`; }
    return o;
  }
  /* the words of a card: its name, the same name in Korean, its number and the two letters of the day. four of the sixty pairs of letters also mean something unkind, so only the people born on those days see them */
  const HUSH = new Set([9, 13, 33, 54]), letters = (n, own) => { const [name, day] = CARDS[n - 1], [a, b] = name.split(" "); return `<div class="nm">${a}<br>${b}</div><div class="kr" lang="ko">${KR[a]} ${KR[b]}</div><div class="no">${String(n).padStart(3, "0")}/060${own || !HUSH.has(n) ? `<b lang="ko">${day}</b>` : ""}</div>`; };
  let serial = 0;
  const HEAD = 'd="M-92 14 q0 -132 92 -132 q92 0 92 132 q0 96 -92 96 q-92 0 -92 -96z"';
  /* somebody without a card: the pieces, in the order they stand. the hood keeps its own colour wherever it stands */
  function puppet(n, face = FACES[(n - 1) % 10]) {
    const c = list[n - 1], h = P.H[(n - 1) % 12], f = pieces(face), k = "h" + (++serial), hood = [], nose = [];
    /* the monkey and the dog have ears where the raised hand would be */
    const lift = (s) => [8, 10].includes((n - 1) % 12) && (face === "wave" || face === "fist") ? `<g transform="translate(-13 -62)">${s}</g>` : s;
    tags(h[2]).forEach((t) => { const [, y] = at(t); (y > 10 && y < 80 ? nose : hood).push(t); });
    const layer = (name, s) => `<svg class="l ${name}" viewBox="-160 -205 320 330" aria-hidden="true">${ink(s, k)}</svg>`, e = document.createElement("div");
    e.className = "who"; e.style.setProperty("--c", css(c.color)); e.style.setProperty("--cs", css(c.shade));
    e.innerHTML = layer("sil", `<defs><filter id="${k}s" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feGaussianBlur in="SourceAlpha" stdDeviation="7"/><feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer></filter></defs><g filter="url(#${k}s)">${h[0]}${P.HOOD}${h[1]}${f.hl}${lift(f.hr)}</g>`)
      + layer("ears", h[0])
      + layer("hood", `<defs><radialGradient id="${k}" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3e2723" stop-opacity=".06"/></radialGradient></defs>${P.HOOD}<path ${HEAD} fill="url(#k)"/>${h[1]}`)
      + layer("face", P.FACE + hood.join(""))
      + layer("feat", `${nose.join("")}<g class="shut">${f.shut}</g><g class="brow">${f.brow}</g>${f.cheek}<g class="mouth">${f.mouth}</g>`)
      + layer("eyes", f.eyes)
      + layer("hands", face === "heart" ? `<g class="ex">${f.ex}</g><g class="hl">${f.hl}</g><g class="hr">${f.hr}</g>` : `<g class="hl">${f.hl}</g><g class="hr">${lift(f.hr)}</g><g class="ex">${lift(f.ex)}</g>`);
    const r = { n, who: e, face, sleepy: f.sleepy, cy: f.cy }; for (const s of ["sil", "ears", "hood", "face", "feat", "hands", "eyes", "shut", "brow", "mouth", "hl", "hr", "ex"]) r[s === "face" ? "skin" : s] = e.querySelector("." + s);
    r.shut.style.display = r.sleepy ? "" : "none"; r.eyes.style.transformOrigin = `50% ${((f.cy + 205) / 330 * 100).toFixed(2)}%`; return r;
  }
  /* how a sentence breaks into lines of a width, and the size at which it fits a height. everything in the units of the card */
  const ruler = document.createElement("canvas").getContext("2d");
  function lines(text, font, size, width, track = 0) { ruler.font = font.replace("*", size + "px"); const long = (t) => ruler.measureText(t).width + track * size * t.length, out = [""]; for (const w of text.split(/\s+/)) { const l = out[out.length - 1], t = l ? l + " " + w : w; if (l && long(t) > width) out.push(w); else out[out.length - 1] = t; } out.wide = Math.max(...out.map(long)); return out; }
  const fit = (text, tall, width = 196, sizes = [33.3, 30, 27, 24.5, 22, 20, 18, 16.5, 15, 13.5]) => { for (const s of sizes) { const L = lines(text, "400 * Tilt, Fig, sans-serif", s, width, -.035); if (L.wide <= width && L.length * s * .98 <= tall) return s; } return sizes[sizes.length - 1]; };
  /* a card. n: one of the sixty, with its name on it. or {n, ask, color, face}: a question on it, and the visitor's own character under it */
  function front(n, own) {
    const q = typeof n === "object" ? n : null, id = q ? q.n : n, c = list[id - 1], C = puppet(id, q?.face), color = q?.color || c.color, e = document.createElement("div");
    e.className = "front" + (!q && RARE.has(id) ? " rare" : ""); e.style.setProperty("--c", css(color)); e.style.setProperty("--cd", css(mix(color, "#2c1f22", .52)));
    if (!q) { e.setAttribute("role", "img"); e.setAttribute("aria-label", `${c.name}, card ${id} of 60`); }
    e.innerHTML = `<i class="lit"></i><i class="sheen"></i><i class="glint"></i><div class="w">${q ? `<div class="nm ask"></div>` : letters(id, own)}</div><i class="dim"></i><i class="rim"></i>`;
    if (q) { const a = e.querySelector(".ask"); a.textContent = q.ask; a.style.setProperty("--fs", fit(q.ask, 90)); }
    for (const s of ["sheen", "glint", "w", "lit", "dim"]) C[s] = e.querySelector("." + s); C.w.after(C.who); return Object.assign(C, { n: q ? q : n, e, color });
  }

  /* ---------- springs ---------- */
  const spring = (k, c, x = 0) => ({ x, v: 0, to: x, k, c, step(h) { this.v += (this.k * (this.to - this.x) - this.c * this.v) * h; this.x += this.v * h; }, set(x) { this.x = this.to = x; this.v = 0; } });
  const soft = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); }, out = (t) => 1 - (1 - clamp(t, 0, 1)) ** 4;

  /* ---------- the card ---------- */
  function card(hold, first, calm, filmed) {
    hold.innerHTML = `<canvas class="far"></canvas><canvas class="near"></canvas><div class="turn"><i class="core"></i><i class="core"></i><i class="core"></i><div class="back">${Logo.svg("stack", "#fff")}</div></div>`;
    const $ = (s) => hold.querySelector(s), turn = $(".turn"), far = $(".far"), near = $(".near"), cores = [...hold.querySelectorAll(".core")];
    let A = front(first), B = null, u = 1, T = 0, lent = null;
    turn.append(A.e);
    /* the two shadows are drawn once and then only moved: a blur that is worked out again for every frame is the dearest thing on the page */
    const cast = (color) => [[far, 22], [near, 6]].forEach(([c, soft]) => { const m = soft * 3, x = (c.width = 228 + 2 * m, c.height = Math.ceil(330.6 + 2 * m), c.getContext("2d")), X = m - 3000, W = 228, H = 330.6, r = 15; x.shadowColor = color; x.shadowBlur = soft * 2; x.shadowOffsetX = 3000; x.beginPath(); x.moveTo(X + r, m); x.arcTo(X + W, m, X + W, m + H, r); x.arcTo(X + W, m + H, X, m + H, r); x.arcTo(X, m + H, X, m, r); x.arcTo(X, m, X + W, m, r); x.closePath(); x.fill(); });
    const tint = (C) => { hold.style.setProperty("--card", css(C.color)); hold.style.setProperty("--edge", css(mix(C.color, "#ffffff", .66))); }; tint(A);

    const S = { a: spring(150, 15), b: spring(150, 15), spin: spring(33, 9.5), rise: spring(150, 15.5), lift: spring(120, 15), press: spring(520, 30), gx: spring(560, 38), gy: spring(560, 38), hx: spring(120, 16), hy: spring(120, 16), ear: spring(150, 9), hop: spring(260, 17), sweep: spring(1, 1) };
    let finger = null, watch = null, gone = null, goneTill = 0, idle = 1, idleTo = 1, shutTill = 0, blinkAt = 1.3, blink = 9, twice = false, lookAt = 2.2, wander = [0, 0], act = null, nextAct = 7, sweepT = 9, sweepNext = 6.5, hopT = 9, shakeT = 9, shade = 1;

    function step(h) {
      T += h; idle += (idleTo - idle) * Math.min(1, h * 5);
      const o = finger || watch || (T < goneTill ? gone : null);
      if (finger) { S.a.to = -clamp((finger[1] - 165) / 250) * 13; S.b.to = clamp((finger[0] - 114) / 190) * 16; } else { S.a.to = watch ? -clamp((watch[1] - 165) / 420) * 5 : 0; S.b.to = watch ? clamp((watch[0] - 114) / 300) * 5 : 0; }
      if (T > lookAt) { wander = Math.random() < .5 ? [0, 0] : [Math.random() * 1.5 - .75, Math.random() * .9 - .5]; lookAt = T + 1.1 + Math.random() * 2.4; }
      const g = o ? [clamp((o[0] - 114) / 120), clamp((o[1] - 262) / 150)] : wander; S.gx.to = g[0]; S.gy.to = g[1]; S.hx.to = g[0]; S.hy.to = g[1];
      S.ear.to = S.hx.x * .55 + clamp((S.b.x + (S.spin.to - S.spin.x) * .12) / 16, -1.4, 1.4) * .45;
      for (const k in S) if (k !== "sweep") S[k].step(h);
      blink += h; if (T > blinkAt) { blink = 0; blinkAt = T + (twice ? .24 : 1.9 + Math.random() * 3.6); twice = !twice && Math.random() < .22; }
      hopT += h; sweepT += h; shakeT += h; if (T > sweepNext) { sweepT = 0; sweepNext = T + 6 + Math.random() * 3; }
      if (act) { act.t += h; if (act.t > act.len) act = null; } else if (T > nextAct) doAct(.62);
      for (let i = 0; i < waits.length; i++) if (waits[i].f()) waits.splice(i--, 1)[0].ok();
    }
    const LEN = { wave: 1.35, wow: .95, heart: 1.2, fist: 1.15, hm: 1.25 };
    function doAct(size = 1) { act = { t: 0, len: LEN[(lent?.C || A).face] || 1, size }; nextAct = T + 6.5 + Math.random() * 3.5; }

    const tr = (e, x, y, rest = "") => { e.style.transform = `translate3d(${(x * u).toFixed(3)}px,${(y * u).toFixed(3)}px,0)${rest}`; };
    function pose(C, a, b) {
      const sx = clamp(Math.sin(b * D), -.36, .36), sy = -clamp(Math.sin(a * D), -.36, .36), gx = S.hx.x, gy = S.hy.x, breathe = idle * Math.sin(T * 1.9);
      /* hop: a small squash before and after */
      const j = hopT < .62 ? hopT / .62 : 1, up = j < 1 ? Math.sin(Math.PI * clamp((j - .16) / .62, 0, 1)) : 0, sq = j < 1 ? (j < .16 ? Math.sin(Math.PI * j / .32) * .045 : j > .74 ? Math.sin(Math.PI * (j - .74) / .26) * .04 : -up * .03) : 0;
      const no = shakeT < .5 ? Math.sin(shakeT * 2 * Math.PI * 4) * (1 - shakeT / .5) * 5 : 0;
      C.who.style.transform = `translate3d(${(no * u).toFixed(3)}px,${((-up * 13 - breathe * .5 + Math.max(-.07, S.rise.x) * 236) * u).toFixed(3)}px,0) scale(${(1 + sq * .7 - breathe * .002).toFixed(4)},${(1 - sq + breathe * .0055).toFixed(4)})`;
      const lag = S.ear.x;
      tr(C.sil, -sx * 26 - gx * .8, 3.2 - sy * 22);
      tr(C.ears, -sx * 13 - gx * 1.1, -sy * 9 + gy * .9 - up * 1.5, ` rotate(${(-(lag - gx) * 3.4 + breathe * .35).toFixed(3)}deg)`);
      tr(C.hood, gx * .5, gy * .35);
      tr(C.skin, sx * 9 + gx * 2.3, sy * 7 + gy * 1.7);
      tr(C.feat, sx * 17 + gx * 4.9, sy * 13 + gy * 3.7);
      tr(C.hands, sx * 25 + gx * 1.2, sy * 18 + gy * .8);
      if (C.w) { tr(C.w, sx * 5, sy * 4); const seen = 1 - clamp(S.rise.x * 1.5, 0, 1); if (C.seen !== seen) { C.seen = seen; C.w.style.opacity = seen; } }
      /* eyes: the finger pulls them a little further than the face */
      const e = act && act.t < act.len ? act : null, k = blink < .055 ? blink / .055 : blink < .1 ? 1 : blink < .19 ? 1 - (blink - .1) / .09 : 0, asleep = T < shutTill, b1 = asleep ? 1 : k;
      if (!C.sleepy) {
        const closed = b1 > .74, big = C.face === "wow" && e ? 1 + .13 * e.size * Math.sin(Math.PI * clamp(e.t / .8, 0, 1)) : 1;
        if (C.closed !== closed) { C.closed = closed; C.eyes.style.display = closed ? "none" : ""; C.shut.style.display = closed ? "" : "none"; }
        if (!closed) tr(C.eyes, sx * 17 + gx * 4.9 + (S.gx.x - gx) * 2.4 + S.gx.x * 1.35, sy * 13 + gy * 3.7 + (S.gy.x - gy) * 1.9 + S.gy.x * 1.05, ` scale(${big.toFixed(3)},${((1 - b1 * .86) * big).toFixed(3)})`);
      }
      acts(C, e);
    }
    /* five small habits, one for each kind of face */
    function acts(C, e) {
      if (!e) { if (C.moved) { [C.hl, C.hr, C.ex, C.mouth, C.brow].forEach((g) => g.removeAttribute("transform")); C.ex.removeAttribute("opacity"); C.moved = false; } return; }
      C.moved = true; const t = e.t, L = e.len, env = Math.min(1, t / .14) * Math.min(1, (L - t) / .3), z = e.size, set = (g, s) => g.setAttribute("transform", s);
      if (C.face === "wave") { const r = -Math.sin(t * 2 * Math.PI * 2.7) * 13 * env * z; set(C.hr, `rotate(${r.toFixed(2)} 72 66)`); set(C.ex, `rotate(${r.toFixed(2)} 72 66)`); C.ex.setAttribute("opacity", (.45 + .55 * Math.abs(Math.cos(t * 2 * Math.PI * 2.7))).toFixed(2)); }
      if (C.face === "fist") { const y = -Math.abs(Math.sin(t * Math.PI * 2.6)) * 15 * env * z; set(C.hr, `translate(0 ${y.toFixed(2)})`); set(C.ex, `translate(${(-y * .28).toFixed(2)} ${(y * 1.35).toFixed(2)})`); set(C.brow, `translate(0 ${(-y * .12).toFixed(2)})`); }
      if (C.face === "wow") { const x = Math.sin(t * 2 * Math.PI * 9) * 1.5 * env * z, m = 1 + .22 * z * Math.sin(Math.PI * clamp(t / .8, 0, 1)); set(C.hl, `translate(${x.toFixed(2)} ${(-2.4 * env * z).toFixed(2)})`); set(C.hr, `translate(${(-x).toFixed(2)} ${(-2.4 * env * z).toFixed(2)})`); set(C.mouth, `translate(0 50) scale(${m.toFixed(3)}) translate(0 -50)`); }
      if (C.face === "heart") { const p = (c) => Math.exp(-(((t - c) / .085) ** 2)), m = 1 + z * (.2 * p(.16) + .15 * p(.42) + .11 * p(.86)); set(C.ex, `translate(0 74) scale(${m.toFixed(3)}) translate(0 -74)`); const w = (m - 1) * 14; set(C.hl, `translate(${(-w).toFixed(2)} 0)`); set(C.hr, `translate(${w.toFixed(2)} 0)`); }
      if (C.face === "hm") { const k = Math.sin(Math.PI * clamp(t / .95, 0, 1)) * z; set(C.hl, `translate(${(-3 * k).toFixed(2)} ${(-15 * k).toFixed(2)})`); set(C.hr, `translate(${(3 * k).toFixed(2)} ${(-15 * k).toFixed(2)})`); set(C.mouth, `translate(${(Math.sin(t * 2 * Math.PI * 3) * 1.6 * env * z).toFixed(2)} 0)`); }
    }

    function draw() {
      if (lent) { const own = u; u = lent.u; pose(lent.C, S.a.x + idle * Math.sin(T * .83) * 1.4, S.b.x + idle * Math.sin(T * .61 + .6) * 2.8); u = own; return; }
      const a = S.a.x + idle * (Math.sin(T * .83) * 2.1 + Math.sin(T * 1.37 + 1) * .8), b = S.b.x + idle * (Math.sin(T * .61 + .6) * 4.2 + Math.sin(T * 1.13) * 1.1), th = b + S.spin.x, lift = S.lift.x, s = 1 + lift * .115 - S.press.x * .028;
      turn.style.transform = `translate3d(0,${(-lift * 13 * u).toFixed(3)}px,0) scale(${s.toFixed(4)}) rotateX(${a.toFixed(3)}deg) rotateY(${th.toFixed(3)}deg)`;
      const c = Math.cos(th * D), w = Math.max(.07, Math.abs(c)), hi = Math.max(0, lift);
      far.style.transform = `translate3d(${(-b * .75 * u).toFixed(2)}px,${((15 + a * .7 + hi * 22) * u).toFixed(2)}px,0) scale(${(w * (.94 + hi * .1)).toFixed(3)},${(.95 + hi * .05).toFixed(3)})`; far.style.opacity = ((.46 - hi * .16) * shade).toFixed(3);
      near.style.transform = `translate3d(${(-b * .22 * u).toFixed(2)}px,${((4.5 + a * .2 + hi * 12) * u).toFixed(2)}px,0) scale(${(w * .985).toFixed(3)},.985)`; near.style.opacity = ((.5 - hi * .34) * shade).toFixed(3);
      const back = c < 0, C = A, shown = back ? b : ((th + 180) % 360 + 360) % 360 - 180;
      pose(C, a, shown);
      /* light comes from the upper left and stays there while the card turns under it */
      const sb = Math.sin(shown * D), sa = Math.sin(a * D), I = -.35 * sb + .55 * sa, run = clamp(sweepT / .95, 0, 1), at2 = run * run * (3 - 2 * run);
      C.lit.style.opacity = clamp(I * 1.5, 0, .36).toFixed(3); C.dim.style.opacity = clamp(-I * .7, 0, .17).toFixed(3);
      C.sheen.style.transform = `translate3d(${((-shown * 5.4 + a * 2.6) * u).toFixed(2)}px,0,0)`;
      /* one clean pass of light, only when there is a reason: the card has landed, or nobody has touched it for a while */
      const pass = run > 0 && run < 1; if (C.pass !== pass) { C.pass = pass; C.glint.style.opacity = pass ? 1 : 0; } if (pass) C.glint.style.transform = `translate3d(${((at2 * 2 - 1) * 330 * u).toFixed(2)}px,0,0)`;
    }

    /* ---------- one clock ---------- */
    const waits = [], until = (f) => new Promise((ok) => { waits.push({ f, ok }); }), after = (s) => { const t = T + s; return until(() => T >= t); };
    let last = 0, acc = 0, manual = false; const H = 1 / 240;
    const run = (dt) => { acc += Math.min(dt, .06); while (acc >= H) { step(H); acc -= H; } draw(); };
    const loop = (t) => { if (!manual) run(last ? (t - last) / 1000 : H); last = t; requestAnimationFrame(loop); };

    /* ---------- what the page can ask for ---------- */
    let job = 0, ends = Promise.resolve();
    const ready = () => Promise.resolve();
    /* the card turns, and on its far side the face is changed. turns: how many times round */
    async function flip(n, { turns = 1, crouch = false, own = false } = {}) {
      const me = ++job, C = front(n, own); C.e.classList.add("under"); turn.insertBefore(C.e, A.e); if (B) B.e.remove(); B = C; await ready(C); if (me !== job) return false;
      if (calm) { A.e.remove(); A = C; B = null; C.e.classList.remove("under"); tint(C); draw(); return true; }
      if (crouch) { shutTill = T + 9; idleTo = 0; S.lift.to = -.42; S.a.to = 0; await after(.15); if (me !== job) return false; }
      shutTill = Math.max(shutTill, crouch ? T + 9 : T + .3);
      const base = Math.ceil((S.spin.x - 100) / 360) * 360; S.spin.to = Math.max(S.spin.to, base + 360 * turns); S.lift.to = 1; S.spin.v += crouch ? 260 : 0;
      await until(() => S.spin.x >= base + 178); if (me !== job) return false;
      if (crouch) S.rise.set(1); else S.rise.set(0); A.e.remove(); C.e.classList.remove("under"); A = C; B = null; tint(C);
      await until(() => S.spin.x >= S.spin.to - 118); S.lift.to = 0; S.rise.to = 0; if (me !== job) return false;
      await until(() => S.spin.x >= S.spin.to - 11); idleTo = 1; sweepT = 0; sweepNext = T + 7; if (me !== job) return false;
      return true;
    }
    /* out of the wall. it turns on the way and lands looking at you. a secret one starts with its back to you, and the character comes up last */
    async function deal(n, { turns = 1, secret = false, own = false } = {}) {
      const me = ++job, C = front(n, own); if (B) { B.e.remove(); B = null; } A.e.remove(); A = C; turn.append(C.e); tint(C); act = null; sweepT = hopT = 9;
      if (calm) { draw(); return true; }
      for (const k of ["lift", "a", "b", "press"]) S[k].set(0); idle = idleTo = 0; shutTill = T + 9; S.rise.set(secret ? 1 : 0); S.spin.set(secret ? 180 - 360 * turns : -360 * turns); S.spin.to = 0; draw();
      await until(() => S.spin.x >= -118); if (me !== job) return false; S.rise.to = 0;
      await until(() => S.spin.x >= -11); if (me !== job) return false; idleTo = 1; sweepT = 0; sweepNext = T + 7; return true;
    }
    /* before it goes back: eyes shut, standing straight */
    const rest = () => { job++; act = null; shutTill = T + 9; idleTo = 0; S.lift.to = S.a.to = S.b.to = 0; S.spin.to = Math.round(S.spin.x / 360) * 360; };
    const wake = (size = 1, hop = true) => { shutTill = T + .1; if (hop) hopT = 0; blinkAt = T + 1.7; wander = [0, 0]; lookAt = T + 2; doAct(size); };
    hold.addEventListener("contextmenu", (e) => e.preventDefault());
    if (calm) { idle = idleTo = 0; blinkAt = nextAct = sweepNext = lookAt = 1e9; } else { S.b.set(0); S.spin.set(-26); S.spin.to = 0; S.lift.set(.25); S.lift.to = 0; sweepT = -.1; hopT = -.0; hopT = 9; }
    draw(); if (!calm && !filmed) requestAnimationFrame(loop);
    return {
      get n() { return A.n; }, get t() { return T; }, get face() { return A; }, get turn() { return turn; }, get back() { return Math.cos((S.b.x + S.spin.x) * D) < 0; }, shadows: [far, near], ready: () => ready(A), size(v) { u = v; if (calm) draw(); }, flip, deal, rest, wake, after, cast, shade(v) { shade = v; },
      /* another face at once, while nobody is looking */
      put(n, own = false) { job++; const C = front(n, own); if (B) { B.e.remove(); B = null; } A.e.remove(); A = C; turn.append(C.e); tint(C); act = null; S.rise.set(0); S.spin.set(0); S.lift.set(0); shutTill = 0; idle = idleTo = calm ? 0 : 1; draw(); },
      /* face down, and waiting */
      shut(color) { job++; act = null; if (B) { B.e.remove(); B = null; } S.rise.set(0); S.lift.set(0); S.spin.set(180); idle = idleTo = calm ? 0 : 1; hold.style.setProperty("--card", css(color)); draw(); },
      finger(p) { if (calm) return; if (!p && finger) { gone = finger; goneTill = T + .55; } finger = p; }, watch(p) { if (!calm) watch = p; }, press(on) { S.press.to = on ? 1 : 0; }, hop() { if (!calm) { hopT = 0; if (!act) doAct(); } }, nod() { if (!calm) hopT = 0; }, shake() { if (!calm) shakeT = 0; }, throw(dir) { if (calm) return; S.spin.to += 360 * dir; S.lift.to = .7; const g = S.spin.to; until(() => Math.abs(S.spin.x - g) < 120 || S.spin.to !== g).then(() => { S.lift.to = 0; }); },
      sleep() { shutTill = T + 9; }, lend(C, size) { if (lent?.C === C) { if (C) lent.u = size; return; } lent = C ? { C, u: size } : null; act = null; hopT = shakeT = 9; if (C && calm) draw(); }, film(on) { manual = on; }, run, skip() { S.spin.set(S.spin.to); S.lift.set(0); }, still() { const s = [idle, T]; idle = idleTo = 0; for (const k in S) S[k].set(0); wander = [0, 0]; shutTill = 0; blink = 9; act = null; draw(); idle = s[0]; },
    };
  }

  /* the flat card as one drawing, for the picture a friend gets */
  const flat = (n, { color, face } = {}) => { const c = list[n - 1], u = 228; return `<svg xmlns="http://www.w3.org/2000/svg" width="780" height="1131" viewBox="0 0 ${u} 330.6"><rect width="${u}" height="331" fill="${color || c.color}"/>${CH.g(n, { face: face || FACES[(n - 1) % 10], x: 114, y: 265.25, s: .7975 })}</svg>`; };
  /* is this colour too dark for dark letters? */
  const dark = (h) => { const [r, g, b] = hex(h).map((v) => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b < .2; };
  return { card, front, puppet, dark, lines, fit, flat, mix, css, wide, hex, RARE, two, clamp, HUSH, letters };
})();
