/* the characters' line: inside the face it is thinner than round the hood, ears and paws. MIX is the share of the first cards' line (heavy, navy) in it; the letters on a card take the same colour (--ln) */
/* ten names, ten colours: the two names of an element are two different shades of it (Sun is orange, Lantern is pink). first the colour, then the shade for stripes and spots */
window.__TONE=[["#7fd3a2","#5fae80"],["#c3e88d","#9cc067"],["#ff9d6c","#dd7844"],["#ff9fc4","#d9779d"],["#f4bd4f","#cc962c"],["#fff083","#d6c256"],["#b7c0f0","#929ccf"],["#d3b0fb","#ad8ad6"],["#74b9f7","#5394cf"],["#a5e4ea","#7bbcc3"]];
(function(){var raw=window.__CHARF;if(!raw||raw.__v31)return;var E="Wood Fire Earth Metal Water".split(" "),C0={Wood:["#8fd8a7","#75b188"],Fire:["#f7a8c6","#ca89a2"],Earth:["#ffe45f","#d1ba4d"],Metal:["#c8b6fa","#a495cd"],Water:["#91c9f9","#76a4cc"]},MIX=.3,INKL="#"+[[62,29],[39,26],[35,43]].map(function(c){return Math.round(c[0]+(c[1]-c[0])*MIX).toString(16).padStart(2,"0")}).join("");window.__INKL=INKL;document.documentElement.style.setProperty("--ln",INKL);var f=function(el,b,bg,fa){var d=typeof el=="number"?el:-1,e=d<0?el:E[d>>1],s=raw(e,b,bg,fa);if(d>=0)[0,1].forEach(function(i){s=s.split(C0[e][i]).join(__TONE[d][i])});s=s.replace(/<g fill="#fff" stroke="#1d1a2b" stroke-width="4" stroke-linejoin="round">[\s\S]*?<\/g>/,"");s=s.replace(/stroke-width="([\d.]+)"/g,function(m,w){return 'stroke-width="'+Math.max(2,w*(w>6?.86+.14*MIX:.68+.32*MIX)).toFixed(2)+'"'});s=s.replace(/(<path d="M-92 14 q0 -132[^>]*>)/,'$1<path d="M-92 14 q0 -132 92 -132 q92 0 92 132 q0 96 -92 96 q-92 0 -92 -96z" fill="url(#hl38)"/>').replace(/(<svg[^>]*>)/,'$1<defs><radialGradient id="hl38" cx=".35" cy=".25" r=".7"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#3e2723" stop-opacity=".06"/></radialGradient></defs>');return s.replace(/#1d1a2b/g,INKL)};f.__v31=1;window.__CHARF=f})();
window.__FOIL=function(P){var TRI=function(b){return b%4},PEACH={0:9,2:3,1:6,3:0},NOBLE=[[1,7],[0,8],[11,9],[11,9],[1,7],[0,8],[1,7],[2,6],[5,3],[5,3]];
 var ds=P.day[0],db=P.day[1],tri=[TRI(P.year[1]),TRI(db)];
 var pc=["year","month","hour"].filter(function(k){return P[k]&&tri.some(function(t){return PEACH[t]===P[k][1]})}).length;
 var nd=NOBLE[ds].indexOf(db)>=0,goe=(ds===6||ds===8)&&(db===4||db===10)||(ds===4&&db===10);
 if(nd&&pc)return "ultra";if(pc>=2)return "double";if(nd)return "gold";if(goe)return "steel";if(pc)return "peach";return null};

window.__FOILINFO={ultra:["Ultra Rare","Golden Blossom",45,"Noble Guardian and Peach Blossom, both in your chart. A rare pairing of charm and quiet luck."],double:["Super Rare","Double Blossom",24,"The attraction star shows up twice in your chart. People notice you before you speak."],gold:["Super Rare","Noble Guardian",22,"The helper star sits right in your own seat. Classic saju says help tends to find you when it matters."],steel:["Rare","Steel Star",13,"A commanding star in your day pillar. Big presence, strong will, made to lead."],peach:["Holo","Peach Blossom",4,"You carry the attraction star. Classic saju calls it the mark of natural charm."]};
// how many people share a foil: every birthday from 1970 to 2012 put through the same chart, with every hour of the day (left) and with no birth time (right). a missing hour hides stars, so the odds differ
window.__ODDS=function(t,P){return {ultra:[45,68],double:[24,80],gold:[22,19],steel:[13,12],peach:[4,6]}[t][P&&P.hour?0:1]};
(function(){
var KR={Wood:"목",Fire:"화",Earth:"토",Metal:"금",Water:"수"};
var KN=["소나무","담쟁이","햇살","초롱","산속","텃밭","명검","보석","바다","봄비"],AK=["쥐","소","호랑이","토끼","용","뱀","말","양","원숭이","닭","개","돼지"];
var EN=["Pine","Ivy","Sun","Lantern","Mountain","Garden","Sword","Jewel","Ocean","Rain"],AN=["Rat","Ox","Tiger","Rabbit","Dragon","Snake","Horse","Goat","Monkey","Rooster","Dog","Pig"];
var ELS=["Wood","Wood","Fire","Fire","Earth","Earth","Metal","Metal","Water","Water"];
function rose(){var s='';[0,45,90,135].forEach(function(b){for(var k=0;k<9;k++){var a=b-9+k*2.25;s+='<ellipse rx="'+(60.8+k*1.55).toFixed(2)+'" ry="'+(171.6-k*1.4).toFixed(1)+'" transform="rotate('+a+')"/>'}});return '<svg class="rose" viewBox="-180 -180 360 360" fill="none" stroke="currentColor" stroke-width=".85" aria-hidden="true">'+s+'</svg>'}
var ROSE=rose();
// 인연 seal: one source, the #seal symbol in the page markup
var SEAL=window.__SEAL='<svg viewBox="0 0 100 100" aria-hidden="true">'+((document.getElementById("seal")||{}).innerHTML||"")+'</svg>';
function nameHTML(t){t=String(t||"").replace(/^The /,"");var w=t.split(" ");var last=w.pop();return (w.length?w.join(" ")+" ":"")+"<em>"+last+"</em>"}
window.__PC=function(r,el,o){var ds=r.ds,b=r.P.day[1];el=el||ELS[ds];
 var fo=!(o&&o.plain)&&window.__FOIL?__FOIL(r.P):null,fi=fo&&__FOILINFO[fo];
 // the two letters of the day the person was born on stand behind the character; a rare card says so in small print under its number
 return '<div class="pc pc19 pcA e19-'+el+(fo?' foil foil-'+fo:'')+'" style="--c:'+__TONE[ds][0]+'"><div class="gl" lang="ko" aria-hidden="true"><b>'+__KO2(ds,b)[0]+'</b><b>'+__KO2(ds,b)[1]+'</b></div><div class="nm">'+nameHTML(r.btype)+'</div><div class="kr" lang="ko">'+KN[ds]+' '+AK[b]+'</div><span class="serial">'+String(r.bnum).padStart(3,"0")+'/060'+(fi?'<span class="ftag">'+fi[0]+'</span>':'')+'</span><div class="ch">'+(window.__CHARF?__CHARF(ds,b,false):'')+'</div>'+(fo?'<i class="sheen"></i>':'')+'</div>'};
function setMe(ds){document.documentElement.style.setProperty("--me",(__TONE[ds]||__TONE[0])[0])}
// the ground of every page after the first is a very pale tone of the character's own colour (k .29), the sheets on it are paler still (k .1)
window.__PALE=function(ds,k){var h=(__TONE[ds]||__TONE[0])[0];return "rgb("+[1,3,5].map(function(i){return Math.round(255-(255-parseInt(h.substr(i,2),16))*(k||.29))}).join(",")+")"};
(function(){var H=document.documentElement.style,M=document.querySelector('meta[name="theme-color"]'),was=-1;
 window.__TINT=function(){var r=document.body.classList.contains("has")&&window.__R,ds=r?r.ds:-1;if(ds===was)return;was=ds;
  if(r){H.setProperty("--pale",__PALE(ds));H.setProperty("--sheet",__PALE(ds,.1));H.setProperty("--p-bg",__PALE(ds))}else["--pale","--sheet","--p-bg"].forEach(function(k){H.removeProperty(k)});if(M)M.content=r?__PALE(ds):"#721826"};
 new MutationObserver(__TINT).observe(document.body,{attributes:true,attributeFilter:["class"]});document.addEventListener("saju",__TINT)})();
function ready(fn){document.readyState!="loading"?fn():document.addEventListener("DOMContentLoaded",fn)}
ready(function(){
 var $=function(i){return document.getElementById(i)};
 // nav tag
 var nav=document.querySelector("nav");if(nav&&!nav.querySelector(".v19tag")){var t=document.createElement("div");t.className="v19tag";t.innerHTML='<span class="cap19">Korean Saju</span><b lang="ko">인연</b>';var bk=nav.querySelector(".bok");nav.insertBefore(t,bk)}
 // hero copy
 var h=document.querySelector("#top h1");if(h){h.classList.add('bias19');h.innerHTML='<span>What does your</span> <span>birthday say</span> <span>about <em class="yo19">you?</em></span>';}
 var l=document.querySelector("#top .lede");if(l)l.innerHTML="60 types, one is yours<br>Find out which one in 10 seconds, free";
 var sb=document.querySelector("#f button[type=submit]");if(sb&&!document.querySelector(".priv19")){var pv=document.createElement("p");pv.className="priv19";pv.textContent="Your birthday never leaves your device";sb.insertAdjacentElement("afterend",pv)}
 // stage
 var f=$("f");if(f&&!document.querySelector(".v19stage")){var st=document.createElement("div");st.className="v19stage";st.setAttribute("aria-hidden","true");
  st.innerHTML='<div class="sd a"></div><div class="sd b"></div><div class="who"></div><span class="fig cap19"></span><span class="vert cap19"></span>';
  f.parentNode.insertBefore(st,f);
  var who=st.querySelector(".who"),fig=st.querySelector(".fig"),vert=st.querySelector(".vert");
  var order=[];for(var i=0;i<60;i++)order.push(i);order.sort(function(){return Math.random()-.5});
  var k=0;function show(){var n=order[k++%60],ds=n%10,b=n%12,el=ELS[ds];who.innerHTML=window.__PC?__PC({ds:ds,P:{day:[0,b]},bnum:((6*ds-5*b)%60+60)%60+1,btype:EN[ds]+" "+AN[b]},el,{plain:1}):"";fig.innerHTML="No. "+String(n+1).padStart(3,"0")+" &nbsp;·&nbsp; "+EN[ds]+" "+AN[b];vert.innerHTML="";}
  show();var red=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var tm=red?0:setInterval(function(){if(document.body.classList.contains("hasR")||document.hidden)return;who.classList.add("out");setTimeout(function(){show();who.classList.remove("out")},350)},2400);window.__STAGE={stop:function(){clearInterval(tm)}};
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
  var w=document.createElement("div");w.className="bd19w";var o='<div class="bd19l"><small>Get your Korean character, one of 60,<br>and a personality reading</small></div><div class="bd19"><select id="bdM" aria-label="Month"><option value="">Month</option>'+MN.map(function(m,i){return '<option value="'+(i+1)+'">'+m+'</option>'}).join("")+'</select><select id="bdD" aria-label="Day"><option value="">Day</option>';
  for(var d=1;d<=31;d++)o+='<option>'+d+'</option>';o+='</select><select id="bdY" aria-label="Year"><option value="">Year</option>';
  var Y=new Date().getFullYear();for(var y=Y;y>=1930;y--)o+='<option>'+y+'</option>';o+='</select></div><button type="button" class="bd19t" id="bdT">+ Add birth time <span>optional</span></button>';
  w.innerHTML=o;row.parentNode.insertBefore(w,row);document.body.classList.add("v20");
  var M=$("bdM"),D=$("bdD"),YY=$("bdY");function sync(){var m=+M.value,d=+D.value,y=+YY.value;if(!m||!d||!y){bd.value="";return}var mx=new Date(y,m,0).getDate();if(d>mx){d=mx;D.value=d}bd.value=y+"-"+String(m).padStart(2,"0")+"-"+String(d).padStart(2,"0");bd.dispatchEvent(new Event("input",{bubbles:true}));bd.dispatchEvent(new Event("change",{bubbles:true}))}
  [M,D,YY].forEach(function(e){e.addEventListener("change",function(){e.classList.toggle("set",!!e.value);sync()})});
  function setNT(v){if(nt.checked!==v){nt.checked=v;nt.dispatchEvent(new Event("change",{bubbles:true}))}}
  var savedNT=nt.checked,savedBD=bd.value;
  setNT(true);var open=false;$("bdT").addEventListener("click",function(){open=!open;document.body.classList.toggle("v20t",open);setNT(!open);this.innerHTML=open?"− Remove time":"+ Add birth time <span>optional</span>"});
  var lb=bt&&bt.parentNode;if(lb&&lb.firstChild.nodeType==3)lb.firstChild.textContent="Birth time";
  // v24: restore a returning visitor's birthday and show their result again (no reveal replay)
  if(/^\d{4}-\d{2}-\d{2}$/.test(savedBD)){var q=savedBD.split("-");YY.value=String(+q[0]);M.value=String(+q[1]);D.value=String(+q[2]);[M,D,YY].forEach(function(e){e.classList.toggle("set",!!e.value)});bd.value=savedBD;
   if(!savedNT){$("bdT").click()}
   setTimeout(function(){var f=$("f");if(!f||window.__R)return;window.__REV_SKIP=1;try{f.requestSubmit?f.requestSubmit():f.dispatchEvent(new Event("submit",{cancelable:true}))}catch(e){}},400)}
  if(bt&&!$("btH")){var tw=document.createElement("span");tw.className="bt19";var h='<select id="btH" aria-label="Hour">';for(var i=1;i<=12;i++)h+='<option>'+i+'</option>';h+='</select><b>:</b><select id="btM" aria-label="Minute">';for(var m=0;m<60;m++)h+='<option value="'+m+'">'+String(m).padStart(2,"0")+'</option>';h+='</select><select id="btP" aria-label="AM or PM"><option>AM</option><option>PM</option></select>';tw.innerHTML=h;bt.insertAdjacentElement("afterend",tw);bt.style.display="none";
   var H=$("btH"),Mi=$("btM"),Pp=$("btP");function from(){var v=(bt.value||"12:00").split(":"),hh=+v[0],mm=+v[1]||0;Pp.value=hh>=12?"PM":"AM";H.value=String(hh%12||12);Mi.value=String(mm)}
   function to(){var hh=+H.value%12+(Pp.value=="PM"?12:0);bt.value=String(hh).padStart(2,"0")+":"+String(Mi.value).padStart(2,"0");bt.dispatchEvent(new Event("input",{bubbles:true}));bt.dispatchEvent(new Event("change",{bubbles:true}))}
   [H,Mi,Pp].forEach(function(e){e.addEventListener("change",to)});from();setTimeout(from,300);nt.addEventListener("change",function(){[H,Mi,Pp].forEach(function(e){e.disabled=nt.checked})})}
 })();
 // form copy
 var nt=$("nt");if(nt&&nt.parentNode){var lb=nt.parentNode;for(var c=lb.lastChild;c;c=c.previousSibling)if(c.nodeType==3&&c.textContent.trim())c.textContent=" I don’t know my birth time"}
 var sm=document.querySelector("#f details.more summary");if(sm)sm.textContent="More options";
 var sb=document.querySelector('#f button[type=submit]');if(sb)sb.innerHTML='<span>Meet my character</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M3 12h17M13 5l7 7-7 7"/></svg>';
 var nh=$("nextHint");if(nh)nh.textContent="Next: add your crush’s birthday and watch your two characters talk";
 var rk=$("rvKeep");if(rk)rk.textContent="This one’s mine →";
 // element accent
 document.addEventListener("saju",function(){var r=window.__R;if(!r)return;setMe(r.ds);
  setTimeout(function(){var t=$("rvTop");if(t&&/yours/i.test(t.textContent))t.textContent="There you are.";},0)});
 // keep reveal title editorial
 var rt=$("rvTop");if(rt)new MutationObserver(function(){if(/It's yours!|Your birth portrait/.test(rt.textContent))rt.textContent="There you are."}).observe(rt,{childList:true,characterData:true,subtree:true});
 var rr=$("rvRare");if(rr)new MutationObserver(function(){if(/GOLD CARD/.test(rr.textContent)){rr.textContent=rr.textContent.replace(/✦ GOLD CARD ✦\s*/,"");return}if(/^Only 1 in 60 people are/.test(rr.textContent)){var r=window.__R,fo=r&&__FOIL(r.P),fi=fo&&__FOILINFO[fo];rr.innerHTML=fi?'<span class="rvf">✦ '+fi[0]+' · '+fi[1]+'</span>'+(__ODDS(fo,r.P)<10?"About":"Only about")+' 1 in '+__ODDS(fo,r.P)+' people pull this foil':"There are 60 and this one’s yours"}}).observe(rr,{childList:true,characterData:true,subtree:true});
 if(window.__R){var r=window.__R;setMe(r.ds)}
});
})();

/* v23: refined reveal effect instead of confetti */
window.__confetti=function(n){if(n===0)return;if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 var w=document.createElement("div");w.className="spk19";var col=getComputedStyle(document.documentElement).getPropertyValue("--me")||"#f2c14e";
 var h='<i class="ring"></i>';for(var i=0;i<14;i++){var a=Math.random()*Math.PI*2,d=90+Math.random()*120,s=8+Math.random()*10;h+='<b style="--x:'+(Math.cos(a)*d).toFixed(0)+'px;--y:'+(Math.sin(a)*d).toFixed(0)+'px;--s:'+s.toFixed(0)+'px;--d:'+(Math.random()*.25).toFixed(2)+'s">✦</b>'}
 w.innerHTML=h;document.body.appendChild(w);setTimeout(function(){w.remove()},1500)};


;(function(){function tidy(){var t=document.getElementById('tcard'),c=document.querySelector('#out .ctas');if(t&&c&&t.nextElementSibling!==c)t.after(c);
var k=document.getElementById('coll');if(k&&!k.__v38){k.__v38=1;k.classList.add('coll19c');k.addEventListener('click',function(){k.classList.toggle('open')})}
var L=document.getElementById('dpList');if(L){var n=0;[].forEach.call(L.children,function(d){var lk=d.textContent.indexOf('••')>-1;if(lk){n++;d.classList.toggle('dp19h',n>2)}else d.classList.remove('dp19h')});if(!L.__v38){L.__v38=1;new MutationObserver(function(){setTimeout(tidy,0)}).observe(L,{childList:true,subtree:true,characterData:true})}}}
document.addEventListener('saju',function(){setTimeout(tidy,50);setTimeout(tidy,600)});if(document.readyState!='loading')setTimeout(tidy,300);else document.addEventListener('DOMContentLoaded',function(){setTimeout(tidy,300)})})();
;(function(){
var ORDER=['ultra','double','gold','steel','peach',null];
var MEAN={ultra:'Noble Guardian and Peach Blossom, both in one chart',double:'The attraction star appears twice in the chart',gold:'The helper star sits in your own day seat',steel:'A commanding star in the day pillar',peach:'The attraction star, the mark of natural charm'};
function open(){var r=window.__R;if(!r||!window.__PC)return;var mine=window.__FOIL?__FOIL(r.P):null;var orig=window.__FOIL;
 var el=(document.querySelector('#tcard .pc19')||{}).className||'';var m=el.match(/e19-(\w+)/);el=m?m[1]:(r.el||'Fire');
 var rows=ORDER.map(function(t){window.__FOIL=function(){return t};var c=__PC(r,el,{});var fi=t&&__FOILINFO[t];
  var name=fi?fi[0]+' · '+fi[1]:'Standard',odds=fi?'About 1 in '+__ODDS(t,r.P)+' people':'About '+(r.P.hour?6:7)+' in 10 people',mean=fi?MEAN[t]:'A clean card with no foil, where most people start';
  return '<div class="row'+(t===mine?' me':'')+'">'+c+'<div class="tx"><b>'+name+(t===mine?'<span class="yt">Yours</span>':'')+'</b><div class="od">'+odds+'</div><p>'+mean+'</p></div></div>'}).join('');
 window.__FOIL=orig;
 var o=document.createElement('div');o.id='rar19';o.innerHTML='<div class="sh"><button class="x" aria-label="Close">×</button><h3>Card rarities</h3><p class="sub">Your birth chart decides your card, so every rarity is earned, not bought. Rarer cards come from rarer star patterns in a chart. We counted every birthday from 1970 to 2012'+(r.P.hour?', hour by hour':'')+'.</p>'+rows+'</div>';
 o.addEventListener('click',function(e){if(e.target===o||e.target.closest('.x'))o.remove()});document.body.appendChild(o);window.__HIT&&__HIT('rarity')}
window.__RAR=open;
document.addEventListener('click',function(e){if(e.target.closest&&e.target.closest('#tcard .ftag'))open()});
})();

/* Logo = home: tapping INYEON (top left) goes back to the screen the site opens on, at the top
   (no birthday yet: the start screen; birthday saved: My Type, same as a fresh visit) */
(function(){
 function home(){
  document.querySelectorAll('.tview').forEach(function(v){v.remove()});
  var g=document.body.classList.contains('has')?'type':'today';
  var t=document.querySelector('#tabs [data-g="'+g+'"]');
  if(t)t.click();else{try{history.replaceState(history.state,"","#"+g)}catch(e){}}
  window.scrollTo(0,0);
 }
 window.__INY_HOME=home;
 var L=document.querySelector('nav .logo');if(!L||L.__home)return;L.__home=1;
 L.setAttribute('role','link');L.setAttribute('tabindex','0');L.setAttribute('aria-label','INYEON Seoul home');L.style.cursor='pointer';
 L.addEventListener('click',function(e){e.preventDefault();home()});
 L.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();home()}});
})();

/* 10-year cycles: scroll the row so the current (outlined) decade is in view, not cut off at the edge */
(function(){
 function show(){var d=document.getElementById('dy');if(!d||!d.clientWidth)return;var n=d.querySelector('.now');if(!n)return;
  var dr=d.getBoundingClientRect(),nr=n.getBoundingClientRect();d.scrollLeft=Math.max(0,d.scrollLeft+(nr.left-dr.left)-(d.clientWidth-nr.width)/2)}
 document.addEventListener('toggle',function(e){if(e.target&&e.target.id==='fullD'&&e.target.open)setTimeout(show,30)},true);
 document.addEventListener('saju',function(){setTimeout(show,80)});
 window.addEventListener('resize',show);
})();
/* v50 · iPhones before iOS 16: tell every card how wide it is (see old_phones in build.py) */
(function(){if(!window.CSS||!CSS.supports||CSS.supports("width","1cqw"))return;let q=0;
const fit=()=>{q=0;document.querySelectorAll(".pc19").forEach(e=>{const w=e.clientWidth;if(w)e.style.setProperty("--cq",w/100+"px")})},soon=()=>{if(!q)q=requestAnimationFrame(fit)};
new MutationObserver(soon).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:["class","hidden"]});addEventListener("resize",soon);soon()})();
