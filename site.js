/* INYEON SEOUL, the whole place: one wall of sixty cards, one card in front, one dark box, one white button. Every screen is another state of the same stage.
   A birthday and a question are worked out here, on the phone. No request depends on them, and no address, no counter and no history entry ever holds them */
const Inyeon = (() => {
  const { mix, css, clamp } = Alive, E = window.INYEON, range = (a, b) => Array.from({ length: Math.abs(b - a) + 1 }, (_, i) => a < b ? a + i : a - i);
  const el = (tag, set = {}, ...kids) => { const e = Object.assign(document.createElement(tag), set); e.append(...kids.filter((k) => k != null && k !== false && k !== "")); return e; }, opt = (v, t) => el("option", { value: v, textContent: t }), p = (t, className = "") => el("p", { textContent: Deck.nice(t), className });
  E.citiesUrl = "cities.json?v=2a657d46";
  /* only the texts of the engine come in as HTML. what a visitor typed is always put in as text */
  const said = (tag, className, innerHTML) => Deck.neat(el(tag, { className, innerHTML }));
  const MON = "January February March April May June July August September October November December".split(" "), YEARS = [2013, 1940], calm = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(pointer: coarse)").matches;
  /* white words and a white button on violet, dark violet for everything one fills in or chooses from */
  const LOOK = { bg: "#4938cc", ink: "#ffffff", btn: "#ffffff", word: "#4938cc", box: "#33259f", on: "#ffffff" };
  /* where one's own card is about to come, or stands, it is a little smaller, so that there is room for more under it */
  const HIGH = [196, .9], clock = (t) => { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${Alive.two(m)} ${h < 12 ? "AM" : "PM"}`; };
  const days = (m, y) => new Date(y || 2000, m, 0).getDate(), iso = ([m, d, y]) => `${y}-${Alive.two(m)}-${Alive.two(d)}`;

  /* five of the sixty never step out of the wall by themselves: the letters of their day also mean something unkind, or somebody ill */
  const HUSH = new Set([9, 13, 23, 33, 54]);
  const list = (l) => l.length > 2 ? "month, day and year" : l.join(" and ");
  const UP = "cubic-bezier(.16,1,.3,1)", MOVE = "cubic-bezier(.77,0,.175,1)", TURN = "cubic-bezier(.45,0,.9,.55)", WIDE = 212, Z = WIDE / 228, READ = 283.25, DEEP = "perspective(1100px) ";
  const move = (e, frames, o) => { if (calm || !e) return Promise.resolve(); return e.animate(frames, { fill: "backwards", easing: UP, ...o }).finished.catch(() => {}); }, stop = (e) => e.getAnimations().forEach((a) => a.cancel());
  const any = (L) => L[Math.floor(Math.random() * L.length)], tap = navigator.userActivation;

  /* questions we wrote ourselves, one on a card. all of them are on the engine's own list, so nobody is asked back about them */
  const ASKS = [["Does this person like me?", "heart"], ["When will I meet my person?", "wow"], ["Is 2027 my year for money?", "fist"], ["Will we get back together?", "tear"], ["What kind of work suits me?", "calm"], ["What kind of person suits me?", "heart"], ["What will 2027 bring me?", "wow"], ["Should I quit my job this year?", "hush"], ["How do I get over somebody?", "tear"], ["Will I pass my exam?", "fist"], ["What am I good at?", "wave"], ["What’s my best month in 2027?", "wow"]];
  /* the subjects under the long reading. each of them is a question from the list above */
  const NEXT = [["A crush", "Does this person like me?"], ["An ex", "Will we get back together?"], ["2027", "What will 2027 bring me?"], ["Your job", "Should I quit my job this year?"], ["An exam", "Will I pass my exam?"], ["Letting go", "How do I get over somebody?"]];
  const PARTS = [["You", "you", "wave"], ["2027", "2027", "fist"], ["Love", "love", "heart"], ["Money", "money", "wow"], ["Work", "month", "hush"], ["People", "people", "heart"], ["Family", "year", "calm"], ["Later", "hour", "shh"]];
  /* the five colours a day can ask for, as clear as the cards are */
  const WORN = { Green: "#3fbe74", Red: "#ff6350", White: "#ffffff", Navy: "#213f8c", Yellow: "#ffd141" };
  const FREE = "Free, no sign-up. Your birthday stays on this phone", OVER = "Tap the card to turn it over", SWIPE = "Swipe the card for another question";

  function open(box, { first = 4 } = {}) {
    box.classList.add("screen");
    box.innerHTML = `<div class="room" aria-hidden="true"><div class="scene"><div class="plane"></div></div></div><div class="stage"><header class="row"><button type="button" class="to-back" hidden>Back</button><button type="button" class="brand" aria-label="INYEON SEOUL">${Logo.svg()}${Logo.svg("line")}</button><button type="button" class="wis">Saju is how Korea reads a birthday</button><span class="to-bok" hidden></span><button type="button" class="to-menu" hidden>Menu</button></header><p class="hint"></p><h1 tabindex="-1"></h1>
<div class="air"><div class="fly two away"><div class="hold"></div></div><div class="fly one"><div class="hold"></div></div><div class="pile away"></div></div><form class="low" novalidate><div class="part"></div><button class="go" type="submit"><i></i></button></form></div><div class="sheet" hidden tabindex="-1"></div>`;
    const $ = (s, r = box) => r.querySelector(s), st = $(".stage"), h = $("h1"), F = $("form"), go = $(".go"), hint = $(".hint"), sheet = $(".sheet"), flyE = $(".one"), twoE = $(".two"), pileE = $(".pile"), bar = { back: $(".to-back"), brand: $(".brand"), wis: $(".wis"), menu: $(".to-menu"), bok: $(".to-bok") };
    /* the door opens on the first screen, for everybody. where this phone still knows a birthday, it stands in the box already. only the link on a receipt leads past it: the reading they paid for opens from their own card */
    const last = E.last(), known = last && E.born(last), old = known && !known.error ? known : null, code = /[?&]code=/.test(location.search), past = !!old && code, resumed = history.state?.inyeon != null; if (past) first = old.no;
    let me = old, who = "", film = null, turn = 0, u = 1, label = "", busy = false, moving = true, still = 0, home = null, from = null, part = $(".part"), main = null, centre = "card", V = {}, hurry = null, duo = null; const used = [first];
    const card = Alive.card($(".one .hold"), first, calm), wall = Wall.make($(".plane")), fly = Wall.flight(flyE, wall, WIDE, (k) => card.shade(k)), bring = Wall.flight(pileE, wall, Deck.W, () => {});
    const pile = Deck.make(pileE, { life: card, calm, who: () => me?.no || first, turned: (i, at) => V.turned?.(i, at), before: () => V.before?.(), after: () => V.after?.() });
    bring.stand(READ, 1); bring.straight(true); bring.settle();
    Object.entries(LOOK).forEach(([k, c]) => box.style.setProperty("--" + k, css(c))); card.cast(mix(LOOK.bg, "#000000", .7));

    /* ---------- the words on the wall and on the button ---------- */
    /* a headline is one or two whole lines, each behind its own edge. the letters are never pulled apart */
    const title = (...L) => { h.replaceChildren(...L.map((t) => el("span", {}, el("i", { textContent: t })))); h.style.fontSize = ""; if (!L.length) return []; const all = [...h.querySelectorAll("i")], w = Math.max(...all.map((i) => i.offsetWidth)), room = h.clientWidth; if (w > room) h.style.fontSize = Math.floor(41 * u * room / w * 10) / 10 + "px"; return all; };
    /* where a sentence breaks into two lines that are about as long as each other */
    const halves = (t) => { const w = t.split(" "); if (w.length < 2 || t.length < 13) return [t]; const long = (s) => Alive.lines(s, "400 * Tilt, Fig, sans-serif", 41, 1e4, -.035).wide; return range(1, w.length - 1).map((i) => [w.slice(0, i).join(" "), w.slice(i).join(" ")]).sort((a, b) => Math.max(...a.map(long)) - Math.max(...b.map(long)))[0]; };
    let speaks = 0;
    async function heading(words) {
      const t = ++speaks, L = !words ? [] : typeof words === "string" ? halves(words) : words, was = [...h.querySelectorAll("i")];
      if (was.map((i) => i.textContent).join("|") === L.join("|")) return;
      if (was.length && !calm) { was.forEach((i, k) => move(i, [{ transform: "none" }, { transform: "translateY(-118%)" }], { duration: 250, delay: k * 30, easing: MOVE, fill: "both" })); await card.after(.17); if (t !== speaks) return; }
      title(...L).forEach((i, k) => move(i, [{ transform: "translateY(118%)" }, { transform: "none" }], { duration: 640, delay: k * 60 }));
    }
    const SKIP = "Skip to my card", SEND = "Send my saju to a friend", word = (t, quick) => { if (t === label) return; label = t; go.classList.toggle("soft", t === SKIP); const gone = go.lastElementChild, now = el("i", { textContent: t }); go.append(now); if (quick || calm) { gone.remove(); return; } gone.setAttribute("aria-hidden", "true"); move(gone, [{ transform: "none", opacity: 1 }, { transform: "translateY(-70%)", opacity: 0 }], { duration: 260, easing: MOVE, fill: "both" }).then(() => gone.remove()); move(now, [{ transform: "translateY(70%)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 420, delay: 90 }); };
    const whisper = (t = "") => { if (hint.textContent === t) return; stop(hint); hint.textContent = t; if (t) move(hint, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 160 }); };

    /* ---------- what stands under the headline ---------- */
    /* lay: "in" where there is something to fill in: the dark box, the white button, a small line. "on" everywhere else: a line, the white button, a dark one under it */
    const at = (name, ...kids) => el("div", { className: "at " + name }, ...kids), dark = ([t, f]) => el("button", { type: "button", className: "too", textContent: t, onclick: f });
    /* what to do with it is one of two things: read on, or show it to somebody. the wide white one and the small one next to it */
    const passOn = () => { const b = el("button", { type: "button", className: "pass", textContent: "Send my card", onclick: () => send(b) }); return b; };
    function wear({ lay = "on", head, hint: tip = "", line, box: field, go: m, too, note, link, grid, foot, tile, tiles, share }) {
      const gone = part, was = !go.classList.contains("off") && go.getBoundingClientRect(), kids = [...gone.children], tops = kids.map((e) => e.offsetTop); /* what goes fades where it stood */ kids.forEach((e, i) => { e.style.top = tops[i] + "px"; }); part = el("div", { className: "part" }); st.dataset.lay = lay;
      if (tile != null) part.append(at("tile", String(tile))); if (line) part.append(at("line", line instanceof Node ? line : p(line))); if (field) part.append(at("box", field)); if (too || foot) part.append(at("second", foot || dark(too)));
      if (share) part.append(at("share", passOn())); if (tiles) part.append(at("tiles", ...tiles)); if (grid) part.append(at("grid", ...grid.map(dark))); if (note != null || link) { const n = p(note || "", "n"); n.setAttribute("role", "status"); part.append(at("under", note != null && n, link && el("button", { type: "button", className: "again", textContent: link[0], onclick: link[1] }))); }
      gone.inert = true; if (calm || !gone.firstChild) gone.remove(); else move(gone, [{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "both" }).then(() => gone.remove()); go.before(part);
      if (was !== false && gone.firstChild) [...part.querySelectorAll(".at.grid .too,.at:not(.grid)")].forEach((e, i) => move(e, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 460, delay: 110 + i * 35 }));
      go.classList.toggle("half", !!share); main = m?.[1]; go.classList.toggle("off", !m); go.disabled = !m; go.classList.remove("wait");
      if (m) { word(m[0], !was); const now = go.getBoundingClientRect(); if (was && Math.abs(was.top - now.top) > .5) move(go, [{ transform: `translateY(${was.top - now.top}px)` }, { transform: "none" }], { duration: 420 }); else if (!was) move(go, [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "none" }], { duration: 420, delay: 80 }); }
      whisper(tip); if (head !== undefined) heading(head); still = 0;
    }
    /* the small line under the button, or on the card one writes on. where there is neither, the sentence under the headline says it */
    const say = (t, base = "") => { const n = $(".n", part) || $(".blank .n", pileE) || $(".line p", part); if (n) { n.textContent = Deck.nice(t || base); n.classList.toggle("say", !!t); } };

    /* month, day and year: one dark box, for a birthday of one's own and for somebody else's. more: a second row for the hour and the city, for whoever knows them */
    function birthday({ other, note, more }) {
      const e = el("div", { className: "g" }), B = ["Month", "Day", "Year"].map((t, i) => { const s = el("select"); s.autocomplete = other ? "off" : ["bday-month", "bday-day", "bday-year"][i]; e.append(el("label", {}, el("span", { textContent: other ? "Their " + t.toLowerCase() : t }), s)); return s; });
      const fill = (b, name, L) => { const v = b.value; b.replaceChildren(opt("", name), ...L); b.value = v; if (b.selectedIndex < 0) b.value = ""; }, limit = () => B[0].value ? days(+B[0].value, +B[2].value) : 31, dayBox = () => fill(B[1], "Day", range(1, limit()).map((v) => opt(v, v)));
      const now = () => B.map((b) => b.value).join("|"), full = () => B.every((b) => b.value), date = () => full() ? iso(B.map((b) => +b.value)) : ""; let filled = "||";
      const MORE = ["Birth time", "Birth city"], row = more && MORE.map((t, i) => el("button", { type: "button", onclick: () => more.open(date(), i) })), tell = () => row && row.forEach((b, i) => { const x = more.now(date()), v = [x.time && clock(x.time), x.city?.split(",")[0]][i]; b.replaceChildren(el("span", { textContent: v || MORE[i] }), v ? "" : el("small", { textContent: "optional" })); b.classList.toggle("set", !!v); b.setAttribute("aria-label", v ? `${MORE[i]}: ${v}` : `Add your ${MORE[i].toLowerCase()}, if you know it`); });
      fill(B[0], "Month", MON.map((t, i) => opt(i + 1, t))); dayBox(); fill(B[2], "Year", range(...YEARS).map((v) => opt(v, v))); tell();
      /* while a box is open, the character looks down at it */
      B.forEach((b, i) => {
        b.addEventListener("focus", () => { card.watch([[-2, 123, 239][i], 489]); E.load("inyeon-read.js?v=5491588c"); }); b.addEventListener("blur", () => card.watch(null));
        b.addEventListener("change", () => { b.parentNode.classList.remove("bad"); say("", note); card.watch(null); const had = i !== 1 && B[1].value; if (i !== 1) dayBox(); tell(); if (had && !B[1].value) { B[1].parentNode.classList.add("bad"); say(`${MON[B[0].value - 1]} has ${limit()} days, so pick the day again`); card.shake(); return; } full() ? card.hop() : card.nod(); });
      });
      /* [month, day, year], or null and a word about what is missing */
      const read = () => { if (full()) return B.map((b) => +b.value); B.forEach((b) => b.parentNode.classList.toggle("bad", !b.value)); say(`Pick ${other ? "their" : "your"} ` + list(["month", "day", "year"].filter((_, i) => !B[i].value))); card.shake(); return null; }, put = ([m, d, y]) => { B[0].value = m; B[2].value = y; dayBox(); B[1].value = d; filled = now(); tell(); };
      /* still: nobody has touched it since it was filled */
      return { e: row ? el("div", { className: "gg" }, e, el("div", { className: "g more" }, ...row)) : e, read, now, put: (v) => put(v.split("|")), set: (d) => { const [y, m, dd] = d.split("-").map(Number); put([m, dd, y]); }, empty: () => B.every((b) => !b.value && b !== document.activeElement), still: () => now() === filled && !B.includes(document.activeElement) };
    }

    /* ---------- the cards on the wall take turns ---------- */
    /* one that is near, new, of another colour, and whose empty place will show beside the card. each wish is dropped when nobody fits it */
    const pick = () => [(s) => s.y > 168 && s.y < 306 && s.x > 24 && s.x < 366 && !HUSH.has(s.n), (s) => !used.includes(s.n), (s) => s.n % 10 !== card.n % 10, (s) => s.x < 96 || s.x > 294].reduce((L, f) => { const G = L.filter(f); return G.length ? G : L; }, wall.seen());
    /* its own empty place, or one that nobody can see behind the card */
    const dock = () => { if (!wall.there(home)) { home = wall.seen().filter((s) => s.y > 110 && s.y < 330).sort((a, b) => Math.hypot(a.x - 195, a.y - 218) - Math.hypot(b.x - 195, b.y - 218))[0]; wall.open(home, home.n); } return home; };
    const use = (n) => { used.unshift(n); used.length = Math.min(used.length, 9); }, close = () => { if (home) wall.fill(home, centre === "card" && typeof card.n === "number" ? card.n : home.n); home = null; };
    async function out(to, t) { close(); home = to; wall.open(to, to.n); use(to.n); if (centre !== "card") seat("card"); fly.from(to); const ok = await card.deal(to.n); if (!ok || t !== turn) return; card.wake(.9); moving = false; }
    /* what is in front goes home into the wall */
    const off = async () => { const t = turn, f = centre === "pile" ? bring : fly; if (centre === "card") { card.rest(); await card.after(.1); /* another screen came in the meantime: its card must not be sent home */ if (t !== turn) return; } else pile.alone(true); f.back(dock()); await f.until((k) => k < .02); };
    async function swap(to) {
      const t = ++turn; moving = true; still = 0; card.watch(null);
      if (calm) { if (!to) to = { n: any(range(1, 60).filter((n) => !HUSH.has(n) && !used.includes(n) && n % 10 !== card.n % 10)) }; use(to.n); if (centre !== "card") { seat("card"); card.put(to.n); moving = false; return; } if (await card.flip(to.n) && t === turn) moving = false; return; }
      await off(); if (t !== turn) return; out(to && wall.there(to) ? to : any(pick()), t);
    }
    /* nobody is doing anything: on the first screen another card comes out, on the questions another question turns up */
    const idle = () => !busy && !moving && !from && V.idle?.();
    wall.each.push((dt) => { still = idle() ? still + dt : 0; if (still > (V.pause || 4.6)) { still = 0; V.change?.(); } });

    /* ---------- the small card and the pile change places ---------- */
    const same = (a, b) => a === b || !!(a && b && a.ask && a.ask === b.ask && a.face === b.face && a.color === b.color);
    function seat(on) { centre = on; flyE.classList.toggle("away", on !== "card"); pileE.classList.toggle("away", on !== "pile"); box.classList.toggle("reading", on === "pile"); wall.sleep(on === "pile"); stop(pile.turner); if (on === "card") { pile.empty(); fly.front(home); } else { card.finger(null); bring.front(home); } }
    /* the other cards of the pile slide out from under the first one */
    const spread = () => { pile.alone(false); [...pile.inner.children].forEach((e) => { if (e !== pile.front?.e) move(e, [{ transform: "none" }, { transform: e.style.transform }], { duration: 480 }); }); };
    /* the card turns, and what it says stands on its other side. half way it stands on its edge, and there the one becomes the other */
    async function over(set) {
      const t = turn, a = $(".one .hold"), b = pile.turner, d = (READ - fly.at.y) / 2; moving = true; card.finger(null); if (duo) alone();
      if (!calm) { await move(a, [{ transform: DEEP + "none" }, { transform: `${DEEP}translateY(${d * u}px) scale(${1.26 / fly.at.s}) rotateY(89deg)` }], { duration: 230, easing: TURN, fill: "both" }); if (t !== turn) { stop(a); return false; } }
      seat("pile"); set(); pile.alone(true); stop(a); await move(b, [{ transform: `${DEEP}translateY(${-d * u}px) scale(${.81 * fly.at.s}) rotateY(-89deg)` }, { transform: DEEP + "none" }], { duration: 470 }); if (t !== turn) return false; spread(); moving = false; return true;
    }
    /* and back: the pile turns into the small card */
    async function under(face, own) {
      const t = turn, a = $(".one .hold"), b = pile.turner, d = (READ - fly.at.y) / 2; moving = true; pile.alone(true); stop(b);
      if (!calm) { await move(b, [{ transform: DEEP + "none" }, { transform: `${DEEP}translateY(${-d * u}px) scale(${.81 * fly.at.s}) rotateY(89deg)` }], { duration: 230, easing: TURN, fill: "both" }); if (t !== turn) { stop(b); return false; } }
      seat("card"); card.put(face, own); await move(a, [{ transform: `${DEEP}translateY(${d * u}px) scale(${1.26 / fly.at.s}) rotateY(-89deg)` }, { transform: DEEP + "none" }], { duration: 470 }); if (t !== turn) return false; card.nod(); moving = false; return true;
    }
    /* what is on the stage goes home into the wall, the wall runs, and a pile comes out of it, turning. a tap is enough to have it at once */
    async function arrive(set) {
      const t = turn, b = pile.turner, skip = new Promise((ok) => { hurry = ok; }), on = async (x) => { await Promise.race([x, skip]); return t === turn; }; moving = true; whisper(); card.watch(null); card.finger(null); if (duo) alone();
      if (!calm) {
        wall.sleep(false); const run = wall.run(me.no); if (!await on(off())) return false; (centre === "pile" ? pileE : flyE).classList.add("away"); close(); centre = "none"; set(); pile.alone(true);
        if (!await on(run.near)) return false; home = run.slot; wall.open(home, me.no); bring.from(home); box.classList.add("reading"); pileE.classList.remove("away");
        const spin = move(b, [{ transform: DEEP + "rotateY(-540deg)" }, { transform: DEEP + "rotateY(0deg)" }], { duration: 1250, easing: "cubic-bezier(.25,.65,.2,1)" }); if (!await on(Promise.all([spin, bring.until((k) => k > .985)]))) return false;
      }
      hurry = null; seat("pile"); if (calm) set(); spread(); moving = false; return true;
    }
    /* the pile is simply there */
    const place = (set, rise) => { if (duo) alone(); if (centre === "card" && home && fly.k < .5) close(); seat("pile"); set(); pile.alone(false); moving = false; if (rise) move(pile.turner, [{ opacity: 0, transform: "translateY(22px)" }, { opacity: 1, transform: "none" }], { duration: 420 }); };
    /* something else on the small card */
    async function small(face, own) {
      const t = turn; if (duo) alone(); if (centre === "pile") return under(face, own); if (centre === "none") { seat("card"); card.put(face, own); moving = false; return true; }
      /* on its way, or just sent home and hardly moved yet: it is called back */ if (fly.k < .98 || fly.leaving) { fly.come(); card.put(face, own); moving = false; return true; } if (same(card.n, face)) { moving = false; return true; }
      moving = true; const ok = await card.flip(face, { own }); if (ok && t === turn) moving = false; return ok && t === turn;
    }

    /* ---------- a second card next to the first one ---------- */
    const SIDE = [109, 281], pair = () => { if (!duo) { const hold = $(".hold", twoE), c = Alive.card(hold, me.no, calm), f = Wall.flight(twoE, wall, WIDE, (k) => c.shade(k)); c.cast(mix(LOOK.bg, "#000000", .7)); c.size(u * Z); f.size(u); duo = { c, f, on: false }; } return duo; };
    /* mine moves to the left, and there is a place for theirs */
    function together(y) { const d = pair(), S = .77; fly.straight(true); fly.stand(y, S, SIDE[0]); fly.tip(-5); if (d.on) d.f.stand(y, S, SIDE[1]); else { d.on = true; twoE.classList.remove("away"); d.c.film(false); d.f.stand(y, S, 195); d.f.tip(0); d.f.settle(); d.f.front(null); d.f.stand(y, S, SIDE[1]); d.f.tip(5); } if (calm) { fly.settle(); d.f.settle(); } return d; }
    function alone(at = [211, 1]) { if (!duo?.on) return; duo.on = false; twoE.classList.add("away"); duo.c.film(true); fly.straight(true); fly.stand(...at); if (calm) fly.settle(); }

    /* ---------- where we are, and the way back ---------- */
    const trail = [past ? { v: "me" } : { v: "home", known: 1 }]; let here = 0, flat = false, jump = null; const mark = (f) => { if (!flat) try { history[f]({ inyeon: here }, ""); } catch (e) { flat = true; } };
    const to = (v, a = {}) => { trail.length = ++here; trail.push({ v, ...a }); mark("pushState"); show(1); }, instead = (v, a = {}) => { trail[here] = { v, ...a }; show(1); }, back = () => { if (flat) { here = Math.max(0, here - 1); show(-1); } else history.back(); };
    /* a reading that was paid for does not lead back to the till: everything between it and the character is forgotten */
    const where = (v) => trail.findIndex((s) => s.v === v), root = (then) => rewind(Math.max(0, where("me")), then);
    function rewind(n, then) { const far = here - n; if (far < 1) { then(); return; } if (flat) { here = n; trail.length = n + 1; then(); return; } jump = then; history.go(-far); }
    addEventListener("popstate", (e) => { here = clamp(e.state?.inyeon ?? 0, 0, trail.length - 1); if (jump) { const f = jump; jump = null; trail.length = here + 1; f(); return; } show(-1); });
    function show(dir) {
      const s = trail[here], t = ++turn; if (V.leave) V.leave(); V = {}; busy = false; hurry = null; document.activeElement?.blur?.(); if (!me && NEEDS(s.v) && !s.of) { here = 0; trail.length = 1; trail[0] = { v: "home" }; VIEW.home(trail[0], dir, t); return; }
      const deep = s.v !== "home" && s.v !== "mine"; if (deep && s.v !== "me" && !SHEETS.has(s.v)) box.classList.remove("high"); bar.back.hidden = !deep || !here || s.v === "me"; bar.bok.hidden = s.v !== "me"; if (s.v === "me") bar.bok.replaceChildren(purse()); bar.wis.hidden = s.v !== "home"; bar.menu.hidden = !me || s.v === "home"; if (sheet.firstChild && !SHEETS.has(s.v)) shut(); VIEW[s.v](s, dir, t);
    }
    const NEEDS = (v) => !["home", "saju", "privacy", "terms"].includes(v), toCard = () => where("me") < 0 ? instead("me") : root(() => show(-1)), toMine = () => where("mine") < 0 ? instead("mine") : rewind(where("mine"), () => show(-1)), toDoor = () => where("home") < 0 ? to("home", { known: 1 }) : rewind(where("home"), () => { trail[here] = { v: "home", known: 1 }; show(-1); });
    /* the name at the top leads to the first screen, from everywhere, with one tap */
    const brand = () => trail[here].v === "home" ? card.hop() : toDoor();
    bar.brand.onclick = brand; bar.back.onclick = back; bar.menu.onclick = () => to("menu"); bar.wis.onclick = () => { E.hit("what-is-saju"); to("saju"); };

    /* ---------- a screen of words: lists, the till, everything longer than a card ---------- */
    /* the stage behind it is hidden from a screen reader and gives the focus back. "inert" would do both, but Chromium keeps it on whatever was animated before, and fields and links there stay dead after the way back */
    st.addEventListener("focusin", () => { if (st.ariaHidden) ($("h2", sheet) || sheet).focus({ preventScroll: true }); });
    const SHEETS = new Set(["menu", "all", "shelf", "choose", "words", "near", "till", "time", "copy", "wait", "terms", "today", "me", "part", "reading", "bok"]);
    /* how much Bok there is, at the top of every page to read */
    const purse = () => { if (!BY_BOK) return trail[here]?.v === "me" ? el("button", { type: "button", className: "to-back wide5", textContent: "Ask", ariaLabel: "Ask a question", onclick: () => to("ask") }) : el("span"); const b = el("button", { type: "button", className: "purse", onclick: () => to("bok") }, coin(), "0"), tell = () => { b.lastChild.data = bok(); b.setAttribute("aria-label", `You have ${bok()} Bok. Get more`); }; tell(); if (!E.left) need().then((ok) => ok && tell()); return b; };
    function lay(...kids) {
      const top = el("div", { className: "row" }, ["me", "today"].includes(trail[here].v) ? el("button", { type: "button", className: "to-back", textContent: "Menu", onclick: () => to("menu") }) : el("button", { type: "button", className: "to-back", textContent: "Back", onclick: back }), el("button", { type: "button", className: "brand", ariaLabel: "INYEON SEOUL", innerHTML: Logo.svg("line"), onclick: brand }), me && !["till", "bok", "menu"].includes(trail[here].v) ? purse() : el("span", { textContent: "Menu", ariaHidden: "true", style: "visibility:hidden" })), fresh = !sheet.firstChild;
      sheet.classList.remove("read"); sheet.replaceChildren(el("div", { className: "in" }, top, ...kids)); sheet.hidden = false; sheet.scrollTop = 0; st.ariaHidden = "true"; wall.sleep(true); card.film(true); sheet.classList.remove("over"); const q = $("h2", sheet); if (q) q.tabIndex = -1; (q || sheet).focus({ preventScroll: true });
      [...sheet.querySelectorAll(".in>*:not(.row)")].slice(0, 14).forEach((e, i) => move(e, [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 440, delay: 50 + i * 28 })); if (fresh) move(sheet, [{ opacity: 0 }, { opacity: 1 }], { duration: 180, easing: "linear" });
    }
    function shut() { st.ariaHidden = null; st.classList.remove("telling"); const gone = sheet.firstChild; card.film(false); if (centre === "card") wall.sleep(false); const done = () => { if (sheet.firstChild === gone) { sheet.replaceChildren(); sheet.hidden = true; } }; if (calm) done(); else move(sheet, [{ opacity: 1 }, { opacity: 0 }], { duration: 170, easing: "linear", fill: "none" }).then(done); }
    const level = (n) => { const e = el("span", { className: "level" }, ...[1, 2, 3, 4, 5].map((k) => el("i", { className: k <= n ? "on" : "" }))); e.setAttribute("role", "img"); e.setAttribute("aria-label", `${n} out of 5`); return e; };
    const h2 = (textContent) => el("h2", { textContent }), h3 = (textContent) => el("h3", { textContent }), rows = (...L) => el("div", { className: "rows" }, ...L), line = ([t, f, tail]) => el("button", { type: "button", className: "too", onclick: f }, el("span", { textContent: t }), tail && el("small", { textContent: tail })), again = (t, f) => el("button", { type: "button", className: "again", textContent: t, onclick: f }), white = (t, f) => el("button", { type: "button", className: "main", textContent: t, onclick: f });
    const quote = (q) => p(`“${q}”`, "quote"), help = (s = E.safety) => { const e = el("p", { className: "help" }, ...(s.line + " ").split(/\b(911|988)\b/).map((x, i) => i % 2 ? el("a", { href: "tel:" + x, textContent: x }) : x)); e.append(el("a", { href: s.url, target: "_blank", rel: "noopener noreferrer", textContent: s.name }), " " + s.after); return e; };

    /* the second half of the engine comes while the visitor is still busy with the first screen. where it is not here yet, the button fills */
    async function need() {
      if (E.ask) return true; let k = .1;
      /* a phone between two networks gets two more tries. after that nobody is left waiting */
      const miss = () => new Promise((ok) => { E.load("inyeon-read.js?v=5491588c"); const e = document.querySelector('script[src^="inyeon-read.js"]'); if (e) e.addEventListener("error", ok, { once: true }); else ok(); }), rest = (ms) => new Promise((r) => setTimeout(r, ms)), lost = (async () => { for (const ms of [0, 900, 2400]) { await rest(ms); if (E.ask) return true; await miss(); } return false; })();
      const slow = setTimeout(() => { busy = true; go.classList.add("wait"); }, 160), creep = setInterval(() => { k += (.94 - k) * .05; go.style.setProperty("--p", k.toFixed(3)); }, 120), late = new Promise((r) => setTimeout(r, 25000, false));
      const ok = await Promise.race([E.ready.then(() => true), lost, late]); clearTimeout(slow); clearInterval(creep); busy = false; go.classList.remove("wait"); return ok;
    }
    /* the same for a screen that opens from the menu */
    const once = (f) => { if (E.ask) { f(); return; } const t = turn; lay(h2("One moment")); need().then((ok) => { if (t !== turn) return; if (ok) f(); else lay(h2("That didn’t load"), p("Check your connection and try again"), rows(line(["Try again", () => show(1)]))); }); };

    /* ---------- what stands on the cards ---------- */
    const own = () => CH.list[me.no - 1].color, friend = (x = me) => ({ n: x.no, name: x.type, letters: x.letters, nick: x.nickname, line: x.line, all: Saju.brief(x.no) });
    /* the colours of the sixty take turns on the cards with words, and the visitor's own one is kept for what is about them */
    const WALK = [6, 4, 9, 2, 3, 10, 5, 8, 1, 7], hue = (i) => CH.list[WALK.filter((k) => k !== ((me?.no || first) - 1) % 10 + 1)[((i % 9) + 9) % 9] - 1].color, item = (name, text) => { const e = el("span", { textContent: text }); return { name, html: e.innerHTML }; };
    const asked = (z, face = "calm") => { const i = ASKS.findIndex((a) => a[0] === z.q); return { n: me.no, ask: z.q, color: hue(i < 0 ? 0 : i), face }; }, count = (L, of = L.length) => L.map((c, i) => ({ id: i, no: `${i + 1}/${of}`, mark: `${i + 1} of ${of}`, ...c }));
    /* a pillar is one of the sixty cards. small ones in a row say which of them a text was read from */
    const mini = (n, on = true) => { const e = el("i", { className: "mini1" + (on ? " on" : "") }); e.style.setProperty("--c", CH.list[n - 1].color); e.innerHTML = Alive.flat(n, { color: "transparent" }); e.ariaHidden = "true"; return e; };
    const table = (P = me.pillars) => { const CH0 = Saju.cards({ pillars: P }), L = [[0, "Year"], [1, "Month"], [2, "Day"], [3, "Hour"]], e = el("div", { className: "born4" }); for (const [i, of] of L) { const q = P[i], quiet = q && Saju.quiet(CH0.find((c) => c.i === i).n); e.append(el("div", { className: i === 2 ? "me" : "" }, el("small", { textContent: of }), q ? el("b", { textContent: quiet ? "\u00a0" : q.letters, lang: "ko" }) : el("button", { type: "button", className: "ad", textContent: "Add", ariaLabel: "Add your birth time", onclick: () => to("time") }), el("span", { textContent: q ? q.element : "" }), el("span", { textContent: q ? q.animal : "" }))); } return e; };
    const five5 = (m) => { const e = el("div", { className: "five" }, ...Object.entries(m.counts).map(([k, v]) => { const d = el("div", { className: "k" + k }, el("p", {}, ...Array.from({ length: v }, () => el("i")), !v && el("i", { className: "no" })), el("span", { textContent: k })); d.ariaLabel = `${k}: ${v}`; return d; })); return e; };

    /* the headline and this line are one sentence: the nickname, the character, the day it comes from */
    const born = () => { const d = me.pillars[2], quiet = Saju.quiet(me.no); return `${/^[AEIOU]/.test(me.type) ? "an" : "a"} ${me.type}, born on ${quiet && /^[AEIOU]/.test(d.element) ? "an" : "a"} ${quiet ? `${d.element} ${d.animal}` : me.letters} day`; };
    const whois = () => el("div", { className: "whois" }, p(born()), me.note ? el("p", { className: "small" }, el("b", { textContent: me.letters, lang: "ko" }), me.note.slice(me.letters.length)) : p(me.line));
    /* one's own saju as one long read, from the four cards to the year that comes. every part says which card it was read from */
    const pic = (color, face, n = me.no) => { const e = el("div", { className: "pic" }); e.ariaHidden = "true"; e.innerHTML = Alive.flat(n, { color, face }).replace(/viewBox="[^"]*"/, 'viewBox="2 88 224 234"'); return e; };
    /* the subjects have a small sign each, in the same line as the characters */
    const SIGN = {
      2027: '<rect x="6" y="9" width="36" height="32" rx="7" fill="#fff"/><path d="M6 18h36"/><path d="M15 5v8M33 5v8"/><text x="24" y="35.5" text-anchor="middle">27</text>',
      love: '<path d="M24 41C10 32 5 25 5 17.500a9.500 9.500 0 0 1 19-3 9.500 9.500 0 0 1 19 3C43 25 38 32 24 41z" fill="#ff5f7e"/><path d="M13 14.500c-1.500.7-2.300 2-2.300 3.800" stroke="#fff"/>',
      money: '<circle cx="24" cy="24" r="18" fill="#fff07f"/><circle cx="24" cy="24" r="11.500" fill="none" stroke-width="2"/><path d="M19.500 19.500l2.200 9 2.300-7.500 2.300 7.500 2.200-9" stroke-width="2.200"/>',
      month: '<path d="M17 14v-3a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v3"/><rect x="5" y="14" width="38" height="26" rx="6" fill="#fff"/><path d="M5 25h38"/><rect x="20" y="22" width="8" height="7" rx="2" fill="#fff07f"/>',
      people: '<path d="M4 40c0-9 5-14 12.500-14S29 31 29 40z" fill="#fff"/><circle cx="16.500" cy="16.500" r="8" fill="#fff"/><path d="M22 40c0-8 4.500-12.500 11-12.500S44 32 44 40z" fill="#ff9fc0"/><circle cx="33" cy="19.500" r="7" fill="#ff9fc0"/>',
      year: '<path d="M9 21v16a4 4 0 0 0 4 4h22a4 4 0 0 0 4-4V21" fill="#fff"/><path d="M4 24L24 7l20 17" fill="none"/><path d="M19 41V31a5 5 0 0 1 10 0v10z" fill="#ff9b62"/>',
      hour: '<path d="M38 29.500A17 17 0 1 1 21 7a13.500 13.500 0 0 0 17 22.500z" fill="#fff07f"/><path d="M36 9v7M32.500 12.500h7"/>'
    }, sign = (id, face) => { const e = el("i"); if (id === "you") e.append(pic("transparent", face)); else { e.className = "sign"; e.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="#2c1f22" stroke-width="2.700" stroke-linecap="round" stroke-linejoin="round">${SIGN[id]}</svg>`; } return e; };
    /* one's own card and what the character says first, how today goes, and every subject to choose from: all on the first screen of the reading */
    const hero = (show) => {
      const c = Alive.front(me.no, true).e; c.classList.add("mini"); const T = E.today(me), L = Day.parts(me.element, T);
      const now = el("button", { type: "button", className: "now", onclick: () => to("today") }, el("b", { className: "score", textContent: T.score }), el("span", {}, el("small", { textContent: "Today" }), el("strong", { textContent: T.title.replace(/ today$/, "") })), el("span", { className: "lv" }, ...L.map((x) => el("span", {}, x.name, level(x.level)))));
      const all = el("nav", { className: "topics" }, ...PARTS.map(([name, id, face], i) => { const e = el("button", { type: "button", onclick: () => show(id) }, sign(id, face), el("b", { textContent: name })); e.style.setProperty("--c", i ? hue([0, 0, 1, 2, 4, 5, 3, 6][i]) : own()); return e; })); all.setAttribute("aria-label", "Parts of your saju");
      return [el("section", { className: "hero" }, el("div", { className: "stand" }, c), el("div", { className: "name" }, h2("You’re the " + me.nickname), p(born()))), el("p", { className: "hey" }, ...(me.note ? [el("b", { textContent: me.letters, lang: "ko" }), me.note.slice(me.letters.length)] : [me.line])), now, all];
    };
    /* where the own card stands when there are words under it, and those words: the sentence of the character, its strong side and the other one */
    const MINE = [168, .76];
    /* the link on a receipt, opened on a phone that knows no birthday yet: after the card comes the question they paid for */
    let came = false;
    /* on a low phone the words get closer, then a little smaller, until they end above the button */
    const snug = () => { const e = $(".story", st); if (!e) return; for (let k = 0; k < 5; k++) { e.dataset.snug = k; if (e.getBoundingClientRect().bottom <= st.getBoundingClientRect().top + 570 * u) break; } };
    function myCard() {
      const story = el("div", { className: "story" }, p(born(), "key"), p(me.line)), t = turn, more = () => { const L = [...(saga().find((e) => e.dataset.id === "you")?.querySelectorAll("h4") || [])].slice(0, 2).map((h) => h.nextElementSibling?.textContent).filter(Boolean); if (story.isConnected && L.length) { story.lastChild.remove(); story.append(...L.map((x) => p(x))); if (!calm) [...story.children].slice(1).forEach((e, i) => move(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: i * 80 })); snug(); } };
      setTimeout(() => { snug(); need().then((ok) => ok && me && more()); }, 0); return { lay: "own", line: story, go: came ? ["Ask my question", () => { came = false; to("ask"); }] : ["Read my saju", () => need().then((ok) => ok && to("me"))] };
    }
    /* everything on the three cards comes from the same old table of the five elements: number, hour and color. each element is strongest in one of the twelve double hours. food was here until 12/31 (Roy: something else instead) */
    const HOUR = { Green: ["5–7", "in the morning"], Red: ["11–1", "around noon"], Yellow: ["1–3", "in the afternoon"], White: ["5–7", "in the evening"], Navy: ["9–11", "at night"] };
    function lucky(T) {
      const W = 'fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"', svg = (x) => `<svg viewBox="0 0 96 84" aria-hidden="true">${x}</svg>`, [hour, when] = HOUR[T.wear.color], tone = WORN[T.wear.color] || T.wear.hex;
      const three = [["Number", `<path d="M38 12 30 72M66 12 58 72M20 30h60M16 54h60" ${W}/>`, "#fff083", `<strong>${T.wear.numbers.split(", ").join("<br>")}</strong>`, T.wear.numbers], ["Hour", `<circle cx="48" cy="42" r="33" ${W}/><path d="M48 22v21l14 9" ${W}/>`, "#ffb08a", `<strong class="hour3">${hour}</strong><small>${when}</small>`, `${hour} ${when}`], ["Color", `<path d="M48 8c14 18 24 28 24 42a24 24 0 0 1-48 0c0-14 10-24 24-42z" ${W}/>`, tone, `<b class="hue3">${T.wear.color}</b>`, T.wear.color]];
      return el("div", { className: "three3" }, ...three.map(([label, icon, color, front, said]) => { const b = el("button", { type: "button", className: "turn3", innerHTML: `<span class="leaf3"><span class="back3"><em>${label}</em>${svg(icon)}</span><span class="face3${T.wear.color === "Navy" && label === "Color" ? " pale" : ""}"><em>${label}</em>${front}</span></span>` }); b.style.setProperty("--c", color); b.setAttribute("aria-label", `Turn over your lucky ${label.toLowerCase()}`); b.onclick = () => { b.classList.add("open"); b.setAttribute("aria-label", `Your lucky ${label.toLowerCase()}: ${said}`); }; return b; }));
    }
    /* seven days as one line: two behind, today, four ahead. the engine counts every one of them */
    function week() {
      const D = range(-2, 4).map((k) => { const d = new Date(); d.setDate(d.getDate() + k); return { k, v: E.today(me, d).score, t: k ? d.toLocaleDateString("en-US", { weekday: "short" }) : "Today" }; }), V7 = D.map((x) => x.v), lo = Math.min(...V7), hi = Math.max(...V7), X = (i) => 18 + i * 51.6, Y = (v) => 84 - (v - lo) / Math.max(12, hi - lo) * 62, P7 = D.map((x, i) => [X(i), Y(x.v)]);
      const path = P7.reduce((a, [x, y], i) => a + (i ? ` C${(P7[i - 1][0] + 25).toFixed(1)} ${P7[i - 1][1].toFixed(1)} ${(x - 25).toFixed(1)} ${y.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}` : `M${x} ${y.toFixed(1)}`), ""), [a, b] = P7[2], e = el("div", { className: "graph" });
      e.innerHTML = `<svg viewBox="0 0 346 126" role="img" aria-label="${D.map((x) => `${x.t} ${x.v}`).join(", ")}"><path d="${path}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M${a} ${(b + 14).toFixed(1)}V102" stroke="#fff" stroke-width="1.5" opacity=".45"/><circle cx="${a}" cy="${b.toFixed(1)}" r="9" fill="#fff"/>${D.map((x, i) => `<text x="${X(i).toFixed(1)}" y="121" text-anchor="middle" class="${x.k ? "" : "on"}">${x.t}</text>`).join("")}</svg>`; return e;
    }
    /* the same picture for the chart as for the day: one big word, one line, five circles. a bigger circle is more of that element. everything there is to read follows as plain text */
    function orbs() {
      const L = ["Wood", "Fire", "Earth", "Metal", "Water"], R = [10, 16, 23, 28, 32, 34], e = el("div", { className: "graph orbs" });
      e.innerHTML = `<svg viewBox="0 0 346 104" role="img" aria-label="${L.map((x) => `${x} ${me.counts[x]}`).join(", ")}">${L.map((x, i) => { const n = me.counts[x], X = 35 + i * 69, r = R[Math.min(n, 5)]; return `<circle cx="${X}" cy="36" r="${r}" ${n ? 'fill="#fff"' : 'fill="none" stroke="#fff" stroke-width="2.5"'}/>${n ? `<text class="n5" x="${X}" y="${36 + 5.5 + n * .8}" text-anchor="middle" style="font-size:${15 + n * 2.4}px">${n}</text>` : ""}<text x="${X}" y="98" text-anchor="middle" class="${x === me.element ? "on" : ""}">${x}</text>`; }).join("")}</svg>`; return e;
    }
    /* only when the birth details leave something open that changes what we say: why, and what could change. it stands under the element it is about. worked out by the engine: { why, could: [{ name, now, or }], fix } */
    /* of what could change, only what this screen talks about. the rest stands with the reading it belongs to */
    const unsure5 = () => { const x = E.unsure?.(me), L = (x?.could || []).filter((c) => !/battery|force/i.test(c.name)); return x && (L.length || me.half) ? el("div", { className: "open5" }, p(x.why), ...L.map((c) => el("div", {}, el("span", { textContent: c.name }), el("b", { textContent: `${c.now} now` }), el("span", { textContent: `It could be ${c.or}` }))), x.fix && el("button", { type: "button", className: "fix5", textContent: "Add my birth time", onclick: () => to("home", { known: 1 }) })) : ""; };
    function saju5() {
      const sum = Saju.sum(me), D = Pillars.more(me), B = Pillars.bring(me), N = Pillars.needs(me), much = me.counts[me.needs], h = (t) => el("h4", { textContent: t });
      const read = [[me.about.title, me.about.text, Saju.why.day(me)], ["With friends", Pillars.friends(me)], ["What people get wrong", D[0]], ["What you need from others", D[1]], ["A good day for you", D[2]], ["On a bad day", Pillars.bad(me)], [`${much > 2 ? "You run on" : "You could use more"} ${me.needs}`, N[0], N[1], unsure5()], ["At home", B[0]], ["At work", B[1]]];
      return el("section", { className: "saju5" }, el("div", { className: "day5" }, el("p", { className: "date5", textContent: "You were born on a day of" }), el("b", { className: "word5", textContent: me.element }), h2(sum.title)), orbs(), p([sum.text, sum.none].filter(Boolean).join(". "), "say5"), el("div", { className: "read5" }, ...read.flatMap(([t, ...L]) => [h(t), ...L.filter(Boolean).map((x) => x.nodeType ? x : p(x))])));
    }
    /* the eight subjects: a card of its own for each, and everything there is to read about it */
    function subjects() {
      const T = E.today(me), all = saga(), of = (id) => all.find((e) => e.dataset.id === id), words = (id, withTitle) => { const e = of(id); return e ? [...(withTitle ? [h3(e.querySelector(".band p").textContent)] : []), ...[...e.querySelectorAll(".say")].flatMap((d) => [...d.children]).filter((k) => withTitle || k.tagName !== "H3")] : []; }, head = (id) => halves(of(id).querySelector("h3").textContent);
      const S = (id, name, face, i, ...rest) => ({ id, name, face, color: hue(i), head: head(id), tale: () => [...words(id), ...rest.flatMap((r) => words(r, true))] }), h = (textContent) => el("h4", { textContent });
      return [{ id: "you", name: "Me", head: ["You’re the", me.nickname], tale: () => [p(born(), "key"), p(me.line), ...words("you", true).slice(1), ...words("need", true), ...words("rare", true), ...words("chart", true)] },
        { id: "today", name: "Today", face: Day.brief(me.no, T.day.no).face, color: hue(4), head: halves(T.title), tale: () => [p(T.date, "key"), p(`${T.tip}. ${T.why}`), ...Day.parts(me.element, T).flatMap((x) => [h(x.name), p(x.text)]), h("Lucky"), p(`${T.wear.color}, ${T.wear.numbers}, and the ${T.wear.direction.toLowerCase()}`), ...(E.goodDays ? [h("Your next good days"), ...E.goodDays(me, 3).filter((g) => !g.today).map((g) => p(`${g.date}, good for ${g.goodFor}`))] : [])] },
        S("2027", "2027", "fist", 0), S("love", "Love", "heart", 1), S("money", "Money", "wow", 2), S("month", "Work", "calm", 5), S("people", "People", "wave", 3), S("year", "Family", "hush", 6, "hour")];
    }
    /* what the character keeps closed: a question of the subject. the first cards of it are free, all of it takes Bok */
    const LOCK = { you: 10, 2027: 11, love: 1, money: 2, month: 4, people: 5 }, lock = (id) => LOCK[id] == null ? null : el("button", { type: "button", className: "lock", onclick: () => advance({ q: ASKS[LOCK[id]][0] }) }, el("i", { className: "locked", innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10V7.5a5 5 0 0 1 10 0V10" fill="none" stroke="currentColor" stroke-width="2.6"/><rect x="4" y="10" width="16" height="11" rx="3" fill="currentColor"/></svg>' }), el("span", {}, el("b", { textContent: ASKS[LOCK[id]][0] }), el("small", {}, "Start free, open it all with ", BY_BOK && coin(), cost())));
    /* the way to everything else stays at the bottom while they read */
    const docked = (at, show) => { const L = [["My saju", "me", () => at === "me" ? (sheet.scrollTop > 320 * u && sheet.scrollTo({ top: 260 * u, behavior: "auto" }), sheet.scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" })) : toCard()], ["Today", "today", () => at === "today" || to("today")], ["2027", "2027", () => at === "me" ? show("2027") : toYear()], ["You two", "pair", () => to("pair")], ["Ask", "ask", () => to("ask")]], e = el("nav", { className: "docked" }, ...L.map(([t, v, f]) => el("button", { type: "button", textContent: t, ariaCurrent: v === at ? "page" : null, onclick: f }))); e.setAttribute("aria-label", "Everything here"); return e; }, toYear = () => { const i = where("me"); if (i < 0) instead("me", { part: "2027" }); else { trail[i].part = "2027"; root(() => show(-1)); } };
    function saga() {
      const sum = Saju.sum(me), N = Pillars.needs(me), [a, b] = /^(.+?[.!?])\s+(.+)$/.exec(me.fallsFor)?.slice(1) || [me.fallsFor, ""], M = Pillars.match(me), W = Pillars.money(me), Y = Pillars.in27(me), G = Pillars.long27(me), D = Pillars.more(me), L3 = Pillars.love(me), B = Pillars.bring(me), pairs = (names, texts) => names.flatMap((x, k) => [h(x), t(texts[k])]);
      const t = (text) => text && p(text), h = (textContent) => el("h4", { textContent });
      /* the texts begin with "Its element": here is what "it" is */
      const pillar = (i, r) => { const of = ["year", "month", "day", "hour"][i]; return [h3(r.title), t(r.text.replace(/^Its element is/, `The ${of} you were born is`)), h(r.under.replace(/ under it$/, ` in your ${of}`)), t(r.more)]; };
      /* each part opens with a band of its own colour: what it is about, and one's own character, always the same one */
      const key = (text) => { const e = t(text); if (e) e.className = "key"; return e; };
      /* the character stands on the wall and says it: first the one thing, in the colour of the part, then the rest bit by bit */
      const part = (id, color, label, face, ...kids) => { const L = kids.filter(Boolean), says = [[]]; for (const k of L) { const at = says[says.length - 1]; if (k.tagName === "H4" || (says.length === 1 && at.length && !["H3"].includes(k.tagName) && k.className !== "key") || (says.length === 2 && at.length > 1)) says.push([k]); else at.push(k); }
        const e = el("section", { className: "sec long" }, el("header", { className: "band" }, el("p", { textContent: label }), pic("transparent", face)), ...says.map((x, n) => el("div", { className: n ? "say" : "say first" }, ...x)), ...[lock(id)].filter(Boolean)); e.dataset.id = id; e.style.setProperty("--c", color); return e; };
      return [
        part("you", own(), "Your saju", "wave", h3(sum.title), key(me.about.title), t(me.about.text), t(Saju.why.day(me)), h("Your strong side"), t(Pillars.day(me)[0]), h("The other side"), t(Pillars.day(me)[1]), h("With friends"), t(Pillars.friends(me)), h("On a bad day"), t(Pillars.bad(me)), ...pairs(["What people get wrong", "What you need from others", "A good day for you"], D)),
        part("2027", hue(0), "2027", "fist", h3("Your year of the Fire Goat"), key(me.year), t(G.all), t(Saju.why.goat(me)), ...["Love", "Money", "Work"].flatMap((k, i) => [h(k), t(`${Y[i]}. ${G.add[i]}`)]), h("The best of it"), t(G.best), h("What to watch"), t(G.watch), h("Your way through it"), t(Pillars.with27(me))),
        part("love", hue(1), "Love", "heart", h3(me.inLove.title), key(me.inLove.text), t(Saju.why.love(me)), h("Your type"), t(a.replace(/\.$/, "")), t(b + Pillars.notice(me)), t(Saju.why.need(me)), ...pairs(["What makes you stay", "What drives you off", "A good evening for two"], L3)),
        part("money", hue(2), "Money", "wow", h3(W.title), t(W.text), ...pairs(["How it comes in", "How it goes out", "What to do with it"], [W.earn, W.spend, W.hold])),
        part("month", hue(4), "Work", "fist", ...pillar(1, Pillars.month(me)), ...pairs(["A good place for you", "What wears you out", "One thing to try"], Pillars.extra(me, 1))),
        part("people", hue(5), "People", "heart", h3(M.title), t(M.text), t(Pillars.couple(me)), t(M.with), h("The difficult one"), t(M.over), t(Pillars.clash(me)), h("Your other half"), t(M.half), el("button", { type: "button", className: "add", textContent: "Check the two of you", onclick: () => to("pair") })),
        part("year", hue(3), "Family", "calm", ...pillar(0, Pillars.year(me)), ...pairs(["What you took from it", "Where it still shows"], Pillars.extra(me, 0))),
        me.pillars[3] ? part("hour", hue(6), "Later", "calm", ...pillar(3, Pillars.hour(me)), ...pairs(["Later in life", "What to do now"], Pillars.extra(me, 3))) : part("hour", hue(6), "Later", "shh", h3("This part needs your birth time"), t("The hour you were born stands for later in life, and for what you keep to yourself"), el("button", { type: "button", className: "add", textContent: "Add your birth time", onclick: () => to("time") })),
        part("need", hue(7), "What helps you", "calm", h3(`Your chart ${me.counts[me.needs] > 2 ? "runs on" : "asks for"} ${me.needs}`), t(`${me.counts[me.needs] > 2 ? "You have plenty of it, and you do best when you lean into it" : me.counts[me.needs] > 1 ? "You have some already, and your chart still leans on it" : "It’s the element that brings the others into balance"}. ${N[0]}`), ...pairs(["At home", "At work", "On a heavy day"], B)),
        me.foil && part("rare", hue(4), "One of a few", "wow", h3(`${me.foil.title}, one birthday in ${me.foil.oneIn}`), t(me.foil.text.replace(/\.$/, ""))),
        part("chart", "#f4f1ff", "How it works", "hush", h3("It starts with the day you were born"), t(`Korea’s old calendar gives every day one of sixty names. Yours is the ${me.type}, so that’s your card. The year, the month and the hour fill in the rest`), table(), t(sum.none ? `${sum.text}. ${sum.none}` : sum.text), h("Your five elements"), ...Pillars.five(me).map((x) => { const d = el("div", { className: "el k" + x.element }, el("b", {}, x.element, el("span", { className: "dots" }, ...Array.from({ length: x.n }, () => el("i")))), p(x.text), ...(x.role ? [p(x.role)] : [])); return d; }))
      ].filter(Boolean);
    }
    /* the free answer: the first cards lie face up, the others show what they are about */
    function free(f, z) {
      const N = f.parts, no = (n) => ({ id: n, no: `${n}/${N}`, mark: `Card ${n} of ${N}` }), shut = (x, i) => ({ ...no(x.n), group: x.group, label: x.label, title: x.title, kind: "shut", color: hue(i), face: "shh" }), rest = f.titles.filter((x) => !x.free), r = f.hidden.rows;
      /* how to meet somebody safely stands before everything else on the first card, also on the smallest phone */
      const reads5 = f.reads && f.near.length && { node: el("p", { className: "how" }, `We read this as a question about ${f.reads}. `, el("button", { type: "button", className: "in", textContent: "Not quite?", onclick: () => { E.hit("not-quite"); to("near", { z, near: f.near }); } })) }, meet5 = f.first === true;
      return [{ ...no(1), cut: true, group: "Your question", label: "Your answer", pre: [quote(f.q), f.safety && help()].filter(Boolean), title: f.head, blocks: [!meet5 && reads5, /* they have a reading much like this one: said before the price, not after it */ f.near_note && { node: el("p", { className: "how" }, f.near_note + ". ", f.again && el("button", { type: "button", className: "in", textContent: f.again.label, onclick: () => advance(f.again.ask) })) }, ...f.lines.filter((x) => x !== f.near_note).flatMap((text, i) => [{ t: "p", text }, !i && meet5 && reads5]), f.they && { t: "how", text: f.they }].filter(Boolean), color: own(), face: "wave" },
        f.week && { id: "week", label: "Do this", mark: "This week", list: "This week", group: "Your question", kind: "do", title: "", blocks: [{ t: "big", text: f.week }], color: "#ffffff", face: "fist" },
        { ...shut(rest[0], 0), title: r[0].name, blocks: [{ t: "dots" }, f.when && { t: "p", text: f.when }].filter(Boolean) }, { ...no(f.you.n), group: "Who you are", label: f.you.label, title: f.you.title, blocks: f.you.lines.map((text) => ({ t: "p", text })), color: own(), face: "heart" }, ...rest.slice(1).map((x, i) => shut(x, i + 1))].filter(Boolean);
    }
    /* everything that was paid for. the month they were waiting for comes first, as big as it goes */
    const MOOD = { Love: "heart", 2027: "wow", "A calendar echo": "calm", "The hard truth": "hush", "The good news": "wow", "Your road": "calm", "To keep": "wave", "For you": "heart", "Your chart, up close": "calm" };
    function paid(d, z) {
      const N = d.parts, no = (n) => ({ id: n, no: `${n}/${N}`, mark: `Card ${n} of ${N}` }), [a, b, w] = d.rows, L = []; let k = 0;
      L.push({ id: "month", label: "Your answer", mark: "Your answer", list: a.name, group: d.groups[0].name, title: a.name, blocks: [{ t: "hero", text: a.value }, b && { t: "list", items: [item(b.name, b.value)] }].filter(Boolean), color: hue(k++), face: "wow" }, { ...no(1), group: d.groups[0].name, label: "Your answer", pre: [quote(d.q), typed(z) && help()], title: d.head, blocks: [...d.lines.map((text) => ({ t: "p", text })), d.they && { t: "how", text: d.they }].filter(Boolean), color: own(), face: "wave" });
      if (w) L.push({ id: "week", label: "Do this", mark: w.name, list: w.name, group: d.groups[0].name, kind: "do", title: "", blocks: [{ t: "big", text: w.value }], color: "#ffffff", face: "fist" });
      for (const g of d.groups) for (const x of g.parts) L.push({ ...no(x.n), group: g.name, label: x.label, title: x.title, blocks: x.blocks, color: x.n === 17 ? own() : hue(k++), face: MOOD[x.label] || ["calm", "wow", "hush", "heart", "fist"][k % 5] });
      L.push({ id: "facts", label: "The facts we used", mark: "The facts", list: "What we read this from", group: "To keep", title: "What we read this from", blocks: [{ t: "list", items: d.facts.map((x) => item(x.name, x.value + (x.small ? ". " + x.small : ""))) }, { t: "how", text: `Written on ${d.written}` }], color: hue(k++), face: "calm" }, { id: "keep", label: "To keep", mark: "The last card", list: "How to keep this reading", group: "To keep", title: "Save a copy", blocks: [{ t: "p", text: E.price.keep }], color: "#ffffff", face: "wave" });
      return L;
    }
    /* the same cards as a book: a cover, the answer, what it was read from, the contents, and a chapter for each subject. colour belongs to the chapters, the words stand on white */
    function book(d, z, show) {
      const [a, b, w] = d.rows;
      const text = (blocks) => { const e = el("div", { className: "text" }); for (const x of blocks) { if (x.t === "do") { const box = el("div", { className: "todo" }, el("b", { textContent: "Do this" }), ...Deck.put({ ...x, t: "p" })); e.append(box); } else e.append(...Deck.put(x)); } return e; };
      const chapters = d.groups.map((g, i) => ({ ...g, i, color: i ? hue(i) : own(), first: i ? g.parts[0].n : 1, last: g.parts[g.parts.length - 1].n, face: ["wave", "fist", "heart", "calm", "wow", "calm", "wave"][i % 7] }));
      const part = (n, title, blocks, label) => el("section", { className: "sec leaf2" }, el("div", { className: "num" }, el("b", { textContent: n }), label && el("span", { textContent: label })), h3(title), text(blocks)), range = (c) => c.first === c.last ? `Card ${c.first}` : `Cards ${c.first} to ${c.last}`;
      const cover = el("section", { className: "cover" }, el("div", { className: "top" }, el("span", { textContent: "Your saju reading" }), el("span", { textContent: d.written })), h2(`“${d.q}”`), el("p", { className: "for", textContent: `For the ${me.nickname}, ${/^[AEIOU]/.test(me.type) ? "an" : "a"} ${me.type}` }), pic(own(), "wave")); cover.style.setProperty("--c", own()); if (d.q.length > 46) cover.classList.add("much"); if (d.q.length > 92) cover.classList.add("most");
      const short = el("section", { className: "sec short" }, h3("The short answer"), el("dl", {}, ...[a, b, w].filter(Boolean).flatMap((x) => [el("dt", { textContent: x.name }), el("dd", { textContent: x.value })])));
      const basis = el("section", { className: "sec basis" }, h3("What we read this from"), table(), el("dl", {}, ...d.facts.flatMap((x) => [el("dt", { textContent: x.name }), el("dd", {}, el("b", { textContent: x.value }), x.small || "")])));
      const list = el("nav", { className: "toc" }, h2("Contents"), ...chapters.flatMap((c) => { const e = el("button", { type: "button", onclick: () => show("c" + c.i) }, el("i"), el("b", { textContent: c.name }), el("span", { textContent: c.first === c.last ? `${c.first}` : `${c.first} to ${c.last}` })); e.style.setProperty("--c", c.color); return c.i > 1 ? [e] : [el("p", { textContent: c.i ? "What your birthday adds to it" : "Your answer, for this question only" }), e]; })); list.dataset.id = "toc";
      return [cover, short, basis, list, ...chapters.flatMap((c) => { const o = el("header", { className: "chap" }, el("div", {}, el("p", { textContent: range(c) }), h2(c.name)), pic(c.color, c.face)); o.style.setProperty("--c", c.color); o.dataset.id = "c" + c.i; const L = [...(c.i ? [] : [part(1, d.head, [...d.lines.map((x) => ({ t: "p", text: x })), d.they && { t: "how", text: d.they }, typed(z) && { node: help() }].filter(Boolean))]), ...c.parts.map((x) => part(x.n, x.title === `“${d.q}”` ? "Your question, month by month" : x.title, x.blocks, x.label !== c.name && x.label))]; for (const e of L) e.style.setProperty("--c", c.color); return [o, ...(c.note ? [p(c.note, "little note5")] : []), ...L, el("button", { type: "button", className: "again", textContent: "Back to the contents", onclick: () => show("toc") })]; })];
    }
    /* three of the closed cards, side by side */
    const fan = (L, face = "shh") => el("div", { className: "fan" }, ...[[1, .56, -78, 26, -9], [2, .56, 78, 26, 9], [0, .64, 0, 0, 0]].filter(([i]) => L[i]).map(([i, k, x, y, tip]) => { const e = el("div", { className: "mini" }, Alive.front({ n: me.no, ask: L[i], color: hue(i), face }).e); e.style.setProperty("--k", k); e.style.transform = `translate(-50%,0) translate(calc(${x} * var(--v)),calc(${y} * var(--v))) rotate(${tip}deg)`; return e; }));
    /* everything is opened with Bok, and only Bok costs money. the numbers stand here and nowhere else */
    const code5 = (t) => el("p", { className: "code5" }, el("b", { textContent: `Your code worked. You have ${amount(left5())}${BY_BOK ? "" : " left"}` }), t);
    /* the one switch: true sells Bok, false sells readings in dollars the way the site did before. same products, same codes, same ledger */
    const BY_BOK = false, amount = (n) => BY_BOK ? `${n * BOK.reading} Bok` : `${n} reading${n === 1 ? "" : "s"}`, cost = () => BY_BOK ? `${BOK.reading} Bok` : E.price?.one.price || "$1.99", left5 = () => E.left?.() || 0;
    const BOK = { reading: 20, bonus: 20 }, bok = () => (E.left?.() || 0) * BOK.reading, coin = () => { const e = el("i", { className: "coin", textContent: "복", lang: "ko" }); e.ariaHidden = "true"; return e; };
    /* what the white button under an answer says */
    const V0 = (s) => [!BY_BOK && left5() ? `Open it, ${amount(left5())} left` : `Open all ${s.f.parts} cards · ${cost()}`, () => left5() ? opened(s.z) : to("till", { z: s.z, f: s.f })];
    /* words of their own: the line of help stands right under them, on the free answer (there the engine says so) and on the one that was paid for */
    const typed = (z) => !z.given && !ASKS.some((a) => a[0] === z.q);

    /* a pile, the white button under it, and the box that leads through it */
    function leaf(s, dir, how, { tag, cards, set: lead }) {
      const mid = el("button", { type: "button", className: "mid", onclick: () => to("all") }), step = (c, t, n) => { const e = el("button", { type: "button", className: c, onclick: () => pile.by(n) }); e.setAttribute("aria-label", t); return e; }, foot = el("div", { className: "steps" }, step("prev", "The card before", -1), mid, step("next", "The next card", 1)), tell = (x) => { mid.textContent = x.c.mark || ""; }; mid.setAttribute("aria-live", "polite");
      V = { turned: (i, x) => tell(x), before: back, ...lead, leave() { s.at = pile.at; lead?.leave?.(); } }; box.classList.add("mine"); fly.straight(true); fly.stand(211, 1); wear({ head: "", foot, ...V.wear });
      const set = () => { pile.set(cards(), s.at || 0, tag); }; if (pile.tag === tag && centre === "pile") { moving = false; pile.alone(false); if (s.card != null) pile.open(s.card); if (pile.front) tell(pile.front); s.card = null; return; }
      const done = (ok) => { if (ok !== false && s.card != null) { pile.open(s.card); s.card = null; } }; if (how === "over" && centre === "card") over(set).then(done); else if (how === "arrive") arrive(set).then(done); else { place(set, true); done(); }
    }
    /* the small card in the middle, with something on it, and what a finger does there */
    function stage(face, hand = {}, isOwn, at = [211, 1]) { fly.straight(true); fly.stand(...at); box.classList.add("mine"); wall.sleep(false); if (calm) fly.settle(); V = { tap: () => card.hop(), flick: (d) => card.throw(d), ...hand }; return small(face, isOwn); }

    /* ---------- the screens ---------- */
    const VIEW = {
      home(s, dir) {
        /* the hour and the city belong to one person: where this phone knows them, they stand there only next to that person's day */
        film?.stop(); film = null; const had = s.known && me?.born, extra = (date) => s.extra || (had && (had.time || had.city) && had.date === date ? had : {});
        const born = birthday({ note: FREE, more: { now: extra, open: (date, city) => to("time", { of: s, had: extra(date), city }) } }); if (s.vals) born.put(s.vals); else if (had) born.set(had.date); box.classList.remove("mine"); box.classList.add("high"); fly.straight(false); fly.stand(...HIGH); if (calm) fly.settle(); wall.sleep(false); if (duo) alone(HIGH);
        V = { idle: () => born.still(), change: () => swap(), tapWall: (x) => swap(x), tap: () => card.hop(), flick: (d) => card.throw(d), leave: () => { s.vals = born.now(); } };
        wear({ lay: "in more", head: ["Your birthday", "has a character"], box: born.e, go: ["Meet my character", () => { const d = born.read(); if (!d) return; const x = extra(iso(d)); s.known = 1; s.vals = born.now(); meet(d, { time: x.time, tz: x.tz, lon: x.lon, city: x.city, who: had && had.date === iso(d) ? had.who : "" }); }], note: FREE }); if (dir) swap();
      },

      /* the character, and next to it the day, the year, the two of you, a question */
      /* the card alone: what it's called and what it says about you, and one button */
      mine() { box.classList.add("mine"); box.classList.remove("high"); fly.straight(true); fly.stand(...MINE); if (calm) fly.settle(); wall.sleep(false); if (duo) alone(MINE); V = { tap: () => card.hop(), flick: (d) => card.throw(d) }; small(me.no, true); wear({ head: ["You’re the", me.nickname], ...myCard() }); },
      /* after the card everything is one page to scroll: today, my saju, 2027, the two of you, a question. the card stays on its wall and the page comes up over it */
      me(s, dir) {
        const T = E.today(me), n = el("b", { textContent: T.score }); n.setAttribute("aria-label", `${T.score} out of 100`);
        lay(el("div", { className: "day5" }, el("p", { className: "date5", textContent: T.date }), n, h2(T.title)), week(), h3("Lucky today"), lucky(T), p("Tap a card to turn it over", "tip5"), saju5(),
          /* the page ends somewhere: a question, or a friend */
          el("section", { className: "ask5" }, h2("What do you want to know?"), p("Every answer starts free"), el("div", { className: "pair2" }, white("Ask a question", () => to("ask")), passOn())));
        if (dir < 1 && s.y) sheet.scrollTop = s.y; V.leave = () => { s.y = sheet.scrollTop; }; if (dir > 0) { E.hit("today"); if (!calm) { const t = turn, a = performance.now(), f = (now) => { const k = Math.min(1, (now - a) / 900); if (t !== turn) return; n.textContent = Math.round(T.score * (1 - (1 - k) ** 3)); if (k < 1) requestAnimationFrame(f); }; f(a); } }
      },
      /* a subject: its card stays where it is, on the wall, and the words come up over it */
      part(s, dir) {
        const L = subjects(), k = Math.max(0, L.findIndex((x) => x.id === s.id)), x = L[k], n = L[(k + 1) % L.length]; box.classList.add("mine"); box.classList.remove("high"); fly.straight(true); fly.stand(188, .92); if (calm) fly.settle(); if (duo) alone([188, .92]); small(x.face ? { n: me.no, ask: x.name, color: x.color, face: x.face } : me.no, !x.face);
        const q = LOCK[x.id] ?? LOCK.you, on = () => { const i = where("me"); if (i >= 0) trail[i].i = (k + 1) % L.length; instead("part", { id: n.id }); };
        lay(el("div", { className: "tale" }, h2(x.head.join(" ")), ...x.tale(), el("section", { className: "more1" }, h2(ASKS[q][0]), p(`The answer is free to start. All of it takes ${cost()}`), white("Ask this one", () => advance({ q: ASKS[q][0] })), el("button", { type: "button", className: "second", textContent: `Next: ${n.name}`, onclick: on })))); sheet.classList.add("over"); st.classList.add("telling"); box.classList.add("mine"); if (dir < 1 && s.y) sheet.scrollTop = s.y; V.leave = () => { s.y = sheet.scrollTop; };
      },

      /* one question on a card. they turn over by themselves until somebody touches them */
      ask(s, dir) {
        let i = s.i || 0, wild = s.i == null, n = 0; const L = ASKS.map(([ask, face], k) => ({ n: me.no, ask, color: hue(k), face })), turnTo = async (k) => { i = s.i = (k + L.length) % L.length; const m = turn; moving = true; still = 0; say("", SWIPE); if (await card.flip(L[i]) && m === turn) { moving = false; card.wake(.8, false); } }, choose = () => advance({ q: L[i].ask });
        stage(L[i], { pause: 3.4, idle: () => wild, change: () => { if (++n >= L.length) wild = false; turnTo(i + 1); }, tap: () => { wild = false; s.i = i; choose(); }, flick: (d) => { wild = false; turnTo(i + (d < 0 ? 1 : -1)); } });
        wear({ head: ["What do you", "want to know?"], line: SWIPE, go: ["Ask this one", () => { s.i = i; choose(); }], too: ["Write my own", () => to("write")] }); E.load("inyeon-read.js?v=5491588c");
      },
      /* a blank card, and their own words on it */
      write(s) {
        const field = el("textarea", { maxLength: 140, rows: 5, placeholder: "Will he text me back?", value: s.q || "", autocapitalize: "sentences", spellcheck: true }); field.setAttribute("aria-label", "Your question"); field.setAttribute("enterkeyhint", "go"); const n = p("", "n"); n.setAttribute("role", "status");
        const size = () => { field.style.fontSize = `calc(${field.value.length > 92 ? 21 : field.value.length > 52 ? 25 : 30} * var(--v))`; }, done = () => { const q = field.value.trim(); if (!q) { say("Type your question first"); field.focus({ preventScroll: true }); return; } s.q = q; field.blur(); advance({ q }); };
        /* while the keyboard is up, the white button stands right above it and the card ends right above the button */
        const see = window.visualViewport, lift = () => { const on = document.activeElement === field && touch, r = st.getBoundingClientRect(), end = see && see.height < innerHeight - 90 ? see.offsetTop + see.height - 10 : r.top + 384 * u, y = on ? Math.min(0, Math.max(end, r.top + 300 * u) - (r.top + 590 * u)) : 0; go.style.translate = y ? `0 ${y}px` : ""; pileE.classList.toggle("typing", !!y); pileE.style.setProperty("--tall", 536 * u + y - 52 * u + "px"); };
        field.addEventListener("input", () => { size(); say(field.value.length > 110 ? `${140 - field.value.length} letters left` : ""); }); field.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) { e.preventDefault(); done(); } }); field.addEventListener("focus", lift); field.addEventListener("blur", () => setTimeout(lift, 60)); see?.addEventListener("resize", lift);
        box.classList.add("mine"); wear({ head: "", go: ["Ask it", done], too: ["Back to the cards", back] }); size(); place(() => pile.set([{ color: own(), label: "Your question", kind: "blank", blocks: [{ node: el("div", {}, field, n) }], face: "calm" }], 0, "blank"), true); V = { leave: () => { s.q = field.value.trim(); see?.removeEventListener("resize", lift); go.style.translate = ""; pileE.classList.remove("typing"); } }; field.focus({ preventScroll: true });
      },

      /* one small question back: two or three words to tap */
      pick({ a, z }) { stage(asked(z, "hush")); wear({ head: a.title, line: a.lede, grid: a.choices.map((c) => [c.label, () => { if (a.key === "who") who = c.v; if (a.key === "who" && c.v !== "x") { me = E.born({ ...me.born, who: c.v }); E.store(me); } advance({ ...z, [a.key]: c.v }); }]) }); },
      theirs(s) { const { a, z } = s, born = birthday({ other: true, note: a.lede }); stage(asked(z, "wow")); fly.stand(218, 1); if (z.tb) born.set(z.tb); wear({ lay: "in", head: a.title, box: born.e, go: ["Read both charts", () => { const d = born.read(); if (d) { s.z = { ...z, tb: iso(d) }; advance(s.z); } }], note: a.lede, link: [a.skip, () => advance({ ...z, tb: "" })] }); },
      /* words that cannot be read, or that sound heavy: no card, no character, no price. only the words, the line of help and what to tap */
      /* the code was good and yet no reading opened: say so, or it looks as if the money were gone */
      choose({ a, z, worked, safe }) { const L = a.offers ? a.offers.map((o) => [o.label, () => advance(o.ask)]) : a.choices.map((c) => [c.label, () => advance({ ...z, [a.key]: c.v })]), list5 = rows(...L.map(line)); /* seven or more go in two columns, so that the last one is seen too */ list5.classList.toggle("two5", L.length > 6); lay(worked && code5("One quick question first"), quote(z.q), help(safe), h2(a.title), /* 911 once is enough */ a.lede && !(/911/.test(a.lede) && /911/.test(safe?.line)) && p(a.lede), list5, again(a.write || "Ask something else", () => to("ask"))); /* nothing to pay here, so no balance either */ if (a.offers?.some((o) => o.ask?.free)) $(".purse", sheet)?.replaceWith(el("span")); },
      words({ a, z, worked }) { const how = a.kind === "isai"; if (how) a = { ...a, title: "It goes by the rules of saju", html: ["<p>Your chart is worked out on this phone, and the texts for it were written beforehand. Nobody is typing back, and your question isn’t sent anywhere. Our terms say how the texts are made.</p>"] }; lay(a.safety && quote(z.q), a.safety && help(), h2(a.title), ...[].concat(a.html).map((x) => said("div", "said", x)), a.again && p(a.again, "said"), rows(how && line(["Read our terms", () => to("terms")]), ["code", "mycode"].includes(a.kind) && line(["I have a code", () => to("code", {})]), a.offer && line([a.offer.label, () => a.offer.page ? to("me") : advance(a.offer.ask)]), line(["Ask something else", () => to("ask")]), a.mine && line([a.mine, () => advance({ ...z, mine: 1 })])), worked && code5("It’s still yours, for any other question"), /* never counted: which page somebody saw is theirs */ a.next === "other" && a.exit && again(a.exit.label, () => advance(a.exit.ask))); },
      near({ z, near }) { lay(quote(z.q), h2("What’s it really about?"), rows(...near.map((n) => line([n.label, () => advance(n.ask)]))), again("Ask something else", () => to("ask"))); },

      /* the answer comes out of the wall: a pile with the first cards face up */
      answer(s, dir) {
        const f = s.f ||= E.free(me, s.z); if (f.next !== "free") { step(s.z, f, true); return; } if (E.read(me, s.z)) { instead("reading", { z: s.z }); return; } if (dir > 0) E.hit("answer");
        leaf(s, dir, dir > 0 ? "arrive" : "", { tag: "free " + f.id + (s.z.top || ""), cards: () => free(f, s.z), set: { wear: { go: V0(s), share: true } } });
      },
      all() {
        const L = pile.cards, under = trail[here - 1], open = (i) => { under.card = i; back(); }; if (!L.length) { back(); return; } const kids = [];
        const free = under.v === "answer", names = [...new Set(L.map((c) => c.group || ""))];
        for (const g of names) kids.push(g && h3(g), rows(...L.map((c, i) => (c.group || "") === g && Object.assign(line([c.list || c.title || c.label, () => open(i), free && c.kind !== "shut" ? "Open" : ""]), { className: "too" + (c.kind === "shut" ? " closed" : "") })).filter(Boolean)));
        lay(h2(free ? `All ${under.f.parts} cards` : "All cards"), ...kids, free && white(...V0(under)));
      },

      /* ---------- the till: what one gets, two ways to pay, one button ---------- */
      till(s, dir) {
        /* a reading that is theirs already is opened, never sold again */
        if (E.read(me, s.z)) { instead("reading", { z: s.z }); return; }
        const z = s.z, f = s.f || E.free(me, z); /* asked again for somebody else: there may be a small question first */ if (f.next !== "free") { step(z, f, true, s.worked); return; } const P = E.price, r = f.hidden.rows, pay = el("a", { className: "main", rel: "noopener", href: "#" }); if (dir > 0) E.hit("till"); const set = (n) => { s.n = n; pay.textContent = `Pay ${(n === 6 ? P.six : P.one).price}`; [...ways.children].forEach((e, i) => e.classList.toggle("on", (i ? 6 : 1) === n)); };
        const way = (x, ...L) => el("label", {}, el("input", { type: "radio", name: "way", value: x.n, checked: x.n === (s.n || 1), onchange: () => set(x.n) }), el("b", {}, BY_BOK && coin(), BY_BOK ? amount(x.n) : x.price), ...L.map((t) => el("span", { textContent: t }))), ways = el("div", { className: "pay" }, ...BY_BOK ? [way(P.one, P.one.price), way(P.six, P.six.price, `${P.six.n * BOK.reading - BOK.bonus} + ${BOK.bonus} bonus`)] : [way(P.one, P.one.name), way(P.six, P.six.name, `${P.six.each} each`)]); ways.setAttribute("role", "radiogroup"); ways.setAttribute("aria-label", "How many readings"); set(s.n || 1);
        /* the way to the payment opens next to this page. what they were going to open waits here */
        pay.addEventListener("click", (ev) => { const b = E.buy(me, z, s.n); /* the engine judges once more before the money. no address: it is open already, or it has something to say first */ if (!b.url) { ev.preventDefault(); if (b.open) root(() => to("reading", { z })); else step(z, b.ask || ask(z), true); return; } pay.href = b.url; pay.target = b.sameTab ? "" : "_blank"; setTimeout(() => { if (trail[here] === s) instead("code", { z, paid: true }); }, 80); });
        const row = (a, b) => el("div", {}, el("span", { textContent: a }), b && el("b", { textContent: b })), c5 = f.count, have5 = E.library(me).some((x) => x.open), many = (n) => `${n} card${n === 1 ? "" : "s"}`;
        /* what they get, in cards and in words. counted over 2,900 readings: none with 24 cards had fewer than 2,495 words, and none of the shorter ones, for somebody who already has a few, fewer than 74 on a card */
        const words = (f.words > 100 ? Math.floor((f.words - 1) / 100) * 100 : f.parts >= 24 ? 2400 : Math.floor(f.parts * .7) * 100).toLocaleString("en-US");
        lay(quote(f.q), h2(BY_BOK ? "Get Bok to open it" : "Open your whole reading"), p(`${BY_BOK ? `This reading takes ${BOK.reading} Bok. ` : ""}It opens ${c5.new} more cards, over ${words} words`), f.near_note && p(f.near_note, "near5"), f.again && again(f.again.label, () => advance(f.again.ask)), !f.near_note && fan([...new Set([r[0].name, f.titles.find((x) => !x.free && x.n > 2)?.title, f.titles.filter((x) => !x.free).pop()?.title].filter(Boolean))]), ways, pay, el("ul", { className: "why" }, ...[P.how, P.small[2], P.small[0]].map((t) => el("li", { textContent: t }))), rows(line(["I have a code", () => to("code", { z })])), el("p", { className: "little" }, E.fine + ". Questions? ", el("a", { href: "mailto:" + E.mail, textContent: E.mail })),
          h3("What’s inside"), el("div", { className: "inside" }, row(r[0].name, r[0].value), row(r[1].name, r[1].value), row(r[2].name), row("New, on your question", many(c5.newQuestion)), row("New, on your chart", many(c5.newChart)), row("Free, already open", many(c5.seen))), have5 && p("Cards you already have from an earlier reading are not in these numbers", "little"), h3("Good to know"), el("ul", { className: "why" }, ...[`${BY_BOK ? "Bok you don’t use now stays" : "Readings you don’t use now stay"} for your next question`, P.small[1], P.small[3], P.small[4]].map((t) => el("li", { textContent: t }))), p(P.keep, "little"));
      },
      /* the purse: what there is, and more of it */
      bok(s) {
        /* the prices come with the texts, a moment after the page */
        if (!E.left) { lay(h2("My Bok"), p("One moment")); need().then((ok) => { if (trail[here] !== s) return; if (ok) VIEW.bok(s); else $("h2+p", sheet).textContent = "That didn’t load. Check your connection and try again"; }); return; }
        const P = E.price, pay = el("a", { className: "main", rel: "noopener", href: "#" }), set = (n) => { s.n = n; pay.textContent = `Pay ${(n === 6 ? P.six : P.one).price}`; [...ways.children].forEach((e, i) => e.classList.toggle("on", (i ? 6 : 1) === n)); };
        const way = (x, ...L) => el("label", {}, el("input", { type: "radio", name: "way", value: x.n, checked: x.n === (s.n || 1), onchange: () => set(x.n) }), el("b", {}, coin(), `${x.n * BOK.reading} Bok`), ...L.map((t) => el("span", { textContent: t }))), ways = el("div", { className: "pay" }, way(P.one, P.one.price), way(P.six, P.six.price, `${P.six.n * BOK.reading - BOK.bonus} + ${BOK.bonus} bonus`)); ways.setAttribute("role", "radiogroup"); ways.setAttribute("aria-label", "How much Bok"); set(s.n || 1);
        pay.addEventListener("click", (ev) => { const b = E.buy(me, {}, s.n); if (!b.url) { ev.preventDefault(); if (b.ask) step({}, b.ask, true); return; } pay.href = b.url; pay.target = b.sameTab ? "" : "_blank"; setTimeout(() => { if (trail[here] === s) instead("code", { paid: true }); }, 80); });
        lay(el("div", { className: "have" }, pic("transparent", "wow"), h2(`You have ${bok()} Bok`), p(`Bok is Korean for good luck. Here it opens things: a full reading takes ${BOK.reading}`)), ways, pay, el("ul", { className: "why" }, ...[P.how, P.small[2], P.small[0]].map((t) => el("li", { textContent: t }))), rows(line(["I have a code", () => to("code", {})]), line(["My readings", () => to("shelf")])));
      },
      code(s) {
        const z = s.z, field = el("input", { type: "text", autocomplete: "off", autocapitalize: "characters", spellcheck: false, placeholder: "Your code", value: s.code || "" }), g = el("div", { className: "g" }, field); field.setAttribute("aria-label", "Your code"); field.setAttribute("enterkeyhint", "go"); const NOTE = s.note || "It’s in the email from Gumroad";
        const done = async () => { if (busy) return; if (!field.value.trim()) { g.classList.add("bad"); say("Paste your code first"); card.shake(); return; } if (!await need()) { say("That didn’t load. Check your connection and tap again"); return; } const t = turn; busy = true; go.classList.add("wait"); go.style.setProperty("--p", ".55"); const r = await E.redeem(field.value); if (t !== turn) return; busy = false; go.classList.remove("wait"); if (!r.ok) { g.classList.add("bad"); say(r.say.replace(/(\d+) readings? left/, (m, n) => `${amount(+n)} left`)); card.shake(); return; } if (z) opened(z); else root(() => to("ask")); };
        field.addEventListener("input", () => { g.classList.remove("bad"); say("", NOTE); }); field.addEventListener("focus", () => card.watch([123, 489])); field.addEventListener("blur", () => card.watch(null)); stage(z ? asked(z, "wow") : me.no, { leave: () => { s.code = field.value; } }, true); fly.stand(218, 1);
        wear({ lay: "in", head: ["Paste your code,", "open your cards"], box: g, go: [z ? "Open my reading" : "Use my code", done], note: NOTE, link: z && s.paid ? ["Pay on Gumroad", () => instead("till", { z })] : undefined });
      },
      reading(s, dir) {
        const d = s.d ||= E.read(me, s.z); if (!d) { instead("answer", { z: s.z }); return; } const save = async () => { E.hit("save"); const r = await E.save(me, s.z, { svg: CH.svg(me.no) }); if (trail[here] !== s) return; if (r === "text") { to("copy", { z: s.z }); return; } const w = { shared: "Saved", saved: "Saved", copied: "Copied, now paste it into your notes" }[r]; if (w) { keep.textContent = w; setTimeout(() => { keep.textContent = "Save a copy"; }, 2600); } };
const show = (id) => { const e = sheet.querySelector(`[data-id="${id}"]`); if (e) sheet.scrollTo({ top: sheet.scrollTop + e.getBoundingClientRect().top - sheet.getBoundingClientRect().top - 14 * u, behavior: calm ? "auto" : "smooth" }); }, keep = white("Save a copy", async () => { keep.disabled = true; await save(); keep.disabled = false; });
        lay(...book(d, s.z, show), el("div", { className: "sec keep2" }, h3("Keep this reading"), p(E.price.keep), p(E.fine, "little")), el("div", { className: "pair2" }, keep, passOn()), el("button", { type: "button", className: "second", textContent: "Ask another question", onclick: () => to("ask") })); sheet.classList.add("read"); if (dir < 1 && s.y) sheet.scrollTop = s.y; V.leave = () => { s.y = sheet.scrollTop; }; s.fresh = false;
      },
      /* a small browser that can neither share nor save: the words, to copy by hand */
      copy({ z }) { const e = el("textarea", { readOnly: true, value: E.copy(me, z).text, rows: 14, className: "raw", onfocus: () => e.select() }); lay(h2("Copy your reading"), p("This browser can’t save files. Copy the words and paste them into your notes"), e); },

      /* ---------- the two of you ---------- */
      pair(s, dir) {
        const born = birthday({ other: true, note: "Their birthday stays on this phone, too" }); stage(me.no, { leave: () => { s.d = born.empty() ? null : 1; } }, true).then(() => {}); const d = together(218); d.c.shut(hue(1));
        wear({ lay: "in", head: ["Who’s on", "your mind?"], box: born.e, go: ["Compare us", async () => { const b = born.read(); if (!b || !await need()) return; const m = E.match(me, iso(b)); if (m.error) { say(m.error); return; } E.hit("match"); to("match", { m, fresh: true }); }], note: "Their birthday stays on this phone, too" });
      },
      match(s, dir, t) {
        const m = s.m, x = m.them; stage(me.no, { tap: () => to("us", { m }), flick: () => to("us", { m }) }, true); const d = together(196), end = () => { if (t !== turn) return; wear({ head: ["You’re a", m.name], tile: m.score, line: `${me.nickname} and ${x.nickname}`, go: ["Send it to them", () => post("match", { cards: [me.no, x.no], head: ["We’re a", m.name], line: `${me.nickname} and ${x.nickname}`, foot: "Who’s yours?" })], too: m.romance === false ? ["Ask a question", () => to("ask")] : ["Ask about the two of you", () => advance(m.ask)], hint: OVER }); };
        if (!s.fresh) { d.c.put(x.no); end(); return; } s.fresh = false; wear({ head: "" }); if (calm) { d.c.put(x.no); end(); return; } card.wake(.6); d.c.deal(x.no, { secret: true }).then(() => { d.c.wake(1); }); d.c.after(.5).then(end);
      },
      us(s, dir) {
        const m = s.m, x = m.them; leaf(s, dir, dir > 0 ? "over" : "", { tag: `us ${me.no} ${x.no} ${m.score}`, cards: () => count([m.romance !== false && { label: "In love", title: m.name, blocks: [{ t: "p", text: m.love }], color: hue(1), face: "heart" }, { label: "As friends", title: "And as friends", blocks: [{ t: "p", text: m.friends }], color: hue(5), face: "wave" }, { label: "Them", title: `The ${x.nickname}`, blocks: [{ t: "p", text: x.line }, x.note && { t: "how", text: x.note }].filter(Boolean), color: CH.list[x.no - 1].color, face: "wow" },
          { label: "Your score", title: `Why ${m.score}`, blocks: [{ t: "list", items: m.why.map((w) => item(`${w.title}${w.start ? `: ${w.points}` : w.points ? `: ${w.points > 0 ? "+" : "−"}${Math.abs(w.points)}` : ""}`, w.text)) }, m.note && { t: "how", text: m.note }].filter(Boolean), color: hue(0) }, { label: "How it’s counted", title: "What a score means", blocks: [{ t: "p", text: m.line }, { t: "p", text: m.rule }], color: hue(3), face: "calm" }].filter(Boolean)), set: { wear: { go: m.romance === false ? ["Ask a question", () => to("ask")] : ["Ask about the two of you", () => advance(m.ask)] } } });
      },

      /* ---------- today ---------- */
      /* a daily reading the way saju sites lay it out: the whole day, then love, money, work and what is lucky. the number stands last and small */
      today(s, dir) {
        const T = E.today(me), B = Day.brief(me.no, T.day.no), f = { n: me.no, ask: B.says, color: CH.list[T.day.no - 1].color, face: B.face }, G = E.goodDays ? E.goodDays(me, 3).filter((g) => !g.today) : []; if (dir > 0) E.hit("today");
        const sec = (color, mood, ...kids) => { const e = el("section", { className: "sec" }, ...kids); e.style.setProperty("--c", color); e.insertAdjacentHTML("beforeend", Alive.flat(me.no, { color, face: mood })); e.lastChild.setAttribute("aria-hidden", "true"); return e; }, num = (a, n) => el("div", {}, a, el("b", { textContent: n })), fact = (a, b) => el("div", {}, el("small", { textContent: a }), b);
        const dot = el("i"); dot.style.background = WORN[T.wear.color] || T.wear.hex;
        lay(p(T.date, "date"), h2(T.title), p(`${T.tip}. ${T.why}`), ...Day.parts(me.element, T).map((x, i) => sec(hue([1, 0, 4][i]), ["heart", "wow", "fist"][i], el("h3", {}, x.name, level(x.level)), p(x.text))),
          el("section", { className: "sec luck" }, el("h3", { textContent: "Lucky" }), el("div", { className: "facts" }, fact("Color", el("span", {}, dot, T.wear.color)), fact("Numbers", T.wear.numbers), fact("Direction", T.wear.direction))),
          G.length && el("section", { className: "sec luck" }, el("h3", { textContent: "Your next good days" }), ...G.map((g) => el("div", { className: "good" }, el("b", { textContent: g.date }), el("span", { textContent: "Good for " + g.goodFor })))),
          el("div", { className: "three" }, num("Yesterday", T.yesterday), num("Today", T.score), num("Tomorrow", T.tomorrow)),
          white("Send it to a friend", () => post("today", { cards: [f], head: halves(B.title), line: B.line, foot: "What’s yours?" })), line(["Ask it a question", () => to("ask")])); sheet.append(docked("today"));
      },

      /* ---------- everything else ---------- */
      menu() {
        const big = (t, f) => el("button", { type: "button", textContent: t, onclick: f }), keep = () => E.remembered(), sw = line(["Remember my birthday", () => { E.remember(!keep()); if (keep()) E.store(me); E.hit(keep() ? "remember-on" : "remember-off"); tell(); }, " "]), tell = () => { sw.lastChild.textContent = keep() ? "On" : "Off"; sw.setAttribute("aria-pressed", keep()); }; tell(); let sure = 0; const del = line(["Delete everything from this phone", () => { if (!sure) { sure = 1; del.firstChild.textContent = "Tap again to delete everything"; setTimeout(() => { sure = 0; del.firstChild.textContent = "Delete everything from this phone"; }, 6000); return; } wipe(); }]);
        lay(el("div", { className: "big-rows" }, big("My card", toMine), big("Today and my saju", toCard), ...[["Ask a question", "ask"], ["Compare with someone", "pair"], ["My readings", "shelf"], BY_BOK && ["My Bok", "bok"], ["Another birthday", "home"]].filter(Boolean).map(([t, v]) => big(t, () => instead(v)))), rows(sw, line(["I have a code", () => instead("code")]), del), el("div", { className: "foot" }, el("button", { type: "button", textContent: "What is saju?", onclick: () => instead("saju") }), el("button", { type: "button", textContent: "Your privacy", onclick: () => instead("privacy") }), el("button", { type: "button", textContent: "Terms", onclick: () => instead("terms") }), el("a", { href: "mailto:" + E.mail, textContent: "Write to us" })), p(E.fine, "little"));
      },
      shelf() { once(() => { const L = E.library(me), n = E.left(); lay(h2("My readings"), n > 0 && p(`${amount(n)} left`), L.length ? rows(...L.map((x) => Object.assign(line([x.q, () => x.open ? to("reading", { z: x.ask }) : advance(x.ask), x.open ? "Open" : ""]), { className: "too" + (x.open ? "" : " closed") }))) : fan(["Nothing here yet"], "hush"), white("Ask a question", () => to("ask"))); }); },
      /* of: the first screen is asking, before there is a chart. otherwise it is about the one who is here */
      time(s) {
        const was = s.of ? s.had : me.born; let place = was.lon == null ? null : { tz: was.tz, lon: was.lon, city: was.city }, n = 0; const t = el("input", { type: "time", value: was.time || "" }), c = el("input", { type: "text", placeholder: "Where you were born", autocomplete: "off", value: was.city || "" }), L = rows(), note = p("", "n"), tell = (w) => { note.textContent = w; note.classList.toggle("say", !!w); }; t.setAttribute("aria-label", "Birth time"); c.setAttribute("aria-label", "City you were born in"); L.classList.add("cities"); note.setAttribute("role", "status");
        c.addEventListener("focus", () => E.cities("seoul")); c.addEventListener("input", () => { place = null; const k = ++n; E.cities(c.value).then((R) => { if (k !== n) return; tell(c.value.trim().length > 2 && !R.length ? "We can’t find that city. Try the nearest big one, or leave it empty" : ""); L.replaceChildren(...R.slice(0, 5).map((x) => line([x.label, () => { place = x; c.value = x.label; L.replaceChildren(); }]))); }); });
        const keep = (x) => { if (s.of) { s.of.extra = x; back(); return; } const got = E.born({ ...me.born, ...x }); if (got.error) { tell(got.error); return; } if (got.no !== me.no) { film?.stop(); film = null; } me = got; E.store(me); back(); };
        const done = () => { if (!t.value && !c.value.trim()) { tell("Pick a time or a city first"); return; } if (c.value.trim() && !place) { tell("Pick your city from the list, or leave it empty"); return; } keep({ time: t.value, tz: place?.tz, lon: place?.lon, city: place?.city }); };
        lay(h2("What time, and where?"), p("The hour gives your chart its fourth pair of letters, and your city sets it by the real sun. Leave out what you don’t know"), el("label", { className: "g field" }, el("b", { textContent: "Time" }), t), el("label", { className: "g field" }, el("b", { textContent: "City" }), c), L, white(s.of ? "Add it" : "Add it to my chart", done), note, (was.time || was.city) && again("Take it out again", () => keep({ time: "", lon: null, city: "", tz: undefined }))); if (s.city) { s.city = 0; c.focus({ preventScroll: true }); }
      },

      saju(s, dir) {
        const like = [["무인", "Earth", "Tiger"], ["경신", "Metal", "Monkey"], ["계사", "Water", "Snake"], ["무오", "Earth", "Horse"]].map(([letters, element, animal]) => ({ letters, element, animal })), q = (title, text) => ({ label: "Good question", title, blocks: [{ t: "p", text }] }), C = ["wave", "wow", "calm", "hush", "wow", "heart", "calm", "wow", "calm", "wave"];
        leaf(s, dir, dir > 0 && centre === "card" ? "over" : "", { tag: "saju", cards: () => count([{ label: "What is saju?", title: "One birthday, eight letters", blocks: [{ t: "p", text: "Saju means four pillars: the year, month, day and hour you were born. Each one is a pair of letters" }, { node: table(like) }] }, { label: "What is saju?", title: "The day you were born is you", blocks: [{ t: "p", text: "Korea counts the days in rounds of sixty. Here each of those sixty days is a character, and one of them is yours" }] }, { label: "What is saju?", title: "Koreans look at it before big days", blocks: [{ t: "p", text: "A wedding, a new job, a new year. Think of it as a map of your timing. It doesn’t decide anything for you" }] },
          q("Is it fortune-telling?", "Not the way we use it. Saju reads the energy of the moment you were born. Think of it as a warm map of who you are, not a prophecy"), q("What is a reading based on?", "The rules of saju. We look at the balance of the five elements, how strong your day is, and what each year and month brings to it. It’s a guide, not a final answer about your future"), q("Is it the same as BaZi?", "Both use the same four pillars. Saju is the Korean way of reading them, BaZi is the Chinese name"), q("Do I need my birth time?", "No. Without it you still get three of the four pillars and your character. If you know it, your chart gets a little fuller"), q("What if my papers say another day?", "Use the day you were really born, in the regular calendar. We turn it into the Korean one for you"), q("How exact is the chart?", "It comes from the real position of the sun, not from a list of dates. We checked our season changes against NASA’s planet data for 1900 to 2052, and they match to within a minute"),
          { label: "Privacy", title: "Your birthday is yours", blocks: [{ t: "p", text: "Everything is worked out on this phone, and nothing you type is sent to us" }, { node: el("button", { type: "button", className: "in", textContent: "Read how that works", onclick: () => to("privacy") }) }] }].map((c, i) => ({ ...c, color: hue(i), face: C[i] }))), set: { wear: { go: me ? ["Ask it a question", () => to("ask")] : ["Meet my character", back] } } });
      },
      privacy(s, dir) {
        leaf(s, dir, dir > 0 && centre === "card" ? "over" : "", { tag: "privacy", cards: () => count([["Your birthday is yours", "Everything is worked out on this phone. Your birthday and your question are never sent to us or to anyone else, so not even we can see them"], ["Close the tab and it’s gone", "Your birthday stays only if you turn on “Remember my birthday” in the menu or open a paid reading, and then only on this phone. When you go to pay, it waits here for a day"], ["What we count", "How many people come by and which buttons they press, with GoatCounter and without cookies. Never a birthday, never a question"], ["When you pay", "Gumroad takes the payment and shares your email and your order with us, never your birthday or your question"], ["Delete everything", "It’s in the menu, any time. If you paid, keep your code: it opens your readings again"]].map(([title, text], i) => ({ label: "Privacy", title, blocks: [{ t: "p", text }], color: hue(i), face: ["wave", "calm", "hush", "fist", "wow"][i] }))), set: { wear: { go: me ? ["Ask it a question", () => to("ask")] : ["Meet my character", () => { here = 0; trail.length = 1; show(-1); }] } } });
      },
    };

    /* ---------- the terms ---------- */
    /* the only place that says how the texts are made. whoever asks for it is led here */
    VIEW.terms = () => lay(h2("Terms"), ...[
      ["What you get", "INYEON SEOUL reads birthdays by the rules of saju, the Korean study of birth charts. Our characters, daily readings and answers are for fun and for thinking things over. They don’t replace a doctor, a lawyer, a financial adviser or your own judgment."],
      ["How the readings are made", "Your chart is worked out by the rules of saju, from the real position of the sun. “Content” means the reading texts and pictures on this site. They are prepared in advance and are created with the help of generative AI. Nothing you type here is sent to an AI."],
      ["Paying", "Prices are in US dollars, and tax may apply. You pay once, through Gumroad, and get a code that opens your readings. There is no subscription. If you’re under 18, check with a parent or guardian before you pay. If they didn’t agree, you or they can cancel the purchase."],
      ["Refunds", "You get a full refund within 7 days, as long as your code hasn’t been used. Write to us and we’ll take care of it. Rights that the law of your country gives you stay as they are."],
      ["Yours and ours", "Keep your readings and share them with friends as much as you like. Our characters, texts and pictures may not be sold or used for a business without our permission."],
      ["Your birthday", "It stays on this phone. “Your privacy” in the menu says exactly how."]].flatMap(([t, x]) => [h3(t), p(x)]), h3("Questions"), el("p", {}, "Write to us at ", el("a", { href: "mailto:" + E.mail, textContent: E.mail }), "."), p("Last changed January 1, 2027", "little"));

    /* ---------- from a question to its answer ---------- */
    /* the engine says what is missing. every step keeps its own copy, so the way back finds what was there */
    function step(z, a, swapIt, worked) { const go2 = swapIt ? instead : to, s = { z, a, worked, /* the line that belongs to this list, for the way back */ safe: E.safety && { ...E.safety } }; if (a.next === "answer") go2("answer", { z }); else if (a.next === "pick") go2(/* what a teenager is asked is never drawn over the wall, and always has the help line */ a.safety || ["age", "move", "wed"].includes(a.key) ? "choose" : "pick", s); else if (a.next === "birthday") go2("theirs", s); else if (a.next === "closest") go2("choose", s); else if (a.next === "help" || a.next === "other") go2("words", s); else say(a.say || ""); }
    /* answers that were taken out. their questions get the small question back and then our own ones to choose from, like any other words we can't read */
    const GONE = new Set(["madeby", "reviews", "merch", "rent"]);
    function ask(z) { const a = E.ask(me, z), b = z.top ? E.ask(me, { ...z, top: "" }) : a; return b.next === "other" && GONE.has(b.kind) ? E.ask(me, { ...z, q: "this and that" }) : a; }
    async function advance(z) { if (busy) return; const t = turn, ok = await need(); if (t !== turn) return; if (!ok) { say("That didn’t load. Check your connection and tap again"); return; } z = { ...z }; if (who && !z.who) z.who = who; step(z, ask(z)); }
    function opened(z) { if (!E.unlock(me, z)) { to("till", { z, worked: true }); return; } E.hit("open"); root(() => to("reading", { z, fresh: true })); }
    function wipe() { film?.stop(); film = null; E.forget(); E.hit("delete"); me = null; who = ""; pile.empty(); const f = () => { trail.length = 1; trail[0] = { v: "home" }; here = 0; mark("replaceState"); show(-1); }; if (flat || !here) f(); else { jump = f; history.go(-here); } }

    /* ---------- birthday in, character out ---------- */
    /* the pillars lie there face down and turn over one after the other. the day, which is you, stays closed: it comes out of the wall afterwards. a tap is enough to go on */
    async function meet(d, x) {
      const got = E.born({ ...x, date: iso(d) }); if (got.error) { say(got.error); return; } trail[here].extra = null; busy = true; document.activeElement?.blur?.(); film?.stop(); film = null; const n = got.no, t = ++turn; moving = true; V = {}; card.watch(null); part.inert = true; E.store(got); E.hit("meet"); E.load("inyeon-read.js?v=5491588c");
      [...h.querySelectorAll("i")].forEach((i, k) => move(i, [{ transform: "none" }, { transform: "translateY(-118%)" }], { duration: 300, delay: k * 35, easing: MOVE, fill: "both" })); /* the birthday is read, so its boxes go for good: they must not come back when the next screen takes their place */ const gone = part; move(gone, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "scale(.985)" }], { duration: 200, fill: "both" }).then(() => gone.replaceChildren(""));
      /* they may come from the questions while the pile is still in front: it goes home, and the card takes its place */ let landed; const f5 = centre === "pile" ? bring : fly; wall.sleep(false); if (calm) { if (centre !== "card") seat("card"); landed = card.deal(n, { own: true }); }
      else { card.rest(); const s = dock(), was = typeof card.n === "number" ? card.n : s.n; if (f5 === bring) pile.alone(true); f5.back(s); f5.until((k) => k < .02).then(() => wall.fill(s, was)); const run = wall.run(n); await run.near; if (t !== turn) { flyE.style.visibility = ""; return; } home = run.slot; wall.open(home, n); if (centre !== "card") seat("card"); flyE.style.visibility = ""; fly.stand(211, 1); box.classList.remove("high"); fly.from(home); landed = card.deal(n, { turns: 2, secret: true, own: true }); await card.after(.46); if (t !== turn) return; }
      me = got; who = ""; busy = false; trail.length = ++here; trail.push({ v: "mine" }); mark("pushState"); bar.wis.hidden = true; bar.menu.hidden = false; box.classList.add("mine"); fly.straight(true); box.classList.remove("high"); fly.stand(...MINE); if (calm) fly.settle(); speaks++; h.replaceChildren();
      wear(myCard());
      title("You’re the", me.nickname).forEach((i, k) => move(i, [{ transform: "translateY(118%)" }, { transform: "none" }], { duration: 760, delay: k * 70 })); h.focus({ preventScroll: true });
      await landed; if (t !== turn) return; moving = false; if (!calm) card.wake(1, false); soon();
    }
    /* what the next screens need is made ready while the visitor looks at the card */
    /* the texts are big. they start coming as soon as the first screen stands, for everybody alike, so that nobody waits for them after the first question */
    const early5 = () => setTimeout(() => { if (!navigator.connection?.saveData) E.load("inyeon-read.js?v=5491588c"); }, 1200); document.readyState === "complete" ? early5() : addEventListener("load", early5, { once: true });
    const soon = () => { E.load("inyeon-read.js?v=5491588c"); E.ready.then(() => setTimeout(() => E.warm(), 1800)); };

    /* ---------- something for a friend ---------- */
    /* the clip is made while the visitor is still reading, by a worker, so the page goes on moving. nothing leaves the phone. a phone that is too slow for it, and a visitor who asked for less motion, send the still picture */
    function shoot() { film?.stop(); film = null; if (!me || calm || !Clip.can()) return; const f = film = Clip.make(LOOK, friend()); f.done.then((v) => { f.got = v; }, (e) => { f.lost ||= e; }); }
    async function send(b) {
      const small = b.classList.contains("pass"), tell = (t) => { b.textContent = small ? { [SEND]: "Send my card", "Getting your clip ready": "One moment", "It’s ready, tap to send": "Tap to send" }[t] || t : t; };
      if (busy) return; const s = trail[here], t = turn, f0 = friend(); E.hit("send"); if (!film) shoot(); const f = film;
      if (f && !f.got && !f.lost) {
        busy = true; tell("Getting your clip ready"); b.classList.add("wait"); const tick = () => { b.style.setProperty("--p", f.part.toFixed(3)); if (busy && !f.got && !f.lost) requestAnimationFrame(tick); }; tick(); let late;
        /* nobody waits longer than this, whatever the phone is busy with: the still picture goes instead */
        await Promise.race([f.done.catch(() => {}), new Promise((r) => { late = setTimeout(r, Clip.WAIT * 1000); })]); clearTimeout(late); if (!f.got && !f.lost) { f.lost = new Error(`over ${Clip.WAIT} s`); f.stop(); } if (turn !== t) return; b.classList.remove("wait"); busy = false;
      }
      const name = f0.name.toLowerCase().replace(/ /g, "-"); give(s, f?.got ? new File([f.got.file], name + ".mp4", { type: f.got.file.type }) : await photo(name, { cards: [f0.n], head: ["I’m the", f0.nick], all: f0.all, foot: "What’s yours?" }).catch(() => null), SEND, t, tell);
    }
    /* a still picture: the day, or two people */
    async function post(name, spec) { if (busy) return; const s = trail[here], t = turn, base = label; E.hit("send-" + name.replace(/-?\d+/, "")); busy = true; const f = await photo(name, spec).catch(() => null); if (turn !== t) return; busy = false; give(s, f, base, t); }
    /* somebody who went on to another screen in the meantime is not interrupted. the clip is kept, and the next tap sends it at once */
    async function give(s, file, base, t, tell = word) { if (trail[here] !== s || turn !== t) return; if (!file) { say("The picture didn’t come. Tap again"); return; } const done = await share(file); if (trail[here] !== s || turn !== t) return; tell(done === null ? "It’s ready, tap to send" : base); if (done === false) look(file); }

    /* ---------- the finger ---------- */
    /* the card leans under it and the character looks at it. what a tap and a flick do depends on the screen */
    const onPage = (e) => { const r = st.getBoundingClientRect(); return [(e.clientX - r.left) / u, (e.clientY - r.top) / u]; }, spot = (e) => { const [x, y] = onPage(e), a = fly.at; return [(x - a.x) / (Z * a.s) + 114, (y - a.y) / (Z * a.s) + 165.3]; };
    st.addEventListener("pointerdown", (e) => { E.load("inyeon-read.js?v=5491588c"); if (hurry) { hurry(); hurry = null; return; } if (centre !== "card") return; if (e.target.closest("select,button,input,textarea,a")) { card.watch(spot(e)); return; } from = { x: e.clientX, y: e.clientY, t: e.timeStamp, card: !!e.target.closest(".hold"), px: e.clientX, pt: e.timeStamp, v: 0 }; if (!moving) card.finger(spot(e)); if (from.card) { card.press(true); st.setPointerCapture?.(e.pointerId); } });
    st.addEventListener("pointermove", (e) => { if (centre !== "card") return; if (from) { const dt = e.timeStamp - from.pt; if (dt > 0) { from.v = from.v * .6 + (e.clientX - from.px) / dt * .4; from.px = e.clientX; from.pt = e.timeStamp; } if (!moving) card.finger(spot(e)); } else if (e.pointerType === "mouse") card.finger(moving || e.target.closest("select,input") ? null : spot(e)); });
    const up = (e) => {
      if (centre === "card") card.watch(null); if (!from) return; const f = from; from = null; still = 0; card.press(false); if (e.pointerType !== "mouse") card.finger(null); if (e.type === "pointercancel" || busy) return; const dx = e.clientX - f.x, far = Math.hypot(dx, e.clientY - f.y), quick = far < 9 && e.timeStamp - f.t < 420;
      if (f.card) { if (quick) { if (moving) card.hop(); else V.tap?.(); } else if (!moving && Math.abs(dx) > 34 && (Math.abs(f.v) > .32 || Math.abs(dx) > 90)) V.flick?.(dx > 0 ? 1 : -1); } else if (quick && V.tapWall && !moving) { const s = wall.hit(...onPage(e)); if (s && !(home && s.j === home.j && s.c === home.c)) V.tapWall(s); }
    };
    st.addEventListener("pointerup", up); st.addEventListener("pointercancel", up); st.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !from) card.finger(null); });
    addEventListener("keydown", (e) => { if (e.target.closest?.("input,textarea,select") || sheet.firstChild) return; if (centre === "pile" && (e.key === "ArrowRight" || e.key === "ArrowLeft")) pile.by(e.key === "ArrowRight" ? 1 : -1); });
    F.addEventListener("submit", (e) => { e.preventDefault(); if (hurry) { hurry(); hurry = null; return; } if (!busy) main?.(); });

    const old16 = !CSS.supports("width", "1cqw"), fit = () => { u = Math.min(box.clientWidth / 390, box.clientHeight / 664); if (old16) for (const e of [$(".room"), st, sheet]) for (const k of ["--u", "--v"]) e.style.setProperty(k, u + "px"); card.size(u * Z); wall.size(u, box.clientWidth / u); snug(); fly.size(u); bring.size(u); pile.size(u); if (duo) { duo.c.size(u * Z); duo.f.size(u); } if (h.firstChild) title(...[...h.querySelectorAll("i")].map((i) => i.textContent)); };

    /* ---------- the door opens ---------- */
    /* the worker is called before anybody has picked a birthday, so nothing is asked for afterwards */
    if (!calm) Wall.faces.catch(() => {}).then(() => Clip.call()); E.hit("view");
    mark("replaceState"); go.lastElementChild.textContent = label = past ? "Send it to a friend" : "Meet my character"; title(...(past ? ["You’re the", old.nickname] : ["Your birthday", "has a character"])); if (past) card.put(first, true);
    fly.stand(past ? 211 : 218, 1); if (past) fly.straight(true); fly.settle(); home = { j: 1, c: 1 }; wall.open(home, first); fly.front(home); bar.wis.hidden = past; bar.menu.hidden = !past; turn = -1; VIEW[trail[0].v](trail[0], 0, 0); turn = 0; moving = true; [go, ...part.children].forEach(stop);
    new ResizeObserver(fit).observe(box); fit(); document.fonts?.ready.then(fit);
    /* the first card waits on the wall until its neighbours have their faces, but never longer than a moment */
    (async () => {
      const drawn = Wall.faces.then(() => wall.redraw(), () => {}); if (calm) { moving = false; return; } wall.start();
      fly.from(home); card.rest(); fly.back(home); await Promise.race([drawn, new Promise((r) => setTimeout(r, 1200))]); if (turn) return; const t = ++turn; fly.from(home); if (await card.deal(first, { own: past }) && t === turn) { card.wake(); moving = false; if (past) card.after(1.2).then(() => { if (!film && t === turn) shoot(); }); }
    })();
    /* "Open my reading" on the receipt brings the code along, and somebody who went to pay finds the place where it goes */
    if (old || code) { soon(); E.ready.then(async () => { const t = turn, z = me && E.waiting(me), p = code && E.fromLink(me); if (code) mark("replaceState"); const a = code && await p; if (a && !a.ok) { if (me) to("code", { z, note: a.say }); else say(a.say); return; } if (a?.ok) { if (me && a.ask) opened(a.ask); else if (me) to("ask"); else { came = true; say("Your code works. Now your birthday, then your question"); } return; } if (!z || here || turn - t > 1) return; const pasted = () => to("code", { z, paid: true });
      /* the same tab, still waiting for a code: they go on where they were. a new visit stays on the first screen, with a way there */
      if (past || resumed && V.idle?.()) pasted(); else if (trail[0].v === "home") $(".under .n", part)?.after(el("button", { type: "button", className: "again", textContent: "I have a code", onclick: pasted })); }); }

    return { get me() { return me; }, get u() { return u; }, get moving() { return moving; }, get home() { return home; }, get film() { return film; }, get view() { return trail[here].v; }, get trail() { return trail; }, get centre() { return centre; }, card, wall, fly, pile, to, back, meet: (m, d, y) => meet([m, d, y]), swap };
  }

  /* ---------- a picture for a friend, 1080 x 1920 ---------- */
  /* the words stay between 240 and 1680, where a story shows them. never a birthday */
  const load = (u) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
  async function picture(set, { cards, head, said: words, all, line, tile, foot }) {
    await Promise.all([...["400 40px Tilt", "500 40px Fig", "600 40px Fig"].map((f) => document.fonts.load(f, "Aa")), document.fonts.load("20px Hansans", "가")]); await Wall.faces.catch(() => {}); const one = cards.map((c) => typeof c === "number" ? { n: c } : c), who = await Promise.all(one.map((c) => load("data:image/svg+xml," + encodeURIComponent(Alive.flat(c.n, c)))));
    const c = el("canvas", { width: 1080, height: 1920 }), x = c.getContext("2d"), L = 72, R = 1008; x.fillStyle = set.bg; x.fillRect(0, 0, 1080, 1920); x.textBaseline = "alphabetic"; x.imageSmoothingQuality = "high"; const track = (v) => { if ("letterSpacing" in x) x.letterSpacing = v + "px"; };
    const text = (t, X, Y, size, font, align = "left", tr = 0, ink = set.ink) => { x.font = `${font.replace("*", size + "px")}`; track(tr * size); x.textAlign = align; x.fillStyle = ink; x.fillText(t, X, Y); return x.measureText(t).width; }, TILT = "400 * Tilt", FIG = "500 * Fig, system-ui, sans-serif";
    let first = 0; for (let j = 0; j < 10; j++) for (let k = 0; k < 6; k++) if (Wall.who(j, k) === one[0].n) first = j + 9; Wall.lean(x, { top: all ? 150 : 262, scale: 1080 / 390, alpha: .72, first, skip: one.map((o) => o.n) });
    Logo.draw(x, L - 4, 206, 236, { ink: set.ink }); text("inyeonseoul.com", R, 283, 33, FIG, "right");
    const plate = (o, i, W, cx, Y, tip) => {
      const H = W / 228 * 330.6, X = -W / 2, r = W * .055, edge = () => { x.beginPath(); x.moveTo(X + r, 0); x.arcTo(X + W, 0, X + W, H, r); x.arcTo(X + W, H, X, H, r); x.arcTo(X, H, X, 0, r); x.arcTo(X, 0, X + W, 0, r); x.closePath(); }; x.save(); x.translate(cx, Y + H / 2); x.rotate(tip * Math.PI / 180); x.translate(0, -H / 2);
      x.save(); x.shadowColor = mix(set.bg, "#000000", .72) + "b0"; x.shadowBlur = 110; x.shadowOffsetY = 56; edge(); x.fillStyle = "#000"; x.fill(); x.restore(); x.save(); edge(); x.clip(); x.drawImage(who[i], X, 0, W, H); x.restore();
      if (o.ask) { const q = W / 228, s = Alive.fit(o.ask, 90); x.fillStyle = "#2c1f22"; x.textAlign = "left"; Alive.lines(o.ask, "400 * Tilt, Fig, sans-serif", s, 196, -.035).forEach((t, k) => { x.font = `400 ${s * q}px Tilt`; track(-.035 * s * q); x.fillText(t, X + 16.4 * q, (13.7 + s * (.86 + k * .98)) * q); }); } else Wall.letter(x, o.n, X, 0, W, true); x.restore();
    };
    if (one.length > 1) { plate(one[1], 1, 452, 776, 440, 5); plate(one[0], 0, 452, 304, 440, -5); } else plate(one[0], 0, all ? 510 : 590, 540, all ? 330 : 352, 0);
    if (tile != null) { const W = 232, H = 154, X = 540 - W / 2, Y = 966; x.fillStyle = set.box; x.beginPath(); x.roundRect ? x.roundRect(X, Y, W, H, 38) : x.rect(X, Y, W, H); x.fill(); text(String(tile), 540, Y + 111, 96, TILT, "center", -.03); }
    if (all) head = [head.join(" "), ""]; let S = all ? 104 : 114; const Y = all ? 1182 : 1338; x.font = TILT.replace("*", S + "px"); track(-.035 * S); const w = Math.max(...head.map((t) => x.measureText(t).width)); if (w > R - L) S *= (R - L) / w; text(head[0], L - 3, Y, S, TILT, "left", -.035); text(head[1], L - 3, Y + S, S, TILT, "left", -.035);
    if (all) all.forEach(([k, v], i) => { const y = 1262 + i * 99; text(k, L, y, 28, "600 * Fig, system-ui, sans-serif"); x.font = "400 44px Tilt"; track(-.88); const q = Math.min(44, 44 * (R - L) / x.measureText(v).width); text(v, L, y + 47, q, TILT, "left", -.02); }); if (words) Clip.said(words).forEach((l) => text(l.text, l.x, l.y, 44, FIG)); if (line) Alive.lines(line, "500 * Fig, system-ui, sans-serif", 44, R - L).forEach((t, i) => text(t, L, 1532 + i * 55, 44, FIG)); text(foot, L, 1674, 44, TILT, "left", -.02); return c;
  }
  const photo = async (name, spec) => { const c = await picture(LOOK, spec); return new File([await new Promise((ok) => c.toBlob(ok, "image/jpeg", .93))], name + ".jpg", { type: "image/jpeg" }); };
  /* true: sent, or the visitor changed their mind. null: the phone wants one more tap. false: there is no share sheet here */
  async function share(file) { try { if (!navigator.canShare?.({ files: [file] })) return false; await navigator.share({ files: [file] }); return true; } catch (e) { return e.name === "AbortError" ? true : e.name === "NotAllowedError" && tap?.isActive === false ? null : false; } }
  function look(file) {
    const url = URL.createObjectURL(file), clip = file.type.startsWith("video"), e = el("div", { id: "send" }), shut = () => { e.remove(); URL.revokeObjectURL(url); }, see = clip ? el("video", { src: url, autoplay: true, loop: true, muted: true, playsInline: true }) : el("img", { src: url, alt: "" });
    e.append(see, el("div", {}, el("a", { href: url, download: file.name, textContent: clip ? "Save the clip" : "Save the picture" }), el("button", { type: "button", textContent: "Close", onclick: shut }))); document.body.append(e); if (clip) see.play().catch(() => { see.controls = true; }); return e;
  }
  return { open, picture, LOOK, ASKS };
})();
document.addEventListener("DOMContentLoaded", () => { const e = document.getElementById("inyeon"); if (e) Inyeon.here = Inyeon.open(e); });
