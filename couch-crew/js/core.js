/* Couch Crew: shared helpers, encrypted relay and sound. Loaded by index.html. */
'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const Q=new URLSearchParams(location.search);
const LOCAL=Q.has('local');
const JOIN=(Q.get('join')||'').toUpperCase().replace(/[^A-Z]/g,'');
const IS_PHONE=Q.has('join')||Q.has('play');
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const COLORS=['#e85d4a','#2f7fd8','#e8a23a','#3aa676','#9b59d0','#e0559a','#14a3a3','#7a5a3a','#5865f2','#c0392b','#6b8e23','#ff7f50'];
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const NOW=()=>(window.GN_NOW||Date.now)(); // real time, even while the game is paused
const uid=()=>Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9]/g,'');
// Language: shared with the Game Night menu through localStorage 'gn-lang' ('en' or 'es').
let LANG=store.get('gn-lang')||((navigator.language||'').toLowerCase().startsWith('es')?'es':'en');
if(LANG!=='es')LANG='en';
function setLang(l){LANG=l==='es'?'es':'en';store.set('gn-lang',LANG);document.documentElement.lang=LANG}
document.documentElement.lang=LANG;
// UI strings: written in English in the code; I18N holds the Spanish. {name} placeholders are filled from v.
const I18N={};
function t(s,v){let r=(LANG==='es'&&I18N[s])||s;if(v)r=r.replace(/\{(\w+)\}/g,(m,k)=>v[k]!==undefined?v[k]:m);return r}
// Content items are {en,es}. en() is the English text (used by game logic); L() is the text in the current language.
const en=o=>typeof o==='string'?o:(o&&o.en)||'';
const L=o=>typeof o==='string'?o:(LANG==='es'&&o&&o.es)||(o&&o.en)||'';
const bi=o=>esc(L(o));
/* "?" help buttons: tap one to see what the thing next to it does */
const QM=k=>`<button type="button" class="qm" data-help="${esc(t(k))}" aria-label="${esc(t('What does this do?'))}">?</button>`;
(()=>{let pop=null;const close=()=>{if(pop){pop.remove();pop=null}};
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.qm');
    if(!b){close();return}e.preventDefault();e.stopPropagation();const same=pop&&pop._b===b;close();if(same)return;
    pop=document.createElement('div');pop.className='qmpop';pop.textContent=b.dataset.help;pop._b=b;pop._t=Date.now();document.body.appendChild(pop);
    const r=b.getBoundingClientRect(),w=pop.offsetWidth,h=pop.offsetHeight;
    let x=Math.min(Math.max(8,r.left+r.width/2-w/2),innerWidth-w-8),y=r.bottom+8;if(y+h>innerHeight-8)y=Math.max(8,r.top-h-8);
    pop.style.left=x+'px';pop.style.top=y+'px'},true);
  addEventListener('scroll',()=>{if(pop&&Date.now()-pop._t>400)close()},true);addEventListener('keydown',e=>{if(e.key==='Escape')close()})})();
function setTheme(t){document.documentElement.className=t||'';}
setTheme(store.get('cc-theme')||'');
function setGame(id){document.body.className='paper'+(id?' g-'+id:'');}
const GAMES={};const GAME_ORDER=[];
// Guy 2026-12-30: every game with a timer gets a "No time limit" choice. Then timers longer than 12 s don't run;
// the party leader taps ⏭ Time's up (phone) or the TV button when the group is ready to move on.
const NOLIMIT_SET={k:'nolimit',label:'Time limit',help:'No time limit: nobody gets rushed. When the group is ready to move on, the party leader taps ⏭ Time\'s up on their phone, or click it on the TV.',opts:[['on','Use the times above'],['off','No time limit']],def:'on'};
function registerGame(g){if(g.timers!==false&&!['bingo','loteria'].includes(g.id))g.settings=[...(g.settings||[]),NOLIMIT_SET];GAMES[g.id]=g;GAME_ORDER.push(g.id)}

