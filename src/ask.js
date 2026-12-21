/* v45 · "Ask your chart" reading flow + today's talisman pick + end-of-result recommendations.
   No server: everything is computed in the browser. Paid unlock = "Opening soon" intent counter. */
(function(){
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const track=n=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:"click-"+n,title:n,event:true})}catch(e){}};
const tab=g=>{const b=document.querySelector('#tabs [data-g='+g+']');b&&b.click()};
const ROM=["Gap","Eul","Byeong","Jeong","Mu","Gi","Gyeong","Sin","Im","Gye"];
const BROM=["ja","chuk","in","myo","jin","sa","o","mi","sin","yu","sul","hae"];
const ANI=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const EL=["Wood","Fire","Earth","Metal","Water"];
const sEl=s=>EL[Math.floor(s/2)],bEl=b=>["Water","Earth","Wood","Wood","Earth","Fire","Fire","Earth","Metal","Metal","Earth","Water"][b];
const pil=(s,b)=>`${ROM[s]}-${BROM[b]} · ${sEl(s)} ${ANI[b]}`;
const MON=["Dec","Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov"];
const MONL=["December","January","February","March","April","May","June","July","August","September","October","November"];
/* 2027 months: Feb (Tiger) .. Jan 2028 (Ox). Year 2027 = Jeong-mi, first month Im-in. */
const M27=[2,3,4,5,6,7,8,9,10,11,0,1].map((b,k)=>({b,s:(8+k)%10,y:b===1?2028:2027}));
const PRODUCTS={ /* one engine, many products: add a product = add titles */
 ask:{name:"Your question, answered",lab:"Korean birth chart reading",parts:16}
};
const LOVE=[["single","Single"],["crush","Have a crush"],["dating","Dating"],["married","Married"],["complicated","It's complicated"]];
const WORK=[["student","Student"],["job","Working a job"],["own","Building my own thing"],["hunting","Looking for work"],["break","Taking a break"]];
const EXQ=["Will we get back together?","Should I quit my job this year?","When will I meet my person?","Is 2027 my year for money?"];
const LT={
 single:[["💘","Love","When your next person shows up"],["🧭","Love","Where you'll meet them (it's not where you think)"],["🚩","Love","The type you keep falling for, and why it hurts"]],
 crush:[["💌","Love","Do they feel it too? What your charts say"],["⏰","Love","The week to make your move"],["🙊","Love","The one thing not to say to them"]],
 dating:[["💞","Love","Where this relationship is heading in 2027"],["🌧️","Love","Your next fight, and how to skip it"],["💍","Love","Is this the long-term one?"]],
 married:[["🏡","Love","What your partner needs from you this year"],["🌧️","Love","The season your home gets tested"],["🔥","Love","How to bring the spark back, your chart's way"]],
 complicated:[["🌀","Love","Stay or go? What your chart leans toward"],["🔁","Love","Why this keeps happening to you"],["🕊️","Love","The month things finally get clear"]]};
const WT={
 student:[["📚","Study","Your exam luck month by month"],["🎯","Study","The major or path your chart is built for"],["😮‍💨","Study","Why you burn out, and the fix"]],
 job:[["💼","Work","Stay or leave? Your 2027 career call"],["📈","Work","Your raise or promotion window"],["🧑‍💼","Work","The coworker type that drains you"]],
 own:[["🚀","Work","Will your own thing work? The honest answer"],["🗓️","Work","Your best month to launch or raise prices"],["🤝","Work","The partner you need (and the one to avoid)"]],
 hunting:[["🔑","Work","The month your offer is most likely"],["🧩","Work","The kind of job that actually fits your chart"],["🗣️","Work","How to win the interview, your chart's way"]],
 break:[["🌱","Work","When to start again, and how"],["🧭","Work","The new direction your chart points to"],["🔋","Work","How to refill your energy before you go"]]};
