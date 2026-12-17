/* Mole Hunt: everyone knows where you all are, except the Mole. Ask each other questions to
   sniff out the Mole without giving the place away. The Mole tries to blend in or work it out. */
(()=>{
const PL=(en,es,roles)=>({en,es,roles:roles.map(([a,b])=>({en:a,es:b}))});
const PLACES=[
 PL('Lighthouse','Faro',[['Keeper','Farero'],['Ship captain','Capitán de barco'],['Tourist','Turista'],['Painter','Pintor'],['Seagull expert','Experto en gaviotas'],['Electrician','Electricista']]),
 PL('Ski lodge','Cabaña de esquí',[['Ski instructor','Instructor de esquí'],['Snowboarder','Snowboarder'],['Barista','Barista'],['Injured skier','Esquiador lesionado'],['Lift operator','Operador del telesilla'],['Rich tourist','Turista rico']]),
 PL('Space station','Estación espacial',[['Commander','Comandante'],['Space scientist','Científico espacial'],['Space tourist','Turista espacial'],['Engineer','Ingeniero'],['Doctor','Médico'],['Alien in disguise','Extraterrestre disfrazado']]),
 PL('Wedding','Boda',[['Bride or groom','Novia o novio'],['Wedding planner','Organizador de bodas'],['DJ','DJ'],['Grumpy uncle','Tío gruñón'],['Photographer','Fotógrafo'],['Flower kid','Niño de las flores']]),
 PL('Bowling alley','Boliche',[['Champion bowler','Campeón de boliche'],['Shoe renter','Alquilador de zapatos'],['Birthday kid','Cumpleañero'],['Snack bar cook','Cocinero del bar'],['Mechanic','Mecánico'],['First-timer','Principiante']]),
 PL('Zoo','Zoológico',[['Zookeeper','Cuidador'],['Vet','Veterinario'],['Lost child','Niño perdido'],['Ice cream seller','Heladero'],['School teacher','Maestro'],['Escaped monkey','Mono escapado']]),
 PL('Movie set','Set de cine',[['Director','Director'],['Movie star','Estrella de cine'],['Stunt double','Doble de acción'],['Makeup artist','Maquillador'],['Extra','Extra'],['Camera operator','Camarógrafo']]),
 PL('Food truck festival','Festival de food trucks',[['Taco chef','Chef de tacos'],['Food critic','Crítico gastronómico'],['Hungry teenager','Adolescente hambriento'],['Musician','Músico'],['Cashier','Cajero'],['Health inspector','Inspector de sanidad']]),
 PL('Submarine','Submarino',[['Captain','Capitán'],['Sonar operator','Operador de sonar'],['Cook','Cocinero'],['Marine biologist','Biólogo marino'],['Mechanic','Mecánico'],['New recruit','Recluta nuevo']]),
 PL('Ice cream factory','Fábrica de helados',[['Flavor inventor','Inventor de sabores'],['Taste tester','Catador'],['Forklift driver','Conductor de montacargas'],['Tour guide','Guía turístico'],['Boss','Jefe'],['Kid on a tour','Niño de visita']]),
 PL('Rodeo','Rodeo',[['Bull rider','Jinete de toros'],['Rodeo clown','Payaso de rodeo'],['Announcer','Locutor'],['Horse','Caballo'],['Nacho seller','Vendedor de nachos'],['Cowboy fan','Fan vaquero']]),
 PL('Laundromat','Lavandería',[['Owner','Dueño'],['Student','Estudiante'],['Lost-sock hunter','Cazador de calcetines'],['Repair person','Técnico'],['Sleepy parent','Padre con sueño'],['Detective','Detective']]),
 PL('Volcano observatory','Observatorio volcánico',[['Volcano scientist','Vulcanólogo'],['Helicopter pilot','Piloto de helicóptero'],['Journalist','Periodista'],['Hiker','Excursionista'],['Drone operator','Operador de drones'],['Nervous intern','Becario nervioso']]),
 PL('Treehouse','Casa del árbol',[['Club leader','Líder del club'],['Little sibling','Hermanito'],['Squirrel','Ardilla'],['Builder','Constructor'],['Parent with snacks','Padre con meriendas'],['Spy from next door','Espía vecino']]),
 PL('Car wash','Autolavado',[['Car wash worker','Lavador'],['Customer','Cliente'],['Owner','Dueño'],['Dog in the car','Perro en el coche'],['Vending machine fixer','Técnico de la máquina'],['Influencer','Influencer']]),
 PL('Library','Biblioteca',[['Librarian','Bibliotecario'],['Student cramming','Estudiante estudiando'],['Author','Autor'],['Toddler','Niño pequeño'],['Security guard','Guardia de seguridad'],['Book club member','Miembro del club de lectura']]),
 PL('Hospital','Hospital',[['Surgeon','Cirujano'],['Nurse','Enfermero'],['Patient','Paciente'],['Visitor','Visita'],['Janitor','Conserje'],['Ambulance driver','Conductor de ambulancia']]),
 PL('Pirate-themed water park','Parque acuático pirata',[['Lifeguard','Salvavidas'],['Costumed pirate','Pirata disfrazado'],['Swimmer','Nadador'],['Snack seller','Vendedor de botanas'],['Slide tester','Probador de toboganes'],['Sunburned dad','Papá quemado por el sol']]),
 PL('Airport','Aeropuerto',[['Pilot','Piloto'],['Flight attendant','Auxiliar de vuelo'],['Security officer','Agente de seguridad'],['Late traveler','Viajero atrasado'],['Baggage handler','Maletero'],['Duty-free seller','Vendedor de free shop']]),
 PL('Haunted house tour','Recorrido de casa embrujada',[['Tour guide','Guía'],['Ghost actor','Actor fantasma'],['Scared teen','Adolescente asustado'],['Skeptic','Escéptico'],['Ticket seller','Taquillero'],['Real ghost','Fantasma de verdad']]),
 PL('Farmers market','Mercado de agricultores',[['Farmer','Granjero'],['Beekeeper','Apicultor'],['Chef','Chef'],['Musician','Músico'],['Dog walker','Paseador de perros'],['Cheese maker','Quesero']]),
 PL('Train sleeper car','Coche cama de tren',[['Conductor','Revisor'],['Sleepy traveler','Viajero dormido'],['Snorer','Roncador'],['Detective','Detective'],['Musician','Músico'],['Snack cart driver','Vendedor del carrito']]),
 PL('Gym','Gimnasio',[['Personal trainer','Entrenador personal'],['Bodybuilder','Fisicoculturista'],['Yoga teacher','Maestro de yoga'],['Beginner','Principiante'],['Front desk','Recepcionista'],['Someone who just came for the sauna','Alguien que solo vino al sauna']]),
 PL('Camping trip','Campamento',[['Camp leader','Líder del campamento'],['Bear watcher','Vigilante de osos'],['Marshmallow roaster','Tostador de bombones'],['Lost hiker','Excursionista perdido'],['Park ranger','Guardabosques'],['Mosquito magnet','Imán de mosquitos']]),
 PL('Recording studio','Estudio de grabación',[['Singer','Cantante'],['Producer','Productor'],['Drummer','Baterista'],['Sound engineer','Ingeniero de sonido'],['Manager','Mánager'],['Pizza delivery','Repartidor de pizza']]),
 PL('Bakery','Panadería',[['Head baker','Panadero jefe'],['Cake decorator','Decorador de pasteles'],['Customer','Cliente'],['Delivery driver','Repartidor'],['Apprentice','Aprendiz'],['Food blogger','Bloguero de comida']]),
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
      ctx.notice(t('Not enough votes. Keep questioning!'));G.acc=null;G.votes={};G.phase='play';ctx.timer(Math.max(15,Math.round(G.saved/1000)));SND.buzz();ctx.draw();ctx.push()}
  }
  function startFinal(){G.phase='final';G.votes={};ctx.timer(40);SND.drum();ctx.draw();ctx.push()}
  function tallyFinal(){
    const tl={};Object.values(G.votes).forEach(v=>tl[v]=(tl[v]||0)+1);
    const max=Math.max(0,...Object.values(tl)),top=Object.keys(tl).filter(k=>tl[k]===max);
    G.tally=tl;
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
      ctx.over({title:'Final scores',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  const placesHTML=()=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;width:100%">${PLACES.map(p=>`<div class="card" style="padding:6px 10px;font-weight:700;font-size:15px;border-radius:10px">${esc(L(p))}</div>`).join('')}</div>`;
  const resText=()=>{const r=G.result,m=esc(name(G.mole));
    const w=r.kind==='wrong'?esc(name(r.who)):r.kind==='guesswrong'?esc(L(PLACES.find(x=>x.en===r.who)||r.who)):'';
    return t({caught:'Caught! {m} was the Mole.',wrong:'Wrong person! {w} was innocent. {m} was the Mole.',tie:'No agreement… {m} the Mole slips away!',guessright:'{m} the Mole worked out the place!',guesswrong:'{m} the Mole guessed “{w}”, and got it wrong!'}[r.kind],{m,w})};
  return{
    start(){newRound()},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="sp"></span>${G.phase==='res'?'':ctx.clock()}</div>`;
      if(G.phase==='brief')return`${head}<div class="stage"><h1>${t('Check your phone, secretly')}</h1><h2>${t('Everyone knows the place and their role… except the Mole.')}</h2>${ART.replace('<svg','<svg style="width:240px"')}
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.ready.has(id)?'done':'')).join('')}</div></div>`;
      if(G.phase==='play'){
        const a=G.asker,tg=G.target;
        return`${head}<div class="stage" style="gap:16px">
          <h1 style="font-size:clamp(34px,4vw,70px)">${tg?t('{a} is questioning {b}',{a:`<span style="color:${P(a)?.color}">${esc(name(a))}</span>`,b:`<span style="color:${P(tg)?.color}">${esc(name(tg))}</span>`}):t('{a}, pick someone to question',{a:`<span style="color:${P(a)?.color}">${esc(name(a))}</span>`})}</h1>
          <h2>${t('Ask about the place without giving it away. Anyone can call a vote from their phone.')}</h2>
          <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===a||id===tg?'turn':'',G.called.has(id)?` <em>${t('accused')}</em>`:'')).join('')}</div>
          <h2 style="margin-top:8px">${t('Possible places')}</h2>${placesHTML()}</div>`}
      if(G.phase==='acc')return`${head}<div class="stage"><div class="banner pop">${t('{a} accuses {b}!',{a:esc(name(G.acc.by)),b:esc(name(G.acc.sus))})}</div><h1>${t('Is {p} the Mole?',{p:esc(name(G.acc.sus))})}</h1><h2>${t('Everyone else votes on their phone. A majority yes ends the round.')}</h2>
        <div class="chips" style="justify-content:center">${voters().map(id=>ctx.chip(P(id),G.votes[id]!==undefined?'done':'')).join('')}</div></div>`;
      if(G.phase==='final')return`${head}<div class="stage"><h1>${t("Time's up! Final vote")}</h1><h2>${t('Everyone picks who they think the Mole is. Most votes decides.')}</h2>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.votes[id]?'done':'')).join('')}</div></div>`;
      return`${head}<div class="stage" style="gap:16px"><div class="banner pop">${resText()}</div>
        <h1>${t('The place was: {p}',{p:esc(L(G.place))})}</h1>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===G.mole?'turn':'',` <em>${id===G.mole?t('Mole'):esc(L(G.roles[id]))} · ${G.score[id]}</em>`)).join('')}</div>
        <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next round')}</button></div>`;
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

