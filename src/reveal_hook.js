
/* v24: InyeonReveal integration — replaces the old slot/flip reveal on a fresh result */
(function(){
 var $=function(i){return document.getElementById(i)},host=null,ctl=null,muteUntil=0;
 var nv=navigator.vibrate&&navigator.vibrate.bind(navigator);window.__rawVibrate=nv;
 if(nv){try{navigator.vibrate=function(p){if(Date.now()<muteUntil)return false;return nv(p)}}catch(e){}}
 var oc=null;
 // the birthday as it was typed, for the scene in which each number turns into Hangul. It is only drawn on this screen
 function typed(){var b=(($("bd")||{}).value||"").split("-"),t=$("nt")&&$("nt").checked?"":(($("bt")||{}).value||"");if(b.length!==3)return {};var h=+t.slice(0,2);
  return {year:String(+b[0]),month:["January","February","March","April","May","June","July","August","September","October","November","December"][b[1]-1]||"",day:String(+b[2]),hour:t?(h%12||12)+t.slice(2,5)+(h<12?" AM":" PM"):""}}
 function soundPref(){try{return __BOX.get("inyeon-sound")==="on"}catch(e){return false}}
 function close(){if(ctl){try{ctl.destroy()}catch(e){}ctl=null}if(host){host.remove();host=null}muteUntil=0;document.body.style.overflow="";if(oc){window.__confetti=oc;oc=null}}
 function keep(r,share){close();var k=$("rvKeep"),rv=$("reveal");if(k){k.hidden=false;k.click()}else if(rv){rv.hidden=true}if(share===true)setTimeout(function(){var c=$("card");c&&c.click()},60)}
 document.addEventListener("saju",function(){var rv=$("reveal"),r=window.__R;
  if(window.__REV_SKIP){window.__REV_SKIP=0;window.__doFlip=function(){};muteUntil=Date.now()+6000;if(rv){rv.hidden=true}return}
  if(!rv||rv.hidden||!r||!window.InyeonReveal||!window.__CHARF)return;
  close();
  window.__doFlip=function(){};rv.hidden=true;rv.setAttribute("aria-hidden","true");
  muteUntil=Date.now()+7000;oc=window.__confetti;window.__confetti=function(){};
  host=document.createElement("div");host.id="rev24";host.style.cssText="position:fixed;inset:0;z-index:11000;overflow:auto";document.body.appendChild(host);document.body.style.overflow="hidden";
  var snd=soundPref();if(snd)window.InyeonReveal.activateSound();
  try{ctl=window.InyeonReveal.play(host,r,{sound:snd,haptic:true,typed:typed(),onKeep:keep});
   host.shadowRoot&&host.shadowRoot.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".logo")){keep();window.__INY_HOME&&window.__INY_HOME()}});
   host.shadowRoot&&host.shadowRoot.addEventListener("click",function(e){if(e.target.closest&&e.target.closest(".sound")){setTimeout(function(){var s=host&&host.shadowRoot.querySelector(".sound");try{__BOX.set("inyeon-sound",s&&s.getAttribute("aria-pressed")==="true"?"on":"off")}catch(_){}},0)}});
  }catch(err){console.warn(err);close();rv.hidden=false}
 });
 addEventListener("popstate",close);
 window.__REV24={close:close};
})();