const LIB="inyeon-readings";
const lib=()=>{try{return JSON.parse(localStorage.getItem(LIB)||"[]")}catch(e){return[]}};
const saveLib=x=>{try{const L=lib().filter(r=>r.id!==x.id);L.unshift(x);localStorage.setItem(LIB,JSON.stringify(L.slice(0,10)))}catch(e){}};
let S={love:null,work:null,q:"",name:""},root;
/* v46 · paid unlock. Fill the two Gumroad links when the products exist; codes live on the Gumroad receipt. */
const PAY={g5:"https://seoulite74.gumroad.com/l/readings5",g1:"https://seoulite74.gumroad.com/l/reading1",codes:{"0ec3cfc01d3c30c0d5bb90d3a23e3c5ff63c41fa908973541444623cc8e6b859":5,"201dd5c64c80141511ab53be135e5da42c65ed53521cbfd74a1e146af3a49064":1}}; /* codes: {sha256(CODE): credits} */
const CR="inyeon-credits",UL="inyeon-unlocked";
/* memory fallback: if storage is blocked (some private modes), a paid unlock still works for this visit */
const MEM={cr:null,ul:null,codes:null};
const cred=()=>{try{const v=localStorage.getItem(CR);if(v!=null)return+v||0}catch(e){}return MEM.cr||0};
const setCred=n=>{MEM.cr=Math.max(0,n);try{localStorage.setItem(CR,String(MEM.cr))}catch(e){}};
const opened=()=>{try{const v=localStorage.getItem(UL);if(v)return JSON.parse(v)}catch(e){}return MEM.ul||[]};
const isOpen=id=>opened().includes(id)||(MEM.ul||[]).includes(id);
const markOpen=id=>{const L=opened();if(!L.includes(id))L.push(id);MEM.ul=L.slice(-50);try{localStorage.setItem(UL,JSON.stringify(MEM.ul))}catch(e){}};
const usedCodes=()=>{try{const v=localStorage.getItem("inyeon-codes");if(v)return JSON.parse(v)}catch(e){}return MEM.codes||[]};
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
const top=()=>`<div class="top"><span>INYEON</span><button class="x" aria-label="Close" type="button">×</button></div>`;
function shell(html){if(!root){root=document.createElement("div");root.id="ask";document.body.appendChild(root)}
 root.hidden=false;document.documentElement.style.overflow="hidden";root.innerHTML=`<div class="w">${top()}${html}</div>`;root.scrollTop=0;
 root.querySelector(".x").onclick=close}
function close(){if(root)root.hidden=true;document.documentElement.style.overflow=""}
function open(src){track("ask-open-"+(src||"x"));const r=window.__R;
 if(!r){tab("today");setTimeout(()=>{const b=$("bd");b&&b.scrollIntoView({behavior:"smooth",block:"center"});b&&b.focus()},80);window.__W&&__W.toast&&__W.toast("Enter your birthday first. Then ask your chart anything.");return}
 form()}
