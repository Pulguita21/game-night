/* Tick Tock Box: one player holds the box on their phone and describes it. Everyone else has the
   instruction manual on their phone (in their own language) and talks them through it before time runs out. */
(()=>{
const W=(en,es)=>({en,es});
const COLORS={red:W('red','rojo'),blue:W('blue','azul'),yellow:W('yellow','amarillo'),white:W('white','blanco'),black:W('black','negro'),green:W('green','verde')};
const HEX={red:'#e03131',blue:'#1c7ed6',yellow:'#fcc419',white:'#f1f3f5',black:'#212529',green:'#2f9e44'};
const LABELS=['STOP','GO','HOLD','PUSH'];
const LABEL_ES={STOP:'ALTO',GO:'VAMOS',HOLD:'SUJETA',PUSH:'EMPUJA'};
const STRIP={white:1,red:4,yellow:5,blue:2};
// keypad columns: the four symbols on the box all sit in exactly one column; press them top to bottom
const COLS=[['☂','♞','Ж','✿','Ψ','☾','⚓'],['★','☂','¶','♪','Ж','Ω','✈'],['☀','Ω','♣','⚓','ϟ','★','❄'],['♪','✿','ϟ','☾','♞','¥','☀'],['¥','❄','♣','¶','Ψ','✈','♜']];
const ORD=['first','second','third','fourth','fifth','sixth'];
const ORD_ES=['primer','segundo','tercer','cuarto','quinto','sexto'];
// screen module: what to press for each display number, per stage. p = position (1-4 from left), l = the button with that label
const SCREEN=[{1:['p',2],2:['l',4],3:['p',3],4:['l',1]},{1:['l',3],2:['p',1],3:['l',2],4:['p',4]},{1:['p',4],2:['l',1],3:['p',2],4:['l',3]}];

function wireAnswer(w,serial){
  const n=w.length,cnt=c=>w.filter(x=>x===c).length,odd=+serial.slice(-1)%2===1,last=c=>w.lastIndexOf(c);
  if(n===3){if(w[0]==='yellow')return 2;if(!cnt('blue'))return 1;return 0}
  if(n===4){if(cnt('red')>1&&odd)return last('red');if(w[3]==='black')return 0;if(cnt('green')===1)return 1;return 3}
  if(n===5){if(!cnt('yellow'))return 2;if(w[0]===w[4])return 4;if(!odd)return 1;return 3}
  if(cnt('white')>2)return 3;if(!cnt('black'))return 5;if(/[AEIOU]/.test(serial))return 0;return 4;
}
function buttonAnswer(b,serial){ // 'tap' or 'hold'
  if(b.color==='blue'&&b.label==='GO')return'tap';if(b.label==='STOP')return'hold';if(b.color==='yellow')return'tap';if(serial.includes('7'))return'hold';
  if(b.color==='red'&&b.label==='PUSH')return'tap';return'hold';
}
function makeBomb(nmods){
  const L='ABCDEFGHJKLMNPQRSTUVWXYZ';let serial='';for(let i=0;i<5;i++)serial+=Math.random()<.5?L[Math.floor(Math.random()*L.length)]:Math.floor(Math.random()*10);serial+=Math.floor(Math.random()*10);
  const mk={
    wires(){const n=3+Math.floor(Math.random()*4),cs=Object.keys(COLORS);const w=Array.from({length:n},()=>pick(cs));return{type:'wires',w,cut:[],ans:wireAnswer(w,serial)}},
    button(){const b={color:pick(['red','blue','yellow','white']),label:pick(LABELS),strip:pick(Object.keys(STRIP))};return{type:'button',...b,ans:buttonAnswer(b,serial)}},
    keys(){for(let tries=0;tries<200;tries++){const c=pick(COLS),s=shuffle(c).slice(0,4);if(COLS.filter(x=>s.every(y=>x.includes(y))).length!==1)continue;
      return{type:'keys',syms:shuffle(s),order:c.filter(y=>s.includes(y)),done:0}}},
    screen(){return{type:'screen',stage:0,...rollScreen()}},
  };
  const types=shuffle(['wires','button','keys','screen']).slice(0,nmods);
  return{serial,mods:types.map(k=>({...mk[k](),solved:false})),strikes:0};
}
function rollScreen(){return{disp:1+Math.floor(Math.random()*4),labels:shuffle([1,2,3,4])}}
function screenAnswer(m){const [k,v]=SCREEN[m.stage][m.disp];return k==='p'?v-1:m.labels.indexOf(v)}

const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="14" y="22" width="92" height="58" rx="10" fill="#495057"/><rect x="24" y="30" width="44" height="20" rx="4" fill="#111"/><text x="46" y="45" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="#ff6b6b">3:07</text><circle cx="88" cy="40" r="10" fill="#e03131"/><path d="M24 62q12-8 24 0t24 0" fill="none" stroke="#fcc419" stroke-width="4"/><path d="M24 70q12 6 24 0t24 0" fill="none" stroke="#1c7ed6" stroke-width="4"/><path d="M60 22c0-10 10-14 18-12" fill="none" stroke="#212529" stroke-width="3"/><path d="M78 6l3 4 4-2-1 5 4 2-5 1" fill="#fcc419"/></svg>`;
const fmt=ms=>{const s=Math.max(0,Math.ceil(ms/1000));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const nb=+set.boxes||3,secs=(+set.mins||5)*60,nmods=+set.mods||4;
  const G={phase:'ready',n:0,order:shuffle(roster),bomb:null,defuser:null,won:0,seq:0,res:null,flash:0,lastSec:-1,hold:0,after:null,log:[]};
  if(typeof LOCAL!=='undefined'&&LOCAL)window.__bomb=G; // test hook, local test mode only
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function nextBox(){
    G.n++;G.bomb=makeBomb(nmods);let i=0;do{G.defuser=G.order[(G.n-1+i)%G.order.length];i++}while(!on(G.defuser)&&i<G.order.length);
    G.phase='ready';G.res=null;G.seq++;ctx.timer(20);
  }
  function arm(){if(G.phase!=='ready')return;G.phase='live';G.seq++;ctx.timer(secs);SND.whoosh()}
  function strike(){const b=G.bomb;b.strikes++;G.flash=Date.now();SND.buzz();if(b.strikes>=3)boom()}
  function solved(m){m.solved=true;SND.ding();if(G.bomb.mods.every(x=>x.solved)){G.phase='done';G.res='safe';G.won++;G.seq++;ctx.stop();SND.fanfare();G.log.push({id:G.defuser,ok:true});later(6000,after)}}
  function boom(){G.phase='done';G.res='boom';G.seq++;ctx.stop();SND.crack();G.log.push({id:G.defuser,ok:false});later(6000,after)}
  function after(){if(G.n>=nb)return finish();nextBox()}
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const rows=roster.map(id=>{const mine=G.log.filter(x=>x.id===id);return{id,score:mine.length?mine.map(x=>x.ok?'✅':'💥').join(' '):'📖',win:G.won*2>=nb}});
    setTimeout(()=>ctx.over({title:G.won===nb?'Every box defused!':G.won?'{n} of {m} boxes defused':'Kaboom! No boxes defused',v:{n:G.won,m:nb},sub:t('Great teamwork!'),rows}),1200);
  }
  const mIcon={wires:'〰️',button:'🔴',keys:'🔣',screen:'🔢'};
  return{
    start(){nextBox()},
    tick(){
      if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='live'){const s=Math.ceil(ctx.left()/1000);if(s!==G.lastSec){G.lastSec=s;if(s<=10&&s>0)SND.tick();ctx.draw()}}
    },
    render(){
      const b=G.bomb,dn=esc(name(G.defuser));
      const strikes=b?`<div class="bstrikes">${[0,1,2].map(i=>`<span class="${i<b.strikes?'on':''}">✖</span>`).join('')}</div>`:'';
      const head=`<div class="topline"><span class="pill">${t('Box {a} of {b}',{a:G.n,b:nb})}</span><span class="pill">✅ ${G.won}</span><span class="sp"></span>${G.phase==='ready'?ctx.clock():''}</div>`;
      if(G.phase==='ready')return`${head}<div class="stage"><h1>${t('{p} holds the box!',{p:`<span style="color:${P(G.defuser)?.color}">${dn}</span>`})}</h1>
        <h2>${t('{p}: only you can see the box. Describe it out loud. Everyone else: open the manual on your phone and tell {p} what to do.',{p:dn})}</h2>${ART.replace('<svg','<svg style="width:220px"')}
        <p class="muted">${t('Starts when {p} taps Start, or when the timer runs out.',{p:dn})}</p></div>`;
      const left=G.phase==='live'?ctx.left():0;
      const mods=`<div class="bmods">${b.mods.map(m=>`<div class="bmod ${m.solved?'ok':''}">${mIcon[m.type]}<b>${m.solved?'✔':''}</b></div>`).join('')}</div>`;
      if(G.phase==='live')return`${head}<div class="stage"><div class="bclock ${left<30000?'hurry':''} ${Date.now()-G.flash<900?'hit':''}">${fmt(left)}</div>${strikes}${mods}
        <h2>${t('{p} is defusing. Talk fast, keep calm!',{p:dn})}</h2></div>`;
      if(G.phase==='done')return`${head}<div class="stage">${G.res==='safe'?`<div class="banner pop" style="background:#2f9e44;color:#fff;border-color:transparent">${t('Defused! Nice work.')}</div>`
        :`<div class="bboom pop">💥</div><div class="banner pop" style="background:#e03131;color:#fff;border-color:transparent">${t('KABOOM!')}</div>`}${strikes}${mods}</div>`;
      return`${head}<div class="stage"><h1>${t('All done!')}</h1></div>`;
    },
    timeout(){if(G.phase==='ready')arm();else if(G.phase==='live')boom();ctx.draw();ctx.push()},
    msg(p,d){
      const me=p.id;
      if(d.a==='start'&&G.phase==='ready'&&me===G.defuser){arm();ctx.draw();ctx.push();return}
      if(G.phase!=='live'||me!==G.defuser)return;
      const m=G.bomb.mods[d.m];if(!m||m.solved)return;
      if(d.a==='cut'&&m.type==='wires'){const w=+d.w;if(m.cut.includes(w)||!(w>=0&&w<m.w.length))return;m.cut.push(w);if(w===m.ans)solved(m);else strike()}
      else if(d.a==='btn'&&m.type==='button'){
        if(m.ans==='tap')d.hold?strike():solved(m);
        else if(!d.hold)strike();
        else{const need=String(STRIP[m.strip]);String(d.at||'').includes(need)?solved(m):strike()}
      }
      else if(d.a==='key'&&m.type==='keys'){const s=m.syms[+d.k];if(s===undefined)return;if(s===m.order[m.done]){m.done++;SND.pop();if(m.done>=4)solved(m)}else if(!m.order.slice(0,m.done).includes(s))strike()}
      else if(d.a==='scr'&&m.type==='screen'){const i=+d.i;if(i===screenAnswer(m)){m.stage++;SND.pop();if(m.stage>=3)solved(m);else Object.assign(m,rollScreen())}else{strike();m.stage=0;Object.assign(m,rollScreen())}}
      else return;
      G.seq++;ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,def=me===G.defuser,b=G.bomb;
      const base={def,dname:name(G.defuser),n:G.n,nb,bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ready')return{...base,v:'ready',k:'r'+G.n+(def?'d':'')};
      const strikes=b.strikes,rem=G.phase==='live'?ctx.left():0;
      if(G.phase==='done')return{...base,v:'done',k:'d'+G.n,timed:false,res:G.res,strikes};
      if(!def)return{...base,v:'manual',k:'m'+G.n,timed:false,strikes,rem,nmods};
      const mods=b.mods.map(m=>{const o={type:m.type,solved:m.solved};
        if(m.type==='wires'){o.w=m.w;o.cut=m.cut}
        if(m.type==='button'){o.color=m.color;o.label=m.label;o.strip=m.strip}
        if(m.type==='keys'){o.syms=m.syms;o.pressed=m.order.slice(0,m.done)}
        if(m.type==='screen'){o.stage=m.stage;o.disp=m.disp;o.labels=m.labels}
        return o});
      return{...base,v:'box',k:'b'+G.n+':'+G.seq,timed:false,strikes,rem,serial:b.serial,mods};
    }
  };
}

// ---------- phone ----------
const cname=c=>L(COLORS[c]);
function manualHTML(){
  const es=LANG==='es',o=i=>es?ORD_ES[i]:ORD[i];
  const C=c=>`<b style="color:${c==='white'?'#868e96':c==='yellow'?'#e8a200':HEX[c]}">${esc(cname(c))}</b>`;
  const lab=l=>`<b>${l}</b>`;
  const sec=(ic,title,body)=>`<details class="bman" open><summary>${ic} ${title}</summary>${body}</details>`;
  const wires=es?`<p>Cuenta los cables de arriba a abajo. Sigue la <b>primera</b> regla que se cumpla.</p>
   <h4>3 cables</h4><ol><li>Si el primero es ${C('yellow')}, corta el tercero.</li><li>Si no hay ${C('blue')}, corta el segundo.</li><li>Si no, corta el primero.</li></ol>
   <h4>4 cables</h4><ol><li>Si hay más de un ${C('red')} y el último dígito del número de serie es impar, corta el último ${C('red')}.</li><li>Si el cuarto es ${C('black')}, corta el primero.</li><li>Si hay exactamente un ${C('green')}, corta el segundo.</li><li>Si no, corta el cuarto.</li></ol>
   <h4>5 cables</h4><ol><li>Si no hay ${C('yellow')}, corta el tercero.</li><li>Si el primero y el último son del mismo color, corta el quinto.</li><li>Si el último dígito del número de serie es par, corta el segundo.</li><li>Si no, corta el cuarto.</li></ol>
   <h4>6 cables</h4><ol><li>Si hay más de dos ${C('white')}, corta el cuarto.</li><li>Si no hay ${C('black')}, corta el sexto.</li><li>Si el número de serie tiene una vocal (A E I O U), corta el primero.</li><li>Si no, corta el quinto.</li></ol>`
   :`<p>Count the wires from top to bottom. Follow the <b>first</b> rule that is true.</p>
   <h4>3 wires</h4><ol><li>If the first wire is ${C('yellow')}, cut the third.</li><li>If there are no ${C('blue')} wires, cut the second.</li><li>Otherwise, cut the first.</li></ol>
   <h4>4 wires</h4><ol><li>If there is more than one ${C('red')} wire and the last digit of the serial number is odd, cut the last ${C('red')} wire.</li><li>If the fourth wire is ${C('black')}, cut the first.</li><li>If there is exactly one ${C('green')} wire, cut the second.</li><li>Otherwise, cut the fourth.</li></ol>
   <h4>5 wires</h4><ol><li>If there are no ${C('yellow')} wires, cut the third.</li><li>If the first and last wires are the same color, cut the fifth.</li><li>If the last digit of the serial number is even, cut the second.</li><li>Otherwise, cut the fourth.</li></ol>
   <h4>6 wires</h4><ol><li>If there are more than two ${C('white')} wires, cut the fourth.</li><li>If there are no ${C('black')} wires, cut the sixth.</li><li>If the serial number has a vowel (A E I O U), cut the first.</li><li>Otherwise, cut the fifth.</li></ol>`;
  const bl=l=>`${lab(l)} (${LABEL_ES[l]})`;
  const button=(es?`<p>Sigue la <b>primera</b> regla que se cumpla. <b>Tocar</b> = presiona y suelta rápido. <b>Mantener</b> = deja el dedo encima.</p><ol>
   <li>Si el botón es ${C('blue')} y dice ${bl('GO')}, tócalo.</li><li>Si dice ${bl('STOP')}, mantenlo.</li><li>Si es ${C('yellow')}, tócalo.</li><li>Si el número de serie tiene un 7, mantenlo.</li><li>Si es ${C('red')} y dice ${bl('PUSH')}, tócalo.</li><li>Si no, mantenlo.</li></ol>
   <h4>Al mantenerlo</h4><p>Se enciende una franja de color. Suelta cuando el reloj tenga este número en cualquier lugar:</p>`
   :`<p>Follow the <b>first</b> rule that is true. <b>Tap</b> = press and let go fast. <b>Hold</b> = keep your finger on it.</p><ol>
   <li>If the button is ${C('blue')} and says ${bl('GO')}, tap it.</li><li>If it says ${bl('STOP')}, hold it.</li><li>If it is ${C('yellow')}, tap it.</li><li>If the serial number has a 7, hold it.</li><li>If it is ${C('red')} and says ${bl('PUSH')}, tap it.</li><li>Otherwise, hold it.</li></ol>
   <h4>When holding</h4><p>A colored strip lights up. Let go when the timer shows this number anywhere:</p>`)
   +`<ul>${Object.entries(STRIP).map(([c,n])=>`<li>${C(c)} → <b>${n}</b></li>`).join('')}</ul>`;
  const keys=(es?`<p>El teclado tiene 4 símbolos. Busca la <b>única</b> columna que tiene los cuatro. Presiónalos en el orden de esa columna, de arriba a abajo.</p>`
   :`<p>The keypad has 4 symbols. Find the <b>one</b> column that has all four. Press them in that column's order, top to bottom.</p>`)
   +`<div class="bcols">${COLS.map(c=>`<div>${c.map(s=>`<span>${s}</span>`).join('')}</div>`).join('')}</div>`;
  const rule=([k,v])=>k==='p'?(es?`presiona el botón en la posición <b>${v}</b> (de izquierda a derecha)`:`press the button in position <b>${v}</b> (from the left)`):(es?`presiona el botón que dice <b>${v}</b>`:`press the button labeled <b>${v}</b>`);
  const screen=(es?`<p>La pantalla muestra un número y hay 4 botones con números. Hay 3 etapas: el que tiene la caja ve <b>Etapa 1 de 3</b> y una luz amarilla en la etapa actual. ¡Pregúntale en qué etapa va! Un error te regresa a la etapa 1.</p>`
   :`<p>The screen shows a number, and there are 4 numbered buttons. There are 3 stages: the box holder sees <b>Stage 1 of 3</b> and a yellow light for the stage they're on. Ask them which stage it is! A mistake sends you back to stage 1.</p>`)
   +SCREEN.map((st,i)=>`<h4>${es?'Etapa':'Stage'} ${i+1}</h4><ul>${[1,2,3,4].map(d=>`<li>${es?'Pantalla':'Screen'} <b>${d}</b>: ${rule(st[d])}</li>`).join('')}</ul>`).join('');
  return sec('〰️',es?'Cables':'Wires',wires)+sec('🔴',es?'El botón':'The button',button)+sec('🔣',es?'Teclado de símbolos':'Symbol keypad',keys)+sec('🔢',es?'Pantalla de números':'Number screen',screen)
   +`<p class="muted" style="margin:6px 0 0">${es?'Pregunta al que tiene la caja por el número de serie: lo necesitarás.':'Ask the box holder for the serial number: you will need it.'}</p>`;
}
function boxHTML(S){
  const mod=(m,i,inner,title)=>`<div class="bbox ${m.solved?'ok':''}" data-mod="${i}"><div class="bbh">${title}${m.solved?' ✔':''}</div>${inner}</div>`;
  return S.mods.map((m,i)=>{
    if(m.type==='wires')return mod(m,i,`<div class="bwires">${m.w.map((c,j)=>`<button class="bwire ${m.cut.includes(j)?'cut':''}" data-cut="${j}" ${m.solved||m.cut.includes(j)?'disabled':''} aria-label="${esc(cname(c))}">${j+1}<span style="background:${HEX[c]}"></span></button>`).join('')}</div>`,t('Wires'));
    if(m.type==='button')return mod(m,i,`<div class="bbtnrow"><button class="bbig" id="bb${i}" data-bm="${i}" style="background:${HEX[m.color]};color:${['white','yellow'].includes(m.color)?'#111':'#fff'}" ${m.solved?'disabled':''}>${m.label}<small>${LABEL_ES[m.label]}</small></button><div class="bstrip" id="bs${i}" data-c="${m.strip}"></div></div>`,t('Button'));
    if(m.type==='keys')return mod(m,i,`<div class="bkeys">${m.syms.map((s,j)=>`<button data-key="${j}" class="${m.pressed.includes(s)?'lit':''}" ${m.solved?'disabled':''}>${s}</button>`).join('')}</div>`,t('Keypad'));
    return mod(m,i,`<div class="bscr"><div class="bdisp">${m.solved?'✔':m.disp}</div><div class="blights">${[0,1,2].map(k=>`<span class="${k<m.stage||m.solved?'on':k===m.stage?'now':''}"></span>`).join('')}</div><b class="bstage">${m.solved?'✔':t('Stage {n} of 3',{n:m.stage+1})}</b></div><div class="bkeys">${m.labels.map((l,j)=>`<button data-scr="${j}" ${m.solved?'disabled':''}>${l}</button>`).join('')}</div>`,t('Screen'));
  }).join('');
}
const phone={
  render(S,api,el){
    clearInterval(api.mem.iv);
    const strikes=`<div class="bstrikes sm">${[0,1,2].map(i=>`<span class="${i<(S.strikes||0)?'on':''}">✖</span>`).join('')}</div>`;
    if(S.v==='ready'){
      el.innerHTML=S.def?`<h1 class="hmsg">${t('You hold the box!')}</h1><p class="muted" style="margin:0">${t('Only you can see it. Describe what you see out loud, and do what your team tells you. Do not show your screen!')}</p><div class="grow"></div><button class="pri wide" id="bgo">${t('Start')}</button>`
        :`<h1 class="hmsg">${t('{p} holds the box',{p:esc(S.dname)})}</h1><p class="muted" style="margin:0">${t('You have the manual. Do not look at their screen! Ask what they see and tell them what to do.')}</p><div class="bmanual">${manualHTML()}</div>`;
      const g=el.querySelector('#bgo');if(g)g.onclick=()=>{g.disabled=true;api.sure({a:'start'})};return;
    }
    if(S.v==='done'){el.innerHTML=`<div class="center"><h1 class="hmsg" style="font-size:40px">${S.res==='safe'?'✅ '+t('Defused! Nice work.'):'💥 '+t('KABOOM!')}</h1></div>`;return}
    if(S.v==='end'){el.innerHTML=`<div class="center"><h1 class="hmsg">${t('All done!')}</h1></div>`;return}
    api.mem.end=performance.now()+(S.rem||0);
    if(S.v==='manual'){
      const open=[...el.querySelectorAll('details.bman')].map(d=>d.open);
      el.innerHTML=`<div class="card hphead"><b>📖 ${t('Manual')}</b><span class="bclock sm" id="bcl">${fmt(S.rem)}</span>${strikes}</div><div class="bmanual">${manualHTML()}</div>`;
      if(open.length)el.querySelectorAll('details.bman').forEach((d,i)=>d.open=!!open[i]);
    }else{
      el.innerHTML=`<div class="card hphead bhead"><span>${t('Serial')} <b class="bser">${S.serial}</b></span><span class="bclock sm" id="bcl">${fmt(S.rem)}</span>${strikes}</div>${boxHTML(S)}`;
      el.querySelectorAll('[data-cut]').forEach(b=>b.onclick=()=>{b.disabled=true;b.classList.add('cut');api.send({a:'cut',m:+b.closest('[data-mod]').dataset.mod,w:+b.dataset.cut})});
      el.querySelectorAll('[data-key]').forEach(b=>b.onclick=()=>{b.classList.add('lit');api.send({a:'key',m:+b.closest('[data-mod]').dataset.mod,k:+b.dataset.key})});
      el.querySelectorAll('[data-scr]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-scr]').forEach(x=>x.disabled=true);api.send({a:'scr',m:+b.closest('[data-mod]').dataset.mod,i:+b.dataset.scr})});
      el.querySelectorAll('[data-bm]').forEach(b=>{const i=+b.dataset.bm,st=el.querySelector('#bs'+i);let t0=0,tm=null;
        b.oncontextmenu=e=>e.preventDefault();
        b.onpointerdown=e=>{e.preventDefault();if(b.disabled)return;t0=performance.now();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('down');tm=setTimeout(()=>{st.style.background=HEX[st.dataset.c];st.classList.add('on')},450)};
        const up=e=>{if(!t0)return;e.preventDefault();clearTimeout(tm);const held=performance.now()-t0>=450;t0=0;b.classList.remove('down');st.classList.remove('on');st.style.background='';
          const at=(el.querySelector('#bcl')||{}).textContent||'';b.disabled=true;api.send({a:'btn',m:i,hold:held,at})};
        b.onpointerup=up;b.onpointercancel=up});
    }
    api.mem.iv=setInterval(()=>{const c=el.querySelector('#bcl');if(!c){clearInterval(api.mem.iv);return}c.textContent=fmt(api.mem.end-performance.now())},200);
  },
  update(S,api,el){if(S.rem!=null)api.mem.end=performance.now()+S.rem;const st=el.querySelector('.bstrikes');if(st&&S.strikes!=null)st.querySelectorAll('span').forEach((x,i)=>x.classList.toggle('on',i<S.strikes))}
};
registerGame({id:'bomb',name:'Tick Tock Box',coop:true,tag:'One player holds a ticking box. Everyone else has the manual. Talk them through it!',players:[2,12],art:ART,
  how:['Each round one player <b>holds the box</b>: only their phone shows it (wires, a big button, a symbol keypad, a number screen). Don\'t show your screen!','Everyone else gets the <b>manual</b> on their phone, in their own language. They can\'t see the box.','The box holder describes what they see. The team finds the right rule and says what to do. Ask for the <b>serial number</b>: some rules need it.','Solve every part before the timer runs out. Three mistakes (✖✖✖) and it goes boom. Then the box passes to the next player.'],
  howEs:['En cada ronda un jugador <b>tiene la caja</b>: solo su teléfono la muestra (cables, un botón grande, un teclado de símbolos, una pantalla de números). ¡No enseñes tu pantalla!','Todos los demás tienen el <b>manual</b> en su teléfono, en su propio idioma. No pueden ver la caja.','El que tiene la caja describe lo que ve. El equipo busca la regla correcta y le dice qué hacer. Pidan el <b>número de serie</b>: algunas reglas lo necesitan.','Resuelvan todas las partes antes de que se acabe el tiempo. Tres errores (✖✖✖) y explota. Luego la caja pasa al siguiente jugador.'],
  settings:[{k:'boxes',label:'Boxes',opts:[[2,'2'],[3,'3'],[5,'5']],def:3},{k:'mins',label:'Time per box',opts:[[3,'3 min'],[4,'4 min'],[5,'5 min']],def:5},
    {k:'mods',label:'Parts per box',opts:[[2,'2 (easy)'],[3,'3'],[4,'4 (all)']],def:3}],
  create,phone});
})();
