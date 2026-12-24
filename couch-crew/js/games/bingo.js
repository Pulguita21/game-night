/* Bingo and Lotería: the TV is the caller, every phone holds its own card(s).
   One engine, two decks. Players mark what gets called and shout (tap) BINGO! / ¡LOTERÍA! */
(()=>{
const W=(en,es)=>({en,es});
// ---------- Lotería deck: 54 original cards (own names, verses and drawings) ----------
const DECK=[
 ['☀️',W('The Sun','El Sol'),W('Up early and never late.','Sale temprano y nunca llega tarde.')],
 ['🌙',W('The Moon','La Luna'),W('Lights the way for night owls.','Alumbra a los que salen de noche.')],
 ['⭐',W('The Star','La Estrella'),W('Make a wish and tell no one.','Pide un deseo y no se lo cuentes a nadie.')],
 ['❤️',W('The Heart','El Corazón'),W('Beats hard when your crush walks in.','Late fuerte cuando llega quien te gusta.')],
 ['🍉',W('The Watermelon','La Sandía'),W('Green outside, a party inside.','Verde por fuera, fiesta por dentro.')],
 ['🐈',W('The Cat','El Gato'),W('Nine lives and no hurry.','Siete vidas y ninguna prisa.')],
 ['🐕',W('The Dog','El Perro'),W('Your best friend and your sandwich thief.','Tu mejor amigo y el ladrón de tu torta.')],
 ['🎸',W('The Guitar','La Guitarra'),W('Six strings for a serenade.','Seis cuerdas para una serenata.')],
 ['🌵',W('The Cactus','El Nopal'),W('Please, no hugs.','No me abraces, por favor.')],
 ['🌮',W('The Taco','El Taco'),W('One is never enough.','Uno nunca es suficiente.')],
 ['🪅',W('The Piñata','La Piñata'),W('Full of candy and full of whacks.','Llena de dulces y de golpes.')],
 ['🚀',W('The Rocket','El Cohete'),W('Count to three and off to the stars.','Cuenta hasta tres y a las estrellas.')],
 ['☂️',W('The Umbrella','El Paraguas'),W('Never around when it rains.','Nunca está cuando llueve.')],
 ['👑',W('The Crown','La Corona'),W('For the king of the house.','Para el rey de la casa.')],
 ['🐙',W('The Octopus','El Pulpo'),W('Eight arms, always a hug to spare.','Ocho brazos y abrazos de sobra.')],
 ['🚲',W('The Bicycle','La Bicicleta'),W('Two wheels and lots of pedaling.','Dos ruedas y mucho pedal.')],
 ['⏰',W('The Clock','El Reloj'),W('Tick tock, you are late again.','Tic tac, ya se te hizo tarde.')],
 ['🐸',W('The Frog','La Rana'),W('Hops, sings and pays no rent.','Salta, canta y no paga renta.')],
 ['🌋',W('The Volcano','El Volcán'),W('Calm… until it isn\'t.','Tranquilo… hasta que no.')],
 ['💀',W('The Skull','La Calavera'),W('Always smiling, no reason needed.','Sonríe aunque no tenga de qué.')],
 ['🎺',W('The Trumpet','La Trompeta'),W('Wakes up the whole block.','Despierta a todo el barrio.')],
 ['🌽',W('The Corn','El Elote'),W('With lime, chili and mayo.','Con limón, chile y mayonesa.')],
 ['🦋',W('The Butterfly','La Mariposa'),W('Used to be a worm, now it shows off.','Antes fue gusano, ahora presume.')],
 ['⛵',W('The Boat','El Barco'),W('Sails with no map and no fear.','Navega sin mapa y sin miedo.')],
 ['🔑',W('The Key','La Llave'),W('Always in the other pocket.','Siempre en el otro bolsillo.')],
 ['🎂',W('The Cake','El Pastel'),W('Blow out the candles and make a wish.','Sopla las velas y pide algo.')],
 ['👢',W('The Boot','La Bota'),W('For stomping on the dance floor.','Para zapatear en la pista.')],
 ['🤠',W('The Hat','El Sombrero'),W('Portable shade for your head.','Sombra portátil para la cabeza.')],
 ['🌳',W('The Tree','El Árbol'),W('Free shade, fruit and nests.','Da sombra, fruta y nidos gratis.')],
 ['🌹',W('The Rose','La Rosa'),W('Pretty, but watch the thorns.','Bonita, pero cuidado con las espinas.')],
 ['🐟',W('The Fish','El Pez'),W('Swims all day and never gets tired.','Nada todo el día y nunca se cansa.')],
 ['☁️',W('The Cloud','La Nube'),W('Floating cotton that sometimes cries.','Algodón que flota y a veces llora.')],
 ['⚡',W('The Lightning','El Rayo'),W('First the flash, then the fright.','Primero la luz y luego el susto.')],
 ['🪜',W('The Ladder','La Escalera'),W('Climb it one step at a time.','Se sube paso a paso.')],
 ['🥁',W('The Drum','El Tambor'),W('Boom, boom, it keeps the beat.','Pum, pum, marca el ritmo.')],
 ['🍾',W('The Bottle','La Botella'),W('Pops open when there is news to celebrate.','Se abre cuando hay algo que celebrar.')],
 ['🐔',W('The Hen','La Gallina'),W('Lays breakfast every morning.','Pone el desayuno cada mañana.')],
 ['🐴',W('The Horse','El Caballo'),W('Gallops faster than gossip.','Galopa más rápido que el chisme.')],
 ['🕷️',W('The Spider','La Araña'),W('Builds her home in your corner.','Teje su casa en tu esquina.')],
 ['🌎',W('The World','El Mundo'),W('Spins and spins and never gets dizzy.','Da vueltas y vueltas y no se marea.')],
 ['🔔',W('The Bell','La Campana'),W('Ding dong, it\'s time.','Din don, ya es hora.')],
 ['🎈',W('The Balloon','El Globo'),W('Let go and it floats away.','Si lo sueltas, se va volando.')],
 ['📱',W('The Phone','El Celular'),W('You can\'t put it down, not even to eat.','No lo sueltas ni para comer.')],
 ['⚽',W('The Ball','La Pelota'),W('Everybody kicks it, and it\'s happy.','Todos la patean y ella feliz.')],
 ['🦀',W('The Crab','El Cangrejo'),W('Walks sideways, just in case.','Camina de lado por si acaso.')],
 ['🐝',W('The Bee','La Abeja'),W('Works hard and makes the honey.','Trabaja duro y hace la miel.')],
 ['🐉',W('The Dragon','El Dragón'),W('Watch out for its breath.','Cuidado con su aliento.')],
 ['🐢',W('The Turtle','La Tortuga'),W('Slow but sure.','Lenta pero segura.')],
 ['🍦',W('The Ice Cream','El Helado'),W('Eat it fast before it melts.','Cómelo rápido antes de que llore.')],
 ['🕯️',W('The Candle','La Vela'),W('Melts away to give you light.','Se derrite para darte luz.')],
 ['👻',W('The Ghost','El Fantasma'),W('Boo! Did I scare you?','¡Bu! ¿Te asusté?')],
 ['🦄',W('The Unicorn','El Unicornio'),W('Nobody has seen one, everyone knows one.','Nadie lo ha visto, pero todos lo conocen.')],
 ['🌶️',W('The Chili','El Chile'),W('It burns and you love it.','Pica y te encanta.')],
 ['🍕',W('The Pizza','La Pizza'),W('Round, but cut in triangles.','Redonda, pero se corta en triángulos.')],
];
const HUES=[8,28,45,95,150,175,200,220,265,300,330,350];
const tile=(i,cls='')=>{const c=DECK[i],h=HUES[i%HUES.length];
  return`<div class="lcard ${cls}" style="--h:${h}"><span class="ln">${i+1}</span><span class="le">${c[0]}</span><span class="lt">${esc(c[1].en)}<small>${esc(c[1].es)}</small></span></div>`};
const BL='BINGO';
const ballName=n=>BL[Math.floor((n-1)/15)]+' '+n;
const ball=(n,cls='')=>`<span class="bball ${cls}" style="--h:${[350,25,140,205,275][Math.floor((n-1)/15)]}"><b>${BL[Math.floor((n-1)/15)]}</b>${n}</span>`;

// ---------- winning shapes ----------
function shapes(size,pat){
  const N=size,idx=(r,c)=>r*N+c,R=[...Array(N).keys()];
  const rows=R.map(r=>R.map(c=>idx(r,c))),cols=R.map(c=>R.map(r=>idx(r,c)));
  const d1=R.map(i=>idx(i,i)),d2=R.map(i=>idx(i,N-1-i));
  if(pat==='corners')return[[idx(0,0),idx(0,N-1),idx(N-1,0),idx(N-1,N-1)]];
  if(pat==='x')return[[...new Set([...d1,...d2])]];
  if(pat==='center')return[[idx(1,1),idx(1,2),idx(2,1),idx(2,2)]];
  if(pat==='full')return[R.flatMap(r=>R.map(c=>idx(r,c)))];
  return[...rows,...cols,d1,d2];
}
// funny call-outs for a false claim ({p} = player, {c} = BINGO! or ¡Lotería!)
const ROASTS=['{p} yelled {c} with a card full of wishful thinking!','Nice try, {p}. The numbers don\'t lie… but you do!','{p} called it early. Confidence: 100%. Accuracy: 0%.','Somebody check {p}\'s glasses!','{p} is playing a totally different game than the rest of us.','Breaking news: {p} is not a winner. Not even close.','{p} just invented brand new numbers. Bold move.','The judges have reviewed the tape. {p}: DENIED.','{p}, that was a lovely {c}. Too bad it was fake.','Everyone point and laugh at {p}. Gently.'];
const ROASTS_L=['{p} put beans on cards that haven\'t even been drawn yet!','{p}\'s beans are confiscated. Back to the pot!','{p} shouted {c} with a board full of daydreams.','Abuela saw that, {p}. Abuela is very disappointed.','{p} is playing Lotería from the future, apparently.','Somebody hide the beans from {p}!','{p}, those beans are for the board, not for your imagination.','The deck has spoken: {p} did NOT win.'];
const PATNAME={line:'Any line',corners:'Four corners',x:'Big X',center:'Middle square',full:'Full card'};

function makeGame(kind){
  const LOT=kind==='loteria',SIZE=LOT?4:5,FREE=LOT?-1:12,POOL=LOT?54:75;
  const CLAIM=LOT?'¡Lotería!':'BINGO!';
  function newCard(){
    if(LOT)return shuffle([...Array(54).keys()]).slice(0,16);
    const cols=[0,1,2,3,4].map(c=>shuffle([...Array(15).keys()].map(x=>c*15+x+1)).slice(0,5));
    const out=[];for(let r=0;r<5;r++)for(let c=0;c<5;c++)out.push(r===2&&c===2?0:cols[c][r]);return out;
  }
  function create(ctx,roster,set){
    const G={round:0,rounds:+set.rounds,phase:'play',score:{},cards:{},marks:{},calls:[],calledSet:new Set(),paused:false,nextAt:0,lock:{},winners:[],winCells:{},flash:'',fix:{},flashUntil:0,ri:Math.floor(Math.random()*10)};
    roster.forEach(id=>G.score[id]=0);
    const P=ctx.P,ids=()=>roster.filter(id=>P(id)),name=id=>P(id)?P(id).name:'?';
    const nCards=+set.cards||1,speed=(+set.speed||7)*1000,auto=set.auto==='on',voice=set.voice!=='off';
    const SH=shapes(SIZE,set.pattern);
    let order=[];
    // speak one or more [text,lang] parts in a row, each with its own language voice
    function say(txt,parts){if(!voice||!window.speechSynthesis)return;try{speechSynthesis.cancel();
      const vs=speechSynthesis.getVoices();
      (parts||[[txt,LANG]]).forEach(([x,l])=>{const u=new SpeechSynthesisUtterance(x);u.lang=l==='es'?'es-MX':'en-US';
        const v=vs.find(v=>v.lang&&v.lang.toLowerCase().startsWith(l));if(v)u.voice=v;u.rate=.95;speechSynthesis.speak(u)})}catch(e){}}
    function newRound(){
      G.round++;G.phase='play';G.calls=[];G.calledSet=new Set();G.winners=[];G.winCells={};G.lock={};G.paused=false;G.flash='';
      order=shuffle(LOT?[...Array(54).keys()]:[...Array(75).keys()].map(x=>x+1));
      ids().forEach(id=>{G.cards[id]=[...Array(nCards)].map(newCard);G.marks[id]=[...Array(nCards)].map(()=>new Set(FREE>=0?[FREE]:[]))});
      G.nextAt=Date.now()+3000;SND.whoosh();
    }
    function call(){
      if(G.phase!=='play'||!order.length)return;
      const v=order.shift();G.calls.push(v);G.calledSet.add(v);
      if(auto)ids().forEach(id=>G.cards[id].forEach((c,k)=>c.forEach((x,i)=>{if(x===v&&i!==FREE)G.marks[id][k].add(i)})));
      SND.pop();
      if(LOT){const c=DECK[v],vm=set.voice||'both';say('',vm==='es'?[[c[1].es,'es']]:vm==='en'?[[c[1].en,'en']]:vm==='verse'?[[c[1].es,'es'],[c[2].es||L(c[2]),'es']]:[[c[1].en,'en'],[c[1].es,'es']])}else say(BL[Math.floor((v-1)/15)]+', '+v);
      G.nextAt=Date.now()+speed;
      if(!order.length)G.nextAt=0;
      ctx.draw();ctx.push();
    }
    const good=(id,k,i)=>i===FREE||(G.marks[id][k].has(i)&&G.calledSet.has(G.cards[id][k][i]));
    function winOf(id){for(let k=0;k<G.cards[id].length;k++)for(const s of SH)if(s.every(i=>good(id,k,i)))return{k,cells:s};return null}
    // how many more calls a card needs (based on calls, not on marks), for the "1 away" hints
    function away(id){let best=99;(G.cards[id]||[]).forEach(c=>SH.forEach(s=>{const n=s.filter(i=>i!==FREE&&!G.calledSet.has(c[i])).length;if(n<best)best=n}));return best}
    function claim(p){
      if(G.phase!=='play'&&G.phase!=='grace')return;
      if(G.lock[p.id]&&Date.now()<G.lock[p.id])return;
      if(G.winners.includes(p.id))return;
      const w=winOf(p.id);
      if(!w){G.lock[p.id]=Date.now()+8000;
        // call them out, then wipe every mark that isn't on a called number
        const RL=LOT?ROASTS_L:ROASTS,line=RL[G.ri++%RL.length];
        G.flash=t(line,{p:`<b style="color:${P(p.id).color}">${esc(name(p.id))}</b>`,c:CLAIM});G.flashUntil=Date.now()+6500;
        let wiped=0;G.cards[p.id].forEach((c,k)=>{const m=G.marks[p.id][k];[...m].forEach(i=>{if(i!==FREE&&!G.calledSet.has(c[i])){m.delete(i);wiped++}})});
        G.fix[p.id]=(G.fix[p.id]||0)+1;G.wiped=wiped;
        SND.buzz();say(t(line,{p:name(p.id),c:CLAIM}));ctx.draw();ctx.pushOne(p);return}
      G.winners.push(p.id);G.winCells[p.id]=w;
      if(G.phase==='play'){G.phase='grace';G.graceEnd=Date.now()+1500;say(CLAIM);SND.drum()}
      ctx.draw();ctx.push();
    }
    function endRound(){
      G.phase='won';G.winners.forEach(id=>G.score[id]=(G.score[id]||0)+1);SND.fanfare();ctx.draw();ctx.push();
    }
    function next(){
      if(G.phase!=='won')return;
      if(G.round>=G.rounds){const best=Math.max(...ids().map(id=>G.score[id]));
        ctx.over({title:LOT?'Lotería champion':'Bingo champion',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:G.score[id]===1?'1 win':'{n} wins',sv:{n:G.score[id]},win:G.score[id]===best&&best>0}))});return}
      newRound();ctx.draw();ctx.push();
    }
    function cardHTML(id,k,small){
      const c=G.cards[id][k],w=G.winCells[id],hit=w&&w.k===k?new Set(w.cells):new Set();
      if(LOT)return`<div class="tabla ${small?'sm':''}">${c.map((x,i)=>`<div class="tc ${good(id,k,i)?'on':''} ${hit.has(i)?'hit':''}">${tile(x)}</div>`).join('')}</div>`;
      return`<div class="bcard ${small?'sm':''}">${[...BL].map(l=>`<div class="bh">${l}</div>`).join('')}${c.map((x,i)=>`<div class="bc ${good(id,k,i)?'on':''} ${hit.has(i)?'hit':''}">${i===FREE?'★':x}</div>`).join('')}</div>`;
    }
    return{
      start(){newRound()},
      destroy(){try{speechSynthesis.cancel()}catch(e){}},
      tick(){
        if(G.phase==='play'&&!G.paused&&G.nextAt&&Date.now()>=G.nextAt)call();
        else if(G.phase==='grace'&&Date.now()>=G.graceEnd)endRound();
        if(G.flash&&Date.now()>=G.flashUntil){G.flash='';ctx.draw()}
        // a soft countdown bar to the next call
        const b=document.querySelector('.nextbar i');if(b&&G.phase==='play'&&G.nextAt&&!G.paused)b.style.width=Math.max(0,Math.min(100,100*(1-(G.nextAt-Date.now())/speed)))+'%';
      },
      render(){
        const last=G.calls[G.calls.length-1];
        const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="pill" style="font-size:18px">${t('Win with: {w}',{w:t(PATNAME[set.pattern]||PATNAME.line)})}</span><span class="sp"></span>
          ${G.phase==='play'?`<button id="pause">${G.paused?t('Resume calling'):t('Pause')}</button><button id="callnow" ${order.length?'':'disabled'}>${t('Call next now')}</button>`:''}</div>`;
        if(G.phase==='won'||G.phase==='grace'){
          const ws=G.winners;
          return`${head}<div class="stage" style="gap:16px"><h1 class="pop">${CLAIM}</h1>
            <div class="banner pop">${ws.length>1?t('Winners: {p}',{p:ws.map(id=>esc(name(id))).join(' & ')}):t('{p} wins the round!',{p:esc(name(ws[0]))})}</div>
            <div style="display:flex;gap:28px;flex-wrap:wrap;justify-content:center">${ws.map(id=>`<div class="wincard"><div class="chips" style="justify-content:center">${ctx.chip(P(id),'turn')}</div>${cardHTML(id,G.winCells[id].k)}</div>`).join('')}</div>
            ${G.phase==='won'?`<div class="board">${ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>`<div class="row ${ws.includes(id)?'win':''}"><i style="background:${P(id).color}"></i>${esc(name(id))}<span class="sp"></span>${t(G.score[id]===1?'1 win':'{n} wins',{n:G.score[id]})}</div>`).join('')}</div>
            <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next round')}</button>`:''}</div>`;
        }
        const chips=ids().map(id=>{const a=away(id);return ctx.chip(P(id),a<=1?'turn':'',a===1?` <em>${t('needs 1!')}</em>`:a===0?` <em>${t('has it!')}</em>`:'')}).join('');
        const flash=G.flash?`<div class="callwrap"><div class="callout pop"><span>🚨 ${t('FALSE ALARM!')} 🚨</span>${G.flash}</div></div>`:'';
        if(LOT){
          const c=last!=null?DECK[last]:null;
          return`${head}<div class="lgrid"><div class="stage" style="gap:14px">
            ${c?`<div class="pop" data-k="${G.calls.length}">${tile(last,'huge')}</div><div class="big" style="font-style:italic">“${esc(L(c[2]))}”</div>`:`<h1>${t('Get your beans ready…')}</h1>`}
            <div class="nextbar"><i></i></div><div class="muted" style="font-size:20px">${t('{n} of {m} cards called',{n:G.calls.length,m:POOL})}</div>${flash}</div>
            <aside class="side"><h2 style="margin:0 0 8px">${t('Already called')}</h2><div class="lmini">${G.calls.slice().reverse().map(i=>tile(i,'mini')).join('')}</div></aside></div>
            <div class="chips" style="justify-content:center">${chips}</div>`;
        }
        const prev=G.calls.slice(-6,-1).reverse();
        return`${head}<div class="bgrid"><div class="stage" style="gap:14px">
          ${last?`<div class="pop" data-k="${G.calls.length}">${ball(last,'huge')}</div>`:`<h1>${t('Eyes down…')}</h1>`}
          <div style="display:flex;gap:10px">${prev.map(n=>ball(n,'sm')).join('')}</div>
          <div class="nextbar"><i></i></div><div class="muted" style="font-size:20px">${t('{n} of {m} balls called',{n:G.calls.length,m:POOL})}</div>${flash}</div>
          <div class="bboard">${[...BL].map((l,r)=>`<b>${l}</b>${[...Array(15).keys()].map(x=>{const n=r*15+x+1;return`<span class="${G.calledSet.has(n)?'on':''} ${n===last?'now':''}">${n}</span>`}).join('')}`).join('')}</div></div>
          <div class="chips" style="justify-content:center">${chips}</div>`;
      },
      mounted(){const n=$('#next');if(n)n.onclick=next;const p=$('#pause');if(p)p.onclick=()=>{G.paused=!G.paused;if(!G.paused)G.nextAt=Date.now()+1500;ctx.draw();ctx.push()};
        const c=$('#callnow');if(c)c.onclick=call},
      key(e){if(G.phase==='won'&&(e.key==='Enter'||e.key===' '||e.key==='ArrowRight')){e.preventDefault();next()}},
      joined(p){if(!G.cards[p.id]){G.cards[p.id]=[...Array(nCards)].map(newCard);G.marks[p.id]=[...Array(nCards)].map(()=>new Set(FREE>=0?[FREE]:[]))}},
      msg(p,d){
        if(d.a==='mark'&&G.phase==='play'&&G.marks[p.id]){const k=d.k|0,i=d.i|0;const m=G.marks[p.id][k];if(!m||i<0||i>=SIZE*SIZE||i===FREE)return;d.on?m.add(i):m.delete(i)}
        else if(d.a==='markall'&&p.bot&&G.phase==='play'){G.cards[p.id].forEach((c,k)=>c.forEach((x,i)=>{if(i!==FREE&&G.calledSet.has(x))G.marks[p.id][k].add(i)}))}
        else if(d.a==='claim')claim(p);
        else if(d.a==='next'&&p.vip)next();
      },
      state(p){
        const me=p.id,base={kind,round:G.round,rounds:G.rounds,timed:false};
        if(G.phase==='won'||G.phase==='grace')return{...base,v:'won',k:G.round+G.phase,winners:G.winners.map(name),iwon:G.winners.includes(me),score:G.score[me]||0,last:G.round>=G.rounds};
        if(!G.cards[me])return{...base,v:'wait',k:''};
        return{...base,v:'play',k:String(G.round),cards:G.cards[me],marks:G.marks[me].map(s=>[...s]),calls:G.calls,auto,pattern:set.pattern,
          lock:G.lock[me]&&G.lock[me]>Date.now()?G.lock[me]-Date.now():0,bk:G.calls.length+':'+G.marks[me].reduce((a,m)=>a+m.size,0),fix:G.fix[me]||0};
      }
    };
  }

  // ---------- phone ----------
  const phone={
    render(S,api,el){
      if(S.v==='wait'){el.innerHTML=`<div class="center"><h1>${t('Next round soon…')}</h1></div>`;return}
      if(S.v==='won'){
        el.innerHTML=`<div class="center"><h1>${S.iwon?t('You won the round!'):esc(CLAIM)}</h1><p class="muted" style="font-size:18px">${S.winners.length>1?t('Winners: {p}',{p:S.winners.map(esc).join(' & ')}):t('{p} wins the round!',{p:esc(S.winners[0]||'')})}</p>
          <div class="pill" style="font-size:22px">${t(S.score===1?'1 win':'{n} wins',{n:S.score})}</div><p class="muted">${t('Eyes on the TV!')}</p>
          ${S.me.vip&&S.v==='won'&&S.k.endsWith('won')?`<button class="pri wide" id="nx">${t(S.last?'See final scores':'Next round')}</button>`:''}</div>`;
        const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};return}
      api.mem.marks=S.marks.map(a=>new Set(a));api.mem.fix=S.fix;
      el.innerHTML=`<div class="callbox" id="cb"></div>
        <div class="pcards">${S.cards.map((c,k)=>LOT
          ?`<div class="tabla">${c.map((x,i)=>`<button class="tc" data-k="${k}" data-i="${i}">${tile(x)}</button>`).join('')}</div>`
          :`<div class="bcard">${[...BL].map(l=>`<div class="bh">${l}</div>`).join('')}${c.map((x,i)=>`<button class="bc" data-k="${k}" data-i="${i}" ${i===FREE?'disabled':''}>${i===FREE?'★':x}</button>`).join('')}</div>`).join('')}</div>
        <div class="muted" style="text-align:center">${S.auto?t('Your card marks itself. Just watch for a win!'):t('Tap a square to mark it. Tap again to clear it.')} ${t('Win with: {w}',{w:t(PATNAME[S.pattern]||PATNAME.line)})}</div>
        <div class="err" id="cerr" hidden></div><button class="pri wide claim" id="claim">${esc(CLAIM)}</button>`;
      el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(S.auto)return;const k=+b.dataset.k,i=+b.dataset.i;if(i===FREE)return;const m=api.mem.marks[k];const on=!m.has(i);on?m.add(i):m.delete(i);api.send({a:'mark',k,i,on});paint(el,api,api.S)});
      el.querySelector('#claim').onclick=()=>{api.send({a:'claim'});const b=el.querySelector('#claim');b.disabled=true;setTimeout(()=>{if(b.isConnected&&!api.mem.lockUntil)b.disabled=false},2500)};
      paint(el,api,S);
    },
    update(S,api,el){if(S.v!=='play')return;if(S.auto||S.fix!==api.mem.fix){api.mem.marks=S.marks.map(a=>new Set(a));if(S.fix!==api.mem.fix)api.mem.called=true;api.mem.fix=S.fix}paint(el,api,S)}
  };
  function paint(el,api,S){
    const last=S.calls[S.calls.length-1],cb=el.querySelector('#cb');
    if(cb&&cb.dataset.n!==String(S.calls.length)){cb.dataset.n=String(S.calls.length);
      cb.innerHTML=last==null?`<b>${t('Waiting for the first call…')}</b>`:LOT?`${tile(last,'mid')}<div><small class="muted">${t('Card {n}',{n:S.calls.length})}</small><b>${esc(DECK[last][1].en)}</b><span class="muted" style="font:700 18px var(--f-fun)">${esc(DECK[last][1].es)}</span></div>`:`${ball(last)}<div><small class="muted">${t('Ball {n}',{n:S.calls.length})}</small><b>${ballName(last)}</b></div>`;
      if(last!=null)cb.classList.remove('pop'),void cb.offsetWidth,cb.classList.add('pop')}
    const called=new Set(S.calls);
    el.querySelectorAll('[data-i]').forEach(b=>{const k=+b.dataset.k,i=+b.dataset.i;const m=api.mem.marks[k];b.classList.toggle('on',i===FREE||m.has(i));
      b.classList.toggle('miss',!LOT&&i!==FREE&&!m.has(i)&&false)});
    const e=el.querySelector('#cerr'),c=el.querySelector('#claim');
    if(S.lock>0){api.mem.lockUntil=Date.now()+S.lock;}
    if(api.mem.lockUntil&&Date.now()<api.mem.lockUntil){e.hidden=false;e.textContent=api.mem.called?t('Called out on the TV! Your marks on numbers that were never called got wiped.'):t('Not yet! Check your card. You can try again in a few seconds.');c.disabled=true;
      clearTimeout(api.mem.lt);api.mem.lt=setTimeout(()=>{api.mem.lockUntil=0;api.mem.called=false;if(c.isConnected){c.disabled=false;e.hidden=true}},api.mem.lockUntil-Date.now())}
  }

  const settings=[
    {k:'pattern',label:'Win with',opts:LOT?[['line','Any line'],['corners','Four corners'],['center','Middle square'],['full','Full card']]:[['line','Any line'],['corners','Four corners'],['x','Big X'],['full','Full card']],def:'line'},
    {k:'speed',label:'Time between calls',opts:[[5,'5 sec'],[8,'8 sec'],[12,'12 sec']],def:LOT?8:8},
    {k:'cards',label:LOT?'Boards per player':'Cards per player',opts:[[1,'1'],[2,'2']],def:1},
    {k:'auto',label:'Mark for me',help:'Yes: phones mark called squares by themselves, so nobody misses one. No: players tap to mark, like the real game.',opts:[['off','No'],['on','Yes']],def:'off'},
    LOT?{k:'voice',label:'Call out the card name',help:'The TV says each card out loud when it is called. Spanish + verse reads the name and its little rhyme, like a real lotería caller.',opts:[['both','English + Spanish'],['es','Spanish'],['en','English'],['verse','Spanish + verse'],['off','No']],def:'both'}:{k:'voice',label:'Caller voice',opts:[['on','Yes'],['off','No']],def:'on'},
    {k:'rounds',label:'Rounds',opts:[[1,'1 round'],[3,'3 rounds'],[5,'5 rounds']],def:3},
  ];
  // bots: mark everything that was called, claim as soon as they have it
  function bot(S){
    if(S.v!=='play')return null;
    const called=new Set(S.calls),sh=shapes(SIZE,S.pattern);
    if(S.lock>0)return null;
    if(!S.auto&&S.cards.some((c,k)=>c.some((x,i)=>i!==FREE&&called.has(x)&&!S.marks[k].includes(i))))return{a:'markall'};
    return S.cards.some(c=>sh.some(s=>s.every(i=>i===FREE||called.has(c[i]))))?{a:'claim'}:null;
  }
  return{create,phone,settings,bot};
}

const BART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="10" y="12" width="62" height="66" rx="8" fill="#fff" stroke="#e0559a" stroke-width="4"/><g font-family="Fredoka,sans-serif" font-weight="700" font-size="11" fill="#e0559a" text-anchor="middle"><text x="22" y="27">B</text><text x="34" y="27">I</text><text x="46" y="27">N</text><text x="58" y="27">G</text></g><g fill="#e0559a" opacity=".85"><circle cx="22" cy="40" r="5"/><circle cx="34" cy="52" r="5"/><circle cx="46" cy="64" r="5"/><circle cx="58" cy="40" r="5"/></g><circle cx="92" cy="50" r="22" fill="#2f7fd8"/><circle cx="92" cy="50" r="13" fill="#fff"/><text x="92" y="56" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="15" fill="#2f7fd8">42</text></svg>`;
const LART=`<svg viewBox="0 0 120 90" aria-hidden="true"><g transform="rotate(-8 40 46)"><rect x="18" y="10" width="44" height="66" rx="5" fill="#fff4dc" stroke="#b5651d" stroke-width="3"/><circle cx="40" cy="38" r="13" fill="#f4c542"/><g stroke="#f4c542" stroke-width="3"><path d="M40 18v-4M40 62v-4M20 38h-4M64 38h-4"/></g><rect x="22" y="62" width="36" height="9" fill="#b5651d"/></g><g transform="rotate(7 84 46)"><rect x="62" y="12" width="44" height="66" rx="5" fill="#fff4dc" stroke="#b5651d" stroke-width="3"/><path d="M84 28c6-8 16 0 0 18c-16-18-6-26 0-18z" fill="#d6336c"/><rect x="66" y="64" width="36" height="9" fill="#b5651d"/></g><g fill="#7a4a24"><ellipse cx="30" cy="82" rx="6" ry="4"/><ellipse cx="44" cy="84" rx="6" ry="4"/><ellipse cx="96" cy="84" rx="6" ry="4"/></g></svg>`;

const B=makeGame('bingo'),Lo=makeGame('loteria');
registerGame({id:'bingo',name:'Bingo',tag:'The TV calls the balls. First to fill a line wins!',players:[1,12],art:BART,
  how:['Every phone gets its own bingo card: 5 columns, B I N G O, with a free star in the middle.','The TV calls a ball every few seconds (and says it out loud).','Tap a number on your card when it gets called. Tap again if you made a mistake.','When you complete the winning shape (a line, corners, an X or the full card), tap <b>BINGO!</b> The TV checks your card. A false alarm locks you out for a few seconds.','Win the most rounds to be the Bingo champion.'],
  howEs:['Cada teléfono recibe su propio cartón: 5 columnas, B I N G O, con una estrella libre en el centro.','La tele canta una bola cada pocos segundos (y la dice en voz alta).','Toca un número de tu cartón cuando lo canten. Tócalo otra vez si te equivocaste.','Cuando completes la figura ganadora (una línea, las esquinas, una X o el cartón lleno), toca <b>BINGO!</b> La tele revisa tu cartón. Si cantas mal, quedas bloqueado unos segundos.','Quien gane más rondas es el campeón del Bingo.'],
  settings:B.settings,bot:B.bot,create:B.create,phone:B.phone});
registerGame({id:'loteria',name:'Lotería',tag:'Picture bingo: the TV sings the cards, you mark your board.',players:[1,12],art:LART,
  how:['Every phone gets a board (tabla) of 16 picture cards.','The TV draws a card, reads a little riddle, then says its name.','If that picture is on your board, tap it to drop a bean on it.','Fill the winning shape (a line, the corners, the middle square or the full board) and tap <b>¡Lotería!</b> The TV checks your board.','Win the most rounds to be the Lotería champion.'],
  howEs:['Cada teléfono recibe una tabla de 16 cartas con dibujos.','La tele saca una carta, dice un pequeño verso y luego su nombre.','Si ese dibujo está en tu tabla, tócalo para ponerle un frijol.','Completa la figura ganadora (una línea, las esquinas, el cuadro del centro o la tabla llena) y toca <b>¡Lotería!</b> La tele revisa tu tabla.','Quien gane más rondas es el campeón de la Lotería.'],
  settings:Lo.settings,bot:Lo.bot,create:Lo.create,phone:Lo.phone});
})();
