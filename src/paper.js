/* paper: the few things the paper look needs beyond styles */
(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)};
function ready(fn){document.readyState!="loading"?fn():document.addEventListener("DOMContentLoaded",fn)}
ready(function(){
 // top right: what this is, in plain words
 var tag=$(".v19tag");if(tag)tag.innerHTML='<button type="button" class="wis">What is saju?</button>';
 // birthday: which day, and the birth time beside it
 var l=$(".bd19l"),t=$("#bdT");if(l){l.innerHTML="<small>When were you born?</small>";if(t)l.appendChild(t)}
 var pv=$(".priv19");if(pv)pv.textContent="Free in 10 seconds · Your birthday stays on this device";
 // the card in the middle: Rain Snake first, then all 60. Every character has one rarity here,
 // and the shares are the real ones: 1 Ultra Rare, 5 Super Rare, 5 Rare, 15 Holo, 34 plain. M says how many attraction stars the example chart has beside its day.
 // the example charts carry no birth hour, so the stickers show the odds most visitors get (and the same ones as in the film)
 var who=$(".v19stage .who");if(who&&window.__PC){
  var ES="Wood Wood Fire Fire Earth Earth Metal Metal Water Water".split(" "),EN=["Pine","Ivy","Sun","Lantern","Mountain","Garden","Sword","Jewel","Ocean","Rain"],AN="Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig".split(" "),
   M="000000010000001100000000111100010100020020110000101110000001";
  var chart=function(n){var b=n%12,no=[-1,-9],star=[0,[9,6,3,0][b%4]];return {year:M[n]>1?star:no,month:M[n]>0?star:no,day:[n%10,b]}};
  var face=function(n,plain){return __PC({ds:n%10,P:chart(n),bnum:n+1,btype:EN[n%10]+" "+AN[n%12]},ES[n%10],{plain:plain})};
  // five rounds of twelve, each with its share of every rarity; two of one colour hardly ever meet
  var by={},q=[29],r,i;for(i=0;i<60;i++)if(i!==29){var t=(window.__FOIL&&__FOIL(chart(i)))||"";t=t==="double"||t==="gold"?"super":t;(by[t]=by[t]||[]).push(i)}
  for(i in by)by[i].sort(function(){return Math.random()-.5});var U=Math.random()*5|0,take=function(a,n){return (a||[]).splice(0,n)};
  for(r=0;r<5;r++){var box=take(by.peach,3).concat(take(by.steel,1),r?take(by["super"],1):[],r===U?take(by.ultra,1):[]);box=box.concat(take(by[""],12-box.length-(r?0:1)));box.sort(function(){return Math.random()-.5});
   while(box.length){var e=ES[q[q.length-1]%10],j=0;while(j<box.length-1&&ES[box[j]%10]===e)j++;q.push(box.splice(j,1)[0])}}
  for(i in by)q=q.concat(by[i]);
  // where two of one colour still meet, trade places with a card of the same rarity further on
  var hue=function(k){return q[k]==null?"":ES[q[k]%10]},rank=function(k){return (window.__FOIL&&__FOIL(chart(q[k])))||""};
  for(r=1;r<60;r++)if(hue(r)===hue(r-1))for(i=1;i<60;i++)if(Math.abs(i-r)>1&&rank(i)===rank(r)&&hue(i)!==hue(r-1)&&hue(i)!==hue(r+1)&&hue(r)!==hue(i-1)&&hue(r)!==hue(i+1)){e=q[i];q[i]=q[r];q[r]=e;break}
  // the two at the sides stay: Garden Ox and Rain Pig, both plain. The one in the middle changes
  [[".sd.a",25],[".sd.b",59]].forEach(function(s){var d=$(".v19stage "+s[0]);if(d)d.innerHTML=face(s[1],1)});
  var k=0,show=function(){who.innerHTML=face(q[k++%q.length])};window.__STAGE&&__STAGE.stop&&__STAGE.stop();show();
  if(!matchMedia("(prefers-reduced-motion: reduce)").matches)setInterval(function(){if(document.body.classList.contains("has")||document.hidden)return;who.classList.add("out");
   setTimeout(function(){show();who.classList.add("in");who.classList.remove("out");who.offsetWidth;who.classList.remove("in")},340)},3400)}
});
})();
/* the five days of Today: one red thread over five pins, at the same heights as the numbers */
(function(){
var svg=document.getElementById("lkSvg");if(!svg)return;
var box=document.createElement("div");box.id="ppThr";box.setAttribute("aria-hidden","true");svg.insertAdjacentElement("afterend",box);
function draw(){
 var c=[].slice.call(svg.querySelectorAll("circle")),W=box.clientWidth;if(c.length<2||!W)return;
 var n=c.length,pad=16,step=(W-pad*2)/n,P=c.map(function(e,i){return[pad+step*(i+.5),14+(+e.getAttribute("cy")-8)*1.02]});
 var A=[[-1,P[0][1]+8]].concat(P,[[W+1,P[n-1][1]-4]]),d="M"+A[0];
 for(var i=0;i<A.length-1;i++){var a=A[i-1]||A[i],b=A[i],e=A[i+1],f=A[i+2]||e,t=.17;d+="C"+[b[0]+(e[0]-a[0])*t,b[1]+(e[1]-a[1])*t,e[0]-(f[0]-b[0])*t,e[1]-(f[1]-b[1])*t,e[0],e[1]].map(function(v){return v.toFixed(1)})}
 var s=function(k){return '<path d="'+d+'" fill="none" stroke-linecap="round" '+k+'/>'};
 box.innerHTML='<svg><g transform="translate(2.6 4.6)">'+s('stroke="#5b1020" stroke-opacity=".10" stroke-width="5.5"')+s('stroke="#5b1020" stroke-opacity=".2" stroke-width="2.6"')+'</g>'+s('stroke="#8b1328" stroke-width="2.7"')+s('stroke="#c8405a" stroke-width="1.5" stroke-dasharray="1.7 2.1"')+s('stroke="#4d0614" stroke-opacity=".5" stroke-width="2.7" stroke-dasharray=".7 3.1" stroke-linecap="butt"')+'</svg>'+P.map(function(p,i){var now=+c[i].getAttribute("r")>5;return '<i'+(now?' class="now"':'')+' style="left:'+p[0].toFixed(1)+'px;top:'+p[1].toFixed(1)+'px"></i>'}).join("")}
new MutationObserver(draw).observe(svg,{childList:true});addEventListener("resize",draw);
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest("#tabs,#iconS"))setTimeout(draw,60)});document.addEventListener("saju",function(){setTimeout(draw,60)});draw();
})();
/* top right of the start screen: what saju is, on one sheet of paper */
(function(){
var P=[["Year","무인"],["Month","경신"],["Day","계사"],["Hour","무오"]],back;
function open(){
 if(document.getElementById("ws20"))return;var o=document.createElement("div");o.id="ws20";back=document.activeElement;
 o.innerHTML='<div class="in" tabindex="-1" role="dialog" aria-modal="true" aria-labelledby="wsH"><button type="button" class="x" aria-label="Close">×</button><h3 id="wsH">What is saju?</h3>'+
 '<p><b>Saju</b> means four pillars: the year, month, day and hour you were born. Each pillar is two letters, so one birthday becomes eight.</p>'+
 '<div class="fp">'+P.map(function(p,i){return '<div'+(i==2?' class="d"':'')+'><small>'+p[0]+'</small><b lang="ko">'+p[1][0]+'<br>'+p[1][1]+'</b></div>'}).join("")+'</div>'+
 '<p><b>The day pillar is you.</b> There are 60 of them, and each one has its own card here. This one is the Rain Snake.</p>'+
 '<p>Koreans look at it before a wedding, a new job or a new year. Think of it as a map of your timing. It doesn\'t decide anything for you.</p>'+
 '<p><b>Inyeon</b> <span lang="ko">(인연)</span> is the Korean word for the thread that ties two people together.</p>'+
 '<button type="button" class="go">Find my card</button></div>';
 var shut=function(){o.remove();document.body.style.overflow="";document.removeEventListener("keydown",esc);back&&back.focus&&back.focus()},close=function(){shut();window.__BACK&&__BACK.close()},esc=function(e){if(e.key==="Escape")close()};
 o.addEventListener("click",function(e){if(e.target===o||e.target.closest(".x"))close();else if(e.target.closest(".go")){close();var m=document.getElementById("bdM");m&&m.focus()}});
 document.body.appendChild(o);document.body.style.overflow="hidden";document.addEventListener("keydown",esc);window.__BACK&&__BACK.open(shut);o.querySelector(".in").focus({preventScroll:true});window.__HIT&&__HIT("what-is-saju")}
document.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".wis"))open()});window.__WIS=open;
// the still first screen (first.html) goes when the letters and the pictures of the real one are here, after 0.9 s at the latest
(function(){var p=document.getElementById("pre"),gone=false;if(!p)return;
function off(){if(gone)return;gone=true;var w=document.querySelector(".v19stage .who");if(w){w.style.animation="none";void w.offsetWidth;w.style.animation=""}p.className="off";setTimeout(function(){p.remove()},240)}
function pic(n){return new Promise(function(r){var i=new Image();i.onload=i.onerror=r;i.src="img/ui/"+n+".webp"})}
var f=document.fonts,L=["400 37px WM","600 17px AP","700 19px AP"].map(function(x){return f&&f.load?f.load(x):0});
var again=document.documentElement.classList.contains("h0"),B=document.body.classList;
if(again)L.push(new Promise(function(r){var n=0,t=setInterval(function(){if(B.contains("has")||++n>40){clearInterval(t);r()}},40)}));/* their own page has to be in place first */
else if(innerWidth<520)L.push(pic("ticket"),pic("btn-w"));
Promise.all(L).then(function(){requestAnimationFrame(function(){requestAnimationFrame(off)})},off);setTimeout(off,again?2200:900)})();
// pictures the next screens need, fetched once the first screen is quiet
function warm(){["back-i","btn-w","slip-c","slip-w","lac"].forEach(function(n){var i=new Image();i.src="img/ui/"+n+".webp"});try{document.fonts.load("40px 'Song Myung'","갑자");document.fonts.load("40px 'Inyeon Hangul'","갑자")}catch(e){}}
addEventListener("load",function(){setTimeout(warm,900)});
})();
/* first visit: one screen with nothing below it, so it stays where it is. It moves again as soon as something no longer fits:
   the birth time is opened, the letters are set larger, the phone is turned, or the page is pinched larger */
(function(){
var H=document.documentElement,B=document.body,V=window.visualViewport,top=document.getElementById("top");
function set(){H.classList.toggle("still1",!B.classList.contains("has")&&H.scrollHeight<=innerHeight+1&&!(V&&V.scale>1.02))}
new MutationObserver(set).observe(B,{attributes:true,attributeFilter:["class"]});
if(window.ResizeObserver&&top)new ResizeObserver(set).observe(top);
addEventListener("resize",set);addEventListener("load",set);if(V)V.addEventListener("resize",set);set();
})();
