/* INYEON engine, part 1 of 2: a birthday becomes a character, and today becomes a number.
   Built by engine/build_engine.py, so don't edit this file. How to use it: README.md, next to it */
(function(root){
/* a stand-in for the page. The calculation was written for a page with fields in it: here it finds these instead, so it cannot touch the real one */
var W={},ELS={},CUR=null,NOP=function(){},NONE=function(){return []},NUL=function(){return null};
function fake(){var on={},e={value:"",checked:false,disabled:false,hidden:false,textContent:"",innerHTML:"",style:{setProperty:NOP},dataset:{},options:[],on:on,classList:{add:NOP,remove:NOP,toggle:NOP,contains:function(){return false}},
 addEventListener:function(t,f){(on[t]=on[t]||[]).push(f)},insertAdjacentHTML:NOP,querySelector:NUL,querySelectorAll:NONE,appendChild:NOP,before:NOP,after:NOP,prepend:NOP,append:NOP,remove:NOP,closest:NUL,setAttribute:NOP,getAttribute:NUL,scrollIntoView:NOP,focus:NOP};return e}
var DOC={getElementById:function(id){return ELS[id]||(ELS[id]=fake())},addEventListener:NOP,dispatchEvent:NOP,querySelector:NUL,querySelectorAll:NONE,createElement:fake,body:fake(),documentElement:fake(),head:fake()};
/* what the texts may know about the person: the birthday they are being read for, and nothing that is stored on the phone */
W.__BOX={get:function(k){return !CUR?null:k==="saju-in"?JSON.stringify({bd:CUR.date,bt:CUR.time||"12:00",nt:!CUR.time,tz:CUR.tz,gd:CUR.who||"x"}):k==="inyeon-gd"?CUR.who||"x":null},set:NOP,del:NOP,keep:NOP,hold:NOP,kept:function(){return false},wipe:NOP};
W.__AT=0;W.__CITY=null;
function inside(f){f(W,DOC,{protocol:"https:",search:"",hash:"",pathname:"/",origin:"https://inyeonseoul.com"},{userAgent:""},function(){return {matches:false,addEventListener:NOP,addListener:NOP}},function(t){this.type=t},NOP,NOP,NOP)}
/* ---------- from the site, word for word: the calculation, the day, the character's sentences ---------- */
inside(function(window,document,location,navigator,matchMedia,Event,scrollTo,setTimeout,requestAnimationFrame){
{
const STEMS="甲乙丙丁戊己庚辛壬癸",BR="子丑寅卯辰巳午未申酉戌亥";
// the two Korean letters of a pillar
window.__KO2=function(s,b){return "갑을병정무기경신임계"[s]+"자축인묘진사오미신유술해"[b]};
const SR=["Gap","Eul","Byeong","Jeong","Mu","Gi","Gyeong","Sin","Im","Gye"],BRR=["Ja","Chuk","In","Myo","Jin","Sa","O","Mi","Sin","Yu","Sul","Hae"];
const ANI=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const EL=["Wood","Fire","Earth","Metal","Water"],ELH={Wood:"木",Fire:"火",Earth:"土",Metal:"金",Water:"水"};
const BMAIN=[9,5,0,1,4,2,3,5,6,7,4,8];
const sEi=i=>Math.floor(i/2),sEl=i=>EL[sEi(i)],bEl=i=>EL[sEi(BMAIN[i])];
const DM=[
["The Pine","Yang Wood","You grow straight toward what you believe in. People lean on you, and once you've decided, you rarely bend. Your gift is long-term vision; your lesson is that a tree that never sways can snap.","You love like an old pine: slowly, then for good."],
["The Ivy","Yin Wood","Gentle on the surface, unstoppable underneath. You find the way around walls instead of through them, and you read people well enough to always find an ally.","You blossom with a partner who gives you something steady to climb."],
["The Sun","Yang Fire","Warm, loud in the best way, impossible to ignore. You light up rooms, you say what you think and you hate being kept in the shade.","You love generously and openly; you need someone who doesn't dim you."],
["The Lantern","Yin Fire","A quiet, focused glow. You notice what others miss, and you make the people close to you feel truly seen. Small rooms, deep talks and late nights suit you.","You fall for minds first; one honest conversation beats a hundred flirty texts."],
["The Mountain","Yang Earth","Steady, patient and protective. Friends come to you when things fall apart, because you don't. You move slowly, but when you move, everything moves with you.","You show love with reliability: you remember, you show up, you stay."],
["The Garden","Yin Earth","Nurturing and practical. You make things grow, from plants to people to plans, and you quietly hold whole families together.","You love by caring for someone; you need to be cared for back."],
["The Sword","Yang Metal","Direct, loyal and brave. You cut through noise, keep your word and fight for the people who can't. Fairness matters to you more than comfort.","You're all-in or not at all, and you respect a partner who argues back."],
["The Jewel","Yin Metal","Refined and a little perfectionist. You notice quality instantly, you have taste, and you shine brightest when you're appreciated.","You want romance with standards: effort, details, and being chosen out loud."],
["The Ocean","Yang Water","Big-picture, restless, adventurous. You need freedom and you carry everyone along in your current. Boredom is your only real enemy.","You love freely; you need a partner who travels with you, not one who anchors you."],
["The Rain","Yin Water","Intuitive and imaginative. You read moods before anyone speaks, and you heal more people than you realize. Your inner world is huge.","You love tenderly and remember everything; trust is your love language."]];
const GROUPS=["Peers","Expression","Wealth","Power","Resource"],GK=["비겁","식상","재성","관성","인성"];
const GDESC={
Peers:{love:"You want an equal, a best friend you can also date. Competition can creep in, so keep score of nothing.",money:"You earn best with or beside people: partnerships, teams, communities. Watch out for lending to friends.",work:"You thrive where you can be your own boss or lead a crew. Taking orders drains you."},
Expression:{love:"You flirt with words, humor and creativity. You need someone who enjoys your stage.",money:"Your talent is the product. Content, craft, food, design or teaching turn into income for you.",work:"Creative and performing roles fit: making, speaking, styling, building. Rules without a reason tire you, clear ones help."},
Wealth:{love:"You are attentive and generous, and you like to provide and plan dates properly.",money:"You have a natural nose for money and deals. Keep a system, because what comes in fast can leave fast.",work:"Business, sales, trading and managing resources suit you. You like seeing results in numbers."},
Power:{love:"You value commitment and reputation. You're drawn to people who have their life together.",money:"Steady income suits you better than gambling: salary, promotion, status. Your money grows with your title.",work:"Structured places reward you: companies, public service, law, management. You rise through responsibility."},
Resource:{love:"You need emotional safety and someone who listens. You give care and expect loyalty.",money:"Money follows learning for you: certificates, skills, property and long-term holding beat quick wins.",work:"Research, education, healing, writing and advisory roles fit. You do your best work with time to think."}};
const YEAR27={fav:{Peers:"2027 brings your own kind of energy back to you: new friends, rivals and collaborators. Good for teaming up; keep shared money on paper.",Expression:"2027 asks you to show your work. Creative launches, side projects, content and speaking up all go further than usual.",Wealth:"2027 puts money and opportunity on the table. A good year to negotiate, to learn something that pays and to charge properly.",Power:"2027 is a year of responsibility and recognition. Promotions, commitments and bigger roles arrive; pace yourself.",Resource:"2027 is a year with people behind you: teachers, helpers, good advice. Start things with help, not alone."},
hard:{Peers:"2027 fills the room with people like you. Good company, crowded prizes. Choose your team early, and keep shared money on paper.",Expression:"2027 asks a lot of you: ideas, favors, words. Give one project your best instead of giving a little to everyone.",Wealth:"2027 puts money on the table, and some of it has strings. Slow down before you sign, and check every deal twice.",Power:"2027 is a year of responsibility. More eyes, more rules, more weight. Pace yourself and lean on your people.",Resource:"2027 is a slow, thoughtful year. Study, rest and home go well. Just don't wait for the perfect plan: one small step a day."}};
const UNDER27={Peers:"there's company: friends and rivals who want the same things",Expression:"there's a push to make things and say things",Wealth:"there's money and practical work",Power:"there's duty: deadlines, rules, someone to answer to",Resource:"there's rest, learning and people who look after you"};
const DYT={Peers:"independence, friends and self-reliance",Expression:"creativity, freedom and showing your talent",Wealth:"money, deals and building assets",Power:"career, status and commitment",Resource:"learning, support and inner growth"};
const LUCK={Wood:["Green","3, 8","East","#3f8a54"],Fire:["Red","2, 7","South","#c0392b"],Earth:["Yellow","5, 10","Center","#d4a017"],Metal:["White","4, 9","West","#e8e8e8"],Water:["Navy","1, 6","North","#1d3f6e"]};
const MATCH=[[4,8,1],[5,9,0],[6,10,11],[7,11,10],[0,8,9],[1,9,8],[2,10,7],[3,11,6],[0,4,5],[1,5,4],[2,6,3],[3,7,2]];
const TAL={Wood:["Two in Bloom","bloom"],Fire:["The Front Row","ticket"],Earth:["The Old Coin","money"],Metal:["The Opening Gate","pass"],Water:["The Long Pine","peace"]};
const TIMG=k=>`<img src="img/${k}_s.webp" alt="Korean bujeok talisman art" width="300" height="660" style="width:100%;height:auto;display:block" loading="lazy">`;
const TALW={Wood:"Wood is growth, health and fresh starts.",Fire:"Fire is warmth, passion and being seen.",Earth:"Earth is stability and a safe home base.",Metal:"Metal is clarity, structure and money that stays.",Water:"Water is wisdom, focus and rest."};
window.__H={STEMS,BR,ANI,EL,ELH,BMAIN,GROUPS,DM,MATCH,LUCK,SR,BRR,sEi,sEl,bEl};
const $=id=>document.getElementById(id);
function jdn(y,m,d){const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045}
/* pull of the planets and the Moon on the Sun's longitude, as [arcseconds, phase, degrees per century], fitted to NASA JPL DE421 for 1900-2052: month changes land within 35 seconds */
const SUNX=[7.21,292.8,-32964.5,6.46,297.8,445267.1,5.52,343.1,45036.9,4.83,81.5,22518.4,2.74,47.7,-65928.9,2.59,206.6,3034.9,2.46,153.3,9037.5,2.02,149,-33718.1,1.78,291.9,2281.2,1.6,23.2,-29929.6,1.54,231,31556,1.32,19.9,72001.5,0.88,213,-4443.4,0.67,65.4,67555.3,0.65,276.2,35999.1,0.56,71.2,-62894,0.42,344.3,-31931.8,0.43,174,-14577.8,0.42,308.3,-34777.3,0.43,77.1,-31405.3,0.37,215,4594.1,0.26,252.2,-16859.1,0.24,257.3,962535.8,0.24,129.8,1222.1,0.2,146,90073.8,0.19,90.6,-12296.6,0.2,250.1,-3868.3,0.18,74,922466,0.17,299.4,409268.1,0.17,273.6,-68963.8,0.15,346.9,-98893.4,0.16,288.1,18075,0.16,351.1,-29155.7,0.15,139.8,54074.4];
function sunLon(ms){const JD=ms/86400000+2440587.5+69/86400,T=(JD-2451545)/36525,r=Math.PI/180;const L0=280.46646+36000.76983*T+0.0003032*T*T,M=(357.52911+35999.05029*T-0.0001537*T*T)*r;const C=(1.914602-0.004817*T-0.000014*T*T)*Math.sin(M)+(0.019993-0.000101*T)*Math.sin(2*M)+0.000289*Math.sin(3*M);const om=(125.04-1934.136*T)*r;let fx=-8.422-3.625*T+1.127*T*T+3.068*T*T*T;for(let i=0;i<SUNX.length;i+=3)fx+=SUNX[i]*Math.sin((SUNX[i+1]+SUNX[i+2]*T)*r);return(((L0+C-0.00569-0.00478*Math.sin(om)+fx/3600)%360)+360)%360}
window.__pillars=(...a)=>pillars(...a);const LON={"Asia/Seoul":127.0,"Asia/Pusan":129.0,"Asia/Tokyo":139.7,"Asia/Shanghai":121.5,"Asia/Hong_Kong":114.2,"Asia/Taipei":121.5,"Asia/Manila":121.0,"Asia/Jakarta":106.8,"Asia/Makassar":119.4,"Asia/Bangkok":100.5,"Asia/Ho_Chi_Minh":106.7,"Asia/Saigon":106.7,"Asia/Kuala_Lumpur":101.7,"Asia/Singapore":103.8,"Asia/Kolkata":77.2,"Asia/Calcutta":77.2,"Asia/Dubai":55.3,"Australia/Sydney":151.2,"Australia/Melbourne":145.0,"Australia/Perth":115.9,"Pacific/Auckland":174.8,"Europe/London":-0.1,"Europe/Paris":2.35,"Europe/Berlin":13.4,"Europe/Madrid":-3.7,"Europe/Rome":12.5,"Europe/Amsterdam":4.9,"Europe/Moscow":37.6,"Europe/Istanbul":29.0,"America/New_York":-74.0,"America/Toronto":-79.4,"America/Chicago":-87.6,"America/Denver":-105.0,"America/Phoenix":-112.1,"America/Los_Angeles":-118.2,"America/Vancouver":-123.1,"America/Anchorage":-149.9,"Pacific/Honolulu":-157.9,"America/Mexico_City":-99.1,"America/Bogota":-74.1,"America/Lima":-77.0,"America/Santiago":-70.7,"America/Argentina/Buenos_Aires":-58.4,"America/Buenos_Aires":-58.4,"America/Sao_Paulo":-46.6,"America/Caracas":-66.9,"Africa/Cairo":31.2,"Africa/Lagos":3.4,"Africa/Johannesburg":28.0};
function pillars(y,m,d,h,utcMs){const lon=sunLon(utcMs);let Y=y;if(m===1||(m===2&&lon<315&&lon>200))Y=y-1;const yi=((Y-4)%60+60)%60,ys=yi%10,yb=yi%12;const mIdx=Math.floor(((lon-315+360)%360)/30);const ms=((ys%5)*2+2+mIdx)%10,mb=(2+mIdx)%12;const di=(jdn(y,m,d)+49)%60,ds=di%10,db=di%12;let hp=null;if(h!=null){const hb=Math.floor((h+1)/2)%12;const base=h===23?(ds+1)%10:ds;hp=[((base%5)*2+hb)%10,hb]}return{year:[ys,yb],month:[ms,mb],day:[ds,db],hour:hp,lon}}
function termGapDays(utcMs,fwd){const lon=sunLon(utcMs);const k=((lon-15)%30+30)%30;let lo=utcMs,hi=utcMs+(fwd?1:-1)*((fwd?30-k:k)+2)*1.0146*86400000;const tgt=fwd?(lon+(30-k))%360:(lon-k+360)%360;const diff=t=>{let x=sunLon(t)-tgt;if(x>180)x-=360;if(x<-180)x+=360;return x};for(let i=0;i<50;i++){const mid=(lo+hi)/2;if(fwd?diff(mid)<0:diff(mid)>0)lo=mid;else hi=mid}return Math.abs(hi-utcMs)/86400000}
function offsetMin(tz,utcMs){const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,hourCycle:"h23",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).formatToParts(new Date(utcMs));const g=t=>+p.find(x=>x.type===t).value;return(Date.UTC(g("year"),g("month")-1,g("day"),g("hour"),g("minute"))-utcMs)/60000}
function toUtc(y,m,d,h,mi,tz){const guess=Date.UTC(y,m-1,d,h,mi);let u=guess-offsetMin(tz,guess)*60000;u=guess-offsetMin(tz,u)*60000;return u}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.__G=(dm,stem)=>((sEi(stem)-sEi(dm))%5+5)%5;
/* is this element good for this chart? One rule for the free page, the chat and the paid readings. "Follow" patterns lean the other way. */
window.__FAV=(r,e)=>{const X=window.__GEOK||{},s=(X.ratio||0)>=0.5,g=((EL.indexOf(e)-sEi(r.P.day[0]))%5+5)%5;return e===r.useEl||(X.jong?(s?[0,1,4]:[1,2,3]):s?[1,2,3]:[0,4]).includes(g)};const grp=(dm,stem)=>((sEi(stem)-sEi(dm))%5+5)%5;
function talSvg(hj,kor,el,paper,ink){const two=hj.length>1;const ch=two?`<text x="100" y="186" text-anchor="middle" font-size="76" font-weight="900" fill="${ink}" font-family="'Noto Serif KR',serif">${hj[0]}</text><text x="100" y="264" text-anchor="middle" font-size="76" font-weight="900" fill="${ink}" font-family="'Noto Serif KR',serif">${hj[1]}</text>`:`<text x="100" y="232" text-anchor="middle" font-size="104" font-weight="900" fill="${ink}" font-family="'Noto Serif KR',serif">${hj}</text>`;
return `<svg viewBox="0 0 200 480" role="img" aria-label="Talisman art"><rect width="200" height="480" fill="${paper}"/><rect x="10" y="10" width="180" height="460" fill="none" stroke="${ink}" stroke-width="3"/><rect x="17" y="17" width="166" height="446" fill="none" stroke="${ink}"/><circle cx="100" cy="62" r="18" fill="none" stroke="${ink}" stroke-width="3"/><circle cx="100" cy="62" r="5" fill="${ink}"/><path d="M58 62h20M122 62h20M40 98h120" stroke="${ink}" stroke-width="3" stroke-linecap="round"/>${ch}<path d="M100 290 C130 292,130 308,100 308 C82 310,82 322,100 322 C68 324,68 340,100 340 C120 342,120 354,100 354 L100 392" fill="none" stroke="${ink}" stroke-width="4" stroke-linecap="round"/><text x="34" y="300" font-size="15" fill="${ink}" font-family="'Noto Serif KR',serif" writing-mode="vertical-rl" letter-spacing="6">${kor}</text><rect x="76" y="404" width="48" height="48" fill="${ink}"/><text x="100" y="440" text-anchor="middle" font-size="32" font-weight="700" fill="${paper}" font-family="'Noto Serif KR',serif">${el}</text></svg>`}
$("heroArt").innerHTML=TIMG("inyeon")+"<i>No.14 · Lantern Ox</i>";
const tzs=(Intl.supportedValuesOf?Intl.supportedValuesOf("timeZone"):["Asia/Seoul","America/New_York","America/Los_Angeles","Europe/London","Asia/Tokyo","Asia/Manila","Asia/Jakarta","Australia/Sydney"]);
const here=Intl.DateTimeFormat().resolvedOptions().timeZone||"Asia/Seoul";
$("tz").innerHTML=tzs.map(z=>`<option${z===here?" selected":""}>${esc(z)}</option>`).join("");
try{const s=JSON.parse(window.__BOX.get("saju-in")||"null");if(s){$("bd").value=s.bd||"";$("bt").value=s.bt||"12:00";$("nt").checked=!!s.nt;if(s.tz)$("tz").value=s.tz}$("gd").value=window.__BOX.get("inyeon-gd")||"x"}catch(e){}
$("gd").addEventListener("change",()=>{try{window.__BOX.set("inyeon-gd",$("gd").value)}catch(e){}});
/* set it from anywhere on the page and read the chart again, without the card reveal */
window.__GD=v=>{try{window.__BOX.set("inyeon-gd",v)}catch(e){}if($("gd").value===v)return;$("gd").value=v;if(!window.__R)return;window.__REV_SKIP=1;const f=$("f"),y=scrollY;f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event("submit",{cancelable:true}));setTimeout(()=>scrollTo({top:y,behavior:"instant"}),0)};
$("nt").addEventListener("change",()=>{$("bt").disabled=$("nt").checked});$("bt").disabled=$("nt").checked;
let lastText="";
$("f").addEventListener("submit",e=>{e.preventDefault();$("err").textContent="";
const v=$("bd").value;if(!/^\d{4}-\d{2}-\d{2}$/.test(v)){$("err").textContent="Pick your month, day and year first";return}
const [y,m,d]=v.split("-").map(Number);if(y<1900||y>2100){$("err").textContent="Dates from 1900 to 2100 work here.";return}
const nt=$("nt").checked,[h,mi]=nt?[12,0]:($("bt").value||"12:00").split(":").map(Number),tz=$("tz").value,gd=$("gd").value;
try{window.__BOX.set("saju-in",JSON.stringify({bd:v,bt:$("bt").value,nt,tz,gd}))}catch(e){}
const utc=toUtc(y,m,d,h,mi,tz);let P;
if(!nt&&$("tst").checked){const lon=(window.__CITY&&window.__CITY.tz===tz?window.__CITY.lon:null)??LON[tz]??Math.min(offsetMin(tz,Date.UTC(y,0,15)),offsetMin(tz,Date.UTC(y,6,15)))/4;const n=Math.floor((Date.UTC(y,m-1,d)-Date.UTC(y,0,0))/864e5),B=2*Math.PI*(n-81)/364,eot=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B);
const t=new Date(utc+(lon*4+eot)*60000);P=pillars(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),t.getUTCHours(),utc);P.solar=`${String(t.getUTCHours()).padStart(2,"0")}:${String(t.getUTCMinutes()).padStart(2,"0")}`}
else P=pillars(y,m,d,nt?null:h,utc);
const cols=[["Hour",P.hour],["Day",P.day],["Month",P.month],["Year",P.year]];
$("pl").innerHTML=cols.map(([lab,p])=>p?`<div class="pl${lab==="Day"?" me":""}"><div class="lab">${lab}</div><div class="hj"><span class="${sEl(p[0])}">${STEMS[p[0]]}</span><span class="${bEl(p[1])}">${BR[p[1]]}</span></div><div class="rm">${SR[p[0]]}-${BRR[p[1]]}</div><div class="lab">${sEl(p[0])} · ${ANI[p[1]]}</div></div>`:`<div class="pl"><div class="lab">${lab}</div><div class="hj" style="color:var(--line)"><span>?</span><span>?</span></div><div class="rm">Unknown</div><div class="lab">Add a time to fill it</div></div>`).join("");
const cnt={Wood:0,Fire:0,Earth:0,Metal:0,Water:0};cols.forEach(([,p])=>{if(p){cnt[sEl(p[0])]++;cnt[bEl(p[1])]++}});
const tot=Object.values(cnt).reduce((a,b)=>a+b,0),mx=Math.max(...Object.values(cnt));
$("bars").innerHTML=EL.map(k=>`<div class="bar ${k}"><span>${ELH[k]} ${k}</span><i style="width:${cnt[k]/mx*100}%;opacity:${cnt[k]?1:.15};min-width:4px"></i><span>${cnt[k]}</span></div>`).join("");
const ds=P.day[0],dme=sEi(ds);
const g=[0,0,0,0,0];let sup=0,all=0;
/* whole numbers, so that exactly half is exactly half: a letter you can see weighs 40, the letters inside an animal share 40 in the year and the hour, 60 in the day and 120 in the month */
const gw=[0,0,0,0,0];const HID=[[9],[5,9,7],[0,2,4],[1],[4,1,9],[2,6,4],[3,5],[5,3,1],[6,8,4],[7],[4,7,3],[8,0]],HW=[[20],[14,6],[12,5,3]];
cols.forEach(([lab,p])=>{if(!p)return;if(lab!=="Day"){const gi=grp(ds,p[0]);g[gi]++;gw[gi]+=40;all+=40;if(gi===0||gi===4)sup+=40}
const pw=lab==="Month"?6:lab==="Day"?3:2,hs=HID[p[1]];g[grp(ds,BMAIN[p[1]])]++;hs.forEach((st,k)=>{const w=pw*HW[hs.length-1][k],gi=grp(ds,st);all+=w;gw[gi]+=w;if(gi===0||gi===4)sup+=w})});
const mb=P.month[1],ratio=sup/all,strong=2*sup>=all,half=2*sup===all; /* exactly half counts as big (Roy, 2026-12-31), and the customer is told */
const byNeed=o=>EL[(dme+o.sort((a,b)=>cnt[EL[(dme+a)%5]]-cnt[EL[(dme+b)%5]])[0])%5];let useEl=byNeed(strong?[2,1,3]:[4,0]),other=half?byNeed([4,0]):"";
const season=[11,0,1].includes(mb)?"winter":[5,6,7].includes(mb)?"summer":null;let why="";
if(season==="winter"&&cnt.Fire<=1){useEl="Fire";other="";why="You were born in the cold season and your chart has little Fire, so warmth comes first. "}
else if(season==="summer"&&cnt.Water<=1){useEl="Water";other="";why="You were born in the hot season and your chart has little Water, so cooling comes first. "}
else why=`Your battery is ${strong?"big: at least half":"on the small side: less than half"} of your chart feeds your own element. `;
// 격국 (month pillar pattern) and 종격 (follow patterns)
const tg=st=>grp(ds,st)*2+(st%2===ds%2?0:1);const vis=[P.year[0],P.month[0],P.hour?P.hour[0]:null].filter(x=>x!=null);
const mh=HID[mb],tou=mh.find(st=>vis.includes(st)&&grp(ds,st)!==0);const gst=tou??mh[0];let gk=tg(gst);
const YR={0:3,2:6,4:6,6:9,8:0};let geok=["The Self-made pattern","The Blade pattern","The Gourmet pattern","The Genius-Rebel pattern","The Dealmaker pattern","The Builder pattern","The Warrior pattern","The Officer pattern","The Mystic pattern","The Scholar pattern"][gk];
if(gk<2)geok=YR[ds]===mb?"The Blade pattern":"The Self-made pattern";
const byPlace=[P.month&&BMAIN[P.month[1]],BMAIN[P.day[1]],P.month&&P.month[0],P.hour&&BMAIN[P.hour[1]],P.hour&&P.hour[0],BMAIN[P.year[1]],P.year[0]].map(st=>st==null?-1:grp(ds,st));let mates=[];
const rooted=cols.some(([lab,p])=>p&&HID[p[1]].some(st=>grp(ds,st)===0));let jong=null;
if(10*sup>=8*all&&gw[3]<20){jong="The One-Force pattern";useEl=EL[dme];why="Your chart is almost all one force, which is rare, so we lean into it instead of fighting it. "}
/* two or three that are exactly level: Wealth, if it's one of them, because it stands between the other two and lets one feed the next. Expression and Power alone: the place goes by, as below. mates: the elements it could have been just as well */
else if(100*sup<=22*all&&!rooted){const kt=Math.max(gw[1],gw[2],gw[3]),kl=[1,2,3].filter(i=>gw[i]===kt),k=kl.includes(2)?2:byPlace.find(i=>kl.includes(i))||kl[0];mates=kl.filter(i=>i!==k).map(i=>EL[(dme+i)%5]);jong=["","The Follow-Your-Talent pattern","The Follow-the-Money pattern","The Follow-the-Power pattern"][k];useEl=EL[(dme+k)%5];why="Your chart leans on others almost completely, which is rare. You win by going with its strongest force, not by resisting it. "}
window.__GEOK={geok,jong,gk,ratio};
/* until January 2027 these sums ran in fractions, and a few charts that are exactly on the line fell on the other side of it. A reading bought then goes on showing what it was bought with */
const before=(()=>{let s=0,a=0;const w=[0,0,0,0,0],X=[[1],[.7,.3],[.6,.25,.15]],add=(i,v)=>{a+=v;w[i]+=v;if(i===0||i===4)s+=v};
cols.forEach(([lab,p])=>{if(!p)return;if(lab!=="Day")add(grp(ds,p[0]),1);const pw=lab==="Month"?3:lab==="Day"?1.5:1,hs=HID[p[1]];hs.forEach((st,k)=>add(grp(ds,st),pw*X[hs.length-1][k]))});
const q=s/a,big=q>=0.5;let e=EL[(dme+(big?[2,1,3]:[4,0]).sort((a,b)=>cnt[EL[(dme+a)%5]]-cnt[EL[(dme+b)%5]])[0])%5];if(season==="winter"&&cnt.Fire<=1)e="Fire";else if(season==="summer"&&cnt.Water<=1)e="Water";
if(q>=0.8&&w[3]<0.5)e=EL[dme];else if(q<=0.22&&!rooted)e=EL[(dme+[1,2,3].sort((a,b)=>w[b]-w[a])[0])%5];return {strong:big,useEl:e,dom:GROUPS[[0,1,2,3,4].sort((a,b)=>g[b]-g[a]||w[b]-w[a]||a-b)[0]]}})();
/* everything that shares the first or the last place is named, so a tie never reads as a contradiction */
const AND=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" and "+a[a.length-1],mostEl=EL.filter(e=>cnt[e]===mx),leastEl=EL.filter(e=>cnt[e]===Math.min(...Object.values(cnt)));
$("balnote").textContent=`Your birthday gives ${tot} letters. ${mostEl.length>4?"All five elements are even.":`Most: ${AND(mostEl)}. Least: ${AND(leastEl)}.`} ${why}${useEl} is the element that balances you best.${P.solar?` Read at true solar time ${P.solar}.`:""}`;
const dm=DM[ds],el=sEl(ds);
const btype=`${dm[0].replace("The ","")} ${ANI[P.day[1]]}`,bnum=(()=>{for(let i=0;i<60;i++)if(i%10===ds&&i%12===P.day[1])return i+1})();
$("headline").innerHTML=`Your Korean Birth Type: <span style="color:var(--red)">The ${esc(btype)}</span><small style="display:block;font-size:15px;font-weight:400;margin-top:6px">Type ${bnum} of 60 · ${dm[1]} ${STEMS[ds]}${BR[P.day[1]]} (${SR[ds]}-${BRR[P.day[1]]})</small>`;
$("dm").innerHTML=`<b class="${el}">${dm[0]}</b><p>${strong?"You run on a big battery, so you work best when you spend that energy outward: on people, projects and money.":"Your battery is on the small side, so you do best with support around you: mentors, good friends and enough rest."} The ${ANI[P.day[1]]} is the animal of your birth day${P.day[1]===P.year[1]?", and of your birth year too":`. The animal of your birth year is the ${ANI[P.year[1]]}`}.</p>`;
/* the loudest force: the most letters, and of those that have as many the one that weighs more, with the birth month counted. Forces that are the same in both are level, and all of them are kept (forces).
   One of them has to go first on a card, and there the place goes by: the letter of the birth month, then the day, the stem of the month, the hour, the year. even: as many letters, whatever they weigh */
const even=[0,1,2,3,4].filter(i=>g[i]===Math.max(...g)).sort((a,b)=>gw[b]-gw[a]||byPlace.indexOf(a)-byPlace.indexOf(b)),forces=even.filter(i=>gw[i]===gw[even[0]]).map(i=>GROUPS[i]);
const gmax=Math.max(...g,1),dom=forces[0],tipped=forces.length<2?"":["month","day","month","hour","hour","year","year"][byPlace.indexOf(even[0])],lack=GROUPS[g.indexOf(Math.min(...g))];
const FN={Peers:"friends and equals",Expression:"making and showing",Wealth:"money and chances",Power:"duty and status",Resource:"learning and support"};
$("tg").innerHTML=GROUPS.map((n,i)=>`<div class="bar"><span>${n}<small>${FN[n]}</small></span><i style="width:${g[i]/gmax*100}%;opacity:${g[i]?1:.15};min-width:4px;color:var(--red)"></i><span>${g[i]}</span></div>`).join("");
const gHi=GROUPS.filter((n,i)=>g[i]===Math.max(...g)),gLo=GROUPS.filter((n,i)=>g[i]===Math.min(...g)),FL=L=>AND(L.map(n=>({Peers:"friends",Expression:"making things",Wealth:"money",Power:"duty",Resource:"learning"})[n]));
$("tgLead").textContent=gHi.length>4?"All five forces are even in you, which is rare.":`Strongest in you: ${FL(gHi)}.${gLo.length<4?` Quietest: ${FL(gLo)}.`:""}`;
$("lmw").innerHTML=[["Love","love"],["Money","money"],["Work","work"]].map(([t,k])=>`<div><b>${t}</b>${GDESC[dom][k]}</div>`).join("");
const y27=grp(ds,3),y27b=grp(ds,BMAIN[7]);
$("yrTitle").textContent="Your 2027, the year of the Fire Goat 丁未";
$("yrText").textContent=YEAR27[window.__FAV({P,useEl},"Fire")?"fav":"hard"][GROUPS[y27]]+(y27b!==y27?` Underneath, ${UNDER27[GROUPS[y27b]]}.`:"");
const fwd=gd==="x"?true:((P.year[0]%2===0)===(gd==="m"));
const startAge=Math.max(1,Math.round(termGapDays(utc,fwd)/3));
const mi60=(()=>{for(let i=0;i<60;i++)if(i%10===P.month[0]&&i%12===P.month[1])return i})();
const nowD=new Date(),nowM=nowD.getMonth()+1,age=nowD.getFullYear()-y-(nowM<m||(nowM===m&&nowD.getDate()<d)?1:0);
let cur=null;
const dyRow=Array.from({length:Math.max(8,Math.floor((age-startAge)/10)+2)},(_,k)=>{const idx=((mi60+(fwd?1:-1)*(k+1))%60+60)%60,s=idx%10,b=idx%12,a0=startAge+k*10,isNow=age>=a0&&age<a0+10;if(isNow)cur={s,b,a0};return `<div class="${isNow?"now":""}"><small>Age ${a0}</small><div class="hj"><span class="${sEl(s)}">${STEMS[s]}</span><span class="${bEl(b)}">${BR[b]}</span></div><small>${GROUPS[grp(ds,s)]}</small></div>`}).join("");
/* the row runs one way for women and the other way for men, so nobody sees it on a guess */
$("dy").innerHTML=gd==="x"?"":dyRow;$("dy").hidden=gd==="x";
window.__DY={cur,startAge,age,fwd,two:[true,false].map(w=>Math.max(1,Math.round(termGapDays(utc,w)/3)))};$("dyNote").textContent=gd==="x"?"":`Each cycle lasts 10 years, starting at age ${startAge}. Swipe sideways. The bright one is now.`;if(gd==="x")$("dyNote").insertAdjacentHTML("beforeend",`Saju splits a life into 10-year seasons. They run one way for women and the other way for men, so tell us which you are: <button type="button" class="gdb" data-v="f">Woman</button> <button type="button" class="gdb" data-v="m">Man</button>`);else $("dyNote").insertAdjacentHTML("beforeend",` Read for a ${gd==="f"?"woman":"man"}: <button type="button" class="gdb" data-v="${gd==="f"?"m":"f"}">Change to ${gd==="f"?"man":"woman"}</button>`);$("dyNote").querySelectorAll(".gdb").forEach(b=>b.onclick=()=>window.__GD(b.dataset.v));
$("dyNow").textContent=cur&&gd!=="x"?`Right now, age ${cur.a0} to ${cur.a0+9}, you're in ${sEl(cur.s)==="Earth"?"an":"a"} ${sEl(cur.s)} decade. ${sEl(cur.s)} is ${FN[GROUPS[grp(ds,cur.s)]]} for you, so these ten years are about ${DYT[GROUPS[grp(ds,cur.s)]]}.`:"";
const L=LUCK[useEl],mt=MATCH[P.year[1]];
$("lucky").innerHTML=`<div><b>Lucky color</b><span><i class="sw" style="background:${L[3]}"></i>${L[0]}</span></div><div><b>Lucky numbers</b><span>${L[1]}</span></div><div><b>Lucky direction</b><span>${L[2]}</span></div><div><b>Best-match signs <small>by birth year</small></b><span>${mt.slice(0,2).map(i=>ANI[i]).join(", ")}, ${ANI[mt[2]]}</span></div>`;
const t=TAL[useEl];

if($("pcNum"))$("pcNum").textContent=`No.${String(bnum).padStart(2,"0")} · ${btype}`;window.__R={P,ds,useEl,dom,forces,even:even.map(i=>GROUPS[i]),mates,tipped,half,other,before,y,gd,utc,dm,mt,el,btype,bnum,mark:[...v].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7)%97,tal:t,strong,bal:`${TALW[useEl]} It's the element your chart needs most.`};document.dispatchEvent(new Event("saju"));
lastText=`My Korean birth type is the ${btype}. ${window.__SAY?`"${window.__SAY(window.__R)[0]}" `:""}Find yours free at https://inyeonseoul.com`;
["out","out3","out4","out5","matchS","out2","menu"].forEach(i=>$(i).hidden=false);$("out").scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});
});
$("copy").addEventListener("click",()=>window.__COPY(lastText,$("copied"),"Copied, now paste it to someone you love"));
}
{const $=i=>document.getElementById(i);
const jd=(y,m,d)=>{const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045};
function score(r,dt){const H=window.__H,di=(jd(dt.getFullYear(),dt.getMonth()+1,dt.getDate())+49)%60,ds=di%10,db=di%12,g=H.GROUPS[window.__G(r.ds,ds)];
const e=H.sEl(ds),f=H.bEl(db),good=window.__FAV(r,e),clash=Math.abs(db-r.P.day[1])===6,pair=(db+r.P.day[1])%12===1;
const v=60+(e===r.useEl?18:good?11:-5)+(f===r.useEl?8:window.__FAV(r,f)?4:-3)+(pair?7:0)-(clash?18:0)+((di*7+r.bnum)%7-3);return{v:Math.max(35,Math.min(clash?54:96,v)),g,di,e,good,clash}}
window.__DAYSCORE=score;
function draw(){const r=window.__R;if(!r)return;const H=window.__H,t=new Date(),pts=[];
for(let k=-2;k<=2;k++){const d=new Date(t);d.setDate(t.getDate()+k);pts.push(score(r,d).v)}
const X=k=>30+k*60,Y=v=>80-(v-30)*0.75;
const path=pts.map((v,k)=>(k?"L":"M")+X(k)+" "+Y(v)).join(" ");
$("lkSvg").innerHTML=`<path d="${path} L270 90 L30 90Z" fill="#ffe45f66"/><path d="${path}" fill="none" stroke="#111" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`+pts.map((v,k)=>`<circle cx="${X(k)}" cy="${Y(v)}" r="${k==2?7:4}" fill="${k==2?"#ffe45f":"#111"}" stroke="#111" stroke-width="3"/>`).join("");
$("lkDays").innerHTML=["2 days ago","Yesterday","<b style='background:#111;color:#fff;border-radius:99px;padding:3px 10px'>Today</b>","Tomorrow","In 2 days"].map(x=>`<span style="width:20%">${x}</span>`).join("");
const td=score(r,t);$("lkDate").textContent=t.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})+" · "+window.__KO2(td.di%10,td.di%12)+" day";
let n=0;const el=$("lkNum"),go=()=>{n+=Math.ceil((td.v-n)/6);el.textContent=n;if(n<td.v)requestAnimationFrame(go)};go();
const L=H.LUCK[td.good?td.e:r.useEl]; /* a good element: ride it. Otherwise carry the one you need */
$("lkCards").innerHTML=[["🎨","Lucky color",L[0]],["🎲","Lucky number",L[1]],["🧭","Lucky direction",L[2]]].map(c=>`<div style="background:#f6f3ee;border-radius:16px;padding:12px 4px"><div style="font-size:26px">${c[0]}</div><div class="note" style="margin:4px 0 2px">${c[1]}</div><b style="font:800 17px Rubik">${c[2]}</b></div>`).join("");
$("luckS").style.display="block"}
window.__TODAY=draw;document.addEventListener("saju",()=>setTimeout(draw,0));if(window.__R)draw();}
window.__FOIL=function(P){var TRI=function(b){return b%4},PEACH={0:9,2:3,1:6,3:0},NOBLE=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]];
 var ds=P.day[0],db=P.day[1],tri=[TRI(P.year[1]),TRI(db)];
 var pc=["year","month","hour"].filter(function(k){return P[k]&&tri.some(function(t){return PEACH[t]===P[k][1]})}).length;
 var nd=NOBLE[ds].indexOf(db)>=0,goe=(ds===6||ds===8)&&(db===4||db===10)||(ds===4&&db===10);
 if(nd&&pc)return "ultra";if(pc>=2)return "double";if(nd)return "gold";if(goe)return "steel";if(pc)return "peach";return null};
