/* Who Knows Me?: each round one player is the star. They secretly answer a question about themselves,
   and everyone else guesses what they picked. Questions and answers are in English and Spanish. */
(()=>{
const W=(en,es)=>({en,es});
const Q=(q,opts)=>({q,opts});
const BANK=[
 Q(W('Perfect Sunday?','¿Domingo perfecto?'),[W('Sleep in','Dormir hasta tarde'),W('Outdoors','Al aire libre'),W('With family','Con la familia'),W('Movies and couch','Películas y sillón')]),
 Q(W('Favorite meal of the day?','¿Comida favorita del día?'),[W('Breakfast','Desayuno'),W('Lunch','Comida'),W('Dinner','Cena'),W('Late-night snack','Antojo de medianoche')]),
 Q(W('Dream vacation?','¿Vacaciones soñadas?'),[W('Beach','Playa'),W('Mountains','Montaña'),W('Big city','Gran ciudad'),W('Road trip','Viaje en carretera')]),
 Q(W('Which superpower would you pick?','¿Qué superpoder elegirías?'),[W('Fly','Volar'),W('Be invisible','Ser invisible'),W('Read minds','Leer mentes'),W('Teleport','Teletransportarte')]),
 Q(W('Pizza topping you\'d pick?','¿Qué ingrediente de pizza elegirías?'),[W('Pepperoni','Pepperoni'),W('Pineapple','Piña'),W('Veggies','Verduras'),W('Just cheese','Solo queso')]),
 Q(W('What scares you most?','¿Qué te da más miedo?'),[W('Spiders','Arañas'),W('Heights','Las alturas'),W('Public speaking','Hablar en público'),W('The dark','La oscuridad')]),
 Q(W('Morning person or night owl?','¿Madrugador o nocturno?'),[W('Up early','Madrugador'),W('Night owl','Nocturno'),W('Depends on the day','Depende del día'),W('Always tired','Siempre cansado')]),
 Q(W('Best pet?','¿Mejor mascota?'),[W('Dog','Perro'),W('Cat','Gato'),W('Fish or bird','Pez o pájaro'),W('No pets, thanks','Sin mascotas, gracias')]),
 Q(W('How do you like your coffee?','¿Cómo te gusta el café?'),[W('Black','Negro'),W('Lots of milk and sugar','Con mucha leche y azúcar'),W('Iced','Frío'),W('No coffee for me','No tomo café')]),
 Q(W('If you won the lottery, first thing you\'d buy?','Si ganaras la lotería, ¿qué comprarías primero?'),[W('A house','Una casa'),W('A car','Un carro'),W('A trip','Un viaje'),W('Gifts for family','Regalos para la familia')]),
 Q(W('Favorite season?','¿Estación favorita?'),[W('Spring','Primavera'),W('Summer','Verano'),W('Fall','Otoño'),W('Winter','Invierno')]),
 Q(W('At a party, you are…','En una fiesta, tú eres…'),[W('On the dance floor','En la pista de baile'),W('Near the food','Cerca de la comida'),W('Chatting in a corner','Platicando en una esquina'),W('Leaving early','Saliendo temprano')]),
 Q(W('Your go-to comfort food?','¿Tu comida reconfortante?'),[W('Tacos','Tacos'),W('Ice cream','Helado'),W('Soup','Sopa'),W('Pizza','Pizza')]),
 Q(W('Which would you rather do all day?','¿Qué preferirías hacer todo el día?'),[W('Play video games','Jugar videojuegos'),W('Read','Leer'),W('Play a sport','Hacer deporte'),W('Cook','Cocinar')]),
 Q(W('Your phone battery is usually…','La batería de tu teléfono casi siempre está…'),[W('Full','Llena'),W('Half','A la mitad'),W('Almost dead','Casi muerta'),W('Dead','Muerta')]),
 Q(W('Favorite kind of movie?','¿Tipo de película favorito?'),[W('Comedy','Comedia'),W('Action','Acción'),W('Horror','Terror'),W('Romance','Romance')]),
 Q(W('How do you handle a long line?','¿Cómo manejas una fila larga?'),[W('Wait patiently','Espero con paciencia'),W('Scroll my phone','Veo mi teléfono'),W('Complain','Me quejo'),W('Leave','Me voy')]),
 Q(W('Best way to travel?','¿Mejor forma de viajar?'),[W('Plane','Avión'),W('Car','Carro'),W('Train','Tren'),W('Cruise ship','Crucero')]),
 Q(W('If you were an animal?','¿Si fueras un animal?'),[W('Lion','León'),W('Dolphin','Delfín'),W('Sloth','Perezoso'),W('Eagle','Águila')]),
 Q(W('Favorite dessert?','¿Postre favorito?'),[W('Cake','Pastel'),W('Flan','Flan'),W('Cookies','Galletas'),W('Fruit','Fruta')]),
 Q(W('Which chore do you hate most?','¿Qué quehacer odias más?'),[W('Dishes','Lavar trastes'),W('Laundry','Lavar ropa'),W('Vacuuming','Aspirar'),W('Taking out the trash','Sacar la basura')]),
 Q(W('How many alarms do you set?','¿Cuántas alarmas te pones?'),[W('None','Ninguna'),W('One','Una'),W('Two or three','Dos o tres'),W('Way too many','Demasiadas')]),
 Q(W('Best music for a road trip?','¿Mejor música para un viaje en carretera?'),[W('Pop','Pop'),W('Rock','Rock'),W('Regional Mexican','Regional mexicano'),W('Hip hop','Hip hop')]),
 Q(W('Biggest weakness?','¿Tu mayor debilidad?'),[W('Sweets','Los dulces'),W('Shopping','Las compras'),W('Sleeping in','Dormir de más'),W('Being late','Llegar tarde')]),
 Q(W('Which job would you try for a day?','¿Qué trabajo probarías por un día?'),[W('Chef','Chef'),W('Astronaut','Astronauta'),W('Movie star','Estrella de cine'),W('Zookeeper','Cuidador de zoológico')]),
 Q(W('How do you eat a burrito?','¿Cómo te comes un burrito?'),[W('Hands, no fear','Con las manos, sin miedo'),W('Knife and fork','Con cuchillo y tenedor'),W('Cut in half','Partido a la mitad'),W('Over a plate, carefully','Sobre un plato, con cuidado')]),
 Q(W('Favorite holiday?','¿Fiesta favorita?'),[W('Christmas','Navidad'),W('Halloween / Day of the Dead','Halloween / Día de Muertos'),W('Birthday','Cumpleaños'),W('New Year\'s','Año Nuevo')]),
 Q(W('When you get lost, you…','Cuando te pierdes, tú…'),[W('Use the map app','Uso el mapa del teléfono'),W('Ask someone','Le pregunto a alguien'),W('Keep driving','Sigo manejando'),W('Panic','Entro en pánico')]),
 Q(W('Sweet or salty snacks?','¿Botanas dulces o saladas?'),[W('Sweet','Dulces'),W('Salty','Saladas'),W('Spicy','Picantes'),W('All of them','Todas')]),
 Q(W('Your dream house is…','Tu casa soñada es…'),[W('By the beach','Junto a la playa'),W('In the city','En la ciudad'),W('On a ranch','En un rancho'),W('A cozy cabin','Una cabaña acogedora')]),
 Q(W('What do you do first in the morning?','¿Qué haces primero en la mañana?'),[W('Check my phone','Ver el teléfono'),W('Coffee','Café'),W('Shower','Bañarme'),W('Hit snooze','Apagar la alarma otra vez')]),
 Q(W('Best gift to get?','¿Mejor regalo para recibir?'),[W('Money','Dinero'),W('Something handmade','Algo hecho a mano'),W('A trip','Un viaje'),W('Food','Comida')]),
 Q(W('How do you dance?','¿Cómo bailas?'),[W('Like a pro','Como profesional'),W('Only when nobody\'s looking','Solo cuando nadie me ve'),W('Two-step only','Solo un pasito'),W('I don\'t dance','No bailo')]),
 Q(W('Which would you give up for a year?','¿A qué renunciarías por un año?'),[W('Social media','Redes sociales'),W('Sweets','Dulces'),W('Coffee','Café'),W('TV and streaming','Tele y series')]),
 Q(W('Favorite sport to watch?','¿Deporte favorito para ver?'),[W('Soccer','Fútbol'),W('American football','Fútbol americano'),W('Basketball','Básquetbol'),W('I don\'t watch sports','No veo deportes')]),
 Q(W('How messy is your car?','¿Qué tan desordenado está tu carro?'),[W('Spotless','Impecable'),W('A little messy','Un poco desordenado'),W('Very messy','Muy desordenado'),W('Don\'t look inside','No mires adentro')]),
 Q(W('What would you name a boat?','¿Cómo le pondrías a un barco?'),[W('Something funny','Algo chistoso'),W('A family name','Un nombre de la familia'),W('Something tough','Algo rudo'),W('I\'d never own a boat','Nunca tendría un barco')]),
 Q(W('How do you spend a rainy day?','¿Cómo pasas un día lluvioso?'),[W('Napping','Durmiendo siesta'),W('Baking','Horneando'),W('Watching movies','Viendo películas'),W('Splashing outside','Brincando en los charcos')]),
 Q(W('Which talent would you want?','¿Qué talento te gustaría tener?'),[W('Singing','Cantar'),W('Painting','Pintar'),W('Playing guitar','Tocar guitarra'),W('Speaking 5 languages','Hablar 5 idiomas')]),
 Q(W('Favorite breakfast?','¿Desayuno favorito?'),[W('Chilaquiles','Chilaquiles'),W('Pancakes','Hot cakes'),W('Eggs and bacon','Huevos con tocino'),W('Just coffee','Solo café')]),
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><circle cx="60" cy="40" r="22" fill="#f4c542"/><circle cx="52" cy="36" r="3" fill="#1d2b3a"/><circle cx="68" cy="36" r="3" fill="#1d2b3a"/><path d="M50 47q10 8 20 0" stroke="#1d2b3a" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 8l3 6 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#e8590c"/><g font-family="Fredoka,sans-serif" font-weight="700" font-size="18" fill="#c2255c"><text x="12" y="30">?</text><text x="98" y="34">?</text><text x="20" y="78">?</text><text x="92" y="80">?</text></g><rect x="38" y="68" width="44" height="14" rx="7" fill="#c2255c"/></svg>`;
const LET='ABCD';

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const turns=+set.turns||1,time=+set.time||25;
  const order=shuffle(roster),deck=shuffle(BANK);let di=0;
  const G={phase:'pick',r:0,total:order.length*turns,star:null,q:null,pick:null,guess:{},score:{},seq:0,hold:0,after:null};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  const guessers=()=>roster.filter(id=>id!==G.star);
  function next(){
    if(G.r>=G.total)return finish();
    G.star=order[G.r%order.length];G.r++;
    if(!on(G.star)&&roster.some(on)){return next()}
    if(di&&di%deck.length===0){const d2=shuffle(BANK);deck.splice(0,deck.length,...d2)}G.q=deck[(di++)%deck.length];G.pick=null;G.guess={};G.phase='pick';G.seq++;ctx.timer(time+10);SND.whoosh();
  }
  function toGuess(){G.phase='guess';G.seq++;ctx.timer(time);SND.pop()}
  function reveal(){
    if(G.phase!=='guess')return;ctx.stop();G.phase='reveal';G.seq++;
    const right=guessers().filter(id=>G.guess[id]===G.pick);
    right.forEach(id=>G.score[id]+=1);G.score[G.star]+=right.length;G.right=right;
    SND[right.length?'ding':'buzz']();later(6500,next);
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const best=Math.max(...roster.map(id=>G.score[id]));
    ctx.over({title:'Final scores',rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});
  }
  const qText=()=>`<div class="kq"><b>${esc(G.q.q.en)}</b><small>${esc(G.q.q.es)}</small></div>`;
  const opts=(show)=>`<div class="kopts">${G.q.opts.map((o,i)=>{const who=show?guessers().filter(id=>G.guess[id]===i):[];
    return`<div class="kopt ${show&&i===G.pick?'right':''} ${show&&i!==G.pick?'dim':''}"><i>${LET[i]}</i><span><b>${esc(o.en)}</b><small>${esc(o.es)}</small></span>${show?`<em>${who.map(id=>`<span class="kdot" style="background:${P(id).color}" title="${esc(name(id))}">${esc(name(id)[0])}</span>`).join('')}</em>`:''}</div>`}).join('')}</div>`;
  return{
    start(){next()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const s=`<span style="color:${P(G.star)?.color}">${esc(name(G.star))}</span>`;
      const head=`<div class="topline"><span class="pill">${t('Question {a} of {b}',{a:G.r,b:G.total})}</span><span class="sp"></span>${G.phase==='reveal'||G.phase==='end'?'':ctx.clock()}</div>`;
      const board=`<div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),id===G.star?'turn':(G.phase==='guess'&&G.guess[id]!==undefined?'done':''),` <em>${G.score[id]}</em>`)).join('')}</div>`;
      if(G.phase==='pick')return`${head}<div class="stage"><h2>${t('All about {p}',{p:s})}</h2>${qText()}${opts(false)}<div class="banner">${t('{p} is answering secretly…',{p:esc(name(G.star))})}</div>${board}</div>`;
      if(G.phase==='guess')return`${head}<div class="stage"><h2>${t('All about {p}',{p:s})}</h2>${qText()}${opts(false)}<div class="banner">${t('What did {p} pick? Guess on your phone!',{p:esc(name(G.star))})}</div>${board}</div>`;
      return`${head}<div class="stage"><h2>${t('All about {p}',{p:s})}</h2>${qText()}${opts(true)}<div class="banner pop">${(s=>G.pick==null?t('{p} didn\'t answer in time!',{p:s}):G.right.length?t('{n} of you know {p}!',{n:G.right.length,p:s}):t('Nobody knows {p}!',{p:s}))(esc(name(G.star)))}</div>${board}</div>`;
    },
    timeout(){
      if(G.phase==='pick'){G.phase='guess';reveal();}
      else if(G.phase==='guess')reveal();
      ctx.draw();ctx.push();
    },
    left(){if(G.phase==='guess'&&guessers().filter(on).every(id=>G.guess[id]!==undefined)){reveal();ctx.draw();ctx.push()}},
    msg(p,d){
      const me=p.id,i=+d.i;if(!(i>=0&&i<4))return;
      if(d.a==='pick'&&G.phase==='pick'&&me===G.star){G.pick=i;toGuess()}
      else if(d.a==='guess'&&G.phase==='guess'&&me!==G.star&&G.guess[me]===undefined){G.guess[me]=i;SND.tick();if(guessers().filter(on).every(id=>G.guess[id]!==undefined))reveal()}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,star=me===G.star;
      const base={star,sname:name(G.star),q:G.q&&G.q.q,opts:G.q&&G.q.opts,score:G.score[me],bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='reveal')return{...base,v:'reveal',k:'v'+G.r,timed:false,pick:G.pick,mine:star?null:G.guess[me],right:G.right.length};
      if(G.phase==='pick')return{...base,v:'pick',k:'p'+G.r};
      return{...base,v:'guess',k:'g'+G.r+(G.guess[me]!==undefined?'d':''),done:star||G.guess[me]!==undefined};
    }
  };
}
const optBtns=S=>`<div class="list">${S.opts.map((o,i)=>`<button data-i="${i}"><b class="klet">${LET[i]}</b> ${bi(o)}</button>`).join('')}</div>`;
const phone={
  render(S,api,el){
    const q=`<h1 class="hmsg">${bi(S.q)}</h1>`;
    if(S.v==='pick')el.innerHTML=S.star?`<div class="banner">${t('⭐ You\'re the star! Answer honestly. Nobody can see your pick.')}</div>${q}${optBtns(S)}`
      :`<h1 class="hmsg">${t('{p} is answering about themselves…',{p:esc(S.sname)})}</h1><p class="muted">${t('Get ready to guess what they pick.')}</p>${q}`;
    else if(S.v==='guess')el.innerHTML=S.done?`<div class="center"><h1 class="hmsg">${S.star?t('Locked in! Watch who knows you.'):t('Guess in')}</h1><p class="muted">${t('Waiting for the others…')}</p></div>`
      :`<p class="muted" style="margin:0">${t('What did {p} pick?',{p:esc(S.sname)})}</p>${q}${optBtns(S)}`;
    else if(S.v==='reveal'){const ok=S.mine!=null&&S.mine===S.pick;
      el.innerHTML=`<div class="center"><h1 class="hmsg">${S.star?t('{n} got you right! +{n}',{n:S.right}):S.mine==null?t('No guess this time'):ok?t('You got it! +1'):t('Not quite!')}</h1>${S.pick!=null?`<p class="muted">${t('Answer:')} <b>${bi(S.opts[S.pick])}</b></p>`:''}<div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div></div>`}
    else el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Game over!')}</h1></div>`;
    el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-i]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:S.v==='pick'?'pick':'guess',i:+b.dataset.i})});
  },
  update(){}
};
function bot(S){if(S.v==='pick'&&S.star)return{a:'pick',i:Math.floor(Math.random()*4)};if(S.v==='guess'&&!S.done)return{a:'guess',i:Math.floor(Math.random()*4)};return null}
registerGame({id:'knowme',name:'Who Knows Me?',tag:'One player answers a question about themselves. Everyone else guesses what they said.',players:[3,12],art:ART,bot,
  how:['Each round one player is the <b>star</b> ⭐. The TV shows a question about them, like "Perfect Sunday?", with 4 answers in English and Spanish.','The star secretly picks their real answer on their phone.','Everyone else guesses what the star picked. Each right guess is <b>1 point</b> for the guesser and <b>1 point</b> for the star.','Everyone gets to be the star. Most points wins.'],
  howEs:['En cada ronda un jugador es la <b>estrella</b> ⭐. La tele muestra una pregunta sobre esa persona, como "¿Domingo perfecto?", con 4 respuestas en inglés y español.','La estrella elige en secreto su respuesta real en su teléfono.','Los demás adivinan qué eligió. Cada acierto da <b>1 punto</b> a quien adivinó y <b>1 punto</b> a la estrella.','Todos son la estrella por turnos. Gana quien tenga más puntos.'],
  settings:[{k:'turns',label:'Turns as the star',opts:[1,2,3,4,5,6,7,8,9,10].map(n=>[n,n+' each']),def:1},{k:'time',label:'Time to guess',opts:[[15,'15 sec'],[25,'25 sec'],[40,'40 sec']],def:25}],
  create,phone});
})();
