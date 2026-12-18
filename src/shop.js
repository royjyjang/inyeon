/* v21 shop: chat · readings · personal talisman (drawn for one person) */
(function(){
const $=i=>document.getElementById(i),B=document.body;
const PRICE=50;
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* ---------- talisman data (v23: six personal editions) ---------- */
const TAL={
 pass:["The Opening Gate","합격부","May I pass the exam.","시험에 꼭 붙기를","For the day you see your name on the list.","life"],
 money:["The Old Coin","재물부","May I have room to breathe.","여유가 생기기를","For a little more room in your life.","money"],
 ticket:["The Front Row","티켓팅부","May I see you from the front row.","앞자리에서 보기를","For the moment the lights go down.","fan"],
 peace:["The Long Pine","평안부","May peace stay with me for years.","오래 평안하기를","For many quiet mornings to come.","life"],
 reunion:["The Retied Knot","재회부","May we meet again when the time is right.","때가 되면 다시 만나기를","For the words you might say next time.","love"],
 bloom:["Two in Bloom","인연부","May we grow together in trust.","믿음으로 함께 피어나기를","For the life you’re growing together.","love"]};
const IDS=Object.keys(TAL);
/* ---------- chart helpers ---------- */
const SK=["갑","을","병","정","무","기","경","신","임","계"],BK=["자","축","인","묘","진","사","오","미","신","유","술","해"];
const SR=["Gap","Eul","Byeong","Jeong","Mu","Gi","Gyeong","Sin","Im","Gye"],BRo=["ja","chuk","in","myo","jin","sa","o","mi","sin","yu","sul","hae"];
const ELs=["Wood","Wood","Fire","Fire","Earth","Earth","Metal","Metal","Water","Water"];
const AN=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
const ANK=["쥐","소","호랑이","토끼","용","뱀","말","양","원숭이","닭","개","돼지"];
const COLK={Wood:"푸른",Fire:"붉은",Earth:"노란",Metal:"흰",Water:"검은"};
const ELT={Wood:["Growing and generous","of green wood"],Fire:["Warm and bright","carrying candlelight"],Earth:["Steady and kind","of the earth"],Metal:["Clear and loyal","of metal"],Water:["Deep and gentle","of water"]};
const ANT=["you find the way through before anyone sees the door","you walk your own road, steady and quiet","you are the one who goes first","you notice the chance before anyone else","you were made for the big moment","once you choose, you stay focused to the end","you run toward what you love","people feel at ease beside you","you turn any problem into a game you can win","you show up, on time, every time","you keep the people you love safe","you make everything around you fuller"];
const HOUR={Wood:"5–7 AM",Fire:"11 AM–1 PM",Earth:"1–3 PM",Metal:"5–7 PM",Water:"9–11 PM"};
function yearInfo(r){const [s,b]=r.P.year,el=ELs[s];return{ko:SK[s]+BK[b],en:el+" "+AN[b],rom:SR[s]+"-"+BRo[b],kd:COLK[el]+" "+ANK[b],txt:`${ELT[el][0]}. Like ${/^[AEIOU]/.test(AN[b])?"an":"a"} ${AN[b].toLowerCase()} ${ELT[el][1]}, ${ANT[b]}.`}}
function pillars(r){const P=r.P,L=[P.year,P.month,P.day].concat(P.hour?[P.hour]:[]);return{ko:L.map(x=>SK[x[0]]+BK[x[1]]).join(" · "),en:L.map(x=>SR[x[0]]+"-"+BRo[x[1]]).join(" · ")}}
/* ---------- name → Hangul ---------- */
const DICT={emily:"에밀리",olivia:"올리비아",emma:"엠마",sophia:"소피아",sofia:"소피아",isabella:"이사벨라",mia:"미아",ava:"에이바",grace:"그레이스",chloe:"클로이",lily:"릴리",hannah:"한나",sarah:"사라",jessica:"제시카",ashley:"애슐리",jennifer:"제니퍼",michelle:"미셸",nicole:"니콜",rachel:"레이첼",rebecca:"레베카",amanda:"아만다",megan:"메건",lauren:"로런",kayla:"케일라",madison:"매디슨",abigail:"애비게일",elizabeth:"엘리자베스",anna:"안나",ana:"아나",maria:"마리아",valentina:"발렌티나",camila:"카밀라",lucia:"루시아",daniela:"다니엘라",gabriela:"가브리엘라",fernanda:"페르난다",mariana:"마리아나",ximena:"히메나",paula:"파울라",andrea:"안드레아",carolina:"카롤리나",juliana:"줄리아나",beatriz:"베아트리스",larissa:"라리사",camille:"까미유",lea:"레아",manon:"마농",ines:"이네스",julia:"줄리아",laura:"라우라",sophie:"소피",clara:"클라라",marie:"마리",linh:"린",anh:"아인",trang:"짱",mai:"마이",lan:"란",ngoc:"응옥",huong:"흐엉",thao:"타오",vy:"비",ploy:"플로이",mint:"민트",fern:"펀",bank:"뱅크",beam:"빔",nam:"남",pim:"핌",praew:"프래우",putri:"뿌뜨리",siti:"시티",dewi:"데위",ayu:"아유",nur:"누르",rizky:"리즈키",aisyah:"아이샤",nurul:"누룰",jasmine:"재스민",angel:"엔젤",kim:"킴",joy:"조이",mary:"메리",angela:"안젤라",kristine:"크리스틴",john:"존",james:"제임스",michael:"마이클",david:"데이비드",daniel:"다니엘",chris:"크리스",alex:"알렉스",ryan:"라이언",kevin:"케빈",jason:"제이슨",justin:"저스틴",brandon:"브랜던",tyler:"타일러",ethan:"이선",noah:"노아",liam:"리암",lucas:"루카스",mateo:"마테오",diego:"디에고",carlos:"카를로스",luis:"루이스",juan:"후안",jose:"호세",miguel:"미겔",gabriel:"가브리엘",pedro:"페드로",rafael:"라파엘",thomas:"토마스",hugo:"위고",louis:"루이",nathan:"네이선",leo:"레오",minh:"민",huy:"휘",duc:"득",bao:"바오",arif:"아리프",budi:"부디",adi:"아디",sam:"샘",ben:"벤",max:"맥스",jake:"제이크",zoe:"조이",ella:"엘라",ellie:"엘리",ruby:"루비",amelia:"아멜리아",charlotte:"샬럿",harper:"하퍼",evelyn:"에블린",scarlett:"스칼렛",victoria:"빅토리아",natalie:"나탈리",stella:"스텔라",luna:"루나",aria:"아리아",nora:"노라",hazel:"헤이즐",violet:"바이올렛",aurora:"오로라",isla:"아일라",maya:"마야",nina:"니나",elena:"엘레나",alice:"앨리스",eva:"에바",lisa:"리사",rose:"로즈",jade:"제이드",jenny:"제니",jennie:"제니",lalisa:"라리사",rosie:"로지",kate:"케이트",katie:"케이티",amy:"에이미",lucy:"루시",molly:"몰리",ivy:"아이비",iris:"아이리스",hailey:"헤일리",bella:"벨라",sienna:"시에나",nicolas:"니콜라스",sebastian:"세바스티안",santiago:"산티아고",valeria:"발레리아",renata:"레나타",isabel:"이사벨",elisa:"엘리사",alejandro:"알레한드로",jasmin:"재스민",nguyen:"응우옌",thi:"티",jacqueline:"재클린",brittany:"브리트니",kwame:"콰메",mohammed:"무함마드",muhammad:"무함마드",yasmin:"야스민",chelsea:"첼시",tiffany:"티파니",kimberly:"킴벌리",samantha:"서맨사",natasha:"나타샤",priya:"프리야",ananya:"아나냐",aditi:"아디티",fatima:"파티마",layla:"레일라",sakura:"사쿠라",yuki:"유키",hana:"하나",mei:"메이",wei:"웨이"};
const ON={b:7,d:3,f:17,g:0,h:18,j:12,k:15,l:5,m:6,n:2,p:17,r:5,s:9,t:16,v:7,z:12,ch:14,sh:9,"":11};
const VW={eo:4,a:0,e:5,i:20,o:8,u:13,y:20,ee:20,ea:20,ie:20,oo:13,ou:13,au:8,oa:8,ue:13};
const GL={wa:9,we:15,wi:16,wo:14,wu:13,ya:2,ye:7,yo:12,yu:17,yi:20,sha:2,she:7,sho:12,shu:17,shi:20};
const CO={n:4,m:16,l:8,ng:21};
const syl=(l,v,t=0)=>String.fromCharCode(0xAC00+(l*21+v)*28+t);
function rule(w){
 w=w.replace(/ph/g,"f").replace(/tch/g,"ch").replace(/ck/g,"k").replace(/qu/g,"kw").replace(/x/g,"ks").replace(/c(?=[eiy])/g,"s").replace(/c(?!h)/g,"k").replace(/th/g,"t").replace(/gh/g,"g").replace(/wh/g,"w").replace(/([bdfgkprstvz])\1/g,"$1").replace(/aw/g,"o").replace(/ow(?![aeiou])/g,"o").replace(/ew(?![aeiou])/g,"u").replace(/er$/,"eo");
 if(w.length>3&&/[^aeiouy]e$/.test(w)&&/[aeiouy]/.test(w.slice(0,-2)))w=w.slice(0,-1);
 const T=[];let i=0;
 while(i<w.length){const c=w[i],n=w[i+1];
  if(/[aeiou]/.test(c)||(c=="y"&&!/[aeiou]/.test(n||""))){let v=c;while(i+1<w.length&&/[aeiou]/.test(w[i+1])&&v.length<2){v+=w[++i]}T.push({v});i++;continue}
  if((c=="s"||c=="c")&&n=="h"){T.push({c:c+"h"});i+=2;continue}
  if(c=="n"&&n=="g"&&!/[aeiouy]/.test(w[i+2]||"")){T.push({c:"ng"});i+=2;continue}
  T.push({c});i++}
 const out=[];let k=0;
 const pushV=(on,v,glide)=>{let key=(glide||"")+v[0];if(glide&&GL[key]!=null){out.push(syl(on==null?11:on,GL[key]));v=v.slice(1)}else if(on==="sh"&&GL["sh"+v[0]]!=null){out.push(syl(9,GL["sh"+v[0]]));v=v.slice(1);on=null}
  else{if(on==="sh")on=9;const vv=VW[v]!=null?v:v[0];if(glide)out.push(syl(on==null?11:on,glide=="w"?13:20));out.push(syl(on==null?11:on,VW[vv]));v=VW[v]!=null?"":v.slice(1)}
  for(const ch of v){if(ch=="i"||ch=="y")out.push(syl(11,20));else if(ch=="u")out.push(syl(11,13));else if(VW[ch]!=null)out.push(syl(11,VW[ch]))}};
 while(k<T.length){
  let cl=[];while(k<T.length&&T[k].c!=null)cl.push(T[k++].c);
  const v=k<T.length?T[k++].v:null;
  if(v==null){ // final cluster
   cl=cl.filter(x=>x!="r"&&x!="h");
   cl.forEach((x,j)=>{if(j==0&&CO[x]&&out.length){const p=out.pop(),cp=p.charCodeAt(0)-0xAC00;out.push(cp%28?p:String.fromCharCode(p.charCodeAt(0)+CO[x]))}else if(x=="ch")out.push("치");else if(x=="sh")out.push("시");else if(x=="j")out.push("지");else if(ON[x]!=null)out.push(syl(ON[x],18))});break}
  // consonants before a vowel
  let glide=null;
  if(cl.length&&(cl[cl.length-1]=="w"||cl[cl.length-1]=="y")){glide=cl.pop()}
  if(out.length&&cl.length){const f=cl[0];
   if(cl.length==1&&f=="l"){const p=out.pop();out.push(String.fromCharCode(p.charCodeAt(0)+((p.charCodeAt(0)-0xAC00)%28?0:8)))}
   else if(cl.length>=2&&CO[f]){const p=out.pop();out.push((p.charCodeAt(0)-0xAC00)%28?p:String.fromCharCode(p.charCodeAt(0)+CO[f]));cl.shift()}
   else if(cl.length>=2&&f=="r")cl.shift()}
  while(cl.length>1){const x=cl.shift();if(x=="r"&&out.length)continue;out.push(x=="ch"?"치":x=="sh"?"시":syl(ON[x]??11,18))}
  const on=cl.length?(cl[0]=="sh"?"sh":ON[cl[0]]):null;
  pushV(on==null?null:on,v,glide)}
 return out.join("")}
function toHangul(name){const parts=String(name).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z ]/g," ").trim().split(/\s+/).filter(Boolean);
 return parts.map(p=>DICT[p]||rule(p)).join("").slice(0,6)}
