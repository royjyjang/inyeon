/* v48 · Match tab: your card and theirs, side by side. The score comes from read.js, so the match, the duo chat and the readings always show the same number. */
(function(){
const $=i=>document.getElementById(i);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const track=n=>{try{window.goatcounter&&goatcounter.count&&goatcounter.count({path:"click-"+n,title:n,event:true})}catch(e){}};
/* by how the two day elements meet: same, you feed them, you shape them, they shape you, they feed you */
const TAG=[["Mirror pair","Same element, same moves. Easy to love, hard to argue with."],["Care pair","You fuel them. Make sure it flows both ways."],["Spark pair","You steer, they push back. Sparks first, then growth."],["Spark pair","They steer, you push back. Sparks first, then growth."],["Care pair","They fuel you. Say thank you out loud."]];
const theirs=v=>{const [y,m,d]=v.split("-").map(Number),P=window.__pillars(y,m,d,null,Date.UTC(y,m-1,d,3)),H=window.__H,ds=P.day[0],db=P.day[1];let n=0;for(let i=0;i<60;i++)if(i%10===ds&&i%12===db)n=i+1;
 return {P,ds,el:H.sEl(ds),bnum:n,btype:H.DM[ds][0].replace("The ","")+" "+H.ANI[db]}};
let mine=0;
function draw(){const r=window.__R,s=$("matchS");if(!r||!s||mine===r.bnum)return;mine=r.bnum;
 s.querySelector(".wrap").innerHTML=`<div class="mt"><div class="lab">Bias match · free</div><h2>You and them, <i>chart to chart</i></h2>
 <p class="lede">A crush, a partner, a friend or your bias. Their birthday is enough.</p>
 <div class="two"><div class="cd">${__PC(r,r.el,{})}<small>You</small></div><div class="cd" id="mtYou"><div class="blank">?</div><small>Them</small></div></div>
 <div class="bdl">Their birthday</div>${window.__BD("")}
 <button type="button" class="buy hot" id="mtGo">See our match</button><p class="err" id="mtErr" role="alert"></p><div id="mtRes" aria-live="polite"></div></div>`;
 $("mtGo").onclick=go}
function go(){const r=window.__R,[m,d,y]=[...document.querySelectorAll("#matchS .bd3 select")].map(e=>+e.value);
 if(!(m&&d&&y)){$("mtErr").textContent="Pick their month, day and year first.";return}$("mtErr").textContent="";track("match-go");
 const tb=`${y}-${String(m).padStart(2,"0")}-${String(Math.min(d,new Date(y,m,0).getDate())).padStart(2,"0")}`,t=theirs(tb),sc=window.__READ.score(r,t.P),rel=window.__G(r.ds,t.ds),
  fo=window.__FOIL(t.P),fi=fo&&window.__FOILINFO[fo],isNew=window.__COLLECT&&window.__COLLECT(t.bnum);
 $("mtYou").innerHTML=__PC(t,t.el,{})+`<small>Them</small>`;$("mtYou").classList.remove("in");void $("mtYou").offsetWidth;$("mtYou").classList.add("in");
 $("mtRes").innerHTML=`<div class="res2"><div class="n"><b id="mtN" style="font-weight:400">0</b><span>%</span></div><h3>${TAG[rel][0]}</h3><p>${TAG[rel][1]}</p>
 <p class="pull">${fi?`Their card is a ${fi[0]}: ${fi[1]}, 1 in ${fi[2]}.`:`They're the ${esc(t.btype)}, No. ${t.bnum} of 60.`}${isNew?" New in your collection.":""}</p>
 <button type="button" class="buy hot" id="whyBtn">Why ${sc}%? Ask your chart</button><div class="lns"><button type="button" id="mtDuo">Watch your characters chat</button><button type="button" id="mtSh">Share our match</button></div></div>`;
 let c=0;const still=matchMedia("(prefers-reduced-motion: reduce)").matches,iv=setInterval(()=>{c=still?sc:Math.min(sc,c+2);const n=$("mtN");if(!n)return clearInterval(iv);n.textContent=c;if(c>=sc){clearInterval(iv);navigator.vibrate&&navigator.vibrate(40)}},18);
 $("mtYou").scrollIntoView({behavior:still?"auto":"smooth",block:"start"});
 $("whyBtn").onclick=()=>window.__ASK("match",{q:"Are we a good match?",tb});
 $("mtDuo").onclick=()=>{track("match-duo");window.__DUO();const i=$("dd");if(i)i.value=tb};
 $("mtSh").onclick=async()=>{track("match-share");const text=`We're a ${sc}% ${TAG[rel][0].toLowerCase()}: ${r.btype} × ${t.btype}. What's your Korean birth type?`,url=location.origin+location.pathname+"?ref=match";
  try{if(navigator.share){await navigator.share({title:"Our Korean birth match",text,url});return}}catch(e){return}
  try{await navigator.clipboard.writeText(text+" "+url);$("mtSh").textContent="Copied. Paste it to them."}catch(e){}}}
document.addEventListener("saju",()=>setTimeout(draw,0));if(window.__R)setTimeout(draw,0);
document.addEventListener("click",e=>{if(e.target&&e.target.id==="collGo"){const b=document.querySelector("#tabs [data-g=match]");b&&b.click()}});
})();