window.__FOILINFO={ultra:["Ultra Rare","Golden Blossom",45,"Noble Guardian and Peach Blossom, both in your chart. A rare pairing of charm and quiet luck."],double:["Super Rare","Double Blossom",24,"The attraction star shows up twice in your chart. People notice you before you speak."],gold:["Super Rare","Noble Guardian",22,"The helper star sits right in your own seat. Classic saju says help tends to find you when it matters."],steel:["Rare","Steel Star",13,"A commanding star in your day pillar. Big presence, strong will, made to lead."],peach:["Holo","Peach Blossom",4,"You carry the attraction star. Classic saju calls it the mark of natural charm."]};
window.__ODDS=function(t,P){return {ultra:[45,68],double:[24,80],gold:[22,19],steel:[13,12],peach:[4,6]}[t][P&&P.hour?0:1]};
(function(){
var WHO=[["First Mover","You signed up first and googled how on the way there"],["Low-Key Lover","You don’t say “I miss you.” You say “did you eat?”"],["Main Character","The party started when you got there, forty minutes late"],["Soft Heart","You can feel the period at the end of a text"],["Quiet Giant","You’ve never raised your voice. The room just gets quiet"],["Strategist","You already know how this ends. You’re just being polite"],["Poker Face","You look bored. You’re having the best night of your life"],["Gentle Critic","You said “love it!” and fixed the typo when they left"],["Quick Mind","You have forty tabs open and know what’s in every one"],["Observer","You knew they were dating before they did"],
 ["Captain","You drove, you booked it, and you made the playlist"],["Gentle Drifter","You’ve had six hobbies since March and loved every one"],["Bright Worrier","You make everyone laugh, then go home and replay all of it"],["Slow Burn","It took you a year to hug them. Now you have their spare key"],["Protector","You texted “who said that?” with your shoes already on"],["Polite Rebel","You nod, you smile, and you do it your way"],["Force of Nature","Your plan B is plan A, but louder"],["Class Act","You left at ten, looked incredible, and told no one why"],["Romantic Realist","You want fireworks and a five-year plan"],["Big Feeler","You cry at ads and survive everything else"],
 ["Emergency Contact","You panicked for one minute and fixed it in two"],["Velvet Knife","You ended it so politely they said thank you"],["Golden Hour","You gave them your jacket and said you run warm"],["Night Light","You get the 2AM texts, and you answer every one"],["Vault","You remember who owes you $4, and you’ll never say it"],["Steady Hand","You said eight. It’s 7:52 and you’re already parked"],["Plot Twist","You quit on Monday and had a new life by Tuesday"],["Tastemaker","You moved the lamp two inches and fixed the whole room"],["Deep End","They’ve known you for years and just found out you can sing"],["Patient One","You said “no rush” and checked your phone six times"],
 ["Open Book","You said “I’m fine” and your face said everything else"],["Sweet Stubborn One","You apologized first and still won the argument"],["Life of the Party","You know everyone here, and you came alone"],["Quiet Romantic","You know their coffee order before they know you like them"],["Keeper","You still have the birthday card from fifth grade"],["Soft Landing","Strangers tell you their whole life in line for coffee"],["Honest One","You said what everyone was thinking. Again"],["Hidden Gem","You finished it last week and didn’t mention it"],["Free Spirit","You said five minutes and came back with a story"],["Daydreamer","You left this conversation ten minutes ago, sweetly"],
 ["Big Dreamer","You toured one apartment and already named the dog"],["Charmer","You only said hi and somehow got a discount"],["Wildfire","You text back in four seconds and you’re not sorry"],["Caretaker","You carry tissues, a charger, and everyone’s problems"],["Dry Wit","You spoke once all night and got the biggest laugh"],["Fixer","You fixed it before anyone saw it was broken"],["Ride or Die","You’re still mad at someone who hurt your friend in 2019"],["Sparkle","You’re very low-maintenance, except for eleven things"],["Mastermind","You knew about the surprise party and acted surprised"],["Survivor","You told no one until it was funny"],
 ["Solo Act","You carried every bag in one trip and refused help"],["Silent Veto","You said “whatever you want” and did not mean it"],["Hype Friend","You clapped first and the whole room followed"],["Laser","You looked up, it was 3AM, and you weren’t even tired"],["Volcano","You’ve been calm for years. It’s been a lot of work"],["Home Base","Everyone ends up on your couch and you pretend to mind"],["Quick Draw","You booked the flight before you asked for the days off"],["Perfectionist","You straightened a picture frame in someone else’s house"],["Last Laugh","You let them explain it, then mentioned you wrote it"],["Old Soul","They finally understood your advice a year later"]];
var TYPE=[
 ["You start before you’re ready", "You learn on the way and hate asking for directions. The finish line bores you, so keep someone close who loves finishing", "Respect comes before the butterflies", "You decide in a week and act casual for three months. Say it in week two"],
 ["Softer than you act, tougher than you look", "You save, you wait, you outlast. People notice how much you carried the week you put it down", "Your love comes in containers", "Soup, rides, a charged phone. Use the actual words once in a while. Nobody counts the soup"],
 ["You walk in and the volume goes up", "You lead by going first. Being ignored hurts you more than being disliked, and you’d never admit that", "You love out loud, in front of everyone", "Grand gestures are easy for you. The boring Tuesday is the test, so text them on one"],
 ["You read a room before it reads you", "One short reply can take your whole evening. Ask what they meant before you write the rest of the story", "You attract people who need a blanket", "You’re very good at comfort. Check who tucks you in"],
 ["Big plans, very few announcements", "People find out what you want when it’s already half built. Tell one person earlier. They’d have helped", "You’re the calm one, and they wonder", "They feel safe with you and a little in the dark. Say what you’re thinking while you’re still thinking it"],
 ["Charming, and three moves ahead", "You learn fast and let people believe it was their idea. Now and then, take the credit", "You saw the red flag on day one", "You stayed to find out if you were wrong. You rarely are. Trust the first note you made"],
 ["Calm face, engine running", "Pressure makes you better, and nobody can tell that you felt it. Tell someone when it was hard", "You fall for people who push back", "They think you’re not interested. You’re very interested. Let your face know"],
 ["Good taste, long memory", "You see what’s off in two seconds and mention it in two weeks. Say it on the day, kindly, once", "You notice the effort, or the lack of it", "Gas station flowers are remembered forever. Tell them what you like before you grade it"],
 ["Your brain has no closing time", "You see the answer while they’re still reading the question. Finish one thing before the next one gets shiny", "You flirt with ideas first", "If they can keep up at 1 AM, it’s serious. When you go quiet, say that you’re thinking, not leaving"],
 ["You miss nothing and mention half", "The other half waits until it’s a perfect sentence. The imperfect one would have helped sooner", "High standards, mostly unspoken", "You knew in ten minutes and said it in ten weeks. Tell them one of the rules. They can’t guess them"],
 ["If you don’t plan it, it doesn’t happen", "People relax because you don’t. Hand over one job this month and don’t check on it", "You take care of the trip and of them", "Look for someone who says “sit down, I’ve got it.” Then sit down"],
 ["Easy to love, hard to pin down", "You fit in anywhere, which makes it easy to forget where you were going. Write it down", "You turn into their playlist", "You pick up their hobbies, their food, their bedtime. Keep one thing that’s only yours"],
 ["Bright outside, rehearsing inside", "You prepared that joke, and it landed. Nobody else is replaying the evening, so you can stop, too", "You want them to be proud of you", "You check how you two look together. Ask how it feels together. That’s the part you live in"],
 ["Slow to open, impossible to lose", "You do your best work with the door closed. Let one person in before it’s finished", "A year to warm up, then warm for good", "They need a sign that the year is going well. A small one is enough, like saving them a seat"],
 ["First to stand up, last to sit down", "You carry other people’s fights on top of your own. Ask if they want help or only an ear", "You love like a bodyguard", "They feel safe. Sometimes they’d like to see that you’re scared of something, too"],
 ["You agree in the room and decide at home", "Expectations sit on you like a wet coat. One no out loud is lighter than ten quiet detours", "You’re nice until the day you’re gone", "You give hints for months. Say the third one as a sentence, while they can still fix it"],
 ["All or nothing, usually all", "You don’t do half. That builds things, and it wears people out. Choose the one fight that’s worth the noise", "You commit or you leave", "There’s a middle, and they may be standing in it. Give it three weeks before you decide"],
 ["You make hard things look easy", "Nobody sees the work, so nobody offers help. Show one person the messy draft", "You’d rather leave than beg", "You’re admired more often than you’re known. Let them see you in yesterday’s shirt"],
 ["Big feelings, clean spreadsheets", "You cry at the film and split the bill to the cent. Both are you, so don’t apologize for either", "Fireworks, with a calendar invite", "You want someone exciting who also answers on time. They exist. They’re rarely the loudest one in the room"],
 ["You feel all of it and still show up", "You carry other people’s bad days home with you. Leave them at the door. They have owners", "You love them on their worst day", "You’re wonderful in a crisis. Pick someone who also needs you on a nice, boring Sunday"],
 ["At your best on the worst day", "When everything breaks, you get calm. It’s the quiet weeks that make you nervous. They’re allowed to be quiet", "You show up with a plan and a charger", "You don’t fall for easy people. Try one easy one and see how rested you feel"],
 ["Soft voice, very sharp point", "You say the hard thing so nicely that it lands a day later. Under pressure you get better, not louder", "You cut cleanly, and then you miss them", "You leave before it gets ugly. Once, stay for the ugly part and see what’s behind it"],
 ["You give first and count later", "And you do count. One real thank-you keeps you going for a week, so tell people you like hearing it", "Warm to everyone, soft for one", "They may not know they’re the one. Do something you do for nobody else, and say so"],
 ["People come to you when it’s dark", "Help finds you, too, once people know you need it. Send your own 2 AM text for a change", "You fall in love on long calls", "Late is when you’re most yourself. Choose someone who stays awake for you and also lets you sleep"],
 ["Secrets and small change are safe with you", "You notice every cent and every favor. If somebody owes you, say it out loud. They’ve forgotten", "You keep everything, also what hurt", "You remember the date of the fight. Tell them once, and then let it go out of the door"],
 ["You do what you said, every time", "That’s rarer than talent. It also makes you angry at people who don’t, quietly, for years", "On time is how you say I love you", "Same café, same seat, for years. Surprise them twice a year and they’ll talk about it for ten"],
 ["You change your life on a weekday", "You’re not running away, you’re early. Tell people before the move, not from the new address", "You’re in by the third date, or out", "Distance doesn’t scare you, boredom does. Give someone calm a fourth date"],
 ["Your eye is worth money", "People ask you where you got it. One day, sell it to them. Taste is work, so charge for it", "You notice their shoes, then their heart", "In that order, and you feel bad about it. Give the wrong shoes one dinner"],
 ["There’s a second you under the first", "You drop one hint a year. People would love the rest sooner, and you’d feel less alone with it", "You love in one piece", "You don’t warn anyone how serious it is. Tell them early, so the depth isn’t a surprise"],
 ["Patient, at least on the outside", "Your head says wait and your thumb refreshes. You’re usually right to wait. Put the phone in another room", "You give them time and count the minutes", "Say “I’d like an answer by Friday.” It’s kinder than “no rush,” and it’s true"],
 ["You can’t hide it, so stop trying", "People trust you because they can watch it happen. Say the feeling before your face does", "Everyone knows who you like", "Your friends knew in a day. The one it’s about is often the last to know, so say it to them first"],
 ["You bend, and you don’t move", "You say sorry for the tone and keep the point. It works. Now and then, let the point go as well", "You win by bringing snacks", "Nobody can stay mad at you. Make sure the thing you were mad about still gets said"],
 ["Everybody’s friend, nobody’s plus-one", "You collect people and places, and you’re good at a deal. Two people should know when you’re tired. Choose them", "Out the door before it gets serious", "You like new. Take a second trip with the same person and see what’s new about that"],
 ["You remember what everyone else forgets", "The song, the sister’s name, the exam date. They find out later and wonder how they missed you", "Your big move is remembering", "It’s lovely and it’s invisible. Say one thing you noticed out loud, and watch their face"],
 ["What you keep, you keep for good", "Cards, friends, promises, grudges. You’re at your best with a mission and a little heavy without one", "You don’t do “for now”", "You’re building something from the first dinner. Ask if they’re building, too, before you buy the bricks"],
 ["You have a face people talk to", "You’re kind and it comes back, often as work or money. And you’re allowed to leave the line", "People rest when they’re with you", "Some only come to rest. Notice who asks you a question back"],
 ["You say it, and then it’s quiet", "You’re right more often than you’re thanked. The same sentence works twice as well an hour later", "Nobody has to guess with you", "That’s a gift. Add one nice true thing for every hard true thing, and they’ll stay for both"],
 ["Done, checked, and not announced", "Older people spot you first. Everyone else needs a hint, so send the file with your name on it", "You like them, and you’ve told nobody", "Including them. One clear sentence won’t make you look foolish. It’ll save you a year"],
 ["You take the long way and come back richer", "Ideas find you when you wander. Finish one of them before summer. The rest will wait", "You need a door that stays open", "You come back every time. Tell them that before you leave, not after"],
 ["Half here, half somewhere nicer", "That other place is where your good ideas live. Bring one back and show it to somebody", "You fall for the version in your head", "The real one forgets things and chews loudly. Give them a chance anyway"],
 ["You live about three years from now", "You plan big and build slowly, and it usually gets built. Today is part of the plan, too", "First date, five-year view", "You see the house and the garden. They’re still reading the menu. Enjoy the menu"],
 ["Doors open, and you act surprised", "You’re quick, you look good and you talk well. Put it where people can see it, on a stage or in a feed", "Everyone thinks you’re flirting", "You’re only being nice. With the one you like you go oddly quiet, so they think you don’t"],
 ["Full heat or nothing", "You run hot, and then you run out. Plan the nap like you plan the party", "You love at full speed", "Some people need a day to answer. It isn’t a no. It’s a slower engine"],
 ["Your bag is packed for other people", "You’re warm and you mean it. Put something in there that’s only for you", "You love by taking care of it", "All of it, before they ask. Leave them one thing to do for you"],
 ["One line, perfect timing", "You watch for an hour and then say the thing. You work the same way: one move, and it runs", "If you tease them, you like them", "They may think you’re only joking. Be serious for one minute, then go back to it"],
 ["You see the loose screw first", "Your hands are worth money and you give them away. Next time say “I can fix that,” and then the price", "First you fix their shelf, then them", "Some of them weren’t broken. Ask if they want help or company"],
 ["Loyal first, polite second", "You’d drive four hours for a friend, and you know who wouldn’t. Let one old case close this year", "You pick a person and that’s that", "You defend them to everyone, even when they’re wrong. Tell them later, in the car"],
 ["Easygoing, with a list", "You’re quick, you’re funny and you know what looks right. Send people the list. It saves everyone time", "You want to be chosen, and told so", "Not once. Regularly, in words, with examples. That’s a fair thing to ask for"],
 ["You know more than you let on", "You see the whole board and move one piece. Pick a game that’s big enough for you", "They never know what you know", "You solve it alone and tell them afterward. Tell them while it’s still a problem"],
 ["You get through it and mention it later", "Patience is how you win. Next time, tell a friend while it’s still hard. They’d have come over", "You let them in after the storm", "By then it’s a funny story. Let one person see you on the bad day itself"],
 ["You’d rather do it than explain it", "You’re faster alone, up to a certain size. The big things need a second pair of hands", "You don’t need them, you want them", "Say that exact sentence. They’ve been wondering which one it is"],
 ["You say no without saying no", "You’re gentle and you don’t break. Say the no in words for once. It takes four seconds", "You say “I don’t mind,” and you mind", "They aren’t ignoring you, they believed you. Try “I’d like the other one”"],
 ["You make other people braver", "You see what’s good in someone and say it out loud. Do the same for your own work, once a week", "You’re their biggest fan", "You cheer, you brag about them, you mean it. Notice who claps for you"],
 ["When you’re in, the world is off", "Focus is your talent and your trap. Set one alarm that has nothing to do with work", "All in, or not noticing", "When it’s about them, they get all of you. When it’s a project, they get a thumbs-up. Warn them"],
 ["Calm is your full-time job", "There’s a lot of fire under that quiet. Give it a sport, a project or a loud song before it picks its own day", "They see the mountain, not the lava", "Tell them at “a little annoyed.” They only ever hear about it at “done”"],
 ["People come back to you", "You’re loyal, a bit stubborn, and you trust your own judgment most. Get a second opinion twice a year", "You love by making room", "A drawer, a key, their cereal. You’d like to be cared for back, so tell them how"],
 ["You decide while they discuss", "You’re fast and mostly right. For the big ones, sleep on it once. It’ll still be a yes", "You ask first, and you ask directly", "It works on strong people and scares the shy ones. If they blush, give them a day"],
 ["You don’t believe in “good enough”", "Your work is clean, and you’re hard on yourself at night. Hand one thing in at ninety percent. Nobody will notice", "Nine out of ten, and you saw the tenth", "It’s how they load the dishwasher. Keep them anyway"],
 ["You wait, and then you win", "You hold a lot back, like water behind a dam. Open the gate a little every week, not all of it in one evening", "You test them without telling them", "Some people fail a test they never saw. Tell them the question"],
 ["You’re early, by about a year", "You see where it’s going, and people call it a mood. Write it down with a date on it", "You knew them before you met them", "At least it feels like that. Let them tell you who they are. It’ll be slightly different"]];
window.__TYPE=function(r){return TYPE[r.bnum-1]};
window.__WHO=function(r){var w=WHO[r.bnum-1];return w?["The "+w[0],w[1]]:null};
var STEM=["You’d rather stand alone than bend","You look gentle, but nothing stops you","You walk in and the room changes","You save your light for a few people","You’re the one people call at 2AM","You take care of everyone, but who takes care of you?","You’d rather be honest than liked","Your standards are high for a reason","You were never going to stay in one place","You know how people feel before they do"],
 ANI=["The Rat in you has a plan B, and a plan C","The Ox in you goes quiet and finishes it","The Tiger in you goes first and asks later","The Rabbit in you is soft, and hard to catch","The Dragon in you thinks big, even when you say nothing","The Snake in you watches for a long time, then moves once","The Horse in you can’t sit still or hide a feeling","The Goat in you is kind, and stubborn about it","The Monkey in you gets bored fast and learns faster","The Rooster in you spots the one thing that’s off","The Dog in you stays when other people leave","The Pig in you gives first and counts later"];
window.__SAY=function(r){return [window.__WHO(r)[1],STEM[r.ds],ANI[r.P.day[1]]]};
var DAY=[["wave","Your friends bring you luck today","Say yes to plans and enjoy them","I already told everyone you’re coming"],
 ["fist","You’re stronger with a teammate today","Split the work and share the credit","I’m on your team and I brought snacks"],
 ["wow","Make something today","Cook it, write it or film it","I want to see it when it’s done"],
 ["heart","Your words land today","Send that message","I’m holding this until you press send"],
 ["wow","A kind day for money","Ask for the deal, you deserve it","I looked at your day and gasped a little"],
 ["wave","Careful choices pay off today","Check the price twice and keep the receipt","I kept all of mine, ask me anything"],
 ["fist","Hard things go your way today","Start with the one you’ve been avoiding","Ready? I’ll count to three"],
 ["wave","Someone important notices you today","Show up on time","I fixed my hood for this"],
 ["wow","Trust the odd idea you had this morning","It’s better than it sounds","I had the same one, weird, right?"],
 ["heart","Help is close today","Ask the person who knows","Go ask, I’ll wait right here"],
 ["tear","A crowded day","Let someone else go first, and keep your card in your pocket","Let them rush, I’ll hold your bag"],
 ["hush","Someone may lean on you today","You can say no and still be kind","I practiced saying no in the mirror, see?"],
 ["nap","More ideas than energy today","Pick one and let the rest wait","I have nine ideas and one blanket"],
 ["hush","You’ll want to say everything today","Say half of it","I’m keeping mine shut too"],
 ["tear","Money slips a little today","Buy nothing you didn’t plan","I hid my wallet, you should too"],
 ["nap","Today asks for more than it gives","Do what you must and stop there","I did one thing today, and it was this note"],
 ["nap","Things may feel heavy today","Keep promises small and be gentle with yourself","I’m under my blanket, and there’s room for two"],
 ["hush","Rules feel tight today","Follow them now and complain tomorrow","I’m sitting up very straight and it’s awful"],
 ["peek","Your head is loud today","Write it down before you believe it","I counted my worries and two were real"],
 ["nap","A soft, quiet day","Rest, read, and let someone take care of you","Five more minutes, then soup"],
 ["peek","Small things shake today","It sits opposite your birth day, so keep plans light and decide tomorrow","I’m not coming out until then"]];
window.__DAYNOTE=function(r,d){var H=window.__H,x=window.__DAYSCORE(r,d),ds=x.di%10;return DAY[x.clash?20:(x.good?0:10)+window.__G(r.ds,ds)*2+(ds%2===r.ds%2?0:1)]};
})();(function(){
var SEAT=["You fall for quick minds. Someone who answers with a better joke has already won",
 "You fall for steady people. The one who shows up on time, twice, is the one you keep",
 "You fall for people with a plan and a loud laugh. Being bored is your only real dealbreaker",
 "You fall for gentle people with good taste. If they’re rude to a waiter, it’s over",
 "You fall for people who want something big. You can live with chaos, not with “whatever”",
 "You fall for people who are hard to read. If you understood them on day one, you’d be gone by day three",
 "You fall fast, and for people with energy. You want someone who says “let’s go” and means now",
 "You fall for kind people with a soft voice. They notice when you haven’t eaten",
 "You fall for funny. If they can make you laugh in a bad week, the rest can be worked out",
 "You fall for people who are good at something. Watching them do it is half the crush",
 "You fall for loyal people. You need to know they’d take your side first and ask later",
 "You fall for warm people who like long dinners. Easy to be with beats impressive"],
// what the element of a day does to you. [it suits your chart, it doesn't], in the order same, you make, you hold, it holds you, it feeds you
 DAY=[["Today runs on the same element as you, so people feel easy and things move faster in company","Too many people want the same thing today. It isn’t about you, so don’t take the bait"],
 ["Today brings out what you make and say. What you finish before tonight has a good chance of being seen","Today pulls a lot out of you. You talk more, give more and get home tired"],
 ["Today puts money and real things in front of you, and you see their price quicker than usual","Things look cheaper and closer today than they are. Tomorrow you’ll see the real price"],
 ["Today comes with rules, and they work for you. Being on time and prepared counts double","Today pushes from outside: a deadline, a rule, somebody’s tone. By tomorrow it’s lighter"],
 ["Today gives you more than it takes. Good for learning, asking and signing","Today makes you think more than you do. Good for rest, bad for decisions"]],
 CLASH="Every twelve days the day stands opposite your birthday. Plans shake, people change their minds, and none of it is your fault",
// the same score reads differently for a couple and for two friends. In the order of TAG in match.js
 PAIR=[["You get each other without explaining. Keep something that’s only yours, or you turn into one person","Nobody has to translate. The group chat runs on you two"],
 ["You give first and they bloom. Let them look after you once a week, too","You talk them into it, and they’re the one who really does it"],
 ["You set the pace and they say “sure,” until one day it isn’t. Ask before you book the trip","You’re the one who tells them the truth about the haircut. Say it nicely and they’ll keep you"],
 ["They set the pace, and that can feel like a push. Say it early and it stays fun","They’re the one who tells you the truth about the haircut. You need that one"],
 ["They make your life easier and you get used to it fast. Say thank you out loud","They believed in you before you did. Return the favor"],
 ["You’re very different and you keep turning toward each other. Don’t try to make them more like you","Everybody wonders how you two became friends. You do it by never wanting the same slice"]];
// the year as a whole, by what Fire is to you. [it suits your chart, it doesn't]
var YEAR=[["2027 is a Fire year and you run on Fire, too, so your kind of people shows up: friends, teammates, somebody who wants to build the same thing","2027 is a Fire year and you run on Fire, too. Good company, crowded prizes, so choose your team early and keep shared money on paper"],
 ["Fire is what you make and say. Things you’ve kept in a drawer get an audience this year","Fire is what you make and say, and everybody asks for some. Give one project your best instead of giving a little to everyone"],
 ["Fire is money and results for you. Deals come closer, and what you ask for gets a real answer","Fire is money and results for you, and not all of it comes free. Slow down before you sign"],
 ["Fire is duty and rank for you. More eyes are on you, and they like what they see","Fire is duty and rank for you. More eyes, more rules, more weight, so pick what you carry"],
 ["Fire feeds you. Teachers, helpers and good advice: start things with help, not alone","Fire feeds you more than you need. Study, rest and home go well, and the perfect plan can wait"]];
window.__LONG={
 year:function(r){return YEAR[window.__G(r.ds,3)][window.__FAV(r,"Fire")?0:1]},
 seat:function(r){return SEAT[r.P.day[1]]},
 type:function(r){var s=window.__SAY(r);return s[1]+(/[?!]$/.test(s[1])?" ":". ")+s[2]},
 day:function(r,x){return x.clash?CLASH:DAY[window.__G(r.ds,x.di%10)][x.good?0:1]},
 pair:function(rel){return PAIR[rel]}};
})();
});
/* ---------- from the site, word for word: what is kept on the phone, and the counter ---------- */
var BOX=(function(window){
window.__BOX=(function(){
var MINE=["saju-in","inyeon-gd","inyeon-city","inyeon-readings","inyeon-unlocked","inyeon-pending","inyeon-chat","inyeon-coll","inyeon-wait","inyeon-codes","inyeon-credits"];
var KEEP="inyeon-keep",HOLD="inyeon-hold",DAY=864e5,mem={};
function store(n){try{var s=window[n];s.setItem("inyeon-t","1");s.removeItem("inyeon-t");return s}catch(e){return null}}
var phone=store("localStorage"),tab=store("sessionStorage");
function read(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function write(s,k,v){try{if(s){s.setItem(k,v);return true}}catch(e){}return false}
function drop(s,k){try{s&&s.removeItem(k)}catch(e){}}
function move(a,b){MINE.forEach(function(k){var v=read(a,k);if(v!=null&&write(b,k,v))drop(a,k)})}
function clear(s){MINE.forEach(function(k){drop(s,k)})}
var kept=function(){return read(phone,KEEP)==="1"},held=function(){return+read(phone,HOLD)||0},onPhone=function(){return kept()||held()>0};
function home(k){return MINE.indexOf(k)<0||onPhone()?phone:tab}
var B={
 get:function(k){var v=read(home(k),k);return v!=null?v:k in mem?mem[k]:null},
 set:function(k,v){v=String(v);if(write(home(k),k,v))delete mem[k];else mem[k]=v},
 del:function(k){delete mem[k];drop(phone,k);drop(tab,k)},
 kept:kept,
 /* "Remember me on this phone" */
 keep:function(on){if(on){write(phone,KEEP,"1");drop(phone,HOLD);move(tab,phone)}else{move(phone,tab);clear(phone);drop(phone,KEEP);drop(phone,HOLD)}return kept()},
 /* on the way to checkout: the reading has to be here when they come back, maybe in another tab */
 hold:function(){if(kept())return;write(phone,HOLD,String(Date.now()));move(tab,phone)},
 /* "Delete everything from this phone" */
 wipe:function(){mem={};[phone,tab].forEach(function(s){if(!s)return;try{for(var i=s.length-1;i>=0;i--){var k=s.key(i);if(/^(inyeon-|saju-)/.test(k))s.removeItem(k)}}catch(e){}})}
};
/* visits from before this rule, and people who never came back from checkout */
if(!kept()){var h=held(),has=function(k){var v=read(phone,k);return!!v&&v!=="[]"};
 if(has("inyeon-unlocked"))B.keep(true);
 else if(!h&&has("inyeon-pending"))B.hold();
 else if(!h)move(phone,tab);
 else if(Date.now()-h>DAY||h>Date.now()+DAY){clear(phone);drop(phone,HOLD)}
}
return B})();
return window.__BOX})({get localStorage(){return root.localStorage},get sessionStorage(){return root.sessionStorage}});
var HIT=(function(){var o={};(function(window){
window.__HIT=function(n){try{
 if(!/^[a-z0-9-]{1,40}$/.test(n)||!/(^|\.)inyeonseoul\.com$/.test(location.hostname)||navigator.webdriver||window!==window.top||window.__NOHIT)return;
 var r="";if(n==="view"){var m=/[?&]ref=([a-z0-9-]{1,20})(&|$)/.exec(location.search);r=m?m[1]:document.referrer?new URL(document.referrer).origin:""}
 var u="https://inyeon.goatcounter.com/count?"+new URLSearchParams({p:n==="view"?"/":"click-"+n,t:n==="view"?"INYEON":n,e:n!=="view",r:r,s:[screen.width,screen.height,window.devicePixelRatio||1].join(","),rnd:Math.random().toString(36).slice(2,7)});
 if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))fetch(u,{mode:"no-cors",keepalive:true}).catch(function(){})
}catch(e){}};
o.hit=window.__HIT})(root.document?root:{});return function(n){if(root.document)o.hit(n)}})();
/* ---------- the engine ---------- */
var H=W.__H,ANI=H.ANI,HERE="UTC";try{HERE=Intl.DateTimeFormat().resolvedOptions().timeZone||HERE}catch(e){}
var ROMAN=["Gap","Eul","Byeong","Jeong","Mu","Gi","Gyeong","Sin","Im","Gye"],ROMANB=["ja","chuk","in","myo","jin","sa","o","mi","sin","yu","sul","hae"];
/* the site's texts hold a little HTML. What the engine hands out as text has none */
function plain(t){return String(t==null?"":t).replace(/<br\s*\/?>/g," ").replace(/<[^>]+>/g,"").replace(/&nbsp;/g," ").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,"&").trim()}
function pillar(p,of){return p?{of:of,letters:W.__KO2(p[0],p[1]),element:H.sEl(p[0]),animal:ANI[p[1]],roman:ROMAN[p[0]]+"-"+ROMANB[p[1]]}:null}
function zone(tz){try{new Intl.DateTimeFormat("en-US",{timeZone:tz||HERE});return tz||HERE}catch(e){return HERE}}
function wrong(i){
 var m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(i&&i.date||"");if(!m)return "Pick your month, day and year first";
 var y=+m[1],t=new Date(Date.UTC(y,+m[2]-1,+m[3])),n=new Date();if(y<1900)return "Dates from 1900 on work here";
 if(t.getUTCMonth()!==+m[2]-1||t.getUTCDate()!==+m[3])return "That day isn’t in the calendar, so check the month and the day";
 if(t.getTime()>Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))return "That day hasn’t come yet, so check the year";
 if(i.time&&!/^([01]\d|2[0-3]):[0-5]\d$/.test(i.time))return "Pick the hour and the minute, or leave the time out";return ""}
