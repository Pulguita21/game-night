/* Odd Brush Out: everyone but one player knows the secret word. Each adds one line to a shared
   drawing, twice round the room. Then everyone votes on who was faking it. */
(()=>{
const W=(en,es)=>({en,es});
const BANK=[
 {cat:W('Animals','Animales'),words:[W('Giraffe','Jirafa'),W('Octopus','Pulpo'),W('Snail','Caracol'),W('Penguin','Pingüino'),W('Kangaroo','Canguro'),W('Peacock','Pavo real'),W('Crocodile','Cocodrilo'),W('Bat','Murciélago'),W('Turtle','Tortuga'),W('Flamingo','Flamenco'),W('Rabbit','Conejo'),W('Elephant','Elefante')]},
 {cat:W('Food','Comida'),words:[W('Pizza','Pizza'),W('Taco','Taco'),W('Banana','Plátano'),W('Ice cream cone','Cono de helado'),W('Hot dog','Perrito caliente'),W('Pineapple','Piña'),W('Pretzel','Pretzel'),W('Watermelon','Sandía'),W('Fried egg','Huevo frito'),W('Cupcake','Magdalena'),W('Corn','Elote'),W('Spaghetti','Espaguetis')]},
 {cat:W('Around the house','En casa'),words:[W('Lamp','Lámpara'),W('Toilet','Inodoro'),W('Sofa','Sofá'),W('Clock','Reloj'),W('Bathtub','Bañera'),W('Toaster','Tostadora'),W('Ladder','Escalera'),W('Umbrella','Paraguas'),W('Bed','Cama'),W('Fridge','Refrigerador'),W('Broom','Escoba'),W('Window','Ventana')]},
 {cat:W('Vehicles','Vehículos'),words:[W('Bicycle','Bicicleta'),W('Helicopter','Helicóptero'),W('Submarine','Submarino'),W('Tractor','Tractor'),W('Hot-air balloon','Globo aerostático'),W('Skateboard','Patineta'),W('Rocket','Cohete'),W('Sailboat','Velero'),W('Train','Tren'),W('Fire truck','Camión de bomberos'),W('Scooter','Patinete'),W('Canoe','Canoa')]},
 {cat:W('Nature','Naturaleza'),words:[W('Volcano','Volcán'),W('Rainbow','Arcoíris'),W('Cactus','Cactus'),W('Waterfall','Cascada'),W('Mushroom','Hongo'),W('Palm tree','Palmera'),W('Tornado','Tornado'),W('Island','Isla'),W('Snowflake','Copo de nieve'),W('Sunflower','Girasol'),W('Mountain','Montaña'),W('Lightning','Rayo')]},
 {cat:W('Clothes','Ropa'),words:[W('Sock','Calcetín'),W('Top hat','Sombrero de copa'),W('Boot','Bota'),W('Bow tie','Pajarita'),W('Sunglasses','Gafas de sol'),W('Dress','Vestido'),W('Mitten','Manopla'),W('Crown','Corona'),W('Scarf','Bufanda'),W('Backpack','Mochila'),W('Sneaker','Tenis'),W('Swimsuit','Traje de baño')]},
 {cat:W('Sports & games','Deportes y juegos'),words:[W('Basketball','Baloncesto'),W('Bowling','Boliche'),W('Golf','Golf'),W('Surfing','Surf'),W('Chess','Ajedrez'),W('Tennis','Tenis'),W('Fishing','Pesca'),W('Boxing','Boxeo'),W('Skiing','Esquí'),W('Darts','Dardos'),W('Baseball','Béisbol'),W('Kite flying','Volar papalote')]},
 {cat:W('Fantasy','Fantasía'),words:[W('Dragon','Dragón'),W('Unicorn','Unicornio'),W('Mermaid','Sirena'),W('Wizard','Mago'),W('Ghost','Fantasma'),W('Castle','Castillo'),W('Robot','Robot'),W('Alien','Extraterrestre'),W('Treasure chest','Cofre del tesoro'),W('Magic wand','Varita mágica'),W('Vampire','Vampiro'),W('Fairy','Hada')]},
 {cat:W('Jobs','Oficios'),words:[W('Firefighter','Bombero'),W('Chef','Chef'),W('Astronaut','Astronauta'),W('Dentist','Dentista'),W('Pilot','Piloto'),W('Farmer','Granjero'),W('Pirate','Pirata'),W('Painter','Pintor'),W('Doctor','Médico'),W('Police officer','Policía'),W('Clown','Payaso'),W('Lifeguard','Salvavidas')]},
 {cat:W('Music','Música'),words:[W('Guitar','Guitarra'),W('Drum','Tambor'),W('Piano','Piano'),W('Trumpet','Trompeta'),W('Violin','Violín'),W('Microphone','Micrófono'),W('Headphones','Audífonos'),W('Harp','Arpa'),W('Accordion','Acordeón'),W('Maracas','Maracas'),W('Saxophone','Saxofón'),W('Xylophone','Xilófono')]},
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="14" y="8" width="72" height="56" rx="4" fill="#fff" stroke="#7a5a3a" stroke-width="4"/><path d="M24 50c8-20 16 4 24-12s10 8 18-6" fill="none" stroke="#e0662f" stroke-width="4" stroke-linecap="round"/><path d="M28 24c10 4 18-6 30 0" fill="none" stroke="#2f7fd8" stroke-width="4" stroke-linecap="round"/><path d="M30 64l-8 22M70 64l8 22" stroke="#7a5a3a" stroke-width="4" stroke-linecap="round"/><g transform="rotate(35 96 50)"><rect x="90" y="18" width="10" height="44" rx="3" fill="#f4c542"/><path d="M90 18c0-10 10-10 10 0z" fill="#e85d4a"/><rect x="90" y="60" width="10" height="6" fill="#999"/></g><text x="98" y="30" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#e0662f">?</text></svg>`;

function create(ctx,roster,set){
  const G={round:0,rounds:set.rounds,phase:'show',score:{},cat:null,word:null,faker:null,ops:[],turns:[],ti:0,ready:new Set(),votes:{},guess:null,caught:false,lastAnim:0,used:new Set()};
  roster.forEach(id=>G.score[id]=0);
  const P=ctx.P,ids=()=>roster.filter(id=>P(id));
  const on=id=>P(id)&&P(id).connected;
  const LAPS=2,TYPE=set.final==='type';
  const fold=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim().replace(/^(the|a|an|el|la|los|las|un|una) /,'');
  const exact=g=>{const f=fold(g);return!!f&&(f===fold(G.word.en)||f===fold(G.word.es))};
  const judges=()=>ids().filter(id=>id!==G.faker&&on(id));
  function decide(){const v=Object.values(G.judge),y=v.filter(x=>x).length;G.ok=y>v.length-y;finish()}
  function newRound(){
    G.round++;G.phase='show';G.ops=[];G.ti=0;G.ready=new Set();G.votes={};G.guess=null;G.caught=false;G.tally=null;G.ok=false;G.judge={};
    let b;do{b=pick(BANK)}while(G.used.has(BANK.indexOf(b))&&G.used.size<BANK.length);G.used.add(BANK.indexOf(b));
    G.cat=b.cat;G.word=pick(b.words);// harder (Guy 2026-12-24): every word in the category plus 4 look-alikes from other categories
    G.options=shuffle([...b.words,...shuffle(BANK.filter(x=>x!==b).flatMap(x=>x.words)).slice(0,4)]);
    const ps=ids();G.faker=pick(ps);
    // draw order: rotate by round, and the faker never goes first
    let order=ps.map((_,i)=>ps[(i+G.round)%ps.length]);if(order[0]===G.faker)order.push(order.shift());
    G.order=order;G.turns=[];for(let l=0;l<LAPS;l++)G.turns.push(...order);
    ctx.timer(25);
  }
  function startDraw(){G.phase='draw';G.ti=-1;nextTurn()}
  function nextTurn(){
    clearTimeout(G.grace);
    do{G.ti++}while(G.ti<G.turns.length&&!on(G.turns[G.ti]));
    if(G.ti>=G.turns.length){startVote();return}
    ctx.timer(set.turn);SND.pop();ctx.draw();ctx.push();
  }
  function startVote(){G.phase='vote';ctx.timer(45);SND.whoosh();ctx.draw();ctx.push()}
  function tally(){
    const t={};Object.values(G.votes).forEach(v=>t[v]=(t[v]||0)+1);
    const max=Math.max(0,...Object.values(t));const top=Object.keys(t).filter(k=>t[k]===max);
    G.tally=t;G.caught=max>0&&top.length===1&&top[0]===G.faker;
    if(G.caught&&on(G.faker)){G.phase='guess';ctx.timer(30);ctx.draw();ctx.push()}else finish();
  }
  function finish(){
    G.phase='res';ctx.stop();
    const fakerWins=!G.caught||G.ok||(!TYPE&&G.guess&&G.guess===en(G.word));
    G.fakerWins=fakerWins;
    if(fakerWins)G.score[G.faker]+=2;else ids().forEach(id=>{if(id!==G.faker)G.score[id]+=1});
    fakerWins?SND.laugh():SND.fanfare();
    ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='res')return;
    if(G.round>=G.rounds){
      const best=Math.max(...ids().map(id=>G.score[id]));
      ctx.over({title:'Final scores',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  const name=id=>P(id)?P(id).name:'?';
  const secretFor=id=>id===G.faker?{faker:true,cat:G.cat}:{cat:G.cat,word:G.word};
  const scoreChips=()=>`<div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),'',` <em>${G.score[id]}</em>`)).join('')}</div>`;
  let lastOps=-1;
  return{
    start(){newRound()},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="pill" style="font-size:18px">${t('Category:')} ${esc(L(G.cat))}</span><span class="sp"></span>${G.phase==='show'?ctx.clock():''}</div>`;
      if(G.phase==='show')return`${head}<div class="stage"><h1>${t('Check your phone')}</h1><h2>${t('Everyone gets the secret word… except the Odd Brush, who only knows the category.')}</h2>${ART.replace('<svg','<svg style="width:260px"')}
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.ready.has(id)?'done':'')).join('')}</div></div>`;
      const easel=`<div class="easel"><canvas id="easel"></canvas></div>`;
      if(G.phase==='draw'){const cur=G.turns[G.ti],lap=Math.floor(G.ti/G.order.length)+1;
        return`${head}<div class="split">${easel}<aside class="side">${ctx.clock()}
          <h1>${t('{p} is adding a line',{p:`<span style="color:${P(cur)?.color}">${esc(name(cur))}</span>`})}</h1><h2>${t('Lap {a} of {b}. Everyone adds one line per lap.',{a:lap,b:LAPS})}</h2>
          <div class="chips">${G.order.map(id=>ctx.chip(P(id),id===cur?'turn':'')).join('')}</div></aside></div>`}
      if(G.phase==='vote')return`${head}<div class="split">${easel}<aside class="side">${ctx.clock()}<h1>${t("Who's the Odd Brush?")}</h1><h2>${t('Talk it out, then vote on your phone.')}</h2>
          <div class="chips">${ids().map(id=>ctx.chip(P(id),G.votes[id]?'done':'')).join('')}</div></aside></div>`;
      if(G.phase==='judge'){const n=Object.keys(G.judge).length;return`${head}<div class="split">${easel}<aside class="side">${ctx.clock()}<h1>${t('{p} guessed “{w}”',{p:esc(name(G.faker)),w:esc(G.guess)})}</h1>
        <h2>${t('The word was “{w}”',{w:esc(L(G.word))})}</h2><h2>${t('Is that close enough? Vote on your phone.')}</h2><div class="pill" style="font-size:20px">${t('{n} of {m} voted',{n,m:judges().length})}</div></aside></div>`}
      if(G.phase==='guess')return`${head}<div class="split">${easel}<aside class="side">${ctx.clock()}<h1>${t('Caught! It was {p}',{p:esc(name(G.faker))})}</h1><h2>${t('But they can still steal the round by guessing the secret word…')}</h2></aside></div>`;
      // result
      const tl=G.tally||{};
      return`${head}<div class="split">${easel}<aside class="side">
        <div class="banner pop">${t(G.fakerWins?(G.caught?'{p} was caught, but guessed the word!':'{p} got away with it!'):'The artists caught {p}!',{p:esc(name(G.faker))})}</div>
        <h1>${t('The word was “{w}”',{w:esc(L(G.word))})}</h1>
        ${G.guess?`<h2>${t('{p} guessed “{w}”',{p:esc(name(G.faker)),w:esc(TYPE?G.guess:L(G.options.find(w=>w.en===G.guess)||G.guess))})}</h2>`:''}
        ${TYPE&&G.guess&&Object.keys(G.judge).length?`<h2>${t(G.ok?'The room said close enough!':'The room said not close enough.')}</h2>`:''}
        <h2>${t('Votes:')} ${ids().filter(id=>tl[id]).map(id=>`${esc(name(id))} ${tl[id]}`).join(' · ')||t('none')}</h2>
        ${scoreChips()}
        <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next round')}</button></aside></div>`;
    },
    mounted(){
      const cv=$('#easel');if(cv){const anim=G.phase==='draw'&&G.ops.length!==lastOps&&G.ops.length>0;
        if(anim){paintLast(cv,G.ops)}else paintCanvas(cv,G.ops,false);lastOps=G.ops.length}
      const n=$('#next');if(n)n.onclick=next;
    },
    timeout(){
      if(G.phase==='show')startDraw();
      else if(G.phase==='draw'){const ti=G.ti;G.grace=setTimeout(()=>{if(G.phase==='draw'&&G.ti===ti)nextTurn()},1800)}
      else if(G.phase==='vote')tally();
      else if(G.phase==='guess')finish();
      else if(G.phase==='judge')decide();
    },
    tick(){if(G.phase==='draw'&&G.ti>=0&&G.ti<G.turns.length&&!on(G.turns[G.ti]))nextTurn()},
    left(p){
      if(G.phase==='show'&&ids().filter(on).every(id=>G.ready.has(id)))startDraw();
      if(G.phase==='vote'&&ids().filter(on).every(id=>G.votes[id]))tally();
      if(G.phase==='guess'&&p.id===G.faker)finish();
    },
    key(e){if(G.phase==='res'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    msg(p,d){
      if(d.a==='ready'&&G.phase==='show'){G.ready.add(p.id);if(ids().filter(on).every(id=>G.ready.has(id)))startDraw();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='line'&&G.phase==='draw'&&G.turns[G.ti]===p.id&&d.ti===G.ti){
        const pts=Array.isArray(d.p)?d.p.slice(0,1200).map(v=>Math.max(0,Math.min(800,v|0))):[];
        if(pts.length>=2)G.ops.push({c:p.color,w:9,p:pts});nextTurn()}
      else if(d.a==='vote'&&G.phase==='vote'&&roster.includes(d.id)&&d.id!==p.id&&!G.votes[p.id]){G.votes[p.id]=d.id;SND.pop();
        if(ids().filter(on).every(id=>G.votes[id]))tally();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='guess'&&G.phase==='guess'&&p.id===G.faker&&!G.guess){G.guess=String(d.w||'').trim().slice(0,40);
        if(!TYPE||!G.guess)return finish();
        if(exact(G.guess)){G.ok=true;return finish()}
        if(!judges().length)return finish();
        G.phase='judge';ctx.timer(25);SND.whoosh();ctx.draw();ctx.push()}
      else if(d.a==='judge'&&G.phase==='judge'&&p.id!==G.faker&&!(p.id in G.judge)){G.judge[p.id]=!!d.yes;SND.pop();
        if(judges().every(id=>id in G.judge))decide();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id,sec=secretFor(me),base={secret:sec,round:G.round,rounds:G.rounds};
      if(G.phase==='show')return{...base,v:'show',k:G.round+(G.ready.has(me)?'r':'')};
      if(G.phase==='draw'){const mine=G.turns[G.ti]===me;const cur=P(G.turns[G.ti]);
        return{...base,v:'draw',k:G.round+':'+(mine?'me'+G.ti:'watch'),mine,ti:G.ti,ops:G.ops,color:p.color,who:cur?cur.name:'',whoColor:cur?cur.color:''}}
      if(G.phase==='vote')return{...base,v:'vote',k:G.round+(G.votes[me]?'v':''),voted:G.votes[me]||null,ops:G.ops,options:ids().filter(id=>id!==me).map(id=>({id,name:name(id),color:P(id).color}))};
      if(G.phase==='judge')return me===G.faker?{...base,v:'wait',k:'j'+G.round,timed:true,msg:'The others are voting on whether “{w}” is close enough…',mv:{w:G.guess}}
        :{...base,v:'judge',k:'j'+G.round+(me in G.judge?'v':''),voted:me in G.judge,guess:G.guess,word:G.word,who:name(G.faker),timed:true};
      if(G.phase==='guess')return me===G.faker?{...base,v:'guess',k:G.round,options:TYPE?null:G.options,type:TYPE}:{...base,v:'wait',k:'g'+G.round,timed:true,msg:"{p} was caught! They're guessing the word to steal the round…",mv:{p:name(G.faker)}};
      return{...base,v:'res',k:G.round,timed:false,msg:G.fakerWins?(me===G.faker?'You got away with it! +2':'{p} wins this round.'):(me===G.faker?'You were caught!':'You caught the Odd Brush! +1'),mv:{p:name(G.faker)},score:G.score[me]};
    }
  };
}
// TV: draw old lines at once, then animate the newest line
function paintLast(cv,ops){
  const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);
  const Wd=Math.max(200,Math.round((r.width||400)*dpr));const Hd=Math.round(Wd*.75);cv.width=Wd;cv.height=Hd;
  const dr=makeDrawer(cv.getContext('2d'),ops,Wd,Hd);const last=ops[ops.length-1].p.length/2;
  dr.step(dr.total-last);let did=0;const t0=performance.now(),dur=Math.min(1600,300+last*12);
  const tick=t=>{const f=Math.min(1,(t-t0)/dur);const want=f>=1?last:Math.floor(last*f);if(want>did){dr.step(want-did);did=want}if(f<1)requestAnimationFrame(tick)};
  requestAnimationFrame(tick);
}

/* ---------- phone ---------- */
function secretHTML(S,es){
  const s=S.secret;
  return`<div class="secret"><span class="cover">${t('Tap to show')}</span><small>${t('Category')} · ${bi(s.cat)}</small>
    ${s.faker?`<b>${t("You're the Odd Brush!")}</b><small>${t("You don't know the word. Blend in, and work it out from the drawing.")}</small>`:`<small>${t('The secret word')}</small><b>${bi(s.word)}</b>`}
    <small style="opacity:.7">${t('Tap to hide')}</small></div>`;
}
const phone={
  render(S,api,el){
    const es=null;
    if(S.v==='show'){
      el.innerHTML=`<h2>${t('Round {a} of {b}',{a:S.round,b:S.rounds})}</h2>${secretHTML(S,es)}
        <p class="muted" style="margin:0">${t(S.secret.faker?"Draw a line that looks like you know what it is. Don't get caught!":"Add lines that prove you know the word, but don't make it so obvious the Odd Brush can guess it.")}</p>
        <div class="grow"></div>${S.k.endsWith('r')?`<p class="muted" style="text-align:center">${t('Waiting for everyone…')}</p>`:`<button class="pri wide" id="ok">${t('Got it')}</button>`}`;
      const b=el.querySelector('#ok');if(b)b.onclick=()=>api.sure({a:'ready'});
    }else if(S.v==='draw'){
      el.innerHTML=`${secretHTML(S,es)}
        <h1 style="font-size:26px">${S.mine?t('Your turn: add {x}',{x:`<span style="color:${S.color}">${t('one line')}</span>`}):t('{p} is drawing…',{p:`<span style="color:${S.whoColor}">${esc(S.who)}</span>`})}</h1>
        <div class="pad"><canvas id="cv"></canvas></div>
        ${S.mine?`<p class="muted" style="margin:0">${t('One continuous line, without lifting your finger. Draw again to redo it.')}</p><div class="row"><button id="undo">${t('Undo')}</button><button class="pri" id="done" disabled>${t('Done')}</button></div>`:''}`;
      const cv=el.querySelector('#cv');
      if(!S.mine){requestAnimationFrame(()=>paintCanvas(cv,S.ops,false));api.mem.n=S.ops.length;return}
      const st={line:null,cur:null};api.mem.st=st;
      let ctx2,Wd,Hd;
      const size=()=>{const r=cv.getBoundingClientRect();const dpr=Math.min(2,window.devicePixelRatio||1);Wd=Math.round(r.width*dpr);Hd=Math.round(r.height*dpr);cv.width=Wd;cv.height=Hd;ctx2=cv.getContext('2d');redraw()};
      const redraw=()=>{const ops=st.line?[...S.ops,st.line]:S.ops;drawStrokes(ctx2,ops,Wd,Hd)};
      const pt=e=>{const r=cv.getBoundingClientRect();return[Math.max(0,Math.min(799,Math.round((e.clientX-r.left)/r.width*800))),Math.max(0,Math.min(599,Math.round((e.clientY-r.top)/r.height*600)))]};
      const done=el.querySelector('#done');
      cv.onpointerdown=e=>{if(api.mem.sent)return;e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(_){}st.line=null;redraw();st.cur={c:S.color,w:9,p:pt(e)};paintSeg(ctx2,st.cur,0,Wd/800)};
      cv.onpointermove=e=>{if(!st.cur)return;e.preventDefault();const p=st.cur.p;const evs=e.getCoalescedEvents?e.getCoalescedEvents():[e];const from=p.length/2;
        for(const ev of (evs.length?evs:[e])){const[x,y]=pt(ev);const dx=x-p[p.length-2],dy=y-p[p.length-1];if(dx*dx+dy*dy>=9&&p.length<1200)p.push(x,y)}
        ctx2.lineCap='round';ctx2.lineJoin='round';for(let i=from;i<p.length/2;i++)paintSeg(ctx2,st.cur,i,Wd/800)};
      const end=()=>{if(!st.cur)return;if(st.cur.p.length>=4)st.line=st.cur;st.cur=null;redraw();done.disabled=!st.line};
      cv.onpointerup=end;cv.onpointercancel=end;
      for(const ty of ['touchstart','touchmove'])cv.addEventListener(ty,e=>e.preventDefault(),{passive:false});
      el.querySelector('#undo').onclick=()=>{st.line=null;redraw();done.disabled=true};
      done.onclick=()=>{if(!st.line)return;api.mem.sent=true;done.disabled=true;done.textContent=t('Sent!');api.sure({a:'line',ti:S.ti,p:st.line.p})};
      new ResizeObserver(size).observe(cv);
    }else if(S.v==='vote'){
      el.innerHTML=`<h1>${t("Who's the Odd Brush?")}</h1><div class="pad"><canvas id="cv"></canvas></div>
        ${S.voted?`<p class="muted" style="text-align:center;font-size:18px">${t('Vote locked in. Waiting for the others…')}</p>`:`<div class="list">${S.options.map(o=>`<button data-v="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`}
        ${S.secret.faker?`<p class="muted" style="margin:0">${t("Psst: you're the Odd Brush. Vote for someone else to throw them off.")}</p>`:''}`;
      requestAnimationFrame(()=>paintCanvas(el.querySelector('#cv'),S.ops,false));
      el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'vote',id:b.dataset.v})});
    }else if(S.v==='guess'&&S.type){
      el.innerHTML=`<h1>${t('You were caught!')}</h1><p class="muted" style="margin:0">${t('Type the secret word to steal the round. Category:')} ${bi(S.secret.cat)}</p>
        <form id="gf" class="row" style="gap:8px"><input id="gw" maxlength="40" autocomplete="off" placeholder="${t('The secret word')}" style="flex:1;min-height:52px;font-size:20px"><button class="pri">${t('Send')}</button></form>
        <p class="muted small" style="margin:0">${t("English or Spanish. If it's not exact, everyone votes on whether it's close enough.")}</p>`;
      el.querySelector('#gf').onsubmit=e=>{e.preventDefault();const w=el.querySelector('#gw').value.trim();if(!w)return;el.querySelector('#gf').querySelectorAll('input,button').forEach(x=>x.disabled=true);api.sure({a:'guess',w})};
    }else if(S.v==='judge'){
      el.innerHTML=`<h1>${t('Close enough?')}</h1><p style="font-size:20px;margin:0">${t('{p} guessed “{w}”',{p:esc(S.who),w:esc(S.guess)})}</p><p class="muted" style="margin:0">${t('The word was')} ${bi(S.word)}</p>
        ${S.voted?`<p class="muted" style="font-size:18px">${t('Vote sent. Waiting for the others…')}</p>`:`<div class="row" style="gap:10px"><button class="pri" data-j="1" style="flex:1;min-height:64px;font-size:22px;background:#0f5a26;border-color:#0f5a26">✓ ${t('Close enough')}</button><button class="pri" data-j="0" style="flex:1;min-height:64px;font-size:22px;background:#9b1c1c;border-color:#9b1c1c">✕ ${t('Not close')}</button></div>`}`;
      el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-j]').forEach(x=>x.disabled=true);api.sure({a:'judge',yes:b.dataset.j==='1'})});
    }else if(S.v==='guess'){
      el.innerHTML=`<h1>${t('You were caught!')}</h1><p class="muted" style="margin:0">${t('Guess the secret word to steal the round. Category:')} ${bi(S.secret.cat)}</p>
        <div class="list">${S.options.map(w=>`<button data-w="${esc(w.en)}">${bi(w,es)}</button>`).join('')}</div>`;
      el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-w]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'guess',w:b.dataset.w})});
    }else if(S.v==='wait'){
      el.innerHTML=`<div class="center"><h1>${t('Hold on…')}</h1><p class="muted" style="font-size:18px">${esc(t(S.msg,S.mv))}</p></div>`;
    }else if(S.v==='res'){
      el.innerHTML=`<div class="center"><h1>${esc(t(S.msg,S.mv))}</h1><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div><p class="muted">${t('Eyes on the TV!')}</p>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.round>=S.rounds?'See final scores':'Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
  },
  update(S,api,el){
    if(S.v==='draw'&&!S.mine&&S.ops.length!==api.mem.n){api.mem.n=S.ops.length;const cv=el.querySelector('#cv');if(cv)paintCanvas(cv,S.ops,false)}
  },
  timeup(S,api,el){
    if(S.v==='draw'&&S.mine&&!api.mem.sent&&api.mem.st&&api.mem.st.line){api.mem.sent=true;api.sure({a:'line',ti:S.ti,p:api.mem.st.line.p})}
    if(S.v==='show'&&!S.k.endsWith('r'))api.send({a:'ready'});
  }
};
registerGame({id:'brush',name:'Odd Brush Out',tag:'One of you is faking the drawing.',players:[3,10],art:ART,
  how:['Everyone sees the secret word on their phone, except the <b>Odd Brush</b>, who only gets the category.','Take turns adding <b>one line</b> each to the drawing on the TV. Twice around the room.','Vote on who was faking it. If the Odd Brush escapes, or gets caught but guesses the word, they score 2. Otherwise every artist scores 1.','<b>Final guess</b> (setting): the caught Odd Brush picks the word from a list of 16, or types it in. A typed guess that isn\'t exact goes to a vote: everyone else decides if it\'s close enough.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds'],[8,'8 rounds']],def:5},{k:'final',label:'Final guess',help:'If the Odd Brush is caught, they get one guess at the word. Pick from a list of 16, or type it in: if it is not exact, everyone else votes on whether it is close enough.',opts:[['pick','Pick from a list'],['type','Type it in']],def:'pick'},{k:'turn',label:'Time per line',opts:[[15,'15 sec'],[25,'25 sec'],[40,'40 sec']],def:25}],
  howEs:['Todos ven la palabra secreta en su teléfono, menos el <b>Pincel Impostor</b>, que solo ve la categoría.','Por turnos, cada uno añade <b>una línea</b> al dibujo de la tele. Dos vueltas.','Voten quién estaba fingiendo. Si el impostor escapa, o lo atrapan pero adivina la palabra, gana 2 puntos. Si no, cada artista gana 1.','<b>Adivinanza final</b> (ajuste): si atrapan al impostor, elige la palabra de una lista de 16 o la escribe. Si lo que escribe no es exacto, los demás votan si se acerca lo suficiente.'],
  bot(S){
    if(S.v==='show'&&!S.k.endsWith('r'))return{a:'ready'};
    if(S.v==='draw'&&S.mine){const p=[];let x=200+Math.random()*400,y=150+Math.random()*300,a=Math.random()*6.28;
      for(let i=0;i<26;i++){a+=(Math.random()-.5)*.9;x=Math.max(20,Math.min(780,x+Math.cos(a)*14));y=Math.max(20,Math.min(580,y+Math.sin(a)*14));p.push(Math.round(x),Math.round(y))}
      return{a:'line',ti:S.ti,p}}
    if(S.v==='vote'&&!S.voted&&S.options&&S.options.length)return{a:'vote',id:pick(S.options).id};
    if(S.v==='guess'&&S.options)return{a:'guess',w:pick(S.options).en};
    if(S.v==='guess'&&S.type)return{a:'guess',w:pick(['a cat','something big','um… a hat?','tree'])};
    if(S.v==='judge'&&!S.voted)return{a:'judge',yes:Math.random()<.4};
    return null},
  create,phone});
})();