function form(){const r=window.__R,L=lib().filter(x=>String(x.id).split("|")[0]===String(r.bnum));
 shell(`<div class="lab">Ask your chart · first 2 parts free</div>
 <h1>What's on your mind, <i>${esc(r.btype)}</i>?</h1>
 <p class="lede">Three quick taps. We read your four pillars against it and write you a 17-part reading.</p>
 ${L.length?`<div class="lib"><div class="lab" style="color:#6b5f57">Your readings</div>${L.slice(0,3).map(x=>`<button type="button" data-id="${x.id}">${esc(x.q||"My reading")}<br><small>${new Date(x.t).toLocaleDateString(undefined,{month:"short",day:"numeric"})} · ${esc(x.bt)}</small></button>`).join("")}</div>`:""}
 <div class="q"><div class="lab">1 of 3 · Love</div><h3>Where's your heart right now?</h3><div class="chips" data-k="love">${LOVE.map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div>
 <div class="q"><div class="lab">2 of 3 · Work</div><h3>And your days?</h3><div class="chips" data-k="work">${WORK.map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div>
 <div class="q"><div class="lab">3 of 3 · Your question</div><h3>Ask one thing, in your words</h3><textarea id="askQ" maxlength="140" placeholder="e.g. ${EXQ[0]}"></textarea><div class="ex">${EXQ.map(e=>`<button type="button">${e}</button>`).join("")}</div>
 <div style="margin-top:12px"><input type="text" id="askN" maxlength="20" placeholder="Your first name (optional)" autocomplete="given-name"></div></div>
 <button class="go" id="askGo" type="button" disabled>Read my chart</button>
 <p class="fine">Your birthday stays in this browser. Korean saju for reflection and fun.</p>`);
 root.querySelectorAll(".chips").forEach(c=>c.onclick=e=>{const b=e.target.closest("button");if(!b)return;c.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));S[c.dataset.k]=b.dataset.v;navigator.vibrate&&navigator.vibrate(6);ok()});
 const q=$("askQ");root.querySelectorAll(".ex button").forEach(b=>b.onclick=()=>{q.value=b.textContent;ok()});q.oninput=ok;
 root.querySelectorAll(".lib button").forEach(b=>b.onclick=()=>{const x=lib().find(y=>y.id===b.dataset.id);if(x){S={love:x.love,work:x.work,q:x.q,name:x.name};report(true)}});
 function ok(){$("askGo").disabled=!(S.love&&S.work)}
 $("askGo").onclick=()=>{S.q=q.value.trim();S.name=$("askN").value.trim();track("ask-read");
  shell(`<div class="load"><div class="orb"></div><b>Reading your four pillars…</b></div>`);setTimeout(()=>report(false),1300)}}
function keyMonths(r){const ue=r.useEl,db=r.P.day[1];
 const good=M27.filter(m=>sEl(m.s)===ue&&Math.abs(m.b-db)!==6);const key=good[0]||M27.find(m=>bEl(m.b)===ue)||M27[5];
 const hard=M27.find(m=>Math.abs(m.b-db)===6)||M27.find(m=>m!==key&&sEl(m.s)!==ue&&EL.indexOf(sEl(m.s))===(EL.indexOf(ue)+3)%5)||M27[10];
 return{key,hard}}
