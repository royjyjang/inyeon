(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const colors = ['#8fd8a7','#f7a8c6','#ffe45f','#c8b6fa','#91c9f9'];
  // light behind the card once a foil card has turned over
  const RAINBOW='linear-gradient(115deg,#ff9fd0,#c9a6ff 14%,#8fc8ff 28%,#8ff2d8 42%,#fff08f 56%,#ffb99a 70%,#ff9fd0 84%,#c9a6ff)';
  const glow={peach:RAINBOW,ultra:RAINBOW,steel:'linear-gradient(135deg,#fff,#aab3bd 30%,#fff 50%,#98a2ad 72%,#fff)',gold:'linear-gradient(135deg,#fff3c4,#e2b64e 45%,#fff0bd 60%,#d9a63a)',double:'linear-gradient(135deg,#ffe6dc,#ee9f9b 45%,#ffe2d6 60%,#e39a86)'};
  const css=`
  :host{display:block;--paper:var(--p-pk,#f396aa);--ink:var(--p-on,#5b1020);font:15px AP,Pre,Rubik,Arial,sans-serif;color:var(--ink)}
  *{box-sizing:border-box}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;min-height:44px;padding:0 9px}
  button:focus-visible{outline:2px solid;outline-offset:2px}
  .scene{isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;height:100vh;height:100dvh;min-height:410px;background:var(--paper) var(--p-tile,url(img/ui/pink.webp)) 50% 0/400px 480px;padding:max(8px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom))}
  .row{display:flex;align-items:center;justify-content:space-between;width:min(100%,460px);margin:auto}
  .logo{display:flex;gap:8px;align-items:center;font:400 23px WM,serif;letter-spacing:.015em;cursor:pointer;text-shadow:var(--p-onp,none)}.logo svg{width:29px;height:29px;flex:none}.mk{display:inline-block;font:400 1em/.76 WM,serif;letter-spacing:.015em;white-space:nowrap;text-align:left}.mk span{display:block;font-size:.4em;letter-spacing:1.716em;margin:.66em -1.716em 0 .085em}
  .mini{font:700 10px Pre,Rubik,Arial;letter-spacing:.12em;text-transform:uppercase}
  .stage{position:relative;display:grid;place-items:center;perspective:900px;touch-action:none;-webkit-user-select:none;user-select:none}
  .wave{position:absolute;inset:0;background:radial-gradient(closest-side at 50% 46%,var(--tone),transparent);z-index:-1;opacity:0}
  .lift{position:relative;transition:opacity .7s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
  .enter .lift{opacity:0;transform:translateY(36px) scale(.94)}
  .shadow{position:absolute;left:7%;right:3%;bottom:-6.5%;height:10%;border-radius:50%;background:#4a0716;filter:blur(17px);opacity:.42}
  .card{width:min(75vw,320px,39vh);width:min(75vw,320px,39dvh);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .face{color:#3e2723;box-shadow:0 1px 0 #fff inset,0 0 0 1px #3e27231a!important;container-type:inline-size;position:absolute;inset:0;border-radius:18px;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:inset 0 0 0 1px #ffffff40,inset 0 -2px 3px #0000001f}
  .front{background:none;box-shadow:none!important}
  .back{transform:rotateY(180deg);background:var(--p-backc,#771327) var(--p-back,url(img/ui/back.webp)) 0 0/100% 100%;box-shadow:inset 0 1px 0 #ffffff38,inset 0 -1.5px 2px #2a000a66!important}
  .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,#fff0 30%,#fff5 46%,#fff9 50%,#fff5 54%,#fff0 70%);background-size:320% 100%;background-repeat:no-repeat}
  .holo{position:absolute;inset:0;pointer-events:none;opacity:.2;background:linear-gradient(115deg,#ffd9ea,#d9f1ff,#fff4c9,#e6dcff,#d9ffe9,#ffd9ea);background-size:420% 100%}
  .dim{position:absolute;inset:0;pointer-events:none;background:#3e2723;opacity:0}
  .thread{position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:#c23d2e;pointer-events:none}
  .thread path{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset .38s cubic-bezier(.5,0,.9,.4),opacity .3s .12s}
  .thread .bow{transition:transform .55s cubic-bezier(.5,0,1,.6),opacity .4s .12s;transform-box:fill-box;transform-origin:center}
  .loose .thread path{stroke-dashoffset:1;opacity:0}
  .loose .thread .bow{stroke-dashoffset:0;transform:translateY(120px) rotate(14deg);opacity:0}
  .burst{position:absolute;left:50%;top:46%;width:190vmin;height:190vmin;margin:-95vmin;z-index:-1;opacity:0;background:var(--glow);-webkit-mask:radial-gradient(closest-side,#000 30%,transparent),var(--ray) center/100% 100% no-repeat;-webkit-mask-composite:source-in;mask:radial-gradient(closest-side,#000 30%,transparent) intersect,var(--ray) center/100% 100% no-repeat}
  .open .burst{animation:burst 3.1s both} /* a flash, then gone: a pattern that stays behind the card makes the eyes swim */
  @keyframes burst{0%{opacity:0;transform:scale(.45);animation-timing-function:cubic-bezier(.2,.8,.2,1)}20%{opacity:.75}42%{opacity:.7;transform:none;animation-timing-function:ease-in}100%{opacity:0;transform:scale(1.05)}}
  .message{position:absolute;bottom:1%;text-align:center;font:400 clamp(24px,4vh,34px)/1 WM,'Times New Roman',serif;letter-spacing:-.015em;text-shadow:var(--p-onp,none);opacity:0;transition:opacity .5s}
  .message.hint{font:700 11.5px AP,Pre,Rubik,Arial;letter-spacing:.16em;text-transform:uppercase;bottom:3%;opacity:.85;transition:opacity .25s}
  .message small{display:block;margin-bottom:10px;font:700 11px/1 Pre,Rubik,Arial;letter-spacing:.2em;text-transform:uppercase}
  .message.on{opacity:1}
  .primary{position:relative;isolation:isolate;color:var(--p-btnt,#f0cd86);min-width:148px;min-height:50px;font:700 16px AP,Pre,Rubik,Arial;padding:0 24px;text-shadow:var(--p-btns,0 -.6px 0 rgba(40,0,8,.55))}
  .primary:before{content:'';position:absolute;inset:-3px -9px -10px -4px;z-index:-1;border:1px solid transparent;border-image:var(--p-btn,url(img/ui/btn.webp)) 0 141 0 120 fill/0 39px 0 33px stretch}
  .replay{font-weight:600}
  @media(max-height:710px){.card{width:min(68vw,34dvh)}.message{bottom:0;font-size:23px}}
  @media(max-height:520px){.message{display:none}.scene{padding-block:0}.card{width:34dvh}}
  .still .lift,.still .thread *{transition:none!important}
  .still .burst{display:none}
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
    const ray=getComputedStyle(host.querySelector('.pcA')).getPropertyValue('--ray');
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
      for(const [ratio,level] of [[1,1],[2.01,.23],[3.02,.08]]){
        const osc=audio.createOscillator(),mix=audio.createGain();
        osc.frequency.value=freq*ratio;mix.gain.value=level;
        osc.connect(mix).connect(envelope);osc.start(t);osc.stop(t+duration);
      }
    }
    const thread='<svg class="thread" viewBox="-160 -235 320 470" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.6"><path pathLength="1" d="M-162 22 L162 22"/><path pathLength="1" d="M0 -237 L0 237"/><path class="bow" pathLength="1" d="M0 22 C-22 -6 -46 2 -40 18 C-34 34 -12 30 0 22 C12 30 34 34 40 18 C46 2 22 -6 0 22 M0 22 C-6 40 -16 58 -26 70 M0 22 C6 40 16 58 26 70"/></svg>';
    const control={destroy,replay:render,skip:()=>{timers.forEach(clearTimeout);timers=[];finish(true)}};
    current=control;
    let S=null, loop=0;
    function finish(skip){
      const scene=root.querySelector('.scene');if(!scene)return;
      if(skip){scene.classList.add('still','loose');scene.classList.remove('enter');if(S){S.ang=S.target=0;S.vel=0;S.opened=S.settled=true}}
      scene.classList.add('open');host.classList.add('open');
      const m=root.querySelector('.message');m.classList.remove('hint');m.style.opacity='';m.innerHTML=(info?'<small>✦ '+info[0]+' · 1 in '+window.__ODDS(foil,result.P)+'</small>':'')+'There you are.';
      requestAnimationFrame(()=>m.classList.add('on'));
      root.querySelector('.primary').textContent='Keep my card';
      root.querySelector('.primary').onclick=()=>{destroy();options.onKeep?.(result)};
    }
    function render(){
      cancel();
      host.classList.remove('open');
      root.innerHTML=`<style>${css}</style><section class="scene enter" style="--ray:${ray.replace(/"/g,'&quot;')};--tone:${colors[index]};--glow:${glow[foil]||'none'}">
      <div class="wave"></div>
      <div class="row"><div class="logo">${window.__SEAL||""}<span class="mk">INYEON <span>SEOUL</span></span></div><button class="mini sound"></button></div>
      <div class="stage"><i class="burst"></i><div class="lift"><div class="shadow"></div><div class="card">
      <div class="face back"><i class="sheen"></i><i class="dim"></i></div>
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
      sound.onclick=()=>{muted=!muted||!activateSound();label();if(muted)quiet();else cue(660,.36,.075)};
      root.querySelector('.replay').onclick=render;
      root.querySelector('.primary').onclick=control.skip;
      const scene=root.querySelector('.scene'),stage=root.querySelector('.stage'),card=root.querySelector('.card'),
        front=root.querySelector('.front'),back=root.querySelector('.back'),shadow=root.querySelector('.shadow'),wave=root.querySelector('.wave'),
        fs=front.querySelector('.sheen'),bs=back.querySelector('.sheen'),holo=front.querySelector('.holo'),fd=front.querySelector('.dim'),bd=back.querySelector('.dim'),msg=root.querySelector('.message');
      const st=S={ang:180,vel:0,target:180,rx:0,ry:0,trx:0,try:0,opened:false,settled:false,drag:null};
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
          else{st.settled=true;st.ang=st.target=0;st.vel=0;cue(440,.9,.09);later(180,()=>cue(659.26,1.1,.07));
            if(options.haptic&&navigator.vibrate){try{(window.__rawVibrate||navigator.vibrate.bind(navigator))(14)}catch(e){}}
            finish(false)}
        }
        const k=Math.min(1,dt*9);st.rx+=(st.trx-st.rx)*k;st.ry+=(st.try-st.ry)*k;
        const idle=reduced?0:(st.settled?1.6:3.2), sx=idle*Math.sin(now/1700), sy=idle*.6*Math.sin(now/2300+1);
        const total=st.ang+st.ry+sx, rad=total*Math.PI/180, c=Math.cos(rad), lift=Math.abs(Math.sin(st.ang*Math.PI/180));
        card.style.transform='translateY('+(-18*lift).toFixed(2)+'px) rotateX('+(st.rx+sy).toFixed(2)+'deg) rotateY('+total.toFixed(2)+'deg) scale('+(1+.05*lift).toFixed(4)+')';
        front.style.visibility=c>0?'visible':'hidden';back.style.visibility=c>0?'hidden':'visible';
        const of=wrap(total), ob=wrap(total-180), tilt=(st.rx+sy)*1.5;
        fs.style.backgroundPosition=clamp(50-of*1.9-tilt,-20,120).toFixed(1)+'% 0';fs.style.opacity=clamp(.04+Math.abs(of)/70+Math.abs(st.rx)/55,0,.5).toFixed(3);
        bs.style.backgroundPosition=clamp(50-ob*1.9-tilt,-20,120).toFixed(1)+'% 0';bs.style.opacity=clamp(.06+Math.abs(ob)/70,0,.5).toFixed(3);
        holo.style.backgroundPosition=clamp(50+of*2.4+tilt*2,0,100).toFixed(1)+'% 0';holo.style.opacity=clamp((.03+Math.abs(of)/110+Math.abs(st.rx)/80)*(foil?1.6:1),0,foil?.42:.26).toFixed(3);
        fd.style.opacity=clamp(Math.abs(of)/90*.28,0,.3).toFixed(3);bd.style.opacity=clamp(Math.abs(ob)/90*.28,0,.3).toFixed(3);
        shadow.style.transform='translateY('+(10*lift).toFixed(1)+'px) scaleX('+(.32+.68*Math.abs(c)).toFixed(3)+') scaleY('+(1+.5*lift).toFixed(3)+')';
        shadow.style.opacity=(.3-.14*lift).toFixed(3);
        wave.style.opacity=(.5*(1+Math.cos(st.ang*Math.PI/180))/2).toFixed(3);
        if(!reduced)requestAnimationFrame(frame);
      }
      stage.onpointerdown=e=>{if(e.target.closest('button'))return;const b=card.getBoundingClientRect();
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
      requestAnimationFrame(()=>requestAnimationFrame(()=>{scene.classList.remove('enter');msg.classList.add('on')}));
      if(reduced){finish(true);frame(performance.now());return}
      later(150,()=>cue(3700,.6,.025,true));
      later(4200,()=>{if(!st.opened&&!st.drag)open(0,200)});
      requestAnimationFrame(frame);
    }
    render();
    return control;
  }
  window.InyeonReveal={play,activateSound};
})();