/* one run of the site's own calculation */
function calculate(i){var g=DOC.getElementById;
 g("bd").value=i.date;g("nt").checked=!i.time;g("bt").value=i.time||"12:00";g("tst").checked=true;g("tz").value=i.tz;g("gd").value=i.who||"x";g("err").textContent="";
 W.__CITY=i.lon==null?null:{tz:i.tz,lon:i.lon};CUR=i;g("f").on.submit.forEach(function(f){f({preventDefault:NOP})});
 if(g("err").textContent)throw new Error(g("err").textContent);
 return {i:i,r:W.__R,geok:W.__GEOK,dy:W.__DY}}
/* the texts read one shared chart. This puts the right person's there. who: f, m or x, when it was asked after the birthday */
function use(me,who){var born=me&&me.born;if(!born)throw new Error("INYEON: this needs what born() returned");
 var c=me._;if(!c){c=calculate(born);hide(me,c)}
 if(who&&who!==(c.i.who||"x")){me._as=me._as||{};if(!me._as[who])me._as[who]=calculate(Object.assign({},born,{who:who}));c=me._as[who]}
 W.__R=c.r;W.__GEOK=c.geok;W.__DY=c.dy;W.__AT=0;CUR=c.i;return c}
/* minutes since midnight, and the way a clock says them */
function mins(t){t=String(t).split(":");return +t[0]*60+ +t[1]}
function clock(m){var h=Math.floor(m/60);return (h%12||12)+":"+("0"+m%60).slice(-2)+(h<12?" AM":" PM")}
var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
function plus(date,days){return new Date(Date.parse(date+"T00:00:00Z")+days*864e5)}
/* the clock somebody was born by, and the sun over that place. A birth a little after midnight can still belong to the evening before, and then the day is read from there: the customer is told.
   say is for the screen. copy has neither the date nor the time in it: a saved reading holds no birthday, and nothing that leads to one */
