/* v46 · birth city with autocomplete → true solar time from the city's longitude.
   City list: cities.json (7,280 cities, from the MIT "city-timezones" data), loaded on first focus. */
(function(){
let DATA=null,loading=null;
const fold=t=>t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function load(){if(DATA)return Promise.resolve(DATA);if(loading)return loading;
 loading=fetch("cities.json").then(r=>r.json()).then(j=>{DATA=j.c.map(c=>({n:c[0],co:c[1],pr:c[2],lon:c[3],tz:j.tz[c[4]],k:fold(c[0])}));return DATA}).catch(()=>{loading=null;return[]});return loading}
const ALIAS={"ciudad de mexico":"Mexico City","cdmx":"Mexico City","nyc":"New York","new york city":"New York","saigon":"Ho Chi Minh City","kl":"Kuala Lumpur","bombay":"Mumbai","calcutta":"Kolkata","peking":"Beijing","rio":"Rio de Janeiro","sf":"San Francisco","la":"Los Angeles","metro manila":"Manila","dc":"Washington, D.C.","washington dc":"Washington, D.C.","hcmc":"Ho Chi Minh City","bogota":"Bogota","sp":"Sao Paulo"};
const label=c=>c.n+(c.pr?", "+c.pr:"")+", "+c.co;
window.__CITY=null;
function setup(){const tz=document.getElementById("tz");if(!tz||document.getElementById("bcity"))return;
 const lab=document.createElement("div");lab.className="bcw";
 lab.innerHTML=`<label for="bcity">Birth city <small>(sets your exact birth hour)</small></label><div class="bcbox"><input id="bcity" placeholder="Start typing, e.g. Manila" autocomplete="off" role="combobox" aria-expanded="false" aria-controls="bcityL" aria-autocomplete="list"><ul id="bcityL" role="listbox" hidden></ul></div><p class="bcok" id="bcok"></p>`;
 tz.closest("label").before(lab);
 const inp=lab.querySelector("input"),ul=lab.querySelector("ul"),ok=lab.querySelector("#bcok");let hits=[],act=-1;
 const close=()=>{ul.hidden=true;inp.setAttribute("aria-expanded","false");act=-1};
 const choose=c=>{window.__CITY=c;inp.value=label(c);close();
  if([...tz.options].some(o=>o.value===c.tz))tz.value=c.tz;
  ok.textContent=`✓ Using ${c.n}'s sun time (${c.lon>=0?c.lon.toFixed(1)+"°E":(-c.lon).toFixed(1)+"°W"})`;
  try{localStorage.setItem("inyeon-city",JSON.stringify(c))}catch(e){}};
 const paint=()=>{ul.innerHTML=hits.map((c,i)=>`<li role="option" data-i="${i}"${i===act?' class="on" aria-selected="true"':""}><b>${c.n}</b><span>${c.pr?c.pr+", ":""}${c.co}</span></li>`).join("");ul.hidden=!hits.length;inp.setAttribute("aria-expanded",String(!!hits.length))};
 const search=async()=>{const q=fold(inp.value.trim());window.__CITY=null;ok.textContent="";if(q.length<2){hits=[];paint();return}
  const D=await load();if(fold(inp.value.trim())!==q)return;
  const al=Object.keys(ALIAS).filter(k=>k.startsWith(q)||(q.startsWith(k)&&q.length<=k.length+1)).map(k=>fold(ALIAS[k]));
  const a=D.filter(c=>al.includes(c.k)).slice(0,3),b=[];for(const c of D)if(!a.includes(c)){if(c.k.startsWith(q))a.push(c);else if(q.length>2&&c.k.includes(q))b.push(c);if(a.length>=8)break}
  hits=a.concat(b).slice(0,8);act=hits.length?0:-1;paint()};
 inp.addEventListener("focus",load);inp.addEventListener("input",search);
 inp.addEventListener("keydown",e=>{if(ul.hidden)return;if(e.key==="ArrowDown"){act=Math.min(hits.length-1,act+1);paint();e.preventDefault()}
  else if(e.key==="ArrowUp"){act=Math.max(0,act-1);paint();e.preventDefault()}else if(e.key==="Enter"&&act>=0){choose(hits[act]);e.preventDefault()}else if(e.key==="Escape")close()});
 ul.addEventListener("pointerdown",e=>{const li=e.target.closest("li");if(li){e.preventDefault();choose(hits[+li.dataset.i])}});
 inp.addEventListener("blur",()=>setTimeout(close,150));
 try{const c=JSON.parse(localStorage.getItem("inyeon-city")||"null");if(c&&c.n)choose(c)}catch(e){}
 tz.addEventListener("change",()=>{if(window.__CITY&&__CITY.tz!==tz.value){window.__CITY=null;inp.value="";ok.textContent=""}})}
if(document.readyState=="loading")document.addEventListener("DOMContentLoaded",setup);else setup();
})();
