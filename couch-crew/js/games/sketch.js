/* Sketch Dash: one player draws a secret word on their phone, the drawing appears live on the TV,
   and everyone else races to type the word. Guesses count in English OR Spanish, so mixed groups play together. */
(()=>{
const W=(en,es)=>[en,es];
// easy-to-draw things, [English, Spanish]
const WORDS=[
 W('cat','gato'),W('dog','perro'),W('fish','pez'),W('bird','pájaro'),W('horse','caballo'),W('cow','vaca'),W('pig','cerdo'),W('snake','serpiente'),W('turtle','tortuga'),W('spider','araña'),
 W('elephant','elefante'),W('giraffe','jirafa'),W('rabbit','conejo'),W('frog','rana'),W('butterfly','mariposa'),W('octopus','pulpo'),W('shark','tiburón'),W('owl','búho'),W('duck','pato'),W('snail','caracol'),
 W('apple','manzana'),W('banana','plátano'),W('pizza','pizza'),W('taco','taco'),W('ice cream','helado'),W('cake','pastel'),W('egg','huevo'),W('cheese','queso'),W('carrot','zanahoria'),W('watermelon','sandía'),
 W('corn','elote'),W('cookie','galleta'),W('bread','pan'),W('hot dog','hot dog'),W('pineapple','piña'),W('grapes','uvas'),W('lemon','limón'),W('cherry','cereza'),W('donut','dona'),W('coffee','café'),
 W('house','casa'),W('car','carro'),W('bike','bicicleta'),W('boat','barco'),W('plane','avión'),W('train','tren'),W('bus','autobús'),W('rocket','cohete'),W('bridge','puente'),W('castle','castillo'),
 W('tree','árbol'),W('flower','flor'),W('sun','sol'),W('moon','luna'),W('star','estrella'),W('cloud','nube'),W('rain','lluvia'),W('rainbow','arcoíris'),W('mountain','montaña'),W('volcano','volcán'),
 W('island','isla'),W('beach','playa'),W('snowman','muñeco de nieve'),W('fire','fuego'),W('cactus','cactus'),W('leaf','hoja'),W('lightning','rayo'),W('wave','ola'),W('ocean','mar'),W('desert','desierto'),
 W('chair','silla'),W('table','mesa'),W('bed','cama'),W('door','puerta'),W('window','ventana'),W('lamp','lámpara'),W('clock','reloj'),W('phone','teléfono'),W('key','llave'),W('book','libro'),
 W('pencil','lápiz'),W('scissors','tijeras'),W('umbrella','paraguas'),W('glasses','lentes'),W('hat','sombrero'),W('shoe','zapato'),W('shirt','camisa'),W('sock','calcetín'),W('ring','anillo'),W('crown','corona'),
 W('guitar','guitarra'),W('drum','tambor'),W('ball','pelota'),W('kite','papalote'),W('balloon','globo'),W('gift','regalo'),W('candle','vela'),W('robot','robot'),W('ghost','fantasma'),W('dragon','dragón'),
 W('pirate','pirata'),W('king','rey'),W('witch','bruja'),W('angel','ángel'),W('alien','extraterrestre'),W('heart','corazón'),W('eye','ojo'),W('hand','mano'),W('tooth','diente'),W('nose','nariz'),
 W('piñata','piñata'),W('sombrero hat','sombrero de charro'),W('tortilla','tortilla'),W('chili pepper','chile'),W('soccer','fútbol'),W('baseball','béisbol'),W('swimming pool','alberca'),W('tent','casa de campaña'),W('ladder','escalera'),W('anchor','ancla'),
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="10" width="70" height="56" rx="6" fill="#fff" stroke="#0c8599" stroke-width="4"/><path d="M22 52c6-16 12-22 18-10s10 6 16-14" stroke="#e03131" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="62" cy="24" r="6" fill="#f4c542"/><rect x="72" y="46" width="38" height="22" rx="11" fill="#0c8599"/><text x="91" y="61" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#fff">?!</text><path d="M84 18l18 18-6 6-18-18z" fill="#f08c00"/><path d="M78 12l6 6-6 0z" fill="#1d2b3a"/></svg>`;

// compare guesses without accents, case, articles or a plural s
const fold=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const ART_RX=/^(the|a|an|el|la|los|las|un|una|unos|unas) /;
const core=s=>{let x=fold(s).replace(ART_RX,'');return x.replace(/ /g,'')};
const sing=x=>x.replace(/(es|s)$/,'');
function lev(a,b){if(a===b)return 0;const m=a.length,n=b.length;if(!m||!n)return m||n;let p=Array.from({length:n+1},(_,i)=>i);
  for(let i=1;i<=m;i++){const c=[i];for(let j=1;j<=n;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[n]}
// 2 = right, 1 = close, 0 = no
function judge(guess,word){
  const g=core(guess);if(!g)return 0;let best=0;
  for(const w of word){const c=core(w);if(!c)continue;
    if(g===c||sing(g)===sing(c))return 2;
    const d=lev(g,c);if(c.length>=6&&d<=1)return 2;if(d<=(c.length>=8?3:2))best=1}
  return best;
}
const nl=w=>w.replace(/ /g,'').length;
const blanks=(w,rev)=>[...w].map((ch,i)=>ch===' '?'  ':rev.includes(i)?ch.toUpperCase():'_').join(' ');

function create(ctx,roster,set){
  const P=ctx.P,on=id=>P(id)&&P(id).connected!==false,name=id=>P(id)?P(id).name:'?';
  const drawers=shuffle(roster.filter(id=>!(P(id)&&P(id).bot)));
  const rounds=+set.rounds||1,time=+set.time||80;
  const order=[];for(let r=0;r<rounds;r++)order.push(...drawers);
  const deck=shuffle(WORDS);let di=0;
  const G={phase:'pick',ti:-1,drawer:null,opts:[],word:null,ops:[],got:{},close:{},feed:[],score:{},gain:{},rev:[[],[]],start:0,hints:0,seq:0,hold:0,after:null};
  roster.forEach(id=>G.score[id]=0);
  const guessers=()=>roster.filter(id=>id!==G.drawer&&!(P(id)&&P(id).bot));
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function nextTurn(){
    G.ti++;if(G.ti>=order.length)return finish();
    G.drawer=order[G.ti];if(!on(G.drawer))return nextTurn();
    G.opts=[deck[di++%deck.length],deck[di++%deck.length],deck[di++%deck.length]];
    G.phase='pick';G.word=null;G.ops=[];G.cleared=null;G.got={};G.close={};G.feed=[];G.gain={};G.rev=[[],[]];G.hints=0;G.seq++;ctx.timer(20);SND.whoosh();
  }
  function choose(i){if(G.phase!=='pick')return;G.word=G.opts[i]||G.opts[0];G.phase='draw';G.start=Date.now();G.seq++;ctx.timer(time);SND.pop()}
  function hint(){
    // reveal one more letter in each language
    G.word.forEach((w,k)=>{const free=[...w].map((c,i)=>i).filter(i=>w[i]!==' '&&!G.rev[k].includes(i));if(free.length>1)G.rev[k].push(pick(free))});G.hints++;SND.ding();
  }
  function reveal(){
    if(G.phase!=='draw')return;G.phase='reveal';ctx.stop();G.seq++;
    const n=Object.keys(G.got).length;const dpts=Math.min(10,n*3);G.score[G.drawer]+=dpts;G.gain[G.drawer]=dpts;
    SND[n?'fanfare':'buzz']();later(6500,()=>nextTurn());
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const rows=roster.map(id=>({id,score:G.score[id]})).sort((a,b)=>b.score-a.score);const top=rows[0].score;rows.forEach(r=>r.win=r.score===top);
    setTimeout(()=>ctx.over({title:'{p} wins!',v:{p:rows.filter(r=>r.win).map(r=>name(r.id)).join(' & ')},rows}),1200);
  }
  const say=(o)=>{G.feed.push(o);if(G.feed.length>40)G.feed.shift()};
  return{
    start(){if(!drawers.length)return finish();nextTurn()},
    tick(){const now=Date.now();
      if(G.hold&&now>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='draw'){const f=(now-G.start)/(time*1000);if((G.hints===0&&f>=.5)||(G.hints===1&&f>=.75)){hint();ctx.draw();ctx.push()}
        if(!on(G.drawer)&&now-G.start>8000&&!G.ops.length){reveal();ctx.draw();ctx.push()}}
    },
    timeout(){if(G.phase==='pick')choose(0);else if(G.phase==='draw')reveal();ctx.draw();ctx.push()},
    render(){
      const chips=roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>ctx.chip(P(id),id===G.drawer&&G.phase!=='end'?'turn':G.got[id]?'':'',` <em>${G.score[id]}</em>${G.got[id]?' ✓':''}${id===G.drawer?' ✏️':''}`)).join('');
      const head=`<div class="topline"><div class="chips">${chips}</div><span class="sp"></span>${G.phase!=='reveal'&&G.phase!=='end'?ctx.clock():''}</div>`;
      if(G.phase==='pick')return`${head}<div class="stage"><div class="easel sk"><canvas id="easel"></canvas></div><h1>${t('{p} is choosing a word to draw…',{p:`<span style="color:${P(G.drawer)?.color}">${esc(name(G.drawer))}</span>`})}</h1></div>`;
      const w=G.word;
      const hintRow=G.phase==='reveal'?`<div class="skword pop"><b>${esc(w[0].toUpperCase())}</b>${w[1]!==w[0]?`<span>${esc(w[1].toUpperCase())}</span>`:''}</div>`
        :`<div class="skhint"><div><small>English · ${nl(w[0])}</small><b>${esc(blanks(w[0],G.rev[0]))}</b></div>${w[1]!==w[0]?`<div><small>Español · ${nl(w[1])}</small><b>${esc(blanks(w[1],G.rev[1]))}</b></div>`:''}</div>`;
      const feed=G.feed.slice(-9).map(f=>`<li class="${f.k}">${f.k==='got'?`<b>${esc(f.n)}</b> ${t('got it!')} <em>+${f.p}</em>`:f.k==='close'?`<b>${esc(f.n)}</b> ${t('is close!')}`:`<b>${esc(f.n)}:</b> ${esc(f.txt)}`}</li>`).join('');
      const res=G.phase==='reveal'?`<div class="banner">${Object.keys(G.got).length?t('{n} guessed it! {p} gets +{d} for drawing.',{n:Object.keys(G.got).length,p:esc(name(G.drawer)),d:G.gain[G.drawer]||0}):t('Nobody got it!')}</div>`:'';
      return`${head}<div class="sklay"><div class="skmain">${hintRow}<div class="easel sk"><canvas id="easel"></canvas></div>${res}</div>
        <aside class="skfeed"><h3>${t('Guesses')}</h3><ul>${feed||`<li class="muted">${t('Type your guess on your phone, in English or Spanish!')}</li>`}</ul></aside></div>`;
    },
    mounted(){const cv=$('#easel');if(!cv)return;if(G.ops.length&&G.ops.length!==G.lastN&&G.phase==='draw'&&!G.ops[G.ops.length-1].f)paintLast(cv,G.ops);else paintCanvas(cv,G.ops,false);G.lastN=G.ops.length},
    msg(p,d){
      const id=p.id;
      if(d.a==='pick'&&id===G.drawer)choose(d.i|0);
      else if(d.a==='stroke'&&id===G.drawer&&G.phase==='draw'&&G.ops.length<400){
        const pts=(Array.isArray(d.p)?d.p:[]).slice(0,1600).map(v=>Math.max(0,Math.min(800,v|0)));if(pts.length<2)return;
        const c=/^#[0-9a-f]{6}$/i.test(d.c||'')?d.c.toLowerCase():'#1b1b1b',w=SIZES.includes(d.w)?d.w:10,op=d.f?{c,f:1,p:pts.slice(0,2)}:{c,w,p:pts};
        if(!d.f&&BRUSHES.includes(d.b)&&d.b!=='pen')op.b=d.b;G.ops.push(op);G.cleared=null}
      else if(d.a==='undo'&&id===G.drawer&&G.phase==='draw'){if(!G.ops.length&&G.cleared){G.ops=G.cleared;G.cleared=null}else G.ops.pop()}
      else if(d.a==='clear'&&id===G.drawer&&G.phase==='draw'){if(G.ops.length)G.cleared=G.ops;G.ops=[]}
      else if(d.a==='guess'&&G.phase==='draw'&&id!==G.drawer&&!G.got[id]){
        const txt=String(d.txt||'').trim().slice(0,40);if(!txt)return;
        const r=judge(txt,G.word);
        if(r===2){const n=Object.keys(G.got).length;const pts=Math.max(3,10-2*n);G.got[id]=pts;G.score[id]+=pts;say({k:'got',n:name(id),p:pts});SND.ding();
          if(guessers().filter(on).every(x=>G.got[x]))reveal()}
        else if(r===1){G.close[id]=(G.close[id]||0)+1;say({k:'close',n:name(id)});SND.pop()}
        else say({k:'miss',n:name(id),txt});
        G.last={id,r,seq:(G.last?G.last.seq:0)+1};
      }
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,isD=me===G.drawer,es=LANG==='es';
      const base={round:G.ti+1,of:order.length,dname:name(G.drawer),sc:G.score[me],bk:G.seq,drawer:isD};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='pick')return isD?{...base,v:'pick',k:'pk'+G.ti,opts:G.opts,timed:true}:{...base,v:'wait',k:'pw'+G.ti,timed:false};
      if(G.phase==='reveal')return{...base,v:'reveal',k:'rv'+G.ti,timed:false,word:G.word,got:G.got[me]||0,dpts:isD?G.gain[me]:0};
      if(isD)return{...base,v:'draw',k:'dr'+G.ti,word:G.word,n:G.ops.length,got:Object.keys(G.got).length,timed:true};
      return{...base,v:'guess',k:'gs'+G.ti+(G.got[me]?'y':''),ops:G.ops,got:G.got[me]||0,
        hint:[blanks(G.word[0],G.rev[0]),blanks(G.word[1],G.rev[1])],same:G.word[0]===G.word[1],word:G.got[me]?G.word:null,
        mine:G.feed.filter(f=>f.n===name(me)).slice(-4).map(f=>({k:f.k,txt:f.txt||''})),timed:true};
    }
  };
}
// TV: draw old strokes at once, then animate the newest one
function paintLast(cv,ops){
  const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);
  const Wd=Math.max(200,Math.round((r.width||400)*dpr));const Hd=Math.round(Wd*.75);cv.width=Wd;cv.height=Hd;
  const dr=makeDrawer(cv.getContext('2d'),ops,Wd,Hd);const last=ops[ops.length-1].p.length/2;
  dr.step(dr.total-last);let did=0;const t0=performance.now(),dur=Math.min(900,200+last*6);
  const tick=t=>{const f=Math.min(1,(t-t0)/dur);const want=f>=1?last:Math.floor(last*f);if(want>did){dr.step(want-did);did=want}if(f<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}

const phone={
  render(S,api,el){
    if(S.v==='pick'){
      el.innerHTML=`<h1>${t('Your turn to draw! Pick a word:')}</h1><div class="list">${S.opts.map((w,i)=>`<button class="skopt" data-i="${i}"><b>${esc(w[0])}</b>${w[1]!==w[0]?`<small>${esc(w[1])}</small>`:''}</button>`).join('')}</div>
        <p class="muted">${t("Only you see these. Don't say the word or write letters!")}</p>`;
      el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);api.sure({a:'pick',i:+b.dataset.i})});
    }else if(S.v==='wait'){
      el.innerHTML=`<div class="center"><h1>${t('{p} is choosing a word…',{p:esc(S.dname)})}</h1><p class="muted" style="font-size:18px">${t('Get ready to guess! Type in English or Spanish.')}</p></div>`;
    }else if(S.v==='draw')drawPad(S,api,el);
    else if(S.v==='guess'){
      el.innerHTML=`<div class="skph"><div class="skhint sm" id="hn"></div>
        <div class="pad sm"><canvas id="cv"></canvas></div>
        ${S.got?`<div class="card" style="text-align:center"><h2 style="margin:0;color:#0f5a26">${t('You got it! +{n}',{n:S.got})}</h2><b style="font-size:22px">${esc(S.word[0])}${S.word[1]!==S.word[0]?' · '+esc(S.word[1]):''}</b><p class="muted" style="margin:4px 0 0">${t('Shh! Let the others keep guessing.')}</p></div>`
        :`<form id="gf" class="row2"><input id="gi" maxlength="40" autocomplete="off" autocapitalize="off" enterkeyhint="send" placeholder="${t('Your guess (English or Spanish)')}" style="font-size:20px"><button class="pri" style="flex:0 0 90px">${t('Guess')}</button></form><ul class="skmine" id="mine"></ul>`}</div>`;
      const f=el.querySelector('#gf');
      if(f){const i=el.querySelector('#gi');f.onsubmit=e=>{e.preventDefault();const v=i.value.trim();if(!v)return;api.send({a:'guess',txt:v});i.value='';i.focus()};setTimeout(()=>i.focus(),50)}
      api.mem.n=-1;phone.update(S,api,el);
    }else if(S.v==='reveal'){
      el.innerHTML=`<div class="center"><p class="muted" style="margin:0">${t('The word was')}</p><h1 style="font-size:40px;margin:4px 0">${esc(S.word[0])}</h1>${S.word[1]!==S.word[0]?`<h2 style="margin:0;opacity:.8">${esc(S.word[1])}</h2>`:''}
        <div class="pill" style="font-size:22px;margin-top:12px">${S.drawer?t('+{n} for your drawing',{n:S.dpts||0}):S.got?t('+{n} points',{n:S.got}):t('No points this time')}</div><p class="muted">${t('Score: {n}',{n:S.sc})}</p></div>`;
    }else el.innerHTML=`<div class="center"><h1>${t('Game over!')}</h1></div>`;
  },
  update(S,api,el){
    if(S.v==='guess'){
      const hn=el.querySelector('#hn');if(hn){const es=LANG==='es';const a=es?1:0,b=es?0:1;
        hn.innerHTML=`<div><small>${es?'Español':'English'} · ${S.hint[a].replace(/[ ]/g,'').length}</small><b>${esc(S.hint[a])}</b></div>${S.same?'':`<div class="o"><small>${es?'English':'Español'} · ${S.hint[b].replace(/[ ]/g,'').length}</small><b>${esc(S.hint[b])}</b></div>`}`}
      const m=el.querySelector('#mine');if(m)m.innerHTML=S.mine.slice().reverse().map(f=>`<li class="${f.k}">${f.k==='close'?t('So close! Keep trying.'):esc(f.txt)+' ✕'}</li>`).join('');
      if(S.ops.length!==api.mem.n){api.mem.n=S.ops.length;const cv=el.querySelector('#cv');if(cv)paintCanvas(cv,S.ops,false)}
    }
    if(S.v==='draw'){const g=el.querySelector('#gotn');if(g)g.textContent=t('{n} guessed it so far',{n:S.got})}
  }
};
const INK=['#1b1b1b','#ffffff','#e53935','#fb8c00','#fdd835','#43a047','#0e9f8e','#1e88e5','#8e24aa','#ec6aa0','#8d6e63','#9e9e9e'];
const SIZES=[4,10,22,44];
const ICON={
  pen:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 6l4 4" stroke="currentColor" stroke-width="2"/></svg>',
  erase:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 20h12M5 15l9-9 6 6-7 7H9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 11l6 6" stroke="currentColor" stroke-width="2"/></svg>',
  fill:'<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M5 11l7-7 7 7-7 7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M5 11h14" stroke="currentColor" stroke-width="2"/><path d="M20 15c0 0 2 2.6 2 4a2 2 0 01-4 0c0-1.4 2-4 2-4z" fill="currentColor"/></svg>'};
// Same drawing tools as Doodle Relay: 12 colors + any color, pen/eraser/fill, 4 sizes, 5 brushes, undo, clear all (tap twice, undo brings it back)
function drawPad(S,api,el){
  const st=api.mem.st=api.mem.st&&api.mem.st.ti===S.round?api.mem.st:{ti:S.round,ops:[],cleared:null,c:INK[0],w:SIZES[1],tool:'pen',brush:'pen',pick:'#0e6e62'};
  el.innerHTML=`<div class="skdraw"><div class="skword sm"><small>${t('Draw this:')}</small><b>${esc(S.word[0])}</b>${S.word[1]!==S.word[0]?`<span>${esc(S.word[1])}</span>`:''}</div>
    <div class="pad"><canvas id="cv"></canvas></div>
    <div class="sktools" id="sw">${INK.map((c,i)=>`<button class="sw" data-c="${c}" style="background:${c}" aria-label="${t('Color')} ${i+1}"></button>`).join('')}<label class="sw custom" style="--pc:${st.pick}" aria-label="${t('Pick any color')}"><input type="color" id="pick" value="${st.pick}"></label></div>
    <div class="sktools">${['pen','erase','fill'].map(k=>`<button class="tool ico" data-t="${k}" aria-label="${t({pen:'Pen',erase:'Eraser',fill:'Fill bucket'}[k])}">${ICON[k]}</button>`).join('')}<span class="sep"></span>${SIZES.map((z,i)=>`<button class="sz" data-s="${z}" aria-label="${t('Size')} ${i+1}"><span style="width:${Math.min(28,z*.7+4)}px;height:${Math.min(28,z*.7+4)}px"></span></button>`).join('')}</div>
    <div class="sktools brushes" id="br">${BRUSHES.map(b=>`<button class="chipb" data-b="${b}"><canvas width="88" height="40" data-bp="${b}"></canvas><span>${t({pen:'Pen',crayon:'Crayon',spray:'Spray',marker:'Marker',neon:'Neon'}[b])}</span></button>`).join('')}</div>
    <div class="sktools"><button class="tool" id="undo">↶ ${t('Undo')}</button><span class="muted" id="hint"></span><button class="tool clr" id="clr">${t('Clear all')}</button></div>
    <p class="muted" id="gotn" style="margin:0;text-align:center">${t('{n} guessed it so far',{n:S.got})}</p></div>`;
  const cv=el.querySelector('#cv');let ctx2,Wd,Hd,cur=null;const $$=q=>el.querySelectorAll(q);
  const hint=()=>{el.querySelector('#hint').textContent=st.tool==='erase'?t('Eraser: paints white'):st.tool==='fill'?t('Tap an area to fill it'):''};
  const mark=()=>{$$('.sw[data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===st.c));el.querySelector('.sw.custom').setAttribute('aria-pressed',st.c===st.pick&&!INK.includes(st.c));
    $$('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===st.tool));$$('.sz').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.s===st.w));
    $$('[data-b]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.b===st.brush));hint()};
  const preview=()=>$$('[data-bp]').forEach(c=>{const x=c.getContext('2d');x.clearRect(0,0,88,40);const k={c:st.c==='#ffffff'?'#1b1b1b':st.c,w:9,b:c.dataset.bp,p:[]};for(let i=0;i<=16;i++)k.p.push(10+i*4.25,20+Math.sin(i/2.6)*9);for(let i=0;i<k.p.length/2;i++)paintSeg(x,k,i,1)});
  const redraw=()=>drawStrokes(ctx2,st.ops,Wd,Hd);
  const size=()=>{const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);Wd=Math.round(r.width*dpr);Hd=Math.round(r.width*.75*dpr);cv.width=Wd;cv.height=Hd;ctx2=cv.getContext('2d',{willReadFrequently:true});redraw()};
  const pt=e=>{const r=cv.getBoundingClientRect();return[Math.max(0,Math.min(799,Math.round((e.clientX-r.left)/r.width*800))),Math.max(0,Math.min(599,Math.round((e.clientY-r.top)/r.height*600)))]};
  const toPen=()=>{if(st.tool!=='pen')st.tool='pen'};
  cv.onpointerdown=e=>{e.preventDefault();if(st.ops.length>=400)return;const p=pt(e);
    if(st.tool==='fill'){const op={c:st.c,f:1,p};st.ops.push(op);st.cleared=null;floodFill(ctx2,Wd,Hd,p[0]*Wd/800,p[1]*Wd/800,op.c);api.send({a:'stroke',c:op.c,f:1,p});return}
    try{cv.setPointerCapture(e.pointerId)}catch(_){}cur={c:st.tool==='erase'?'#ffffff':st.c,w:st.w,p};if(st.tool==='pen'&&st.brush!=='pen')cur.b=st.brush;paintSeg(ctx2,cur,0,Wd/800)};
  cv.onpointermove=e=>{if(!cur)return;e.preventDefault();const p=cur.p;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];const from=p.length/2;
    for(const ev of (evs.length?evs:[e])){const[x,y]=pt(ev);const dx=x-p[p.length-2],dy=y-p[p.length-1];if(dx*dx+dy*dy>=9&&p.length<1600)p.push(x,y)}
    ctx2.lineCap='round';ctx2.lineJoin='round';for(let i=from;i<p.length/2;i++)paintSeg(ctx2,cur,i,Wd/800)};
  const end=()=>{if(!cur)return;const k=cur;cur=null;if(k.p.length===2)k.p.push(k.p[0]+1,k.p[1]);st.ops.push(k);st.cleared=null;api.send({a:'stroke',c:k.c,w:k.w,b:k.b,p:k.p})};
  cv.onpointerup=end;cv.onpointercancel=end;cv.onpointerleave=end;
  for(const ty of ['touchstart','touchmove'])cv.addEventListener(ty,e=>e.preventDefault(),{passive:false});
  cv.addEventListener('contextmenu',e=>e.preventDefault());
  const pickColor=c=>{st.c=c;if(st.tool==='erase')st.tool='pen';preview();mark()};
  el.querySelector('#sw').onclick=e=>{const b=e.target.closest('[data-c]');if(b)pickColor(b.dataset.c)};
  el.querySelector('#pick').oninput=e=>{st.pick=e.target.value.toLowerCase();e.target.closest('.sw').style.setProperty('--pc',st.pick);pickColor(st.pick)};
  $$('[data-t]').forEach(b=>b.onclick=()=>{st.tool=b.dataset.t;mark()});
  $$('.sz').forEach(b=>b.onclick=()=>{st.w=+b.dataset.s;if(st.tool==='fill')st.tool='pen';mark()});
  el.querySelector('#br').onclick=e=>{const b=e.target.closest('[data-b]');if(!b)return;st.brush=b.dataset.b;toPen();mark()};
  el.querySelector('#undo').onclick=()=>{if(!st.ops.length&&st.cleared){st.ops=st.cleared;st.cleared=null}else if(st.ops.length)st.ops.pop();else return;redraw();api.send({a:'undo'})};
  let armed=0;const clr=el.querySelector('#clr');
  clr.onclick=()=>{if(!st.ops.length)return;
    if(Date.now()-armed>3000){armed=Date.now();clr.textContent=t('Tap again to clear');clr.classList.add('armed');setTimeout(()=>{if(Date.now()-armed>=3000){clr.textContent=t('Clear all');clr.classList.remove('armed')}},3050);return}
    armed=0;st.cleared=st.ops;st.ops=[];redraw();api.send({a:'clear'});clr.textContent=t('Clear all');clr.classList.remove('armed');el.querySelector('#hint').textContent=t('Cleared. Undo brings it back.')};
  requestAnimationFrame(size);preview();mark();
}

registerGame({id:'sketch',name:'Sketch Dash',tag:'One draws, everyone races to guess. English or Spanish answers both count.',players:[2,12],art:ART,
  how:['Each turn one player is the artist. They pick one of 3 secret words on their phone and draw it there. The drawing appears live on the TV.','Everyone else types guesses on their phone. A guess counts in <b>English or Spanish</b>, so mixed groups play together. Small typos and plurals are fine, and "close" guesses get a private "So close!"','First to guess gets 10 points, then 8, 6, 4, and at least 3. The artist gets 3 for each person who guesses it (up to 10). Halfway through, a letter of the word appears in both languages.','No letters or numbers in the drawing! Everyone draws once (or more, in the settings). Most points wins.'],
  howEs:['En cada turno un jugador es el artista. Elige una de 3 palabras secretas en su teléfono y la dibuja ahí. El dibujo aparece en vivo en la tele.','Los demás escriben sus respuestas en su teléfono. Cuenta en <b>inglés o español</b>, así que grupos mixtos juegan juntos. Se aceptan errores pequeños y plurales, y si estás cerca te sale "¡Casi!" solo a ti.','El primero en adivinar gana 10 puntos, luego 8, 6, 4 y mínimo 3. El artista gana 3 por cada persona que adivina (hasta 10). A la mitad del tiempo aparece una letra de la palabra en los dos idiomas.','¡Nada de letras ni números en el dibujo! Cada quien dibuja una vez (o más, en los ajustes). Gana quien tenga más puntos.'],
  settings:[{k:'time',label:'Time to draw',opts:[[60,'60 sec'],[80,'80 sec'],[100,'100 sec']],def:80},{k:'rounds',label:'Turns each',opts:[[1,'1'],[2,'2'],[3,'3']],def:1}],
  create,phone});
})();