function report(fromLib){const r=window.__R,H=window.__H,DB=window.__DB,GX=window.__GEOK||{},P=r.P,ds=P.day[0],db=P.day[1];
 const di=(()=>{for(let i=0;i<60;i++)if(i%10===ds&&i%12===db)return i;return 0})();
 const nm=S.name||"you",Nm=S.name||"You",{key,hard}=keyMonths(r),kM=MONL[key.b]+" "+key.y,hM=MONL[hard.b]+" "+hard.y;
 const C=(window.__DY||{}).cur,strong=(GX.ratio||0)>=0.5;
 const id=[r.bnum,S.love,S.work,S.q].join("|");if(!fromLib)saveLib({id,t:Date.now(),bt:r.btype,love:S.love,work:S.work,q:S.q,name:S.name});
 const day=DB&&DB.DAY?DB.DAY[di]:"";const big=DB&&DB.GEOK&&GX.gk!=null?DB.GEOK[GX.gk][strong?0:1]:"";
 const p1=[`In Korean saju, the day you were born is the heart of your chart. Yours is ${pil(ds,db)}${S.name?", "+esc(S.name):""}.`,esc(day)].filter(Boolean);
 const p2=[esc(big),`Here's the part people miss about ${S.name?esc(S.name):"you"}: the element that balances your chart is <b>${r.useEl}</b>. When ${r.useEl} shows up in a year, a month or a person, things move. And in 2027, it shows up strongest in <b>${kM}</b>.`].filter(Boolean);
 const qT=S.q?[["❓","Your question",`“${esc(S.q)}” — what your chart says`]]:[["❓","Your question","The question you didn't ask, answered anyway"]];
 const T=[...qT,...LT[S.love],...WT[S.work],
  ["📅","2027",`Why ${kM} is your month`],["⚠️","2027",`${MON[hard.b]} ${hard.y}: the month to sit still`],
  ["💸","Money","Where your money leaks, and how to plug it"],
  ["🩹","The hard truth","The habit that keeps costing you"],["🤍","The good news","…and why that same habit is your gift"],
  ["⏳","Your 10-year cycle",C?`Age ${C.a0} to ${C.a0+9}: what this decade is for`:"What this decade of your life is for"],
  ["🧲","People","Who you attract, and who you should"],
  ["🔐","Only for you","One secret line, just for "+(S.name?esc(S.name):"you")]];
 const OPEN=isOpen(id),BODY=OPEN&&window.__READ?__READ(r,S,{key,hard,C}):null;
 const lock=(x,i)=>BODY?`<div class="sec op${i===T.length-1?" sec2":""}"><div class="lab">${String(i+3).padStart(2,"0")} · ${x[1]}</div><h2><em>${x[0]}</em>${x[2]}</h2>${BODY[i]||""}</div>`:`<div class="lk${i===T.length-1?" sec2":""}"><div class="lab">${String(i+3).padStart(2,"0")} · ${x[1]}</div><h2><em>${x[0]}</em>${x[2]}</h2><div class="bars"><i style="width:96%"></i><i style="width:88%"></i><i style="width:64%"></i></div></div>`;
 const parts=T.length+2;
 shell(`<div class="ahero"><div class="lab">${PRODUCTS.ask.lab}</div><h1>${S.name?esc(S.name)+", the ":"The "}<i>${esc(r.btype.replace(/^the /i,""))}</i></h1>
 <div class="meta"><span>${LOVE.find(x=>x[0]===S.love)[1]}</span><span>${WORK.find(x=>x[0]===S.work)[1]}</span><span>No. ${r.bnum} of 60</span></div></div>
 ${S.q?`<div class="asked"><div class="lab" style="font-style:normal;margin-bottom:4px">You asked</div>“${esc(S.q)}”</div>`:""}
 <div class="ev"><div class="lab" style="color:#6b5f57">What we read first <span class="free">FREE</span></div>
  <div class="row"><span>Your day pillar (you)</span><b>${pil(ds,db)}</b></div>
  <div class="row"><span>Your balancing element</span><b>${r.useEl}</b></div>
  ${C?`<div class="row"><span>Your 10-year cycle now</span><b>${pil(C.s,C.b)}</b></div>`:""}
  <div class="row"><span>2027 year</span><b>${pil(3,7)}</b></div>
  <div class="row hot"><span>Your key month</span><b>${kM}</b></div></div>
 <p class="note">Real calculation from your birthday. The meaning is in the parts below.</p>
 <div class="sec"><div class="lab">01 · Who you are <span class="free">FREE</span></div><h2>${esc(r.btype)}, explained</h2>${p1.map(t=>`<p>${t}</p>`).join("")}</div>
 <div class="sec"><div class="lab">02 · The big picture <span class="free">FREE</span></div><h2>${esc(GX.jong||GX.geok||"Your pattern")}</h2>${p2.map(t=>`<p>${t}</p>`).join("")}</div>
 <div class="cnt">${OPEN?`All ${parts} parts are open. Yours to keep 🤍`:`${T.length} more parts are ready for ${S.name?esc(S.name):"you"} 👇`}</div>
 ${T.map(lock).join("")}
 ${OPEN?"":`<div class="price" id="askPrice"><div class="lab">Unlock all ${parts} parts</div><h3>Read the rest of your answer</h3>
  <div class="opt on" data-p="5"><i></i><div><b>5 readings<span class="best">BEST</span></b>$0.99 each · ask 4 more questions later</div><span class="p">$4.99</span></div>
  <div class="opt" data-p="1"><i></i><div><b>This reading only</b>All ${parts} parts, yours to keep</div><span class="p">$1.99</span></div>
  <button class="go" id="askBuy" type="button" style="background:#3e2723;color:#fff">Opening soon · I want this</button>
  <div id="askThx"></div>
  <div class="code"><button type="button" id="askHave">I have a code</button><div id="askCodeBox" hidden><input type="text" id="askCode" placeholder="INYEON-…" autocomplete="off" autocapitalize="characters"><button type="button" id="askUse">Unlock</button></div></div>
  <p class="fine" style="margin-top:10px">Unused readings: full refund within 7 days.</p></div>`}
 <button class="go" id="askShare" type="button" style="background:#fff;margin-top:22px">Share my type and question</button>
 <div class="rec"><div class="lab">You might also like</div><h3>Picked for your chart</h3><div id="askRec"></div></div>
 <p class="fine" style="margin-top:30px">INYEON · Made in Seoul<br>Korean saju reading for reflection and fun. Not financial, medical or legal advice.</p>
 ${OPEN?"":`<div class="sticky"><button type="button" id="askStick">Unlock all ${parts} parts · from $0.99</button></div>`}`);
 if(OPEN){$("askShare").onclick=shareFn;const m=document.createElement("div");m.className="more2";const n=cred();
  m.innerHTML=`<b>Still wondering about something?</b><p>Ask your chart the next question. ${n?`You have ${n} reading${n>1?"s":""} left.`:"Your first 2 parts are always free."}</p><button type="button" class="go">Ask another question</button>`;
  $("askShare").before(m);m.querySelector("button").onclick=()=>{track("ask-again");S={love:S.love,work:S.work,q:"",name:S.name};form()};rec(r,true);return}
 const N=cred(),bb=$("askBuy");
 if(N>0){bb.textContent=`Unlock with 1 reading · ${N} left`;bb.style.background="#b8432f";root.querySelectorAll(".opt").forEach(o=>o.style.display="none")}
 else if(PAY.g5)bb.textContent="Unlock now";
 root.querySelectorAll(".opt").forEach(o=>o.onclick=()=>{root.querySelectorAll(".opt").forEach(x=>x.classList.toggle("on",x===o))});
 $("askStick").onclick=()=>{track("ask-sticky");$("askPrice").scrollIntoView({behavior:"smooth",block:"center"})};
 $("askBuy").onclick=()=>{const p=root.querySelector(".opt.on").dataset.p;
  if(cred()>0){setCred(cred()-1);markOpen(id);track("ask-unlock-credit");report(true);return}
  const url=p==="5"?PAY.g5:PAY.g1;if(url){track("ask-buy-"+p);try{localStorage.setItem("inyeon-pending",id)}catch(e){}window.open(url,"_blank","noopener");
   $("askThx").innerHTML=`<div class="thanks"><b>Checkout opened in a new tab.</b><br>Your unlock code is on the Gumroad receipt (and in your email). Come back here and tap “I have a code”.</div>`;$("askHave").click();return}
  track("ask-want-"+p);try{localStorage.setItem("inyeon-ask-want",p)}catch(e){}
  $("askThx").innerHTML=`<div class="thanks"><b>Thank you. You're early.</b><br>Reading sales open very soon. Your ${parts}-part reading is saved in “Your readings”, so it'll be here when we open. Follow <b>@inyeon.korea</b> to hear first.</div>`;$("askBuy").disabled=true};
 $("askHave").onclick=()=>{$("askCodeBox").hidden=false;$("askCode").focus()};
 $("askUse").onclick=async()=>{const c=$("askCode").value.trim().toUpperCase().replace(/\s+/g,"");if(!c)return;
  let h="";try{h=await sha(c)}catch(e){}
  const n=PAY.codes[h];if(!n){track("ask-code-bad");$("askThx").innerHTML=`<div class="thanks">That code didn't work. Check for typos, or email <b>inyeon.seoul@gmail.com</b> with your receipt and we'll fix it fast.</div>`;return}
  const U=usedCodes();if(U.includes(h)){$("askThx").innerHTML=`<div class="thanks">This code was already used on this device.</div>`;return}
  U.push(h);MEM.codes=U;try{localStorage.setItem("inyeon-codes",JSON.stringify(U))}catch(e){}
  setCred(cred()+n-1);markOpen(id);track("ask-code-ok-"+n);report(true)};
 $("askShare").onclick=shareFn;
 function shareFn(){return shareIt()}
 async function shareIt(){track("ask-share");const url=location.origin+location.pathname+"?ref=ask";const text=`I'm the ${r.btype}, No. ${r.bnum} of 60 Korean birth types. I asked my chart: “${S.q||"what 2027 holds"}”. What's your type?`;
  try{if(navigator.share){await navigator.share({title:"My Korean birth type",text,url});return}}catch(e){return}
  try{await navigator.clipboard.writeText(text+" "+url);$("askShare").textContent="Copied. Paste it anywhere ✨"}catch(e){}};
 rec(r,true)}
