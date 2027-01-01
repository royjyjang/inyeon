/* INYEON SEOUL: the clip for a friend. The same reveal as on the page, made on the phone itself: nothing is sent anywhere, and the birthday is not in it.
   The card and the wall are the very ones from the page, moved by hand one frame at a time. Here every frame becomes a list of flat pieces with their places; a worker paints them and packs the film */
const Clip = (() => {
  const W = 1080, H = 1920, S = W / 390, FPS = 30, ROW = 34, WIDE = 212, Z = WIDE / 228, K = 2.9, TOP = 262, INK = "#2c1f22", L = 72, R = W - L;
  /* seconds. run: the wall starts. the rest counts from the moment the card leaves it. hello: the character does its habit */
  const CUE = { run: 1.15, say: .42, line: .7, ask: 1.65, hello: 2.0, all: 2.55 }, LONG = 10, STEPS = [...Wall.STEPS.slice(0, 5), [318, 1], [372, 0]];
  const el = (t, w, h) => Object.assign(document.createElement(t), w ? { width: Math.ceil(w), height: Math.ceil(h) } : {}), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), M = (s) => new DOMMatrix(s), load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  const rgb = (h) => Alive.hex(h).map((v) => v / 255), bitmap = (c, ...cut) => createImageBitmap(c, ...cut, { premultiplyAlpha: "premultiply" }), rest = () => new Promise((r) => setTimeout(r, 0));
  /* the easing curves of the stylesheet, worked out by halves */
  const bez = (a, b, c, d) => (x) => { if (x <= 0) return 0; if (x >= 1) return 1; let lo = 0, hi = 1, t = x; const f = (p, q, t) => 3 * p * t * (1 - t) ** 2 + 3 * q * t * t * (1 - t) + t ** 3; for (let i = 0; i < 18; i++) { t = (lo + hi) / 2; f(a, c, t) < x ? lo = t : hi = t; } return f(b, d, t); }, UP = bez(.16, 1, .3, 1), MOVE = bez(.77, 0, .175, 1);

  /* words with the spacing of the page, also where the phone cannot space them by itself */
  function write(x, s, X, Y, track) { if (!track || "letterSpacing" in x) { if ("letterSpacing" in x) x.letterSpacing = track + "px"; x.fillText(s, X, Y); return; } [...s].forEach((c, i, A) => x.fillText(c, X + x.measureText(A.slice(0, i + 1).join("")).width - x.measureText(c).width + i * track, Y)); }
  const pen = el("canvas", 8, 8).getContext("2d"), wide = (s, font, track = 0) => { pen.font = font; if ("letterSpacing" in pen) pen.letterSpacing = "0px"; return pen.measureText(s).width + track * s.length; }, TILT = (n) => `400 ${n}px Tilt`, FIG = (n) => `500 ${n}px Fig, system-ui, sans-serif`;
  /* one line of words as a picture, and where it stands */
  /* the name, as a drawing */
  async function mark(X, Y, w, ink = "#fff") { const c = el("canvas", w, Math.ceil(Logo.tall(w))); Logo.draw(c.getContext("2d"), 0, 0, w, { ink }); return { img: await bitmap(c), x: X, y: Y, w: c.width, h: c.height }; }
  async function words(s, X, Y, size, font, color, track = 0) { const f = font(size), t = track * size, p = Math.ceil(size * .3), w = Math.ceil(wide(s, f, t)) + 2 * p, h = Math.ceil(size * 1.6), up = Math.round(size * 1.15), c = el("canvas", w, h), x = c.getContext("2d"); x.font = f; x.fillStyle = color; x.textBaseline = "alphabetic"; write(x, s, p, up, t); return { img: await bitmap(c), x: X - p, y: Y - up, w, h }; }

  /* ---------- the card's face, taken apart into the same pieces the page moves ---------- */
  const w = 228, h = 330.6, MOVES = ["shut", "brow", "mouth", "hl", "hr", "ex"], BOX = [-13.6, 101.76, 255.2, 263.18], s0 = .7975;
  /* a slanted light, as in the stylesheet: angle, and pairs of colour and place */
  function light(wide, high, deg, stops) { const c = el("canvas", wide * .7, high * .7), x = c.getContext("2d"), a = deg * Math.PI / 180, dx = Math.sin(a), dy = -Math.cos(a), l = (Math.abs(c.width * dx) + Math.abs(c.height * dy)) / 2, g = x.createLinearGradient(c.width / 2 - dx * l, c.height / 2 - dy * l, c.width / 2 + dx * l, c.height / 2 + dy * l); stops.forEach(([rgb, o, p]) => g.addColorStop(p / 100, `rgba(${rgb},${o})`)); x.fillStyle = g; x.fillRect(0, 0, c.width, c.height); return bitmap(c); }
  const O = "255,255,255", SHEEN = [[O, 0, 40.5], [O, .34, 45.6], [O, .1, 48.4], [O, .22, 50.6], [O, 0, 54.5]], GLINT = [[O, 0, 42], [O, .12, 44.5], [O, .86, 48.6], [O, .3, 50], [O, .62, 51.2], [O, 0, 55]];
  const SHEEN2 = [[O, 0, 34], [O, .26, 38], ["255,240,170", .46, 41.5], [O, .7, 45], ["255,206,238", .5, 48], [O, .3, 50.5], ["190,238,255", .5, 54], [O, .36, 57], [O, 0, 62]], GLINT2 = [["255,236,150", 0, 39], ["255,236,150", .75, 43.5], [O, .92, 47], ["255,176,228", .8, 50], ["168,236,255", .85, 53.5], ["168,236,255", 0, 58]];
  /* only the part with something on it is kept */
  function crop(c) { const q = 8, s = el("canvas", c.width / q, c.height / q), x = s.getContext("2d", { willReadFrequently: true }); x.drawImage(c, 0, 0, s.width, s.height); const d = x.getImageData(0, 0, s.width, s.height).data; let a = s.width, b = s.height, e = -1, f = -1; for (let j = 0; j < s.height; j++) for (let i = 0; i < s.width; i++) if (d[(j * s.width + i) * 4 + 3]) { a = Math.min(a, i); e = Math.max(e, i); b = Math.min(b, j); f = Math.max(f, j); } if (e < 0) return null; a = Math.max(0, (a - 1) * q); b = Math.max(0, (b - 1) * q); return [a, b, Math.min(c.width, (e + 2) * q) - a, Math.min(c.height, (f + 2) * q) - b]; }
  async function layers(C) {
    const c = CH.list[C.n - 1], xml = new XMLSerializer(), out = [];
    for (const name of ["sil", "ears", "hood", "skin", "feat", "eyes", "hands"]) {
      const svg = C[name], defs = svg.querySelector("defs"); let run = []; const flush = () => { if (run.length) out.push({ name, key: null, L: run, defs }); run = []; };
      for (const n of svg.childNodes) { if (n === defs) continue; const key = n.getAttribute?.("class"); if (MOVES.includes(key)) { flush(); out.push({ name, key, L: [n], defs }); } else run.push(n); } flush();
    }
    for (const p of out) {
      const body = p.L.map((n) => { const q = n.cloneNode(true); if (p.key) { q.removeAttribute("transform"); q.removeAttribute("opacity"); q.removeAttribute("style"); } return xml.serializeToString(q); }).join(""), cw = Math.round(BOX[2] * K), ch = Math.round(BOX[3] * K), s = `<svg xmlns="http://www.w3.org/2000/svg" width="${cw}" height="${ch}" viewBox="-160 -205 320 330">${p.defs ? xml.serializeToString(p.defs) : ""}${body}</svg>`.replaceAll("var(--c)", c.color).replaceAll("var(--cs)", c.shade);
      const b = el("canvas", cw, ch); b.getContext("2d").drawImage(await load("data:image/svg+xml," + encodeURIComponent(s)), 0, 0, cw, ch); const r = crop(b); if (r) { p.img = await bitmap(b, ...r); p.box = r.map((v, i) => v / (i % 2 ? ch : cw) * (i % 2 ? BOX[3] : BOX[2])); } b.width = b.height = 0; await rest();
    }
    return out.filter((p) => p.img);
  }
  /* "rotate(13 72 66)" and its like, in the drawing's own units */
  const attr = (s) => { let m = M(); for (const [, f, v] of s.matchAll(/(\w+)\(([^)]*)\)/g)) { const [a, b, c] = v.split(/[ ,]+/).map(Number); m = f === "rotate" ? m.translate(b || 0, c || 0).rotate(a).translate(-(b || 0), -(c || 0)) : f === "translate" ? m.translate(a, b || 0) : m.scale(a); } return m; };
  const about = (m, x, y) => M().translate(x, y).multiply(m).translate(-x, -y), css = (e) => M(e.style.transform), rect = (x, y, w, h) => new DOMMatrix([w, 0, 0, h, x, y]);

  /* ---------- the room ---------- */
  const page = new DOMMatrix([2 / W, 0, 0, 0, 0, -2 / H, 0, 0, 0, 0, 0, 0, -1, 1, 0, 1]), deep = (d) => new DOMMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, -1 / d, 0, 0, 0, 1]), FLAT = new DOMMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1]);
  const ROOM = page.translate(0, TOP).translate(195 * S, 160 * S).multiply(deep(700 * S)).translate(-195 * S, -160 * S), PLANE = ROOM.translate(195 * S, 338 * S).rotateAxisAngle(1, 0, 0, 46);

  /* ---------- the story: a wall of sixty, one of them comes out, and that is me ---------- */
  async function stage(set, me, bare) {
    await Promise.all([bare ? 0 : Wall.faces.catch(() => {}), ...["400 40px Tilt", "500 40px Fig", "600 40px Fig"].map((f) => document.fonts.load(f, "Aa")), document.fonts.load("20px Hansans", "가")]);
    const hold = el("div"), flyer = el("div"), card = Alive.card(hold, me.n, false, true), wall = Wall.make(el("div"), false), fly = Wall.flight(flyer, wall, WIDE, (k) => card.shade(k)), parts = await layers(card.face), color = CH.list[me.n - 1].color, rare = Alive.RARE.has(me.n);
    card.size(1); card.cast(Alive.mix(set.bg, "#000000", .7)); wall.size(S, 390, 1); fly.size(S); fly.stand(187, 1); if (bare) { fly.settle(); fly.straight(true); fly.settle(); }
    const skins = []; let ids = 6; const add = (img) => { skins.push([ids, img]); return ids++; }, plate = (draw) => { const c = el("canvas", w * K, h * K); draw(c.getContext("2d")); return bitmap(c); };
    for (const p of parts) p.id = add(p.img);
    const T = { lit: add(await light(w, h, 150, [[O, 1, 0], [O, .35, 100]])), sheen: add(await light(w * 4.2, h, 112, rare ? SHEEN2 : SHEEN)), glint: add(await light(w * 2.2, h, 112, rare ? GLINT2 : GLINT)), words: add(await plate((x) => Wall.letter(x, me.n, 0, 0, w * K, true))), back: add(await plate((x) => { const W = w * K * .5; Logo.draw(x, (w * K - W) / 2, (h * K - Logo.tall(W)) / 2, W, { ink: INK, dot: "#fff" }); })), far: add(await bitmap(card.shadows[0])), near: add(await bitmap(card.shadows[1])) };
    await rest();
    /* the words. a headline is two whole lines, each behind its own edge */
    const line = async (...a) => { const v = await words(...a, set.ink); v.id = add(v.img); return v; }, fit = (A) => { const m = Math.max(...A.map((s) => wide(s, TILT(114), -.035 * 114))); return m > R - L ? 114 * (R - L) / m : 114; }, head = async (A) => { const s = fit(A), out = []; for (let i = 0; i < 2; i++) out.push(Object.assign(await words(A[i], L - 3, 1338 + i * s, s, TILT, set.ink, -.035), { size: s, base: 1338 + i * s })); out.forEach((v) => { v.id = add(v.img); }); return out; };
    const url = "inyeonseoul.com", brand = [await mark(L - 4, 206, 236), await words(url, R - wide(url, FIG(33)), 283, 33, FIG, set.ink)]; brand.forEach((v) => { v.id = add(v.img); });
    const ask = await words("What’s yours?", L, 1674, 44, TILT, set.ink, -.02); ask.id = add(ask.img); const hook = await head(bare ? ["Guess who", "I am"] : ["Guess which", "one’s me"]), name = await head(["I’m the", me.nick]);
    const quote = await Promise.all(said(me.line).map((l) => words(l.text, l.x, l.y, 44, FIG, set.ink))); quote.forEach((v) => { v.id = add(v.img); });
    /* then the rest of the reading, all of it at once: four short lines take the place of the name */
    const all = []; for (const [i, [k, v]] of (me.all || []).entries()) { const q = Math.min(44, 44 * (R - L) / wide(v, TILT(44), -.88)), a = [await words(k, L, 1282 + i * 96, 28, (n) => `600 ${n}px Fig, system-ui, sans-serif`, set.ink), await words(v, L, 1328 + i * 96, q, TILT, set.ink, -.02)]; a.forEach((o) => { o.id = add(o.img); }); all.push(a); }

    let t = 0, out0 = 1e9, gone = false, cue = 0; const sent = wall.rows.map(() => -1), edge = rgb(Alive.mix(color, "#ffffff", .66)), face = rgb(color), dark = rgb(Alive.mix(color, INK, .52)); let last = wall.scroll;
    const start = (r) => { if (r) { wall.open(r.slot, me.n); fly.from(r.slot); } out0 = t; fly.straight(true); card.deal(me.n, { turns: 2, secret: true, own: true }).then(() => { card.wake(1, false); }); };
    if (bare) { card.deal(me.n, { turns: 2, secret: true, own: true }).then(() => card.wake(1, false)); }
    async function step(dt) {
      t += dt; if (t >= CUE.run && !gone) { gone = true; if (bare) out0 = t; else { const r = wall.run(me.n); r.near.then(() => start(r)); } }
      const s = t - out0; if (cue < 1 && s > CUE.line + .3) { cue = 1; card.watch([84, 560]); } if (cue < 2 && s > CUE.ask + .1) { cue = 2; card.watch([114, 262]); } if (cue < 3 && s > CUE.hello) { cue = 3; card.hop(); }
      last = wall.scroll; if (!bare) wall.move(dt); await null; await null; if (!bare || gone) card.run(dt); await null; await null; await null;
    }
    /* the frame as a list of pieces. each: its picture (or -1 and a colour), the room it stands in, its place there, and how it is cut and faded */
    function look(ops) {
      const put = (id, m, k, a = 1, o = {}) => { if (a <= .001) return; const { fill, cut = 0, sink = 0, blur = 0, rim = 0, edge } = o, f = m.toFloat32Array(), n = ops.length; ops.length = n + ROW; ops[n] = id; for (let i = 0; i < 16; i++) ops[n + 1 + i] = f[i]; [k.a, k.b, k.c, k.d, k.e, k.f, a, ...(fill || [0, 0, 0, 0]), cut, sink, blur, rim, ...(edge || [-1, 0])].forEach((v, i) => { ops[n + 17 + i] = v; }); };
      if (!bare) { const dim = 1 - .28 * UP(clamp((t - out0 - .3) / .6)), rw = wall.wide() * S, rh = (Wall.H + 2 * Wall.PAD) * S, blur = Math.abs(wall.scroll - last) * .5 / (Wall.H + 2 * Wall.PAD); wall.rows.forEach((r, i) => put(i, PLANE, rect(-rw / 2, wall.up(r) * S - rh, rw, rh), dim, { sink: 1, blur: blur > .012 ? blur : 0 })); }
      if (out0 < 1e9 || bare) {
        const a = +flyer.style.opacity, base = ROOM.multiply(M(flyer.style.transform)).scale(S * Z), turn = base.multiply(FLAT).multiply(deep(1200)).multiply(M(card.turn.style.transform)), at = (z) => turn.translate(0, 0, z), ALL = rect(-w / 2, -h / 2, w, h), solid = (c, v = 1) => [c[0] * v, c[1] * v, c[2] * v, v], [far, near] = card.shadows;
        [[T.far, far, 66], [T.near, near, 18]].forEach(([id, e, pad]) => put(id, base.multiply(M(e.style.transform)), rect(-w / 2 - pad, -h / 2 - pad, w + 2 * pad, h + 2 * pad), a * +e.style.opacity));
        if (card.back) { [-1.2, -2.4, -3.6].forEach((z) => put(-1, at(z), ALL, a, { fill: solid(edge), cut: 1 })); const b = at(-4.6).rotateAxisAngle(0, 1, 0, 180); put(-1, b, ALL, a, { fill: solid(face), cut: 1 }); put(T.back, b, ALL, a); }
        else {
          [-3.6, -2.4, -1.2].forEach((z) => put(-1, at(z), ALL, a, { fill: solid(edge), cut: 1 })); const C = card.face, cut = { cut: 1 }, x = -w / 2, y = -h / 2; put(-1, turn, ALL, a, { fill: solid(face), cut: 1 });
          put(T.lit, turn, ALL, a * +C.lit.style.opacity, cut); put(T.sheen, turn, rect(x - 1.6 * w + css(C.sheen).e, y, 4.2 * w, h), a, cut); if (C.pass) put(T.glint, turn, rect(x - .6 * w + css(C.glint).e, y, 2.2 * w, h), a, cut); const m = css(C.w); put(T.words, turn, rect(x + m.e, y + m.f, w, h), a * (C.seen ?? 1), cut);
          const who = M().translate(x, y).multiply(about(css(C.who), w / 2, h)).translate(BOX[0], BOX[1]);
          for (const p of parts) {
            const svg = C[p.name], g = p.key && C[p.key]; if ((g || svg).style.display === "none") continue; const oy = p.name === "ears" ? .62 : p.name === "eyes" ? parseFloat(svg.style.transformOrigin.split(" ")[1]) / 100 : .5; let q = who.multiply(about(css(svg), BOX[2] / 2, BOX[3] * oy)); const v = g && g.getAttribute("transform"); if (v) q = q.multiply(M().scale(s0).translate(160, 205).multiply(attr(v)).translate(-160, -205).scale(1 / s0));
            put(p.id, turn, q.multiply(rect(...p.box)), a * +(g && g.getAttribute("opacity") || 1), cut);
          }
          put(-1, turn, ALL, a, { fill: solid(dark, clamp(+C.dim.style.opacity) || 1e-6), cut: 1 }); put(-1, turn, ALL, a, { fill: [0, 0, 0, 1], cut: 1, rim: 1 });
        }
      }
      const say = (v, a = 1, dy = 0, edge) => put(v.id, page, rect(v.x, v.y + dy, v.w, v.h), a, { edge }); brand.forEach((v) => say(v));
      /* p: 0 waits below, 1 in place, 2 gone above */
      const both = (A, p) => A.forEach((v, i) => { const q = p(i); if (q > 0 && q < 2) say(v, 1, (1 - q) * v.size * 1.18, [v.base - v.size * .93, v.size * 1.2]); }), r = t - CUE.run, s = t - out0;
      both(hook, (i) => 1 + MOVE((r - .06 - i * .035) / .3)); const o = all.length ? MOVE((s - CUE.all) / .34) : 0; both(name, (i) => o > 0 ? 1 + MOVE((s - CUE.all - i * .035) / .34) : UP((s - CUE.say - i * .07) / .76)); all.forEach((a, i) => { const k = UP((s - CUE.all - .22 - i * .13) / .6); if (k > 0) a.forEach((v) => say(v, k, (1 - k) * 27)); }); const q = UP((s - CUE.line) / .62) * (1 - o), y = UP((s - CUE.ask) / .6); if (q > 0) quote.forEach((v) => say(v, q, (1 - q) * 27)); if (y > 0) say(ask, y, (1 - y) * 27); return ops;
    }
    /* the rows of the wall that were drawn anew since the last frame */
    async function fresh(f) { const out = []; if (!bare) for (const [i, r] of wall.rows.entries()) if (r.seen !== sent[i]) { if (sent[i] < 0) await rest(); sent[i] = r.seen; out.push([f, i, await bitmap(r.e)]); } return out; }
    return { step, look, fresh, skins, get open() { return !card.face.closed; } };
  }
  /* what the card says about me stands in quotation marks, since it is me who sends it. marks inside it become single ones, and the first mark hangs outside the edge */
  const said = (line) => split("“" + line.replaceAll("“", "‘").replaceAll("”", "’") + "”", 44).map((l, i) => ({ text: l, x: i ? L : L - wide("“", FIG(44)), y: 1532 + i * 55 }));
  const split = (s, size) => { const f = FIG(size); if (wide(s, f) <= R - L) return [s]; const v = s.split(" "); let best = [s], least = 1e9; v.forEach((_, i) => { if (!i) return; const a = [v.slice(0, i).join(" "), v.slice(i).join(" ")], q = Math.max(...a.map((l) => wide(l, f))); if (q < least) { least = q; best = a; } }); return best; };

  /* ---------- the painter, called once, before anybody has typed anything: a worker, or the page itself on a phone that cannot draw in one ---------- */
  let hand = null, serial = 0; const can = () => typeof createImageBitmap === "function" && "VideoEncoder" in window && "VideoFrame" in window;
  const here = () => { const ears = new Set(), tell = ClipPaint((d) => ears.forEach((f) => f({ data: d })), () => el("canvas"), () => new Promise(requestAnimationFrame)); return { here: true, postMessage(d) { tell({ data: d }); }, addEventListener(k, f) { if (k === "message") ears.add(f); }, removeEventListener(k, f) { ears.delete(f); } }; };
  const call = () => hand ||= can() ? new Promise((ok) => { let w; const page = () => { w?.terminate(); ok(here()); }; try { w = new Worker("clip-paint.js?v=152f128a"); w.onmessage = ({ data: d }) => { w.onmessage = w.onerror = null; d.ready ? ok(w) : page(); }; w.onerror = page; } catch (e) { page(); } }) : Promise.resolve(null);
  /* make one clip. gives back at once: done (a promise of the film), stop(), and how far it is */
  function make(set, me, { bare = false, rate = 6e6, long = LONG, every = 1, slow = Clip.SLOW } = {}) {
    const all = Math.round(long * FPS), now = { part: 0, over: false, stop() { now.over = true; } }, t0 = performance.now();
    const run = (w) => {
      const id = ++serial; let made = 0, hear, fall; now.over = false; now.part = 0;
      const film = new Promise((ok, no) => {
        const drop = (why) => { w.postMessage({ id, stop: 1 }); no(Object.assign(new Error(why), { final: true })); }; now.stop = () => { if (!now.over) drop("stopped"); }; fall = (e) => no(new Error("worker " + (e.message || "failed")));
        hear = ({ data: d }) => { if (d.id !== id) return; if (d.err) no(new Error(d.err)); else if (d.done) { now.part = d.done / Math.max(made, all); if (d.done === 24 && d.each > slow / (w.here ? 3 : 1)) drop("slow " + d.each); } else if (d.file) { now.part = 1; ok({ file: new Blob([d.file], { type: "video/mp4" }), frames: d.frames, codec: d.codec, busy: d.busy, here: !!w.here, ms: Math.round(performance.now() - t0) }); } };
        w.addEventListener("message", hear); w.addEventListener("error", fall);
      });
      film.catch(() => {}).then(() => { now.over = true; w.removeEventListener("message", hear); w.removeEventListener("error", fall); });
      (async () => {
        const s = await stage(set, me, bare); if (now.over) return; w.postMessage({ go: { id, bg: rgb(set.bg), top: TOP, S, steps: STEPS, rate }, skins: s.skins }, s.skins.map(([, b]) => b)); let i = 0;
        const more = () => i < all || (!s.open && i < all + 9);
        while (more() && !now.over) { const ops = [], count = [], fresh = [], t = performance.now(); while (more() && count.length < 8 && performance.now() - t < 7) { if (i) await s.step(1 / FPS); if (i++ % every) continue; fresh.push(...await s.fresh(count.length)); const n = ops.length; s.look(ops); count.push((ops.length - n) / ROW); } const o = new Float32Array(ops); made = i; w.postMessage({ id, ops: o, count, fresh }, [o.buffer, ...fresh.map((f) => f[2])]); await rest(); }
        if (!now.over) w.postMessage({ id, end: 1 });
      })().catch((e) => fall(e));
      return film;
    };
    /* if the worker fails for any reason of its own, the page tries once itself */
    now.done = (async () => { const w = await call(); if (!w) throw new Error("no encoder"); if (now.over) throw new Error("stopped"); try { return await run(w); } catch (e) { if (w.here || e.final) throw e; w.terminate(); hand = Promise.resolve(here()); return run(await hand); } })();
    now.done.catch(() => {}); return now;
  }
  /* SLOW: milliseconds for one frame, WAIT: seconds after the button was pressed. a phone that needs more than either sends the still picture instead */
  return { make, can, call, said, LONG, FPS, SLOW: 90, WAIT: 12 };
})();