/* ---------- transport ---------- */
// Host: listen(code, {onConnect(link), onData(link,d), onClose(link)}) -> Promise<code>
// Phone: connect(code, {onData(d), onStatus(s)}) -> {send}
const T={};
if(LOCAL){
  T.listen=async(code,h)=>{
    const bc=new BroadcastChannel('cc-local-'+code);const links={};
    bc.onmessage=e=>{const m=e.data;if(m.to!=='host')return;
      let l=links[m.from];if(!l){l=links[m.from]={id:m.from,send:d=>bc.postMessage({to:m.from,d:JSON.parse(JSON.stringify(d))})};h.onConnect(l)}
      if(m.bye){delete links[m.from];h.onClose(l);return}
      h.onData(l,m.d)};
    return code};
  T.connect=(code,h)=>{
    const bc=new BroadcastChannel('cc-local-'+code);const me=uid();
    bc.onmessage=e=>{if(e.data.to===me)h.onData(e.data.d)};
    setTimeout(()=>h.onStatus('open'),50);
    addEventListener('pagehide',()=>bc.postMessage({to:'host',from:me,bye:1}));
    return{send:d=>bc.postMessage({to:'host',from:me,d:JSON.parse(JSON.stringify(d))})}};
}else{
  // Relay through a public MQTT broker over secure WebSockets. Everything is
  // encrypted with a key made from the room code, so the broker only sees noise.
  const BROKERS=['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
  const enc=new TextEncoder(),dec=new TextDecoder();
  const hex=b=>[...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('');
  async function room(code){
    const raw=await crypto.subtle.importKey('raw',enc.encode(code),'PBKDF2',false,['deriveKey']);
    const key=await crypto.subtle.deriveKey({name:'PBKDF2',salt:enc.encode('couch-crew-v1'),iterations:100000,hash:'SHA-256'},raw,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
    const base='couchcrew1/'+hex(await crypto.subtle.digest('SHA-256',enc.encode('cc1-topic:'+code))).slice(0,24);
    return{base,
      async seal(o){const iv=crypto.getRandomValues(new Uint8Array(12));const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,enc.encode(JSON.stringify(o))));const out=new Uint8Array(12+ct.length);out.set(iv);out.set(ct,12);return out},
      async open(buf){const u=new Uint8Array(buf);return JSON.parse(dec.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12)},key,u.slice(12))))}};
  }
  // Tiny MQTT 3.1.1 client over WebSocket (QoS 0): connect, subscribe, publish.
  function dial(url){return new Promise((res,rej)=>{
    const subs=new Set(),ev={message:[],connect:[]};let ws=null,buf=new Uint8Array(0),ping=null,first=true,closed=false,pid=1;
    const str=t=>{const b=enc.encode(t);return[b.length>>8,b.length&255,...b]};
    const pkt=(h,body)=>{const len=[];let n=body.length;do{let d=n%128;n=Math.floor(n/128);if(n)d|=128;len.push(d)}while(n);const o=new Uint8Array(1+len.length+body.length);o[0]=h;o.set(len,1);o.set(body,1+len.length);return o};
    const tx=p=>{try{if(ws&&ws.readyState===1)ws.send(p)}catch(e){}};
    const sub=t=>{const id=pid++&65535||1;tx(pkt(0x82,new Uint8Array([id>>8,id&255,...str(t),0])))};
    const api={
      on(k,f){ev[k].push(f)},
      subscribe(t){subs.add(t);sub(t)},
      publish(t,payload){const tb=str(t);const body=new Uint8Array(tb.length+payload.length);body.set(tb);body.set(payload,tb.length);tx(pkt(0x30,body))},
      end(){closed=true;clearInterval(ping);try{ws.close()}catch(e){}},
      kick(){if(closed||first)return;try{ws.close()}catch(e){}}};
    let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hidAt=NOW();else if(hidAt&&NOW()-hidAt>4000){hidAt=0;api.kick()}});
    const open=()=>{
      try{ws=new WebSocket(url,'mqtt')}catch(e){if(first){first=false;rej(e)}return}
      ws.binaryType='arraybuffer';buf=new Uint8Array(0);
      const t=setTimeout(()=>{if(first){first=false;try{ws.close()}catch(e){}rej(new Error('timeout'))}},8000);
      ws.onopen=()=>tx(pkt(0x10,new Uint8Array([...str('MQTT'),4,2,0,40,...str('cc_'+uid())])));
      ws.onmessage=e=>{
        const nb=new Uint8Array(buf.length+e.data.byteLength);nb.set(buf);nb.set(new Uint8Array(e.data),buf.length);buf=nb;
        for(;;){
          if(buf.length<2)break;let mul=1,len=0,i=1,d;
          do{if(i>=buf.length)return;d=buf[i++];len+=(d&127)*mul;mul*=128}while(d&128);
          if(buf.length<i+len)break;
          const type=buf[0]>>4,flags=buf[0]&15,body=buf.slice(i,i+len);buf=buf.slice(i+len);
          if(type===2){clearTimeout(t);if(body[1]!==0){if(first){first=false;rej(new Error('refused'))}return}
            subs.forEach(sub);clearInterval(ping);ping=setInterval(()=>tx(new Uint8Array([0xC0,0])),25000);
            if(first){first=false;res(api)}else ev.connect.forEach(f=>f())}
          else if(type===3){const tl=(body[0]<<8)|body[1];const topic=dec.decode(body.slice(2,2+tl));let o=2+tl;
            const q=(flags>>1)&3;if(q){const id=[body[o],body[o+1]];o+=2;if(q===1)tx(new Uint8Array([0x40,2,...id]))}
            ev.message.forEach(f=>f(topic,body.slice(o)))}
        }
      };
      ws.onclose=()=>{clearTimeout(t);clearInterval(ping);if(first){first=false;rej(new Error('closed'));return}if(!closed)setTimeout(open,2000)};
      ws.onerror=()=>{};
    };
    open();
  })}
  T.broker=0;
  T.listen=async(code,h)=>{
    const R=await room(code);let c=null;
    for(let i=0;i<BROKERS.length&&!c;i++){try{c=await dial(BROKERS[i]);T.broker=i}catch(e){}}
    if(!c)throw new Error("Can't reach the game relay");
    const links={};
    const mk=cid=>({id:cid,send:async d=>{try{c.publish(R.base+'/p/'+cid,await R.seal({k:'msg',d}))}catch(e){}}});
    const pong=async cid=>{try{c.publish(R.base+'/p/'+cid,await R.seal({k:'pong'}))}catch(e){}};
    c.on('message',async(topic,buf)=>{
      let m;try{m=await R.open(buf)}catch(e){return}
      const cid=String(m.f||'').slice(0,40);if(!cid)return;
      let l=links[cid];
      if(m.k==='bye'){if(l){delete links[cid];h.onClose(l)}return}
      if(!l){l=links[cid]=mk(cid);h.onConnect(l)}
      l.seen=NOW();
      if(m.k==='ping'){pong(cid);h.onPing&&h.onPing(l,m.d)}
      else if(m.k==='msg')h.onData(l,m.d);
    });
    c.subscribe(R.base+'/h');
    setInterval(()=>{const now=NOW();for(const cid in links){if(now-links[cid].seen>45000){const l=links[cid];delete links[cid];h.onClose(l)}}},3000);
    return code;
  };
  T.connect=(code,h)=>{
    const me=uid();const fixed=Q.get('b');let order=fixed!==null&&BROKERS[+fixed]?[+fixed]:[0,1];
    let c=null,R=null,heard=0,open=false,tries=0,bi=0,started=NOW();
    const send=async(k,d)=>{if(!c||!R)return;try{c.publish(R.base+'/h',await R.seal({f:me,k,d}))}catch(e){}};
    const go=async()=>{
      tries++;h.onStatus('server',tries);
      if(!R)try{R=await room(code)}catch(e){h.onStatus('error');return}
      try{c=await dial(BROKERS[order[bi%order.length]])}catch(e){bi++;setTimeout(go,1500);return}
      started=NOW();
      c.on('message',async(t,buf)=>{let m;try{m=await R.open(buf)}catch(e){return}
        heard=NOW();
        if(!open){open=true;h.onStatus('open')}
        if(m.k==='msg')h.onData(m.d)});
      c.subscribe(R.base+'/p/'+me);
      h.onStatus('tv',tries);send('ping',h.ping?h.ping():null);
    };
    setInterval(()=>{
      if(!c)return;send('ping',h.ping?h.ping():null);
      const now=NOW();
      if(open&&now-heard>12000){open=false;h.onStatus('lost',++tries)}
      // never heard the TV on this relay: try the other one
      if(!open&&!heard&&now-started>8000&&order.length>1){h.onStatus('nohost',tries);try{c.end()}catch(e){}c=null;bi++;tries++;go()}
    },4000);
    addEventListener('pagehide',()=>send('bye'));
    go();
    return{send:d=>send('msg',d)};
  };
}