/* ---------- recommendations (end of every result) ---------- */
const TALPICK={Wood:"bloom",Fire:"ticket",Earth:"money",Metal:"pass",Water:"peace"};
const TALN={bloom:"Two in Bloom",ticket:"The Front Row",money:"The Old Coin",pass:"The Opening Gate",peace:"The Long Pine",reunion:"The Retied Knot"};
function talFor(r){const L=S.love,W=S.work;
 if(L==="complicated")return"reunion";if(L==="dating"||L==="married")return"bloom";if(W==="student"||W==="hunting")return"pass";if(W==="own"||W==="job")return"money";
 return TALPICK[r.useEl]||"peace"}
function rec(r,inAsk){const el=inAsk?$("askRec"):null;if(!el)return;const t=talFor(r);
 const items=[
  {ic:`<img src="img/n/${t}_s.webp" alt="">`,bg:"#fbe9c6",b:`${TALN[t]} talisman, made for you · $19.99`,why:`Why this one: your chart leans on ${r.useEl}, and this talisman is drawn around it, with your name in Hangul.`,go:()=>{close();window.__DRAWN&&__DRAWN.sheet?__DRAWN.sheet(t):tab("tal");track("ask-rec-tal")}},
  (S.love==="crush"||S.love==="dating"||S.love==="complicated")?
  {ic:"💞",bg:"#fde3ec",b:"See how your charts fit · free",why:"Why this one: you told us there's someone. Add their birthday and see your match score.",go:()=>{close();tab("match");track("ask-rec-match")}}:
  {ic:"💬",bg:"#e6f0ff",b:`Talk to your ${esc(r.btype)} · first answer free`,why:"Why this one: quick questions between readings, answered from your chart.",go:()=>{close();window.__CHAT&&__CHAT();track("ask-rec-chat")}},
  {ic:"📈",bg:"#eaf7ee",b:"Today's Fortune · free every day",why:"Why this one: your score changes daily. Check it before a big day.",go:()=>{close();tab("today");setTimeout(()=>{const s=$("luckS");s&&s.scrollIntoView({behavior:"smooth"})},80);track("ask-rec-today")}}];
 el.innerHTML=items.map((x,i)=>`<div class="rc" data-i="${i}"><div class="ic" style="background:${x.bg}">${x.ic}</div><div><b>${x.b}</b><small class="why">${x.why.replace(/^Why this one:/,"<b>Why this one:</b>")}</small></div></div>`).join("");
 el.querySelectorAll(".rc").forEach(c=>c.onclick=()=>items[+c.dataset.i].go())}
