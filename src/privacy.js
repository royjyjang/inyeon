/* "Your birthday is yours": remember me, or delete everything. The storage itself is __BOX in safe.js */
(function(){
var $=function(i){return document.getElementById(i)};
function paidOpen(){try{return JSON.parse(__BOX.get("inyeon-unlocked")||"[]").length>0}catch(e){return false}}
function say(){var on=__BOX.kept(),t=on?"On · kept on this device only, never sent to us":paidOpen()?"Off · your birthday and paid readings go when you close this tab, and your code opens them again":"Off · your birthday goes when you close this tab";
 document.querySelectorAll(".pvk").forEach(function(l){l.querySelector("input").checked=on;var s=l.querySelector("small");if(s)s.textContent=t})}
function row(text){var l=document.createElement("label");l.className="pvk";l.innerHTML='<input type="checkbox"><i aria-hidden="true"></i><span><b>'+text+'</b><small></small></span>';
 l.querySelector("input").addEventListener("change",function(){__BOX.keep(this.checked);window.__HIT&&__HIT(this.checked?"remember-on":"remember-off");say()});return l}
function build(){var m=document.querySelector("#menu .wrap");if(m&&!$("pv20")){var d=document.createElement("div");d.id="pv20";
  d.innerHTML='<h3>Your birthday is yours</h3><p>Everything is worked out on this device. Nothing you type is sent anywhere, so not even we can see it.</p><button type="button" id="pvDel">Delete everything from this device</button><p class="pvn" id="pvN" hidden>Your birthday, your questions and your open readings will be gone. If you paid, keep your code: it opens them again.</p>';
  d.insertBefore(row("Remember me on this device"),$("pvDel")||d.querySelector("#pvDel"));
  var b=m.querySelector("button");b?b.after(d):m.prepend(d);
  var x=$("pvDel"),t;x.onclick=function(){if(!x.dataset.sure){x.dataset.sure=1;x.textContent="Tap again to delete everything";$("pvN").hidden=false;t=setTimeout(function(){delete x.dataset.sure;x.textContent="Delete everything from this device";$("pvN").hidden=true},8000);return}
   clearTimeout(t);__BOX.wipe();var f=$("f");f&&f.reset();location.replace(location.pathname)}}
 say()}
/* under today's score: the one place where remembering helps the visitor */
function today(){var s=$("luckS"),w=s&&(s.querySelector(".wrap")||s);if(!w||$("pvToday"))return;var l=row("Remember my birthday, so tomorrow opens by itself");l.id="pvToday";var c=$("askCta2");c?c.before(l):w.appendChild(l);say();window.__PLACE&&__PLACE()}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",build);else build();
document.addEventListener("saju",function(){setTimeout(today,120)});document.addEventListener("inyeon-open",function(){setTimeout(say,0)});
})();
