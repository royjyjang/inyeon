/* v46 · Reading engine: writes the 15 locked parts of "Ask your chart" from the real chart.
   Pure function: window.__READ(r, S, ctx) -> array of HTML bodies, in the same order as the part titles. */
(function(){
const EL=["Wood","Fire","Earth","Metal","Water"];
const ANI=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const MONL=["December","January","February","March","April","May","June","July","August","September","October","November"];
const sEl=s=>EL[Math.floor(s/2)],bEl=b=>["Water","Earth","Wood","Wood","Earth","Fire","Fire","Earth","Metal","Metal","Earth","Water"][b];
const EI=e=>EL.indexOf(e),gEl=(me,g)=>EL[(EI(me)+g)%5],grpOf=(me,e)=>(EI(e)-EI(me)+5)%5;
const HE=[1,0,11,10,9,8,7,6,5,4,3,2]; /* six harmonies: Rat-Ox, Tiger-Pig, Rabbit-Dog, Dragon-Rooster, Snake-Monkey, Horse-Goat */
const peach=b=> /* peach blossom */ ({0:9,4:9,8:9,2:3,6:3,10:3,5:6,9:6,1:6,11:0,3:0,7:0})[b];
const M27=[2,3,4,5,6,7,8,9,10,11,0,1].map((b,k)=>({b,s:(8+k)%10,y:b===1?2028:2027}));
const mName=m=>MONL[m.b]+(m.y===2028?" 2028":"");
const pick=(arr,seed)=>arr[((seed%arr.length)+arr.length)%arr.length];
const p=t=>`<p>${t}</p>`;
const esc2=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* voice by day-master element */
const IMG={Wood:{you:"a tree",verb:"grow",need:"room and light",soil:"the right soil"},Fire:{you:"a flame",verb:"burn",need:"air and something to light",soil:"fuel that lasts"},
 Earth:{you:"a mountain",verb:"hold",need:"time and solid ground",soil:"people who stay"},Metal:{you:"a blade",verb:"cut",need:"a clear edge and a purpose",soil:"respect"},
 Water:{you:"a river",verb:"flow",need:"a direction and depth",soil:"a bank to run between"}};
const ELV={Wood:"growth, learning and new starts",Fire:"visibility, warmth and courage",Earth:"stability, trust and patience",Metal:"structure, decisions and clean cuts",Water:"rest, insight and flexibility"};
const ELD={Wood:"start something small and new, take a class, get outside",Fire:"show your face, post, speak first, wear red or bright colors",Earth:"keep routines, eat at home, keep the promise you already made",
 Metal:"finish things, clear clutter, say a clear no",Water:"sleep more, journal, go near water, let one thing go"};
/* habit (the hard truth) and its flip side, by the dominant force in the chart */
const HAB={Peers:["You try to carry everything alone. Asking for help feels like losing, so you don't, and you end up tired and quietly resentful.","The same spine that won't ask for help is why people trust you in a crisis. You don't fold. Point that strength at one goal and let others carry the rest."],
 Expression:["You give before you're asked: advice, time, energy, words. Then you feel unseen when it isn't returned.","That outflow is talent. People remember how you made them feel. Sell it, post it, teach it, and stop giving it away for free."],
 Wealth:["You keep score. Of money, of effort, of who texted last. Control feels like safety, but it makes people pull away.","Your eye for value is rare. You see the deal everyone else misses. Use it on opportunities, not on the people you love."],
 Power:["You hold yourself to a standard nobody asked for, then punish yourself for missing it. Rest feels like failure.","Your discipline is the reason you get trusted with big things. When you aim it outward instead of at yourself, you rise fast."],
 Resource:["You wait until you feel ready. You research, plan and save the link, and the moment passes while you're still preparing.","Your depth is real. When you do move, you move with more knowledge than anyone in the room. Give yourself a deadline, not more information."]};
const LEAK={Peers:"friends and shared plans: splitting bills that weren't yours, lending, group trips you didn't want",Expression:"feelings: treats after a hard day, gifts, and subscriptions you forgot you had",
 Wealth:"too many small bets at once. Side hustles, coins and sales you jump on before the last one paid off",Power:"looking right: the better version, the nicer outfit, the upgrade so nobody judges you",Resource:"getting ready: courses, books, tools and plans you buy and never quite use"};
const PLUG={Peers:"Keep one account nobody else touches. Say “let me check my budget” before any group spend.",Expression:"Wait 48 hours before any buy over $30. Turn one thing you're good at into something people pay for.",
 Wealth:"One bet at a time. Finish, measure, then pick the next. Automate saving on payday.",Power:"Buy for use, not for image. A once-a-month “no-buy week” resets you fast.",Resource:"Finish before you buy the next one. Spend on action (a coach, a deadline), not more information."};
const ATTR={Peers:"people who feel like equals and best friends",Expression:"people who love your energy and want to be cared for",Wealth:"lively, social people who make life feel like an event",
 Power:"steady, serious people who want to protect you",Resource:"gentle, supportive people who look after you"};
const CAREER={Peers:"teams, sports, partnerships and anything competitive",Expression:"content, food, teaching, design, performing, anything where your output is seen",
 Wealth:"sales, trading, business, marketing and deals",Power:"management, law, government, medicine and big organizations",Resource:"research, education, writing, counseling and planning"};
const SECRET={Wood:["The thing you keep pruning back is the branch that would have flowered.","You were never late. You were growing roots nobody could see."],
 Fire:["The room you're afraid to walk into is already waiting for you to light it.","Your warmth is not too much. It was just in the wrong room."],
 Earth:["You don't have to hold everyone up to deserve being held.","The ground you've been building is ready. Stand on it."],
 Metal:["The cut you're afraid to make is the one that sets you free.","Your sharpness was never cruelty. It was clarity, and someone needs it."],
 Water:["You already know the answer. You've been waiting for permission. This is it.","The quiet you keep running from is where your next idea lives."]};

window.__READ=function(r,S,ctx){
 const P=r.P,ds=P.day[0],db=P.day[1],me=sEl(ds),ue=r.useEl,gd=r.gd,seed=r.bnum+(S.q||"").length;
 const nm=S.name?esc2(S.name):"you",Nm=S.name?esc2(S.name):"You",I=IMG[me];
 const {key,hard,C}=ctx,kM=mName(key),hM=mName(hard);
 /* counts of the five elements */
 const L=[P.year,P.month,P.day].concat(P.hour?[P.hour]:[]),cnt={};EL.forEach(e=>cnt[e]=0);L.forEach(x=>{cnt[sEl(x[0])]++;cnt[bEl(x[1])]++});
 const strong=!!r.strong;
 /* love star: Wealth for men, Power for women, both otherwise */
 const lsG=gd==="m"?[2]:gd==="f"?[3]:[2,3],lsEl=lsG.map(g=>gEl(me,g));
 const pk=peach(db),har=HE[db];
 const scoreM=m=>(lsEl.includes(sEl(m.s))?2:0)+(lsEl.includes(bEl(m.b))?1:0)+(m.b===har?3:0)+(m.b===pk?2:0)-(Math.abs(m.b-db)===6?5:0);
 const loveM=M27.slice().sort((a,b)=>scoreM(b)-scoreM(a)||M27.indexOf(a)-M27.indexOf(b))[0];
 const loveWhy=loveM.b===har?`its ${ANI[loveM.b]} energy locks together with your ${ANI[db]} day, the classic Korean sign of a bond forming`:loveM.b===pk?`it's your peach-blossom month, when people notice you more than usual`:`your love star, ${lsEl[0]}, rules that month`;
 const lM=mName(loveM),week=["first","second","third","last"][seed%4];
 const gM=(gs)=>{const els=gs.map(g=>gEl(me,g));return M27.filter(m=>m!==hard&&(els.includes(sEl(m.s))||els.includes(bEl(m.b)))).sort((a,b)=>(els.includes(sEl(b.s))?2:0)-(els.includes(sEl(a.s))?2:0))[0]||key};
 const careerM=gM([3,2]),studyM=gM([4]),launchM=gM([1,2]),moneyM=gM([2]);
 const yG=grpOf(me,"Fire"),y27fav=(ue==="Fire"||gEl(ue,4)==="Fire"),Y=window.__DB&&__DB.Y27?__DB.Y27[y27fav?"fav":"hard"][yG]:"";
 const dom=r.dom||"Peers",BM=window.__H&&__H.BMAIN?__H.BMAIN[db]:null,spG=grpOf(me,BM!=null?sEl(BM):bEl(db)),spI=spG*2+(BM!=null&&BM%2!==ds%2?1:0);
 const TGP=window.__DB&&__DB.TGP?__DB.TGP:null,spLine=TGP&&TGP[spI]?TGP[spI][2]:"";
 const usG=["Peers","Expression","Wealth","Power","Resource"][grpOf(me,ue)];
 /* question classifier */
 const q=(S.q||"").toLowerCase(),kind=/back|ex\b|again|return|reunit/.test(q)?"back":/meet|soulmate|person|marr|love|crush|date|relationship|boyfriend|girlfriend|partner|him|her\b/.test(q)?"love":
  /quit|job|career|work|boss|promot|interview|hire|business|startup|launch/.test(q)?"work":/money|rich|debt|invest|salary|income|crypto|stock/.test(q)?"money":/exam|test|school|study|college|univers|grade/.test(q)?"study":/move|abroad|travel|visa|city|country/.test(q)?"move":/health|sick|body|weight|sleep/.test(q)?"health":"open";
 const lean=(ue===sEl(key.s))?"yes":"wait";
 const QA={
  back:[`Your chart doesn't read the other person. It reads you, and right now it says you're not done with the lesson, not necessarily with them.`,
   `${lM} is your strongest month for love in 2027 (${loveWhy}). If a door reopens, that's when. Before then, contact tends to repeat the old pattern rather than fix it.`,
   `${hM} is the month not to send the long message. If you're still asking in ${kM}, your answer is in how you feel when they're quiet, not when they reply.`],
  love:[`Short answer: ${lM}. Your chart's love timing peaks there because ${loveWhy}.`,
   `The person who fits you carries ${ue}: ${ELV[ue]}. You'll notice them less by sparks and more by how calm you are around them.`,
   `Your part is simple: in ${kM}, say yes to plans you'd normally skip. Saju opens doors. You still have to walk through.`],
  work:[`Your chart leans <b>${lean==="yes"?"yes, but on your timing":"not yet"}</b>. ${lean==="yes"?`Your balancing element, ${ue}, is strong in ${kM}, so moves made then land well.`:`The month that carries your balancing element is ${kM}. Big moves before then cost more than they should.`}`,
   `Your chart is built for ${CAREER[usG]}. If the answer to your question moves you toward that, it's the right move even if it's scary.`,
   `Your window to act is ${careerM===hard?kM:mName(careerM)}. Keep ${hM} quiet: no resignations, no signing, no big announcements.`],
  money:[`Money comes to ${S.name?esc2(S.name):"you"} through ${strong?"bold, direct moves":"people and patience, not lone bets"}. ${strong?"Your chart can hold risk.":"Your chart is lighter, so slow and steady wins."}`,
   `Your money month in 2027 is ${mName(moneyM)}: ask, sell, negotiate then. ${hM} is the month money leaks; delay big purchases.`,
   `The leak to watch: ${LEAK[dom]}.`],
  study:[`Your study luck peaks in ${mName(studyM)}, when Resource energy, the element of learning, is strongest for you.`,
   `You learn best by ${me==="Fire"||me==="Wood"?"teaching it back out loud":"slow repetition and clean notes"}. Cramming in ${hM} works against you.`,
   `If the question is “will I pass?”, your chart says the deciding factor is the last six weeks, not talent.`],
  move:[`Movement is written into ${["Tiger","Monkey","Snake","Pig"].includes(ANI[db])?"your day pillar itself. You're one of the travel types":"your 2027 more than your birth chart. It's a chosen move, not a forced one"}.`,
   `The best window to move or apply is ${kM}. Avoid finalizing in ${hM}; papers signed then tend to need redoing.`,
   `Go toward the ${ctx.dir||"direction of your lucky element"}, in saju terms. It's the direction your chart breathes easiest.`],
  health:[`Saju isn't medicine, so take this as reflection, not advice. Your chart runs ${cnt[me]>=3?"hot on your own element and needs balance":"light on your own element, so rest is your real fuel"}.`,
   `The month to protect your energy is ${hM}. The month to start a new habit is ${kM}.`,
   `Your balancing element is ${ue}: ${ELD[ue]}.`],
  open:[`You asked something only you can answer, so here's what your chart adds: ${kM} is when ${ue} energy is strongest for you, and that's when the answer gets clearer.`,
   `Until then, ${ELD[ue]}. That's ${ue} in daily life, and it's what your chart has been missing.`,
   `The month to avoid deciding is ${hM}. Write the question down now and read it again in ${kM}. You'll be surprised how different it looks.`]};
 const qa=QA[kind];
 const out=[];
 out.push(p(qa[0])+p(qa[1])+p(qa[2]));
 /* love parts */
 const LV={
  single:[[`Your next person shows up around <b>${lM}</b>, because ${loveWhy}.`,`It won't feel dramatic. ${Nm} will probably notice that you're calmer around them than usual, and that's the sign.`,`What helps: be visible in ${kM}. Say yes to one plan a week you'd normally skip.`],
   [`Not in an app chat that goes nowhere, and not at a party. Your chart points to ${ue==="Wood"?"a class, a course or something you're learning":ue==="Fire"?"an event, a concert or something you're performing at":ue==="Earth"?"a friend of a friend, family or someone local":ue==="Metal"?"work, a project or someone you meet through a decision you make":"travel, a quiet place or a late-night conversation"}.`,`It's where ${ue} lives, your balancing element. People who carry it feel like home to you.`],
   [`You keep falling for ${ATTR[dom]}.`,`It hurts because that type reflects your own strongest energy back at you. It's exciting, but it doubles your weak spot instead of balancing it.`,`The one who lasts brings ${ue}: ${ELV[ue]}. Less fireworks, more peace.`]],
  crush:[[`Your charts can't be read without their birthday (try the free match test). But your own chart says your pull is strongest in <b>${lM}</b>.`,`If they're giving you mixed signals now, that's timing, not a no. ${hM} is the month signals look worst; don't decide anything about them then.`],
   [`The ${week} week of <b>${lM}</b>.`,`That's when ${loveWhy}. Pick a day with ${ue} energy that week (your good-days list shows them) and keep it casual.`],
   [`Don't explain yourself. ${["Peers","Power"].includes(dom)?"You tend to over-justify":"You tend to say how you feel all at once"}, and it puts pressure on them.`,`Ask one easy question and let them come toward you. ${I.you[0].toUpperCase()+I.you.slice(1)} doesn't chase; it ${I.verb}s.`]],
  dating:[[`2027 ${y27fav?"supports":"tests"} this relationship. ${Y}`,`The peak month is ${lM}: plan something new together then. Trips and first-time experiences bond you most.`],
   [`Your next fight is most likely in <b>${hM}</b>, when the month clashes with your day pillar, the seat of your partner in saju.`,`It'll start over something small: plans, money, tone. The skip: say what you need before you're tired, not after.`],
   [`Your spouse seat (day branch ${ANI[db]}) says: ${spLine||"you need a partner who feels like an equal."}`,`If they bring ${ue} into your life (${ELV[ue]}), the chart leans yes. If they mostly mirror your own energy, it's fun but fragile.`]],
  married:[[`What your partner needs this year: ${ELD[ue].split(",")[0]}, together.`,`Your spouse seat says: ${spLine||"you work best as equals."} In 2027, they'll notice effort more than gifts.`],
   [`<b>${hM}</b>. That month clashes with your day pillar, the seat of your marriage in saju.`,`Expect stress from outside the relationship: work, family, money. Treat it as the two of you against the month, not each other.`],
   [`Your way back to the spark is ${ue}: ${ELV[ue]}.`,`In practice: ${ue==="Fire"?"go out, dress up, do something loud":ue==="Water"?"a quiet trip, long talks, no phones":ue==="Wood"?"learn something new together":ue==="Metal"?"plan something precise and keep it, like a ritual":"cook together and stay in"}. Try it in ${lM}.`]],
  complicated:[[`Your chart leans toward <b>${scoreM(loveM)>=3?"staying, if it changes":"going, gently"}</b>.`,`It's not about them. Your chart says you grow when ${ue} is around you. Ask yourself honestly if this person brings ${ELV[ue]}, or drains it.`],
   [HAB[dom][0],`In love, that habit picks the same kind of situation again and again until you choose differently.`],
   [`<b>${lM}</b>. ${loveWhy[0].toUpperCase()+loveWhy.slice(1)}.`,`Until then, you don't have to decide. You just have to stop deciding every night.`]]};
 (LV[S.love]||LV.single).forEach(a=>out.push(a.map(p).join("")));
 /* work parts */
 const WK={
  student:[[`Your strongest study months: <b>${mName(studyM)}</b> and ${kM}. Your weakest: ${hM}.`,`Put mock exams in your strong months, and review (not new material) in ${hM}.`],
   [`Your chart is built for ${CAREER[usG]}.`,`That's your balancing force, ${usG}. A path that uses it gives you energy instead of draining it.`],
   [HAB[dom][0],`The fix is one small win a day, finished, not perfect. Your chart refuels on ${ue}: ${ELD[ue]}.`]],
  job:[[`Your chart says <b>${lean==="yes"?"stay until "+kM+", then move if you still want to":"stay for now"}</b>.`,`${Y}`,`Quitting in ${hM} is the move to avoid.`],
   [`<b>${mName(careerM)}</b>.`,`That's when ${gEl(me,3)} and ${gEl(me,2)} energy, the elements of status and pay in your chart, is strongest. Ask then, with numbers.`],
   [`The ${dom==="Power"?"micromanager":dom==="Peers"?"credit-taker":dom==="Expression"?"rule-quoter":dom==="Wealth"?"rival who smiles":"loud one who decides fast"}.`,`They press on your weak spot. Keep it short, written and polite, and don't take it home.`]],
  own:[[`Your chart ${strong?"can carry your own thing. You have the strength for risk":"can do it with a partner more than alone. Your energy runs lighter"}.`,`Your chart is built for ${CAREER[usG]}. If your thing uses that, the honest answer is yes.`],
   [`<b>${mName(launchM)}</b> for launching. ${mName(moneyM)} for raising prices.`,`Avoid launching or signing in ${hM}.`],
   [`You need someone who brings ${ue}: ${ELV[ue]}.`,`Avoid a partner who's a copy of you. Two people with the same strengths split the same money.`]],
  hunting:[[`<b>${mName(careerM)}</b>.`,`That's your strongest month for offers. Apply widely in the six weeks before it.`,`${hM} is slow. Use it to sharpen your CV, not to judge yourself.`],
   [`Jobs in ${CAREER[usG]}.`,`That's your balancing force. You'll last longer and get noticed faster there than anywhere that pays a bit more.`],
   [`Lead with ${me==="Fire"||me==="Wood"?"energy and a story":me==="Metal"?"one clear result with a number":me==="Earth"?"reliability and an example of loyalty":"curiosity and a smart question"}. It's how ${I.you} wins a room.`,`Wear a touch of ${{Wood:"green",Fire:"red",Earth:"yellow or beige",Metal:"white",Water:"navy"}[ue]} and pick an interview day with ${ue} energy if you can.`]],
  break:[[`<b>${kM}</b>.`,`Start small: two days a week before going full-time. ${I.you[0].toUpperCase()+I.you.slice(1)} needs ${I.need}, not a sprint.`],
   [`Toward ${CAREER[usG]}.`,`That's your balancing force, and the reason the old path tired you out.`],
   [`${ELD[ue][0].toUpperCase()+ELD[ue].slice(1)}.`,`That's ${ue}, your missing element, in daily life. Three weeks of it and you'll feel the switch.`]]};
 (WK[S.work]||WK.job).forEach(a=>out.push(a.map(p).join("")));
 /* 2027 */
 out.push(p(sEl(key.s)===ue||bEl(key.b)===ue?`${kM} carries ${sEl(key.s)} over ${bEl(key.b)}, and ${ue} is your balancing element. It's the month your chart breathes easiest.`:`2027 is light on ${ue}, your balancing element, so your best month is the one that hurts you least and helps you most: ${kM}.`)+p(`Use it for the thing you've been putting off. ${S.love==="single"||S.love==="crush"?"Say yes to people.":""} ${S.work==="own"||S.work==="hunting"?"Apply, launch, ask.":"Ask for what you want."}`)+p(Y));
 out.push(p(`${hM} ${Math.abs(hard.b-db)===6?`clashes with your ${ANI[db]} day pillar. In saju, a clash shakes whatever is in that seat: your home, your partner, your routine.`:`works against your balancing element.`}`)+p(`Don't quit, sign, move or break up that month. Postpone by a few weeks if you can.`)+p(`Do instead: ${ELD[ue]}.`));
 /* money */
 out.push(p(`Your money leaks through ${LEAK[dom]}.`)+p(`The plug: ${PLUG[dom]}`)+p(`Your money month in 2027 is ${mName(moneyM)}. Your money element is ${gEl(me,2)}; ${cnt[gEl(me,2)]?`you have ${cnt[gEl(me,2)]} of it in your chart, so earning comes naturally when you use it`:"your chart has none, so money comes through skill and people, not luck. That's a good thing: it lasts"}.`));
 /* hard truth + good news */
 out.push(p(HAB[dom][0])+p(`It comes from having a lot of ${dom} energy in your chart. Strong in one force means you lean on it even when it hurts you.`));
 out.push(p(HAB[dom][1])+p(`And your balancing element, ${ue}, is the cure: ${ELD[ue]}.`));
 /* 10-year cycle */
 if(C){const ce=sEl(C.s),fav=ce===ue||gEl(ce,1)===ue||ce===gEl(ue,4),DY=window.__DB&&__DB.DY?__DB.DY[fav?"fav":"hard"][grpOf(me,ce)]:"";
  out.push(p(`From age ${C.a0} to ${C.a0+9} you're in a ${ce} decade.`)+p(DY)+p(fav?`This is one of your stronger decades. What you build now pays for the next one.`:`It's a training decade. Skills and people you collect now are what the next decade cashes in.`))}
 else out.push(p(`Add your birth time and gender for exact cycle ages. Your current decade still leans on ${ue}.`));
 /* people */
 out.push(p(`You attract ${ATTR[dom]}.`)+p(`You should look for people who carry ${ue}: ${ELV[ue]}. In Korean animal signs, your easiest matches are the ${(window.__H&&__H.MATCH?__H.MATCH[db]:[HE[db]]).map(b=>ANI[b]).join(", ")}.`)+p(`The one to be careful with: the ${ANI[(db+6)%12]}. Not a bad person, just your opposite. Fun first, hard work later.`));
 /* secret */
 out.push(`<p class="secret">“${pick(SECRET[me],seed)}”</p>`);
 return out};
})();
