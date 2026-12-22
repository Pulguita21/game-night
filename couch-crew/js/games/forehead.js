/* Forehead Frenzy: the guesser holds their phone up to their forehead showing a word. Everyone else
   shouts clues and taps "Got it" or "Skip" on their own phones. The TV keeps the clock and the score, so if the
   guesser's phone drops out the turn just pauses until they come back (or the TV skips their turn). */
(()=>{
const W=(en,es)=>({en,es});
const DECKS={
 animals:{n:W('Animals','Animales'),e:'🐾',w:[W('Elephant','Elefante'),W('Penguin','Pingüino'),W('Kangaroo','Canguro'),W('Giraffe','Jirafa'),W('Octopus','Pulpo'),W('Shark','Tiburón'),W('Butterfly','Mariposa'),W('Turtle','Tortuga'),W('Monkey','Mono'),W('Owl','Búho'),W('Snake','Serpiente'),W('Horse','Caballo'),W('Chicken','Gallina'),W('Frog','Rana'),W('Lion','León'),W('Bat','Murciélago'),W('Crab','Cangrejo'),W('Zebra','Cebra'),W('Bear','Oso'),W('Dolphin','Delfín'),W('Spider','Araña'),W('Rabbit','Conejo'),W('Cow','Vaca'),W('Squirrel','Ardilla'),W('Camel','Camello'),W('Parrot','Loro'),W('Pig','Cerdo'),W('Whale','Ballena'),W('Mosquito','Mosquito'),W('Flamingo','Flamenco')]},
 food:{n:W('Food','Comida'),e:'🌮',w:[W('Taco','Taco'),W('Pizza','Pizza'),W('Ice cream','Helado'),W('Banana','Plátano'),W('Popcorn','Palomitas'),W('Hot dog','Hot dog'),W('Spaghetti','Espagueti'),W('Watermelon','Sandía'),W('Pancakes','Hot cakes'),W('Burrito','Burrito'),W('Sushi','Sushi'),W('Cake','Pastel'),W('Egg','Huevo'),W('Cheese','Queso'),W('Lemon','Limón'),W('Chocolate','Chocolate'),W('Soup','Sopa'),W('Tamale','Tamal'),W('Cereal','Cereal'),W('Hamburger','Hamburguesa'),W('Avocado','Aguacate'),W('French fries','Papas fritas'),W('Corn','Elote'),W('Donut','Dona'),W('Salad','Ensalada'),W('Coffee','Café'),W('Strawberry','Fresa'),W('Bread','Pan'),W('Churro','Churro'),W('Pineapple','Piña')]},
 actions:{n:W('Actions','Acciones'),e:'🏃',w:[W('Swimming','Nadar'),W('Sleeping','Dormir'),W('Dancing','Bailar'),W('Cooking','Cocinar'),W('Brushing teeth','Lavarse los dientes'),W('Driving','Manejar'),W('Singing','Cantar'),W('Fishing','Pescar'),W('Sneezing','Estornudar'),W('Climbing','Escalar'),W('Painting','Pintar'),W('Laughing','Reír'),W('Crying','Llorar'),W('Reading','Leer'),W('Jumping rope','Saltar la cuerda'),W('Taking a selfie','Tomarse una selfie'),W('Yawning','Bostezar'),W('Running','Correr'),W('Clapping','Aplaudir'),W('Whistling','Silbar'),W('Skiing','Esquiar'),W('Typing','Escribir en teclado'),W('Hugging','Abrazar'),W('Juggling','Hacer malabares'),W('Bowling','Jugar boliche'),W('Knocking on a door','Tocar la puerta'),W('Shopping','Ir de compras'),W('Surfing','Surfear'),W('Waving','Saludar con la mano'),W('Ironing clothes','Planchar ropa')]},
 things:{n:W('Things','Cosas'),e:'🧸',w:[W('Umbrella','Paraguas'),W('Toothbrush','Cepillo de dientes'),W('Guitar','Guitarra'),W('Bicycle','Bicicleta'),W('Clock','Reloj'),W('Pillow','Almohada'),W('Scissors','Tijeras'),W('Ladder','Escalera'),W('Balloon','Globo'),W('Glasses','Lentes'),W('Candle','Vela'),W('Key','Llave'),W('Mirror','Espejo'),W('Piñata','Piñata'),W('Backpack','Mochila'),W('Hammer','Martillo'),W('Camera','Cámara'),W('Rocket','Cohete'),W('Sombrero','Sombrero'),W('Remote control','Control remoto'),W('Shoe','Zapato'),W('Kite','Papalote'),W('Fridge','Refrigerador'),W('Bed','Cama'),W('Phone','Teléfono'),W('Book','Libro'),W('Crown','Corona'),W('Broom','Escoba'),W('Snowman','Muñeco de nieve'),W('Treasure chest','Cofre del tesoro')]},
 places:{n:W('Places','Lugares'),e:'🗺️',w:[W('Beach','Playa'),W('Hospital','Hospital'),W('School','Escuela'),W('Airport','Aeropuerto'),W('Zoo','Zoológico'),W('Library','Biblioteca'),W('Supermarket','Supermercado'),W('Movie theater','Cine'),W('Desert','Desierto'),W('Jungle','Selva'),W('Volcano','Volcán'),W('Castle','Castillo'),W('Farm','Granja'),W('Gym','Gimnasio'),W('Bakery','Panadería'),W('Space','El espacio'),W('Kitchen','Cocina'),W('Park','Parque'),W('Church','Iglesia'),W('Circus','Circo'),W('Museum','Museo'),W('Bathroom','Baño'),W('Island','Isla'),W('Restaurant','Restaurante'),W('Stadium','Estadio'),W('Swimming pool','Alberca'),W('Bank','Banco'),W('Mountain','Montaña'),W('Market','Mercado'),W('Pyramid','Pirámide')]},
};
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="58" r="26" fill="#f1c27d"/><circle cx="50" cy="62" r="3" fill="#1d2b3a"/><circle cx="70" cy="62" r="3" fill="#1d2b3a"/><path d="M52 74q8 5 16 0" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="34" y="8" width="52" height="34" rx="6" fill="#1d2b3a"/><rect x="38" y="12" width="44" height="26" rx="3" fill="#ffe066"/><text x="60" y="30" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="12" font-weight="700" fill="#c2255c">TACO</text><path d="M14 30l8 4M10 46h9M106 30l-8 4M110 46h-9" stroke="#c2255c" stroke-width="3" stroke-linecap="round"/></svg>`;

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const secs=+set.time||60,rounds=+set.rounds||1,deckKey=set.deck||'mix';
  const pool=deckKey==='mix'?Object.values(DECKS).flatMap(d=>d.w):(DECKS[deckKey]||DECKS.animals).w;
  let words=shuffle(pool),wi=0;const draw=()=>{if(wi>=words.length){words=shuffle(pool);wi=0}return words[wi++]};
  const order=shuffle(roster);
  const G={phase:'ready',turn:0,total:order.length*rounds,who:null,word:null,n:0,got:[],skip:[],score:{},seq:0,paused:0,saved:0,hold:0,after:null};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function nextTurn(){
    if(G.turn>=G.total)return finish();
    G.who=order[G.turn%order.length];G.turn++;G.got=[];G.skip=[];G.word=null;G.paused=0;G.phase='ready';G.seq++;ctx.timer(30);
  }
  function go(){if(G.phase!=='ready')return;G.phase='play';G.word=draw();G.n++;G.seq++;ctx.timer(secs);SND.whoosh()}
  function mark(ok){
    if(G.phase!=='play'||G.paused)return;
    (ok?G.got:G.skip).push(G.word);if(ok){G.score[G.who]++;SND.ding()}else SND.whoosh();
    G.word=draw();G.n++;G.seq++;
  }
  function endTurn(){G.phase='turnend';G.paused=0;ctx.stop();G.seq++;SND.fanfare();later(7000,nextTurn)}
  function pause(){if(G.phase!=='play'||G.paused)return;G.saved=ctx.left();ctx.stop();G.paused=Date.now();G.seq++;SND.buzz()}
  function resume(){if(!G.paused)return;G.paused=0;ctx.timer(Math.max(5,Math.round(G.saved/1000)));G.seq++;SND.pop()}
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const best=Math.max(...roster.map(id=>G.score[id]));
    ctx.over({title:'Final scores',rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} words',sv:{n:G.score[id]},win:G.score[id]===best}))});
  }
  return{
    start(){nextTurn()},
    tick(){
      if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='play'&&!G.paused&&!on(G.who)){pause();ctx.draw();ctx.push()}
    },
    render(){
      const w=`<span style="color:${P(G.who)?.color}">${esc(name(G.who))}</span>`;
      const head=`<div class="topline"><span class="pill">${t('Turn {a} of {b}',{a:G.turn,b:G.total})}</span><span class="sp"></span>${(G.phase==='play'&&!G.paused)||G.phase==='ready'?ctx.clock():''}</div>`;
      const board=`<div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),id===G.who?'turn':'',` <em>${G.score[id]}</em>`)).join('')}</div>`;
      if(G.phase==='ready')return`${head}<div class="stage"><h1>${t('{p}, put your phone on your forehead!',{p:w})}</h1>
        <h2>${t('Hold it with the screen facing everyone. Everyone else: give clues, then tap They got it! or Skip on your phone. No saying the word!')}</h2>${ART.replace('<svg','<svg style="width:200px"')}
        <p class="muted">${t('Starts when {p} taps Start.',{p:w})}</p>${board}</div>`;
      if(G.phase==='play'){
        if(G.paused)return`${head}<div class="stage"><div class="banner pop" style="background:#e8590c;color:#fff;border-color:transparent">⏸ ${t("{p}'s phone dropped out. The clock is paused.",{p:esc(name(G.who))})}</div>
          <h2>${t('Open the game again on any phone with the same name to keep going, or skip this turn.')}</h2><button class="pri bigbtn" id="fskip">${t('Skip this turn')}</button>${board}</div>`;
        return`${head}<div class="stage"><h1>${t('{p} is guessing!',{p:w})}</h1><div class="fhcount"><span>✅ ${G.got.length}</span><span>⏭️ ${G.skip.length}</span></div>
          <h2>${t('The word is on their phone. Look at it, not the TV!')}</h2>${board}</div>`}
      if(G.phase==='turnend')return`${head}<div class="stage"><div class="banner pop">${t('{p} got {n}!',{p:w,n:G.got.length})}</div>
        <div class="fhres">${G.got.map(x=>`<span class="pill ok">✅ ${esc(x.en)} · ${esc(x.es)}</span>`).join('')}${G.skip.map(x=>`<span class="pill" style="opacity:.6">⏭️ ${esc(x.en)} · ${esc(x.es)}</span>`).join('')}</div>${board}</div>`;
      return`${head}<div class="stage"><h1>${t('Game over!')}</h1></div>`;
    },
    mounted(){const s=$('#fskip');if(s)s.onclick=()=>{endTurn();ctx.draw();ctx.push()}},
    timeout(){if(G.phase==='ready'){if(on(G.who))go();else{nextTurn()}}else if(G.phase==='play')endTurn();ctx.draw();ctx.push()},
    left(p){if(p.id===G.who&&G.phase==='play'){pause();ctx.draw();ctx.push()}},
    joined(p){if(p.id===G.who&&G.paused){resume();ctx.draw();ctx.push()}},
    msg(p,d){
      const me=p.id;
      if(d.a==='start'&&G.phase==='ready'&&me===G.who)go();
      else if((d.a==='got'||d.a==='skip')&&G.phase==='play'&&+d.n===G.n&&(me!==G.who||d.a==='skip'))mark(d.a==='got');
      else if(d.a==='endturn'&&G.paused)endTurn();
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,mine=me===G.who,base={mine,wname:name(G.who),score:G.score[me],bk:G.seq,got:G.got.length};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ready')return{...base,v:'ready',k:'r'+G.turn};
      if(G.phase==='turnend')return{...base,v:'turnend',k:'e'+G.turn,timed:false};
      if(G.paused)return{...base,v:'paused',k:'p'+G.n,timed:false};
      return{...base,v:'play',k:'w'+G.n,word:G.word,n:G.n};
    }
  };
}
const phone={
  render(S,api,el){
    const root=el.closest('.ph')||document.body;root.classList.toggle('fhfull',S.v==='play'&&S.mine);
    if(S.v==='ready')el.innerHTML=S.mine?`<h1 class="hmsg">${t('Your turn to guess!')}</h1><p class="muted" style="margin:0">${t('Tap Start, then hold your phone on your forehead with the screen facing everyone. Guess the word from their clues.')}</p><div class="grow"></div><button class="pri wide" id="fgo" style="min-height:80px;font-size:24px">${t('Start')}</button>`
      :`<h1 class="hmsg">${t('{p} is about to guess',{p:esc(S.wname)})}</h1><p class="muted">${t("You'll see the word here. Give clues without saying it, then tap They got it! or Skip.")}</p>`;
    else if(S.v==='play'){
      if(S.mine)el.innerHTML=`<div class="fhword"><b>${esc(S.word.en)}</b><small>${esc(S.word.es)}</small></div><button class="fhskip" id="fpass">${t('Skip')} ⏭️</button>`;
      else el.innerHTML=`<p class="muted" style="margin:0">${t('{p} is guessing. Give clues!',{p:esc(S.wname)})}</p><div class="fhword sm"><b>${esc(S.word.en)}</b><small>${esc(S.word.es)}</small></div>
        <div class="row2"><button class="fhbtn ok" id="fgot">✅ ${t('They got it!')}</button><button class="fhbtn" id="fsk">⏭️ ${t('Skip')}</button></div><p class="muted" style="margin:0;text-align:center">${t('Got {n} so far',{n:S.got})}</p>`;
    }
    else if(S.v==='paused')el.innerHTML=S.mine?`<div class="center"><h1 class="hmsg">${t('Welcome back!')}</h1></div>`
      :`<div class="center"><h1 class="hmsg">⏸ ${t("{p}'s phone dropped out",{p:esc(S.wname)})}</h1><p class="muted">${t('The clock is paused until they open the game again.')}</p><button id="fend">${t('Skip this turn')}</button></div>`;
    else if(S.v==='turnend')el.innerHTML=`<div class="center"><h1 class="hmsg">${S.mine?t('You got {n}!',{n:S.got}):t('{p} got {n}!',{p:esc(S.wname),n:S.got})}</h1><div class="pill" style="font-size:22px">${t('{n} words',{n:S.score})}</div></div>`;
    else el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Game over!')}</h1></div>`;
    const b=(id,d)=>{const x=el.querySelector(id);if(x)x.onclick=()=>{el.querySelectorAll('button').forEach(y=>y.disabled=true);api.send(d)}};
    b('#fgo',{a:'start'});b('#fgot',{a:'got',n:S.n});b('#fsk',{a:'skip',n:S.n});b('#fpass',{a:'skip',n:S.n});b('#fend',{a:'endturn'});
  },
  update(){}
};
registerGame({id:'forehead',name:'Forehead Frenzy',tag:'Hold your phone on your forehead and guess the word from everyone\'s clues.',players:[3,12],art:ART,
  how:['On your turn, tap <b>Start</b> and hold your phone on your forehead, screen facing out. It shows a word in English and Spanish.','Everyone else sees the word on their own phone. Shout clues, act it out, but <b>don\'t say the word</b>!','When you guess it, anyone taps <b>Got it</b> on their phone. Stuck? Tap <b>Skip</b>. You get a point for every word before time runs out.','The TV keeps the clock and the score. If your phone dies, the clock pauses: open the game on any phone with the same name to carry on, or skip the turn.'],
  howEs:['En tu turno, toca <b>Empezar</b> y pon tu teléfono en tu frente, con la pantalla hacia afuera. Muestra una palabra en inglés y español.','Los demás ven la palabra en su propio teléfono. Griten pistas, actúenla, pero <b>no digan la palabra</b>.','Cuando la adivines, cualquiera toca <b>¡Lo tiene!</b> en su teléfono. ¿Atorado? Toca <b>Pasar</b>. Ganas un punto por cada palabra antes de que se acabe el tiempo.','La tele lleva el reloj y los puntos. Si tu teléfono se apaga, el reloj se pausa: abre el juego en cualquier teléfono con el mismo nombre para seguir, o salta el turno.'],
  settings:[{k:'deck',label:'Words',opts:[['mix','Mix of all'],['animals','Animals'],['food','Food'],['actions','Actions'],['things','Things'],['places','Places']],def:'mix'},
    {k:'time',label:'Time per turn',opts:[[45,'45 sec'],[60,'60 sec'],[90,'90 sec']],def:60},{k:'rounds',label:'Rounds',opts:[[1,'1 each'],[2,'2 each']],def:1}],
  create,phone});
})();