window.__TOHANGUL=toHangul;
/* ---------- UI ---------- */
const track=(n)=>{try{window.goatcounter&&goatcounter.count({path:"click-"+n,title:n,event:true})}catch(e){}};
function goTab(g){const b=document.querySelector('#tabs [data-g='+g+']');b&&b.click()}
function needChart(){if(window.__R)return false;window.__W&&__W.toast("Find your birth type first. It takes 10 seconds.");B.classList.remove("has");goTab("today");setTimeout(()=>{const f=$("f");f&&f.scrollIntoView({behavior:"smooth",block:"center"});const b=document.querySelector("#bdM")||$("bd");b&&b.focus()},200);return true}
const HOW=`<div class="how19"><h4>What you get</h4><ol>
 <li><b>Your talisman</b>The symbol you chose, your name brushed in Hangul with the Inyeon seal, and marks drawn from your four pillars. Its own edition number.</li>
 <li><b>Your certificate</b>Your wish in Korean, what the symbol means, your day pillar and birth year, explained in English.</li>
 <li><b>Your talisman page</b>A private link. Open the envelope and watch your name being written and sealed.</li>
 <li><b>Files to keep</b>Lock screen, a wallet-size print sheet with a fold guide, the certificate and a share card.</li></ol>
 <h4>How it arrives</h4><p>By email, within 24 hours. Digital only, nothing is shipped.</p></div>`;