/* ---------- entry cards on the free result + today's talisman pick ---------- */
const jd=(y,m,d)=>{const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045};
function todayTal(){const r=window.__R,s=$("luckS");if(!r||!s)return;const t=new Date(),di=(jd(t.getFullYear(),t.getMonth()+1,t.getDate())+49)%60,el=EL[(di+r.ds)%5],id=TALPICK[el];
 let c=$("todayTal");if(!c){c=document.createElement("div");c.id="todayTal";const box=s.querySelector(".box")||s;box.appendChild(c)}
 c.innerHTML=`<img src="img/n/${id}_s.webp" alt="${TALN[id]} preview" style="filter:blur(1.5px)"><div><span class="k">Today's talisman for you</span><b>${TALN[id]}</b><small>Today runs on ${el}. This is the one Koreans would keep close today.</small><button type="button" class="buy hot" style="background:#111;color:#fff">Make mine, with my name · $19.99</button></div>`;
 c.querySelector("button").onclick=()=>{track("today-tal-"+id);window.__DRAWN&&__DRAWN.sheet?__DRAWN.sheet(id):tab("tal")}}
const SIGNS=["Capricorn","Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"],CUT=[20,19,21,20,21,21,23,23,23,23,22,22];
function sun(m,d){return d<CUT[m-1]?SIGNS[m-1]:SIGNS[m%12]}
function goodDays(r){const out=[],t=new Date();for(let k=0;k<45&&out.length<5;k++){const d=new Date(t);d.setDate(t.getDate()+k);
 const di=(jd(d.getFullYear(),d.getMonth()+1,d.getDate())+49)%60,st=di%10,br=di%12;
 if(sEl(st)===r.useEl&&Math.abs(br-r.P.day[1])!==6)out.push(d)}return out}
