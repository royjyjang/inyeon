(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const colors = ['#8fd8a7','#f7a8c6','#ffe45f','#c8b6fa','#91c9f9'];
  const stems = ['Great Tree','Climbing Vine','Sun','Candle','Mountain','Garden','Sword','Jewel','Ocean','Rain'];
  const korean = ['큰나무','덩굴','태양','촛불','산','정원','칼','보석','바다','비'];
  const animals = 'Rat Ox Tiger Rabbit Dragon Snake Horse Goat Monkey Rooster Dog Pig'.split(' ');
  const hangul = '쥐 소 호랑이 토끼 용 뱀 말 양 원숭이 닭 개 돼지'.split(' ');
  const mark = '<svg viewBox="-20 -20 40 40" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.4">'+
    [0,45,90,135].map(angle=>'<ellipse rx="6.4" ry="18" transform="rotate('+angle+')"/>').join('')+'</svg>';
  const lace = Array.from({length:36},(_,i)=>{
    const step=i%9-4;
    return '<ellipse rx="'+(67+step*1.55)+'" ry="'+(166-step*1.4)+'" transform="rotate('+(Math.floor(i/9)*45+step*2.25)+')"/>';
  }).join('');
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
  :host{display:block;--paper:#faf7ed;--ink:#171610;font:15px Pre,Rubik,Arial,sans-serif;color:var(--ink)}
  *{box-sizing:border-box}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;min-height:44px;padding:0 9px}
  button:focus-visible{outline:2px solid;outline-offset:2px}
  .scene{isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;height:100vh;height:100dvh;min-height:410px;background:var(--paper);padding:max(8px,env(safe-area-inset-top)) 16px max(12px,env(safe-area-inset-bottom))}
  .row{display:flex;align-items:center;justify-content:space-between;width:min(100%,460px);margin:auto}
  .logo{display:flex;gap:5px;align-items:center;font:900 21px Pre,Arial;letter-spacing:-1.4px}
  .mini{font:700 10px Pre,Rubik,Arial;letter-spacing:.12em;text-transform:uppercase}
  .stage{position:relative;display:grid;place-items:center;perspective:1100px}
  .wave{position:absolute;inset:0;background:var(--tone);z-index:-1;clip-path:circle(0 at 50% 47%);animation:bloom 1.5s 2.33s ease-out forwards}
  @keyframes bloom{0%{clip-path:circle(0 at 50% 47%);opacity:1}62%{clip-path:circle(80% at 50% 47%);opacity:.88}100%{clip-path:circle(100%);opacity:.14}}
  .card{width:min(75vw,320px,39vh);width:min(75vw,320px,39dvh);aspect-ratio:.69;position:relative;transform-style:preserve-3d;transform:rotate(-4deg);animation:turn 3.34s linear both}
  @keyframes turn{
    0%,45%{transform:translateY(6px) rotateY(-180deg) scale(.84)}
    56%{transform:translateY(6px) rotateY(-180deg) scale(.92);animation-timing-function:ease-in-out}
    65%{transform:translateY(-10px) rotateZ(4deg) rotateY(-180deg) scale(.98);animation-timing-function:cubic-bezier(.56,.01,.21,1)}
    90%{transform:translateY(-4px) rotateZ(-6deg) rotateY(8deg) scale(1.035);animation-timing-function:ease-out}
    100%{transform:rotate(-4deg)}}
  .face{container-type:inline-size;position:absolute;inset:0;border-radius:6%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:0 14px 32px -15px #35221648}
  .back{animation:paper 1.84s both;transform:rotateY(180deg);background:#f7f1e2;border:1px solid #c7bfad;display:grid;place-items:center}
  @keyframes paper{0%,80%{opacity:0}100%{opacity:1}}
  .back:before{content:'';position:absolute;inset:4%;border:1px solid #cbbfab;border-radius:4cqw}
  .back .mini{position:absolute;bottom:10%;letter-spacing:.35em}
  .thread{position:absolute;width:100%;height:100%;overflow:visible;color:#c23d2e;pointer-events:none;animation:gather 1.9s both}
  @keyframes gather{0%,71%{transform:scale(1.48)}100%{transform:translateY(6px) scale(.52)}}
  .thread path{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.24s .21s ease-in-out forwards}
  .thread .lead{animation:draw .52s ease-out forwards,release .65s .86s ease-in forwards}
  @keyframes draw{to{stroke-dashoffset:0}}@keyframes release{from{stroke-dashoffset:0}to{stroke-dashoffset:-1}}
  .back .thread{animation:stay .01s 1.9s both}
  @keyframes stay{from{opacity:0;transform:scale(.565)}to{opacity:1;transform:scale(.565)}}
  .stage>.thread{width:min(75vw,320px,39dvh);height:auto;aspect-ratio:320/470;animation:gather 1.9s both,hide .05s 1.90s forwards}
  @keyframes hide{to{opacity:0}}
  .back path{animation:none;stroke-dashoffset:0}.back .lead{display:none}
  .lace{position:absolute;width:102%;left:-1%;top:8%;stroke:#fffdf5;stroke-width:.85;fill:none;opacity:.9}
  .portrait{position:absolute;top:17%;width:70%;left:15%;animation:nod .84s 3.03s both,rise 5s 4s ease-in-out infinite}
  .portrait svg{width:100%;height:auto;display:block;overflow:visible}
  @keyframes nod{0%{transform:rotate(0)}48%{transform:rotate(4deg) translateY(2%)}100%{transform:rotate(0)}}
  @keyframes rise{50%{translate:0 -1.5%}}
  .eyes{transform-origin:0 var(--eyeline);animation:blink .22s 3.29s ease-in-out}
  @keyframes blink{48%,56%{transform:scaleY(.09)}}
  .meta,.foot{position:absolute;left:6.6%;right:6.6%;display:flex;align-items:center;justify-content:space-between;font-size:3.6cqw}
  .meta{top:4.5%}.meta svg{width:8cqw;height:8cqw}
  .foot{bottom:4.5%;border-top:1px solid #201b1766;padding-top:3cqw;letter-spacing:.04em}
  .foot b{font-size:4.7cqw;letter-spacing:-.07em}
  .title{position:absolute;bottom:12%;width:100%;text-align:center;font:var(--size)/1 Instr,'Times New Roman',serif;letter-spacing:-.058em;white-space:nowrap}
  .title,.meta span,.foot{animation:appear .55s 3.35s both}
  .face.front:after{content:'';position:absolute;inset:-65%;background:linear-gradient(110deg,transparent 40%,#fff9ef25 46%,#fffdf4a8 51%,transparent 59%);animation:glint .92s 2.61s both}
  @keyframes glint{from{transform:translateX(-70%)}to{transform:translateX(80%)}}
  @keyframes appear{from{opacity:0;transform:translateY(9px)}to{opacity:1;transform:none}}
  .message{position:absolute;bottom:1%;text-align:center;font:italic clamp(24px,4vh,36px)/1 Instr,'Times New Roman',serif;letter-spacing:-.04em;animation:appear .62s 3.54s both}
  .primary{background:var(--ink);color:var(--paper);border-radius:40px;min-width:130px;font-weight:bold;padding:0 22px}
  .options{display:flex;justify-content:center;gap:4px;margin:6px auto 0}
  .options button{font-size:12px;padding:0 7px}.options button[aria-pressed=true]{font-weight:bold;text-decoration:underline;text-underline-offset:5px}
  @media(max-height:710px){.card{width:min(68vw,34dvh)}.message{bottom:0;font-size:23px}.options{margin:0}}
  @media(max-height:520px){.message{display:none}.scene{padding-block:0}.card{width:34dvh}}
  .still *,.still .front:after{animation:none!important}.still .thread,.still .front:after{display:none}.still .wave{clip-path:none;opacity:.14}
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
    function cancel(){timers.forEach(clearTimeout);timers=[];quiet()}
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
    const thread='<svg class="thread" viewBox="-160 -235 320 470" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="3.4"><path class="lead" pathLength="1" d="M-700 55 C-360 130 -230 -148 -136 -22 S-56 -89 0 -79"/><path pathLength="1" d="'+points.join('')+'"/></svg>';
    const control={destroy,replay:render,skip:()=>{cancel();finish(true)}};
    current=control;
    function finish(skip){
      if(skip)root.querySelector('.scene').classList.add('still');
      root.querySelector('.primary').textContent=options.demo?'Next card →':'Keep my card';
      root.querySelector('.message').textContent='There you are.';
      root.querySelector('.primary').onclick=()=>{
        if(options.demo)options.onSelect(number%60+1);
        else{destroy();options.onKeep?.(result)}
      };
    }
    function render(){
      cancel();
      const size=Math.min(14.3,165/english.length);
      root.innerHTML=`<style>${css}</style><section class="scene" style="--tone:${colors[index]};--size:${size}cqw">
      <div class="wave"></div>
      <div class="row"><div class="logo"><svg viewBox="0 0 100 100" width="24" height="24"><rect x="6" y="6" width="88" height="88" rx="12" fill="#ff8e80"/><rect x="13" y="13" width="74" height="74" rx="6" fill="none" stroke="#fff" stroke-width="2.4"/><text x="50" y="47" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">연</text></svg>INYEON</div><button class="mini sound"></button></div>
      <div class="stage"><div class="card">
      <div class="face back">${thread}<span class="mini">INYEON</span></div>
      <div class="face front"><svg class="lace" viewBox="-180 -180 360 360">${lace}</svg>
      <div class="meta mini"><svg viewBox="0 0 100 100" ><rect x="6" y="6" width="88" height="88" rx="12" fill="#ff8e80"/><rect x="13" y="13" width="74" height="74" rx="6" fill="none" stroke="#fff" stroke-width="2.4"/><text x="50" y="47" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">인</text><text x="50" y="82" text-anchor="middle" font-family="PKR,Pre,sans-serif" font-weight="800" font-size="34" fill="#fff">연</text></svg><span>No. ${String(number).padStart(3,'0')} / 060</span></div>
      <div class="portrait">${drawing}</div>
      <div class="title">${stems[stem]} <i>${animals[animal]}</i></div>
      <div class="foot mini"><b>INYEON</b><span lang="ko">${korean[stem]+hangul[animal]}</span><span>${stem%2?'Yin':'Yang'} ${element}</span></div></div></div>
      ${thread}<div class="message" aria-live="polite"></div></div>
      <div><div class="row"><button class="replay">↻ &nbsp; Replay</button><button class="primary">Skip</button></div>
      ${options.demo?'<div class="options">'+elements.map((e,i)=>'<button aria-pressed="'+(i===index)+'">'+e+'</button>').join('')+'</div>':''}</div></section>`;
      const svg=root.querySelector('.portrait svg');
      svg.setAttribute('viewBox','-160 -206 320 332');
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
      if(reduced){finish(true);return}
      later(100,()=>cue(3700,.85,.035,true));
      later(1470,()=>cue(988,.6,.045));
      later(2230,()=>cue(1250,.52,.09,true));
      later(2540,()=>{cue(440,.96,.105);if(options.haptic&&navigator.vibrate){try{(window.__rawVibrate||navigator.vibrate.bind(navigator))(18)}catch(e){}}});
      later(2760,()=>cue(659.26,1.38,.085));
      later(3500,()=>finish(false));
    }
    render();
    return control;
  }
  window.InyeonReveal={play,activateSound};
})();
