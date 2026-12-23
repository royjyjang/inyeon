(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const colors = ['#8fd8a7','#f7a8c6','#ffe45f','#c8b6fa','#91c9f9'];
  // a foil card turns the light on the wall into its own colours: a rainbow for the holographic ones, silver, gold and rose gold for the others
  const RAINBOW='linear-gradient(100deg,#ff9fce,#ffc79c 17%,#ffefa8 32%,#a4efcf 48%,#a0d0ff 64%,#cbb0ff 80%,#ffa6d4)';
  const FOIL={peach:RAINBOW,ultra:RAINBOW,steel:'linear-gradient(100deg,#f1f4f7,#a9b2bd 34%,#fdfeff 52%,#a2acb8 76%,#e9edf1)',gold:'linear-gradient(100deg,#ffeeb4,#e0b34a 38%,#fff0bc 57%,#d9a73c 84%,#ffe8a2)',double:'linear-gradient(100deg,#ffdfd2,#ec9c97 38%,#ffe0d4 58%,#e19883 84%,#ffdccf)'};
  const css=`
  :host{display:block;--paper:var(--p-pk,#721826);--ink:var(--p-on,#fff1e0);font:15px AP,Pre,Rubik,Arial,sans-serif;color:var(--ink)}
  *{box-sizing:border-box}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;min-height:44px;padding:0 9px}
  button:focus-visible{outline:2px solid;outline-offset:2px}
  .scene{isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;height:100vh;height:100dvh;min-height:410px;background:var(--paper) var(--p-tile,url(img/ui/pink.webp)) 50% 0/400px 480px;padding:max(8px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom))}
  .row{display:flex;align-items:center;justify-content:space-between;width:min(100%,460px);margin:auto}
  .logo{display:flex;gap:8px;align-items:center;font:400 23px WM,serif;letter-spacing:.015em;cursor:pointer;text-shadow:var(--p-onp,none)}.logo svg{width:29px;height:29px;flex:none}.mk{display:inline-block;font:400 1em/.76 WM,serif;letter-spacing:.015em;white-space:nowrap;text-align:left}.mk span{display:block;font-size:.4em;letter-spacing:1.716em;margin:.66em -1.716em 0 .085em}
  .mini{font:700 10px Pre,Rubik,Arial;letter-spacing:.12em;text-transform:uppercase}
  .stage{position:relative;display:grid;place-items:center;perspective:900px;touch-action:none;-webkit-user-select:none;user-select:none}
  .lift{position:relative;transition:opacity .7s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
  .enter .lift{opacity:0;transform:translateY(36px) scale(.94)}
  /* the card hangs a little in front of the wall, and the light comes from the right */
  .shadow{position:absolute;inset:0;border-radius:18px;box-shadow:-20px 14px 20px rgba(28,0,8,.36),-6px 5px 6px rgba(28,0,8,.34),0 0 24px rgba(28,0,8,.2);opacity:0}
  .scene{--c:min(75vw,320px,39vh)}@supports(height:1dvh){.scene{--c:min(75vw,320px,39dvh)}}
  .card{width:var(--c);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .face{color:#3e2723;box-shadow:0 1px 0 #fff inset,0 0 0 1px #3e27231a!important;container-type:inline-size;position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:inset 0 0 0 1px #ffffff40,inset 0 -2px 3px #0000001f}
  .front{background:none;box-shadow:none!important}
  .back{transform:rotateY(180deg);background:var(--p-backc,#771327) var(--p-back,url(img/ui/back.webp)) 0 0/100% 100%;box-shadow:inset 0 1px 0 #ffffff38,inset 0 -1.5px 2px #2a000a66!important}
  .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,#fff0 30%,#fff5 46%,#fff9 50%,#fff5 54%,#fff0 70%);background-size:320% 100%;background-repeat:no-repeat}
  .holo{position:absolute;inset:0;pointer-events:none;opacity:.2;background:linear-gradient(115deg,#ffd9ea,#d9f1ff,#fff4c9,#e6dcff,#d9ffe9,#ffd9ea);background-size:420% 100%}
  .dim{position:absolute;inset:0;pointer-events:none;background:#3e2723;opacity:0}
  .message{position:absolute;bottom:max(14px,2.6%);text-align:center;font:400 clamp(24px,4vh,34px)/1 WM,'Times New Roman',serif;letter-spacing:-.015em;text-shadow:var(--p-onp,none);opacity:0;transition:opacity .5s}.message.on{opacity:1}
  .message.hint{font:700 11.5px AP,Pre,Rubik,Arial;letter-spacing:.16em;text-transform:uppercase;bottom:3%;transition:opacity .25s}.message.hint.on{opacity:.85}
  .message small{display:block;margin-bottom:10px;font:700 11px/1 Pre,Rubik,Arial;letter-spacing:.2em;text-transform:uppercase}
  .primary{position:relative;isolation:isolate;color:var(--p-btnt,#f0cd86);min-width:148px;min-height:50px;font:700 16px AP,Pre,Rubik,Arial;padding:0 24px;text-shadow:var(--p-btns,0 -.6px 0 rgba(40,0,8,.55))}
  .primary:before{content:'';position:absolute;inset:-3px -9px -10px -4px;z-index:-1;border:1px solid transparent;border-image:var(--p-btn,url(img/ui/btn.webp)) 0 141 0 120 fill/0 39px 0 33px stretch}
  .replay{font-weight:600}
  /* the room: the page's own burgundy wall, and light through a tall narrow window. One pillar of light for everything that was typed: the hour if it is known,
     the day, the month and the year, left to right, lit from the right. The number melts into its two Hangul letters. The day is you: its light turns ivory, comes to the middle with its two letters, and opens there to both sides into the card.
     --u is 1/1080 of the picture's width, --v the same upwards (a little taller on a phone). --x and --w are a pillar's middle and width, --y how far the slant moves it. --c is the width of the card */
  .stage,.row{z-index:2}.row{position:relative}
  .over.over{z-index:3}.room{--h:100vh;--u:min(100vw/1080,(var(--h) - 176px)/1010);--v:min(var(--u)*1.2,(var(--h) - 176px)/1010);--t:calc(var(--h)*.5 - 2px - var(--v)*420);position:absolute;inset:0;z-index:1;pointer-events:none;transition:opacity .5s ease}
  @supports(height:1dvh){.room{--h:100dvh}}
  .enter .room,.leave .room{opacity:0}
  .win{position:absolute;left:calc(50vw - var(--u)*540);top:var(--t);width:calc(var(--u)*1080);height:calc(var(--v)*840);transition:transform 1s cubic-bezier(.3,.1,.2,1)}
  .pane,.beam{position:absolute;left:calc(var(--u)*(var(--x) - var(--w)/2));top:calc(var(--u)*var(--y));width:calc(var(--u)*var(--w));height:100%}.beam{visibility:hidden}
  .pane{transform:skewY(-7.4deg);filter:blur(calc(var(--u)*12));background:linear-gradient(205deg,rgba(206,62,78,.86),rgba(178,42,58,.82) 70%,rgba(168,38,54,.74));opacity:0;transition:opacity .6s cubic-bezier(.4,0,.35,1) calc(var(--n)*.25s + .16s)}
  .scene:not(.enter) .pane{opacity:1}
  .pick .pane.pane.pane{opacity:0;transition:opacity .5s ease}.pick .pane.pane.pane.day{transition-delay:.3s}.born .pane.pane.pane.pane{opacity:1;transition:opacity .8s ease .4s}
  /* once the card is there, the light stands a little wider and taller than the card, and ends above the words under it (--sx, --sy: set in render) */
  .born .win,.still .win{transform:scale(var(--sx,1),var(--sy,1))}.still .win{transition:none}.over .win.win{transform:none}
  .pane u{position:absolute;inset:0;background:var(--foil) calc(var(--u)*(var(--w)/2 - var(--x))) 0/calc(var(--u)*1080) 100%;opacity:0}
  /* the foil meets the light once, when the card turns. Then the wall is quiet again and the card has the eye */
  .lit .pane u{animation:foil 3.1s both}@keyframes foil{0%{opacity:0}12%,30%{opacity:.86;animation-timing-function:ease-in-out}100%{opacity:0}}
  /* the light of the day */
  .ray{position:absolute;left:calc(var(--u)*(var(--x) - var(--w)/2));top:calc(var(--u)*var(--y));width:calc(var(--u)*var(--w));height:100%;background:linear-gradient(200deg,#fff6e8,#f0dfc8);filter:blur(calc(var(--u)*12));transform:translate(0,0) skewY(-7.4deg);opacity:0;transition:opacity .45s ease,transform .56s cubic-bezier(.5,0,.3,1)}
  .pick .ray{opacity:1}.born .ray.ray{opacity:0;transition:opacity .3s ease .12s}
  .beam,.col{transition:transform .56s cubic-bezier(.5,0,.3,1)}.day{--mx:calc(var(--u)*(540 - var(--x)));--my:calc(var(--u)*-1*var(--y))}
  .go .day.day{transform:translate(var(--mx),var(--my))}.go .ray.ray{transform:translate(var(--mx),var(--my)) skewY(0deg)}.go .pane.pane{transform:skewY(-7.4deg)}
  .col{position:absolute;left:calc(var(--u)*var(--x));top:calc(var(--v)*212 + var(--u)*var(--y));width:0;height:0;white-space:nowrap;text-shadow:none;transition:opacity .5s ease,color .4s ease,transform .56s cubic-bezier(.5,0,.3,1)}
  .col i,.col b{position:absolute;left:0;top:0;font-style:normal;font-weight:400;line-height:1;transform:translate(-50%,-50%)}
  .col b{font-family:'Inyeon Hangul','Song Myung',serif;font-size:calc(var(--u)*var(--w)*.95);animation:ink .6s both;animation-delay:calc(var(--n)*.25s + .84s)}.col b+b{top:calc(var(--v)*306);animation-delay:calc(var(--n)*.25s + .94s)}
  @keyframes ink{from{opacity:0;filter:blur(calc(var(--u)*17))}}
  .col .n{font-family:Instr,WM,serif;font-size:calc(var(--u)*var(--z));letter-spacing:-.02em;animation:num .94s both;animation-delay:calc(var(--n)*.25s + .3s)}
  @keyframes num{0%{opacity:0;filter:blur(calc(var(--u)*9))}26%,46%{opacity:1;filter:none}100%{opacity:0;filter:blur(calc(var(--u)*13))}}
  .col .k{left:calc(var(--u)*(24 - var(--w)/2));top:calc(var(--v)*566 + var(--u)*13);font:400 max(12px,calc(var(--u)*36))/1 Instr,WM,serif;transform:translateY(-50%);animation:key .5s both;animation-delay:calc(var(--n)*.25s + 1.2s)}@keyframes key{from{opacity:0}}
  .pick .col.day{color:#6d1424}.pick .col:not(.day){opacity:.2}.go .col:not(.day){opacity:0;transition:opacity .26s}.born .col.col.col{opacity:0;transition:opacity .18s}.born .col.col.col.day{transition:opacity .4s ease .16s}
  .cap{position:absolute;left:max(16px,calc(50vw - 230px));top:max(58px,calc(var(--t) + var(--u)*14 - 22px - 2.4em));display:grid;font:400 max(21px,min(27px,calc(var(--u)*62)))/1.2 Instr,WM,serif;letter-spacing:-.02em}
  .cap span{grid-area:1/1;transition:opacity .4s ease .12s}.cap span+span,.pick .cap span{opacity:0}.pick .cap span{transition:opacity .16s}.pick .cap span+span{opacity:1;transition:opacity .4s ease .2s}
  .enter .cap span{opacity:0}.born .cap.cap.cap span{opacity:0;transition:opacity .2s}
  /* while the light tells it, the buttons keep still */
  .saju .primary{color:var(--ink);text-shadow:none;transform:translateX(44px)}.saju .primary:before,.saju .replay{opacity:0}.born .primary,.born .replay{animation:key .45s .35s both}
  .leave .stage,.leave .row{opacity:0;transition:opacity .22s ease}
  .saju .lift{opacity:0;filter:blur(7px);transform:var(--from,scale(.4));transition:none;pointer-events:none}
  .born .lift{transition:opacity .16s ease,filter .5s ease-in .34s,transform .88s cubic-bezier(.5,0,.2,1)}
  .lume{position:absolute;inset:0;background:linear-gradient(155deg,#fff6e8,#f0dfc8);opacity:0}.saju .lume{opacity:1}.born .lume{transition:opacity .45s ease .5s}
  @media(max-height:710px){.scene{--c:min(68vw,34vh)}.message{font-size:23px}}
  @media(max-height:520px){.message,.col .k{display:none}.scene{--c:34vh;padding-block:0;min-height:300px}}
  .still .lift{transition:none!important}
  `;
  let audio, current;
  function activateSound(){
    try{
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return false;
      audio ||= new Audio();
      audio.resume().catch(()=>{});
      return true;
    }catch{return false}
  }
  function play(host,result,options={}){
    const number=Number(result.bnum);
    if(!Number.isInteger(number)||number<1||number>60)throw Error('Expected bnum from 1 to 60');
    const index=Math.floor((number-1)%10/2), foil=window.__FOIL(result.P), info=foil&&window.__FOILINFO[foil];
    current?.destroy();
    // The front is the site's own card, foil included. It stays in the page (styled by v19.css) and shows through a slot.
    host.innerHTML='<div slot="card">'+window.__PC(result,elements[index])+'</div>';
    const root=host.shadowRoot||host.attachShadow({mode:'open'});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let muted=!options.sound||!activateSound(), timers=[], gain;
    const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
    function quiet(){
      if(gain){gain.disconnect();gain=null}
    }
    function cancel(){timers.forEach(clearTimeout);timers=[];quiet();loop++}
    function destroy(){cancel();root.replaceChildren();host.replaceChildren();if(current===control)current=null}
    function cue(freq,duration,level,noise=false){
      if(muted||!audio)return;
      if(!gain){gain=audio.createGain();gain.connect(audio.destination)}
      const t=audio.currentTime, envelope=audio.createGain();
      envelope.gain.setValueAtTime(.0001,t);
      envelope.gain.exponentialRampToValueAtTime(level,t+(noise ? .045 : .009));
      envelope.gain.exponentialRampToValueAtTime(.0001,t+duration);
      envelope.connect(gain);
      if(noise){
        const src=audio.createBufferSource(),buf=audio.createBuffer(1,Math.ceil(audio.sampleRate*duration),audio.sampleRate);
        const samples=buf.getChannelData(0);
        for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1;
        src.buffer=buf;
        const filter=audio.createBiquadFilter();filter.type='bandpass';filter.frequency.value=freq;
        src.connect(filter).connect(envelope);src.start();return;
      }
      // an electric piano: a round note, and the short tick of the hammer on top
      for(const [ratio,level] of [[1,1],[2,.2],[3,.05],[7,.07]]){
        const osc=audio.createOscillator(),mix=audio.createGain();
        osc.frequency.value=freq*ratio;mix.gain.setValueAtTime(level,t);if(ratio>4)mix.gain.exponentialRampToValueAtTime(.0001,t+.13);
        osc.connect(mix).connect(envelope);osc.start(t);osc.stop(t+duration);
      }
    }
    const control={destroy,replay:render,skip:()=>{timers.forEach(clearTimeout);timers=[];finish(true)}};
    current=control;
    let S=null, loop=0;
    function finish(skip){
      const scene=root.querySelector('.scene');if(!scene)return;
      if(skip){scene.classList.add('still','loose');scene.classList.remove('enter','saju','pick','go','born');root.querySelectorAll('.col,.cap').forEach(e=>e.remove());if(S){S.ang=S.target=0;S.vel=0;S.opened=S.settled=S.born=true}}
      scene.classList.add('open');host.classList.add('open');
      const m=root.querySelector('.message');m.classList.remove('hint');m.style.opacity='';m.innerHTML=(info?'<small>✦ '+info[0]+' · 1 in '+window.__ODDS(foil,result.P)+'</small>':'')+'There you are.';
      // on a short window the light gives way, so that it ends above these words
      const win=root.querySelector('.win'),q=win.getBoundingClientRect(),room=m.getBoundingClientRect().top-q.top-q.height/2-m.offsetWidth*.065-20;
      if(m.offsetHeight)win.style.setProperty('--sy',Math.min(win.style.getPropertyValue('--sy'),2*room/win.offsetHeight).toFixed(3));
      requestAnimationFrame(()=>m.classList.add('on'));
      root.querySelector('.primary').textContent='Keep my card';
      // the light goes out before the page behind it shows
      root.querySelector('.primary').onclick=()=>{const end=()=>{destroy();options.onKeep?.(result)};if(reduced)return end();scene.classList.add('leave');later(240,end)};
    }
    // stem and branch of each pillar in Hangul, in place of the number that was typed for it. The number stays as a small label at the foot of its light.
    // Without the birth time there are three pillars, a little wider
    const keys=result.P&&result.P.hour?['hour','day','month','year']:['day','month','year'],w=keys.length>3?224:256,step=keys.length>3?266:304;
    const pillars=keys.map((key,i)=>{
      const v=result.P[key],t=options.typed&&options.typed[key]||'',c=key==='day'?' day':'',x=540+step*(i-(keys.length-1)/2),at=`--n:${keys.length-1-i};--x:${x};--w:${w};--y:${((540-x)*.13).toFixed(1)}`;
      return {pane:`<i class="pane${c}" style="${at}">${foil?'<u></u>':''}</i>`,ray:c&&`<i class="ray day" style="${at}"></i>`,beam:c&&`<i class="beam day" style="${at}"></i>`,
        col:`<div class="col${c}" style="${at};--z:${Math.min(98,Math.round(w*1.72/(t.length||1)))}"><i class="n">${t}</i><b>${'갑을병정무기경신임계'[v[0]]}</b><b>${'자축인묘진사오미신유술해'[v[1]]}</b><i class="k">${t||key}</i></div>`}});
    function render(){
      cancel();
      host.classList.remove('open');
      root.innerHTML=`<style>${css}</style><section class="scene enter${reduced?'':' saju'}" style="--tone:${colors[index]}">
      <div class="room" aria-hidden="true"${foil?` style="--foil:${FOIL[foil]}"`:''}><div class="win">${pillars.map(p=>p.pane).join('')}${pillars.map(p=>p.ray).join('')}</div><div class="cap"><span>Your birthday,<br>the Korean way</span><span>This one is you</span></div></div>
      <div class="room over" aria-hidden="true"><div class="win">${pillars.map(p=>p.col+p.beam).join('')}</div></div>
      <div class="row"><div class="logo">${window.__SEAL||""}<span class="mk">INYEON <span>SEOUL</span></span></div><button class="mini sound"></button></div>
      <div class="stage"><div class="lift"><div class="shadow"></div><div class="card">
      <div class="face back"><i class="sheen"></i><i class="dim"></i><i class="lume"></i></div>
      <div class="face front">
      <slot name="card"></slot><i class="holo"></i><i class="sheen"></i><i class="dim"></i></div></div></div>
      <div class="message hint" aria-live="polite">Tap to turn</div></div>
      <div><div class="row"><button class="replay">↻ &nbsp; Replay</button><button class="primary">Skip</button></div></div></section>`;
      const svg=host.querySelector('.ch svg');
      const eyes=svg.querySelector('.eyes')?[]:[...svg.children].filter(node=>['ellipse','circle'].includes(node.localName)&&Math.abs(+node.getAttribute('cx'))>=28&&Math.abs(+node.getAttribute('cx'))<=43&&+node.getAttribute('cy')>=10&&+node.getAttribute('cy')<=36);
      if(eyes.length){
        const group=document.createElementNS(svg.namespaceURI,'g');
        group.setAttribute('class','eyes');group.style.setProperty('--eyeline',eyes[0].getAttribute('cy')+'px');
        eyes[0].before(group);group.append(...eyes);
      }
      const sound=root.querySelector('.sound');
      function label(){sound.textContent=muted?'Sound off':'Sound on';sound.setAttribute('aria-pressed',String(!muted))}
      label();
      sound.onclick=()=>{muted=!muted||!activateSound();label();if(muted)quiet();else cue(523.25,.7,.07)};
      root.querySelector('.replay').onclick=render;
      root.querySelector('.primary').onclick=control.skip;
      const scene=root.querySelector('.scene'),stage=root.querySelector('.stage'),card=root.querySelector('.card'),
        front=root.querySelector('.front'),back=root.querySelector('.back'),shadow=root.querySelector('.shadow'),
        fs=front.querySelector('.sheen'),bs=back.querySelector('.sheen'),holo=front.querySelector('.holo'),fd=front.querySelector('.dim'),bd=back.querySelector('.dim'),msg=root.querySelector('.message');
      const win=root.querySelector('.win'),size=[card.offsetWidth,card.offsetHeight],wide=win.offsetWidth*(step*(keys.length-1)+w)/1080;
      win.style.setProperty('--sx',Math.max(1,Math.min(1.3,size[0]*1.5/wide)).toFixed(3));win.style.setProperty('--sy',(size[1]*1.13/win.offsetHeight).toFixed(3));
      const st=S={ang:180,vel:0,target:180,rx:0,ry:0,trx:0,try:0,opened:false,settled:false,born:reduced,at:-1e4,drag:null};
      const my=++loop;let last=performance.now();
      const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), wrap=d=>((d%360)+540)%360-180;
      function loosen(){if(scene.classList.contains('loose'))return;scene.classList.add('loose');msg.classList.remove('on');msg.style.opacity=0;cue(3200,.5,.035,true)}
      function open(to,delay){st.opened=true;loosen();later(delay,()=>{st.opened=true;st.target=to;cue(1250,.35,.05,true)})}
      function frame(now){
        if(my!==loop)return;
        const dt=Math.min(.032,Math.max(.001,(now-last)/1000));last=now;
        if(!(st.drag&&st.drag.moved&&!st.settled)){
          st.vel+=(72*(st.target-st.ang)-11.5*st.vel)*dt;st.ang+=st.vel*dt;
        }
        if(st.opened&&!st.settled&&!st.drag&&Math.abs(st.ang-st.target)<.7&&Math.abs(st.vel)<5){
          if(st.target===180){st.opened=false}
          else{st.settled=true;st.ang=st.target=0;st.vel=0;[138.59,349.23,415.3,523.25,622.25].forEach((f,i)=>later(i*45,()=>cue(f,i?2:2.6,i?.045:.08))); // D flat major nine, the chord the film opens on
            if(options.haptic&&navigator.vibrate){try{(window.__rawVibrate||navigator.vibrate.bind(navigator))(14)}catch(e){}}
            finish(false)}
        }
        const k=Math.min(1,dt*9);st.rx+=(st.trx-st.rx)*k;st.ry+=(st.try-st.ry)*k;
        const idle=reduced?0:(st.settled?1.6:3.2), sx=idle*Math.sin(now/1700), sy=idle*.6*Math.sin(now/2300+1);
        const total=st.ang+st.ry+sx, rad=total*Math.PI/180, c=Math.cos(rad), lift=Math.abs(Math.sin(st.ang*Math.PI/180));
        card.style.transform='translateY('+(-18*lift).toFixed(2)+'px) rotateX('+(st.rx+sy).toFixed(2)+'deg) rotateY('+total.toFixed(2)+'deg) scale('+(1+.05*lift).toFixed(4)+')';
        if(c>0&&!reduced)scene.classList.add('lit');front.style.visibility=c>0?'visible':'hidden';back.style.visibility=c>0?'hidden':'visible';
        const of=wrap(total), ob=wrap(total-180), tilt=(st.rx+sy)*1.5;
        fs.style.backgroundPosition=clamp(50-of*1.9-tilt,-20,120).toFixed(1)+'% 0';fs.style.opacity=clamp(.04+Math.abs(of)/70+Math.abs(st.rx)/55,0,.5).toFixed(3);
        bs.style.backgroundPosition=clamp(50-ob*1.9-tilt,-20,120).toFixed(1)+'% 0';bs.style.opacity=clamp(.06+Math.abs(ob)/70,0,.5).toFixed(3);
        holo.style.backgroundPosition=clamp(50+of*2.4+tilt*2,0,100).toFixed(1)+'% 0';holo.style.opacity=clamp((.03+Math.abs(of)/110+Math.abs(st.rx)/80)*(foil?1.6:1),0,foil?.42:.26).toFixed(3);
        fd.style.opacity=clamp(Math.abs(of)/90*.28,0,.3).toFixed(3);bd.style.opacity=clamp(Math.abs(ob)/90*.28,0,.3).toFixed(3);
        shadow.style.transform='translate('+(-9*lift).toFixed(1)+'px,'+(6*lift).toFixed(1)+'px) scaleX('+Math.max(.04,Math.abs(c)).toFixed(3)+')';
        shadow.style.opacity=clamp((now-st.at-450)/350,0,1).toFixed(3); // light throws no shadow, a card does
        if(!reduced)requestAnimationFrame(frame);
      }
      const lift=root.querySelector('.lift'),beam=root.querySelector('.beam');
      // the day's light opens up into the back of the card: the card starts as the light stands on the wall, narrow, and widens to both sides. A tap before the light has come to the middle opens it from where it is
      function birth(){if(st.born)return;st.born=true;st.at=performance.now();
        const a=beam.getBoundingClientRect(),b=stage.getBoundingClientRect(),cx=lift.offsetLeft+lift.offsetWidth/2,cy=lift.offsetTop+lift.offsetHeight/2;
        lift.style.setProperty('--from','translate('+(a.left+a.width/2-b.left-cx).toFixed(1)+'px,'+(a.top+a.height/2-b.top-cy).toFixed(1)+'px) skewY('+(scene.classList.contains('go')?0:-7.4)+'deg) scale('+(a.width/card.offsetWidth).toFixed(3)+','+(a.height/card.offsetHeight).toFixed(3)+')');
        lift.getBoundingClientRect();scene.classList.add('born');scene.classList.remove('saju');cue(174.61,1.8,.05);[[0,1500,.34],[190,3200,.4],[560,2100,.22]].forEach(([d,f,l])=>later(d,()=>cue(f,l,.035,true))); // paper that unfolds
        later(880,()=>msg.classList.add('on'));later(900,()=>root.querySelectorAll('.col,.cap').forEach(e=>e.remove()));later(1800,()=>{if(!st.opened&&!st.drag)open(0,200)})}
      stage.onpointerdown=e=>{if(e.target.closest('button'))return;if(!st.born){birth();return}const b=card.getBoundingClientRect();
        st.drag={x:e.clientX,y:e.clientY,a0:st.ang,moved:false,px:e.clientX,pt:performance.now(),cx:b.left+b.width/2,cy:b.top+b.height/2,w:b.width,h:b.height};
        try{stage.setPointerCapture(e.pointerId)}catch(_){}
        if(st.settled)tiltTo(e)};
      function tiltTo(e){const d=st.drag;st.try=clamp((e.clientX-d.cx)/d.w*26,-20,20);st.trx=clamp(-(e.clientY-d.cy)/d.h*22,-16,16)}
      stage.onpointermove=e=>{const d=st.drag;if(!d)return;
        if(st.settled){tiltTo(e);return}
        const dx=e.clientX-d.x;if(!d.moved&&Math.abs(dx)<7)return;
        if(!d.moved){d.moved=true;st.opened=true;loosen()}
        const now=performance.now(),a=clamp(d.a0+dx*.62,0,360);st.vel=(a-st.ang)/Math.max(.008,(now-d.pt)/1000);st.vel=clamp(st.vel,-900,900);d.pt=now;st.ang=a};
      stage.onpointerup=stage.onpointercancel=e=>{const d=st.drag;if(!d)return;st.drag=null;
        if(st.settled){st.trx=st.try=0;return}
        if(!d.moved){if(!st.opened||st.target===180)open(0,200);return}
        st.target=st.vel<-220||st.ang<115?0:st.vel>220||st.ang>245?360:180;
        if(st.target===360){st.ang-=360;st.target=0}};
      requestAnimationFrame(()=>requestAnimationFrame(()=>scene.classList.remove('enter')));
      if(reduced){finish(true);frame(performance.now());return}
      [349.23,415.3,523.25,622.25].slice(0,result.P&&result.P.hour?4:3).forEach((f,i)=>later(420+i*250,()=>cue(f,1.9,.05))); // F minor nine, a note for every pillar
      later(2150,()=>{if(st.born)return;scene.classList.add('pick');cue(783.99,1.8,.035)});
      later(2820,()=>{if(!st.born)scene.classList.add('go')});
      later(3300,birth);
      requestAnimationFrame(frame);
    }
    render();
    return control;
  }
  window.InyeonReveal={play,activateSound};
})();
