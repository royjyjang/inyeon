(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const colors = ['#a9bfa2','#e2a498','#e0c58a','#cdc8c0','#9db2c6'];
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
  :host{display:block;--paper:#1b1816;--ink:#f5f1e6;font:15px Pre,Rubik,Arial,sans-serif;color:var(--ink)}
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
  .shadow{position:absolute;left:6%;right:6%;bottom:-8%;height:10%;border-radius:50%;background:#0a0408;filter:blur(16px);opacity:.55}
  .card{width:min(75vw,320px,39vh);width:min(75vw,320px,39dvh);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .face{color:#3e2723;container-type:inline-size;position:absolute;inset:0;border-radius:6%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:inset 0 0 0 1px #ffffff40,inset 0 -2px 3px #0000001f}
  .front{background:#f5f1e6}.front .grain{opacity:.4}.back{transform:rotateY(180deg);background:#f5f1e6;display:grid;place-items:center}
  .back:before{content:'';position:absolute;inset:4%;border:1px solid #cbbfab;border-radius:4cqw}
  .back .mini{position:absolute;bottom:10%;letter-spacing:.35em}
  .back .emb{width:30%;opacity:.2;filter:grayscale(1)}
  .grain{position:absolute;inset:0;pointer-events:none;opacity:.45;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .3 0 0 0 0 .2 0 0 0 0 .15 0 0 0 .16 0'/%3E%3C/filter%3E%3Crect width='180' height='180' filter='url(%23n)'/%3E%3C/svg%3E")}
  .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,#fff0 30%,#fff5 46%,#fff9 50%,#fff5 54%,#fff0 70%);background-size:320% 100%;background-repeat:no-repeat}
  .holo{position:absolute;inset:0;pointer-events:none;opacity:.2;background:linear-gradient(115deg,#ffd9ea,#d9f1ff,#fff4c9,#e6dcff,#d9ffe9,#ffd9ea);background-size:420% 100%}
  .dim{position:absolute;inset:0;pointer-events:none;background:#1a0a10;opacity:0}
  .thread{position:absolute;inset:0;width:100%;height:100%;overflow:visible;color:#c23d2e;pointer-events:none}
  .thread path{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset .38s cubic-bezier(.5,0,.9,.4),opacity .3s .12s}
  .thread .bow{transition:transform .55s cubic-bezier(.5,0,1,.6),opacity .4s .12s;transform-box:fill-box;transform-origin:center}
  .loose .thread path{stroke-dashoffset:1;opacity:0}
  .loose .thread .bow{stroke-dashoffset:0;transform:translateY(120px) rotate(14deg);opacity:0}
  .packback{position:absolute;left:-7%;right:-7%;top:0;bottom:-9%;border-radius:0 0 2.5% 2.5%;background:linear-gradient(#0b0908,#2a2420)}
  .pack{position:absolute;left:-7%;right:-7%;top:-9%;bottom:-9%;will-change:transform;container-type:inline-size;color:#3e2723}
  .foil{background:linear-gradient(112deg,#d9d3c6 0%,#f4f0e7 18%,#c9c2b3 34%,#f7f4ec 50%,#bfb7a7 66%,#efeadf 82%,#d2cbbd 100%);background-size:260% 100%;background-position:var(--fx,40%) 0}
  .foil:before{content:'';position:absolute;inset:0;background:linear-gradient(112deg,#ffd9ea,#d9f1ff,#fff4c9,#e6dcff,#d9ffe9,#ffd9ea);background-size:340% 100%;background-position:var(--hx,30%) 0;opacity:.34;pointer-events:none}
  .foil:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#fff0 0 9cqw,#ffffff38 10cqw,#0000000d 11cqw,#fff0 13cqw);pointer-events:none}
  .body{position:absolute;inset:0;border-radius:1.2% 1.2% 2.5% 2.5%;box-shadow:inset 0 0 0 1px #ffffff66}
  .crimp{position:absolute;left:0;right:0;height:5.4cqw;background:repeating-linear-gradient(90deg,#00000024 0 .5cqw,#ffffff55 .5cqw 1cqw,#fff0 1cqw 1.6cqw);z-index:1}
  .body .crimp{bottom:0}.strip .crimp{top:0}
  .guide{position:absolute;left:5%;right:5%;top:13.2%;border-top:1px dashed #3e272366;font:600 2.3cqw Pre,Rubik,Arial;letter-spacing:.24em;text-transform:uppercase;z-index:1}
  .guide span{position:absolute;right:0;top:1.2cqw;opacity:.6}.guide span:after{content:' ›'}
  .print{position:absolute;left:0;right:0;top:36%;display:grid;justify-items:center;gap:2.4cqw;z-index:1}
  .print svg{width:15cqw;height:15cqw;filter:drop-shadow(0 .4cqw .5cqw #0003)}
  .print b{font:400 15cqw/1 Instr,'Times New Roman',serif;letter-spacing:-.045em}
  .print em{font:600 2.5cqw Pre,Rubik,Arial;font-style:normal;letter-spacing:.3em;text-transform:uppercase;opacity:.75}
  .pfoot{position:absolute;left:7%;right:7%;bottom:8.5%;display:flex;justify-content:space-between;font:600 2.3cqw Pre,Rubik,Arial;letter-spacing:.24em;text-transform:uppercase;border-top:1px solid #3e272344;padding-top:2.4cqw;z-index:1}
  .strip{position:absolute;left:0;right:0;top:0;height:11.3%;border-radius:1.2% 1.2% 0 0;box-shadow:inset 0 0 0 1px #ffffff66;will-change:transform,clip-path}
  .peel{filter:drop-shadow(0 3px 5px #0006)}
  .gone .pack,.gone .packback{display:none}
  .win{position:absolute;left:19.5%;right:19.5%;top:13.4%;height:48.7%;border-radius:30.5cqw 30.5cqw 1.4cqw 1.4cqw;overflow:hidden;background:var(--tone);background:linear-gradient(color-mix(in srgb,var(--tone) 65%,#f5f1e6),color-mix(in srgb,var(--tone) 90%,#f5f1e6))}
  .portrait{position:absolute;left:-6%;width:112%;top:16%;animation:rise 5s ease-in-out infinite}
  .portrait svg{width:100%;height:auto;display:block;overflow:visible}
  @keyframes rise{50%{translate:0 -1.5%}}
  .eyes{transform-origin:0 var(--eyeline)}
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
      if(skip){scene.classList.add('still');scene.classList.remove('enter');if(S){S.phase='settled';S.cy=S.cv=0}}
      scene.classList.add('gone');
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
      <div class="stage"><div class="lift"><div class="shadow"></div><div class="packback"></div><div class="card">

      <div class="face front">
      <div class="meta"><svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="10" fill="#c8402f"/><text x="50" y="46" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">연</text></svg><span>No. ${String(number).padStart(3,'0')} / 060</span></div>
      <div class="win"><div class="portrait">${drawing}</div></div>
      <div class="title"><span>${stems[stem]}</span><i>${animals[animal]}</i></div>
      <div class="ko" lang="ko">${korean[stem]+hangul[animal]}</div>
      <div class="foot"><span>INYEON</span><span>${stem%2?'Yin':'Yang'} ${element}</span></div><i class="grain"></i><i class="holo"></i><i class="sheen"></i><i class="dim"></i></div></div><div class="pack"><div class="body foil" style="clip-path:polygon(0% 100%,0% 10.5%,3.8% 11.5%,7.7% 10.1%,11.5% 11.7%,15.4% 10.0%,19.2% 11.6%,23.1% 10.2%,26.9% 11.3%,30.8% 10.3%,34.6% 11.3%,38.5% 10.3%,42.3% 11.3%,46.2% 10.0%,50.0% 11.5%,53.8% 10.5%,57.7% 11.3%,61.5% 10.1%,65.4% 11.7%,69.2% 10.6%,73.1% 11.7%,76.9% 10.2%,80.8% 11.9%,84.6% 10.0%,88.5% 11.9%,92.3% 10.2%,96.2% 11.4%,100% 10.5%,100% 100%);-webkit-clip-path:polygon(0% 100%,0% 10.5%,3.8% 11.5%,7.7% 10.1%,11.5% 11.7%,15.4% 10.0%,19.2% 11.6%,23.1% 10.2%,26.9% 11.3%,30.8% 10.3%,34.6% 11.3%,38.5% 10.3%,42.3% 11.3%,46.2% 10.0%,50.0% 11.5%,53.8% 10.5%,57.7% 11.3%,61.5% 10.1%,65.4% 11.7%,69.2% 10.6%,73.1% 11.7%,76.9% 10.2%,80.8% 11.9%,84.6% 10.0%,88.5% 11.9%,92.3% 10.2%,96.2% 11.4%,100% 10.5%,100% 100%)"><div class="guide"><span>Tear here</span></div><div class="print"><svg viewBox="0 0 100 100"><rect x="6" y="6" width="88" height="88" rx="10" fill="#c8402f"/><text x="50" y="46" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#f5f1e6">연</text></svg><b>INYEON</b><em>Korean Birth Type</em></div><div class="pfoot"><span>1 card</span><span>60 types</span></div><i class="crimp"></i><i class="grain"></i></div><div class="strip rest foil"><i class="crimp"></i></div><div class="strip peel foil"><i class="crimp"></i></div></div></div>
      <div class="message hint" aria-live="polite">Swipe to tear open →</div></div>
      <div><div class="row"><button class="replay">↻ &nbsp; Replay</button><button class="primary">Skip</button></div>
      ${options.demo?'<div class="options">'+elements.map((e,i)=>'<button aria-pressed="'+(i===index)+'">'+e+'</button>').join('')+'</div>':''}</div></section>`;
      const svg=root.querySelector('.portrait svg');
      svg.setAttribute('viewBox','-130 -140 260 240');
      const stars=[...svg.children].filter(n=>n.localName==='g'&&n.getAttribute('fill')==='#fff'&&n.children.length===2).pop();if(stars)stars.remove();
      const soft={'#ffb3c8':'#eabfb6','#ffc6d6':'#eabfb6','#ff8fab':'#e6b0a6','#fff':'#f8f4ea','#ffffff':'#f8f4ea','#fff4ea':'#f8f4ea','#d1ba4d':deep[index],'#76a4cc':deep[index]};
      svg.querySelectorAll('*').forEach(n=>{
        const f=(n.getAttribute('fill')||'').toLowerCase(),s=(n.getAttribute('stroke')||'').toLowerCase(),w=parseFloat(n.getAttribute('stroke-width'));
        if(f==='#1d1a2b')n.setAttribute('fill','#3e2723');else if(f===oldTone[index])n.setAttribute('fill',colors[index]);else if(soft[f])n.setAttribute('fill',soft[f]);
        if(s==='#1d1a2b')n.setAttribute('stroke','#3e2723');
        if(w)n.setAttribute('stroke-width',Math.max(1.2,w*.5).toFixed(2));
      });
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
      const scene=root.querySelector('.scene'),stage=root.querySelector('.stage'),card=root.querySelector('.card'),lift=root.querySelector('.lift'),
        front=root.querySelector('.front'),shadow=root.querySelector('.shadow'),wave=root.querySelector('.wave'),pack=root.querySelector('.pack'),packback=root.querySelector('.packback'),
        rest=root.querySelector('.rest'),peel=root.querySelector('.peel'),
        fs=front.querySelector('.sheen'),holo=front.querySelector('.holo'),fd=front.querySelector('.dim'),msg=root.querySelector('.message');
      const st=S={phase:'pack',p:0,auto:false,cy:0,cv:0,ct:0,py:0,pv:0,fall:false,rx:0,ry:0,trx:0,try:0,drag:null,fx:0,fy:0,fr:0,fvx:0,fvy:0,fvr:0,fling:false,lastTick:0};
      const my=++loop;let last=performance.now();
      const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
      const H=()=>card.offsetHeight||440;
      function buzz(ms){if(options.haptic&&navigator.vibrate){try{(window.__rawVibrate||navigator.vibrate.bind(navigator))(ms)}catch(e){}}}
      function torn(){
        if(st.phase!=='pack')return;st.phase='out';st.p=1;msg.classList.remove('on');msg.style.opacity=0;
        st.fling=true;st.fvx=170;st.fvy=-460;st.fvr=210;cue(1900,.22,.06,true);buzz(10);
        later(140,()=>{st.ct=-.34*H();cue(880,.3,.035)});
        later(640,()=>{st.fall=true;st.ct=0;cue(1250,.35,.05,true)});
      }
      function frame(now){
        if(my!==loop)return;
        const dt=Math.min(.032,Math.max(.001,(now-last)/1000));last=now;
        const idle=reduced?0:1, sx=Math.sin(now/1700), sy=Math.sin(now/2300+1);
        if(st.phase==='pack'){
          if(st.auto){st.p=Math.min(1,st.p+dt/.42)}
          else if(!st.drag&&st.p>0){st.p=Math.max(0,st.p-dt*2.2)}
          if(st.p-st.lastTick>.07){st.lastTick=st.p;cue(2200+Math.random()*1500,.07,.035,true)}
          if(st.p<st.lastTick-.07)st.lastTick=st.p;
          if(st.p>=1)torn();
        }
        const settled=st.phase==='settled';
        if(!settled){
          // tear strip
          const pc=(st.p*100).toFixed(2);
          if(!st.fling){
            rest.style.clipPath=rest.style.webkitClipPath='inset(0 0 0 '+pc+'%)';
            peel.style.clipPath=peel.style.webkitClipPath='inset(-40% '+(100-st.p*100).toFixed(2)+'% -40% -5%)';
            peel.style.transformOrigin=pc+'% 100%';
            peel.style.transform='rotate('+((st.p>0?7:0)+st.p*20).toFixed(2)+'deg)';
          }else{
            rest.style.display='none';
            st.fvy+=1500*dt;st.fx+=st.fvx*dt;st.fy+=st.fvy*dt;st.fr+=st.fvr*dt;
            peel.style.clipPath=peel.style.webkitClipPath='none';peel.style.transformOrigin='100% 100%';
            peel.style.transform='translate('+st.fx.toFixed(1)+'px,'+st.fy.toFixed(1)+'px) rotate('+(27+st.fr).toFixed(1)+'deg)';
            peel.style.opacity=clamp(1-st.fy/420,0,1).toFixed(2);
          }
          // pack: gentle sway, then falls away
          if(st.fall){st.pv+=2600*dt;st.py+=st.pv*dt}
          const pr=st.fall?clamp(st.py/60,0,7):0;
          const packT='translateY('+st.py.toFixed(1)+'px) rotate('+(idle*sx*.7+pr).toFixed(2)+'deg)';
          pack.style.transform=packT;packback.style.transform=packT;
          const po=clamp(1-(st.py-H()*.35)/(H()*.5),0,1).toFixed(2);pack.style.opacity=po;packback.style.opacity=po;
          pack.style.setProperty('--fx',(40+sx*10+st.p*18).toFixed(1)+'%');pack.style.setProperty('--hx',(30+sy*14+st.p*25).toFixed(1)+'%');
          // card rises on a spring
          st.cv+=(95*(st.ct-st.cy)-13*st.cv)*dt;st.cy+=st.cv*dt;
          if(st.phase==='out'&&st.fall&&Math.abs(st.cy)<.6&&Math.abs(st.cv)<6&&st.py>H()*.9){
            st.phase='settled';st.cy=st.cv=0;cue(440,.9,.09);later(180,()=>cue(659.26,1.1,.07));buzz(14);finish(false);
          }
        }
        const k=Math.min(1,dt*9);st.rx+=(st.trx-st.rx)*k;st.ry+=(st.try-st.ry)*k;
        const out=st.phase==='pack'?0:clamp(-st.cy/(.34*H()),0,1), free=settled?1:(st.fall?clamp(st.py/(H()*.6),0,1):0);
        const total=st.ry+idle*sx*(settled?1.6:.7*(1-free)+1.6*free), tx=st.rx+idle*sy*(settled?1:free);
        card.style.transform='translateY('+st.cy.toFixed(2)+'px) rotateX('+tx.toFixed(2)+'deg) rotateY('+total.toFixed(2)+'deg) scale('+(.965+.035*(settled?1:free)).toFixed(4)+')';
        const tilt=tx*1.5;
        fs.style.backgroundPosition=clamp(50-total*1.9-tilt-(1-free)*60*(settled?0:1),-20,120).toFixed(1)+'% 0';fs.style.opacity=clamp(.04+Math.abs(total)/70+Math.abs(st.rx)/55+(settled?0:.35*Math.sin(free*Math.PI)),0,.55).toFixed(3);
        holo.style.backgroundPosition=clamp(50+total*2.4+tilt*2,0,100).toFixed(1)+'% 0';holo.style.opacity=clamp(.03+Math.abs(total)/110+Math.abs(st.rx)/80,0,.26).toFixed(3);
        fd.style.opacity=clamp(Math.abs(total)/90*.45,0,.5).toFixed(3);
        shadow.style.opacity=(.5+.05*free).toFixed(3);
        wave.style.opacity=(.34*(settled?1:free)).toFixed(3);
        if(!reduced)requestAnimationFrame(frame);
      }
      stage.onpointerdown=e=>{if(e.target.closest('button'))return;const b=card.getBoundingClientRect();
        st.drag={x:e.clientX,y:e.clientY,moved:false,p0:st.p,cx:b.left+b.width/2,cy:b.top+b.height/2,w:b.width,h:b.height};
        try{stage.setPointerCapture(e.pointerId)}catch(_){}
        if(st.phase==='settled')tiltTo(e)};
      function tiltTo(e){const d=st.drag;st.try=clamp((e.clientX-d.cx)/d.w*26,-20,20);st.trx=clamp(-(e.clientY-d.cy)/d.h*22,-16,16)}
      stage.onpointermove=e=>{const d=st.drag;if(!d)return;
        if(st.phase==='settled'){tiltTo(e);return}
        if(st.phase!=='pack'||st.auto)return;
        const dx=e.clientX-d.x;if(!d.moved&&Math.abs(dx)<6)return;
        if(!d.moved){d.moved=true;msg.classList.remove('on');msg.style.opacity=0}
        st.p=clamp(Math.max(st.p,d.p0+dx/(d.w*.95)),0,1)};
      stage.onpointerup=stage.onpointercancel=e=>{const d=st.drag;if(!d)return;st.drag=null;
        if(st.phase==='settled'){st.trx=st.try=0;return}
        if(st.phase!=='pack')return;
        if(!d.moved||st.p>.5){st.auto=true;msg.classList.remove('on');msg.style.opacity=0}
        else{msg.style.opacity='';msg.classList.add('on')}};
      requestAnimationFrame(()=>requestAnimationFrame(()=>{scene.classList.remove('enter');msg.classList.add('on')}));
      if(reduced){finish(true);frame(performance.now());return}
      later(150,()=>cue(3700,.6,.025,true));
      later(5200,()=>{if(st.phase==='pack'&&!st.drag&&st.p===0){st.auto=true;msg.classList.remove('on');msg.style.opacity=0}});
      requestAnimationFrame(frame);
    }
    render();
    return control;
  }
  window.InyeonReveal={play,activateSound};
})();
