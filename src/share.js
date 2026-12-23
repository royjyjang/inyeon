(function(){
var COL={Wood:"#8fd8a7",Fire:"#f7a8c6",Earth:"#ffe45f",Metal:"#c8b6fa",Water:"#91c9f9"};
var KN=["소나무","담쟁이","햇살","초롱","산속","텃밭","명검","보석","바다","봄비"],AK=["쥐","소","호랑이","토끼","용","뱀","말","양","원숭이","닭","개","돼지"];
var INK="#3e2723",CT=window.__INKL||"#342325",PAPER="#fffdf9",WINE="#791c25";
// same colours as the on-site card (.pcA and its .foil-* rules in v19.css)
var DEEP={Wood:["#1f7a55","#0f4a33"],Fire:["#c2457a","#7a1f49"],Earth:["#b9851a","#6e4a08"],Metal:["#6a4fc0","#3a2477"],Water:["#2b62b8","#14336e"]};
var GOLDNM=[[0,"#fffbe6"],[.4,"#ffe9a6"],[.54,"#eebf57"],[1,"#fff0bd"]];
var IRI=[[0,"#ff9fd0"],[.14,"#c9a6ff"],[.28,"#8fc8ff"],[.42,"#8ff2d8"],[.56,"#fff08f"],[.7,"#ffb99a"],[.84,"#ff9fd0"],[1,"#c9a6ff"]];
var SILVER=[[0,"#fbfcfd"],[.16,"#9aa4af"],[.3,"#f6f8fa"],[.48,"#7f8a96"],[.62,"#eef1f4"],[.8,"#8d97a3"],[1,"#fbfcfd"]];
var SKIN={
 none:{line:"#ffffff8c",win:"#3e27231f",text:CT,rule:"#3e272340",ray:.22},
 peach:{line:"#ffffff",lw:3.9,win:"#3e27231f",text:CT,rule:"#3e272340",ray:.9,iri:.42,tag:[[0,"#ff9ec4"],[.45,"#ffffff"],[1,"#b7a6ff"]],sheen:[[.2,"#ffffff00"],[.38,"#ffffffbf"],[.46,"#ffaadc8c"],[.54,"#96dcff8c"],[.72,"#ffffff00"]],sa:.55,
  wash:[[0,"#ffc4e24d"],[.22,"#dcc6ff59"],[.42,"#bfe0ff59"],[.6,"#c4fbea59"],[.78,"#fff6bf59"],[1,"#ffd2e84d"]],washMetal:[[0,"#ffb0da8c"],[.18,"#cfb2ff80"],[.36,"#a4d6ff99"],[.52,"#a6f7e08c"],[.68,"#fff2a88c"],[.84,"#ffc3b08c"],[1,"#ffb0da8c"]]},
 steel:{frame:SILVER,win:"#f7f9fb",text:CT,rule:"#3e272340",ray:.5,name:[[0,"#56626e"],[.48,"#262d35"],[.52,"#434d57"],[1,"#20262c"]],tag:[[0,"#8d949c"],[.45,"#eef1f4"],[1,"#9aa1a8"]],sheen:[[.25,"#ffffff00"],[.45,"#ffffffd9"],[.65,"#ffffff00"]],sa:1},
 gold:{deep:1,line:"#d9b866",line2:"#d9b86699",win:"#d9b866",text:"#f3e2ad",rule:"#d9b86666",name:GOLDNM,tag:[[0,"#d9b866"],[1,"#d9b866"]],sheen:[[.22,"#ffeca000"],[.42,"#ffeca0e6"],[.5,"#ffffffcc"],[.7,"#ffffff00"]],sa:1},
 double:{deep:1,line:"#f0b9a8",line2:"#f0b9a899",win:"#f0b9a8",text:"#f6d2c6",rule:"#f0b9a866",name:[[0,"#ffe6dc"],[.48,"#f0b9a8"],[.52,"#c9846f"],[1,"#f7d0c2"]],tag:[[0,"#f0b9a8"],[1,"#f0b9a8"]],sheen:[[.2,"#ffffff00"],[.38,"#ffffffbf"],[.46,"#ffaadc8c"],[.54,"#96dcff8c"],[.72,"#ffffff00"]],sa:1},
 ultra:{deep:1,line:"#f0d690",line2:"#d9b86699",win:"#d9b866",text:"#f3e2ad",rule:"#d9b86666",ray:.62,iri:.5,fade:1,pill:1,name:GOLDNM,tag:[[0,"#f6e3a6"],[.35,"#f7c6dc"],[.6,"#c6dcff"],[1,"#f6e3a6"]],sheen:[[.15,"#ffeca000"],[.32,"#ffeca0e6"],[.44,"#ffaadcb3"],[.56,"#96dcffb3"],[.68,"#ffeca0e6"],[.85,"#ffeca000"]],sa:.6}};
var RAY={"Wood": "M0 0Q228 -28 420 0Q228 28 0 0ZM0 0Q218 74 378 182Q194 124 0 0ZM0 0Q164 161 262 328Q120 196 0 0ZM0 0Q78 216 93 409Q23 229 0 0ZM0 0Q-23 229 -93 409Q-78 216 0 0ZM0 0Q-120 196 -262 328Q-164 161 0 0ZM0 0Q-194 124 -378 182Q-218 74 0 0ZM0 0Q-228 28 -420 0Q-228 -28 0 0ZM0 0Q-218 -74 -378 -182Q-194 -124 0 0ZM0 0Q-164 -161 -262 -328Q-120 -196 0 0ZM0 0Q-78 -216 -93 -409Q-23 -229 0 0ZM0 0Q23 -229 93 -409Q78 -216 0 0ZM0 0Q120 -196 262 -328Q164 -161 0 0ZM0 0Q194 -124 378 -182Q218 -74 0 0Z", "Fire": "M30 -3C168 -28 300 10 413 119C286 50 168 28 30 3ZM29 8C166 38 273 124 337 268C245 156 144 90 26 15ZM23 19C138 99 205 219 208 376C166 238 99 138 19 23ZM15 26C90 144 105 281 49 427C63 283 38 166 8 29ZM3 30C28 168 -10 300 -119 413C-50 286 -28 168 -3 30ZM-8 29C-38 166 -124 273 -268 337C-156 245 -90 144 -15 26ZM-19 23C-99 138 -219 205 -376 208C-238 166 -138 99 -23 19ZM-26 15C-144 90 -281 105 -427 49C-283 63 -166 38 -29 8ZM-30 3C-168 28 -300 -10 -413 -119C-286 -50 -168 -28 -30 -3ZM-29 -8C-166 -38 -273 -124 -337 -268C-245 -156 -144 -90 -26 -15ZM-23 -19C-138 -99 -205 -219 -208 -376C-166 -238 -99 -138 -19 -23ZM-15 -26C-90 -144 -105 -281 -49 -427C-63 -283 -38 -166 -8 -29ZM-3 -30C-28 -168 10 -300 119 -413C50 -286 28 -168 3 -30ZM8 -29C38 -166 124 -273 268 -337C156 -245 90 -144 15 -26ZM19 -23C99 -138 219 -205 376 -208C238 -166 138 -99 23 -19ZM26 -15C144 -90 281 -105 427 -49C283 -63 166 -38 29 -8Z", "Earth": "M0 0L396 -56A400 400 0 0 1 396 56ZM0 0L371 150A400 400 0 0 1 315 246ZM0 0L246 315A400 400 0 0 1 150 371ZM0 0L56 396A400 400 0 0 1 -56 396ZM0 0L-150 371A400 400 0 0 1 -246 315ZM0 0L-315 246A400 400 0 0 1 -371 150ZM0 0L-396 56A400 400 0 0 1 -396 -56ZM0 0L-371 -150A400 400 0 0 1 -315 -246ZM0 0L-246 -315A400 400 0 0 1 -150 -371ZM0 0L-56 -396A400 400 0 0 1 56 -396ZM0 0L150 -371A400 400 0 0 1 246 -315ZM0 0L315 -246A400 400 0 0 1 371 -150Z", "Metal": "M10 -1L440 0L10 1ZM10 1L294 59L10 3ZM10 3L407 168L9 5ZM9 5L249 167L8 6ZM8 6L311 311L6 8ZM6 8L167 249L5 9ZM5 9L168 407L3 10ZM3 10L59 294L1 10ZM1 10L0 440L-1 10ZM-1 10L-59 294L-3 10ZM-3 10L-168 407L-5 9ZM-5 9L-167 249L-6 8ZM-6 8L-311 311L-8 6ZM-8 6L-249 167L-9 5ZM-9 5L-407 168L-10 3ZM-10 3L-294 59L-10 1ZM-10 1L-440 0L-10 -1ZM-10 -1L-294 -59L-10 -3ZM-10 -3L-407 -168L-9 -5ZM-9 -5L-249 -167L-8 -6ZM-8 -6L-311 -311L-6 -8ZM-6 -8L-167 -249L-5 -9ZM-5 -9L-168 -407L-3 -10ZM-3 -10L-59 -294L-1 -10ZM-1 -10L-0 -440L1 -10ZM1 -10L59 -294L3 -10ZM3 -10L168 -407L5 -9ZM5 -9L167 -249L6 -8ZM6 -8L311 -311L8 -6ZM8 -6L249 -167L9 -5ZM9 -5L407 -168L10 -3ZM10 -3L294 -59L10 -1Z", "Water": "M40 0A40 40 0 1 0 -40 0A40 40 0 1 0 40 0ZM25 0A25 25 0 1 1 -25 0A25 25 0 1 1 25 0ZM80 0A80 80 0 1 0 -80 0A80 80 0 1 0 80 0ZM65 0A65 65 0 1 1 -65 0A65 65 0 1 1 65 0ZM120 0A120 120 0 1 0 -120 0A120 120 0 1 0 120 0ZM105 0A105 105 0 1 1 -105 0A105 105 0 1 1 105 0ZM160 0A160 160 0 1 0 -160 0A160 160 0 1 0 160 0ZM145 0A145 145 0 1 1 -145 0A145 145 0 1 1 145 0ZM200 0A200 200 0 1 0 -200 0A200 200 0 1 0 200 0ZM185 0A185 185 0 1 1 -185 0A185 185 0 1 1 185 0ZM240 0A240 240 0 1 0 -240 0A240 240 0 1 0 240 0ZM225 0A225 225 0 1 1 -225 0A225 225 0 1 1 225 0ZM280 0A280 280 0 1 0 -280 0A280 280 0 1 0 280 0ZM265 0A265 265 0 1 1 -265 0A265 265 0 1 1 265 0ZM320 0A320 320 0 1 0 -320 0A320 320 0 1 0 320 0ZM305 0A305 305 0 1 1 -305 0A305 305 0 1 1 305 0ZM360 0A360 360 0 1 0 -360 0A360 360 0 1 0 360 0ZM345 0A345 345 0 1 1 -345 0A345 345 0 1 1 345 0ZM400 0A400 400 0 1 0 -400 0A400 400 0 1 0 400 0ZM385 0A385 385 0 1 1 -385 0A385 385 0 1 1 385 0Z"};
function mix(a,b,p){var f=function(h){return [1,3,5].map(function(i){return parseInt(h.substr(i,2),16)})},A=f(a),B=f(b);return "rgb("+A.map(function(v,i){return Math.round(v*p+B[i]*(1-p))}).join(",")+")"}
// CSS-style linear-gradient(deg) for a w x h box centred on (cx,cy)
function lin(x,deg,cx,cy,w,h,stops){var a=deg*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),l=(Math.abs(w*dx)+Math.abs(h*dy))/2,g=x.createLinearGradient(cx-dx*l,cy-dy*l,cx+dx*l,cy+dy*l);stops.forEach(function(s){g.addColorStop(s[0],s[1])});return g}
// the element's rays cut out of a rainbow sheet; box = gradient box [cx,cy,w,h], fade = [y0,y1] fades them out downwards
function rainbow(el,w,h,cx,cy,k,box,fade){var o=document.createElement("canvas");o.width=w;o.height=h;var q=o.getContext("2d");q.translate(cx,cy);q.scale(k,k);q.fill(new Path2D(RAY[el]),"evenodd");q.setTransform(1,0,0,1,0,0);q.globalCompositeOperation="source-in";q.fillStyle=lin(q,115,box[0],box[1],box[2],box[3],IRI);q.fillRect(0,0,w,h);
 if(fade){var g=q.createLinearGradient(0,fade[0],0,fade[1]);g.addColorStop(0,"#000");g.addColorStop(1,"rgba(0,0,0,0)");q.globalCompositeOperation="destination-in";q.fillStyle=g;q.fillRect(0,0,w,h)}return o}
// letter-spaced label; drawn glyph by glyph because Safari ignores canvas letterSpacing
function label(x,t,px,py,ls,al){var c=Array.from(t),w=c.map(function(k){return x.measureText(k).width}),W=w.reduce(function(a,b){return a+b},0)+ls*(c.length-1),s=al==="right"?px-W:al==="center"?px-W/2:px;x.textAlign="left";c.forEach(function(k,i){x.fillText(k,s,py);s+=w[i]+ls});return W}
function seal(x,px,py,k){var d=document.querySelector("#seal path");x.save();x.translate(px,py);x.scale(k,k);x.fillStyle=WINE;x.beginPath();x.roundRect(3,3,94,94,15);x.fill();x.strokeStyle="#fff8ee";x.lineWidth=1.9;x.beginPath();x.roundRect(8.5,8.5,83,83,9.5);x.stroke();if(d){var p=new Path2D(d.getAttribute("d"));x.fillStyle="#fff8ee";x.lineWidth=1.5;x.lineJoin="round";x.fill(p);x.stroke(p)}x.restore()}
async function draw(r){var H=window.__H,el=H.sEl(r.ds),b=r.P.day[1],C=COL[el];
 var fo=window.__FOIL?__FOIL(r.P):null,fi=fo&&__FOILINFO[fo];
 var c=document.createElement("canvas");c.width=1080;c.height=1920;var x=c.getContext("2d");
 try{await Promise.all(["400 48px WM","italic 400 112px AF","600 31px AP","700 39px AP","38px 'Song Myung'","27px KNm","700 19px Rubik","400 140px Instr","italic 400 140px Instr","800 40px Rubik","600 30px Rubik","800 60px PKR"].map(function(f){return document.fonts.load(f)}))}catch(e){}
 // the whole story in the character's own colour, very pale and quite plain: the card is the only thing with a pattern
 var DP=DEEP[el][1],ink=mix(DP,"#1a0810",.82),PC={Wood:["#e3f7e9","#a9e2bb"],Fire:["#ffe6f0","#f9b6cf"],Earth:["#fff7cf","#ffe27a"],Metal:["#f1ebff","#cfc0fb"],Water:["#e4f3ff","#a5d3fb"]}[el];
 var g0=x.createLinearGradient(0,0,0,1920);g0.addColorStop(0,PC[0]);g0.addColorStop(1,mix(PC[0],PC[1],.62));x.fillStyle=g0;x.fillRect(0,0,1080,1920);
 var gl=x.createRadialGradient(540,880,200,540,880,900);gl.addColorStop(0,"rgba(255,255,255,.6)");gl.addColorStop(.6,"rgba(255,255,255,.16)");gl.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gl;x.fillRect(0,0,1080,1920);
 // mulberry fibres in the paper, as in the site's hanji: about 2 % lighter or darker than the colour around them, always in the same places
 var sd=7,rn=function(){sd=(sd*16807)%2147483647;return sd/2147483647};x.save();x.lineCap="round";for(var fb=0;fb<400;fb++){var fx=rn()*1080,fy=rn()*1920,fa=rn()*6.283,fl=30+rn()*rn()*190,fbn=(rn()-.5)*fl*.7,ex=fx+Math.cos(fa)*fl,ey=fy+Math.sin(fa)*fl,li=rn()<.62;x.strokeStyle=li?"#ffffff":ink;x.globalAlpha=(li?.34:.03)*(.5+rn()*.5);x.lineWidth=.8+rn()*1.1;x.beginPath();x.moveTo(fx,fy);x.quadraticCurveTo((fx+ex)/2-Math.sin(fa)*fbn,(fy+ey)/2+Math.cos(fa)*fbn,ex,ey);x.stroke()}x.restore();
 // what this is, then the headline on one line
 x.textBaseline="alphabetic";x.fillStyle=ink;x.font="700 26px AP, sans-serif";label(x,"MY KOREAN BIRTH TYPE",540,264,5.4,"center");
 var h1="My birthday has a ",h2="face",hs=93,hy=352;x.textAlign="left";x.letterSpacing="-2.4px";x.font="400 "+hs+"px WM, serif";var wa=x.measureText(h1).width;x.font="italic 400 "+hs+"px AF, serif";var wb=x.measureText(h2).width,hx0=540-(wa+wb)/2;x.fillText(h2,hx0+wa,hy);x.strokeStyle=ink;x.lineWidth=1.8;x.lineJoin="round";x.strokeText(h2,hx0+wa,hy);x.font="400 "+hs+"px WM, serif";x.fillText(h1,hx0,hy);x.letterSpacing="0px";
 // card: the on-site card redrawn at 700 px wide (origin = card centre)
 var CW=700,CH=1014,L=-CW/2,T=-CH/2,R=47,S=SKIN[fo]||SKIN.none,D=fo==="double"&&el==="Earth"?["#9c6b10","#573a05"]:DEEP[el];x.save();x.translate(540,915);x.rotate(-0.035);
 var bg=S.deep?(fo==="ultra"?[[0,mix(D[0],"#ffffff",.74)],[.38,D[0]],[1,D[1]]]:[[0,mix(D[0],"#ffffff",.72)],[.42,D[0]],[1,D[1]]]):fo==="steel"?[[0,mix(C,"#ffffff",.34)],[.4,mix(C,"#dfe4e9",.58)],[1,mix(C,"#98a2ad",.52)]]:fo==="peach"?[[0,mix(C,"#ffffff",.55)],[.5,mix(C,"#ffffff",.88)],[1,C]]:[[0,mix(C,"#ffffff",.7)],[.45,C],[1,mix(C,INK,.82)]];
 // light from the top left: a wide soft shadow, a tight dark one where the card almost touches the paper, and the paper edge of the card
 var sc=mix(DEEP[el][1],"#ffffff",.84).replace("rgb(","rgba(").replace(")",",");[[.3,120,16,64],[.2,46,8,24],[.38,12,3,7]].forEach(function(k){x.save();x.shadowColor=sc+k[0]+")";x.shadowBlur=k[1];x.shadowOffsetX=k[2];x.shadowOffsetY=k[3];x.fillStyle="#e9ddc9";x.beginPath();x.roundRect(L+2,T+5,CW,CH,R);x.fill();x.restore()});
 x.fillStyle=lin(x,170,0,0,CW,CH,bg);x.beginPath();x.roundRect(L,T,CW,CH,R);x.fill();
 x.save();x.beginPath();x.roundRect(L,T,CW,CH,R);x.clip();
 if(S.wash){x.fillStyle=lin(x,115,0,0,CW,CH,el==="Metal"?S.washMetal:S.wash);x.fillRect(L,T,CW,CH)}
 x.save();if(S.iri){x.globalAlpha=S.ray;x.drawImage(rainbow(el,CW,CH,CW/2,314,1.68,[CW/2,304,1120,1217],S.fade&&[280,596]),L,T)}
 else{x.translate(0,T+314);x.scale(1.68,1.68);x.fillStyle="#fff";if(S.deep){x.globalCompositeOperation="soft-light";x.globalAlpha=.16}else x.globalAlpha=S.ray;x.fill(new Path2D(RAY[el]),"evenodd")}x.restore();
 // window
 var WL=L+105,WT=T+123.7,WW=490,WH=566.8,AR=WW/2;function arch(){x.beginPath();x.moveTo(WL,WT+WH-10);x.lineTo(WL,WT+AR);x.arc(WL+AR,WT+AR,AR,Math.PI,0);x.lineTo(WL+WW,WT+WH-10);x.quadraticCurveTo(WL+WW,WT+WH,WL+WW-10,WT+WH);x.lineTo(WL+10,WT+WH);x.quadraticCurveTo(WL,WT+WH,WL,WT+WH-10);x.closePath()}
 x.save();arch();x.clip();x.fillStyle=lin(x,180,0,WT+WH/2,WW,WH,[[0,mix(C,"#ffffff",.22)],[1,mix(C,"#ffffff",.42)]]);x.fillRect(WL,WT,WW,WH);
 if(S.iri){x.fillStyle="#fff";x.fillRect(WL,WT,WW,WH);x.globalAlpha=.333;x.fillStyle=lin(x,115,0,WT+WH/2,WW,WH,IRI);x.fillRect(WL,WT,WW,WH);x.globalAlpha=1}
 // soft light behind the character, no pattern
 var lg=x.createRadialGradient(0,0,0,0,0,1);[[0,.86],[1,0]].forEach(function(k){lg.addColorStop(k[0],"rgba(255,255,255,"+k[1]+")")});x.save();x.translate(0,WT+WH*.522);x.scale(WW*.62,WH*.518);x.fillStyle=lg;x.fillRect(-2,-2,4,4);x.restore();
 x.restore();
 // name
 var nm=String(r.btype||"").replace(/^The /,"").split(" "),last=nm.pop(),first=nm.join(" "),fz=Math.min(100.4,1230/((first?first.length+1:0)+last.length+1)),F1="400 "+fz+"px Instr, serif",F2="italic "+F1,gap=first?fz*.22:0,ny=T+769.6+fz*.36;
 x.textAlign="left";x.letterSpacing=(-fz*.05)+"px";x.font=F1;var fw=first?x.measureText(first).width:0;x.font=F2;var lw=x.measureText(last).width,sx=-(fw+gap+lw)/2;
 x.fillStyle=S.name?lin(x,180,0,T+769.6,CW,fz*1.1,S.name):CT;x.font=F1;if(first)x.fillText(first,sx,ny);x.font=F2;x.fillText(last,sx+fw+gap,ny);x.letterSpacing="0px";
 x.fillStyle=S.text;x.globalAlpha=.75;x.globalAlpha=.86;x.font="400 27px KNm, serif";label(x,KN[r.ds]+"  "+AK[b],0,T+859.4,6,"center");x.globalAlpha=1;
 // footer
 x.fillStyle=S.rule;x.fillRect(L+50,T+930,CW-100,2.6);x.fillStyle=S.text;x.font="600 17.5px Rubik, sans-serif";label(x,"INYEON SEOUL",L+50,T+967,3.5);label(x,((r.ds%2)?"YIN ":"YANG ")+el.toUpperCase(),L+650,T+967,3.5,"right");
 // hairline frame and foil light
 if(S.frame){x.fillStyle=lin(x,135,0,0,CW,CH,S.frame);x.beginPath();x.roundRect(L,T,CW,CH,R);x.roundRect(L+21,T+21,CW-42,CH-42,26);x.fill("evenodd")}
 else{x.strokeStyle=S.line;x.lineWidth=S.lw||(S.line2?3.9:2.6);x.beginPath();x.roundRect(L+24,T+34,CW-48,CH-68,27);x.stroke()}
 if(S.line2){x.strokeStyle=S.line2;x.lineWidth=2.6;x.beginPath();x.roundRect(L+13,T+22,CW-26,CH-44,35);x.stroke()}
 if(S.sheen){x.save();x.globalCompositeOperation=S.sb||"soft-light";x.globalAlpha=S.sa;x.fillStyle=lin(x,115,0,0,CW*2.6,CH*2.6,S.sheen);x.fillRect(L,T,CW,CH);x.restore()}
 // the character goes on after the gloss, as on the page, so its lines stay dark
 x.save();arch();x.clip();
 // wider viewBox than the page's: an <img> clips at it, and ears and horns reach past the original
 var sv=(window.__CHARF?__CHARF(el,b,false):"").replace('width="100%" height="100%"','width="1196" height="1136"').replace('viewBox="-160 -175 320 300"','viewBox="-200 -235 400 380"'),im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sv);try{await im.decode();x.drawImage(im,L+7,T+111.5,686,651.7)}catch(e){}
 x.restore();arch();x.strokeStyle=S.win;x.lineWidth=S.frame?9.2:S.win.length>7?2.6:3.9;x.save();if(S.frame)x.clip();x.stroke();x.restore();
 // top row
 seal(x,L+50.4,T+46.5,.48);
 if(fi){x.font="700 18.8px Rubik, sans-serif";var tg="✦ "+fi[0].toUpperCase(),tw=Array.from(tg).reduce(function(a,k){return a+x.measureText(k).width+2.3},0)+34;x.fillStyle=lin(x,110,L+118+tw/2,T+70.5,tw,40,S.tag);x.beginPath();x.roundRect(L+118,T+50.8,tw,39.5,20);x.fill();x.fillStyle=S.deep?"#2a1b18":"#141411";label(x,tg,L+118+17,T+77.2,2.3)}
 x.font="600 17.5px Rubik, sans-serif";if(S.pill){var nw=Array.from("NO. "+String(r.bnum).padStart(3,"0")+" / 060").reduce(function(a,k){return a+x.measureText(k).width+3.5},-3.5)+34;x.save();x.globalAlpha=.62;x.fillStyle=D[1];x.beginPath();x.roundRect(L+667-nw,T+51.8,nw,38,19);x.fill();x.restore()}
 x.fillStyle=S.text;label(x,"NO. "+String(r.bnum).padStart(3,"0")+" / 060",L+650,T+76.8,3.5,"right");
 x.restore();x.restore();
 // what it is, and where to find yours. everything that has to be read stands between 240 and 1680: above it a story shows the name of whoever posts, below it the reply bar on short phones
 x.fillStyle=ink;x.textAlign="center";x.font="400 56px WM, serif";x.fillText(fi?(__ODDS(fo,r.P)<10?"About":"Only about")+" 1 in "+__ODDS(fo,r.P)+" people pull this":"There are 60 and this one’s mine",540,1520);
 // a paper ticket: notches at both ends, a dotted line, burgundy letters
 var tx=205,ty=1572,tw2=670,th=96,nr=12,tk=new Path2D();tk.moveTo(tx+9,ty);tk.lineTo(tx+tw2-9,ty);tk.quadraticCurveTo(tx+tw2,ty,tx+tw2,ty+9);tk.lineTo(tx+tw2,ty+th/2-nr);tk.arc(tx+tw2,ty+th/2,nr,-Math.PI/2,Math.PI/2,true);tk.lineTo(tx+tw2,ty+th-9);tk.quadraticCurveTo(tx+tw2,ty+th,tx+tw2-9,ty+th);tk.lineTo(tx+9,ty+th);tk.quadraticCurveTo(tx,ty+th,tx,ty+th-9);tk.lineTo(tx,ty+th/2+nr);tk.arc(tx,ty+th/2,nr,Math.PI/2,-Math.PI/2,true);tk.lineTo(tx,ty+9);tk.quadraticCurveTo(tx,ty,tx+9,ty);tk.closePath();
 x.save();x.shadowColor="rgba(53,35,33,.28)";x.shadowBlur=18;x.shadowOffsetY=7;x.fillStyle="#fffcf4";x.fill(tk);x.restore();
 seal(x,tx+28,ty+22,.52);x.fillStyle="#721826";x.font="600 27px AP, sans-serif";x.textAlign="left";x.fillText("Find yours free",tx+92,ty+57.5);for(var q=0;q<7;q++){x.fillStyle="#a8604f";x.beginPath();x.arc(tx+307,ty+13+q*11.7,2.5,0,7);x.fill()}
 x.fillStyle="#721826";x.font="700 39px AP, sans-serif";x.textAlign="right";x.fillText("inyeonseoul.com",tx+tw2-30,ty+61.5);x.textAlign="center";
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
