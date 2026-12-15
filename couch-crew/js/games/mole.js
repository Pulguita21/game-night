/* Mole Hunt: everyone knows where you all are, except the Mole. Ask each other questions to
   sniff out the Mole without giving the place away. The Mole tries to blend in or work it out. */
(()=>{
const L=(en,es,roles)=>({en,es,roles:roles.map(([a,b])=>({en:a,es:b}))});
const PLACES=[
 L('Lighthouse','Faro',[['Keeper','Farero'],['Ship captain','Capitán de barco'],['Tourist','Turista'],['Painter','Pintor'],['Seagull expert','Experto en gaviotas'],['Electrician','Electricista']]),
 L('Ski lodge','Cabaña de esquí',[['Ski instructor','Instructor de esquí'],['Snowboarder','Snowboarder'],['Barista','Barista'],['Injured skier','Esquiador lesionado'],['Lift operator','Operador del telesilla'],['Rich tourist','Turista rico']]),
 L('Space station','Estación espacial',[['Commander','Comandante'],['Space scientist','Científico espacial'],['Space tourist','Turista espacial'],['Engineer','Ingeniero'],['Doctor','Médico'],['Alien in disguise','Extraterrestre disfrazado']]),
 L('Wedding','Boda',[['Bride or groom','Novia o novio'],['Wedding planner','Organizador de bodas'],['DJ','DJ'],['Grumpy uncle','Tío gruñón'],['Photographer','Fotógrafo'],['Flower kid','Niño de las flores']]),
 L('Bowling alley','Boliche',[['Champion bowler','Campeón de boliche'],['Shoe renter','Alquilador de zapatos'],['Birthday kid','Cumpleañero'],['Snack bar cook','Cocinero del bar'],['Mechanic','Mecánico'],['First-timer','Principiante']]),
 L('Zoo','Zoológico',[['Zookeeper','Cuidador'],['Vet','Veterinario'],['Lost child','Niño perdido'],['Ice cream seller','Heladero'],['School teacher','Maestro'],['Escaped monkey','Mono escapado']]),
 L('Movie set','Set de cine',[['Director','Director'],['Movie star','Estrella de cine'],['Stunt double','Doble de acción'],['Makeup artist','Maquillador'],['Extra','Extra'],['Camera operator','Camarógrafo']]),
 L('Food truck festival','Festival de food trucks',[['Taco chef','Chef de tacos'],['Food critic','Crítico gastronómico'],['Hungry teenager','Adolescente hambriento'],['Musician','Músico'],['Cashier','Cajero'],['Health inspector','Inspector de sanidad']]),
 L('Submarine','Submarino',[['Captain','Capitán'],['Sonar operator','Operador de sonar'],['Cook','Cocinero'],['Marine biologist','Biólogo marino'],['Mechanic','Mecánico'],['New recruit','Recluta nuevo']]),
 L('Ice cream factory','Fábrica de helados',[['Flavor inventor','Inventor de sabores'],['Taste tester','Catador'],['Forklift driver','Conductor de montacargas'],['Tour guide','Guía turístico'],['Boss','Jefe'],['Kid on a tour','Niño de visita']]),
 L('Rodeo','Rodeo',[['Bull rider','Jinete de toros'],['Rodeo clown','Payaso de rodeo'],['Announcer','Locutor'],['Horse','Caballo'],['Nacho seller','Vendedor de nachos'],['Cowboy fan','Fan vaquero']]),
 L('Laundromat','Lavandería',[['Owner','Dueño'],['Student','Estudiante'],['Lost-sock hunter','Cazador de calcetines'],['Repair person','Técnico'],['Sleepy parent','Padre con sueño'],['Detective','Detective']]),
 L('Volcano observatory','Observatorio volcánico',[['Volcano scientist','Vulcanólogo'],['Helicopter pilot','Piloto de helicóptero'],['Journalist','Periodista'],['Hiker','Excursionista'],['Drone operator','Operador de drones'],['Nervous intern','Becario nervioso']]),
 L('Treehouse','Casa del árbol',[['Club leader','Líder del club'],['Little sibling','Hermanito'],['Squirrel','Ardilla'],['Builder','Constructor'],['Parent with snacks','Padre con meriendas'],['Spy from next door','Espía vecino']]),
 L('Car wash','Autolavado',[['Car wash worker','Lavador'],['Customer','Cliente'],['Owner','Dueño'],['Dog in the car','Perro en el coche'],['Vending machine fixer','Técnico de la máquina'],['Influencer','Influencer']]),
 L('Library','Biblioteca',[['Librarian','Bibliotecario'],['Student cramming','Estudiante estudiando'],['Author','Autor'],['Toddler','Niño pequeño'],['Security guard','Guardia de seguridad'],['Book club member','Miembro del club de lectura']]),
 L('Hospital','Hospital',[['Surgeon','Cirujano'],['Nurse','Enfermero'],['Patient','Paciente'],['Visitor','Visita'],['Janitor','Conserje'],['Ambulance driver','Conductor de ambulancia']]),
 L('Pirate-themed water park','Parque acuático pirata',[['Lifeguard','Salvavidas'],['Costumed pirate','Pirata disfrazado'],['Swimmer','Nadador'],['Snack seller','Vendedor de botanas'],['Slide tester','Probador de toboganes'],['Sunburned dad','Papá quemado por el sol']]),
 L('Airport','Aeropuerto',[['Pilot','Piloto'],['Flight attendant','Auxiliar de vuelo'],['Security officer','Agente de seguridad'],['Late traveler','Viajero atrasado'],['Baggage handler','Maletero'],['Duty-free seller','Vendedor de free shop']]),
 L('Haunted house tour','Recorrido de casa embrujada',[['Tour guide','Guía'],['Ghost actor','Actor fantasma'],['Scared teen','Adolescente asustado'],['Skeptic','Escéptico'],['Ticket seller','Taquillero'],['Real ghost','Fantasma de verdad']]),
 L('Farmers market','Mercado de agricultores',[['Farmer','Granjero'],['Beekeeper','Apicultor'],['Chef','Chef'],['Musician','Músico'],['Dog walker','Paseador de perros'],['Cheese maker','Quesero']]),
 L('Train sleeper car','Coche cama de tren',[['Conductor','Revisor'],['Sleepy traveler','Viajero dormido'],['Snorer','Roncador'],['Detective','Detective'],['Musician','Músico'],['Snack cart driver','Vendedor del carrito']]),
 L('Gym','Gimnasio',[['Personal trainer','Entrenador personal'],['Bodybuilder','Fisicoculturista'],['Yoga teacher','Maestro de yoga'],['Beginner','Principiante'],['Front desk','Recepcionista'],['Someone who just came for the sauna','Alguien que solo vino al sauna']]),
 L('Camping trip','Campamento',[['Camp leader','Líder del campamento'],['Bear watcher','Vigilante de osos'],['Marshmallow roaster','Tostador de bombones'],['Lost hiker','Excursionista perdido'],['Park ranger','Guardabosques'],['Mosquito magnet','Imán de mosquitos']]),
 L('Recording studio','Estudio de grabación',[['Singer','Cantante'],['Producer','Productor'],['Drummer','Baterista'],['Sound engineer','Ingeniero de sonido'],['Manager','Mánager'],['Pizza delivery','Repartidor de pizza']]),
 L('Bakery','Panadería',[['Head baker','Panadero jefe'],['Cake decorator','Decorador de pasteles'],['Customer','Cliente'],['Delivery driver','Repartidor'],['Apprentice','Aprendiz'],['Food blogger','Bloguero de comida']]),
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M8 78c10-26 30-34 52-34s42 8 52 34z" fill="#7a5a3a"/><ellipse cx="60" cy="46" rx="26" ry="24" fill="#5b4636"/><circle cx="50" cy="42" r="8" fill="#fff"/><circle cx="70" cy="42" r="8" fill="#fff"/><circle cx="50" cy="42" r="3" fill="#111"/><circle cx="70" cy="42" r="3" fill="#111"/><path d="M42 42h-6M84 42h-6M58 42h4" stroke="#111" stroke-width="2.5"/><ellipse cx="60" cy="54" rx="6" ry="4" fill="#e0559a"/><path d="M30 26c10-14 50-14 60 0z" fill="#2f7d46"/><rect x="26" y="24" width="68" height="6" rx="3" fill="#24603a"/></svg>`;

function create(ctx,roster,set){
  const G={round:0,rounds:set.rounds,score:{},phase:'brief',used:new Set()};
  roster.forEach(id=>G.score[id]=0);
  const P=ctx.P,ids=()=>roster.filter(id=>P(id)),on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  function newRound(){
    G.round++;G.phase='brief';G.ready=new Set();G.called=new Set();G.acc=null;G.votes={};G.result=null;G.prev=null;G.target=null;G.answered=false;
    let i;do{i=Math.floor(Math.random()*PLACES.length)}while(G.used.has(i)&&G.used.size<PLACES.length);G.used.add(i);G.place=PLACES[i];
    const ps=ids();G.mole=pick(ps);const roles=shuffle(G.place.roles);G.roles={};ps.forEach((id,j)=>G.roles[id]=roles[j%roles.length]);
    G.asker=pick(ps.filter(id=>id!==G.mole))||ps[0];
    ctx.timer(30);
  }
  function startPlay(){G.phase='play';ctx.timer(set.mins*60);SND.whoosh();ctx.draw();ctx.push()}
  const voters=()=>ids().filter(id=>on(id)&&id!==(G.acc&&G.acc.sus));
  function accuse(by,sus){
    G.saved=ctx.left();G.acc={by,sus};G.votes={[by]:true};G.phase='acc';ctx.timer(25);SND.drum();checkAcc();if(G.phase==='acc'){ctx.draw();ctx.push()}
  }
  function checkAcc(force){
    const vs=voters(),yes=vs.filter(id=>G.votes[id]===true).length,no=vs.filter(id=>G.votes[id]===false).length;
    const need=Math.floor(vs.length/2)+1;
    if(yes>=need){end(G.acc.sus===G.mole?'caught':'wrong',G.acc.sus);return}
    if(no>vs.length-need||force||vs.every(id=>G.votes[id]!==undefined)){
      // vote failed: back to questioning
      ctx.notice('Not enough votes. Keep questioning!');G.acc=null;G.votes={};G.phase='play';ctx.timer(Math.max(15,Math.round(G.saved/1000)));SND.buzz();ctx.draw();ctx.push()}
  }
  function startFinal(){G.phase='final';G.votes={};ctx.timer(40);SND.drum();ctx.draw();ctx.push()}
  function tallyFinal(){
    const t={};Object.values(G.votes).forEach(v=>t[v]=(t[v]||0)+1);
    const max=Math.max(0,...Object.values(t)),top=Object.keys(t).filter(k=>t[k]===max);
    G.tally=t;
    if(max>0&&top.length===1)end(top[0]===G.mole?'caught':'wrong',top[0]);else end('tie',null);
  }
  function end(kind,who){
    G.phase='res';ctx.stop();G.result={kind,who};
    const others=ids().filter(id=>id!==G.mole);
    if(kind==='caught'){others.forEach(id=>G.score[id]+=1);if(G.acc&&G.acc.by!==G.mole)G.score[G.acc.by]+=1;SND.fanfare()}
    else if(kind==='guessright'){G.score[G.mole]+=3;SND.laugh()}
    else if(kind==='guesswrong'){others.forEach(id=>G.score[id]+=1);SND.buzz()}
    else{G.score[G.mole]+=2;SND.laugh()}
    ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='res')return;
    if(G.round>=G.rounds){const best=Math.max(...ids().map(id=>G.score[id]));
      ctx.over({title:'Final scores',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:G.score[id]+' pts',win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  const placesHTML=()=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;width:100%">${PLACES.map(p=>`<div class="card" style="padding:6px 10px;font-weight:700;font-size:15px;border-radius:10px">${esc(p.en)}${ctx.es?`<div class="tr" style="font-size:13px">${esc(p.es)}</div>`:''}</div>`).join('')}</div>`;
  const resText=()=>{const r=G.result,m=esc(name(G.mole));
    return{caught:`Caught! ${m} was the Mole.`,wrong:`Wrong person! ${esc(name(r.who))} was innocent. ${m} was the Mole.`,tie:`No agreement… ${m} the Mole slips away!`,guessright:`${m} the Mole worked out the place!`,guesswrong:`${m} the Mole guessed “${esc(r.who)}”, and got it wrong!`}[r.kind]};
  return{
    start(){newRound()},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">Round ${G.round} of ${G.rounds}</span><span class="sp"></span>${G.phase==='res'?'':ctx.clock()}</div>`;
      if(G.phase==='brief')return`${head}<div class="stage"><h1>Check your phone, secretly</h1><h2>Everyone knows the place and their role… except the Mole.</h2>${ART.replace('<svg','<svg style="width:240px"')}
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.ready.has(id)?'done':'')).join('')}</div></div>`;
      if(G.phase==='play'){
        const a=G.asker,t=G.target;
        return`${head}<div class="stage" style="gap:16px">
          <h1 style="font-size:clamp(34px,4vw,70px)">${t?`<span style="color:${P(a)?.color}">${esc(name(a))}</span> is questioning <span style="color:${P(t)?.color}">${esc(name(t))}</span>`:`<span style="color:${P(a)?.color}">${esc(name(a))}</span>, pick someone to question`}</h1>
          <h2>Ask about the place without giving it away. Anyone can call a vote from their phone.</h2>
          <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===a||id===t?'turn':'',G.called.has(id)?' <em>voted</em>':'')).join('')}</div>
          <h2 style="margin-top:8px">Possible places</h2>${placesHTML()}</div>`}
      if(G.phase==='acc')return`${head}<div class="stage"><div class="banner pop">${esc(name(G.acc.by))} accuses ${esc(name(G.acc.sus))}!</div><h1>Is ${esc(name(G.acc.sus))} the Mole?</h1><h2>Everyone else votes on their phone. A majority yes ends the round.</h2>
        <div class="chips" style="justify-content:center">${voters().map(id=>ctx.chip(P(id),G.votes[id]!==undefined?'done':'')).join('')}</div></div>`;
      if(G.phase==='final')return`${head}<div class="stage"><h1>Time's up! Final vote</h1><h2>Everyone picks who they think the Mole is. Most votes decides.</h2>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.votes[id]?'done':'')).join('')}</div></div>`;
      return`${head}<div class="stage" style="gap:16px"><div class="banner pop">${resText()}</div>
        <h1>The place was: ${esc(G.place.en)}</h1>${ctx.es?`<h2>ES: ${esc(G.place.es)}</h2>`:''}
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===G.mole?'turn':'',` <em>${id===G.mole?'Mole':esc(en(G.roles[id]))} · ${G.score[id]}</em>`)).join('')}</div>
        <button class="pri bigbtn" id="next">${G.round>=G.rounds?'See final scores':'Next round'}</button></div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(G.phase==='res'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='brief')startPlay();else if(G.phase==='play')startFinal();else if(G.phase==='acc')checkAcc(true);else if(G.phase==='final')tallyFinal()},
    tick(){if(G.phase==='play'){if(!on(G.asker)){G.asker=pick(ids().filter(on))||G.asker;G.target=null;ctx.draw();ctx.push()}}},
    left(p){if(G.phase==='brief'&&ids().filter(on).every(id=>G.ready.has(id)))startPlay();
      if(G.phase==='acc')checkAcc();if(G.phase==='final'&&ids().filter(on).every(id=>G.votes[id]))tallyFinal();
      if(G.phase==='play'&&G.target===p.id){G.target=null;ctx.draw();ctx.push()}},
    msg(p,d){
      const me=p.id;
      if(d.a==='ready'&&G.phase==='brief'){G.ready.add(me);if(ids().filter(on).every(id=>G.ready.has(id)))startPlay();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='ask'&&G.phase==='play'&&G.asker===me&&!G.target&&roster.includes(d.id)&&d.id!==me&&d.id!==G.prev){G.target=d.id;SND.pop();ctx.draw();ctx.push()}
      else if(d.a==='answered'&&G.phase==='play'&&G.target===me){G.prev=G.asker;G.asker=me;G.target=null;SND.tick();ctx.draw();ctx.push()}
      else if(d.a==='accuse'&&G.phase==='play'&&!G.called.has(me)&&roster.includes(d.id)&&d.id!==me){G.called.add(me);accuse(me,d.id)}
      else if(d.a==='yes'&&G.phase==='acc'&&me!==G.acc.sus&&G.votes[me]===undefined){G.votes[me]=!!d.v;checkAcc();if(G.phase==='acc'){ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='final'&&G.phase==='final'&&!G.votes[me]&&roster.includes(d.id)&&d.id!==me){G.votes[me]=d.id;if(ids().filter(on).every(id=>G.votes[id]))tallyFinal();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='guess'&&me===G.mole&&['play','acc','final'].includes(G.phase)){const pl=PLACES.find(x=>x.en===d.place);if(!pl)return;G.result=null;end(pl===G.place?'guessright':'guesswrong',pl.en)}
      else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id,mole=me===G.mole;
      const base={round:G.round,rounds:G.rounds,secret:mole?{mole:true}:{place:{en:G.place.en,es:G.place.es},role:G.roles[me]},places:mole?PLACES.map(x=>({en:x.en,es:x.es})):null};
      const others=ids().filter(id=>id!==me).map(id=>({id,name:name(id),color:P(id).color}));
      if(G.phase==='brief')return{...base,v:'brief',k:G.round+(G.ready.has(me)?'r':'')};
      if(G.phase==='play'){const role=G.asker===me?(G.target?'asking':'ask'):G.target===me?'answer':'watch';
        return{...base,v:'play',k:G.round+':'+role+':'+(role==='watch'?'':G.asker+G.target)+(G.called.has(me)?'c':''),role,asker:name(G.asker),target:G.target?name(G.target):'',canCall:!G.called.has(me),
          askable:others.filter(o=>o.id!==G.prev),others}}
      if(G.phase==='acc'){const sus=G.acc.sus===me;return{...base,v:'acc',k:G.round+':'+G.acc.sus+(G.votes[me]!==undefined?'v':''),sus:name(G.acc.sus),by:name(G.acc.by),me_sus:sus,voted:G.votes[me]!==undefined}}
      if(G.phase==='final')return{...base,v:'final',k:G.round+(G.votes[me]?'v':''),voted:!!G.votes[me],others};
      const r=G.result.kind;
      const win=mole?['tie','wrong','guessright'].includes(r):['caught','guesswrong'].includes(r);
      return{...base,v:'res',k:String(G.round),timed:false,win,place:{en:G.place.en,es:G.place.es},mole:name(G.mole),score:G.score[me]};
    }
  };
}

const phone={
  render(S,api,el){
    const es=api.es,s=S.secret;
    const sec=`<div class="secret"><span class="cover">Tap to show</span>${s.mole?`<small>Your secret</small><b>You're the Mole!</b><small>Nobody told you where you are. Listen closely, blend in, and guess the place before you get caught.</small>`:`<small>The place</small><b>${bi(s.place,es)}</b><small>Your role: ${esc(en(s.role))}${es?' · '+esc(s.role.es):''}</small>`}<small style="opacity:.7">Tap to hide</small></div>`;
    const guessBtn=s.mole?'<button id="mg">I know the place!</button>':'';
    if(S.v==='brief'){
      el.innerHTML=`<h2>Round ${S.round} of ${S.rounds}</h2>${sec}<p class="muted" style="margin:0">${s.mole?'Act natural. Your questions and answers should sound like you belong.':'Ask and answer questions that prove you know the place, without making it obvious to the Mole.'}</p><div class="grow"></div>
        ${S.k.endsWith('r')?'<p class="muted" style="text-align:center">Waiting for everyone…</p>':'<button class="pri wide" id="ok">Got it</button>'}`;
      const b=el.querySelector('#ok');if(b)b.onclick=()=>api.sure({a:'ready'});
    }else if(S.v==='play'){
      let main='';
      if(S.role==='ask')main=`<h1 style="font-size:26px">Your turn to ask!</h1><p class="muted" style="margin:0">Pick who to question, then ask them out loud.</p><div class="list">${S.askable.map(o=>`<button data-ask="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`;
      else if(S.role==='asking')main=`<h1 style="font-size:26px">Ask ${esc(S.target)} your question out loud</h1><p class="muted" style="margin:0">When they answer, it's their turn to ask.</p>`;
      else if(S.role==='answer')main=`<h1 style="font-size:26px">${esc(S.asker)} is asking you!</h1><p class="muted" style="margin:0">Answer out loud, then tap below. You ask next.</p><button class="pri wide" id="ans">I've answered</button>`;
      else main=`<h1 style="font-size:24px" id="wt">${S.target?`${esc(S.asker)} is questioning ${esc(S.target)}`:`${esc(S.asker)} is choosing who to question`}</h1>`;
      el.innerHTML=`${sec}${main}<div class="grow"></div>${guessBtn}${S.canCall?'<button class="warn" id="acc">Accuse someone</button>':'<p class="muted" style="margin:0;text-align:center">You\'ve used your accusation this round.</p>'}`;
      el.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-ask]').forEach(x=>x.disabled=true);api.sure({a:'ask',id:b.dataset.ask})});
      const ans=el.querySelector('#ans');if(ans)ans.onclick=()=>{ans.disabled=true;api.sure({a:'answered'})};
      const acc=el.querySelector('#acc');if(acc)acc.onclick=()=>phone._list(el,'Who is the Mole?','You can accuse once per round. Everyone else then votes yes or no.',S.others.map(o=>[o.id,`<i style="background:${o.color}"></i>${esc(o.name)}`]),id=>api.sure({a:'accuse',id}),()=>phone.render(S,api,el));
    }else if(S.v==='acc'){
      el.innerHTML=`<div class="banner">${esc(S.by)} accuses ${S.me_sus?'you':esc(S.sus)}!</div>${sec}
        ${S.me_sus?'<div class="center"><h1>Defend yourself!</h1><p class="muted">Everyone else is voting.</p></div>':S.voted?'<div class="center"><h1>Vote in</h1><p class="muted">Waiting for the others…</p></div>':`<h1 style="font-size:26px">Is ${esc(S.sus)} the Mole?</h1><div class="row"><button class="pri wide" data-y="1">Yes</button><button class="wide" data-y="0">No</button></div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-y]').forEach(x=>x.disabled=true);api.sure({a:'yes',v:b.dataset.y==='1'})});
    }else if(S.v==='final'){
      el.innerHTML=`${sec}${S.voted?'<div class="center"><h1>Vote in</h1><p class="muted">Waiting for the others…</p></div>':`<h1 style="font-size:26px">Who's the Mole?</h1><div class="list">${S.others.map(o=>`<button data-f="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-f]').forEach(x=>x.disabled=true);api.sure({a:'final',id:b.dataset.f})});
    }else if(S.v==='res'){
      el.innerHTML=`<div class="center"><h1>${S.win?'Your side wins!':'Your side lost this one'}</h1><p class="muted" style="font-size:18px">The place was <b style="color:var(--ink)">${bi(S.place,es)}</b>. The Mole was ${esc(S.mole)}.</p><div class="pill" style="font-size:22px">${S.score} pts</div>
        ${S.me.vip?`<button class="pri wide" id="nx">${S.round>=S.rounds?'See final scores':'Next round'}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
    const mg=el.querySelector('#mg');
    if(mg)mg.onclick=()=>phone._list(el,'Where are we?','Careful: one guess only. Right wins you 3 points, wrong ends the round for the others.',S.places.map(p=>[p.en,bi(p,es)]),place=>api.sure({a:'guess',place}),()=>phone.render(S,api,el));
  },
  _list(el,title,sub,items,go,back){
    el.innerHTML=`<h1 style="font-size:26px">${title}</h1><p class="muted" style="margin:0">${sub}</p><button id="bk">Back</button><div class="list">${items.map(([v,h])=>`<button data-v="${esc(v)}">${h}</button>`).join('')}</div>`;
    el.querySelector('#bk').onclick=back;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');go(b.dataset.v)});
  },
  update(S,api,el){const w=el.querySelector('#wt');if(w&&S.v==='play')w.textContent=S.target?`${S.asker} is questioning ${S.target}`:`${S.asker} is choosing who to question`},
  timeup(S,api){if(S.v==='brief'&&!S.k.endsWith('r'))api.send({a:'ready'})}
};
registerGame({id:'mole',name:'Mole Hunt',tag:'Find the one who doesn\'t know where you are.',players:[3,10],art:ART,
  how:['Everyone secretly learns the <b>place</b> and a role, except the <b>Mole</b>.','Take turns questioning each other out loud. Prove you know the place without saying it.','Accuse anyone at any time (once per round). Or when the timer ends, everyone votes. The Mole wins by escaping, or by naming the place.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds']],def:3},{k:'mins',label:'Round length',opts:[[5,'5 min'],[7,'7 min'],[9,'9 min']],def:7}],
  create,phone});
})();