function sheet(id){track("talisman-open");if(needChart())return;id=TAL[id]?id:"pass";
 const v=document.createElement("div");v.id="ps19";v.innerHTML=`<div class="in">
 <button class="x" aria-label="Close">×</button>
 <small class="eb">Made for you · Opening soon</small>
 <h3>Your wish. Your name.<br><i>Written in Hangul.</i></h3>
 <div class="pick">${IDS.map(k=>`<button data-id="${k}" class="${k==id?"on":""}"><img src="img/n/${k}_s.webp" alt=""><span>${TAL[k][0]}</span></button>`).join("")}</div>
 <div class="wish19"><b id="psW"></b><span id="psWk"></span></div>
 <label for="psN">The name to write on it</label>
 <input id="psN" maxlength="24" autocomplete="off" placeholder="Your name or nickname, in English">
 <div class="ko"><span>In Hangul</span><b id="psK">—</b></div>
 <p class="hint">Keep it short. Most people use the name friends call them.</p>
 <div class="pv19"><img id="psI" alt="Sample preview"><span>Sample preview · part of the design</span></div>
 ${HOW}
 <button class="go" id="psGo">Notify me when it opens</button>
 <p class="fine">Korean-inspired art for personal use. For fun &amp; reflection.</p></div>`;
 B.appendChild(v);B.style.overflow="hidden";
 const close=()=>{v.remove();B.style.overflow=""};v.querySelector(".x").onclick=close;v.onclick=e=>{if(e.target==v)close()};
 const N=$("psN"),K=$("psK");let cur=id;
 const upd=()=>{K.textContent=toHangul(N.value.trim())||"—";const t=TAL[cur];$("psW").textContent=t[2];$("psWk").textContent=t[3];$("psI").src=`img/n/${cur}.webp`};
 N.oninput=upd;
 v.querySelectorAll(".pick button").forEach(b=>b.onclick=()=>{v.querySelectorAll(".pick button").forEach(x=>x.classList.toggle("on",x==b));cur=b.dataset.id;track("talisman-pick-"+cur);upd()});
 $("psGo").onclick=()=>{track("talisman-notify-"+cur);try{const a=JSON.parse(localStorage.getItem("inyeon-wait")||"[]");a.push({id:cur,t:Date.now()});localStorage.setItem("inyeon-wait",JSON.stringify(a))}catch(e){}
  $("psGo").outerHTML=`<p class="done19">Thank you. Personal talismans open very soon. Keep this page, we’ll show it here first.</p>`};
 upd()}