function sun(i,P){if(!i.time||!P.solar)return null;var a=mins(i.time),s=mins(P.solar),by=((s-a+720)%1440+1440)%1440-720,to=a+by<0?-1:a+by>1439?1:0,on=function(k){var d=plus(i.date,k);return MONTHS[d.getUTCMonth()]+" "+d.getUTCDate()};
 return {clock:{date:i.date,time:i.time},zone:i.tz,longitude:i.lon,sun:{date:plus(i.date,to).toISOString().slice(0,10),time:P.solar},minutes:by,moved:to!==0,where:i.lon==null?"":i.city||"",
  say:to?"Your clock said "+clock(a)+" on "+on(0)+". By the sun it was "+(to<0?"still ":"already ")+clock(s)+" on "+on(to)+", so your day is read from "+on(to)+".":"",
  copy:to<0?"Your clock said a little after midnight. By the sun it was still the evening before, so your day is read from there.":to>0?"Your clock said a little before midnight. By the sun it was already the next day, so your day is read from there.":""}}
/* No birth time: what the two missing letters could change. The day is cut where something can turn, and nowhere else: by the sun at every odd hour (the letter of the hour) and at midnight (the day itself),
   by the clock where summer time begins or ends, and at the minute the Korean month turns. Between two cuts everything stays the same, so one time from the middle of each piece stands for all of it. About fourteen pieces.
   others: the other balancing elements and their minutes. loud: the strength or the loudest force changes somewhere. day, month: another day or month card, and when. say is one or two sentences for the free page */