function extras(){const r=window.__R,s=$("luckS");if(!r||!s)return;const box=s.querySelector(".box")||s;
 let z=$("zodLine");if(!z){z=document.createElement("p");z.id="zodLine";z.style.cssText="text-align:center;font:600 13px Rubik,sans-serif;color:#555;margin:6px 0 0";const h=box.querySelector("h2");h?h.after(z):box.prepend(z)}
 const bd=(()=>{try{return JSON.parse(localStorage.getItem("saju-in")||"null").bd}catch(e){return null}})();
 if(bd){const [y,m,d]=bd.split("-").map(Number);const yb=((r.P.year[1])%12+12)%12;z.textContent=`${sun(m,d)} sun · Korean year of the ${ANI[yb]}`}else z.remove();
 let g=$("goodDays");if(!g){g=document.createElement("div");g.id="goodDays";box.appendChild(g)}
 const D=goodDays(r),ACT=["confess","an interview","ticketing","a first date","asking for a raise"];
 g.innerHTML=`<div class="gdh"><span class="k">Your good days · next 45 days</span><span class="pf">Partly free</span></div><div class="gdl">${D.map((d,i)=>`<div><b>${d.toLocaleDateString(undefined,{month:"short",day:"numeric"})}</b><small>${d.toLocaleDateString(undefined,{weekday:"short"})}</small>${i<2?`<em>good for ${ACT[(d.getDate()+i*2)%5]}</em>`:`<em class="lock">🔒</em>`}</div>`).join("")}</div><p class="gdn">Days when your balancing element, ${r.useEl}, rules the day. What each day is best for opens in your reading.</p>`;
 g.onclick=()=>{track("gooddays");open("gooddays")}}
function entry(){const r=window.__R;if(!r)return;
 const mk=(id,after,src)=>{if(!after||$(id))return;const c=document.createElement("div");c.id=id;c.className="askCta";c.innerHTML=`<span class="ai">🔮</span><div>Ask your chart one question<small>A 17-part reading. First 2 parts free.</small></div><span class="ar">→</span>`;c.onclick=()=>open(src);after.after(c)};
 mk("askCta1",$("chatCta")||$("tcard"),"type");
 const ls=$("luckS");if(ls){const w=ls.querySelector(".wrap")||ls;if(!$("askCta2")){const c=document.createElement("div");c.id="askCta2";c.className="askCta";c.style.margin="14px 0 0";c.innerHTML=`<span class="ai">🔮</span><div>Something on your mind today?<small>Ask your chart. First 2 parts free.</small></div><span class="ar">→</span>`;c.onclick=()=>open("today");w.appendChild(c)}}
 todayTal();extras()}
document.addEventListener("saju",()=>setTimeout(entry,60));if(window.__R)setTimeout(entry,60);
function shopRow(){const h=$("shop19");if(!h||$("askRow"))return;const first=h.querySelector(".row");if(!first)return;
 const b=document.createElement("button");b.className="row";b.id="askRow";b.type="button";
 b.innerHTML=`<span class="ic">🔮</span><span><b>Ask your chart · 17-part reading</b><small>Your question, read from your four pillars. Partly free.</small></span><span class="pr">From $0.99</span>`;
 b.onclick=()=>{track("shop-ask");open("shop")};first.before(b)}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(shopRow,50));else setTimeout(shopRow,50);
window.__ASK=open;
})();
