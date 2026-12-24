/* Privacy, first thing on the page (build.py puts this file in the head and writes the content security policy above it).
   1. __BOX: what a visitor types stays in this tab and is gone when the tab closes. It is kept on the phone only if they ask for it,
      or for one day while they pay, or because they opened a paid reading. */
window.__BOX=(function(){
var MINE=["saju-in","inyeon-gd","inyeon-city","inyeon-readings","inyeon-unlocked","inyeon-pending","inyeon-chat","inyeon-coll","inyeon-wait","inyeon-codes","inyeon-credits"];
var KEEP="inyeon-keep",HOLD="inyeon-hold",DAY=864e5,mem={};
function store(n){try{var s=window[n];s.setItem("inyeon-t","1");s.removeItem("inyeon-t");return s}catch(e){return null}}
var phone=store("localStorage"),tab=store("sessionStorage");
function read(s,k){try{return s?s.getItem(k):null}catch(e){return null}}
function write(s,k,v){try{if(s){s.setItem(k,v);return true}}catch(e){}return false}
function drop(s,k){try{s&&s.removeItem(k)}catch(e){}}
function move(a,b){MINE.forEach(function(k){var v=read(a,k);if(v!=null&&write(b,k,v))drop(a,k)})}
function clear(s){MINE.forEach(function(k){drop(s,k)})}
var kept=function(){return read(phone,KEEP)==="1"},held=function(){return+read(phone,HOLD)||0},onPhone=function(){return kept()||held()>0};
function home(k){return MINE.indexOf(k)<0||onPhone()?phone:tab}
var B={
 get:function(k){var v=read(home(k),k);return v!=null?v:k in mem?mem[k]:null},
 set:function(k,v){v=String(v);if(write(home(k),k,v))delete mem[k];else mem[k]=v},
 del:function(k){delete mem[k];drop(phone,k);drop(tab,k)},
 kept:kept,
 /* "Remember me on this phone" */
 keep:function(on){if(on){write(phone,KEEP,"1");drop(phone,HOLD);move(tab,phone)}else{move(phone,tab);clear(phone);drop(phone,KEEP);drop(phone,HOLD)}return kept()},
 /* on the way to checkout: the reading has to be here when they come back, maybe in another tab */
 hold:function(){if(kept())return;write(phone,HOLD,String(Date.now()));move(tab,phone)},
 /* "Delete everything from this phone" */
 wipe:function(){mem={};[phone,tab].forEach(function(s){if(!s)return;try{for(var i=s.length-1;i>=0;i--){var k=s.key(i);if(/^(inyeon-|saju-)/.test(k))s.removeItem(k)}}catch(e){}})}
};
/* visits from before this rule, and people who never came back from checkout */
if(!kept()){var h=held(),has=function(k){var v=read(phone,k);return!!v&&v!=="[]"};
 if(has("inyeon-unlocked"))B.keep(true);
 else if(!h&&has("inyeon-pending"))B.hold();
 else if(!h)move(phone,tab);
 else if(Date.now()-h>DAY||h>Date.now()+DAY){clear(phone);drop(phone,HOLD)}
}
return B})();
/* 2. __HIT: counts a page view or a tap, without a script from anyone else. Only a fixed name can go out, never anything a visitor typed. */
window.__HIT=function(n){try{
 if(!/^[a-z0-9-]{1,40}$/.test(n)||!/(^|\.)inyeonseoul\.com$/.test(location.hostname)||navigator.webdriver||window!==window.top||window.__NOHIT)return;
 var r="";if(n==="view"){var m=/[?&]ref=([a-z0-9-]{1,20})(&|$)/.exec(location.search);r=m?m[1]:document.referrer?new URL(document.referrer).origin:""}
 var u="https://inyeon.goatcounter.com/count?"+new URLSearchParams({p:n==="view"?"/":"click-"+n,t:n==="view"?"INYEON":n,e:n!=="view",r:r,s:[screen.width,screen.height,window.devicePixelRatio||1].join(","),rnd:Math.random().toString(36).slice(2,7)});
 if(!(navigator.sendBeacon&&navigator.sendBeacon(u)))fetch(u,{mode:"no-cors",keepalive:true}).catch(function(){})
}catch(e){}};
(function(){var seen=false,go=function(){if(!seen&&document.visibilityState==="visible"){seen=true;__HIT("view")}};addEventListener("load",go);document.addEventListener("visibilitychange",go)})();
/* 3. someone who comes back with a birthday sees their own page, so the still first screen (first.html) shows only the table and the logo */
if(__BOX.get("saju-in"))document.documentElement.classList.add("h0");
