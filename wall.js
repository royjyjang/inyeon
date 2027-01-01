/* INYEON SEOUL: the wall. All sixty cards stand on it in rows that lean away and drift towards you, and any of them can come forward.
   A row is one small picture that only slides, so a phone has six things to move and nothing to redraw. */
const Wall = (() => {
  const { css, wide, clamp } = Alive, list = CH.list, el = (t) => document.createElement(t), mod = (a, b) => ((a % b) + b) % b;
  /* all lengths are in the page's own unit, 1/390 of its width. a place on the wall is a row j, going up for ever, and a column c, 0 to 5 on a phone and more to both sides on a wide screen */
  const W = 84, GAP = 11.2, H = W * 330.6 / 228, STEP = W + GAP, PITCH = H + GAP, MID = 6 * W + 5 * GAP, PAD = 5, ROWS = 6, SLOW = 9;
  const LEAN = 46 * Math.PI / 180, sin = Math.sin(LEAN), cos = Math.cos(LEAN), P = 700, OX = 195, OY = 160, FLOOR = 338;
  /* neighbours are neighbours in colour too, so sixty cards read as one calm slope and not as confetti. ten rows hold all sixty, once each */
  const HUES = [3, 5, 6, 2, 1, 10, 9, 7, 8, 4], who = (j, c) => { const h = mod(j + c, 10); return HUES[h] + 10 * mod(5 * c + h, 6); };
  /* how much of a card is left at a height on the page: far away it sinks into the colour of the wall. the same steps as the mask in the stylesheet */
  const STEPS = [[0, 0], [32, 0], [96, .34], [208, .72], [280, 1], [338, 1], [390, 0]], clear = (y) => { for (let i = 1; i < STEPS.length; i++) if (y <= STEPS[i][0]) { const [a, p] = STEPS[i - 1], [b, q] = STEPS[i]; return p + (q - p) * clamp((y - a) / (b - a), 0, 1); } return 0; };

  /* ---------- the sixty faces: one sheet, the same for everybody ---------- */
  const TW = 240, TH = 348, INK = "#2c1f22"; let sheet = null, plain = null;
  /* the sheet is unpacked away from the page where the browser can do that, so the first drawing never holds the screen up */
  const load = async (src) => { const r = await fetch(src); if (!r.ok) throw new Error(src + " " + r.status); const b = await r.blob(); try { return await createImageBitmap(b); } catch (e) { const i = new Image(), u = URL.createObjectURL(b); await new Promise((ok, no) => { i.onload = ok; i.onerror = no; i.src = u; }); await i.decode?.().catch(() => {}); return i; } };
  /* on a phone with the wider colours the same numbers are read on the wider scale, as everywhere else on the page */
  const reread = (img) => { const c = el("canvas"), d = el("canvas"); c.width = d.width = img.width; c.height = d.height = img.height; const x = c.getContext("2d", { willReadFrequently: true }), y = d.getContext("2d", { colorSpace: "display-p3" }); x.drawImage(img, 0, 0); const p = x.getImageData(0, 0, c.width, c.height); y.putImageData(new ImageData(p.data, c.width, c.height, { colorSpace: "display-p3" }), 0, 0); c.width = c.height = 0; return d; };
  const pen = (c, p3 = wide) => c.getContext("2d", p3 ? { colorSpace: "display-p3" } : undefined);
  /* the wall stands back: the same faces, all in the violet of the page, so the one card in front is the only colour */
  const calmer = (img, p3) => { const c = el("canvas"); c.width = img.width; c.height = img.height; const x = pen(c, p3); x.drawImage(img, 0, 0); x.globalCompositeOperation = "color"; x.globalAlpha = .86; x.fillStyle = "#7466ea"; x.fillRect(0, 0, c.width, c.height); x.globalAlpha = 1; x.globalCompositeOperation = "destination-in"; x.drawImage(img, 0, 0); return c; };
  const again = (f, n = 0) => f().catch((e) => n < 5 ? new Promise((r) => setTimeout(r, 900 << n)).then(() => again(f, n + 1)) : Promise.reject(e));
  const faces = Promise.all([again(() => load("faces.webp?v=62c22d63")), document.fonts.load("20px Tilt", "Aa"), document.fonts.load("20px Hansans", "가")]).then(([i]) => { plain = i; try { sheet = calmer(wide ? reread(i) : i, wide); plain = wide ? calmer(i, false) : sheet; } catch (e) { sheet = i; } });

  /* the words of a card, drawn. every size is a share of the card's width, the same shares as in the stylesheet */
  function letter(x, n, X, Y, w, small) {
    const [name, day] = CARDS[n - 1], [a, b] = name.split(" "), s = w * .146, track = (v) => { if ("letterSpacing" in x) x.letterSpacing = v + "px"; }; x.fillStyle = INK; x.textBaseline = "alphabetic"; x.textAlign = "left";
    x.font = `400 ${s}px Tilt`; track(-.035 * s); x.fillText(a, X + w * .072, Y + w * .06 + s * .83); x.fillText(b, X + w * .072, Y + w * .06 + s * 1.78);
    x.font = `400 ${w * .06}px Hansans`; track(0); x.fillText(KR[a] + " " + KR[b], X + w * .074, Y + w * .4105);
    if (small) { x.textAlign = "right"; x.font = `600 ${w * .037}px Fig, system-ui, sans-serif`; x.fillText(String(n).padStart(3, "0") + "/060", X + w * .93, Y + w * .113); x.font = `700 ${w * .041}px "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", sans-serif`; x.fillText(day, X + w * .93, Y + w * .165); }
  }
  const plate = (x, X, Y, w, h, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); };
  /* one card on the wall. how: nothing, "gone" (its empty place) or "back" (face down) */
  function draw(x, n, X, Y, w, how, shadow, p3 = wide) {
    const h = w * H / W, r = w * .055, q = w / W; if (how === "gone") { plate(x, X, Y, w, h, r); x.fillStyle = "rgba(0,0,0,.17)"; x.fill(); return; }
    if (shadow) x.drawImage(shadow, X - PAD * q, Y - PAD * q, w + 2 * PAD * q, h + 2 * PAD * q); const c = list[n - 1].color, from = p3 ? sheet : plain, face = from && how !== "back";
    if (!face) { plate(x, X, Y, w, h, r); x.fillStyle = p3 ? css(c) : c; x.fill(); if (how === "back") { const W = w * .5; Logo.draw(x, X + (w - W) / 2, Y + (h - Logo.tall(W)) / 2, W, { ink: INK, dot: "#fff" }); } return; }
    x.imageSmoothingQuality = "high"; x.drawImage(from, ((n - 1) % 10) * TW, Math.floor((n - 1) / 10) * TH, TW, TH, X, Y, w, h); letter(x, n, X, Y, w);
  }
  const shade = (q) => { const c = el("canvas"); c.width = Math.ceil((W + 2 * PAD) * q); c.height = Math.ceil((H + 2 * PAD) * q); const x = c.getContext("2d"); x.shadowColor = "rgba(10,4,40,.42)"; x.shadowBlur = 5 * q; x.shadowOffsetY = 2 * q; x.fillStyle = "#000"; plate(x, (PAD + 1.5) * q, (PAD + 1) * q, (W - 3) * q, (H - 3) * q, W * .05 * q); x.fill(); return c; };

  function make(plane, p3 = wide) {
    let u = 1, q = 2, extra = 0, scroll = 40, speed = SLOW, rush = null, on = false, asleep = false, last = 0, shadow = null; const each = [], swaps = new Map(), key = (s) => s.j + ":" + s.c;
    const rows = Array.from({ length: ROWS }, (_, i) => { const e = el("canvas"); e.className = "shelf"; plane.append(e); return { e, x: pen(e, p3), j: i, seen: 0 }; });
    const at = (j, c) => swaps.get(j + ":" + c)?.n || who(j, c), find = (s) => rows.find((r) => r.j === s.j);
    function cell(r, c) { const X = (PAD + (c + extra) * STEP) * q, s = swaps.get(r.j + ":" + c); r.x.clearRect(X - PAD * q, 0, (W + 2 * PAD) * q, r.e.height); draw(r.x, at(r.j, c), X, PAD * q, W * q, s && s.how, shadow, p3); r.seen++; }
    const paint = (r) => { for (let c = -extra; c < 6 + extra; c++) cell(r, c); }, touch = (s) => { const r = find(s); if (r) cell(r, s.c); }, put = (s, how, n = at(s.j, s.c)) => { if (!how && n === who(s.j, s.c)) swaps.delete(key(s)); else swaps.set(key(s), { n, how }); touch(s); };

    function slide() {
      for (const r of rows) {
        let fresh = false; while (r.j * PITCH - scroll < -PITCH * 1.05) { for (const k of swaps.keys()) if (k.startsWith(r.j + ":")) swaps.delete(k); r.j += ROWS; fresh = true; } if (fresh) paint(r);
        r.e.style.transform = `translate3d(0,${((scroll - r.j * PITCH + PAD) * u).toFixed(2)}px,0)`;
      }
    }
    /* where a card stands in the room, and where that is on the page */
    const place = (s) => { const d = s.j * PITCH - scroll + H / 2; return { x: OX - MID / 2 + s.c * STEP + W / 2, y: FLOOR - d * cos, z: -d * sin }; };
    const page = (s) => { const p = place(s), k = P / (P - p.z); return { x: OX + (p.x - OX) * k, y: OY + (p.y - OY) * k }; };
    const there = (s) => { if (!s || !find(s)) return false; const y = page(s).y; return y > 60 && y < 366; };
    /* which card is under a finger */
    const hit = (x, y) => { const v = y - OY, d = P * (FLOOR - OY - v) / (P * cos + v * sin), k = P / (P + d * sin), s = { j: Math.floor((d + scroll) / PITCH), c: Math.floor(((x - OX) / k + MID / 2) / STEP) }; return s.c < -extra || s.c > 5 + extra || !find(s) || clear(y) < .3 ? null : { ...s, n: at(s.j, s.c) }; };
    /* the cards that are near enough to be seen well */
    const seen = () => rows.flatMap((r) => Array.from({ length: 6 }, (_, c) => ({ j: r.j, c, n: at(r.j, c), ...page({ j: r.j, c }) }))).filter((s) => !swaps.get(key(s))?.how);

    function size(v, across, sharp = Math.min(devicePixelRatio || 1, 2)) {
      u = v; q = v * sharp; extra = clamp(Math.ceil((across / .72 - MID) / 2 / STEP - .35), 0, 6); shadow = shade(q); const w = (MID + 2 * extra * STEP + 2 * PAD), h = H + 2 * PAD;
      for (const r of rows) { r.e.width = Math.ceil(w * q); r.e.height = Math.ceil(h * q); Object.assign(r.e.style, { width: w * v + "px", height: h * v + "px", left: -(extra * STEP + PAD) * v + "px" }); paint(r); } slide();
    }
    /* the wall runs, and stops with one chosen card, face down, in the middle. near: it has almost stopped */
    const pace = (t) => 1 - (1 - t ** 2.3) ** 3.4;
    function run(n, c = 2, deep = 236, secs = 1.3) { const j = Math.ceil((scroll + 860 + deep) / PITCH), s = { j, c }; swaps.set(key(s), { n, how: "back" }); return { slot: s, near: new Promise((ok) => { rush = { from: scroll, to: j * PITCH - deep, t: 0, secs, ok }; }) }; }
    function move(dt) {
      if (rush) { rush.t += dt; const k = Math.min(1, rush.t / rush.secs); scroll = rush.from + (rush.to - rush.from) * pace(k); if (k >= .68 && rush.ok) { rush.ok(); rush.ok = null; } if (k === 1) rush = null; } else if (!asleep) scroll += speed * dt;
      if (!asleep) slide(); each.forEach((f) => f(dt));
    }
    const frame = (t) => { if (!on) return; move(last ? Math.min(.05, (t - last) / 1000) : 0); last = t; requestAnimationFrame(frame); };
    return { place, there, hit, seen, size, run, each, move, clear: (s) => clear(page(s).y), open: (s, n) => put(s, "gone", n), fill: (s, n) => put(s, null, n), redraw: () => rows.forEach(paint), start() { if (!on) { on = true; last = 0; requestAnimationFrame(frame); } }, stop() { on = false; }, sleep(v) { asleep = v; if (!v) slide(); }, get scroll() { return scroll; }, rows, up: (r) => scroll - r.j * PITCH + PAD, wide: () => MID + 2 * extra * STEP + 2 * PAD };
  }

  /* ---------- the way from the wall to you, and back ---------- */
  function flight(e, wall, w, told) {
    const A0 = { x: 195, y: 120, z: -400 }, small = W / w; let u = 1, k = 1, v = 0, to = 1, slot = null, tilt = -4, tiltTo = -4, x = 195, xTo = 195, y = 218, yTo = 218, s = 1, sTo = 1, was = ""; const waits = [];
    const draw = () => {
      const A = slot ? wall.place(slot) : A0, c = clamp(k, 0, 1), arc = Math.sin(Math.PI * c), up = c * c * (3 - 2 * c);
      const now = `translate3d(${((A.x + (x - A.x) * k) * u).toFixed(2)}px,${((A.y + (y - A.y) * k - sin * arc * 24) * u).toFixed(2)}px,${((A.z - A.z * k + cos * arc * 84) * u).toFixed(2)}px) rotateX(${(LEAN * (1 - up)).toFixed(4)}rad) rotateZ(${(tilt * c).toFixed(3)}deg) scale(${(small + (s - small) * k).toFixed(4)})`;
      if (now === was) return; was = now; e.style.transform = now; const dim = slot && c < 1 ? wall.clear(slot) : 1; e.style.opacity = (dim + (1 - dim) * clamp((c - .03) * 4.5, 0, 1)).toFixed(3); told(up);
    };
    const h = 1 / 240; let acc = 0;
    wall.each.push((dt) => {
      acc += dt; while (acc >= h) { const out = to === 1, a = Math.min(1, h * 7); v += ((out ? 76 : 150) * (to - k) - (out ? 12.6 : 24) * v) * h; k += v * h; tilt += (tiltTo - tilt) * a; x += (xTo - x) * a; y += (yTo - y) * a; s += (sTo - s) * a; acc -= h; }
      if (!to && k < .012) k = v = 0; else if (to && Math.abs(1 - k) < 4e-4 && Math.abs(v) < 4e-3) { k = 1; v = 0; } draw();
      for (let i = 0; i < waits.length; i++) if (waits[i].f(k)) waits.splice(i--, 1)[0].ok();
    });
    return { draw, size(n) { u = n; was = ""; draw(); }, from(p) { slot = p; k = v = 0; to = 1; draw(); }, back(p) { slot = p; to = 0; }, come() { to = 1; }, front(p) { slot = p; k = to = 1; v = 0; was = ""; draw(); }, straight(on) { tiltTo = on ? 0 : -4; }, tip(t) { tiltTo = t; }, stand(at, size = 1, across = 195) { xTo = across; yTo = at; sTo = size; }, settle() { tilt = tiltTo; x = xTo; y = yTo; s = sTo; was = ""; draw(); }, until: (f) => f(k) ? Promise.resolve() : new Promise((ok) => waits.push({ f, ok })), get k() { return k; }, get leaving() { return !to; }, get at() { return { x, y, s, slot }; } };
  }

  /* ---------- the same wall in the picture for a friend: laid out flat, then leaned back line by line ---------- */
  function lean(x, { left = 0, top = 0, scale = 1, alpha = 1, first = 3, skip = [] }) {
    const q = scale * 1.05, n = 5, f = el("canvas"), shadow = shade(q); f.width = Math.ceil(MID * q); f.height = Math.ceil(n * PITCH * q); const g = f.getContext("2d");
    for (let j = 0; j < n; j++) for (let c = 0; c < 6; c++) { const id = who(j + first, c); draw(g, id, c * STEP * q, ((n - j) * PITCH - H) * q, W * q, skip.includes(id) ? "gone" : null, shadow, false); }
    const deep = (y) => { const v = y - OY; return P * (FLOOR - OY - v) / (P * cos + v * sin); }; x.save(); x.imageSmoothingQuality = "high";
    for (let Y = 0; Y < 390 * scale; Y++) { const y = Y / scale, a = clear(y) * alpha, d0 = deep(y), d1 = deep((Y + 1) / scale); if (a < .004 || d1 < 0 || d0 > n * PITCH) continue; const k = P / (P + (d0 + d1) / 2 * sin); x.globalAlpha = a; x.drawImage(f, 0, (n * PITCH - d0) * q, f.width, Math.max(1, (d0 - d1) * q), left + (OX - MID / 2 * k) * scale, top + Y, MID * k * scale, 1); }
    x.restore();
  }
  return { make, flight, letter, lean, faces, who, STEPS, plate, W, H, PAD };
})();