/* ---------- sound (made on the fly, no audio files) ---------- */
const SND=(()=>{
  let ac=null,master=null,musicGain=null,timer=null,nextT=0,beat=0,on=store.get('cc-sound')!=='off';
  const ctx=()=>{if(!ac){try{ac=new (window.AudioContext||window.webkitAudioContext)();master=ac.createGain();master.gain.value=.5;master.connect(ac.destination);musicGain=ac.createGain();musicGain.gain.value=0;musicGain.connect(master)}catch(e){return null}}if(ac.state==='suspended')ac.resume();return ac};
  const tone=(f,t,d,{type='triangle',vol=.2,to=master,slide=0}={})=>{const a=ctx();if(!a)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(f*slide,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(to);o.start(t);o.stop(t+d+.05)};
  const noise=(t,d,vol=.15,hp=800)=>{const a=ctx();if(!a)return;const b=a.createBuffer(1,a.sampleRate*d,a.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;const n=a.createBufferSource();n.buffer=b;const f=a.createBiquadFilter();f.type='highpass';f.frequency.value=hp;const g=a.createGain();g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(f);f.connect(g);g.connect(master);n.start(t)};
  const N=m=>440*Math.pow(2,(m-69)/12);
  // cheerful 4-chord loop: C G Am F
  const CH=[[48,60,64,67],[43,59,62,67],[45,60,64,69],[41,60,65,69]];
  function schedule(){const a=ac;if(!a)return;while(nextT<a.currentTime+.4){const bar=Math.floor(beat/8)%4,st=beat%8,c=CH[bar],len=.16;
      if(st%4===0)tone(N(c[0]),nextT,.34,{type:'sine',vol:.28,to:musicGain});
      tone(N(c[1+(st%3)]+12),nextT,.14,{type:'square',vol:.035,to:musicGain});
      if(st%2===1)noise(nextT,.03,.03,6000);
      nextT+=len;beat++}}
  return{
    get on(){return on},
    toggle(){on=!on;store.set('cc-sound',on?'on':'off');if(!on)this.stopMusic();return on},
    unlock(){if(on)ctx()},
    pop(){if(!on||!ctx())return;const t=ac.currentTime;tone(520,t,.12,{type:'sine',vol:.25,slide:2});noise(t,.08,.06,2500)},
    whoosh(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.35,.12,400);tone(220,t,.3,{type:'sine',vol:.08,slide:3})},
    ding(){if(!on||!ctx())return;const t=ac.currentTime;tone(N(84),t,.5,{type:'sine',vol:.18});tone(N(91),t+.08,.6,{type:'sine',vol:.12})},
    laugh(){if(!on||!ctx())return;const t=ac.currentTime;for(let i=0;i<4;i++)tone(N(76-i*2),t+i*.09,.08,{type:'square',vol:.04})},
    fanfare(){if(!on||!ctx())return;const t=ac.currentTime+.05;[[60,0],[64,.12],[67,.24],[72,.36],[67,.6],[72,.72]].forEach(([m,d],i)=>{tone(N(m),t+d,i>4?.9:.22,{type:'square',vol:.07});tone(N(m+12),t+d,i>4?.9:.22,{type:'triangle',vol:.06})});
      for(let i=0;i<14;i++)noise(t+.9+i*.05+Math.random()*.03,.06,.05,3000)},
    buzz(){if(!on||!ctx())return;const t=ac.currentTime;tone(150,t,.45,{type:'sawtooth',vol:.12,slide:.6})},
    tick(){if(!on||!ctx())return;tone(1200,ac.currentTime,.05,{type:'square',vol:.04})},
    roll(){if(!on||!ctx())return;const t=ac.currentTime;for(let i=0;i<9;i++)noise(t+i*.06+Math.random()*.03,.05,.12,1500+Math.random()*2000)},
    crack(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.25,.3,300);tone(90,t,.5,{type:'sine',vol:.25,slide:.5});for(let i=0;i<5;i++)noise(t+.05+i*.04,.03,.2,4000)},
    splash(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.9,.35,200);tone(300,t,.6,{type:'sine',vol:.15,slide:.3})},
    // Last Call (bar bluff game) sounds
    bang(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.6,.9,60);noise(t,.12,.7,1200);tone(70,t,.7,{type:'sine',vol:.6,slide:.3});tone(160,t,.25,{type:'square',vol:.2,slide:.2})},
    click(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.03,.35,3000);tone(1800,t,.03,{type:'square',vol:.08});noise(t+.05,.02,.15,5000)},
    cock(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.04,.25,2500);noise(t+.12,.05,.3,1800)},
    heart(){if(!on||!ctx())return;const t=ac.currentTime;tone(55,t,.14,{type:'sine',vol:.5,slide:.7});tone(50,t+.2,.16,{type:'sine',vol:.4,slide:.7})},
    slam(){if(!on||!ctx())return;const t=ac.currentTime;noise(t,.3,.6,90);tone(110,t,.35,{type:'sawtooth',vol:.2,slide:.5});tone(55,t,.5,{type:'sine',vol:.5})},
    drum(){if(!on||!ctx())return;const t=ac.currentTime;for(let i=0;i<10;i++)noise(t+i*.08,.06,.08+i*.01,600)},
    startMusic(){if(!on||!ctx()||timer)return;nextT=ac.currentTime+.1;musicGain.gain.cancelScheduledValues(ac.currentTime);musicGain.gain.setTargetAtTime(.5,ac.currentTime,.6);timer=setInterval(schedule,100)},
    stopMusic(){if(!timer||!ac)return;musicGain.gain.setTargetAtTime(0,ac.currentTime,.3);const t=timer;timer=null;setTimeout(()=>{if(!timer)clearInterval(t)},1500)}
  };
})();
addEventListener('pointerdown',()=>SND.unlock());addEventListener('keydown',()=>SND.unlock());
