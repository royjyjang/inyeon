/* INYEON SEOUL: paints the clip for a friend and packs it into a film file. It lives in a worker, away from the page, so nothing on the screen ever waits for it.
   It is told what to draw, frame by frame. It knows nothing of cards or birthdays, and it sends nothing anywhere.
   post: how it answers. canvas: makes one to paint on. breathe: a pause after every frame, for a phone that cannot draw in a worker and has to do this on the page */
const ClipPaint = (post, canvas, breathe) => {
const W = 1080, H = 1920, FPS = 30, ROW = 34;

/* ---------- a film file with one picture track. written here, so that no library has to be fetched ---------- */
const num = (n, k) => Array.from({ length: k }, (_, i) => Math.floor(n / 256 ** (k - 1 - i)) % 256), str = (s) => [...s].map((c) => c.charCodeAt(0)), nil = (k) => new Uint8Array(k);
const join = (L) => { const a = L.map((v) => v instanceof Uint8Array ? v : Uint8Array.from(v)), o = new Uint8Array(a.reduce((n, v) => n + v.length, 0)); let i = 0; a.forEach((v) => { o.set(v, i); i += v.length; }); return o; };
const box = (name, ...L) => { const b = join(L); return join([num(b.length + 8, 4), str(name), b]); }, full = (name, v, f, ...L) => box(name, [v], num(f, 3), ...L), UNIT = [0x10000, 0, 0, 0, 0x10000, 0, 0, 0, 0x40000000].flatMap((n) => num(n, 4));
const KIND = { bt709: 1, bt470bg: 5, smpte170m: 6, "iec61966-2-1": 13, rgb: 0, "bt2020-ncl": 9, bt2020: 9, smpte432: 12 };
function mp4(shots, setup, space) {
  const n = shots.length, tick = 1000, ms = Math.round(n / FPS * 1000), late = shots.map((s, i) => s.at - i), low = Math.min(...late), mixed = late.some((v) => v), c = space || {}, kind = (v) => KIND[v] ?? 1, keys = shots.flatMap((s, i) => s.key ? [i + 1] : []);
  const head = (from) => box("moov", full("mvhd", 0, 0, nil(8), num(1000, 4), num(ms, 4), num(0x10000, 4), num(0x100, 2), nil(10), UNIT, nil(24), num(2, 4)), box("trak", full("tkhd", 0, 3, nil(8), num(1, 4), nil(4), num(ms, 4), nil(16), UNIT, num(W, 2), nil(2), num(H, 2), nil(2)), ...(mixed ? [box("edts", full("elst", 0, 0, num(1, 4), num(ms, 4), num(-low * tick, 4), num(0x10000, 4)))] : []),
    box("mdia", full("mdhd", 0, 0, nil(8), num(FPS * tick, 4), num(n * tick, 4), num(0x55c4, 2), nil(2)), full("hdlr", 0, 0, nil(4), str("vide"), nil(12), str("INYEON\0")), box("minf", full("vmhd", 0, 1, nil(8)), box("dinf", full("dref", 0, 0, num(1, 4), full("url ", 0, 1))), box("stbl",
      full("stsd", 0, 0, num(1, 4), box("avc1", nil(6), num(1, 2), nil(16), num(W, 2), num(H, 2), num(0x480000, 4), num(0x480000, 4), nil(4), num(1, 2), nil(32), num(24, 2), [255, 255], box("avcC", setup), box("colr", str("nclx"), num(kind(c.primaries), 2), num(kind(c.transfer), 2), num(kind(c.matrix), 2), [c.fullRange ? 128 : 0]))),
      full("stts", 0, 0, num(1, 4), num(n, 4), num(tick, 4)), ...(mixed ? [full("ctts", 0, 0, num(n, 4), ...late.map((v) => [...num(1, 4), ...num((v - low) * tick, 4)]))] : []), full("stss", 0, 0, num(keys.length, 4), ...keys.map((k) => num(k, 4))), full("stsc", 0, 0, num(1, 4), num(1, 4), num(n, 4), num(1, 4)), full("stsz", 0, 0, num(0, 4), num(n, 4), ...shots.map((s) => num(s.data.length, 4))), full("stco", 0, 0, num(1, 4), num(from, 4)))))));
  const first = box("ftyp", str("isom"), num(512, 4), str("isomiso2avc1mp41")), size = first.length + head(0).length + 8; return join([first, head(size), num(8 + shots.reduce((a, s) => a + s.data.length, 0), 4), str("mdat"), ...shots.map((s) => s.data)]);
}

/* ---------- the painter: flat pieces standing in a room, each with its own place, drawn from the back to the front ---------- */
/* the room is painted by the graphics chip, and every frame passes through a plain canvas on its way to the film: some browsers film the chip's own canvas upside down */
let g = null, at = null, an = null; const skins = new Map(), still = canvas(), film = canvas(), pen = film.getContext("2d", { alpha: false });
function open(top, S, steps) {
  still.width = film.width = W; still.height = film.height = H; if (at) return; g ||= still.getContext("webgl2", { alpha: false, antialias: true, premultipliedAlpha: true }); if (!g) throw new Error("no webgl2");
  const f = (v) => v.toFixed(4), sink = steps.slice(1).map(([b, q], i) => { const [a, p] = steps[i]; return `if (y <= ${f(b)}) return mix(${f(p)}, ${f(q)}, clamp((y - ${f(a)}) / ${f(b - a)}, 0., 1.));`; }).join(" ");
  const make = (kind, s) => { const o = g.createShader(kind); g.shaderSource(o, "#version 300 es\nprecision highp float;\n" + s); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o)); return o; }, p = g.createProgram();
  g.attachShader(p, make(g.VERTEX_SHADER, "in vec2 p; uniform mat4 m; uniform vec4 k; uniform vec2 k2; uniform float blur; out vec2 v; out vec2 c; void main() { v = vec2(p.x, p.y * (1. + blur) - blur * .5); c = vec2(k.x * v.x + k.z * v.y + k2.x, k.y * v.x + k.w * v.y + k2.y); gl_Position = m * vec4(c, 0., 1.); }"));
  g.attachShader(p, make(g.FRAGMENT_SHADER, `in vec2 v; in vec2 c; uniform sampler2D s; uniform float a, sink, blur, rim, cut; uniform vec4 fill; out vec4 o;
float card(vec2 p) { vec2 q = abs(p) - vec2(101.5, 152.8); return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - 12.5; }
float far(float y) { ${sink} return 0.; }
void main() {
  if (fill.a > 0.) o = fill; else if (blur > 0.) { int n = clamp(int(blur * 190.), 4, 36); o = vec4(0.); for (int i = 0; i < n; i++) o += texture(s, v + vec2(0., ((float(i) + .5) / float(n) - .5) * blur)); o /= float(n); } else o = texture(s, v, -.6);
  if (cut > 0.) { float d = card(c), f = max(fwidth(d), .0001); if (rim > 0.) { float x = .34 * smoothstep(-.75 - f * .5, -.75 + f * .5, d), y = .4 * smoothstep(-.4, .4, card(c - vec2(0., 1.))); o = vec4(x + y - x * y); } o *= clamp(.5 - d / f, 0., 1.); }
  o *= a; if (sink > 0.) o *= far((${f(H)} - gl_FragCoord.y - ${f(top)}) / ${f(S)});
}`)); g.bindAttribLocation(p, 0, "p"); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p)); g.useProgram(p); at = Object.fromEntries(["m", "k", "k2", "a", "fill", "cut", "sink", "blur", "rim"].map((n) => [n, g.getUniformLocation(p, n)]));
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.viewport(0, 0, W, H); an = g.getExtension("EXT_texture_filter_anisotropic");
}
/* a picture arrives as a bitmap and is let go as soon as the chip has it */
function skin(id, img) {
  let t = skins.get(id); if (!t) { skins.set(id, t = g.createTexture()); g.bindTexture(g.TEXTURE_2D, t); for (const k of [g.TEXTURE_WRAP_S, g.TEXTURE_WRAP_T]) g.texParameteri(g.TEXTURE_2D, k, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); } else g.bindTexture(g.TEXTURE_2D, t);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D); img.close();
}
function paint(ops, from, n, bg) {
  g.disable(g.SCISSOR_TEST); g.clearColor(...bg, 1); g.clear(g.COLOR_BUFFER_BIT);
  for (let i = from; i < from + n; i++) { const o = i * ROW, v = (k) => ops[o + k];
    if (v(0) >= 0) g.bindTexture(g.TEXTURE_2D, skins.get(v(0)));
    if (v(32) >= 0) { g.enable(g.SCISSOR_TEST); g.scissor(0, Math.round(H - v(32) - v(33)), W, Math.round(v(33))); } else g.disable(g.SCISSOR_TEST);
    g.uniformMatrix4fv(at.m, false, ops, o + 1, 16); g.uniform4fv(at.k, ops, o + 17, 4); g.uniform2fv(at.k2, ops, o + 21, 2); g.uniform1f(at.a, v(23)); g.uniform4fv(at.fill, ops, o + 24, 4); g.uniform1f(at.cut, v(28)); g.uniform1f(at.sink, v(29)); g.uniform1f(at.blur, v(30)); g.uniform1f(at.rim, v(31)); g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
  }
}