/* ---------- build shop ---------- */
function grid(){const g=$("tGrid");if(!g||g.dataset.v23)return;g.dataset.v23=1;
 g.innerHTML=IDS.map(k=>{const t=TAL[k];return `<button class="tc" data-c="${t[5]}" data-id="${k}"><span class="smp">Sample</span><img src="img/n/${k}.webp" alt="${t[0]} talisman preview" loading="lazy"><h4>${t[0]}</h4><span class="kn">${t[1]} · Made for you</span><p>${t[4]}</p><span class="pr">Opening soon</span></button>`}).join("");
 g.addEventListener("click",e=>{const c=e.target.closest(".tc");if(!c)return;e.stopImmediatePropagation();e.preventDefault();sheet(c.dataset.id)},true)}
function build(){const s=$("talS");if(!s||$("shop19"))return;const wrap=s.querySelector(".wrap");
 const tb=document.querySelector('#tabs [data-g=tal]');if(tb){const n=[...tb.childNodes].find(n=>n.nodeType==3&&/Talismans/.test(n.textContent));if(n)n.textContent="Shop"}
 const h=document.createElement("div");h.id="shop19";h.innerHTML=`
 <h2>Shop</h2><p class="lede">Read your chart a little deeper. Then keep something made just for you.</p>
 <button class="hero" id="shHero"><div class="art"><img src="img/n/pass.webp" alt=""><span class="smp">Sample</span></div>
  <div class="tx"><small class="eb">Made for you · Opening soon</small><h3>Your wish. Your name.<br><i>Written in Hangul.</i></h3><p>A Korean bujeok with your name in Hangul brush, marks from your four pillars and a certificate that explains it all.</p><span class="cta">See how it works →</span></div></button>
 <h3 class="sub">Read your chart</h3>
 <button class="row" data-a="chat"><span class="ic">💬</span><span><b>Ask your chart</b><small>Chat with your type. One free answer a day.</small></span><span class="pr">1 Bok</span></button>
 <button class="row" data-a="y27"><span class="ic">📅</span><span><b>2027, month by month</b><small>Love, money and focus for each month.</small></span><span class="pr">5 Bok / mo</span></button>
 <button class="row" data-a="match"><span class="ic">💞</span><span><b>Bias Match</b><small>Your chart and theirs, side by side.</small></span><span class="pr">From free</span></button>
 <button class="row" data-a="duo"><span class="ic">🫶</span><span><b>Duo chat</b><small>Your character meets theirs.</small></span><span class="pr">Free</span></button>
 <h3 class="sub">Six talismans <small>made for one person</small></h3>`;
 wrap.prepend(h);const oh=[...wrap.children].find(e=>e.tagName=="H2"&&e!==h.querySelector("h2"));if(oh){oh.style.display="none";const p=oh.nextElementSibling;if(p&&p.tagName=="P")p.style.display="none"}
 $("shHero").onclick=()=>sheet("pass");
 h.querySelectorAll(".row[data-a]").forEach(b=>b.onclick=()=>{const a=b.dataset.a;track("shop-"+a);if(needChart())return;
  if(a=="chat")window.__CHAT&&__CHAT();else if(a=="duo")window.__DUO&&__DUO();else if(a=="match")goTab("match");else if(a=="y27"){goTab("type");setTimeout(()=>{const m=$("mon");m&&m.scrollIntoView({behavior:"smooth",block:"center"})},150)}});
 grid()}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",build);else build();
