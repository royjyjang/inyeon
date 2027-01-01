/* INYEON SEOUL: a birthday as saju reads it. The year, the month, the day and the hour are a pair of letters each, and there are sixty such pairs: the sixty cards.
   The rules here are the old ones: which card a pair is, what a pillar stands for, where the partner sits, how an animal gets on with the Goat of 2027 */
const Saju = (() => {
  const S = "갑을병정무기경신임계", B = "자축인묘진사오미신유술해", N = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight"], cap = (t) => t[0].toUpperCase() + t.slice(1);
  const no = (l) => { const a = S.indexOf(l[0]), b = B.indexOf(l[1]); for (let n = 0; n < 60; n++) if (n % 10 === a && n % 12 === b) return n + 1; return 0; }, first = (n) => CH.list[n - 1].first;
  /* the day: what it is, and what it stands on */
  const YOU = { Pine: ["You’re a tall pine that won’t bend", "the tall kind of Wood"], Ivy: ["You’re ivy, and you find a way up", "the climbing kind of Wood"], Sun: ["You’re the sun, and people turn to you", "the big kind of Fire"], Lantern: ["You’re a lantern, warm up close", "the small, close kind of Fire"], Mountain: ["You’re a mountain, and you stay put", "the Earth that nobody moves"], Garden: ["You’re a garden, and things grow near you", "the Earth that feeds things"], Sword: ["You’re a sword, quick and clear", "the hard kind of Metal"], Jewel: ["You’re a jewel, made to be looked at", "the polished kind of Metal"], Ocean: ["You’re the ocean, wide and never still", "the wide kind of Water"], Rain: ["You’re rain, soft and everywhere", "the soft kind of Water"] };
  const GROUND = { Rat: "the middle of winter", Ox: "the frozen ground at the end of winter", Tiger: "the first month of spring", Rabbit: "the middle of spring", Dragon: "the wet ground at the end of spring", Snake: "the first month of summer", Horse: "the middle of summer", Goat: "the dry ground at the end of summer", Monkey: "the first month of fall", Rooster: "the middle of fall", Dog: "the dry ground at the end of fall", Pig: "the first month of winter" };
  const MOST = { Wood: "You start things, and you like to watch them grow", Fire: "You say it out loud, and the room gets warmer", Earth: "You keep things standing when others have gone home", Metal: "You see what’s wrong, and you cut to the point", Water: "You feel a room before anybody speaks" };
  const NONE = { Wood: "starting is the hard part", Fire: "warmth is what you look for in others", Earth: "rest is something you have to plan", Metal: "saying no takes you a while", Water: "slowing down is what you’re here to learn" };
  /* the animal under the day is the place of the partner */
  const SEAT = { Rat: "quick to notice, slow to say so", Ox: "slow to trust, and then there for good", Tiger: "all in from the first week", Rabbit: "gentle, and careful with a secret", Dragon: "big feelings and bigger plans", Snake: "quiet, and watching everything", Horse: "fast, warm and never bored", Goat: "soft, and in need of a home", Monkey: "funny first, serious much later", Rooster: "sharp eyes and high standards", Dog: "loyal, and loud about it", Pig: "generous, even when it costs something" };
  /* some of the sixty love in a way of their own, and what stands under it says so */
  const OWN = { 5: "big feelings under a calm face", 7: "warm inside, even when your face says nothing", 10: "sharp eyes that miss nothing", 14: "slow to trust, and worth the wait", 21: "quick with a joke, and quicker with a fix", 23: "loyal, even when you forget to say it", 37: "quick to notice, and quick to say it", 39: "it goes far, and it always comes back", 54: "quiet, and deep in one thing at a time", 55: "a lot of fire, and a lid on it", 57: "quick, and never shy for long", 59: "loyal, once you’re sure of them" };
  const NEED = { Wood: "somebody who keeps growing", Fire: "somebody warm who says it out loud", Earth: "somebody who stays where they said they’d be", Metal: "somebody clear who keeps their word", Water: "somebody calm who listens" };
  const GOAT = { Ox: "The Ox and the Goat stand right across from each other, so something that stood still for years starts to move", Rabbit: "The Rabbit and the Goat pull in the same direction, so this year help comes before you ask", Pig: "The Pig and the Goat pull in the same direction, so this year help comes before you ask", Horse: "The Horse and the Goat are an old pair, so people say yes more easily", Rat: "The Rat and the Goat rub each other the wrong way, so say things twice before you get mad", Dog: "The Dog and the Goat are both stubborn, so leave one door open in every argument", Goat: "The Goat meets a Goat, so everything about you comes out twice as strong" };
  const WHAT = [["Year", "Your year", "It’s where you come from"], ["Month", "Your month", "It’s how you work, and what the world sees"], ["Day", "Your day", "It’s you"], ["Hour", "Your hour", "It’s what you keep to yourself"]];

  /* five of the sixty pairs are rude or awkward words when a Korean reads them out. a chart shows those by their name alone */
  const quiet = (n) => [9, 13, 23, 33, 54].includes(n);

  /* the pillars that are known: the place in the row, the card, and what it stands for */
  const cards = (me) => me.pillars.map((p, i) => p && { i, n: no(p.letters), of: WHAT[i][0], head: [`${WHAT[i][1]} is`, `the ${CH.list[no(p.letters) - 1].name}`], line: WHAT[i][2] }).filter(Boolean);
  /* what the letters add up to */
  /* what the count says and what the character is like must not pull against each other */
  const CALM = [5, 7, 14, 25, 34, 38, 49, 50, 54, 55], SOON = [33, 43, 57], SLOW = [2, 5, 14, 15, 26, 35, 45, 55, 56];
  const most = (me, k) => k === "Fire" && CALM.includes(me.no) ? "There’s more warmth in you than you show" : MOST[k], miss = (me, k) => k === "Wood" && SOON.includes(me.no) ? "you start first and plan later" : k === "Water" && SLOW.includes(me.no) ? "rest has to be written in the calendar" : NONE[k];
  function sum(me) {
    const L = Object.entries(me.counts), all = L.reduce((s, [, v]) => s + v, 0), high = Math.max(...L.map(([, v]) => v)), /* where several are as many, all of them are named, and none is picked */ top = L.filter(([, v]) => v === high).map(([k]) => k), many = top.length > 1 ? `${top.slice(0, -1).join(", ")} and ${top[top.length - 1]}` : top[0], gone = L.filter(([, v]) => !v).map(([k]) => k), none = gone.includes(me.needs) ? me.needs : gone[0];
    return { all, top, title: YOU[first(me.no)][0], text: top.length > 1 ? `${many} share the lead, with ${N[high]} ${high > 1 ? "letters" : "letter"} each. ${top.length > 2 ? "No single one of them runs the show" : top.map((k) => most(me, k)).join(". ")}` : `${cap(N[high])} of your ${N[all]} letters are ${top[0]}. ${most(me, top[0])}`, none: none ? `There’s no ${none} in ${all < 8 ? "these six" : "it"}, so ${miss(me, none)}` : "" };
  }
  const why = {
    day: (me) => `Your day is ${{ Sun: "the ", Ocean: "the ", Rain: "", Ivy: "" }[first(me.no)] ?? "a "}${first(me.no)}, ${YOU[first(me.no)][1]}, and it stands on the ${me.animal}, ${GROUND[me.animal]}`,
    love: (me) => `The animal under your day sits in your partner’s place, so it shows how you love. Yours is the ${me.animal}: ${OWN[me.no] || SEAT[me.animal]}`,
    need: (me) => me.counts[me.needs] > 2 ? `Your chart runs on ${me.needs}, so you do best with ${NEED[me.needs]}` : `Your chart asks for ${me.needs}, so you do best with ${NEED[me.needs]}`,
    goat: (me) => GOAT[me.animal] || `The ${me.animal} and the Goat leave each other in peace, so the year is yours to steer`
  };
  /* what a friend gets to see. it is made from the number of the day card and from nothing else, so everybody with that card sends the very same words and no birthday can be in it */
  const Y27 = { Peers: "A year of good company", Expression: "A year to show what you make", Wealth: "A year when money is the topic", Power: "A year with more eyes on you", Resource: "A year to learn and be looked after" }, told = {};
  function brief(n) {
    if (told[n]) return told[n]; let x; for (let d = 0; d < 60 && x?.no !== n; d++) x = INYEON.born({ date: new Date(Date.UTC(2000, 2, 10 + d)).toISOString().slice(0, 10) });
    return told[n] = [["My saju says", x.about.title], ["In love", x.inLove.title], ["My type", /^.+?[.!?](?=\s|$)|^.+/.exec(x.fallsFor)[0].replace(/\.$/, "")], ["2027", Y27[Pillars.element27(x.element)]]].map(([k, v]) => [k, `“${v}”`]);
  }
  return { brief, no, first, quiet, cards, sum, why, GOAT: 44 };
})();