const watchTxt=S=>S.target?t('{a} is questioning {b}',{a:S.asker,b:S.target}):t('{a} is choosing who to question',{a:S.asker});
const voteIn=()=>`<div class="center"><h1>${t('Vote in')}</h1><p class="muted">${t('Waiting for the others…')}</p></div>`;
const phone={
  render(S,api,el){
    const s=S.secret;
    const sec=`<div class="secret"><span class="cover">${t('Tap to show')}</span>${s.mole?`<small>${t('Your secret')}</small><b>${t("You're the Mole!")}</b><small>${t('Nobody told you where you are. Listen closely, blend in, and guess the place before you get caught.')}</small>`:`<small>${t('The place')}</small><b>${bi(s.place)}</b><small>${t('Your role:')} ${bi(s.role)}</small>`}<small style="opacity:.7">${t('Tap to hide')}</small></div>`;
    const guessBtn=s.mole?`<button id="mg">${t('I know the place!')}</button>`:'';
    if(S.v==='brief'){
      el.innerHTML=`<h2>${t('Round {a} of {b}',{a:S.round,b:S.rounds})}</h2>${sec}<p class="muted" style="margin:0">${t(s.mole?'Act natural. Your questions and answers should sound like you belong.':'Ask and answer questions that prove you know the place, without making it obvious to the Mole.')}</p><div class="grow"></div>
        ${S.k.endsWith('r')?`<p class="muted" style="text-align:center">${t('Waiting for everyone…')}</p>`:`<button class="pri wide" id="ok">${t('Got it')}</button>`}`;
      const b=el.querySelector('#ok');if(b)b.onclick=()=>api.sure({a:'ready'});
    }else if(S.v==='play'){
      let main='';
      if(S.role==='ask')main=`<h1 style="font-size:26px">${t('Your turn to ask!')}</h1><p class="muted" style="margin:0">${t('Pick who to question, then ask them out loud.')}</p><div class="list">${S.askable.map(o=>`<button data-ask="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`;
      else if(S.role==='asking')main=`<h1 style="font-size:26px">${t('Ask {p} your question out loud',{p:esc(S.target)})}</h1><p class="muted" style="margin:0">${t("When they answer, it's their turn to ask.")}</p>`;
      else if(S.role==='answer')main=`<h1 style="font-size:26px">${t('{p} is asking you!',{p:esc(S.asker)})}</h1><p class="muted" style="margin:0">${t('Answer out loud, then tap below. You ask next.')}</p><button class="pri wide" id="ans">${t("I've answered")}</button>`;
      else main=`<h1 style="font-size:24px" id="wt">${esc(watchTxt(S))}</h1>`;
      el.innerHTML=`${sec}${main}<div class="grow"></div>${guessBtn}${S.canCall?`<button class="warn" id="acc">${t('Accuse someone')}</button>`:`<p class="muted" style="margin:0;text-align:center">${t("You've used your accusation this round.")}</p>`}`;
      el.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-ask]').forEach(x=>x.disabled=true);api.sure({a:'ask',id:b.dataset.ask})});
      const ans=el.querySelector('#ans');if(ans)ans.onclick=()=>{ans.disabled=true;api.sure({a:'answered'})};
      const acc=el.querySelector('#acc');if(acc)acc.onclick=()=>phone._list(el,t('Who is the Mole?'),t('You can accuse once per round. Everyone else then votes yes or no.'),S.others.map(o=>[o.id,`<i style="background:${o.color}"></i>${esc(o.name)}`]),id=>api.sure({a:'accuse',id}),()=>phone.render(S,api,el));
    }else if(S.v==='acc'){
      el.innerHTML=`<div class="banner">${S.me_sus?t('{a} accuses you!',{a:esc(S.by)}):t('{a} accuses {b}!',{a:esc(S.by),b:esc(S.sus)})}</div>${sec}
        ${S.me_sus?`<div class="center"><h1>${t('Defend yourself!')}</h1><p class="muted">${t('Everyone else is voting.')}</p></div>`:S.voted?voteIn():`<h1 style="font-size:26px">${t('Is {p} the Mole?',{p:esc(S.sus)})}</h1><div class="row"><button class="pri wide" data-y="1">${t('Yes')}</button><button class="wide" data-y="0">${t('No')}</button></div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-y]').forEach(x=>x.disabled=true);api.sure({a:'yes',v:b.dataset.y==='1'})});
    }else if(S.v==='final'){
      el.innerHTML=`${sec}${S.voted?voteIn():`<h1 style="font-size:26px">${t("Who's the Mole?")}</h1><div class="list">${S.others.map(o=>`<button data-f="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-f]').forEach(x=>x.disabled=true);api.sure({a:'final',id:b.dataset.f})});
    }else if(S.v==='res'){
      el.innerHTML=`<div class="center"><h1>${t(S.win?'Your side wins!':'Your side lost this one')}</h1><p class="muted" style="font-size:18px">${t('The place was {p}. The Mole was {m}.',{p:`<b style="color:var(--ink)">${bi(S.place)}</b>`,m:esc(S.mole)})}</p><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.round>=S.rounds?'See final scores':'Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
    const mg=el.querySelector('#mg');
    if(mg)mg.onclick=()=>phone._list(el,t('Where are we?'),t('Careful: one guess only. Right wins you 3 points, wrong ends the round for the others.'),S.places.map(p=>[p.en,bi(p)]),place=>api.sure({a:'guess',place}),()=>phone.render(S,api,el));
  },
  _list(el,title,sub,items,go,back){
    el.innerHTML=`<h1 style="font-size:26px">${title}</h1><p class="muted" style="margin:0">${sub}</p><button id="bk">${t('Back')}</button><div class="list">${items.map(([v,h])=>`<button data-v="${esc(v)}">${h}</button>`).join('')}</div>`;
    el.querySelector('#bk').onclick=back;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');go(b.dataset.v)});
  },
  update(S,api,el){const w=el.querySelector('#wt');if(w&&S.v==='play')w.textContent=watchTxt(S)},
  timeup(S,api){if(S.v==='brief'&&!S.k.endsWith('r'))api.send({a:'ready'})}
};
registerGame({id:'mole',name:'Mole Hunt',tag:'Find the one who doesn\'t know where you are.',players:[3,10],art:ART,
  how:['Everyone secretly learns the <b>place</b> and a role, except the <b>Mole</b>.','Take turns questioning each other out loud. Prove you know the place without saying it.','Accuse anyone at any time (once per round). Or when the timer ends, everyone votes. The Mole wins by escaping, or by naming the place.'],
  settings:[{k:'rounds',label:'Rounds',help:'How many places you play. There is a new Mole every round.',opts:[[3,'3 rounds'],[5,'5 rounds']],def:3},{k:'mins',label:'Round length',help:'How long everyone can question each other before the final vote.',opts:[[5,'5 min'],[7,'7 min'],[9,'9 min']],def:7}],
  howEs:['Todos descubren en secreto el <b>lugar</b> y un papel, menos el <b>Topo</b>.','Por turnos, háganse preguntas en voz alta. Demuestra que conoces el lugar sin decirlo.','Acusa a quien quieras en cualquier momento (una vez por ronda). O al acabar el tiempo, todos votan. El Topo gana si escapa o si adivina el lugar.'],
  create,phone});
})();
