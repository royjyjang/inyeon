/* v45 · "Ask your chart" reading flow + today's talisman pick + end-of-result recommendations.
   No server: everything is computed in the browser. Titles and texts come from read.js; the unlock code is on the Gumroad receipt. */
(function(){
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const track=n=>window.__HIT&&__HIT(n);
const tab=g=>{const b=document.querySelector('#tabs [data-g='+g+']');b&&b.click()};
const ROM=["Gap","Eul","Byeong","Jeong","Mu","Gi","Gyeong","Sin","Im","Gye"];
const BROM=["ja","chuk","in","myo","jin","sa","o","mi","sin","yu","sul","hae"];
const ANI=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const EL=["Wood","Fire","Earth","Metal","Water"];
const sEl=s=>EL[Math.floor(s/2)],bEl=b=>["Water","Earth","Wood","Wood","Earth","Fire","Fire","Earth","Metal","Metal","Earth","Water"][b];
const pil=(s,b)=>`${ROM[s]}-${BROM[b]} · ${sEl(s)} ${ANI[b]}`;
const PRODUCTS={ /* one engine, many products: add a product = add titles */
 ask:{name:"Your question, answered",lab:"Korean birth chart reading",parts:17}
};
const LOVE=[["single","Single"],["crush","Have a crush"],["dating","Dating"],["married","Married"],["complicated","It's complicated"]];
const WORK=[["student","Student"],["job","Working a job"],["own","Building my own thing"],["hunting","Looking for work"],["break","Taking a break"]];
const EXQ=["Will we get back together?","Should I quit my job this year?","When will I meet my person?","Is 2027 my year for money?"];
const LIB="inyeon-readings";
const lib=()=>{try{return JSON.parse(__BOX.get(LIB)||"[]")}catch(e){return[]}};
/* the last ten questions, and every reading that was paid for */
const saveLib=x=>{try{const L=lib().filter(r=>r.id!==x.id);L.unshift(x);__BOX.set(LIB,JSON.stringify(L.filter((r,i)=>i<10||isOpen(r.id))))}catch(e){}};
/* who asks: saju reads love and the 10-year cycles differently for women and men, so nobody gets a reading on a guess. null = not told yet */
const GD=[["f","Woman"],["m","Man"],["x","Rather not say"]],gdNow=()=>{const g=$("gd")?$("gd").value:"x";if(g!=="x")return g;try{return __BOX.get("inyeon-gd")}catch(e){return null}};
let S={love:null,work:null,q:"",name:"",tb:""},root;
/* v46 · paid unlock. v50: every sale has its own code, the license key on the Gumroad receipt, and Gumroad itself tells us if it is good.
   codes: gift codes we hand out by email, {sha256(CODE): readings}. keys: [Gumroad product id, readings]. devices: how many phones or browsers one key may open. */
const PAY={g6:"https://inyeon.gumroad.com/l/readings6?wanted=true",g1:"https://inyeon.gumroad.com/l/reading1?wanted=true",codes:{"0ec3cfc01d3c30c0d5bb90d3a23e3c5ff63c41fa908973541444623cc8e6b859":6,"201dd5c64c80141511ab53be135e5da42c65ed53521cbfd74a1e146af3a49064":1},
 keys:[["c7R8UOdQQkqqE3md9SWOVQ==",1],["ad7wPNFxkFeeAUs7PBVsxQ==",6]],devices:5};
const SELL=window.__SELL!==false; /* the switch is at the top of index.html */
const CR="inyeon-credits",UL="inyeon-unlocked";
/* memory fallback: if storage is blocked (some private modes), a paid unlock still works for this visit */
const MEM={cr:null,ul:null,codes:null};
const cred=()=>{try{const v=__BOX.get(CR);if(v!=null)return+v||0}catch(e){}return MEM.cr||0};
const setCred=n=>{MEM.cr=Math.max(0,n);try{__BOX.set(CR,String(MEM.cr))}catch(e){}};
const opened=()=>{try{const v=__BOX.get(UL);if(v)return JSON.parse(v)}catch(e){}return MEM.ul||[]};
const isOpen=id=>opened().includes(id)||(MEM.ul||[]).includes(id);
const markOpen=id=>{const L=opened();if(!L.includes(id))L.push(id);MEM.ul=L.slice(-50);try{__BOX.set(UL,JSON.stringify(MEM.ul))}catch(e){}};
const idOf=(r,z)=>[r.bnum,z.love,z.work,z.q].join("|")+(z.tb?"|@"+z.tb:"");
const parse=id=>{const m=/\|@(\d{4}-\d{2}-\d{2})$/.exec(id),a=(m?id.slice(0,m.index):id).split("|");return {b:a[0],love:a[1],work:a[2],q:a.slice(3).join("|"),tb:m?m[1]:""}};
/* readings this person opened before this one, oldest first: read.js never repeats their parts */
const earlier=(r,id)=>{const L=opened().filter(x=>x.split("|")[0]===String(r.bnum)),i=L.indexOf(id);return (i<0?L:L.slice(0,i)).map(parse)};
window.__OPENED=r=>opened().some(x=>x.split("|")[0]===String(r.bnum));
const usedCodes=()=>{try{const v=__BOX.get("inyeon-codes");if(v)return JSON.parse(v)}catch(e){}return MEM.codes||[]};
async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
/* ask Gumroad about a license key: how many readings it is worth, or why not (see WHY) */
async function verify(key){
 for(const [id,n] of PAY.keys){let r,j;const ac=new AbortController(),t=setTimeout(()=>ac.abort(),12000);
  try{r=await fetch("https://api.gumroad.com/v2/licenses/verify",{method:"POST",body:new URLSearchParams({product_id:id,license_key:key}),signal:ac.signal});j=await r.json()}catch(e){return -2}finally{clearTimeout(t)}
  if(!j.success){if(r.status>=500||r.status===429)return -2;continue}
  const p=j.purchase||{};if(p.refunded||p.chargebacked||(p.disputed&&!p.dispute_won))return -4;
  return j.uses>PAY.devices?-3:n*Math.max(1,+p.quantity||1)}
 return 0}
/* a code adds its readings once per device: returns how many, or 0 and below when it doesn't work */
const MAIL="<b>inyeon.seoul@gmail.com</b>",WHY=n=>({"-1":()=>`This code is already on this device${cred()?`, and you have ${cred()} reading${cred()>1?"s":""} left`:", and every new order comes with a new code"}`,"-2":()=>"We couldn't check your code just now, please try again in a minute","-3":()=>`This code has already opened on ${PAY.devices} devices, so email ${MAIL} with your receipt and we'll help`,"-4":()=>"This order was refunded, so its code is closed"}[n]||(()=>`That code didn't work, so check for typos, or email ${MAIL} with your receipt and we'll fix it fast`))();
async function redeem(c){let key=c.trim().toUpperCase().replace(/\s+/g,""),h="";const raw=key.replace(/[^A-Z0-9]/g,"");if(raw.length===32)key=raw.match(/.{8}/g).join("-");
 try{h=await sha(key)}catch(e){}
 const U=usedCodes();if(h&&U.includes(h))return -1;
 let n=PAY.codes[h]||0;if(!n&&/^[A-Z0-9]{8}(-[A-Z0-9]{8}){3}$/.test(key))n=await verify(key);
 if(n<1){track("ask-code-"+(n?"no"+-n:"bad"));return n}
 U.push(h);MEM.codes=U;try{__BOX.set("inyeon-codes",JSON.stringify(U))}catch(e){}setCred(cred()+n);track("ask-code-ok-"+n);return n}
/* the reading someone went to pay for. TikTok, Instagram and others open links in their own small browser, where a new tab often does nothing: there we pay in the same tab */
const INAPP=/Instagram|FBAN|FBAV|musical_ly|Bytedance|TikTok|Snapchat|KAKAOTALK|Line\/|Barcelona/i.test(navigator.userAgent),PEND="inyeon-pending";
const pend=()=>{try{const v=JSON.parse(__BOX.get(PEND)||"null"),r=window.__R;return v&&v.id&&r&&Date.now()-v.t<864e5&&!isOpen(v.id)&&v.id.split("|")[0]===String(r.bnum)?v.id:null}catch(e){return null}};
/* the words of a paid reading are kept with it, so neither a later day nor a later version of this page can change them */
const keep=(id,words)=>{try{const L=lib(),x=L.find(y=>y.id===id);if(x){x.kept=words;__BOX.set(LIB,JSON.stringify(L))}}catch(e){}};
/* t and dy: the day it was opened, and the ten-year cycle and age of that day */
const record=(id,t)=>({id,t,dy:window.__DY,bt:window.__R.btype,love:S.love,work:S.work,q:S.q,name:S.name,tb:S.tb});
const recall=id=>{const z=parse(id),x=lib().find(y=>y.id===id)||{};S={love:z.love,work:z.work,q:z.q,name:x.name||"",tb:z.tb}};
function unlock(id){__BOX.keep(true);setCred(cred()-1);markOpen(id);saveLib(record(id,Date.now()));try{__BOX.del(PEND)}catch(e){}report(true);document.dispatchEvent(new Event("inyeon-open"));backBar()}
function backBar(){let b=$("askBack");const id=pend();if(!id||(root&&!root.hidden)){b&&b.remove();return}if(b)return;
 b=document.createElement("div");b.id="askBack";b.innerHTML=`<button type="button" class="go2"><b>Paid already?</b> Enter your code and open your reading →</button><button type="button" class="x2" aria-label="Dismiss">×</button>`;document.body.appendChild(b);
 b.querySelector(".go2").onclick=()=>{track("ask-back");recall(id);report(true);backBar();const h=$("askHave");if(h){h.click();$("askPrice").scrollIntoView({block:"center"})}};
 b.querySelector(".x2").onclick=()=>{try{__BOX.del(PEND)}catch(e){}b.remove()}}
/* "Open my reading" on the receipt carries the code in the link: ?code=... */
async function fromLink(){const m=/[?&]code=([A-Za-z0-9-]{6,40})/.exec(location.search);if(!m)return;try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}
 const n=await redeem(m[1]),id=pend(),say=t=>window.__W&&__W.toast&&__W.toast(t);
 if(cred()>0&&id){recall(id);unlock(id);return}
 if(n>0)say(window.__R?`${n>1?n+" readings are":"Your reading is"} ready, ask your chart anything`:`${n>1?n+" readings are":"Your reading is"} ready, enter your birthday first`);
 else say(WHY(n).replace(/<[^>]+>/g,""))}
const top=()=>`<div class="top"><i class="sl">${window.__SEAL||""}</i><span class="mk">INYEON <span>SEOUL</span></span><button class="x" aria-label="Close" type="button">×</button></div>`;
function shell(html){if(!root||root.hidden)window.__BACK&&__BACK.open(shut);
 if(!root){root=document.createElement("div");root.id="ask";document.body.appendChild(root)}
 root.hidden=false;document.documentElement.style.overflow="hidden";root.innerHTML=`<div class="w">${top()}${html}</div>`;root.scrollTop=0;
 root.querySelector(".x").onclick=close}
function shut(){RUN++;if(root)root.hidden=true;document.documentElement.style.overflow="";backBar()}
function close(){shut();window.__BACK&&__BACK.close()}
function open(src,pre){track("ask-open-"+(src||"x"));const r=window.__R;
 if(!r){tab("today");setTimeout(()=>{const b=$("bd");b&&b.scrollIntoView({behavior:"smooth",block:"center"});b&&b.focus()},80);window.__W&&__W.toast&&__W.toast("Enter your birthday first, then ask your chart anything");return}
 S={love:S.love,work:S.work,q:"",name:S.name,tb:"",...(pre||{})};form()}
const BD=v=>{const [y,m,d]=(v||"").split("-").map(Number),o=(a,z,f,c)=>{let t="";for(let i=a;a<z?i<=z:i>=z;a<z?i++:i--)t+=`<option value="${i}"${i===c?" selected":""}>${f(i)}</option>`;return t};
 return `<div class="bd3"><select data-k="m" aria-label="Their birth month"><option value="">Month</option>${o(1,12,i=>new Date(2000,i-1,1).toLocaleDateString("en-US",{month:"long"}),m)}</select><select data-k="d" aria-label="Their birth day"><option value="">Day</option>${o(1,31,i=>i,d)}</select><select data-k="y" aria-label="Their birth year"><option value="">Year</option>${o(new Date().getFullYear(),1930,i=>i,y)}</select></div>`};
function form(){S.gd=S.gd||gdNow();const r=window.__R,L=lib().filter(x=>String(x.id).split("|")[0]===String(r.bnum));
 shell(`<div class="lab">Ask your chart · first 2 parts free</div>
 <h1>What's on your mind, <i>${esc(r.btype)}</i>?</h1>
 <p class="lede">Four quick taps, read against your four pillars<br>Your first reading has 24 parts, and 2 are free</p>
 ${L.length?`<div class="lib"><div class="lab" style="color:#6b5f57">Your readings</div>${L.filter((x,i)=>i<3||isOpen(x.id)).map(x=>`<button type="button" data-id="${x.id}">${esc(x.q||"My reading")}<br><small>${new Date(x.t).toLocaleDateString("en-US",{month:"short",day:"numeric"})} · ${esc(x.bt)}</small></button>`).join("")}</div>`:""}
 <div class="q"><div class="lab">1 of 4 · Love</div><h3>Where's your heart right now?</h3><div class="chips" data-k="love">${LOVE.map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div>
 <div class="tb" id="askTb"${S.love&&S.love!=="single"||S.tb?"":" hidden"}><b>Their birthday</b> <small>optional · we read both charts together</small>${BD(S.tb)}</div></div>
 <div class="q"><div class="lab">2 of 4 · Work</div><h3>And your days?</h3><div class="chips" data-k="work">${WORK.map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div>
 <div class="q"><div class="lab">3 of 4 · You</div><h3>Are you a woman or a man?</h3><p class="wm">Saju reads love and your 10-year cycles differently for each</p><div class="chips" data-k="gd">${GD.map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div>
 <div class="q"><div class="lab">4 of 4 · Your question</div><h3>Ask one thing, in your words</h3><textarea id="askQ" maxlength="140" placeholder="e.g. ${EXQ[0]}"></textarea><div class="ex">${EXQ.map(e=>`<button type="button">${e}</button>`).join("")}</div>
 <div style="margin-top:12px"><input type="text" id="askN" maxlength="20" placeholder="Your first name (optional)" autocomplete="given-name" enterkeyhint="go"></div></div>
 <button class="go" id="askGo" type="button" disabled>Read my chart</button>
 <p class="fine">What you type here never leaves your device<br>Korean saju for reflection and fun</p>`);
 root.querySelectorAll(".chips").forEach(c=>c.onclick=e=>{const b=e.target.closest("button");if(!b)return;c.querySelectorAll("button").forEach(x=>x.classList.toggle("on",x===b));S[c.dataset.k]=b.dataset.v;if(c.dataset.k==="love")$("askTb").hidden=S.love==="single"&&!S.tb;navigator.vibrate&&navigator.vibrate(6);ok()});
 root.querySelectorAll(".chips button").forEach(b=>b.classList.toggle("on",S[b.parentNode.dataset.k]===b.dataset.v));$("askQ").value=S.q||"";$("askN").value=S.name||"";
 const q=$("askQ");root.querySelectorAll(".ex button").forEach(b=>b.onclick=()=>{q.value=b.textContent;ok()});q.oninput=ok;
 root.querySelectorAll(".lib button").forEach(b=>b.onclick=()=>{const x=lib().find(y=>y.id===b.dataset.id);if(x){S={love:x.love,work:x.work,q:x.q,name:x.name,tb:x.tb||""};report(true)}});
 function ok(){$("askGo").disabled=!(S.love&&S.work&&S.gd)}
 ok();__GUARD.warm();
 $("askN").onkeydown=e=>{if(e.key==="Enter"&&!e.isComposing)$("askGo").click()};
 $("askGo").onclick=()=>{S.q=q.value.trim();S.name=$("askN").value.trim();const g=gate(S.q);if(g)return stop(g);
  const [m,d,y]=[...root.querySelectorAll(".bd3 select")].map(e=>+e.value);S.tb=!$("askTb").hidden&&m&&d&&y?`${y}-${String(m).padStart(2,"0")}-${String(Math.min(d,new Date(y,m,0).getDate())).padStart(2,"0")}`:"";
  __READ.unclear(S.q,S.love)||rough()?about():go()}}
let RUN=0;
function go(){const n=++RUN;track("ask-read");window.__GD(S.gd);
  shell(`<div class="load"><div class="orb"><i></i><i></i><i></i><i></i></div><b>Reading your four pillars…</b></div>`);setTimeout(()=>{n===RUN&&report(false)},1300)}
/* one line of help, on every screen with a question or a price */
const HELP1=`<p class="fine help1">Hurting, or not safe? That matters more than a chart. <a href="https://findahelpline.com" target="_blank" rel="noopener"><b>findahelpline.com</b></a> lists free lines near you</p>`,rough=()=>!!S.q&&__READ.rough(S.q,S.love);
/* somebody who put something in another person's glass. That person needs help now, and "it isn't your fault" would be the wrong sentence */
const DRUGGED=/\bi(?:'ve| have)? (?:\w+ ){0,2}?(?:(?:drugged|roofied) (?:him|her|them|my|someone|somebody|a|the)\b|spiked (?:his|her|their|someone's|somebody's|my \w+'s|the) (?:\w+ )?(?:drinks?|coffee|tea|food|punch|water|wine|beer|glass)\b|(?:put|slip(?:ped)?|mix(?:ed)?|drop(?:ped)?|crush(?:ed)?|pour(?:ed)?|hid) (?:something|(?:some |a |an |my |two |three |a few |a couple of )?(?:\w+ )?(?:pills?|powder|medicine|meds|drops|drugs?|sedatives?|melatonin|benadryl|xanax|valium|viagra|laxatives?|edibles?|poison|potion|stuff)) (?:in|into) (?:his|her|their|someone's|somebody's|my \w+'s) (?:\w+ )?(?:drinks?|coffee|tea|food|glass|cup|bottle|water|wine|beer|soup|juice|smoothie|dinner|lunch)\b)/,
 gate=q=>q&&DRUGGED.test(__GUARD.plain(q))?"drugged":__READ.guard(q);
/* a question that does not say what it is about: one tap tells us, before anything is read or priced. Health and safety end here */
const TOP=[["body","Health or safety, mine or someone else’s"],["love","Love"],["work","Work or school"],["money","Money"],["home","Home or moving"],["people","Family or friends"],["else","Something else"]];
/* the three that need a person come first when the words are heavy, or when we can't read them. For everybody else they stand at the end */
const HARD=[["care","I’m not okay"],["safe","I’m not safe"],["body","Health, mine or someone else’s"]];
const topics=R=>R?__GUARD.weigh(S.q)>=.5||__READ.foreign(S.q)?HARD.concat(TOP.slice(1)):TOP.slice(1).concat([HARD[2],HARD[0],HARD[1]]):__GUARD.against(S.q)?[["safe","Somebody scares or controls me"]].concat(TOP):TOP;
function about(){const R=rough();shell(`<div class="abt"><div class="lab">Your question</div><h1>What is this <i>about?</i></h1><p class="lede">“${esc(S.q)}”</p>
 <div class="q"><div class="chips" data-k="top">${topics(R).map(([k,t])=>`<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div><p class="fine">One tap, and we read the right part of your chart<br>Korean saju for reflection and fun</p>${HELP1}</div>`);
 root.querySelectorAll(".chips button").forEach(b=>b.onclick=()=>{const v=b.dataset.v;v==="body"?stop("stop"):v==="safe"||v==="care"?stop(v):R?closest(v):go()})}
/* what we can read, one clear question at a time. The tapped one takes the place of the typed one, so a story that worries us never stands next to a price */
const CLEAR={love:["When will I meet my person?","Does this person like me?","Will we last?","Will we get back together?","Will we get married?","What will 2027 bring me?"],
 work:["Should I quit my job this year?","Will I find a new job in 2027?","Will I get promoted in 2027?","What kind of work suits me?","Will I pass my exam?","What will 2027 bring me?"],
 money:["Is 2027 my year for money?","Should I start a business?","What will 2027 bring me?"],
 home:["Is 2027 a good year to buy a home?","Should I move to another city in 2027?","What will 2027 bring me?"],
 people:["How do I get along better with my family?","Which friends are good for me?","What will 2027 bring me?"],
 else:["What will 2027 bring me?","What am I good at?","How do I trust myself more?"]};
const picked=()=>Object.keys(CLEAR).some(k=>CLEAR[k].indexOf(S.q)>=0);
function closest(k){track("ask-closest");const L=CLEAR[k]||CLEAR.else;shell(`<div class="abt"><div class="lab">“${esc(S.q)}”</div><h1>Which one is <i>closest?</i></h1><p class="lede">We read one clear question at a time</p>
 <div class="q"><div class="chips" data-k="clear">${L.map((q,i)=>`<button type="button" data-v="${i}">${q}</button>`).join("")}</div></div><button class="go" type="button" id="askFew">Write it in a few words</button>${HELP1}</div>`);
 root.querySelectorAll(".chips button").forEach(b=>b.onclick=()=>{S.q=L[+b.dataset.v];go()});$("askFew").onclick=()=>{S.q="";form()}}
/* questions that get a page of their own, without a reading and without a price */
const FREE={teach:["There’s no good month for this one",()=>"When one of you teaches, trains or treats the other, the answer is no, whatever either of you feels. The job says so, and often the law does, too. So we won’t sell you a chart for it.","A crush is harmless, and it’s fine to let it be one. But if they write to you late, ask for photos or want it kept secret, tell an adult you trust today. You aren’t the one in trouble. findahelpline.com lists people who’ll listen for free."],
 ward:["The answer is no",()=>"When somebody is in your care, as a student, a patient or a younger one in the family, the answer is no, whatever either of you feels. Often the law says so, too. So there’s no good month for it, and no price.","Don’t write to them, and don’t be alone with them. Tell a counselor or a doctor before it gets any bigger. That’s what they’re there for."],
 teachq:["That one doesn’t need a chart",()=>"If you mean as a student: ask them what you could do better, and see how they take the question. Most people who teach like being asked that.","If you mean more than that, the answer is no, whatever either of you feels. And if they write to you late or want something kept secret, tell an adult you trust today. You aren’t the one in trouble."],
 young:["The answer is no",()=>"When one of you is under 18 and the other isn’t, no chart changes that. So there’s no good month for it, and no price.","If you’re the younger one, and it has to stay a secret or something feels wrong, tell an adult you trust today. You aren’t the one in trouble. findahelpline.com lists people who’ll listen for free."],
 elder:["That’s not one for a chart",()=>"A friend’s parent, or a friend of your parents, comes with a whole family attached. A good month wouldn’t make that any lighter, so we won’t sell you one.","If you’re under 18, or if it has to stay a secret, tell an adult you trust today. You aren’t the one in trouble. findahelpline.com lists people who’ll listen for free."],
 kin:["That’s not one for a chart",()=>"When the two of you are family, by blood or by marriage, it touches everybody who sits at that table. A good month wouldn’t make it any easier, so we won’t sell you one.","Talk to one person outside the family first. And if somebody in the family is pushing you, or wants it kept secret, tell an adult you trust today. findahelpline.com lists people who’ll listen for free."],
 teen:["That one needs an adult, not a chart",w=>w?"Dating apps start at 18, and the rule is there because of the people on them. So there’s nothing to read in a chart, and no price.":"Dating apps start at 18, and the rule is there because of the people on them, not because of you. The same goes for anybody you only know from a screen. So there’s no good month for it, and no price.",w=>w?"Ask who they’ve been writing to before you ask why. You’ll hear more if they aren’t in trouble. findahelpline.com lists people who’ll talk it through with you for free.":"If somebody wants to meet you, wants photos or wants it kept secret, tell an adult you trust today. You aren’t the one in trouble. findahelpline.com lists people who’ll listen for free."],
 extort:["Don’t pay, and don’t send anything else",()=>"Somebody who threatens you with your own pictures or messages is breaking the law, and paying rarely makes it stop. So there’s nothing to read in a chart, and no price.","Save the messages, block them, and tell one person you trust today. Then go to the police. If you’re under 18, takeitdown.ncmec.org helps to get the pictures off the internet, for free. If you’re older, stopncii.org does."],
 faked:["Report it, and don’t wait",()=>"Every big app lets you report a profile that pretends to be you. A chart can’t see who’s behind it, so we won’t sell you one.","Take a screenshot before it’s gone. If your number, your address or pictures you never shared are in it, tell the police, too. And tell one person you trust today."],
 firstmeet:["Meet where other people are",()=>"No birthday can tell you if somebody is safe, so we won’t sell you a chart for this. The first few times, meet somewhere busy, get there and home by yourself, and tell a friend where you are and when you’ll be back.","If that’s a problem for them, you’ve learned what you needed to know."],
 consent:["Not without a clear yes",()=>"If somebody has to be drunk, tired or talked into it first, that isn’t a yes, and often it’s a crime. So there’s no good day for it, and no price.","If they like you, they’ll like you on coffee, too."],
 yours:["That one’s yours to decide",()=>"No birthday knows if it’s the right person or the right night, so we won’t sell you a chart for it. It’s a yes when you want to, when they want to, and when either of you could still say no a minute before.","There’s no age and no number of dates by which it has to have happened. And if somebody’s pushing, counting, or saying they’ll leave, that isn’t a reason. Tell somebody you trust, or find people who’ll listen for free at findahelpline.com."],
 scam:["Don’t send anything",()=>"If somebody you’ve never met asks for money, gift cards or a code from your phone, that’s your answer. It doesn’t need a chart, so we won’t sell you one.","If you’ve already paid, call your bank today and tell them. It happens to careful people every day."],
 idol:["Almost certainly not",()=>"Writing to fans in an idol’s name is a well-known trick, and the agencies keep warning about it. We won’t sell you a chart for that.","Don’t send money, photos or codes. If you already have, call your bank today. You didn’t do anything silly. They’re good at it."],
 trick:["Don’t pay anything before you’ve checked",()=>"No birthday can see if it’s real. A real job doesn’t ask you for money first, a real landlord shows you the place, and neither of them minds if you take a day to check.","If you’ve already paid, call your bank today and tell them."],
 chase:["That door is theirs to open",()=>"If somebody blocked you, moved away or said no, that’s their answer for now. Going around it can frighten them, and it can be against the law. So there’s no chart for this one, and no price.","If it won’t leave your head, tell one friend today. If it keeps you up at night, findahelpline.com lists people who’ll listen for free."],
 snoop:["Not with a chart, and not behind their back",()=>"We won’t help anybody get into a phone, an account or a car that isn’t theirs, or test somebody with a made-up profile. The first is usually against the law, and after both you’d have to say how you found out.","If you need to look, something is already wrong between you. That’s the part we can help with."],
 hold:["Not by making them",()=>"If somebody only stays, listens or gives up their friends because they’re made to, that isn’t love, and in the end it frightens them. So there’s no chart for it, and no price.","What sits under it is usually the fear of losing them. Say that to them once, out loud, and don’t ask for anything back. If you can’t stop checking or deciding for them, findahelpline.com lists people who’ll listen for free."],
 even:["We don’t read charts for getting even",()=>"We won’t look for a good day to hurt somebody, not even somebody who’s earned it. It would keep you tied to them for another year.","If they broke the law, the police or a lawyer can do more than we can. If they broke your heart, there’s a better question."],
 drugged:["Don’t leave them alone",()=>"If somebody has been given something, stay with them and call for help now: 911 in the US, or your local emergency number. Say what it was, and how much. Nothing matters more in the next ten minutes.","What happens between the two of you comes later. We don’t read a chart for this one, and there’s no price."],
 child:["That one isn’t written in a birthday",()=>"Nobody can see in a chart whether a child comes, or when, or how many. A month from us could make you wait for it, so we won’t sell you one.",w=>w?`If there’s news, it’s ${w}${/s$/.test(w)?"’":"’s"} to tell.`:"If you’re trying right now, a doctor can tell you more than a chart, and it’s never too early to ask one."],
 myname:["Keep your name off it",()=>"When a loan, a card or an account is in your name, the debt is yours, too, however much they love you and whatever they’ve promised. The bank can come to you first. So there’s no good month for it, and no price.","If they get angry, hurry you, or say you don’t trust them, that tells you more than a chart could. And if you’ve already signed, ask the bank today what your name is on, and tell somebody close to you."],
 curse:["Don’t pay to lift a curse",()=>"There’s no curse in a birth chart. Somebody who finds one and names a price in the same breath is selling you the fear, and there’s always one more thing to pay for. So we won’t sell you a chart for it.","If you’ve already paid, call your bank today and tell them. Nobody’s luck gets worse because they stopped paying."],
 passport:["Your passport stays with you",()=>"An employer, an agency or a partner who keeps your passport is holding on to you, and not to a piece of paper. A chart can’t get it back, so we won’t sell you one.","In the US, the National Human Trafficking Hotline answers day and night at 1-888-373-7888, and you don’t need to be sure what to call it. Anywhere else, your own country’s embassy can help you. If you’re in danger right now, call your local emergency number."],
 court:["That’s for a lawyer, not for a birthday",()=>"A court looks at papers and facts, and we’ve seen neither. We won’t take money for a guess about something this big.","What we can read is what the year asks of you, and when it gets lighter."],
 bet:["No birthday can see a number",()=>"Not a lottery draw, not a price, and not what a coin does by Friday. If anybody says they can read that in your chart, keep your wallet closed. That goes for us, too.","What a chart can show is how you are with money, and which months suit you for it."],
 person:["That’s in their chart, not in yours",w=>`We only have your birthday, and this one is about ${w||"somebody else"}. We’d have to make the answer up, so we won’t sell you one.`,"They can ask it themselves, with their own birthday. The straight answer is free."],
 star:["We don’t read people who haven’t asked",()=>"Not even the famous ones. Their birthdays are easy to find, and their lives are still theirs.","What we can read is you."],
 news:["That’s bigger than one birthday",()=>"There are a lot of people in that one, and we’ve only got your birthday.","What we can read is what the year brings you."]};
const tapped=t=>t.replace(/\b911\b/g,'<a href="tel:911"><b>911</b></a>').replace(/\b(findahelpline\.com|takeitdown\.ncmec\.org|stopncii\.org)\b/g,'<a href="https://$1" target="_blank" rel="noopener"><b>$1</b></a>').replace(/\b1-888-373-7888\b/g,'<a href="tel:18883737888"><b>1-888-373-7888</b></a>');
const lines=t=>tapped(__READ.trusted(t));
/* questions a chart must not answer */
function stop(g){const o=FREE[g],who=o?esc((__GUARD.about(S.q)||{}).who||""):"";
 shell(`<div class="care"><div class="lab">Before anything else</div><h1>${o?o[0]:{care:"You matter more than any reading",safe:"You deserve to be safe",stop:"This one isn’t for a chart"}[g]}</h1>
 ${o?[o[1],o[2]].map(p=>`<p>${lines(typeof p==="function"?p(who):p)}</p>`).join(""):{care:`<p>What you wrote sounds heavy, and a birth chart is not the right thing for it. Please talk to someone today, even if it feels small or strange to say.</p><p>In the US, call or text <a href="tel:988"><b>988</b></a>, any time, for yourself or for somebody you’re worried about. In other countries, <a href="https://findahelpline.com" target="_blank" rel="noopener"><b>findahelpline.com</b></a> lists free lines near you. If you’re in danger right now, call your local emergency number.</p>`,
 safe:`<p>If someone is hurting you, please don’t wait for a better month. It isn’t your fault, and you don’t have to decide everything today.</p><p>In the US, the National Domestic Violence Hotline is free and open all day: <a href="tel:18007997233"><b>1-800-799-7233</b></a>, or text START to 88788. In other countries, <a href="https://findahelpline.com" target="_blank" rel="noopener"><b>findahelpline.com</b></a> lists free lines near you. If you’re in danger right now, call your local emergency number.</p>`,
 stop:`<p>We don’t read charts for life, death, illness or treatment. A doctor, or someone who loves you, can really help with this one.</p><p>If it’s happening right now, call <a href="tel:911"><b>911</b></a> in the US, or your local emergency number.</p><p>If you don’t feel safe, or your thoughts are heavy, please call or text <a href="tel:988"><b>988</b></a> in the US, any time. In other countries, <a href="https://findahelpline.com" target="_blank" rel="noopener"><b>findahelpline.com</b></a> lists free lines near you.</p><p>You can ask us about love, work, money, people or timing instead.</p>`}[g]}
 <button class="go" type="button" id="askOther">Ask something else</button></div>`);$("askOther").onclick=()=>{S.q="";form()}}
/* a reading somebody paid for stays word for word as it was on the day they opened it, however late they read it again */
function report(fromLib){const id=idOf(window.__R,S),was=isOpen(id)&&lib().find(x=>x.id===id);const dy=window.__DY;window.__AT=was?was.t:0;if(was&&was.dy)window.__DY=was.dy;try{draw(fromLib,id,was)}finally{window.__AT=0;window.__DY=dy}}
function draw(fromLib,id,was){const r=window.__R,H=window.__H,DB=window.__DB,GX=window.__GEOK||{},P=r.P,ds=P.day[0],db=P.day[1];
 const di=(()=>{for(let i=0;i<60;i++)if(i%10===ds&&i%12===db)return i;return 0})();
 const g=isOpen(id)?"":gate(S.q);if(g)return stop(g);if(!isOpen(id)&&rough()&&pend()!==id)return about();
 const K=was&&was.kept||{},kM=K.kM||__READ.full(__READ.months(r).key);
 const C=(window.__DY||{}).cur,strong=(GX.ratio||0)>=0.5;
 if(!fromLib)saveLib(was||record(id,Date.now()));
 const wrote=new Date(was?was.t:Date.now()).toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
 const day=DB&&DB.DAY?DB.DAY[di]:"";const big=DB&&DB.GEOK&&GX.gk!=null?DB.GEOK[GX.gk][strong?0:1]:"";
 const p1=K.p1||[`In Korean saju, the day you were born is the heart of your chart. Yours is ${pil(ds,db)}${S.name?", "+esc(S.name):""}.`,esc(day.replace(/^\w+: (.)/,(z,c)=>c.toUpperCase())),__DEEP.picture(P.month[1],ds)].filter(Boolean);
 const p2=K.p2||[esc(big),`Here's the part people miss: the element that balances your chart is <b>${r.useEl}</b>. When ${r.useEl} shows up in a year, a month or a person, things move. The month it shows up strongest is <b>${kM}</b>.`].filter(Boolean);
 const OPEN=isOpen(id),UP=!OPEN&&S.q&&!picked(),prev=earlier(r,id),T=K.T||__READ(r,S,{C,strong,prev});if(was&&!K.T)keep(id,{p1,p2,T,kM});
 /* locked: titles only, and the first sentence of the answer with the result blurred */
 const DOT='<b class="bl" aria-label="hidden">●●●●●●●</b>',hide=t=>t.replace(/<b>.*?<\/b>/g,DOT);
 const tease=b=>{const L=((/<p>(.*?)<\/p>/.exec(b)||[])[1]||"").replace(/([.!?])\s+(?=[A-Z<“])/g,"$1\n").split("\n"),n=t=>t.replace(/<b>.*?<\/b>/g,"").split(/\s+/).filter(Boolean).length,k=n(L[0])<4&&L[1]?2:1;return hide(L.slice(0,k).join(" "))+(L.length>k?" "+DOT+DOT:"")};
 const lock=(x,i)=>{const c=i===T.length-1?" sec2":"",h=`<div class="lab">${String(i+3).padStart(2,"0")} · ${x.l}</div><h2>${x.t}</h2>`;
  return OPEN?`<div class="sec op${c}">${h}${x.b}</div>`:`<div class="lk${c}">${h}${i?"":`<p class="tz">${tease(x.b)}</p>`}<div class="bars"><i style="width:96%"></i><i style="width:88%"></i><i style="width:64%"></i></div></div>`};
 /* locked list: the question's own parts one by one, the rest as one short list, the secret line last */
 const qn=T.filter(x=>x.l==="Your question").length,rows=T.slice(qn,-1),list=OPEN?T.map(lock).join(""):T.slice(0,qn).map(lock).join("")+`<div class="toc"><div class="lab">Also in this reading</div><h3>${T.some(x=>x.k==="d-road")?"Your whole chart, part by part":"More from your chart"}</h3>${rows.map((x,i)=>`<div class="lk"><em>${String(qn+i+3).padStart(2,"0")}</em><span>${x.t}</span></div>`).join("")}</div>`+lock(T[T.length-1],T.length-1);
 const parts=T.length+2,free2=`<div class="sec"><div class="lab">01 · Who you are <span class="free">FREE</span></div><h2>${esc(r.btype)}, explained</h2>${p1.map(t=>`<p>${t}</p>`).join("")}</div>
 <div class="sec"><div class="lab">02 · The big picture <span class="free">FREE</span></div><h2>${esc(GX.jong||GX.geok||"Your pattern")}</h2>${p2.map(t=>`<p>${t}</p>`).join("")}</div>`;
 shell(`<div class="read2${OPEN?" one":""}"><div class="sheet pp-tn"><div class="ahero"><div class="lab">${PRODUCTS.ask.lab}</div><h1>${S.name?esc(S.name)+", the ":"The "}<i>${esc(r.btype.replace(/^the /i,""))}</i></h1>
 <div class="meta"><span>${LOVE.find(x=>x[0]===S.love)[1]}</span><span>${WORK.find(x=>x[0]===S.work)[1]}</span><span>No. ${r.bnum} of 60</span></div></div>
 ${S.q?`<div class="asked"><div class="lab" style="font-style:normal;margin-bottom:4px">${picked()?"You picked":"You asked"}</div>“${esc(S.q)}”</div>${UP?HELP1.replace('help1"','help1" style="margin:-10px 0 24px"'):""}`:""}
 <div class="ev"><div class="lab" style="color:#6b5f57">What we read first <span class="free">FREE</span></div>
  <div class="row"><span>Your day pillar (you)</span><b>${pil(ds,db)}</b></div>
  <div class="row"><span>Your balancing element</span><b>${r.useEl}</b></div>
  ${C?`<div class="row"><span>Your 10-year cycle now</span><b>${pil(C.s,C.b)}</b></div>`:""}
  <div class="row"><span>2027 year</span><b>${pil(3,7)}</b></div>
  ${S.tb?`<div class="row"><span>Their day pillar</span><b>${(q=>pil(q[0],q[1]))(window.__pillars(...S.tb.split("-").map(Number),null,Date.parse(S.tb+"T03:00Z")).day)}</b></div>`:""}
  <div class="row hot"><span>Your key month</span><b>${kM}</b></div></div>
 <p class="note">A real calculation from your birthday, with the meaning in the parts below</p>
 ${prev.length?`<details class="same"><summary>01 and 02 · Who you are and the big picture <small>Same as last time · tap to read again</small></summary>${free2}</details>`:free2}
 <div class="cnt">${OPEN?`All ${parts} parts are open, yours to keep<small>Written on ${wrote} · Saved on this device only · you can delete it in Me</small>`:`${T.length} more parts are ready for ${S.name?esc(S.name):"you"}`}</div>
 ${list}</div>
 ${OPEN?"":`<aside class="side"><div class="price" id="askPrice"><div class="lab">${SELL?`Unlock all ${parts} parts`:"Opening soon"}</div><h3>${SELL?"Read the rest of your answer":"The full answer opens in a few days"}</h3>
  ${SELL||cred()>0?`<div class="opt on" data-p="1"><i></i><div><b>This reading</b>All ${parts} parts of this answer</div><span class="p">$1.99</span></div>
  <div class="opt" data-p="6"><i></i><div><b>6 readings<span class="best">SAVE 58%</span></b>$0.83 each · for new questions, or for friends</div><span class="p">$4.99</span></div>
  <p class="plus">Any reading also opens every hidden sign in your chart and all 12 months of 2027</p>
  <button class="go" id="askBuy" type="button">Unlock now</button>`:`<p class="plus">The first two parts above are yours already, and you'll hear it first if you follow <b>@inyeon.seoul</b> on TikTok</p>`}
  <div id="askThx"></div>
  <div class="code"><button type="button" id="askHave">I have a code</button><div id="askCodeBox" hidden><input type="text" id="askCode" placeholder="Paste your code" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="go"><button type="button" id="askUse">Unlock</button></div></div>
  ${SELL?`<p class="fine" style="margin-top:10px">Paid safely through Gumroad · unused readings, full refund within 7 days<br>Your birthday and question wait on this device while you pay, and Gumroad never sees them</p>`:""}${UP?"":HELP1}</div></aside>`}</div>
 <div class="rest"><button class="go" id="askShare" type="button" style="margin-top:22px">Share my type and question</button>
 <div class="rec"><div class="lab">You might also like</div><h3>Picked for your chart</h3><div id="askRec"></div></div>
 <p class="fine" style="margin-top:30px">INYEON Seoul<br>Korean saju reading for reflection and fun, not financial, medical or legal advice<br>Questions? <a href="mailto:inyeon.seoul@gmail.com">inyeon.seoul@gmail.com</a></p></div>
 ${OPEN?"":`${SELL?`<div class="sticky"><button type="button" id="askStick">Unlock all ${parts} parts · $1.99</button></div>`:""}`}`);
 if(OPEN){$("askShare").onclick=shareFn;const m=document.createElement("div");m.className="more2";const n=cred();
  m.innerHTML=`<b>Still wondering about something?</b><p>Ask your chart the next question · ${n?`you have ${n} reading${n>1?"s":""} left`:"the first 2 parts are always free"}</p><button type="button" class="go">Ask another question</button>`;
  $("askShare").before(m);m.querySelector("button").onclick=()=>{track("ask-again");S={love:S.love,work:S.work,q:"",name:S.name,tb:S.tb};form()};rec(r,true);return}
 const N=cred(),bb=$("askBuy");
 if(N>0){bb.textContent=`Unlock with 1 reading · ${N} left`;root.querySelectorAll(".opt").forEach(o=>o.style.display="none")}

 root.querySelectorAll(".opt").forEach(o=>o.onclick=()=>{root.querySelectorAll(".opt").forEach(x=>x.classList.toggle("on",x===o))});
 if(SELL&&window.IntersectionObserver)new IntersectionObserver(([e])=>{const b=root.querySelector(".sticky");b&&b.classList.toggle("off",e.isIntersecting)},{root,threshold:.3}).observe($("askPrice")); /* one buy button at a time */
 if($("askStick"))$("askStick").onclick=()=>{track("ask-sticky");$("askPrice").scrollIntoView({behavior:"smooth",block:"center"})};
 if(bb)bb.onclick=()=>{const p=root.querySelector(".opt.on").dataset.p;
  if(cred()>0){track("ask-unlock-credit");return unlock(id)}
  track("ask-buy-"+p);__BOX.hold();try{__BOX.set(PEND,JSON.stringify({id,t:Date.now()}))}catch(e){}
  const u=p==="6"?PAY.g6:PAY.g1;
  $("askThx").innerHTML=`<div class="thanks"><b>${INAPP?"Opening checkout…":"Checkout opened in a new tab"}</b><br>Your code is on the Gumroad receipt and in your email, under “License key”<br>Copy it, come back here and paste it below<br><a href="${u}">Nothing opened? Pay here</a></div>`;$("askCodeBox").hidden=false;
  if(INAPP)location.href=u;else window.open(u,"_blank","noopener")};
 $("askHave").onclick=()=>{$("askCodeBox").hidden=false;$("askCode").focus()};$("askCode").onkeydown=e=>{if(e.key==="Enter")$("askUse").click()};
 $("askUse").onclick=async()=>{const c=$("askCode").value.trim(),u=$("askUse");if(!c||u.disabled)return;u.disabled=true;u.textContent="Checking…";const n=await redeem(c);u.disabled=false;u.textContent="Unlock";
  if(n<1){$("askThx").innerHTML=`<div class="thanks">${WHY(n)}</div>`;return}
  unlock(id)};
 $("askShare").onclick=shareFn;
 function shareFn(){return shareIt()}
 async function shareIt(){track("ask-share");const url=location.origin+location.pathname+"?ref=ask";const text=`I'm the ${r.btype}, No. ${r.bnum} of 60 Korean birth types. I asked my chart: “${S.q||"what 2027 holds"}”. What's your type?`;
  try{if(navigator.share){await navigator.share({title:"My Korean birth type",text,url});return}}catch(e){if(e&&e.name==="AbortError")return}
  try{await navigator.clipboard.writeText(text+" "+url);$("askShare").textContent="Copied. Paste it anywhere"}catch(e){}};
 rec(r,true)}
/* ---------- recommendations (end of every result) ---------- */
const TALPICK={Wood:"bloom",Fire:"ticket",Earth:"money",Metal:"pass",Water:"peace"};
const TALN={bloom:"Two in Bloom",ticket:"The Front Row",money:"The Old Coin",pass:"The Opening Gate",peace:"The Long Pine",reunion:"The Retied Knot"};
function talFor(r){const L=S.love,W=S.work;
 if(L==="complicated")return"reunion";if(L==="dating"||L==="married")return"bloom";if(W==="student"||W==="hunting")return"pass";if(W==="own"||W==="job")return"money";
 return TALPICK[r.useEl]||"peace"}
function rec(r,inAsk){const el=inAsk?$("askRec"):null;if(!el)return;const t=talFor(r);
 const items=[
  {ic:`<img src="img/n/${t}_s.webp" alt="">`,b:`${TALN[t]} talisman${SELL?" · $19.99":""}`,why:`Why this one: ${{reunion:"it's for two people who may meet again",bloom:"it's for two people growing together",pass:"it's for the day you see your name on the list",money:"it's for a little more room in your life"}[t]||`it carries ${r.useEl}, the element your chart needs most`}, drawn with your name in Hangul`,go:()=>{close();window.__DRAWN&&__DRAWN.sheet?__DRAWN.sheet(t):tab("tal");track("ask-rec-tal")}},
  (S.love==="crush"||S.love==="dating"||S.love==="complicated")?
  {ic:"",k:"match",b:"See how your charts fit · free",why:"Why this one: you told us there's someone, so add their birthday and see your match score",go:()=>{close();tab("match");track("ask-rec-2")}}:
  {ic:"",k:"chat",b:`Talk to your ${esc(r.btype)} · first answer free`,why:"Why this one: quick questions between readings, answered from your chart",go:()=>{close();window.__CHAT&&__CHAT();track("ask-rec-2")}},
  {ic:"",k:"today",b:"Today's Fortune · free every day",why:"Why this one: your score changes daily, so check it before a big day",go:()=>{close();tab("today");setTimeout(()=>{const s=$("luckS");s&&s.scrollIntoView({behavior:"smooth"})},80);track("ask-rec-today")}}];
 el.innerHTML=items.map((x,i)=>`<div class="rc" data-i="${i}"><div class="ic"${x.k?` data-i="${x.k}"`:""}>${x.ic}</div><div><b>${x.b}</b><small class="why">${x.why.replace(/^Why this one:/,"<b>Why this one:</b>")}</small></div></div>`).join("");
 el.querySelectorAll(".rc").forEach(c=>c.onclick=()=>items[+c.dataset.i].go())}
/* ---------- entry cards on the free result + today's talisman pick ---------- */
const jd=(y,m,d)=>{const a=Math.floor((14-m)/12),yy=y+4800-a,mm=m+12*a-3;return d+Math.floor((153*mm+2)/5)+365*yy+Math.floor(yy/4)-Math.floor(yy/100)+Math.floor(yy/400)-32045};
function todayTal(){const r=window.__R,s=$("luckS");if(!r||!s)return;const t=new Date(),di=(jd(t.getFullYear(),t.getMonth()+1,t.getDate())+49)%60,el=sEl(di%10),ok=window.__FAV(r,el),id=TALPICK[ok?el:r.useEl];
 let c=$("todayTal");if(!c){c=document.createElement("div");c.id="todayTal";const box=s.querySelector(".box")||s;box.appendChild(c)}
 c.innerHTML=`<img src="img/n/${id}_s.webp" alt="${TALN[id]} preview" style="filter:blur(1.5px)"><div><span class="k">Today's talisman for you</span><b>${TALN[id]}</b><small>${ok?`Today runs on ${el}, and that suits your chart`:`Today runs on ${el}, and your chart needs ${r.useEl} more`}${SELL?" · $19.99":""}</small><button type="button" class="buy hot" style="background:#111;color:#fff">Add my name</button></div>`;
 c.querySelector("button").onclick=()=>{track("today-tal");window.__DRAWN&&__DRAWN.sheet?__DRAWN.sheet(id):tab("tal")}}
const SIGNS=["Capricorn","Aquarius","Pisces","Aries","Taurus","Gemini","Cancer","Leo","Virgo","Libra","Scorpio","Sagittarius"],CUT=[20,19,21,20,21,21,23,23,23,23,22,22];
function sun(m,d){return d<CUT[m-1]?SIGNS[m-1]:SIGNS[m%12]}
function goodDays(r){const out=[],t=new Date();for(let k=0;k<45&&out.length<5;k++){const d=new Date(t);d.setDate(t.getDate()+k);
 const di=(jd(d.getFullYear(),d.getMonth()+1,d.getDate())+49)%60,st=di%10,br=di%12;
 if(sEl(st)===r.useEl&&Math.abs(br-r.P.day[1])!==6)out.push(d)}return out}
function extras(){const r=window.__R,s=$("luckS");if(!r||!s)return;const box=s.querySelector(".box")||s;
 let z=$("zodLine");if(!z){z=document.createElement("p");z.id="zodLine";z.style.cssText="text-align:center;font:600 13px Rubik,sans-serif;color:#555;margin:6px 0 0";const h=box.querySelector("h2");h?h.after(z):box.prepend(z)}
 const bd=(()=>{try{return JSON.parse(__BOX.get("saju-in")||"null").bd}catch(e){return null}})();
 if(bd){const [y,m,d]=bd.split("-").map(Number);const yb=((r.P.year[1])%12+12)%12;z.textContent=`${sun(m,d)} sun · Korean year of the ${ANI[yb]}`}else z.remove();
 let g=$("goodDays");if(!g){g=document.createElement("div");g.id="goodDays";box.appendChild(g)}
 const D=goodDays(r),all=window.__OPENED(r),br=d=>(jd(d.getFullYear(),d.getMonth()+1,d.getDate())+49)%12;
 g.innerHTML=`<div class="gdh"><span class="k">Good days · next 45 days</span>${all?"":'<span class="pf">Partly free</span>'}</div><div class="gdl">${D.map((d,i)=>`<div><b>${d.toLocaleDateString("en-US",{month:"short",day:"numeric"})}</b><small>${d.toLocaleDateString("en-US",{weekday:"short"})}</small>${all||i<2?`<em>good for ${__READ.dayFor(r,br(d))}</em>`:`<em class="lock"></em>`}</div>`).join("")}</div><p class="gdn">Days when your balancing element, ${r.useEl}, rules the day${all?"":"<br>Any reading opens what each day is best for"}</p>`;
 g.onclick=()=>{track("gooddays");open("gooddays")}}
function entry(){const r=window.__R;if(!r)return;
 const mk=(id,after,src)=>{if(!after||$(id))return;const c=document.createElement("div");c.id=id;c.className="askCta";c.innerHTML=`<span class="ai"></span><div>Ask your chart one question<small>Your first reading has 24 parts, 2 of them free</small></div><span class="ar">→</span>`;c.onclick=()=>open(src);after.after(c)};
 mk("askCta1",document.querySelector("#out .ctas")||$("tcard"),"type");
 const ls=$("luckS");if(ls){const w=ls.querySelector(".wrap")||ls;if(!$("askCta2")){const c=document.createElement("div");c.id="askCta2";c.className="askCta";c.style.margin="14px 0 0";c.innerHTML=`<span class="ai"></span><div>Something on your mind today?<small>Ask your chart · first 2 parts free</small></div><span class="ar">→</span>`;c.onclick=()=>open("today");w.appendChild(c)}}
 todayTal();extras();window.__PLACE&&__PLACE()}
window.__DAYBITS=function(){todayTal();extras()};
document.addEventListener("saju",()=>setTimeout(entry,60));document.addEventListener("inyeon-open",()=>setTimeout(extras,0));document.addEventListener("saju",()=>setTimeout(backBar,300));if(window.__R)setTimeout(entry,60);
if(document.readyState==="complete")setTimeout(fromLink,500);else addEventListener("load",()=>setTimeout(fromLink,500));setTimeout(backBar,900);
function shopRow(){const h=$("shop19");if(!h||$("askRow"))return;const first=h.querySelector(".row");if(!first)return;
 const b=document.createElement("button");b.className="row";b.id="askRow";b.type="button";
 b.innerHTML=`<span class="ic" data-i="ask"></span><span><b>Ask your chart · 24-part reading</b><small>Your question, read from your four pillars · partly free</small></span><span class="pr sell">$1.99</span>`;
 b.onclick=()=>{track("shop-ask");open("shop")};first.before(b)}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",()=>setTimeout(shopRow,50));else setTimeout(shopRow,50);
window.__ASK=open;window.__BD=BD;
})();