window.__DRAWN={sheet,toHangul};
/* ---------- v23 intent test: analytics + paid buttons = opening soon ---------- */
(function(){if(!document.querySelector('script[data-goatcounter]')){const g=document.createElement("script");g.async=true;g.src="https://gc.zgo.at/count.js";g.dataset.goatcounter="https://inyeon.goatcounter.com/count";document.head.appendChild(g)}
 let sent=false;document.addEventListener("saju",()=>{if(!sent){sent=true;track("result-shown")}});
 document.addEventListener("click",e=>{const a=e.target.closest&&e.target.closest('a[href^="GUMROAD"]');if(!a)return;e.preventDefault();e.stopImmediatePropagation();
  const lab=(a.textContent||"").replace(/[^0-9A-Za-z]+/g,"-").replace(/^-|-$/g,"").toLowerCase();track("buy-"+lab);
  window.__W&&__W.toast("Bok opens very soon ✨ Thanks, your tap tells us to hurry.")},true)})();

})();

/* v32: chat paywall → opening soon (no paid chat until real readings exist) */
(function(){const tr=(n)=>{try{window.goatcounter&&goatcounter.count({path:"click-"+n,title:n,event:true})}catch(e){}};
 function fix(root){(root.querySelectorAll?root:document).querySelectorAll(".pay:not([data-v32])").forEach(p=>{p.dataset.v32=1;
   p.querySelectorAll("a.buy").forEach(a=>a.remove());
   const h=p.querySelector("h3");if(h)h.textContent="Deeper readings are coming";
   const ps=p.querySelectorAll("p");if(ps[0])ps[0].innerHTML="Today\'s free answer is used.<br>Full readings from your whole chart open soon.";
   const b=document.createElement("button");b.className="buy";b.type="button";b.textContent="Notify me when it opens";
   b.onclick=ev=>{ev.stopPropagation();tr("chat-notify");try{const a=JSON.parse(localStorage.getItem("inyeon-wait")||"[]");a.push({id:"chat",t:Date.now()});localStorage.setItem("inyeon-wait",JSON.stringify(a))}catch(e){}b.textContent="You\'re on the list ✓";b.disabled=true};
   if(ps[0])ps[0].after(b);tr("chat-wall")});
  document.querySelectorAll("#chat .hd small, .hd small").forEach(s=>{if(/answers from your chart/.test(s.textContent))s.textContent="character chat · for fun"})}
 new MutationObserver(()=>fix(document)).observe(document.documentElement,{childList:true,subtree:true});})();
