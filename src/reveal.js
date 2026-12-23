(() => {
  'use strict';
  const elements = ['Wood','Fire','Earth','Metal','Water'];
  const css=`
  :host{display:block;--wall:var(--p-pk,#7d1528);--key:var(--p-onl,#ffb0c6);font:15px AP,Arial,sans-serif;color:#fff}
  *{box-sizing:border-box}button{color:inherit;background:none;border:0;cursor:pointer;font:inherit;min-height:44px;padding:0}
  button:focus-visible{outline:2px solid;outline-offset:3px;border-radius:6px}
  /* --c width of the card, --s width of one letter on the wall, --rt where the first row of letters begins, --f size of the words above them */
  .scene{--h:100vh;--c:min(68vw,370px,37.6vh);--f:min(8.6vw,42px,5.4vh);--rt:calc(66px + 1.88*var(--f) + 14px);--s:min(57.4vw,330px,calc((var(--h) - var(--rt) - 64px)/(var(--rows)*.796)));
   isolation:isolate;position:relative;overflow:hidden;display:grid;grid-template-rows:auto 1fr auto;height:100vh;height:100dvh;min-height:410px;background:var(--wall) var(--p-tile,none) 50% 0/240px 240px;padding:max(8px,env(safe-area-inset-top)) 20px max(14px,env(safe-area-inset-bottom))}
  @supports(height:1dvh){.scene{--h:100dvh;--c:min(68vw,370px,37.6dvh)}}
  /* the shadow of a roof falls across the top of the wall. It slides up a little when the card is there: the sun has moved on to it */
  .scene:before{content:'';position:absolute;z-index:0;left:-20%;width:140%;top:-60vmax;height:60vmax;background:rgba(20,1,7,.56);box-shadow:0 0 2px rgba(20,1,7,.56);transform-origin:50% 100%;transform:translateY(calc(70px + 21vw)) rotate(17deg);transition:transform 1.1s cubic-bezier(.4,0,.2,1)}
  .go:before{transform:translateY(calc(34px + 21vw)) rotate(17deg)}
  /* when the card turns, the sun reaches the whole wall and it is pink: the light comes up from below, along the line of the roof. The words and the button change to burgundy */
  .lit{position:absolute;z-index:0;inset:0;overflow:hidden;background:var(--p-btnc,#ffb0c6) var(--p-lit,url(img/ui/paint-p.webp)) 50% 0/240px 240px;visibility:hidden;clip-path:polygon(0 100%,100% calc(100% + 30.6vw),100% calc(100% + 32vw),0 calc(100% + 32vw))}
  .lit:after{content:'';position:absolute;left:-20%;width:140%;top:-60vmax;height:60vmax;background:rgba(190,30,84,.26);box-shadow:0 0 2px rgba(190,30,84,.26);transform-origin:50% 100%;transform:translateY(-31vw) rotate(17deg)}
  .sun .lit{visibility:visible;clip-path:polygon(0 -32vw,100% -1.4vw,100% calc(100% + 32vw),0 calc(100% + 32vw));transition:clip-path .4s cubic-bezier(.45,.05,.3,1)}.sun .lit:after{transform:translateY(calc(34px + 21vw)) rotate(17deg);transition:transform .7s cubic-bezier(.2,.8,.3,1) .34s}
  .leave .lit{clip-path:polygon(0 -32vw,100% -1.4vw,100% 0,0 -30vw);transition-duration:.24s}
  .sun .logo,.sun .tools,.sun .message{color:#721826;transition:color .12s .2s}.sun .logo{--sb:#721826;--sf:#ffb0c6}.sun .mk span{color:#a61b45}.sun .shadow{background:rgba(150,20,62,.46)}
  .sun .primary{--p-btn:url(img/ui/btn.webp);--p-btnc:#8c0f2c;--p-btnt:#fff0f4}.sun.scene:not(.open) .primary{color:#721826}
  .row{position:relative;z-index:4;display:flex;align-items:center;justify-content:space-between;width:min(100%,460px);margin:0 auto}
  .logo{display:flex;gap:9px;align-items:center;font:400 19px/1 WL,sans-serif;cursor:pointer;margin-left:-3px}.logo svg{width:38px;height:38px;flex:none}.mk{display:inline-block;font:400 1em/.84 WL,sans-serif;white-space:nowrap;text-align:left}.mk span{display:block;font-size:.46em;margin:.42em 0 0;color:var(--key)}
  .mini{font:700 13.5px/1 AP,Arial,sans-serif;letter-spacing:-.005em}.tools{display:flex;gap:16px}
  .stage{position:relative;z-index:3;display:grid;place-items:start center;padding-top:max(8px,2.4vh);perspective:1000px;touch-action:none;-webkit-user-select:none;user-select:none}
  .lift{position:relative}
  .card{width:var(--c);aspect-ratio:.69;position:relative;transform-style:preserve-3d;-webkit-transform-style:preserve-3d;will-change:transform;cursor:grab}
  .shadow{position:absolute;inset:0;border-radius:5.4%/3.73%;background:rgba(24,1,8,.55);filter:blur(calc(.05*var(--c)));transform:translate(var(--sx),var(--sy)) rotate(-3deg);--sx:calc(.03*var(--c));--sy:calc(.07*var(--c))}
  .face{position:absolute;inset:0;container-type:inline-size;border-radius:5.4%/3.73%;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden}
  .back{transform:rotateY(180deg);background:#ffb0c6 var(--p-back,url(img/ui/back-i.webp)) 0 0/100% 100%}
  .sheen{position:absolute;inset:0;pointer-events:none;background:linear-gradient(105deg,#fff0 30%,#fff5 46%,#fff9 50%,#fff5 54%,#fff0 70%);background-size:320% 100%;background-repeat:no-repeat}
  .dim{position:absolute;inset:0;pointer-events:none;background:#4d0d18;opacity:0}
  .message{position:absolute;left:max(4px,calc(50vw - 246px));bottom:calc(.024*var(--h));font:400 min(11.6vw,6.7vh,60px)/.9 WM,AP,sans-serif;letter-spacing:-.012em;text-align:left;pointer-events:none;opacity:0;transform:translateY(14px)}
  .message.on{opacity:1;transform:none;transition:opacity .3s,transform .5s cubic-bezier(.2,1.5,.4,1)}
  .message.say{right:max(4px,calc(50vw - 246px));font-size:min(7.1vw,4.2vh,36px);line-height:1.05;letter-spacing:-.03em;text-wrap:balance}.message.say b{display:block;font:600 min(15.5px,4.1vw)/1.2 AP,Arial,sans-serif;letter-spacing:-.003em;margin:0 0 7px;color:#a61b45}.message.say span{display:block}
  .message.hint{font:700 15px/1.2 AP,Arial,sans-serif;letter-spacing:0}
  .primary{position:relative;isolation:isolate;width:100%;height:58px;color:var(--p-btnt,#4d0d18);font:600 min(18.5px,5vw)/1 AP,Arial,sans-serif;letter-spacing:-.01em}
  .primary:before{content:'';position:absolute;inset:-4px -12px -13px -5px;z-index:-1;border:1px solid transparent;padding:4px 12px 13px 5px;border-radius:37px;background:var(--p-btnc,#ffb0c6) content-box content-box;border-image:var(--p-btn,url(img/ui/btn-w.webp)) 96 141 129 120 fill/32px 47px 43px 40px stretch}
  .primary:active{transform:translateY(1.5px) scale(.994)}
  /* the wall: a row for everything that was typed. The number stands there for a moment, then two sheets are pasted over it, one letter each. The day is you: its sheets turn pink and stay in the sun, the others fall into the shadow, and the card comes out of the two */
  .room{position:absolute;inset:0;z-index:1;pointer-events:none}
  .cap{position:absolute;left:max(24px,calc(50vw - 230px));top:66px;display:grid;font:400 var(--f)/.94 WM,AP,sans-serif;letter-spacing:-.018em}
  .cap span{grid-area:1/1}.cap em{font-style:normal;color:var(--key)}.cap span+span{opacity:0}
  .pick .cap span{opacity:0}.pick .cap span+span{opacity:1;animation:pop .42s cubic-bezier(.2,1.4,.4,1) both;transform-origin:0 60%}.go .cap{opacity:0;transition:opacity .2s}
  .wall{position:absolute;left:calc(50vw - .78*var(--s) + 9px);top:var(--rt);width:calc(1.559*var(--s))}
  .rw{position:absolute;left:0;width:100%;top:calc(var(--n)*.796*var(--s));height:calc(.778*var(--s))}
  .L{position:absolute;left:calc(var(--j)*.796*var(--s));top:calc(.004*var(--s));width:calc(.764*var(--s));height:calc(.764*var(--s));transform:rotate(calc((var(--j)*2 - 1)*(.5deg + var(--n)*.2deg)))}
  .L i{position:absolute;inset:0;display:grid;place-items:center;font:400 calc(.6*var(--s))/1 'Inyeon Hangul',AP,sans-serif;font-style:normal;color:#721826;background:#fff;box-shadow:.7px 1.2px 0 #d9c3c8,calc(.014*var(--s)) calc(.021*var(--s)) 1px rgba(24,1,8,.62);transition:background .16s,color .16s;animation:paste .34s both;animation-delay:calc(var(--n)*.3s + var(--j)*.1s + .62s)}
  @keyframes paste{0%{opacity:0;transform:translate(-6%,-9%) scale(1.34) rotate(-5deg);animation-timing-function:cubic-bezier(.5,0,.9,.6)}10%{opacity:1}56%{opacity:1;transform:scale(.982);animation-timing-function:ease-out}100%{opacity:1;transform:none}}
  @keyframes pop{0%{opacity:0;transform:scale(.8)}60%{opacity:1}100%{opacity:1;transform:none}}
  .n{position:absolute;left:50%;top:50%;font:400 calc(var(--z)*var(--s))/1 WM,AP,sans-serif;font-style:normal;letter-spacing:-.02em;white-space:nowrap;animation:num .5s linear both;animation-delay:calc(var(--n)*.3s + .24s)}
  @keyframes num{0%{opacity:0;transform:translate(-50%,-50%) scale(.72)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.04)}30%,76%{opacity:1;transform:translate(-50%,-50%)}88%,100%{opacity:0;transform:translate(-50%,-50%)}}
  .k{position:absolute;left:-13px;top:50%;font:400 min(16px,4.1vw)/1 WM,AP,sans-serif;font-style:normal;white-space:nowrap;transform:translate(-50%,-50%) rotate(-90deg);animation:key .3s both;animation-delay:calc(var(--n)*.3s + .92s)}@keyframes key{from{opacity:0}}
  .pick .rw:not(.day) .L i{color:#28080f;background:#602e39;box-shadow:none;transition:background .32s,color .32s}.pick .rw:not(.day) .k{opacity:.4;animation:none}
  .pick .day .L i{color:#4d0d18;background:#ffb0c6;box-shadow:.7px 1.2px 0 #d98aa1,calc(.03*var(--s)) calc(.046*var(--s)) 1.3px rgba(24,1,8,.62);animation:bump .42s cubic-bezier(.3,.7,.3,1) both;animation-delay:calc(var(--j)*.05s)}.pick .day .k{color:var(--key);animation:none}
  @keyframes bump{0%{transform:none}40%{transform:scale(1.05) rotate(-1deg)}100%{transform:translate(-1.4%,-2.1%)}}
  .go .rw:not(.day) .L,.go .rw:not(.day) .k{opacity:0;transition:opacity .24s}.go .rw.rw .k.k{opacity:0;transition:opacity .16s}
  .go .day .L{opacity:0;transform:translateX(calc((.5 - var(--j))*.796*var(--s))) scale(.86) rotate(-3deg);transition:transform .24s cubic-bezier(.5,0,.8,.5),opacity .1s .15s}
  /* Skip is only a word; the button is there once the card is */
  .scene:not(.open) .primary{color:#fff;font:700 15px/1 AP,Arial,sans-serif;letter-spacing:0}.scene:not(.open) .primary:before,.scene:not(.open) .replay{visibility:hidden}
  .open .primary{animation:pop .5s cubic-bezier(.2,1.5,.4,1) .12s both}
  .saju .lift{opacity:0;transform:translateY(34%) scale(.3) rotate(16deg);pointer-events:none}.born .lift{transition:opacity .12s,transform .62s cubic-bezier(.2,1.25,.35,1)}
  .leave .stage,.leave .row,.leave .room{opacity:0;transition:opacity .22s ease}
  .still *{transition:none!important}.still .L i,.still .primary{animation:none!important}.still .n{display:none}
  .wait .L i,.wait .n,.wait .k{animation-play-state:paused}
  @media(max-height:520px){.message,.k{display:none}.scene{--c:40vh;padding-block:0;min-height:300px}}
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
    // a sheet of paper slapped on the wall: the flat of the hand, the paper, and one note of the piano under it
    function slap(freq,level=.05){cue(2300,.055,level*2.6,true);cue(420,.09,level*2,true);cue(freq,.6,level*.7)}
    const control={destroy,replay:render,skip:()=>{timers.forEach(clearTimeout);timers=[];finish(true)}};
    current=control;
    let S=null, loop=0;
    function finish(skip){
      const scene=root.querySelector('.scene');if(!scene)return;
      if(skip){scene.classList.add('still','loose','pick','go');scene.classList.remove('saju','born');if(S){S.ang=S.target=0;S.vel=0;S.opened=S.settled=S.born=true}}
      scene.classList.add('open','sun');host.classList.add('open');
      const m=root.querySelector('.message');m.classList.remove('hint','on');m.style.opacity='';m.innerHTML='There <br>you are.';
      requestAnimationFrame(()=>m.classList.add('on'));
      // a moment later the card says who that is: a name, and one sentence
      const who=window.__WHO&&window.__WHO(result),say=()=>{m.classList.remove('on');m.classList.add('say');m.innerHTML='<b>'+who[0]+'</b><span>'+who[1]+'</span>';void m.offsetWidth;m.classList.add('on')};
      if(who){if(skip)say();else later(1500,()=>{m.classList.remove('on');later(190,()=>{say();cue(392,.7,.05);cue(2400,.05,.03,true)})})}
      root.querySelector('.primary').textContent='Tell me more';
      root.querySelector('.primary').onclick=()=>{const end=()=>{destroy();options.onKeep?.(result)};if(reduced)return end();scene.classList.add('leave');later(240,end)};
    }
    // stem and branch of each pillar in Hangul, in place of what was typed for it, from top to bottom: year, month, day and, when it is known, the hour. What was typed stays as a small label at the side
    const keys=['year','month','day'].concat(result.P&&result.P.hour?['hour']:[]);
    const rows=keys.map((key,i)=>{
      const v=result.P[key],t=options.typed&&options.typed[key]||'',day=key==='day',two=['갑을병정무기경신임계'[v[0]],'자축인묘진사오미신유술해'[v[1]]];
      return `<div class="rw${day?' day':''}" style="--n:${i}"><b class="n" style="--z:${Math.min(.66,1.46/((t.length||1)*.6)).toFixed(3)}">${t}</b>${two.map((c,j)=>`<div class="L" style="--j:${j}"><i>${c}</i></div>`).join('')}<span class="k">${t||key}</span></div>`});
    function render(){
      cancel();
      host.classList.remove('open');
      root.innerHTML=`<style>${css}</style><section class="scene wait${reduced?'':' saju'}" style="--rows:${keys.length}">
      <div class="lit" aria-hidden="true"></div><div class="room" aria-hidden="true"><div class="cap"><span>Your birthday,<br>the Korean way</span><span>This one<br>is <em>you</em></span></div><div class="wall">${rows.join('')}</div></div>
      <div class="row"><div class="logo">${window.__SEAL||""}<span class="mk">INYEON <span>SEOUL</span></span></div><div class="tools"><button class="mini replay">Replay</button><button class="mini sound"></button></div></div>
      <div class="stage"><div class="lift"><div class="shadow"></div><div class="card">
      <div class="face back"><i class="sheen"></i><i class="dim"></i></div>
      <div class="face front">
      <slot name="card"></slot><i class="sheen"></i><i class="dim"></i></div></div></div>
      <div class="message hint" aria-live="polite">Tap to turn</div></div>
      <div class="row"><button class="primary">Skip</button></div></section>`;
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
        front=root.querySelector('.front'),back=root.querySelector('.back'),shadow=root.querySelector('.shadow'),lift=root.querySelector('.lift'),
        fs=front.querySelector('.sheen'),bs=back.querySelector('.sheen'),fd=front.querySelector('.dim'),bd=back.querySelector('.dim'),msg=root.querySelector('.message');
      const st=S={ang:180,vel:0,target:180,rx:0,ry:0,trx:0,try:0,opened:false,settled:false,born:reduced,drag:null};
      const my=++loop;let last=performance.now();
      const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), wrap=d=>((d%360)+540)%360-180;
      function loosen(){if(scene.classList.contains('loose'))return;scene.classList.add('loose');msg.classList.remove('on');msg.style.opacity=0;cue(3200,.5,.035,true)}
      function open(to,delay){st.opened=true;loosen();later(delay,()=>{st.opened=true;st.target=to;scene.classList.add('sun');cue(1250,.35,.05,true)})}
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
        const total=st.ang+st.ry+sx, rad=total*Math.PI/180, c=Math.cos(rad), up=Math.abs(Math.sin(st.ang*Math.PI/180));
        card.style.transform='translateY('+(-14*up).toFixed(2)+'px) rotateZ(-3deg) rotateX('+(st.rx+sy).toFixed(2)+'deg) rotateY('+total.toFixed(2)+'deg) scale('+(1+.06*up).toFixed(4)+')';
        front.style.visibility=c>0?'visible':'hidden';back.style.visibility=c>0?'hidden':'visible';
        const of=wrap(total), ob=wrap(total-180), tilt=(st.rx+sy)*1.5;
        fs.style.backgroundPosition=clamp(50-of*1.9-tilt,-20,120).toFixed(1)+'% 0';fs.style.opacity=clamp(.04+Math.abs(of)/70+Math.abs(st.rx)/55,0,.5).toFixed(3);
        bs.style.backgroundPosition=clamp(50-ob*1.9-tilt,-20,120).toFixed(1)+'% 0';bs.style.opacity=clamp(.06+Math.abs(ob)/70,0,.5).toFixed(3);
        fd.style.opacity=clamp(Math.abs(of)/90*.28,0,.3).toFixed(3);bd.style.opacity=clamp(Math.abs(ob)/90*.28,0,.3).toFixed(3);
        shadow.style.transform='translate(var(--sx),var(--sy)) rotate(-3deg) scaleX('+Math.max(.04,Math.abs(c)).toFixed(3)+')';
        if(!reduced)requestAnimationFrame(frame);
      }
      // the card comes out between the two letters. A tap before that brings it out at once
      function birth(){if(st.born)return;st.born=true;scene.classList.add('pick');lift.getBoundingClientRect();scene.classList.add('go','born');scene.classList.remove('saju');
        cue(174.61,1.8,.05);cue(900,.4,.03,true);later(620,()=>{if(!st.opened)msg.classList.add('on')});later(760,()=>{if(!st.opened&&!st.drag)open(0,160)})}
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
      if(reduced){scene.classList.remove('wait');finish(true);frame(performance.now());return}
      // the letters have to be there before they are pasted up: wait for their font, one second at the most
      const start=()=>{if(my!==loop||!scene.classList.contains('wait'))return;scene.classList.remove('wait');
        const n=keys.length,t=n*300+1180;keys.forEach((k,i)=>[0,100].forEach((d,j)=>later(810+i*300+d,()=>slap([349.23,415.3,523.25,622.25][i]*(j?1.5:1),.045))));
        later(t,()=>{if(st.born)return;scene.classList.add('pick');cue(783.99,.9,.06)});
        later(t+820,birth)};
      (document.fonts&&document.fonts.load?document.fonts.load("40px 'Inyeon Hangul'",'정유').catch(()=>{}):Promise.resolve()).then(start);later(1000,start);
      requestAnimationFrame(frame);
    }
    render();
    return control;
  }
  window.InyeonReveal={play,activateSound};
})();