function hours(me){var i=me.born;if(i.time)return null;if(me._h)return me._h;var c=use(me),r=c.r,at=function(m){return calculate(Object.assign({},i,{time:("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2)})).r},
  by=function(x,m){return ((mins(x.P.solar)-m+720)%1440+1440)%1440-720},key=function(x){return x.P.month.join()},A=at(0),Z=at(1439),C=[0],turn=-1,
  half=function(f){var a=0,b=1439;while(b-a>1){var m=(a+b)>>1;if(f(at(m),m))a=m;else b=m}return b},add=function(s,a,b){for(var h=0;h<24;h++)if(!h||h%2){var m=((h*60-s)%1440+1440)%1440;if(m>a&&m<b)C.push(m)}};
 var s0=by(A,0),s1=by(Z,1439);if(s0===s1)add(s0,0,1440);else{var w=half(function(x,m){return by(x,m)===s0});C.push(w);add(s0,0,w);add(s1,w,1440)}
 if(key(A)!==key(Z)){turn=half(function(x){return key(x)===key(A)});C.push(turn)}
 C=C.filter(function(x,k){return C.indexOf(x)===k}).sort(function(a,b){return a-b});
 var H1={},n=0,B1=0,F1={},loud=false,D1=0,dayOf=null,late=false;C.forEach(function(a,k){var b=k+1<C.length?C[k+1]:1440,x=at((a+b)>>1),t=b-a;
  if(x.useEl!==r.useEl){n+=t;H1[x.useEl]=(H1[x.useEl]||0)+t}if(x.strong!==r.strong)B1+=t;if(x.forces.join()!==r.forces.join())x.forces.forEach(function(f){if(r.forces.indexOf(f)<0)F1[f]=(F1[f]||0)+t});
  if(x.strong!==r.strong||x.dom!==r.dom)loud=true;if(x.P.day.join()!==r.P.day.join()){D1+=t;dayOf=x.P.day;late=a>720}});
 use(me);var by2=function(M){return Object.keys(M).sort(function(a,b){return M[b]-M[a]})},E=by2(H1),day=null,month=null;
 if(D1>4)day={now:type(r.P.day),or:type(dayOf),when:"in the "+(late?"last ":"first ")+D1+" minutes "+(late?"before":"after")+" midnight",minutes:D1};
 if(turn>=0){var yr=A.P.year.join()!==Z.P.year.join(),q=function(x){return ANI[(yr?x.P.year:x.P.month)[1]]};month={year:yr,now:q(r),or:q(q(A)===q(r)?Z:A),when:(q(A)===q(r)?"after ":"before ")+clock(turn),at:clock(turn)}}
 // an element that's there for a few minutes of the day doesn't stand next to one with hours of it
 var tiny=E.length>1&&H1[E[0]]>=15?E.filter(function(e){return H1[e]<15}):[],E9=E.filter(function(e){return tiny.indexOf(e)<0}),few=tiny.length?" For "+(tiny.length>1?"a few minutes":H1[tiny[0]]===1?"one minute":H1[tiny[0]]+" minutes")+" of that day, it would be "+orr(tiny)+".":"";
 var say="You left out your birth time, so we read six of your eight letters. "+(n===1440?"Whatever the hour, all eight letters together would give you "+orr(E9)+" as your balancing element, not "+r.useEl+"."+few:n?"For "+span(n)+", your balancing element would be "+orr(E9)+", not "+r.useEl+"."+few:"Your balancing element is "+r.useEl+" at any hour of that day.")+(loud?" The hour could still change which part of your chart is the loudest.":"");
 var o={now:r.useEl,hours:n===1440?24:n<1380?Math.max(n?1:0,Math.round(n/60)):23,of:24,minutes:n,others:H1,battery:B1,forces:F1,loud:loud,day:day,month:month,pieces:C.length,say:say,tip:"If you can find out the time, add it before you open a reading."};Object.defineProperty(me,"_h",{value:o,configurable:true});return o}
function orr(E){return E.length<2?E.join(""):E.slice(0,-1).join(", ")+" or "+E[E.length-1]}
function type(p){return H.DM[p[0]][0].replace("The ","")+" "+ANI[p[1]]}
/* minutes of a day in words */
function span(n){var k=Math.round(n/60);return n>=1410?"almost all of that day":n<50?"less than an hour of that day":k===1?"about an hour of that day":"about "+k+" of the 24 hours of that day"}
/* the note about a missing birth time as it was until January 2027: thirteen samples a day, and the sums in fractions. Only a reading that was bought with it still says it (words() in read.js) */
function hours13(me){var i=me.born,at="_ho",as=function(x){return Object.assign({},x,x.before)};if(i.time)return null;if(me[at])return me[at];var c=use(me),r=as(c.r),H1={},n=0,seen=0,loud=false,by=mins(calculate(Object.assign({},i,{time:"12:00"})).r.P.solar)-720;
 [[30,1,0]].concat([1,2,3,4,5,6,7,8,9,10,11].map(function(b){return [b*120,2,b]}),[[1410,1,0]]).forEach(function(x){
  for(var k=0,w;k<3;k++){var t=x[0]-by+[0,-60,60][k],d=Math.floor(t/1440),m=t-d*1440;w=as(calculate(Object.assign({},i,{date:plus(i.date,d).toISOString().slice(0,10),time:("0"+Math.floor(m/60)).slice(-2)+":"+("0"+m%60).slice(-2)})).r);
   if(w.P.day.join()===r.P.day.join()&&w.P.hour[1]===x[2]){seen+=x[1];if(w.useEl!==r.useEl){n+=x[1];H1[w.useEl]=(H1[w.useEl]||0)+x[1]}else if(w.dom!==r.dom||w.strong!==r.strong)loud=true;break}}});
 /* by the sun the first minutes after midnight (or the last ones before it) belong to the neighboring day. If they'd change the element, "at any hour" would be wrong */
 var edge=Math.round(Math.abs(by)),near="";if(edge>4){for(var q=0;q<edge&&!near;q+=5){var g=by<0?q:1439-q;if(as(calculate(Object.assign({},i,{time:("0"+Math.floor(g/60)).slice(-2)+":"+("0"+g%60).slice(-2)})).r).useEl!==r.useEl)near=by<0?"in the first "+edge+" minutes after midnight, which still belong to the day before by the sun":"in the last "+edge+" minutes before midnight, which already belong to the next day by the sun"}}
 use(me);var E=Object.keys(H1).sort(function(a,b){return H1[b]-H1[a]}),or=E.length<2?E.join(""):E.slice(0,-1).join(", ")+" or "+E[E.length-1],
  say="You left out your birth time, so we read six of your eight letters. "+(seen<24?"The hour adds the other two, and it can change your balancing element.":n===24?"Whatever the hour, all eight letters together would give you "+or+" as your balancing element, not "+r.useEl+".":n?"For "+n+" of the 24 hours of that day, your balancing element would be "+or+", not "+r.useEl+".":"Your balancing element is "+r.useEl+" at "+(near?"almost ":"")+"any hour of that day."+(near?" Only "+near+", could it be another one.":"")+(loud?" The hour could still change which part of your chart is the loudest.":""));
 var o={now:r.useEl,hours:seen<24?null:n,of:24,others:H1,loud:loud,say:say,tip:"If you can find out the time, add it before you open a reading."};Object.defineProperty(me,at,{value:o,configurable:true});return o}
function hide(me,c){Object.defineProperty(me,"_",{value:c,configurable:true});Object.defineProperty(me,"_as",{value:{},writable:true,configurable:true})}
function foil(P){var k=W.__FOIL(P),f=k&&W.__FOILINFO[k];return k?{key:k,rank:f[0],title:f[1],oneIn:W.__ODDS(k,P),text:f[3]}:null}
/* two of the sixty names mean something else in everyday Korean. The note stands small, only with these two cards */
var NOTE={33:"병신 is the real name of your day in the Korean calendar. Yes, it also sounds like a swear word",9:"임신 is the real name of your day in the Korean calendar. Yes, in K-dramas it means pregnant"};
/* a character without the birthday behind it: the friend in a match */
function character(no,P){var ds=(no-1)%10,db=(no-1)%12,r={bnum:no,ds:ds,P:P||{day:[ds,db]}},w=W.__WHO(r);
 return {no:no,type:H.DM[ds][0].replace("The ","")+" "+ANI[db],nickname:w[0].replace(/^The /,""),line:w[1],letters:W.__KO2(ds,db),element:H.sEl(ds),animal:ANI[db],note:NOTE[no]||""}}
function born(i){var e=wrong(i);if(e)return {error:e};
 i={date:i.date,time:i.time||"",tz:zone(i.tz),lon:i.lon==null||isNaN(+i.lon)?null:+i.lon,who:/^[fm]$/.test(i.who)?i.who:"x",city:i.city?String(i.city).slice(0,80):""};
 var c=calculate(i),r=c.r,P=r.P,ty=W.__TYPE(r),say=W.__SAY(r),me=character(r.bnum,P),n={Wood:0,Fire:0,Earth:0,Metal:0,Water:0};
 [P.year,P.month,P.day,P.hour].forEach(function(p){if(p){n[H.sEl(p[0])]++;n[H.bEl(p[1])]++}});
 Object.assign(me,{more:[say[1],say[2]],about:{title:ty[0],text:ty[1]},inLove:{title:ty[2],text:ty[3]},fallsFor:W.__LONG.seat(r),year:W.__LONG.year(r),
  pillars:[pillar(P.year,"Year"),pillar(P.month,"Month"),pillar(P.day,"Day"),pillar(P.hour,"Hour")],yearAnimal:ANI[P.year[1]],
  needs:r.useEl,battery:r.strong?"big":"small",half:r.half,force:r.dom,forces:r.forces.slice(),even:r.even.slice(),counts:n,foil:foil(P),sunTime:P.solar||"",sun:sun(i,P),age:c.dy.age,born:i});
 hide(me,c);return me}
/* the last birthday typed on this phone: gone with the tab, unless they asked us to remember it. Same places and names as on the old site, so nobody who was remembered is forgotten */
function store(me){var i=me.born;BOX.set("saju-in",JSON.stringify({bd:i.date,bt:i.time||"12:00",nt:!i.time,tz:i.tz,gd:i.who}));BOX.set("inyeon-gd",i.who);
 if(i.lon==null)BOX.del("inyeon-city");else BOX.set("inyeon-city",JSON.stringify({n:i.city||"",co:"",pr:"",lon:i.lon,tz:i.tz}))}
function last(){try{var s=JSON.parse(BOX.get("saju-in")||"null");if(!s||!s.bd)return null;var c=null;try{c=JSON.parse(BOX.get("inyeon-city")||"null")}catch(e){}
 var has=c&&c.tz===s.tz&&typeof c.lon==="number";return {date:s.bd,time:s.nt?"":s.bt||"",tz:s.tz||"",lon:has?c.lon:null,city:has?[c.n,c.pr,c.co].filter(Boolean).join(", "):"",who:BOX.get("inyeon-gd")||s.gd||"x"}}catch(e){return null}}
function today(me,when){var r=use(me).r,d=when||new Date(),at=function(k){var x=new Date(d);x.setDate(d.getDate()+k);return W.__DAYSCORE(r,x)},x=at(0),n=W.__DAYNOTE(r,d),L=H.LUCK[x.good?x.e:r.useEl];
 return {date:d.toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"}),score:x.v,yesterday:at(-1).v,tomorrow:at(1).v,title:n[1],tip:n[2],says:n[3],face:n[0],why:W.__LONG.day(r,x),good:x.good,shaky:x.clash,
  day:{no:x.di+1,letters:W.__KO2(x.di%10,x.di%12),element:x.e,animal:ANI[x.di%12]},wear:{color:L[0],hex:L[3],numbers:L[1],direction:L[2]}}}
/* birth city: gives the time zone and the longitude, and with them the true solar time */
var CITY=null;
const fold=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
const ALIAS={"ciudad de mexico":"Mexico City","cdmx":"Mexico City","nyc":"New York","new york city":"New York","saigon":"Ho Chi Minh City","kl":"Kuala Lumpur","bombay":"Mumbai","calcutta":"Kolkata","peking":"Beijing","rio":"Rio de Janeiro","sf":"San Francisco","la":"Los Angeles","metro manila":"Manila","dc":"Washington, D.C.","washington dc":"Washington, D.C.","hcmc":"Ho Chi Minh City","bogota":"Bogota","sp":"Sao Paulo"};
const rank=(D,q)=>{const al=Object.keys(ALIAS).filter(k=>k.startsWith(q)||(q.startsWith(k)&&q.length<=k.length+1)).map(k=>fold(ALIAS[k])); const a=D.filter(c=>al.includes(c.k)).slice(0,3),b=[];for(const c of D)if(!a.includes(c)){if(c.k.startsWith(q))a.push(c);else if(q.length>2&&c.k.includes(q))b.push(c);if(a.length>=8)break}return a.concat(b).slice(0,8)};
function cities(text){var q=fold(String(text||"").trim());if(q.length<2)return Promise.resolve([]);
 CITY=CITY||fetch(API.citiesUrl).then(function(r){return r.json()}).then(function(j){return j.c.map(function(c){return {n:c[0],co:c[1],pr:c[2],lon:c[3],tz:j.tz[c[4]],k:fold(c[0])}})}).catch(function(){CITY=null;return []});
 return CITY.then(function(D){return rank(D,q).map(function(c){return {label:c.n+(c.pr?", "+c.pr:"")+", "+c.co,city:c.n+(c.pr?", "+c.pr:"")+", "+c.co,tz:c.tz,lon:c.lon}})})}
var part2,API={version:"8f88f854",citiesUrl:"cities.json",born:born,character:function(no){return character(no)},today:today,cities:cities,
 store:store,last:last,remember:function(on){return BOX.keep(!!on)},remembered:function(){return BOX.kept()},forget:function(){BOX.wipe()},hit:function(n){HIT(n)},
 /* part 2 with the gate, the readings and the payment: put both scripts in the page with defer, or call load() when the first screen stands */
 ready:new Promise(function(ok){part2=ok}),
 load:function(url){if(!API.ask&&!API._asked){API._asked=1;var s=root.document.createElement("script");s.src=url||"inyeon-read.js";s.onerror=function(){API._asked=0;s.remove()};root.document.head.appendChild(s)}return API.ready},
 _:function(f){f({hours:hours,hours13:hours13,orr:orr,span:span,W:W,DOC:DOC,BOX:BOX,HIT:HIT,H:H,ANI:ANI,API:API,use:use,plain:plain,pillar:pillar,foil:foil,character:character,inside:inside,root:root});part2(API)}};
Object.defineProperty(API,"_",{enumerable:false});
root.INYEON=API;if(typeof module!=="undefined"&&module.exports)module.exports=API;
})(typeof window!=="undefined"?window:globalThis);
