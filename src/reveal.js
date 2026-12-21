(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const rays = ["url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-rule%3D%27evenodd%27%20d%3D%27M0%200Q228%20-28%20420%200Q228%2028%200%200ZM0%200Q218%2074%20378%20182Q194%20124%200%200ZM0%200Q164%20161%20262%20328Q120%20196%200%200ZM0%200Q78%20216%2093%20409Q23%20229%200%200ZM0%200Q-23%20229%20-93%20409Q-78%20216%200%200ZM0%200Q-120%20196%20-262%20328Q-164%20161%200%200ZM0%200Q-194%20124%20-378%20182Q-218%2074%200%200ZM0%200Q-228%2028%20-420%200Q-228%20-28%200%200ZM0%200Q-218%20-74%20-378%20-182Q-194%20-124%200%200ZM0%200Q-164%20-161%20-262%20-328Q-120%20-196%200%200ZM0%200Q-78%20-216%20-93%20-409Q-23%20-229%200%200ZM0%200Q23%20-229%2093%20-409Q78%20-216%200%200ZM0%200Q120%20-196%20262%20-328Q164%20-161%200%200ZM0%200Q194%20-124%20378%20-182Q218%20-74%200%200Z%27/%3E%3C/svg%3E\")", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-rule%3D%27evenodd%27%20d%3D%27M30%20-3C168%20-28%20300%2010%20413%20119C286%2050%20168%2028%2030%203ZM29%208C166%2038%20273%20124%20337%20268C245%20156%20144%2090%2026%2015ZM23%2019C138%2099%20205%20219%20208%20376C166%20238%2099%20138%2019%2023ZM15%2026C90%20144%20105%20281%2049%20427C63%20283%2038%20166%208%2029ZM3%2030C28%20168%20-10%20300%20-119%20413C-50%20286%20-28%20168%20-3%2030ZM-8%2029C-38%20166%20-124%20273%20-268%20337C-156%20245%20-90%20144%20-15%2026ZM-19%2023C-99%20138%20-219%20205%20-376%20208C-238%20166%20-138%2099%20-23%2019ZM-26%2015C-144%2090%20-281%20105%20-427%2049C-283%2063%20-166%2038%20-29%208ZM-30%203C-168%2028%20-300%20-10%20-413%20-119C-286%20-50%20-168%20-28%20-30%20-3ZM-29%20-8C-166%20-38%20-273%20-124%20-337%20-268C-245%20-156%20-144%20-90%20-26%20-15ZM-23%20-19C-138%20-99%20-205%20-219%20-208%20-376C-166%20-238%20-99%20-138%20-19%20-23ZM-15%20-26C-90%20-144%20-105%20-281%20-49%20-427C-63%20-283%20-38%20-166%20-8%20-29ZM-3%20-30C-28%20-168%2010%20-300%20119%20-413C50%20-286%2028%20-168%203%20-30ZM8%20-29C38%20-166%20124%20-273%20268%20-337C156%20-245%2090%20-144%2015%20-26ZM19%20-23C99%20-138%20219%20-205%20376%20-208C238%20-166%20138%20-99%2023%20-19ZM26%20-15C144%20-90%20281%20-105%20427%20-49C283%20-63%20166%20-38%2029%20-8Z%27/%3E%3C/svg%3E\")", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-rule%3D%27evenodd%27%20d%3D%27M0%200L396%20-56A400%20400%200%200%201%20396%2056ZM0%200L371%20150A400%20400%200%200%201%20315%20246ZM0%200L246%20315A400%20400%200%200%201%20150%20371ZM0%200L56%20396A400%20400%200%200%201%20-56%20396ZM0%200L-150%20371A400%20400%200%200%201%20-246%20315ZM0%200L-315%20246A400%20400%200%200%201%20-371%20150ZM0%200L-396%2056A400%20400%200%200%201%20-396%20-56ZM0%200L-371%20-150A400%20400%200%200%201%20-315%20-246ZM0%200L-246%20-315A400%20400%200%200%201%20-150%20-371ZM0%200L-56%20-396A400%20400%200%200%201%2056%20-396ZM0%200L150%20-371A400%20400%200%200%201%20246%20-315ZM0%200L315%20-246A400%20400%200%200%201%20371%20-150Z%27/%3E%3C/svg%3E\")", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-rule%3D%27evenodd%27%20d%3D%27M10%20-1L440%200L10%201ZM10%201L294%2059L10%203ZM10%203L407%20168L9%205ZM9%205L249%20167L8%206ZM8%206L311%20311L6%208ZM6%208L167%20249L5%209ZM5%209L168%20407L3%2010ZM3%2010L59%20294L1%2010ZM1%2010L0%20440L-1%2010ZM-1%2010L-59%20294L-3%2010ZM-3%2010L-168%20407L-5%209ZM-5%209L-167%20249L-6%208ZM-6%208L-311%20311L-8%206ZM-8%206L-249%20167L-9%205ZM-9%205L-407%20168L-10%203ZM-10%203L-294%2059L-10%201ZM-10%201L-440%200L-10%20-1ZM-10%20-1L-294%20-59L-10%20-3ZM-10%20-3L-407%20-168L-9%20-5ZM-9%20-5L-249%20-167L-8%20-6ZM-8%20-6L-311%20-311L-6%20-8ZM-6%20-8L-167%20-249L-5%20-9ZM-5%20-9L-168%20-407L-3%20-10ZM-3%20-10L-59%20-294L-1%20-10ZM-1%20-10L-0%20-440L1%20-10ZM1%20-10L59%20-294L3%20-10ZM3%20-10L168%20-407L5%20-9ZM5%20-9L167%20-249L6%20-8ZM6%20-8L311%20-311L8%20-6ZM8%20-6L249%20-167L9%20-5ZM9%20-5L407%20-168L10%20-3ZM10%20-3L294%20-59L10%20-1Z%27/%3E%3C/svg%3E\")", "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20viewBox%3D%27-400%20-400%20800%20800%27%3E%3Cpath%20fill%3D%27white%27%20fill-rule%3D%27evenodd%27%20d%3D%27M40%200A40%2040%200%201%200%20-40%200A40%2040%200%201%200%2040%200ZM25%200A25%2025%200%201%201%20-25%200A25%2025%200%201%201%2025%200ZM80%200A80%2080%200%201%200%20-80%200A80%2080%200%201%200%2080%200ZM65%200A65%2065%200%201%201%20-65%200A65%2065%200%201%201%2065%200ZM120%200A120%20120%200%201%200%20-120%200A120%20120%200%201%200%20120%200ZM105%200A105%20105%200%201%201%20-105%200A105%20105%200%201%201%20105%200ZM160%200A160%20160%200%201%200%20-160%200A160%20160%200%201%200%20160%200ZM145%200A145%20145%200%201%201%20-145%200A145%20145%200%201%201%20145%200ZM200%200A200%20200%200%201%200%20-200%200A200%20200%200%201%200%20200%200ZM185%200A185%20185%200%201%201%20-185%200A185%20185%200%201%201%20185%200ZM240%200A240%20240%200%201%200%20-240%200A240%20240%200%201%200%20240%200ZM225%200A225%20225%200%201%201%20-225%200A225%20225%200%201%201%20225%200ZM280%200A280%20280%200%201%200%20-280%200A280%20280%200%201%200%20280%200ZM265%200A265%20265%200%201%201%20-265%200A265%20265%200%201%201%20265%200ZM320%200A320%20320%200%201%200%20-320%200A320%20320%200%201%200%20320%200ZM305%200A305%20305%200%201%201%20-305%200A305%20305%200%201%201%20305%200ZM360%200A360%20360%200%201%200%20-360%200A360%20360%200%201%200%20360%200ZM345%200A345%20345%200%201%201%20-345%200A345%20345%200%201%201%20345%200ZM400%200A400%20400%200%201%200%20-400%200A400%20400%200%201%200%20400%200ZM385%200A385%20385%200%201%201%20-385%200A385%20385%200%201%201%20385%200Z%27/%3E%3C/svg%3E\")"];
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
  .logo{display:flex;gap:6px;align-items:center;font:400 21px WM,serif;letter-spacing:.015em;cursor:pointer}
  .mini{font:700 10px Pre,Rubik,Arial;letter-spacing:.12em;text-transform:uppercase}
  .stage{position:relative;display:grid;place-items:center;perspective:900px;touch-action:none;-webkit-user-select:none;user-select:none}
  .wave{position:absolute;inset:0;background:radial-gradient(closest-side at 50% 46%,var(--tone),transparent);z-index:-1;opacity:0}
  .lift{position:relative;transition:opacity .7s ease,transform .9s cubic-bezier(.2,.8,.2,1)}
  .enter .lift{opacity:0;transform:translateY(36px) scale(.94)}
  .shadow{position:absolute;left:8%;right:8%;bottom:-6%;height:9%;border-radius:50%;background:#3e2723;filter:blur(18px);opacity:.3}
  .card{width:min(75vw,320px,39vh);width:min(75vw,320px,39dvh);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .face{color:#3e2723;box-shadow:0 1px 0 #fff inset,0 0 0 1px #3e27231a!important;container-type:inline-size;position:absolute;inset:0;border-radius:6%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;background:var(--tone);box-shadow:inset 0 0 0 1px #ffffff40,inset 0 -2px 3px #0000001f}
  .front{background:linear-gradient(170deg,color-mix(in srgb,var(--tone) 70%,#fff) 0%,var(--tone) 45%,color-mix(in srgb,var(--tone) 82%,#3e2723) 100%)}.front:before{content:"";position:absolute;inset:-30% -30% 10%;background:var(--ray) 50% 42%/120% auto no-repeat;opacity:.22;pointer-events:none}.front:after{content:"";position:absolute;inset:3.2%;border:1px solid #ffffff8c;border-radius:4cqw;pointer-events:none}.front .grain{opacity:.4}.back{transform:rotateY(180deg);background:#fffdf9;display:grid;place-items:center}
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
  .win:before{content:'';position:absolute;inset:-40%;background:var(--ray) center/100% 100% no-repeat;opacity:.62;-webkit-mask:radial-gradient(circle,#000 18%,transparent 62%);mask:radial-gradient(circle,#000 18%,transparent 62%)}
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
  .meta{top:4.4%}.meta svg{width:7.4cqw;height:7.4cqw}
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
      root.innerHTML=`<style>${css}</style><section class="scene enter" style="--ray:${rays[index].replace(/"/g,'&quot;')};--tone:${colors[index]};--size:${size}cqw">
      <div class="wave"></div>
      <div class="row"><div class="logo"><svg width="24" height="24" viewBox="0 0 100 100" aria-hidden="true"><filter id="sealr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><g filter="url(#sealr)"><rect x="6" y="6" width="88" height="88" rx="12" fill="#e8503a"/><rect x="13" y="13" width="74" height="74" rx="6" fill="none" stroke="#fff" stroke-width="2.4"/><text x="50" y="47" text-anchor="middle" font-family="Song Myung,serif" font-size="38" fill="#fff">인</text><text x="50" y="82" text-anchor="middle" font-family="Song Myung,serif" font-size="38" fill="#fff">연</text></g></svg>INYEON</div><button class="mini sound"></button></div>
      <div class="stage"><div class="lift"><div class="shadow"></div><div class="card">
      <div class="face back"><img class="emb" src="img/seal19.png" alt=""><span class="mini">INYEON</span><i class="grain"></i><i class="sheen"></i><i class="dim"></i></div>
      <div class="face front">
      <div class="meta"><svg viewBox="0 0 100 100" aria-hidden="true"><filter id="sealr"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter><g filter="url(#sealr)"><rect x="6" y="6" width="88" height="88" rx="12" fill="#e8503a"/><rect x="13" y="13" width="74" height="74" rx="6" fill="none" stroke="#fff" stroke-width="2.4"/><text x="50" y="47" text-anchor="middle" font-family="Song Myung,serif" font-size="38" fill="#fff">인</text><text x="50" y="82" text-anchor="middle" font-family="Song Myung,serif" font-size="38" fill="#fff">연</text></g></svg><span>No. ${String(number).padStart(3,'0')} / 060</span></div>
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
