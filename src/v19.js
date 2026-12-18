window.__FOIL=function(P){var TRI=function(b){return b%4},PEACH={0:9,2:3,1:6,3:0},NOBLE=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]];
 var ds=P.day[0],db=P.day[1],tri=[TRI(P.year[1]),TRI(db)];
 var pc=["year","month","hour"].filter(function(k){return P[k]&&tri.some(function(t){return PEACH[t]===P[k][1]})}).length;
 var nd=NOBLE[ds].indexOf(db)>=0,goe=(ds===6||ds===8)&&(db===4||db===10)||(ds===4&&db===10);
 if(nd&&pc)return "ultra";if(pc>=2)return "double";if(nd)return "gold";if(goe)return "steel";if(pc)return "peach";return null};

window.__FOILINFO={ultra:["Ultra Rare","Golden Blossom",51,"Noble Guardian and Peach Blossom, both in your chart. A rare pairing of charm and quiet luck."],double:["Super Rare","Double Blossom",27,"The attraction star shows up twice in your chart. People notice you before you speak."],gold:["Super Rare","Noble Guardian",22,"The helper star sits right in your own seat. Classic saju says help tends to find you when it matters."],steel:["Rare","Steel Star",12,"A commanding star in your day pillar. Big presence, strong will, made to lead."],peach:["Holo","Peach Blossom",4,"You carry the attraction star. Classic saju calls it the mark of natural charm."]};
(function(){
var COL={Wood:"#8fd8a7",Fire:"#f7a8c6",Earth:"#ffe45f",Metal:"#c8b6fa",Water:"#91c9f9"};
var KR={Wood:"목",Fire:"화",Earth:"토",Metal:"금",Water:"수"};
var KN=["큰나무","덩굴","태양","촛불","산","정원","칼","보석","바다","비"],AK=["쥐","소","호랑이","토끼","용","뱀","말","양","원숭이","닭","개","돼지"];
var EN=["Big Tree","Climbing Vine","Sun","Candle","Mountain","Garden","Sword","Jewel","Ocean","Rain"],AN=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Sheep","Monkey","Rooster","Dog","Pig"];
var ELS=["Wood","Wood","Fire","Fire","Earth","Earth","Metal","Metal","Water","Water"];
function rose(){var s='';[0,45,90,135].forEach(function(b){for(var k=0;k<9;k++){var a=b-9+k*2.25;s+='<ellipse rx="'+(60.8+k*1.55).toFixed(2)+'" ry="'+(171.6-k*1.4).toFixed(1)+'" transform="rotate('+a+')"/>'}});return '<svg class="rose" viewBox="-180 -180 360 360" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">'+s+'</svg>'}
var ROSE=rose();
function nameHTML(t){t=String(t||"").replace(/^The /,"");var w=t.split(" ");var last=w.pop();return (w.length?w.join(" ")+" ":"")+"<em>"+last+"</em>"}
window.__PC=function(r,el){var ds=r.ds,b=r.P.day[1];el=el||ELS[ds];
 var fo=window.__FOIL?__FOIL(r.P):null,fi=fo&&__FOILINFO[fo];
 return '<div class="pc pc19 e19-'+el+(fo?' foil foil-'+fo:'')+'" style="--c:'+COL[el]+'"><div class="meta"><svg aria-hidden="true"><use href="#seal"/></svg>'+(fi?'<span class="ftag">✦ '+fi[0]+'</span>':'')+'<span class="serial">No. '+String(r.bnum).padStart(3,"0")+' / 060</span></div>'+ROSE+'<div class="ch">'+(window.__CHARF?__CHARF(el,b,false):'')+'</div><div class="nm">'+nameHTML(r.btype)+'</div><div class="ed"><b>INYEON</b><span class="kr" lang="ko">'+KN[ds]+AK[b]+'</span><span>'+(ds%2?"Yin":"Yang")+' '+el+'</span></div>'+(fo?'<i class="sheen"></i>':'')+'</div>'};
function setMe(el){document.documentElement.style.setProperty("--me",COL[el]||COL.Wood)}
function ready(fn){document.readyState!="loading"?fn():document.addEventListener("DOMContentLoaded",fn)}
ready(function(){
 var $=function(i){return document.getElementById(i)};
 // nav tag
 var nav=document.querySelector("nav");if(nav&&!nav.querySelector(".v19tag")){var t=document.createElement("div");t.className="v19tag";t.innerHTML='<span class="cap19">Korean Saju</span><b lang="ko">인연</b>';var bk=nav.querySelector(".bok");nav.insertBefore(t,bk)}
 // hero copy
 var h=document.querySelector("#top h1");if(h){h.classList.add('bias19');h.innerHTML='<span>Your bias has a</span><span>Korean birth type.</span><span><em>So do you.</em></span>';}
 var l=document.querySelector("#top .lede");if(l)l.innerHTML="60 types. One is yours.<br>Find out which one in 10 seconds. It's free.";
 var sb=document.querySelector("#f button[type=submit]");if(sb&&!document.querySelector(".priv19")){var pv=document.createElement("p");pv.className="priv19";pv.textContent="Your birthday stays on your device.";sb.insertAdjacentElement("afterend",pv)}
 // stage
 var f=$("f");if(f&&!document.querySelector(".v19stage")){var st=document.createElement("div");st.className="v19stage";st.setAttribute("aria-hidden","true");
  st.innerHTML='<svg class="sky" viewBox="0 0 340 224" fill="none" stroke="currentColor" stroke-width=".85"><g transform="translate(170 112) rotate(-19)"><ellipse rx="166" ry="61"/><ellipse rx="166" ry="61" transform="rotate(28)"/><circle cx="166" r="4" fill="currentColor"/><circle cx="-101" cy="48.4" r="3.2" fill="currentColor"/><circle cx="-141" cy="-32.2" r="3.2" fill="#f8f5ec"/></g></svg><div class="who"></div><span class="fig cap19"></span><span class="vert cap19"></span>';
  f.parentNode.insertBefore(st,f);
  var who=st.querySelector(".who"),fig=st.querySelector(".fig"),vert=st.querySelector(".vert");
  var order=[];for(var i=0;i<60;i++)order.push(i);order.sort(function(){return Math.random()-.5});
  var k=0;function show(){var n=order[k++%60],ds=n%10,b=n%12,el=ELS[ds];who.innerHTML=window.__CHARF?__CHARF(el,b,false):"";fig.innerHTML="No. "+String(n+1).padStart(3,"0")+" &nbsp;·&nbsp; "+EN[ds]+" "+AN[b];vert.innerHTML="";}
  show();var red=matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(!red)setInterval(function(){if(document.body.classList.contains("hasR")||document.hidden)return;who.classList.add("out");setTimeout(function(){show();who.classList.remove("out")},350)},2400);
 }
 // birth ticket
 var row=document.querySelector("#f .row");if(false&&row&&!document.querySelector(".tk19")){var tk=document.createElement("div");tk.className="tk19";row.parentNode.insertBefore(tk,row);
  tk.innerHTML='<div class="tkh"><span class="cap19"><svg width="18" height="18" aria-hidden="true" style="vertical-align:-4px;margin-right:8px"><use href="#seal"/></svg>Birth ticket</span><span class="cap19 tkn">No. ?? / 060</span></div>';
  tk.appendChild(row);var ls=row.querySelectorAll("label");if(ls[0])ls[0].firstChild.textContent="Date of birth";if(ls[1])ls[1].firstChild.textContent="Time of birth";
  var perf=document.createElement("i");perf.className="perf";row.insertBefore(perf,ls[1]);
  var ck=document.querySelector("#f label.chk");if(ck&&ls[1])ls[1].appendChild(ck);}
 // clean birthday field (v20)
 (function(){var bd=$("bd"),bt=$("bt"),nt=$("nt"),row=document.querySelector("#f .row");if(!bd||!row||document.querySelector(".bd19"))return;
  var MN=["January","February","March","April","May","June","July","August","September","October","November","December"];
  var w=document.createElement("div");w.className="bd19w";var o='<div class="bd19l">Your birthday</div><div class="bd19"><select id="bdM" aria-label="Month"><option value="">Month</option>'+MN.map(function(m,i){return '<option value="'+(i+1)+'">'+m+'</option>'}).join("")+'</select><select id="bdD" aria-label="Day"><option value="">Day</option>';
  for(var d=1;d<=31;d++)o+='<option>'+d+'</option>';o+='</select><select id="bdY" aria-label="Year"><option value="">Year</option>';
  var Y=new Date().getFullYear();for(var y=Y;y>=1930;y--)o+='<option>'+y+'</option>';o+='</select></div><button type="button" class="bd19t" id="bdT">+ Add birth time <span>optional</span></button>';
  w.innerHTML=o;row.parentNode.insertBefore(w,row);document.body.classList.add("v20");
  var M=$("bdM"),D=$("bdD"),YY=$("bdY");function sync(){var m=+M.value,d=+D.value,y=+YY.value;if(!m||!d||!y){bd.value="";return}var mx=new Date(y,m,0).getDate();if(d>mx){d=mx;D.value=d}bd.value=y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0");bd.dispatchEvent(new Event("input",{bubbles:true}));bd.dispatchEvent(new Event("change",{bubbles:true}))}
  [M,D,YY].forEach(function(e){e.addEventListener("change",function(){e.classList.toggle("set",!!e.value);sync()})});
  function setNT(v){if(nt.checked!==v){nt.checked=v;nt.dispatchEvent(new Event("change",{bubbles:true}))}}
  setNT(true);var open=false;$("bdT").addEventListener("click",function(){open=!open;document.body.classList.toggle("v20t",open);setNT(!open);this.innerHTML=open?"− Remove birth time":"+ Add birth time <span>optional</span>"});
  var lb=bt&&bt.parentNode;if(lb&&lb.firstChild.nodeType==3)lb.firstChild.textContent="Birth time";
  if(bt&&!$("btH")){var tw=document.createElement("span");tw.className="bt19";var h='<select id="btH" aria-label="Hour">';for(var i=1;i<=12;i++)h+='<option>'+i+'</option>';h+='</select><b>:</b><select id="btM" aria-label="Minute">';for(var m=0;m<60;m++)h+='<option value="'+m+'">'+String(m).padStart(2,"0")+'</option>';h+='</select><select id="btP" aria-label="AM or PM"><option>AM</option><option>PM</option></select>';tw.innerHTML=h;bt.insertAdjacentElement("afterend",tw);bt.style.display="none";
   var H=$("btH"),Mi=$("btM"),Pp=$("btP");function from(){var v=(bt.value||"12:00").split(":"),hh=+v[0],mm=+v[1]||0;Pp.value=hh>=12?"PM":"AM";H.value=String(hh%12||12);Mi.value=String(mm)}
   function to(){var hh=+H.value%12+(Pp.value=="PM"?12:0);bt.value=String(hh).padStart(2,"0")+":"+String(Mi.value).padStart(2,"0");bt.dispatchEvent(new Event("input",{bubbles:true}));bt.dispatchEvent(new Event("change",{bubbles:true}))}
   [H,Mi,Pp].forEach(function(e){e.addEventListener("change",to)});from();setTimeout(from,300);nt.addEventListener("change",function(){[H,Mi,Pp].forEach(function(e){e.disabled=nt.checked})})}
 })();
 // form copy
 var nt=$("nt");if(nt&&nt.parentNode){var lb=nt.parentNode;for(var c=lb.lastChild;c;c=c.previousSibling)if(c.nodeType==3&&c.textContent.trim())c.textContent=" I don’t know my birth time"}
 var sm=document.querySelector("#f details.more summary");if(sm)sm.textContent="More options +";
 var sb=document.querySelector('#f button[type=submit]');if(sb)sb.innerHTML='<span>Meet my character</span><svg viewBox="0 0 32 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M0 12h30m-10-10 10 10-10 10"/></svg>';
 var nh=$("nextHint");if(nh)nh.textContent="Next: add your crush’s birthday and watch your two characters talk.";
 var rk=$("rvKeep");if(rk)rk.textContent="This one’s mine →";
 // element accent
 document.addEventListener("saju",function(){var r=window.__R;if(!r)return;setTimeout(function(){var t=$("tcard");if(!t||t.querySelector(".foilnote"))return;var fo=__FOIL(r.P),fi=fo&&__FOILINFO[fo];var d=document.createElement("p");d.className="foilnote";d.innerHTML=fi?"<b>✦ "+fi[0]+" · "+fi[1]+"</b>"+fi[3]+" About 1 in "+fi[2]+" people.":"<b>Standard edition</b>Your card is clean, no foil. About 6 in 10 people get this one.";t.appendChild(d)},80);var el=window.__H&&__H.sEl?__H.sEl(r.ds):ELS[r.ds];setMe(el);
  setTimeout(function(){var t=$("rvTop");if(t&&/yours/i.test(t.textContent))t.textContent="There you are.";},0)});
 // keep reveal title editorial
 var rt=$("rvTop");if(rt)new MutationObserver(function(){if(/It's yours!|Your birth portrait/.test(rt.textContent))rt.textContent="There you are."}).observe(rt,{childList:true,characterData:true,subtree:true});
 var rr=$("rvRare");if(rr)new MutationObserver(function(){if(/GOLD CARD/.test(rr.textContent)){rr.textContent=rr.textContent.replace(/✦ GOLD CARD ✦\s*/,"");return}if(/^Only 1 in 60 people are/.test(rr.textContent)){var r=window.__R,fo=r&&__FOIL(r.P),fi=fo&&__FOILINFO[fo];rr.innerHTML=fi?'<span class="rvf">✦ '+fi[0]+' · '+fi[1]+'</span>Only about 1 in '+fi[2]+' people pull this foil.':"Only 1 in 60 people get this card."}}).observe(rr,{childList:true,characterData:true,subtree:true});
 if(window.__R){var r=window.__R;setMe(window.__H&&__H.sEl?__H.sEl(r.ds):ELS[r.ds])}
});
})();

/* v23: refined reveal effect instead of confetti */
window.__confetti=function(n){if(n===0)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var w=document.createElement("div");w.className="spk19";var col=getComputedStyle(document.documentElement).getPropertyValue("--me")||"#f2c14e";
 var h='<i class="ring"></i>';for(var i=0;i<14;i++){var a=Math.random()*Math.PI*2,d=90+Math.random()*120,s=8+Math.random()*10;h+='<b style="--x:'+(Math.cos(a)*d).toFixed(0)+'px;--y:'+(Math.sin(a)*d).toFixed(0)+'px;--s:'+s.toFixed(0)+'px;--d:'+(Math.random()*.25).toFixed(2)+'s">✦</b>'}
 w.innerHTML=h;document.body.appendChild(w);setTimeout(function(){w.remove()},1500)};

/* v23: signature reveal — red thread, Inyeon seal, element flood, first blink */
document.addEventListener("saju",function(){var orig=window.__doFlip;if(!orig||orig.v23)return;
 var nf=function(){var fl=document.getElementById("flip");if(!fl||matchMedia("(prefers-reduced-motion: reduce)").matches){orig();return}
  var r=fl.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,W=innerWidth,H=innerHeight;
  var sv=document.createElementNS("http://www.w3.org/2000/svg","svg");sv.setAttribute("class","thr19");sv.setAttribute("viewBox","0 0 "+W+" "+H);
  var back0=fl.querySelector(".face.back"),br=(back0||fl).getBoundingClientRect(),kx=br.left+br.width/2,ky=br.bottom+2;
  var d="M -30 "+(H*.92)+" C "+(W*.55)+" "+(H*.98)+", "+(W*.02)+" "+(ky+170)+", "+(kx-14)+" "+(ky+18)+" C "+(kx+6)+" "+(ky-6)+", "+(kx+30)+" "+(ky+14)+", "+(kx+10)+" "+(ky+30)+" C "+(kx-6)+" "+(ky+42)+", "+(kx-22)+" "+(ky+18)+", "+(kx+2)+" "+(ky+8)+" C "+(kx+20)+" "+(ky+2)+", "+(kx+44)+" "+(ky+26)+", "+(kx+64)+" "+(ky+58);
  sv.innerHTML='<path d="'+d+'" fill="none" stroke="#d8331f" stroke-width="2.6" stroke-linecap="round" pathLength="1"/>';document.body.appendChild(sv);
  var back=back0,st=document.createElement("img");st.src="img/seal19.png";st.className="stp19";st.alt="";var ic=back&&back.querySelector(".bk svg");if(back){var b2=back.getBoundingClientRect(),i2=ic?ic.getBoundingClientRect():null;st.style.left=(i2?(i2.left+i2.width/2-b2.left):b2.width/2)+"px";st.style.top=(i2?(i2.top+i2.height/2-b2.top):b2.height/2)+"px";st.style.width=(i2?i2.width*1.05:60)+"px";back.appendChild(st)}
  orig();
  setTimeout(function(){st.classList.add("go");ic&&(ic.style.opacity=0);try{navigator.vibrate&&navigator.vibrate([20,30,45])}catch(e){}},640);
  setTimeout(function(){sv.classList.add("out");var f=document.createElement("div");f.className="fld19";f.style.setProperty("--cx",cx+"px");f.style.setProperty("--cy",cy+"px");var rv0=document.getElementById("reveal");(rv0||document.body).prepend(f);setTimeout(function(){f.classList.add("settle")},700);setTimeout(function(){sv.remove()},700);
   var kp=document.getElementById("rvKeep");kp&&kp.addEventListener("click",function(){f.remove()},{once:true})},1000);
  setTimeout(function(){var fr=document.getElementById("rvFront");if(!fr)return;var ey=fr.querySelectorAll('ellipse[fill="#1d1a2b"]:not([stroke]),circle[fill="#fff"]');ey.forEach(function(e){e.classList.add("blink19")});var ch=fr.querySelector("svg");ch&&ch.classList.add("tilt19")},1900)};
 nf.v23=1;window.__doFlip=nf});
