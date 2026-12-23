(function(){
var INK="#4d0d18",MAIN="#721826";
// very pale tone of the character's colour, nothing else behind the card
var PALE={Wood:"#dff6e6",Fire:"#ffe3ec",Earth:"#fff4c2",Metal:"#ece6ff",Water:"#dcefff"};
// a CSS gradient list as canvas gradients, so that the picture and the card on the page share one description (--film in card.css)
function split(t){var o=[],d=0,c="";Array.from(t).forEach(function(k){if(k==="(")d++;if(k===")")d--;if(k===","&&!d){o.push(c.trim());c=""}else c+=k});if(c.trim())o.push(c.trim());return o}
function film(x,css,w,h){return split(css).map(function(g){var a=split(g.slice(g.indexOf("(")+1,g.lastIndexOf(")"))),r=parseFloat(a[0])*Math.PI/180,dx=Math.sin(r),dy=-Math.cos(r),l=(Math.abs(w*dx)+Math.abs(h*dy))/2,q=x.createLinearGradient(w/2-dx*l,h/2-dy*l,w/2+dx*l,h/2+dy*l);
 a.slice(1).forEach(function(s,i,all){var m=/^(.*?)(?:\s+([\d.]+)%)?$/.exec(s);q.addColorStop(m[2]?m[2]/100:i?i===all.length-1?1:i/(all.length-1):0,m[1]==="transparent"?"rgba(255,255,255,0)":m[1])});return q}).reverse()}
// first baseline of a line of text whose box begins at y, as CSS places it
function base(x,y,size,lh){var m=x.measureText("Hg"),a=m.fontBoundingBoxAscent||size*.88,d=m.fontBoundingBoxDescent||size*.21;return y+(size*lh-a-d)/2+a}
function pic(u){return new Promise(function(ok){var i=new Image();i.onload=function(){ok(i)};i.onerror=function(){ok(null)};i.src=u})}
function seal(x,px,py,k){var d=document.querySelector("#seal path");x.save();x.translate(px,py);x.scale(k,k);var g=x.createRadialGradient(34,24,0,34,24,92);[[0,"#ffd2df"],[.38,"#ffb4c9"],[.74,"#ffabc2"],[1,"#e98aa6"]].forEach(function(s){g.addColorStop(s[0],s[1])});x.fillStyle=g;x.beginPath();x.roundRect(3,3,94,94,29);x.fill();if(d){x.fillStyle=INK;x.fill(new Path2D(d.getAttribute("d")))}x.restore()}
// the card on the page, drawn W pixels wide with its upper left corner at 0,0
async function card(x,r,el,W){
 var t=document.createElement("div");t.style.cssText="position:fixed;left:-999px;top:0;width:100px;visibility:hidden";t.innerHTML=__PC(r,el);document.body.appendChild(t);
 var c=t.firstElementChild,cs=getComputedStyle(c),col=cs.getPropertyValue("--c").trim(),fl=cs.getPropertyValue("--film").trim(),txt=function(q){var e=c.querySelector(q);return e?e.textContent.trim():""};
 var two=Array.from(c.querySelectorAll(".gl b")).map(function(b){return b.textContent}),last=txt(".nm em"),first=txt(".nm").slice(0,-last.length).trim(),kr=txt(".kr"),no=txt(".serial"),odds=txt(".ftag small"),tag=txt(".ftag").slice(odds.length).trim();t.remove();
 var u=W/100,H=W/.69,R=W*.054;
 x.save();x.shadowColor="rgba(60,6,20,.30)";x.shadowBlur=70;x.shadowOffsetX=10;x.shadowOffsetY=34;x.fillStyle=col;x.beginPath();x.roundRect(0,0,W,H,R);x.fill();x.shadowColor="rgba(60,6,20,.22)";x.shadowBlur=14;x.shadowOffsetX=2;x.shadowOffsetY=7;x.fill();x.restore();
 x.save();x.beginPath();x.roundRect(0,0,W,H,R);x.clip();x.fillStyle=col;x.fillRect(0,0,W,H);
 if(fl)film(x,fl,W,H).forEach(function(g){x.fillStyle=g;x.fillRect(0,0,W,H)});
 // the two letters of the day
 x.textBaseline="alphabetic";x.fillStyle="rgba(255,255,255,.62)";x.font="400 "+57*u+"px 'Inyeon Hangul', sans-serif";var gy=base(x,43*u,57*u,.86);x.textAlign="left";x.fillText(two[0],-u,gy);x.textAlign="right";x.fillText(two[1],W+u,gy);x.textAlign="left";
 // the character. wider viewBox than the page's: an <img> clips at it, and ears and horns reach past the original
 var k=W/320,cy=H+13*u-300*k,sv=(window.__CHARF?__CHARF(el,r.P.day[1],false):"").replace('width="100%" height="100%"','width="1200" height="1140"').replace('viewBox="-160 -175 320 300"','viewBox="-200 -235 400 380"'),im=await pic("data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sv));
 if(im)x.drawImage(im,-40*k,cy-60*k,400*k,380*k);
 // name, Korean name, number
 x.fillStyle=INK;x.font="400 "+14.4*u+"px Instr, sans-serif";x.letterSpacing=-.022*14.4*u+"px";var ny=base(x,6*u,14.4*u,.86);x.fillText(first,6*u,ny);x.fillText(last,6*u,ny+.86*14.4*u);x.letterSpacing="0px";
 x.font="400 "+6.4*u+"px KNm, sans-serif";x.fillText(kr,6.5*u,base(x,33.6*u,6.4*u,1));
 x.font="400 "+3.8*u+"px Instr, sans-serif";x.textAlign="right";x.fillText(no,94*u,base(x,7.4*u,3.8*u,1));
 x.restore();
 // the sticker of a rare card
 if(tag){x.save();x.translate(83.4*u,28*u);x.rotate(Math.PI/18);var g=x.createRadialGradient(-3.84*u,-5.76*u,0,-3.84*u,-5.76*u,23.8*u);[[0,"#ffe3ec"],[.22,"#ffc3d4"],[.5,"#ffb0c6"],[1,"#f39bb5"]].forEach(function(s){g.addColorStop(s[0],s[1])});
  x.save();x.shadowColor="rgba(60,0,20,.3)";x.shadowBlur=2*u;x.shadowOffsetX=.7*u;x.shadowOffsetY=1.5*u;x.fillStyle=g;x.beginPath();x.arc(0,0,12*u,0,7);x.fill();x.restore();
  x.save();x.beginPath();x.arc(0,0,12*u,0,7);x.clip();x.shadowColor="rgba(170,40,84,.34)";x.shadowBlur=1.8*u;x.shadowOffsetX=-.7*u;x.shadowOffsetY=-u;x.fillStyle="#f39bb5";x.beginPath();x.rect(-30*u,-30*u,60*u,60*u);x.arc(0,0,12.2*u,0,7,true);x.fill("evenodd");x.restore();
  x.save();x.translate(-3.6*u,-9.3*u);x.rotate(-24*Math.PI/180);x.fillStyle="rgba(255,255,255,.9)";x.beginPath();x.ellipse(0,0,2.9*u,1.1*u,0,0,7);x.fill();x.restore();
  var ln=tag.toUpperCase().split(" "),th=4.1*u+.5*u+ln.length*.88*5.3*u,ty=-th/2;x.fillStyle=INK;x.textAlign="center";x.font="400 "+4.1*u+"px Instr, sans-serif";x.fillText(odds,0,base(x,ty,4.1*u,1));x.font="400 "+5.3*u+"px Instr, sans-serif";ln.forEach(function(w,i){x.fillText(w,0,base(x,ty+4.6*u+i*.88*5.3*u,5.3*u,.88))});x.restore()}
}
async function draw(r){var el=window.__H.sEl(r.ds),fo=window.__FOIL?__FOIL(r.P):null,odds=fo?__ODDS(fo,r.P):0;
 var c=document.createElement("canvas");c.width=1080;c.height=1920;var x=c.getContext("2d");
 try{await Promise.all([["400 48px WM","Aa"],["400 48px Instr","Aa"],["48px KNm","닭"],["48px 'Inyeon Hangul'","정"]].map(function(f){return document.fonts.load(f[0],f[1])}))}catch(e){}
 x.fillStyle=PALE[el];x.fillRect(0,0,1080,1920);
 // everything that has to be read stands between 240 and 1680: above it a story shows the name of whoever posts, below it the reply bar on short phones
 var X=96;x.textBaseline="alphabetic";x.textAlign="left";x.fillStyle=MAIN;seal(x,X-3,232,.66);x.fillStyle=MAIN;x.font="400 35px WM, sans-serif";x.letterSpacing="-.3px";x.fillText("My Korean birth type",X+80,277);
 x.font="400 128px WM, sans-serif";x.letterSpacing="-2.4px";x.fillText("My birthday",X-6,412);x.fillText("has a face",X-6,533);x.letterSpacing="0px";
 var W=620,H=W/.69;x.save();x.translate(540,592+H/2);x.rotate(-3*Math.PI/180);x.translate(-W/2,-H/2);await card(x,r,el,W);x.restore();
 // how rare, and where to find yours
 x.fillStyle=MAIN;x.textAlign="center";x.font="400 43px WM, sans-serif";x.letterSpacing="-.4px";x.fillText(odds?(odds<10?"About":"Only about")+" 1 in "+odds+" people pull this":"There are 60 and this one’s mine",540,1560);
 var b=await pic("img/ui/btn.webp"),bx=X,by=1589,bw=1080-2*X,bh=91;
 if(b){var f=bh/182,Lw=120*f,Rw=141*f,x0=bx-14*f,y0=by-11*f,w=bw+48*f,h=231*f;x.drawImage(b,0,0,120,231,x0,y0,Lw,h);x.drawImage(b,120,0,828,231,x0+Lw-.5,y0,w-Lw-Rw+1,h);x.drawImage(b,948,0,141,231,x0+w-Rw,y0,Rw,h)}
 else{x.fillStyle="#8c0f2c";x.beginPath();x.roundRect(bx,by,bw,bh,38);x.fill()}
 x.fillStyle="#fff";x.font="400 44px WM, sans-serif";x.fillText("Find yours at inyeonseoul.com",540,by+60);x.letterSpacing="0px";
 return c}
window.__SHARE19=draw;
/* the finished picture gets a screen of its own: nothing lies over it, the whole of it is in sight, and what to do with it stands right below */
document.addEventListener("click",async function(ev){var b=ev.target.closest&&ev.target.closest("#card");if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();var r=window.__R;if(!r||document.getElementById("cardOut"))return;
 var B=document.body,back=document.activeElement,file=function(bl){return new File([bl],"inyeon-"+String(r.btype||"card").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".png",{type:"image/png"})},can=false,touch=matchMedia("(pointer:coarse)").matches;
 try{can=!!(navigator.canShare&&navigator.canShare({files:[file(new Blob(["x"],{type:"image/png"}))]}))}catch(e){}
 var o=document.createElement("div");o.id="cardOut";o.setAttribute("role","dialog");o.setAttribute("aria-modal","true");o.setAttribute("aria-labelledby","cardOutH");
 o.innerHTML='<button type="button" class="x" aria-label="Close"></button><div class="in"><div class="pic"><span>One moment</span></div><div class="tx"><h3 id="cardOutH">Your story card</h3><button type="button" id="cardSave" class="buy" disabled>'+(can&&touch?"Share or save":"Save picture")+'</button><p class="note">'+(touch?"Or long-press the picture to save it":"Then post it to your story")+'</p><button type="button" class="txt">Copy my result as text</button></div></div>';
 var shut=function(){o.remove();B.style.overflow="";document.removeEventListener("keydown",esc);back&&back.focus&&back.focus({preventScroll:true})},close=function(){shut();window.__BACK&&__BACK.close()},esc=function(e){if(e.key==="Escape")close()};
 B.appendChild(o);B.style.overflow="hidden";document.addEventListener("keydown",esc);window.__BACK&&__BACK.open(shut);o.querySelector(".x").onclick=close;o.tabIndex=-1;o.focus({preventScroll:true});
 o.querySelector(".txt").onclick=function(){var t=this,c=document.getElementById("copy"),n=document.getElementById("copied");if(!c)return;if(n)n.textContent="";c.click();setTimeout(function(){t.textContent=n&&/^Copied/.test(n.textContent)?"Copied":(n&&n.textContent)||"Copy my result as text"},180)};
 var c=await draw(r);if(!o.isConnected)return;
 var im=new Image();im.alt="My Korean birth type card: "+String(r.btype||"");im.src=c.toDataURL("image/png");try{await im.decode()}catch(e){}
 o.querySelector(".pic").replaceChildren(im);var sv=document.getElementById("cardSave");if(!sv)return;sv.disabled=false;
 sv.onclick=function(){c.toBlob(async function(bl){var f=file(bl);
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:"My Korean birth type"});return}}catch(e){if(e&&e.name=="AbortError")return}
  var a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},"image/png")}},true);
})();
