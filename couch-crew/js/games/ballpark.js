/* Ballpark: every answer is a number. Type your best guess on your phone; closest guesses score.
   No trivia expert needed, just a good hunch. Questions in English and Spanish. */
(()=>{
const W=(en,es)=>({en,es});
// [question, answer, unit]
const BANK=[
 [W('How tall is the Eiffel Tower, in meters?','¿Cuánto mide la Torre Eiffel, en metros?'),330,W('meters','metros')],
 [W('How many bones are in an adult human body?','¿Cuántos huesos tiene el cuerpo de un adulto?'),206,W('bones','huesos')],
 [W('How many keys are on a standard piano?','¿Cuántas teclas tiene un piano normal?'),88,W('keys','teclas')],
 [W('In what year did the first iPhone come out?','¿En qué año salió el primer iPhone?'),2007,null],
 [W('How many countries are members of the United Nations?','¿Cuántos países son miembros de la ONU?'),193,W('countries','países')],
 [W('At what temperature does water boil, in °F?','¿A qué temperatura hierve el agua, en °F?'),212,W('°F','°F')],
 [W('In what year did people first walk on the Moon?','¿En qué año caminó el ser humano por primera vez en la Luna?'),1969,null],
 [W('How tall is Mount Everest, in meters?','¿Cuánto mide el Monte Everest, en metros?'),8849,W('meters','metros')],
 [W('How many states does Mexico have, counting Mexico City?','¿Cuántas entidades tiene México, contando la Ciudad de México?'),32,null],
 [W('How many minutes are in one day?','¿Cuántos minutos tiene un día?'),1440,W('minutes','minutos')],
 [W('How many hearts does an octopus have?','¿Cuántos corazones tiene un pulpo?'),3,W('hearts','corazones')],
 [W('In what year did the Titanic sink?','¿En qué año se hundió el Titanic?'),1912,null],
 [W('How many teeth does an adult usually have, counting wisdom teeth?','¿Cuántos dientes tiene un adulto, contando las muelas del juicio?'),32,W('teeth','dientes')],
 [W('How far is the Moon from Earth, in kilometers (on average)?','¿Qué tan lejos está la Luna de la Tierra, en kilómetros (en promedio)?'),384400,W('km','km')],
 [W('In what year did Mexico\'s fight for independence begin?','¿En qué año empezó la lucha por la independencia de México?'),1810,null],
 [W('How many squares are on a chess board?','¿Cuántas casillas tiene un tablero de ajedrez?'),64,W('squares','casillas')],
 [W('How many seconds are in one hour?','¿Cuántos segundos tiene una hora?'),3600,W('seconds','segundos')],
 [W('How tall is the Statue of Liberty from the ground to the torch, in meters?','¿Cuánto mide la Estatua de la Libertad del suelo a la antorcha, en metros?'),93,W('meters','metros')],
 [W('About how many people live in Mexico, in millions?','¿Cuántas personas viven en México, en millones (más o menos)?'),130,W('million','millones')],
 [W('About how many people live in the United States, in millions?','¿Cuántas personas viven en Estados Unidos, en millones (más o menos)?'),340,W('million','millones')],
 [W('How many bones does a shark have?','¿Cuántos huesos tiene un tiburón?'),0,W('bones','huesos')],
 [W('What is normal human body temperature, in °C?','¿Cuál es la temperatura normal del cuerpo, en °C?'),37,W('°C','°C')],
 [W('How many feet are in one mile?','¿Cuántos pies tiene una milla?'),5280,W('feet','pies')],
 [W('How tall is the Burj Khalifa, the world\'s tallest building, in meters?','¿Cuánto mide el Burj Khalifa, el edificio más alto del mundo, en metros?'),828,W('meters','metros')],
 [W('In what year was Coca-Cola invented?','¿En qué año se inventó la Coca-Cola?'),1886,null],
 [W('How many letters are in the Spanish alphabet?','¿Cuántas letras tiene el abecedario en español?'),27,W('letters','letras')],
 [W('How many time zones does Russia have?','¿Cuántos husos horarios tiene Rusia?'),11,W('time zones','husos horarios')],
 [W('In what year was the first Super Bowl played?','¿En qué año se jugó el primer Super Bowl?'),1967,null],
 [W('How many World Cups has Brazil won?','¿Cuántos Mundiales ha ganado Brasil?'),5,W('cups','copas')],
 [W('How high is a basketball hoop, in feet?','¿A qué altura está un aro de básquetbol, en pies?'),10,W('feet','pies')],
 [W('How old was the oldest person ever on record?','¿Cuántos años tenía la persona más longeva registrada?'),122,W('years','años')],
 [W('How long is a marathon, in miles?','¿Cuánto mide un maratón, en millas?'),26.2,W('miles','millas')],
 [W('How many eyes does a honeybee have?','¿Cuántos ojos tiene una abeja?'),5,W('eyes','ojos')],
 [W('In what year did the Berlin Wall fall?','¿En qué año cayó el Muro de Berlín?'),1989,null],
 [W('How many players are on a soccer field at once, both teams together?','¿Cuántos jugadores hay en una cancha de fútbol, sumando los dos equipos?'),22,W('players','jugadores')],
 [W('How many days does it take Earth to go around the Sun?','¿Cuántos días tarda la Tierra en darle la vuelta al Sol?'),365,W('days','días')],
 [W('How many legs do 10 spiders have in total?','¿Cuántas patas tienen 10 arañas en total?'),80,W('legs','patas')],
 [W('How many hours does a sloth sleep in a day in the wild, about?','¿Cuántas horas duerme un perezoso al día en la naturaleza, más o menos?'),10,W('hours','horas')],
 [W('How long is the Great Pyramid of Giza on each side, in meters?','¿Cuánto mide cada lado de la Gran Pirámide de Giza, en metros?'),230,W('meters','metros')],
 [W('How many strings does a violin have?','¿Cuántas cuerdas tiene un violín?'),4,W('strings','cuerdas')],
 [W('In what year did the Mexico City Metro open?','¿En qué año se inauguró el Metro de la Ciudad de México?'),1969,null],
 [W('How many cards are in a standard deck, without jokers?','¿Cuántas cartas tiene una baraja normal, sin comodines?'),52,W('cards','cartas')],
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="50" width="104" height="8" rx="4" fill="#cfd8dc"/><g fill="#546e7a"><rect x="16" y="44" width="3" height="20"/><rect x="40" y="44" width="3" height="20"/><rect x="64" y="44" width="3" height="20"/><rect x="88" y="44" width="3" height="20"/></g><path d="M74 54V22" stroke="#2f9e44" stroke-width="4"/><path d="M74 22l18 6-18 6z" fill="#2f9e44"/><circle cx="34" cy="54" r="7" fill="#e8590c"/><circle cx="58" cy="54" r="7" fill="#1c7ed6"/><circle cx="96" cy="54" r="7" fill="#ae3ec9"/><text x="60" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#2f9e44">≈ 330?</text></svg>`;
const fmtN=n=>{const s=Number(n);return Number.isInteger(s)?s.toLocaleString('en-US'):s.toLocaleString('en-US',{maximumFractionDigits:2})};

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const rounds=+set.rounds||10,time=+set.time||30;
  const deck=shuffle(BANK).slice(0,rounds);
  const G={phase:'ask',r:0,q:null,guess:{},score:{},seq:0,hold:0,after:null,res:[]};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function next(){if(G.r>=deck.length)return finish();G.q=deck[G.r];G.r++;G.guess={};G.phase='ask';G.seq++;ctx.timer(time);SND.whoosh()}
  function reveal(){
    if(G.phase!=='ask')return;ctx.stop();G.phase='reveal';G.seq++;
    const ans=G.q[1];
    const list=Object.entries(G.guess).map(([id,v])=>({id,v,d:Math.abs(v-ans)})).sort((a,b)=>a.d-b.d);
    // closest 3 distinct distances score 3, 2, 1; a spot-on answer gets +2 extra
    const ds=[...new Set(list.map(x=>x.d))];
    list.forEach(x=>{const k=ds.indexOf(x.d);x.pts=k<3?3-k:0;if(x.d===0)x.pts+=2;G.score[x.id]+=x.pts});
    G.res=list;SND[list.length&&list[0].d===0?'fanfare':'ding']();later(8000,next);
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const best=Math.max(...roster.map(id=>G.score[id]));
    ctx.over({title:'Final scores',rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});
  }
  const unit=()=>G.q[2]?` <small>${esc(L(G.q[2]))}</small>`:'';
  function line(){
    const ans=G.q[1],vals=[ans,...G.res.map(x=>x.v)];let lo=Math.min(...vals),hi=Math.max(...vals);if(hi===lo){hi+=1;lo-=1}
    const pad=(hi-lo)*.08;lo-=pad;hi+=pad;const x=v=>((v-lo)/(hi-lo)*100).toFixed(2);
    return`<div class="bpline"><div class="bpbar"></div><div class="bpans" style="left:${x(ans)}%"><b>${fmtN(ans)}</b></div>
      ${G.res.map((r,i)=>`<div class="bpdot" style="left:${x(r.v)}%;background:${P(r.id)?.color||'#888'};top:${(i%3)*34+70}px" title="${esc(name(r.id))}">${esc(name(r.id)[0])}</div>`).join('')}</div>`;
  }
  return{
    start(){next()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const head=`<div class="topline"><span class="pill">${t('Question {a} of {b}',{a:G.r,b:deck.length})}</span><span class="sp"></span>${G.phase==='ask'?ctx.clock():''}</div>`;
      const q=`<div class="kq"><b>${esc(G.q[0].en)}</b><small>${esc(G.q[0].es)}</small></div>`;
      const board=`<div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),G.phase==='ask'&&G.guess[id]!==undefined?'done':'',` <em>${G.score[id]}</em>`)).join('')}</div>`;
      if(G.phase==='ask')return`${head}<div class="stage">${q}<div class="banner">${t('Type your best guess on your phone. Closest wins!')}</div>${board}</div>`;
      if(G.phase==='end')return`${head}<div class="stage"><h1>${t('Game over!')}</h1></div>`;
      const top=G.res.filter(x=>x.pts>0);
      return`${head}<div class="stage">${q}<div class="bpbig">${fmtN(G.q[1])}${unit()}</div>${line()}
        <div class="chips" style="justify-content:center">${G.res.map(x=>`<span class="pill" style="${x.pts?'':'opacity:.6'}"><b style="color:${P(x.id)?.color}">${esc(name(x.id))}</b>: ${fmtN(x.v)}${x.pts?` · +${x.pts}`:''}${x.d===0?' 🎯':''}</span>`).join('')||`<span class="pill">${t('No guesses this time')}</span>`}</div>${top.length?'':''}${board}</div>`;
    },
    timeout(){reveal();ctx.draw();ctx.push()},
    left(){if(G.phase==='ask'&&roster.filter(on).every(id=>G.guess[id]!==undefined)){reveal();ctx.draw();ctx.push()}},
    msg(p,d){
      if(d.a!=='guess'||G.phase!=='ask'||G.guess[p.id]!==undefined)return;
      const v=Number(String(d.v).replace(/,/g,''));if(!isFinite(v))return;
      G.guess[p.id]=v;SND.tick();if(roster.filter(on).every(id=>G.guess[id]!==undefined))reveal();ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,base={q:G.q&&G.q[0],unit:G.q&&G.q[2],score:G.score[me],bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ask')return{...base,v:'ask',k:'a'+G.r+(G.guess[me]!==undefined?'d':''),done:G.guess[me]!==undefined,mine:G.guess[me],ans:p.bot?G.q[1]:undefined};
      const r=G.res.find(x=>x.id===me);
      return{...base,v:'reveal',k:'r'+G.r,timed:false,ans:G.q[1],mine:r?r.v:null,pts:r?r.pts:0};
    }
  };
}
const phone={
  render(S,api,el){
    if(S.v==='ask'){
      el.innerHTML=`<h1 class="hmsg">${bi(S.q)}</h1>`+(S.done?`<div class="center"><p class="muted">${t('Your guess:')} <b>${fmtN(S.mine)}</b></p><p class="muted">${t('Waiting for the others…')}</p></div>`
        :`<div class="row2"><input id="bpv" type="text" inputmode="decimal" autocomplete="off" placeholder="${t('Your number')}" style="font-size:26px"><button class="pri" id="bpgo" style="flex:0 0 96px">${t('Send')}</button></div>${S.unit?`<p class="muted" style="margin:0">${t('Answer in')} ${bi(S.unit)}</p>`:''}<p class="muted" id="bperr" style="margin:0;color:var(--bad,#e03131)"></p>`);
      const v=el.querySelector('#bpv');if(v){const go=()=>{const n=Number(v.value.replace(/[, ]/g,''));if(v.value.trim()===''||!isFinite(n)){el.querySelector('#bperr').textContent=t('Type a number, like 1500');return}el.querySelector('#bpgo').disabled=true;v.disabled=true;api.sure({a:'guess',v:n})};
        el.querySelector('#bpgo').onclick=go;v.onkeydown=e=>{if(e.key==='Enter')go()}}
    }else if(S.v==='reveal')el.innerHTML=`<div class="center"><p class="muted">${t('The answer:')}</p><h1 class="hmsg" style="font-size:44px">${fmtN(S.ans)}</h1>${S.mine!=null?`<p class="muted">${t('Your guess:')} <b>${fmtN(S.mine)}</b></p>`:''}<h1 class="hmsg">${S.pts?t('+{n} points!',{n:S.pts}):t('No points this time')}</h1><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div></div>`;
    else el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Game over!')}</h1></div>`;
  },
  update(){}
};
// bots guess somewhere near the real answer
function bot(S){if(S.v==='ask'&&!S.done){const a=S.ans||100;const v=a*(0.55+Math.random()*0.9);return{a:'guess',v:a>=100?Math.round(v):Math.round(v*10)/10}}return null}
registerGame({id:'ballpark',name:'Ballpark',tag:'Every answer is a number. Closest guess wins, no trivia expert needed.',players:[2,12],art:ART,bot,
  how:['The TV asks a question with a <b>number</b> for an answer, like "How tall is the Eiffel Tower, in meters?", in English and Spanish.','Everyone types their best guess on their phone.','The TV shows everyone\'s guess on a number line. The 3 closest get <b>3, 2 and 1 points</b>. Spot on? <b>+2 more</b> 🎯.','Most points after the last question wins.'],
  howEs:['La tele hace una pregunta cuya respuesta es un <b>número</b>, como "¿Cuánto mide la Torre Eiffel, en metros?", en inglés y español.','Todos escriben su mejor cálculo en su teléfono.','La tele muestra las respuestas de todos en una recta numérica. Los 3 más cercanos ganan <b>3, 2 y 1 puntos</b>. ¿Exacto? <b>+2 más</b> 🎯.','Gana quien tenga más puntos al final.'],
  settings:[{k:'rounds',label:'Questions',opts:[[6,'6'],[10,'10'],[15,'15']],def:10},{k:'time',label:'Time to answer',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec']],def:30}],
  create,phone});
})();
