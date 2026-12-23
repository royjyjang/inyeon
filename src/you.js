
/* My Type in the order people read it: the card, one sentence about you, one button; then your story, the paid reading, and somebody else last.
   Today opens with a note from your character, whose face goes with the day */
(function(){
"use strict";
var $=function(i){return document.getElementById(i)},wide=matchMedia("(min-width:900px)");
// a name and one sentence for each of the sixty, in the order of the cycle (No. 1 Pine Rat ... No. 60 Rain Pig). It is the first thing said after the card opens
var WHO=[["First Mover","You start before you’re ready and never admit you were scared"],["Slow Bloomer","Everyone underestimates you, and you let them"],["Main Character","You were out the door before anyone agreed on the plan"],["Soft Heart","You said “it’s fine” and then thought about it for nine days"],["Quiet Giant","You don’t raise your voice. You’ve never had to"],["Strategist","You already know how this ends. You’re just being polite"],["Cool One","You look untouchable until someone is kind to you"],["Gentle Critic","You were sweet about it, but you saw the typo"],["Quick Mind","You have forty tabs open and know what’s in every one"],["Observer","You remember what they said, and what they meant"],
 ["Captain","You’d carry everyone home and never mention your back"],["Gentle Drifter","You adapt so well that people forget to ask what you want"],["Bright Worrier","You make everyone laugh, then go home and replay all of it"],["Slow Burn","You take forever to open up, and then you never leave"],["Protector","Nobody messes with your people, and everyone knows it"],["Polite Rebel","You nod, you smile, and you do it your way"],["Force","You’re either not trying or unstoppable. There’s no middle"],["Class Act","You’d rather leave early than be seen trying too hard"],["Romantic Realist","You want fireworks and a five-year plan"],["Big Feeler","You cry at ads and survive everything else"],
 ["Risk Taker","You panic first, then handle it better than anyone"],["Velvet Knife","You cut people off so politely they say thank you"],["Golden Hour","You give the best advice and take none of it"],["Night Light","You’re the one people text when they can’t sleep"],["Secret Softie","You look unbothered. You’ve been thinking about it all week"],["Steady Hand","You don’t post about it. You just get it done"],["Bold One","You’ve never had a small idea in your life"],["Tastemaker","You know in three seconds if you like someone"],["Deep End","People think they know you. They’ve met the surface"],["Patient One","You said “no rush” and checked your phone six times"],
 ["Open Book","Your face says it before you do"],["Sweet Stubborn","You’ll apologize first and still be right"],["Life of the Party","You know everyone here, and you came alone"],["Quiet Romantic","You notice everything, and you only tell one person"],["Keeper","It takes a year to get close to you, and then it’s for life"],["Soft Landing","People tell you things they’ve never told anyone"],["Honest One","You said what everyone was thinking. Again"],["Hidden Gem","You’re the best in the room and you won’t bring it up"],["Free Spirit","You said five minutes and came back with a story"],["Daydreamer","You left this conversation ten minutes ago, sweetly"],
 ["Big Dreamer","Even your backup plan is huge"],["Charmer","You leave without a goodbye and everyone asks where you went"],["Wildfire","You don’t do “a little bit” of anything"],["Caretaker","You remember everyone’s order and forget to eat"],["Deadpan","You say one thing all night and it’s the funniest"],["Fixer","You fixed it before anyone saw it was broken"],["Ride or Die","You don’t have a lot of friends. You have a crew"],["Sparkle","You’re very low-maintenance, except for eleven things"],["Mastermind","You’re three steps ahead and a little tired of waiting"],["Survivor","You told no one until it was funny"],
 ["Self-Made","Asking for help is on your list. It’s at the bottom"],["Silent Veto","You said “whatever you want” and did not mean it"],["Headliner","You don’t enter a room. You start it"],["Laser","Once you want something, the rest of the world goes blurry"],["Volcano","You’ve been calm for years. It’s been a lot of work"],["Home Base","Everyone ends up at your place, and you love to complain about it"],["Straight Line","You decided in ten seconds and never looked back"],["Perfectionist","You straightened a picture frame in someone else’s house"],["Last Laugh","You let people talk, and then you win"],["Old Soul","You knew how it would end, and you stayed anyway"]];
window.__WHO=function(r){var w=WHO[r.bnum-1];return w?["The "+w[0],w[1]]:null};
// what the ten day letters and the twelve animals add to it, further down
var STEM=["You’d rather stand alone than bend","You look gentle, but nothing stops you","You walk in and the room changes","You save your light for a few people","You’re the one people call at 2AM","You take care of everyone, but who takes care of you?","You’d rather be honest than liked","Your standards are high for a reason","You were never going to stay in one place","You know how people feel before they do"],
 ANI=["The Rat in you has a plan B, and a plan C","The Ox in you goes quiet and finishes it","The Tiger in you goes first and asks later","The Rabbit in you is soft, and hard to catch","The Dragon in you thinks big, even when you say nothing","The Snake in you watches for a long time, then moves once","The Horse in you can’t sit still or hide a feeling","The Goat in you is kind, and stubborn about it","The Monkey in you gets bored fast and learns faster","The Rooster in you spots the one thing that’s off","The Dog in you stays when other people leave","The Pig in you gives first and counts later"];
window.__SAY=function(r){return [__WHO(r)[1],STEM[r.ds],ANI[r.P.day[1]]]};
function type(){
 var r=window.__R,t=$("tcard");if(!r||!t||t.querySelector(".hook"))return;
 var fo=__FOIL(r.P),fi=fo&&__FOILINFO[fo],n=fo&&__ODDS(fo,r.P),s=__WHO(r),h=document.createElement("div");h.className="hook";
 h.innerHTML='<p class="nick">'+s[0]+'</p><p class="big">'+s[1]+'</p><p class="foilnote"><button type="button" class="rarbtn">'+(fi?"✦ "+fi[0].replace(/ card$/i,"")+" · about 1 in "+n+" people":"See all 6 rarities")+"</button></p>";
 t.appendChild(h);h.querySelector(".rarbtn").onclick=function(){window.__RAR&&__RAR()}}
/* where the parts stand. On a phone everything is one column: your story, the reading, then the full chart and the collection at the end.
   On a wide screen the card's side has room for the reading, and the sheet's side for the collection */
function place(){
 var out=$("out"),res=out&&out.querySelector(".wrap.res"),cta=out&&out.querySelector(".ctas"),six=$("out6"),ask=$("askCta1"),full=$("fullD"),coll=$("collBox");if(!res||!cta)return;
 if(!six){six=document.createElement("section");six.id="out6";six.className="band";six.setAttribute("data-t","type");six.style.paddingTop=0;($("deepS")||$("out2")||out).after(six);six.classList.toggle("toff",document.body.dataset.tab!=="type")}
 six.hidden=!window.__R;var fw=full&&full.closest(".wrap"),cw=coll&&coll.closest(".wrap");
 if(fw&&fw.parentNode!==six)six.prepend(fw);
 if(wide.matches){if(cw&&cw.parentNode!==out)res.after(cw);if(ask&&cta.nextElementSibling!==ask)cta.after(ask)}
 else{if(cw&&cw.parentNode!==six)six.append(cw);if(ask&&res.nextElementSibling!==ask)res.after(ask)}
 /* Today: the note, the day in numbers, good days, remember me, the question, the talisman last. On a wide screen the numbers are the second column.
    The stamps come after it all on a phone, so the character is the first thing there */
 var luck=$("luckS"),lw=luck&&luck.querySelector(".wrap"),box=lw&&lw.querySelector(".box"),good=$("goodDays"),ask2=$("askCta2"),tal=$("todayTal"),st=$("iconS");if(!box)return;
 if(good&&good.parentNode!==lw)box.after(good);
 if(ask2&&tal&&ask2.nextElementSibling!==tal)ask2.after(tal);
 if(wide.matches){if(ask2&&ask2.previousElementSibling!==box)ask2.before(box);if(st&&st.nextElementSibling!==luck)luck.before(st)}
 else{if($("tdNote")&&box.previousElementSibling!==$("tdNote"))$("tdNote").after(box);if(st&&luck.nextElementSibling!==st)luck.after(st)}}

/* ---- Today: a little note from your character ---- */
/* the faces. #1d1a2b is the line and #a0b0c0 the hood: __CHARF puts each character's own colours in */
var LN='stroke="#1d1a2b" stroke-linecap="round" stroke-linejoin="round" stroke-width=',
 eye=function(x,y,rx,ry,dx){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#1d1a2b"/><circle cx="'+(x+(dx||5))+'" cy="'+(y-8)+'" r="6.5" fill="#fff"/><circle cx="'+(x-5)+'" cy="'+(y+8)+'" r="2.8" fill="#fff"/>'},
 cheek='<ellipse cx="-57" cy="47" rx="12" ry="7" fill="#ffb3c8" opacity=".9"/><ellipse cx="57" cy="47" rx="12" ry="7" fill="#ffb3c8" opacity=".9"/>',
 paw=function(x,y,rx,ry,r){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#a0b0c0" '+LN+'"6.5" transform="rotate('+(r||0)+' '+x+' '+y+')"/>'},
 // a patchwork blanket, the kind sewn from leftover silk (jogakbo). t = where its top edge lies
 quilt=function(t){var top='M-102 '+(t+20)+' Q0 '+(t-10)+' 102 '+(t+20),out=top+' Q120 '+(t+28)+' 122 '+(t+58)+' Q123 121 104 121 L-104 121 Q-123 121 -122 '+(t+58)+' Q-120 '+(t+28)+' -102 '+(t+20)+'z';
  return '<clipPath id="jgb'+t+'"><path d="'+out+'"/></clipPath><g clip-path="url(#jgb'+t+')"><path d="M-130 30h260v100h-260z" fill="#f7ecdc"/>'
   +'<path d="M-130 30L-66 30L-72 130L-130 130z" fill="#8c2438"/><path d="M-66 30L-16 30L-12 130L-72 130z" fill="#f3c6cc"/><path d="M-16 30L38 30L32 130L-12 130z" fill="#e9cf97"/><path d="M38 30L84 30L90 130L32 130z" fill="#a0b0c0"/>'
   +'<path d="M-130 '+(t+54)+'L-69 '+(t+50)+'L-72 130L-130 130z" fill="#f3c6cc"/><path d="M-13 '+(t+48)+'L35 '+(t+48)+'L32 130L-12 130z" fill="#8c2438"/><path d="M87 '+(t+52)+'L130 '+(t+56)+'L130 130L90 130z" fill="#c9566b"/>'
   +'<path d="M-66 30L-72 130M-16 30L-12 130M38 30L32 130M84 30L90 130M-130 '+(t+54)+'L-69 '+(t+50)+'M-13 '+(t+48)+'L35 '+(t+48)+'M87 '+(t+52)+'L130 '+(t+56)+'" fill="none" stroke="#fff8ec" stroke-width="3" opacity=".9"/>'
   +'<path d="'+top+' L112 '+(t+38)+' Q0 '+(t+8)+' -112 '+(t+38)+'z" fill="#fffaf0"/><path d="M-114 '+(t+38)+' Q0 '+(t+8)+' 114 '+(t+38)+'" fill="none" stroke="#1d1a2b" stroke-width="3" opacity=".55"/></g><path d="'+out+'" fill="none" '+LN+'"7"/>'},
 FACE={wave:function(){return __FA.Wood},heart:function(){return __FA.Earth},wow:function(){return __FA.Fire},fist:function(){return __FA.Metal},
  tear:function(){return __FA.Water+'<path d="M54 38c-5 8 -7.5 12 -7.5 16.5a7.5 7.5 0 0 0 15 0c0 -4.5 -2.5 -8.5 -7.5 -16.5z" fill="#bfe3ff" '+LN+'"4"/>'},
  hush:function(){return eye(-36,22,14,17)+eye(36,22,14,17)+'<path d="M-50 -4 q12 -8 23 0 M50 -4 q-12 -8 -23 0 M-9 49h18" fill="none" '+LN+'"4.5"/>'+cheek+paw(-46,64,17,14)+paw(46,64,17,14)},
  nap:function(){return '<path d="M-50 24 q13 11 26 0 M24 24 q13 11 26 0" fill="none" '+LN+'"5"/>'+cheek+'<ellipse cx="0" cy="45" rx="5" ry="5.5" fill="#e8607f" '+LN+'"3.5"/>'+quilt(48)+paw(-36,68,16,12,-8)+paw(36,68,16,12,8)+'<path class="zz" d="M112 -34h15l-15 17h15 M128 -76h21l-21 24h21" fill="none" '+LN+'"5"/>'},
  peek:function(){return eye(-36,14,15,18,7)+eye(36,14,15,18,7)+'<path d="M-52 -14 q10 -10 24 -9 M52 -14 q-10 -10 -24 -9" fill="none" '+LN+'"4.5"/>'+quilt(32)+paw(-38,52,16,12,-6)+paw(38,52,16,12,6)}},
/* what the day brings, by the ten gods of saju: Companion, Rival, Creator, Rebel, Windfall, Steady Wealth, Warrior, Officer, Mystic, Mentor.
   [face, the day, what to do with it, what the character says]. The first ten are for days that suit the chart, the next ten for days that don't, the last for a day that sits opposite the birth day */
 DAY=[["wave","Your friends bring you luck today","Say yes to plans and enjoy them","I already told everyone you’re coming"],
 ["fist","You’re stronger with a teammate today","Split the work and share the credit","I’m on your team and I brought snacks"],
 ["wow","Make something today","Cook it, write it or film it","I want to see it when it’s done"],
 ["heart","Your words reach hearts today","Send that message","I’m holding this until you press send"],
 ["wow","A kind day for money","Ask for the deal, you deserve it","I looked at your day and gasped a little"],
 ["wave","Careful choices pay off today","Check the price twice and keep the receipt","I kept all of mine, ask me anything"],
 ["fist","Hard things go your way today","Start with the one you’ve been avoiding","Ready? I’ll count to three"],
 ["wave","Someone important is paying attention today","Show up on time","I fixed my hood for this"],
 ["wow","Trust the odd idea you had this morning","It’s better than it sounds","I had the same one, weird, right?"],
 ["heart","Help is close today","Ask the person who knows","Go ask, I’ll wait right here"],
 ["tear","A crowded day","Let someone else go first, and keep your card in your pocket","Let them rush, I’ll hold your bag"],
 ["hush","Someone may lean on you today, for money or for time","You can say no and still be kind","I practiced saying no in the mirror, see?"],
 ["nap","More ideas than energy today","Pick one and let the rest wait","I have nine ideas and one blanket"],
 ["hush","You’ll want to say everything today","Say half of it","I’m keeping mine shut too"],
 ["tear","Money slips a little today","Buy nothing you didn’t plan","I hid my wallet, you should too"],
 ["nap","Today asks for more than it gives","Do what you must and stop there","I did one thing today, and it was this note"],
 ["nap","Things may feel heavy today","Keep promises small and be gentle with yourself","I’m under my blanket, and there’s room for two"],
 ["hush","Rules feel tight today","Follow them now and complain tomorrow","I’m sitting up very straight and it’s awful"],
 ["peek","Your head is loud today","Write it down before you believe it","I counted my worries and two were real"],
 ["nap","A soft, quiet day","Rest, read, and let someone take care of you","Five more minutes, then soup"],
 ["peek","Today sits opposite your birth day, so small things shake","Keep plans light and decide tomorrow","I’m not coming out until then"]];
window.__DAYNOTE=function(r,d){var H=__H,x=__DAYSCORE(r,d),ds=x.di%10;return DAY[x.clash?20:(x.good?0:10)+__G(r.ds,ds)*2+(ds%2===r.ds%2?0:1)]};
var shown="";
function note(){
 var r=window.__R,s=$("luckS"),w=s&&s.querySelector(".wrap");if(!r||!w)return;
 var d=new Date(),x=__DAYNOTE(r,d),n=$("tdNote");shown=d.toDateString();
 if(!n){n=document.createElement("div");n.id="tdNote";n.innerHTML='<div class="tdc" aria-hidden="true"></div><p class="tdk"></p><p class="tdi"></p><button type="button" class="tdt"></button>';w.prepend(n);
  n.querySelector(".tdk").after($("lkTxt"));n.querySelector(".tdi").after($("lkDate"));
  n.querySelector(".tdt").onclick=function(){window.__HIT&&__HIT("today-talk");window.__CHAT&&__CHAT()}}
 n.dataset.mood=x[0];n.querySelector(".tdc").innerHTML=__CHARF(r.ds,r.P.day[1],false,FACE[x[0]]());
 n.querySelector(".tdk").textContent="A little note from your "+r.btype;$("lkTxt").innerHTML=x[1]+"<small>"+x[2]+"</small>";n.querySelector(".tdi").textContent="“"+x[3]+"”";
 n.querySelector(".tdt").textContent="Talk to your "+r.btype}
/* a tab left open overnight still showed yesterday */
document.addEventListener("visibilitychange",function(){if(!document.hidden&&window.__R&&shown&&shown!==new Date().toDateString()){window.__TODAY&&__TODAY();window.__DAYBITS&&__DAYBITS();note();place()}});
window.__PLACE=place;wide.addEventListener?wide.addEventListener("change",place):wide.addListener(place);
document.addEventListener("saju",function(){type();place();setTimeout(note,0)});
if(window.__R){type();note();place()}
})();
