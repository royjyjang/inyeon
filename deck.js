/* INYEON SEOUL: the pile. Everything there is to read stands on cards: one thing on a card, a title, a few lines, and somebody peeking over the edge.
   A text that is too long for one card goes on on the next one, so nothing scrolls inside a card and no letter gets smaller */
const Deck = (() => {
  const { css, clamp } = Alive, W = 330, H = 478.5;
  /* one kind of apostrophe everywhere, and "10-year" never breaks in two */
  const nice = (t) => String(t).replace(/'/g, "’").replace(/(\d)-(?=[a-z])/g, "$1\u2060-\u2060"), neat = (e) => { const w = document.createTreeWalker(e, 4); for (let n; (n = w.nextNode());) { const t = nice(n.data); if (t !== n.data) n.data = t; } return e; };
  const el = (tag, name = "", ...kids) => { const e = document.createElement(tag); if (name) e.className = name; e.append(...kids.map((k) => typeof k === "string" ? nice(k) : k)); return e; };
  /* the texts of the engine hold a little HTML. what a visitor typed never comes in this way: it is always put in as text */
  const html = (tag, name, h) => { const e = el(tag, name); e.innerHTML = h; return neat(e); };

  /* ---------- one block of text ---------- */
  function rows(b) {
    return b.items.map((i) => { const e = el("div", "li" + (i.high ? " high" : "") + (i.now ? " now" : "")); if (i.name) e.append(el("b", "", i.name)); if (i.html) e.append(html("span", "", i.html)); return e; });
  }
  /* twelve months, or a life in steps of ten years. the best one is full, the slow one is empty, and both are named in words */
  function bars(b) {
    const e = el("figure", "bars " + b.t), n = b.bars.length, plot = el("div", "plot"); if (b.title) e.append(el("figcaption", "", b.title));
    plot.setAttribute("role", "img"); plot.setAttribute("aria-label", b.label || b.title || "");
    for (const x of b.bars) { const c = el("div", (x.high ? "hi" : "") + (x.low ? " lo" : "") + (x.now ? " now" : ""), el("i"), el("small", "", x.label)); c.firstChild.style.setProperty("--h", (.12 + .88 * x.size).toFixed(3)); plot.append(c); }
    plot.style.setProperty("--n", n); e.append(plot);
    if (b.t === "months") { e.append(el("p", "key", el("span", "hi", b.best), el("span", "lo", b.slow))); if (b.note) e.append(el("p", "how", b.note)); }
    else if (b.legend?.length) e.append(el("p", "key", ...b.legend.map((l) => el("span", l.high || l.t === "high" ? "hi" : l.low || l.t === "low" ? "lo" : "now", l.text))));
    return e;
  }
  /* the one word everything is about, as large as the card is wide. seven dots stand in its place until the card is open */
  const hero = (b) => { const e = el("p", "hero", b.text); e.style.setProperty("--fs", Alive.fit(b.text, 122, 284, [74, 66, 58, 51, 45, 40, 35, 31])); return e; }, dots = () => { const e = el("p", "dots", ...Array.from({ length: 7 }, () => el("i"))); e.setAttribute("aria-label", "Hidden"); return e; };
  /* the one thing to do, as large as leaves room for somebody under it */
  const big = (b) => { const e = b.html != null ? html("p", "big", b.html) : el("p", "big", b.text); e.style.setProperty("--fs", Alive.fit(e.textContent, 246, 284, [27, 25, 23, 21, 19.5])); return e; };
  const NAME = { p: "", line: "last" }, put = (b) => b.node ? [b.node] : b.t === "hero" ? [hero(b)] : b.t === "big" ? [big(b)] : b.t === "dots" ? [dots()] : b.t === "months" || b.t === "road" ? [bars(b)] : b.items ? rows(b) : b.html != null ? [html(b.t === "h" ? "h3" : "p", b.t === "h" ? "" : NAME[b.t] || b.t, b.html)] : [el(b.t === "h" ? "h3" : "p", b.t === "h" ? "" : NAME[b.t] || b.t, b.text)];

  /* ---------- one card, as many pages as it takes ---------- */
  function sheet(c, first) {
    const e = el("article", "page" + (c.kind ? " " + c.kind : "") + (first ? "" : " on")), text = el("div", "text"); e.style.setProperty("--c", css(c.color)); if (c.id) e.dataset.card = c.id;
    e.append(el("div", "top", el("span", "", c.label || ""), el("span", "", c.no || ""))); if (first && c.pre) e.append(...c.pre.filter(Boolean));
    if (c.title) { const h = el("h2", first ? "" : "small", c.title); h.tabIndex = -1; e.append(h); }
    e.append(text); return { e, text, c, first };
  }
  /* what is said to do gets a card of its own, a white one: those are easy to find again */
  function parts(c) { const out = [{ ...c, blocks: [] }]; for (const b of c.blocks || []) { if (b.t === "do") { out.push({ ...c, kind: "do", color: "#ffffff", label: "Do this", title: "", blocks: [{ ...b, t: "big" }], face: "fist" }, { ...c, blocks: [], more: true }); } else out[out.length - 1].blocks.push(b); } return out.filter((x, i) => !i ? x.blocks.length || out.length === 1 : x.blocks.length); }
  function pages(c, room) {
    const all = []; let first = true;
    for (const part of parts(c)) {
      let p = sheet(part, first && !part.more); room.append(p.e); all.push(p); first = false; if (part.more) p.e.classList.add("on");
      const end = room.clientHeight - parseFloat(getComputedStyle(p.e).paddingBottom), over = () => p.text.offsetTop + p.text.offsetHeight > end + .5;
      const lay = (n) => { p.text.append(n); if (over() && p.text.childElementCount > 1) { /* the answer starts on its first card: as many whole sentences as fit */ if (c.cut && p.first && n.tagName === "P" && !n.children.length && /[.!?”] /.test(n.textContent)) { const t = n.textContent; n.textContent = t.match(/.+?[.!?]”?(?:\s+|$)|.+$/g)[0].trim(); const ok = !over(); n.textContent = t; if (ok) { split(n); return; } } n.remove(); /* a heading never stays behind alone */ const last = p.text.lastElementChild, take = last && last.tagName === "H3" && p.text.childElementCount > 1 ? last : null; take?.remove(); p = sheet(part, false); room.append(p.e); all.push(p); if (take) p.text.append(take); p.text.append(n); } if (over()) split(n); };
      /* one paragraph that is longer than a whole card is cut between two sentences */
      const split = (n) => { if (n.tagName !== "P" || n.children.length || !/[.!?”] /.test(n.textContent)) return; const L = n.textContent.match(/.+?[.!?]”?(?:\s+|$)|.+$/g), rest = []; while (L.length > 1 && over()) { rest.unshift(L.pop()); n.textContent = L.join("").trim(); } if (rest.length) { const m = el("p", n.className, rest.join("").trim()); lay(m); } };
      for (const b of part.blocks) put(b).forEach(lay);
    }
    all.forEach((p, i) => { p.part = i; p.of = all.length; p.free = room.clientHeight - (p.text.childElementCount ? p.text.offsetTop + p.text.offsetHeight : p.e.querySelector("h2")?.offsetTop + p.e.querySelector("h2")?.offsetHeight || 0); });
    all.forEach((p) => p.e.remove()); return all;
  }

  /* ---------- somebody at the edge ---------- */
  /* as much of the character as there is room for under the text: all of it, or only down to the eyes. a card that is full of words has nobody on it */
  function guest(p, n, u) {
    const free = p.free / u - (p.c.kind === "shut" ? 6 : 14); if (!p.c.face || free < 56) return null;
    let C = Alive.puppet(n, p.c.face); /* where only the eyes look over the edge, they are open ones */ if (free < 132 && C.sleepy) C = Alive.puppet(n, "wave"); const e = el("div", "bust", C.who); p.e.append(e); const b = C.sil.querySelector("g").getBBox(), top = 101.76 + (b.y + 205) * .7975, all = 330.6 - top, eyes = 101.76 + (C.cy + 236) * .7975 - top;
    const k = free < 132 ? clamp(free / eyes, .34, .74) : Math.min(p.c.kind === "shut" ? 1.06 : .92, free / all), seen = Math.min(all * k, free); if (seen < eyes * k * .97) { e.remove(); return null; }
    e.style.setProperty("--k", k.toFixed(4)); e.style.right = `calc(${(p.c.kind === "shut" ? (W - 228 * k) / 2 : 20 - 30 * k).toFixed(2)} * var(--v))`; e.style.bottom = `calc(${(seen - all * k).toFixed(2)} * var(--v))`; return { C, k, x: p.c.kind === "shut" ? W / 2 : W - 20 + 30 * k - 114 * k, y: H + all * k - seen - 68 * k };
  }

  /* ---------- the pile ---------- */
  /* the card in front, two more that show their corners behind it, and one that is on its way out. x is where we are, counted in cards, and a finger may stop it anywhere */
  const KX = [0, 8, -7, 0], KY = [0, 5, 7, 5], KR = [0, 2.2, -2.4, 0], KS = [1, .986, .972, .96], knot = (K, d) => { const i = Math.min(2, Math.floor(d)); return K[i] + (K[i + 1] - K[i]) * (d - i); };
  function make(pile, { life, calm, who, turned = () => {}, before = () => {}, after = () => {} }) {
    const back = () => { const e = el("div", "pback"); e.innerHTML = Logo.svg("stack", "#fff"); return e; };
    const inner = el("div", "pages"), room = el("div", "page-room"), turner = el("div", "turner", back(), inner); pile.append(turner, room);
    let L = [], cards = [], next = 0, later = 0, tag = null, x = 0, v = 0, to = 0, u = 1, on = false, last = 0, grab = null, front = null; const live = new Set();
    const clear = () => { life.lend(null); clearTimeout(later); for (const i of live) L[i]?.e.remove(); live.clear(); front = null; grab = null; on = false; v = 0; };
    /* the texts are measured in a card that nobody sees, at the size this phone has. a few of them now, the others while nothing else is going on */
    const more = () => { const i = next++; L.push(...pages({ ...cards[i], i }, room)); }, all = () => { clearTimeout(later); while (next < cards.length) more(); }, rest = () => { const t0 = performance.now(); while (next < cards.length && performance.now() - t0 < 5) more(); if (next < cards.length) later = setTimeout(rest, 16); };
    const set = (list, at = 0, name = null) => { clear(); cards = list; tag = name; next = 0; L = []; while (next < cards.length && (next < 3 || L.length < at + 3)) more(); x = to = clamp(at, 0, L.length - 1); pile.style.setProperty("--card", css(cards[0].color)); draw(); later = setTimeout(rest, 900); };
    const pose = (p, d) => {
      const q = Math.abs(d), s = d <= 0 ? [-q * 420, q * 14, -q * 10, 1, q >= 1 ? 0 : 1] : [knot(KX, q), knot(KY, q), knot(KR, q), knot(KS, q), clamp(3 - q, 0, 1)];
      p.e.style.transform = `translate3d(${(s[0] * u).toFixed(2)}px,${(s[1] * u).toFixed(2)}px,0) rotate(${s[2].toFixed(3)}deg) scale(${s[3].toFixed(4)})`; p.e.style.opacity = s[4].toFixed(3);
    };
    function draw() {
      const from = Math.max(0, Math.ceil(x - 1)), till = Math.min(L.length - 1, Math.floor(x + 2.999));
      for (const i of live) if (i < from || i > till) { L[i]?.e.remove(); live.delete(i); }
      for (let i = from; i <= till; i++) { const p = L[i]; if (!live.has(i)) { live.add(i); p.e.style.zIndex = 500 - i; inner.append(p.e); if (p.guest === undefined) p.guest = guest(p, who(), u); } pose(p, i - x); }
      const n = clamp(Math.round(x), 0, L.length - 1), p = L[n]; if (p && p !== front) { if (front) { front.e.inert = true; } front = p; for (const i of live) L[i].e.inert = L[i] !== p; life.lend(p.guest?.C || null, p.guest ? p.guest.k * u : 1); if (p.guest) life.nod(); turned(n, p); }
    }
    const step = (dt) => { const k = 210, c = 25; let t = Math.min(dt, .05); while (t > 0) { const h = Math.min(t, 1 / 240); v += (k * (to - x) - c * v) * h; x += v * h; t -= h; } if (Math.abs(to - x) < 7e-4 && Math.abs(v) < 6e-3) { x = to; v = 0; on = false; } };
    const loop = (t) => { if (!on) return; if (!grab?.moved) step(last ? (t - last) / 1000 : 1 / 60); last = t; draw(); if (on) requestAnimationFrame(loop); }, run = () => { if (!on) { on = true; last = 0; requestAnimationFrame(loop); } };
    const go = (i) => { if (i < 0) { before(); return; } if (i > L.length - 1) all(); if (i > L.length - 1) { after(); return; } to = i; if (calm) { x = i; draw(); } else run(); };

    /* a finger on the pile: the card goes with it, and on letting go the nearest one comes to rest. a tap on the right side turns on, on the left side back */
    pile.addEventListener("pointerdown", (e) => { if (grab || !L.length) return; const r = pile.getBoundingClientRect(); grab = { id: e.pointerId, X: e.clientX, Y: e.clientY, t: e.timeStamp, x, moved: false, off: false, px: e.clientX, pt: e.timeStamp, v: 0, at: [(e.clientX - r.left) / u, (e.clientY - r.top) / u], link: e.target.closest("a,button,input,textarea") }; });
    pile.addEventListener("pointermove", (e) => {
      const g = grab; if (!g || e.pointerId !== g.id || g.off) return; const dx = e.clientX - g.X, dy = e.clientY - g.Y;
      if (!g.moved) { if (Math.hypot(dx, dy) < 8) return; if (Math.abs(dy) > Math.abs(dx) * 1.2) { g.off = true; return; } g.moved = true; g.X = e.clientX; g.x = x; try { pile.setPointerCapture(g.id); } catch (_) {} getSelection()?.removeAllRanges(); run(); return; }
      const dt = e.timeStamp - g.pt; if (dt > 0) { g.v = g.v * .55 + (e.clientX - g.px) / dt * .45; g.px = e.clientX; g.pt = e.timeStamp; }
      let w = g.x - (e.clientX - g.X) / (W * u); if (w < 0) w *= .3; if (w > L.length - 1) w = L.length - 1 + (w - L.length + 1) * .3; x = clamp(w, Math.ceil(g.x) - 1.02, Math.floor(g.x) + 1.02); v = 0; if (calm) draw();
      const G = front?.guest; if (G) { const r = pile.getBoundingClientRect(); life.watch([114 + ((e.clientX - r.left) / u - G.x) / G.k, 262 + ((e.clientY - r.top) / u - G.y) / G.k]); }
    });
    const up = (e) => {
      const g = grab; if (!g || e.pointerId !== g.id) return; grab = null; life.watch(null); if (e.type === "pointercancel" && !g.moved) return;
      if (g.moved) { if (g.x > L.length - 3) all(); const fast = Math.abs(g.v) > .28 && e.type !== "pointercancel", w = fast ? (g.v < 0 ? Math.floor(g.x + .5) + 1 : Math.ceil(g.x - .5) - 1) : Math.round(x), way = e.clientX - g.X; if (w < 0 && way > 40) { to = 0; run(); before(); } else { to = clamp(w, 0, L.length - 1); v = clamp(-g.v * 1000 / (W * u), -9, 9); if (w > L.length - 1) after(); run(); } /* the click that some browsers send after a pull is not a tap on a link */ const eat = (c) => { c.preventDefault(); c.stopPropagation(); }; pile.addEventListener("click", eat, true); setTimeout(() => pile.removeEventListener("click", eat, true), 60); return; }
      if (g.off || g.link || e.timeStamp - g.t > 450 || String(getSelection()) || Math.abs(x - to) > .4) return; const G = front?.guest; if (G && Math.abs(g.at[0] - G.x) < 92 * G.k && g.at[1] > G.y - 88 * G.k) { life.hop(); return; } go(to + (g.at[0] < W * .27 ? -1 : 1));
    };
    pile.addEventListener("pointerup", up); pile.addEventListener("pointercancel", up);

    return {
      get at() { return to; }, get x() { return x; }, get list() { return L; }, get front() { return front; }, inner, turner, go, by: (n) => go(to + n),
      size(n) { if (u === n) return; u = n; if (cards.length) { const c = front?.c.i || 0, k = front?.part || 0; set(cards, 0, tag); all(); const i = L.findIndex((p) => p.c.i === c); x = to = Math.min(i + k, L.findLastIndex((p) => p.c.i === c)); draw(); } },
      set, get tag() { return tag; }, get cards() { return cards; },
      find(id) { all(); return L.findIndex((p) => p.c.id === id); }, empty() { clear(); cards = []; L = []; tag = null; },
      /* straight to a card further down: only the last step of the way is shown */
      open(i) { all(); this.jump(L.findIndex((p) => p.c.i === i)); },
      jump(i) { if (!L[i]) all(); i = clamp(i, 0, L.length - 1); if (Math.abs(i - x) > 1.5) { x = i + (x > i ? .9 : -.9); draw(); } go(i); },
      /* only the card in front, while the pile is on its way */
      alone(yes) { inner.classList.toggle("alone", yes); },
    };
  }

  return { W, H, el, html, nice, neat, put, pages, make };
})();
