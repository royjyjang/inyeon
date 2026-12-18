(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const colors = ['#8fd8a7','#f7a8c6','#ffe45f','#c8b6fa','#91c9f9'];
  const oldTone = ['#8fd8a7','#f7a8c6','#ffe45f','#c8b6fa','#91c9f9'], deep=['#8ba083','#c4877c','#c2a66c','#aea9a1','#7f95aa'];
  const stems = ['Great Tree','Climbing Vine','Sun','Candle','Mountain','Garden','Sword','Jewel','Ocean','Rain'];
  const korean = ['큰나무','덩굴','태양','촛불','산','정원','칼','보석','바다','비'];
  const animals = 'Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig'.split(' ');
  const hangul = '쥐 소 호랑이 토끼 용 뱀 말 양 원숭이 닭 개 돼지'.split(' ');
  const mark = '<svg viewBox="-20 -20 40 40" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4">'+
    [0,45,90,135].map(angle=>'<ellipse rx="6.4" ry="18" transform="rotate('+angle+')"/>').join('')+'</svg>';
  const lace = [150,128,106].map((v,i)=>'<circle r="'+v+'" stroke-width="'+(i?0.7:1.1)+'"/>').join('')+'<circle r="84" stroke-dasharray="1 5" stroke-width="1.4"/>';
  // Draw each loop of the INYEON mark in sequence.
  const points=[];
  for(let loop=0;loop<4;loop++){
    const angle=loop*Math.PI/4;
    for(let i=0;i<=120;i++){
      const t=i*Math.PI/60, x=28*Math.sin(t), y=-79*Math.cos(t);
      const px=x*Math.cos(angle)-y*Math.sin(angle), py=y*Math.cos(angle)+x*Math.sin(angle);
      points.push((i===0?' M':' L')+px.toFixed(2)+' '+py.toFixed(2));
    }
  }
  const css=`
  :host{display:block;--paper:#efe9df;--ink:#3e2723;font:15px Pre,Rubik,Arial,sans-serif;color:var(--ink)}
  *{box-sizing:border-box}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;min-height:44px;padding:0 9px}
  button:focus-visible{outline:2px solid;outline-offset:2px}
  .scene{isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;height:100vh;height:100dvh;min-height:410px;background:var(--paper);padding:max(8px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom))}
  .row{display:flex;align-items:center;justify-content:space-between;width:min(100%,460px);margin:auto}
  .logo{display:flex;gap:5px;align-items:center;font:900 21px Pre,Arial;letter-spacing:-1.4px}
  .mini{font:700 10px Pre,Rubik,Arial;letter-spacing:.12em;text-transform:uppercase}
  .stage{position:relative;display:grid;place-items:center;perspective:900px;touch-action:none;-webkit-user-select:none;user-select:none}
  .wave{position:absolute;inset:0;background:radial-gradient(closest-side at 50% 46%,var(--tone),transparent);z-index:-1;opacity:0}
  .lift{position:relative;transition:opacity .7s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
  .enter .lift{opacity:0;transform:translateY(36px) scale(.94)}
  .shadow{position:absolute;left:8%;right:8%;bottom:-6%;height:9%;border-radius:50%;background:#3e2723;filter:blur(18px);opacity:.3}
  .card{width:min(75vw,320px,39vh);width:min(75vw,320px,39dvh);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .face{color:#3e2723;box-shadow:0 1px 0 #fff inset,0 0 0 1px #3e27231a!important;container-type:inline-size;position:absolute;inset:0;border-radius:6%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:inset 0 0 0 1px #ffffff40,inset 0 -2px 3px #0000001f}
  .front{background:var(--tone)}.front .grain{opacity:.4}.back{transform:rotateY(180deg);background:#fffdf9;display:grid;place-items:center}
  .back:before{content:'';position:absolute;inset:4%;border:1px solid #cbbfab;border-radius:4cqw}
  .back .mini{position:absolute;bottom:10%;letter-spacing:.35em}
  .back .emb{width:30%;opacity:.2;filter:grayscale(1)}
  .grain{position:absolute;inset:0;pointer-events:none;opacity:.45;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .15 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
  .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,#fff0 30%,#fff5 46%,#fff9 50%,#fff5 54%,#fff0 70%);background-size:320% 100%;background-repeat:no-repeat}
  .holo{position:absolute;inset:0;pointer-events:none;opacity:.2;background:linear-gradient(115deg,#ffd9ea,#d9f1ff,#fff4c9,#e6dcff,#d9ffe9,#ffd9ea);background-size:420% 100%}
  .dim{position:absolute;inset:0;pointer-events:none;background:#3e2723;opacity:0}
  .thread{position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:#c23d2e;pointer-events:none}
  .thread path{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset .38s cubic-bezier(.5,0,.9,.4),opacity .3s .12s}
  .thread .bow{transition:transform .55s cubic-bezier(.5,0,1,.6),opacity .4s .12s;transform-box:fill-box;transform-origin:center}
  .loose .thread path{stroke-dashoffset:1;opacity:0}
  .loose .thread .bow{stroke-dashoffset:0;transform:translateY(120px) rotate(14deg);opacity:0}
  .win{position:absolute;left:19.5%;right:19.5%;top:13.4%;height:48.7%;border-radius:30.5cqw 30.5cqw 1.4cqw 1.4cqw;overflow:hidden;background:var(--tone);background:linear-gradient(color-mix(in srgb,var(--tone) 22%,#fff),color-mix(in srgb,var(--tone) 42%,#fff));box-shadow:inset 0 0 0 1px #3e27231f}
  .win:before{content:'';position:absolute;inset:-40%;background:url("data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-opacity%3D%27.55%27%20d%3D%27M0%200L399%20-26L399%2026ZM0%200L392%2078L379%20129ZM0%200L359%20177L333%20222ZM0%200L301%20264L264%20301ZM0%200L222%20333L177%20359ZM0%200L129%20379L78%20392ZM0%200L26%20399L-26%20399ZM0%200L-78%20392L-129%20379ZM0%200L-177%20359L-222%20333ZM0%200L-264%20301L-301%20264ZM0%200L-333%20222L-359%20177ZM0%200L-379%20129L-392%2078ZM0%200L-399%2026L-399%20-26ZM0%200L-392%20-78L-379%20-129ZM0%200L-359%20-177L-333%20-222ZM0%200L-301%20-264L-264%20-301ZM0%200L-222%20-333L-177%20-359ZM0%200L-129%20-379L-78%20-392ZM0%200L-26%20-399L26%20-399ZM0%200L78%20-392L129%20-379ZM0%200L177%20-359L222%20-333ZM0%200L264%20-301L301%20-264ZM0%200L333%20-222L359%20-177ZM0%200L379%20-129L392%20-78Z%27/%3E%3C/svg%3E") center/100% 100% no-repeat}
  .open .win:before{animation:spin 40s linear infinite}@keyframes spin{to{transform:rotate(360deg)}}
  .portrait{z-index:1;position:absolute;left:-6%;width:112%;top:16%;animation:rise 5s ease-in-out infinite}
  .portrait svg{width:100%;height:auto;display:block;overflow:visible}
  @keyframes rise{50%{translate:0 -1.5%}}
  .eyes{transform-origin:0 var(--eyeline)}
  .open .portrait{animation:hello .9s .15s cubic-bezier(.3,1.6,.5,1),rise 5s 1.2s ease-in-out infinite}
  @keyframes hello{0%{transform:translateY(0)}35%{transform:translateY(-5%) rotate(-3deg)}65%{transform:translateY(0) rotate(2deg)}100%{transform:none}}
  .open .eyes{animation:blink .22s .45s ease-in-out,blink .22s 3.4s ease-in-out}
  @keyframes blink{48%,56%{transform:scaleY(.09)}}
  .meta,.foot{position:absolute;left:7.2%;right:7.2%;display:flex;align-items:center;justify-content:space-between;font:600 2.7cqw Pre,Rubik,Arial;letter-spacing:.2em;text-transform:uppercase}
  .meta{top:4.4%}.meta svg{width:6.4cqw;height:6.4cqw}
  .foot{bottom:4.4%;border-top:1px solid #3e272355;padding-top:3cqw}
  .title{position:absolute;top:65.5%;height:13%;line-height:1;display:flex;align-items:center;justify-content:center;gap:.22em;width:100%;font:var(--size)/1 Instr,'Times New Roman',serif;letter-spacing:-.04em;white-space:nowrap}
  .ko{position:absolute;top:79.6%;width:100%;text-align:center;font:400 3.6cqw Pre,PKR,sans-serif;letter-spacing:.5em;text-indent:.5em;opacity:.75}
  .message{position:absolute;bottom:1%;text-align:center;font:italic clamp(24px,4vh,36px)/1 Instr,'Times New Roman',serif;letter-spacing:-.04em;opacity:0;transition:opacity .5s}
  .message.hint{font:700 11px Pre,Rubik,Arial;letter-spacing:.2em;text-transform:uppercase;bottom:3%;opacity:.6;transition:opacity .25s}
  .message.on{opacity:1}
  .primary{background:var(--ink);color:var(--paper);border-radius:40px;min-width:130px;font-weight:bold;padding:0 22px}
  .options{display:flex;justify-content:center;gap:4px;margin:6px auto 0}
  .options button{font-size:12px;padding:0 7px}.options button[aria-pressed=true]{font-weight:bold;text-decoration:underline;text-underline-offset:5px}
  @media(max-height:710px){.card{width:min(68vw,34dvh)}.message{bottom:0;font-size:23px}.options{margin:0}}
  @media(max-height:520px){.message{display:none}.scene{padding-block:0}.card{width:34dvh}}
  .still .lift,.still .thread *{transition:none!important}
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
    const stem=(number-1)%10, animal=(number-1)%12, index=Math.floor(stem/2);
    const element=elements[index], artist=options.draw||window.__CHARF;
    const drawing=artist(element,animal,false);
    const english=stems[stem]+' '+animals[animal];
    current?.destroy();
    const root=host.shadowRoot||host.attachShadow({mode:'open'});
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let muted=!options.sound||!activateSound(), timers=[], gain;
    const later=(ms,fn)=>timers.push(setTimeout(fn,ms));
    function quiet(){
      if(gain){gain.disconnect();gain=null}
    }
    function cancel(){timers.forEach(clearTimeout);timers=[];quiet();loop++}
    function destroy(){cancel();root.replaceChildren();if(current===control)current=null}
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
      scene.classList.add('open');
      const m=root.querySelector('.message');m.classList.remove('hint');m.style.opacity='';m.textContent='There you are.';
      requestAnimationFrame(()=>m.classList.add('on'));
      root.querySelector('.primary').textContent=options.demo?'Next card →':'Keep my card';
      root.querySelector('.primary').onclick=()=>{
        if(options.demo)options.onSelect(number%60+1);
        else{destroy();options.onKeep?.(result)}
      };
    }
    function render(){
      cancel();
      const size=Math.min(16.5,205/english.length);
      root.innerHTML=`<style>${css}</style><section class="scene enter" style="--tone:${colors[index]};--size:${size}cqw">
      <div class="wave"></div>
      <div class="row"><div class="logo"><svg viewBox="0 0 100 100" width="24" height="24"><rect x="6" y="6" width="88" height="88" rx="12" fill="#c8402f"/><rect x="13" y="13" width="74" height="74" rx="6" fill="none" stroke="#fff" stroke-width="2.4"/><text x="50" y="47" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">연</text></svg>INYEON</div><button class="mini sound"></button></div>
      <div class="stage"><div class="lift"><div class="shadow"></div><div class="card">
      <div class="face back"><img class="emb" src="img/seal19.png" alt=""><span class="mini">INYEON</span><i class="grain"></i><i class="sheen"></i><i class="dim"></i></div>
      <div class="face front">
      <div class="meta"><svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="10" fill="#c8402f"/><text x="50" y="46" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">연</text></svg><span>No. ${String(number).padStart(3,'0')} / 060</span></div>
      <div class="win"><div class="portrait">${drawing}</div></div>
      <div class="title"><span>${stems[stem]}</span><i>${animals[animal]}</i></div>
      <div class="ko" lang="ko">${korean[stem]+hangul[animal]}</div>
      <div class="foot"><span>INYEON</span><span>${stem%2?'Yin':'Yang'} ${element}</span></div><i class="grain"></i><i class="holo"></i><i class="sheen"></i><i class="dim"></i></div></div></div>
      <div class="message hint" aria-live="polite">Tap to turn</div></div>
      <div><div class="row"><button class="replay">↻ &nbsp; Replay</button><button class="primary">Skip</button></div>
      ${options.demo?'<div class="options">'+elements.map((e,i)=>'<button aria-pressed="'+(i===index)+'">'+e+'</button>').join('')+'</div>':''}</div></section>`;
      const svg=root.querySelector('.portrait svg');
      svg.setAttribute('viewBox','-130 -140 260 240');

      const eyes=[...svg.children].filter(node=>['ellipse','circle'].includes(node.localName)&&Math.abs(+node.getAttribute('cx'))>=28&&Math.abs(+node.getAttribute('cx'))<=43&&+node.getAttribute('cy')>=10&&+node.getAttribute('cy')<=36);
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
      root.querySelectorAll('.options button').forEach((btn,i)=>btn.onclick=()=>options.onSelect([51,4,26,18,29][i]));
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
        holo.style.backgroundPosition=clamp(50+of*2.4+tilt*2,0,100).toFixed(1)+'% 0';holo.style.opacity=clamp(.03+Math.abs(of)/110+Math.abs(st.rx)/80,0,.26).toFixed(3);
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