/* ---------- one clip at a time ---------- */
let job = null;
async function begin({ id, bg, top, S, steps, rate }) {
  const j = job = { id, bg, shots: [], setup: null, space: null, bad: null, i: 0, line: Promise.resolve(), t0: performance.now(), busy: 0 }, conf = { width: W, height: H, bitrate: rate, framerate: FPS, latencyMode: "quality", avc: { format: "avc" } };
  open(top, S, steps); for (const c of ["avc1.640028", "avc1.4d0028", "avc1.42e028"]) if (!j.codec && (await VideoEncoder.isConfigSupported({ ...conf, codec: c }).catch(() => ({}))).supported) j.codec = c; if (!j.codec) throw new Error("no h264");
  j.enc = new VideoEncoder({ error(e) { j.bad = e; }, output(c, m) { const d = new Uint8Array(c.byteLength); c.copyTo(d); j.shots.push({ data: d, key: c.type === "key", at: Math.round(c.timestamp * FPS / 1e6) }); const q = m?.decoderConfig; if (q?.description && !j.setup) { j.setup = new Uint8Array(q.description.buffer || q.description, q.description.byteOffset || 0, q.description.byteLength).slice(); j.space = q.colorSpace; } } }); j.enc.configure({ ...conf, codec: j.codec });
}
/* one line down the first frame. if there is nothing on it but the wall's own colour or black, this phone has not really drawn anything, and an empty film must never be sent */
const empty = (bg) => { const d = pen.getImageData(430, 560, 1, 520).data; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] > 60 && bg.reduce((n, v, k) => n + Math.abs(d[i + k] - v * 255), 0) > 24) return false; return true; };
async function some(j, { ops, count, fresh }) {
  let from = 0; for (let k = 0; k < count.length; k++) {
    if (j !== job || j.bad) return; const t = performance.now(); fresh.forEach(([f, id, img]) => f === k && skin(id, img)); paint(ops, from, count[k], j.bg); from += count[k]; pen.drawImage(still, 0, 0); if (!j.i && empty(j.bg)) throw new Error("nothing drawn");
    const v = new VideoFrame(film, { timestamp: Math.round(j.i * 1e6 / FPS), duration: Math.round(1e6 / FPS), alpha: "discard" }); j.enc.encode(v, { keyFrame: j.i % 60 === 0 }); v.close(); j.i++; j.busy += performance.now() - t;
    while (j.enc.encodeQueueSize > 3 && !j.bad) await new Promise((r) => setTimeout(r, 2)); if (j.i % 6 === 0) post({ id: j.id, done: j.i, each: Math.round(j.busy / j.i) }); if (breathe) await breathe();
  }
}
async function finish(j) { if (j !== job) return; await j.enc.flush(); if (j.bad) throw j.bad; if (j !== job) return; const file = mp4(j.shots, j.setup, j.space), out = { id: j.id, file: file.buffer, frames: j.i, codec: j.codec, ms: Math.round(performance.now() - j.t0), busy: Math.round(j.busy) }; close(j); post(out, [out.file]); }
function close(j) { if (j.enc && j.enc.state !== "closed") j.enc.close(); skins.forEach((t) => g.deleteTexture(t)); skins.clear(); still.width = still.height = film.width = film.height = 1; if (job === j) job = null; }
const lost = (id) => (e) => { if (job && job.id === id) close(job); post({ id, err: String(e && e.message || e) }); };
return ({ data: d }) => {
  if (d.go) { if (job) close(job); let j; const p = begin(d.go); j = job; j.line = p.then(() => d.skins.forEach(([id, img]) => skin(id, img))); j.line.catch(lost(d.go.id)); return; }
  const j = job; if (!j || j.id !== d.id) { d.fresh?.forEach(([, , img]) => img.close()); return; }
  if (d.stop) { close(j); return; } j.line = j.line.then(() => d.end ? finish(j) : some(j, d)); j.line.catch(lost(j.id));
};
};
/* in a worker it starts by itself, and says at once whether it can draw here */
if (typeof document === "undefined") { onmessage = ClipPaint((d, t) => postMessage(d, t || []), () => new OffscreenCanvas(1, 1)); postMessage({ ready: !!new OffscreenCanvas(8, 8).getContext("webgl2") }); }
