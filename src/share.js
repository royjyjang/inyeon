(function(){
var COL={Wood:"#8fd8a7",Fire:"#f7a8c6",Earth:"#ffe45f",Metal:"#c8b6fa",Water:"#91c9f9"};
var KN=["큰나무","덩굴","태양","촛불","산","정원","칼","보석","바다","비"],AK=["쥐","소","호랑이","토끼","용","뱀","말","양","원숭이","닭","개","돼지"];
var RIM={peach:["#ffd9e8","#ffffff","#ffc2dc"],double:["#ffb3d1","#ffffff","#c9b8ff"],gold:["#c99a3a","#fff1b8","#b8862b"],ultra:["#c99a3a","#fff1b8","#ff9ec4"],steel:["#8d949c","#f4f6f8","#9aa1a8"]};
var INK="#3e2723",PAPER="#fffdf9";
function rose(x,cx,cy,sc,col,lw){x.save();x.translate(cx,cy);x.scale(sc,sc);x.strokeStyle=col;x.lineWidth=lw/sc;[0,45,90,135].forEach(function(b){for(var k=0;k<9;k++){var a=(b-9+k*2.25)*Math.PI/180;x.save();x.rotate(a);x.beginPath();x.ellipse(0,0,60.8+k*1.55,171.6-k*1.4,0,0,Math.PI*2);x.stroke();x.restore()}});x.restore()}
function grad(x,x0,y0,x1,y1,cs){var g=x.createLinearGradient(x0,y0,x1,y1);cs.forEach(function(c,i){g.addColorStop(i/(cs.length-1),c)});return g}
async function draw(r){var H=window.__H,el=H.sEl(r.ds),b=r.P.day[1],C=COL[el];
 var fo=window.__FOIL?__FOIL(r.P):null,fi=fo&&__FOILINFO[fo];
 var c=document.createElement("canvas");c.width=1080;c.height=1920;var x=c.getContext("2d");
 try{await Promise.all(["400 140px Instr","italic 400 140px Instr","800 40px Rubik","600 30px Rubik","800 60px PKR"].map(function(f){return document.fonts.load(f)}))}catch(e){}
 x.fillStyle="#efe9df";x.fillRect(0,0,1080,1920);
 // header
 x.fillStyle=INK;x.textBaseline="alphabetic";x.textAlign="left";x.font="900 46px Rubik, sans-serif";x.letterSpacing="-3px";x.fillText("INYEON",72,118);x.letterSpacing="0px";
 x.textAlign="right";x.font="600 24px Rubik, sans-serif";x.letterSpacing="4px";x.fillText("KOREAN SAJU",880,112);x.letterSpacing="0px";x.font="800 34px PKR, Rubik, sans-serif";x.fillText("인연",1008,114);
 x.fillRect(72,150,936,2);
 // headline
 x.textAlign="left";x.font="400 150px Instr, serif";x.letterSpacing="-6px";x.fillText("My day",64,300);
 x.fillText("has a",150,430);var w1=x.measureText("has a ").width;x.font="italic 400 150px Instr, serif";x.fillText("face.",150+w1,430);x.letterSpacing="0px";
 // card
 var CW=700,CH=1014,cx=540,cy=1060;x.save();x.translate(cx,cy);x.rotate(-0.06);
 x.fillStyle="rgba(62,39,35,.14)";x.beginPath();x.roundRect(-CW/2+18,-CH/2+26,CW,CH,40);x.fill();
 x.fillStyle=fo?grad(x,-CW/2,-CH/2,CW/2,CH/2,RIM[fo]):PAPER;x.beginPath();x.roundRect(-CW/2,-CH/2,CW,CH,40);x.fill();
 var ins=fo?18:0;x.fillStyle=C;x.beginPath();x.roundRect(-CW/2+ins,-CH/2+ins,CW-2*ins,CH-2*ins,40-ins/2);x.fill();
 x.save();x.beginPath();x.roundRect(-CW/2+ins,-CH/2+ins,CW-2*ins,CH-2*ins,40-ins/2);x.clip();
 
 if(fo){var sh=x.createLinearGradient(-CW/2,-CH/2,CW/2,CH/2);sh.addColorStop(.25,"rgba(255,255,255,0)");sh.addColorStop(.45,"rgba(255,190,225,.35)");sh.addColorStop(.55,"rgba(170,225,255,.35)");sh.addColorStop(.75,"rgba(255,255,255,0)");x.fillStyle=sh;x.fillRect(-CW/2,-CH/2,CW,CH)}
 x.restore();
 x.fillStyle=INK;x.textAlign="right";x.font="600 19px Rubik, sans-serif";x.letterSpacing="4px";x.fillText("NO. "+String(r.bnum).padStart(3,"0")+" / 060",CW/2-44,-CH/2+80);x.letterSpacing="0px";
 if(fi){x.textAlign="left";x.font="700 22px Rubik, sans-serif";x.letterSpacing="3px";var t="✦ "+fi[0].toUpperCase(),tw=x.measureText(t).width+40;x.fillStyle=INK;x.beginPath();x.roundRect(-CW/2+44,-CH/2+46,tw,48,24);x.fill();x.fillStyle=PAPER;x.fillText(t,-CW/2+64,-CH/2+79);x.letterSpacing="0px"}
 var WL=-213.5,WT=-CH/2+136,WW=427,WH=494,AR=WW/2;function arch(){x.beginPath();x.moveTo(WL,WT+WH);x.lineTo(WL,WT+AR);x.arc(WL+AR,WT+AR,AR,Math.PI,0);x.lineTo(WL+WW,WT+WH-10);x.quadraticCurveTo(WL+WW,WT+WH,WL+WW-10,WT+WH);x.lineTo(WL+10,WT+WH);x.quadraticCurveTo(WL,WT+WH,WL,WT+WH-10);x.closePath()}
 x.save();arch();x.clip();var wg=x.createLinearGradient(0,WT,0,WT+WH);wg.addColorStop(0,"color-mix" in window?C:C);wg.addColorStop(0,C+"aa");wg.addColorStop(1,C);x.fillStyle=PAPER;x.fillRect(WL,WT,WW,WH);x.globalAlpha=.32;x.fillStyle=wg;x.fillRect(WL,WT,WW,WH);x.globalAlpha=1;x.save();x.translate(WL+WW/2,WT+WH*.55);x.scale(WH*1.4/800,WH*1.4/800);x.fillStyle="rgba(255,255,255,.55)";x.fill(new Path2D("M0 0L399 -26L399 26ZM0 0L392 78L379 129ZM0 0L359 177L333 222ZM0 0L301 264L264 301ZM0 0L222 333L177 359ZM0 0L129 379L78 392ZM0 0L26 399L-26 399ZM0 0L-78 392L-129 379ZM0 0L-177 359L-222 333ZM0 0L-264 301L-301 264ZM0 0L-333 222L-359 177ZM0 0L-379 129L-392 78ZM0 0L-399 26L-399 -26ZM0 0L-392 -78L-379 -129ZM0 0L-359 -177L-333 -222ZM0 0L-301 -264L-264 -301ZM0 0L-222 -333L-177 -359ZM0 0L-129 -379L-78 -392ZM0 0L-26 -399L26 -399ZM0 0L78 -392L129 -379ZM0 0L177 -359L222 -333ZM0 0L264 -301L301 -264ZM0 0L333 -222L359 -177ZM0 0L379 -129L392 -78Z"));x.restore();
 var sv=(window.__CHARF?__CHARF(el,b,false):"").replace('width="100%" height="100%"','width="478" height="441"').replace('viewBox="-160 -175 320 300"','viewBox="-130 -140 260 240"');var im=new Image();im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(sv);try{await im.decode();x.drawImage(im,WL-WW*.06,WT+WH*.16,WW*1.12,WW*1.12*240/260)}catch(e){}
 x.restore();
 x.fillStyle="#c8402f";x.beginPath();x.roundRect(-CW/2+46,-CH/2+46,44,44,6);x.fill();x.fillStyle=PAPER;x.textAlign="center";x.font="800 17px PKR, Rubik, sans-serif";x.fillText("인",-CW/2+68,-CH/2+66);x.fillText("연",-CW/2+68,-CH/2+85);
 var nm=String(r.btype||"").replace(/^The /,"").split(" "),last=nm.pop(),first=nm.join(" ");var fz=Math.min(115,Math.round(7*205/(first.length+last.length+1)));x.textAlign="left";x.font="400 "+fz+"px Instr, serif";x.letterSpacing=(-fz*.04)+"px";var fw=first?x.measureText(first+" ").width:0;x.font="italic 400 "+fz+"px Instr, serif";var lw=x.measureText(last).width;var sx=-(fw+lw)/2;x.fillStyle=INK;x.font="400 "+fz+"px Instr, serif";if(first)x.fillText(first+" ",sx,236+fz*.34);x.font="italic 400 "+fz+"px Instr, serif";x.fillText(last,sx+fw,236+fz*.34);x.letterSpacing="0px";
 x.globalAlpha=.75;x.textAlign="center";x.font="400 25px PKR, Rubik, sans-serif";x.letterSpacing="12px";x.fillText(KN[r.ds]+AK[b],6,325);x.letterSpacing="0px";x.globalAlpha=1;
 x.fillStyle="rgba(62,39,35,.33)";x.fillRect(-CW/2+50,CH/2-92,CW-100,2);x.fillStyle=INK;
 x.textAlign="left";x.font="600 19px Rubik, sans-serif";x.letterSpacing="4px";x.fillText("INYEON",-CW/2+50,CH/2-50);
 x.textAlign="right";x.fillText(((r.ds%2)?"YIN ":"YANG ")+el.toUpperCase(),CW/2-50,CH/2-50);x.letterSpacing="0px";
 x.restore();
 // bottom
 x.textAlign="center";x.fillStyle=INK;
 if(fi){x.font="700 26px Rubik, sans-serif";x.letterSpacing="5px";x.fillText(("✦ "+fi[0]+" · "+fi[1]).toUpperCase(),540,1660);x.letterSpacing="0px";x.font="400 54px Instr, serif";x.fillText("Only about 1 in "+fi[2]+" people pull this.",540,1728)}
 else{x.font="600 26px Rubik, sans-serif";x.letterSpacing="5px";x.fillText("SAY IT: "+(window.__ROMA?__ROMA(r):"").toUpperCase(),540,1660);x.letterSpacing="0px";x.font="400 54px Instr, serif";x.fillText("Only 1 in 60 people get this card.",540,1728)}
 x.fillStyle=INK;x.beginPath();x.roundRect(250,1772,580,88,44);x.fill();x.fillStyle=PAPER;x.font="600 34px Rubik, sans-serif";x.fillText("Which of the 60 are you?  →",540,1828);
 return c}
window.__SHARE19=draw;
document.addEventListener("click",async function(ev){var b=ev.target.closest&&ev.target.closest("#card");if(!b)return;ev.stopImmediatePropagation();ev.preventDefault();var r=window.__R;if(!r)return;
 var c=await draw(r);var o=document.getElementById("cardOut");if(!o){o=document.createElement("div");o.id="cardOut";b.closest(".ctas").after(o)}
 o.innerHTML='<p class="note">Long-press (or right-click) the card to save it, then post it to your story.</p><img alt="My Korean Birth Type card" style="width:min(100%,320px);display:block;margin:12px auto 0;border-radius:8px" src="'+c.toDataURL("image/png")+'"><button type="button" id="cardSave" class="buy" style="display:block;margin:14px auto 0">Save to my phone</button>';
 document.getElementById("cardSave").onclick=function(){c.toBlob(async function(bl){var f=new File([bl],"inyeon-"+String(r.btype||"card").toLowerCase().replace(/[^a-z0-9]+/g,"-")+".png",{type:"image/png"});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:"My Korean birth type"});return}}catch(e){if(e&&e.name=="AbortError")return}
  var a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},1500)},"image/png")}},true);
})();
