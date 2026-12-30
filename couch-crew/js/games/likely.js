/* Most Likely To: the TV asks "Who is most likely to…", everyone points at a friend on their phone,
   then the TV reveals the votes. Score a point for reading the room (voting with the most popular pick). */
(()=>{
const W=(en,es)=>({en,es});
const BANK=[
 W('become famous by accident','hacerse famoso por accidente'),
 W('survive a zombie apocalypse','sobrevivir a un apocalipsis zombi'),
 W('cry at a movie for kids','llorar con una película infantil'),
 W('forget their own birthday','olvidar su propio cumpleaños'),
 W('win a hot-dog eating contest','ganar un concurso de comer perritos calientes'),
 W('get lost in their own neighborhood','perderse en su propio barrio'),
 W('talk their way out of a speeding ticket','librarse de una multa hablando'),
 W('adopt ten cats','adoptar diez gatos'),
 W('laugh at the worst possible moment','reírse en el peor momento posible'),
 W('end up on a reality show','acabar en un reality show'),
 W('fall asleep at a party','quedarse dormido en una fiesta'),
 W('start a business from their garage','montar un negocio en su garaje'),
 W('reply to a text three days later','contestar un mensaje tres días después'),
 W('eat food that fell on the floor','comerse algo que se cayó al suelo'),
 W('become a millionaire','hacerse millonario'),
 W('sing loudly in the car','cantar a gritos en el coche'),
 W('trip over nothing','tropezar con nada'),
 W('spend all their money on snacks','gastarse todo el dinero en botanas'),
 W('get a tattoo on a dare','hacerse un tatuaje por un reto'),
 W('know all the gossip first','enterarse de todos los chismes primero'),
 W('move to another country on a whim','mudarse a otro país por capricho'),
 W('cheat at a board game','hacer trampa en un juego de mesa'),
 W('lose their phone while holding it','perder el teléfono mientras lo tiene en la mano'),
 W('become president','llegar a presidente'),
 W('give the best advice','dar los mejores consejos'),
 W('forget why they walked into a room','olvidar a qué entró en una habitación'),
 W('be late to their own wedding','llegar tarde a su propia boda'),
 W('befriend a total stranger in line','hacerse amigo de un desconocido en la fila'),
 W('binge a whole series in one weekend','ver una serie entera en un fin de semana'),
 W('send a text to the wrong person','mandar un mensaje a la persona equivocada'),
 W('dance on a table','bailar encima de una mesa'),
 W('win the lottery and lose the ticket','ganar la lotería y perder el boleto'),
 W('burn water while cooking','quemar el agua cocinando'),
 W('be a secret agent','ser agente secreto'),
 W('get scared by their own reflection','asustarse con su propio reflejo'),
 W('have a hundred houseplants','tener cien plantas en casa'),
 W('argue with a referee','discutir con el árbitro'),
 W('write a bestselling book','escribir un libro superventas'),
 W('go viral on the internet','hacerse viral en internet'),
 W('plan the perfect party','organizar la fiesta perfecta'),
 W('wear pajamas all weekend','pasar el fin de semana en pijama'),
 W('fake being sick to skip something','fingir estar enfermo para librarse de algo'),
 W('become a famous chef','convertirse en un chef famoso'),
 W('still be awake at 4 a.m.','seguir despierto a las 4 de la mañana'),
 W('climb Mount Everest','escalar el Everest'),
 W('start a dance-off','empezar una batalla de baile'),
 W('take a selfie at a serious moment','hacerse una selfie en un momento serio'),
 W('tell an embarrassing story about themselves','contar una historia vergonzosa de sí mismo'),
 W('eat dessert first','comerse el postre primero'),
 W('talk to animals like they are people','hablar con los animales como si fueran personas'),
 W('get locked out of their house','quedarse fuera de casa sin llaves'),
 W('own a pet snake','tener una serpiente de mascota'),
 W('become a movie star','convertirse en estrella de cine'),
 W('know the lyrics to every song','saberse la letra de todas las canciones'),
 W('spend hours choosing what to watch','pasar horas eligiendo qué ver'),
 W('get into an argument with a vending machine','discutir con una máquina expendedora'),
 W('keep a secret forever','guardar un secreto para siempre'),
 W('spoil the end of a movie','contar el final de una película'),
 W('run a marathon','correr un maratón'),
 W('show up with a surprise gift','aparecer con un regalo sorpresa'),
 // 100 more, Guy 2026-12-30
 W('eat the last slice without asking','comerse la última rebanada sin preguntar'),
 W('cry at a commercial','llorar con un comercial'),
 W('talk during the whole movie','hablar durante toda la película'),
 W('forget where they parked','olvidar dónde se estacionó'),
 W('get a sunburn on a cloudy day','quemarse con el sol en un día nublado'),
 W('show up to the wrong party','llegar a la fiesta equivocada'),
 W('laugh at their own joke before finishing it','reírse de su propio chiste antes de terminarlo'),
 W('fall for an obvious prank','caer en una broma obvia'),
 W('win an argument with a toddler','ganarle una discusión a un niño chiquito'),
 W('lose an argument with a toddler','perder una discusión con un niño chiquito'),
 W('own matching outfits with their pet','tener ropa igualita a la de su mascota'),
 W('order the same food every time','pedir la misma comida siempre'),
 W('try every free sample at the store','probar todas las muestras gratis de la tienda'),
 W('get the hiccups at a quiet moment','tener hipo en un momento de silencio'),
 W('fall asleep in the middle of a sentence','dormirse a media frase'),
 W('wake up before the alarm every day','despertarse antes de la alarma todos los días'),
 W('hit snooze ten times','apagar la alarma diez veces'),
 W('sing in the shower like it is a concert','cantar en la regadera como si fuera un concierto'),
 W('know every line of their favorite movie','saberse cada línea de su película favorita'),
 W('read the last page of a book first','leer primero la última página de un libro'),
 W('start a fight over the TV remote','pelearse por el control de la tele'),
 W('hide snacks from everyone','esconder botanas de todos'),
 W('eat cereal for dinner','cenar cereal'),
 W('put ketchup on everything','ponerle cátsup a todo'),
 W('take three hours to get ready','tardar tres horas en arreglarse'),
 W('pack a suitcase the night before a trip','hacer la maleta la noche antes del viaje'),
 W('miss a flight','perder un vuelo'),
 W('bring way too much luggage','llevar demasiadas maletas'),
 W('make friends with the waiter','hacerse amigo del mesero'),
 W('ask for the manager','pedir hablar con el gerente'),
 W('haggle at a garage sale','regatear en una venta de garaje'),
 W('buy something useless on the internet at midnight','comprar algo inútil por internet a medianoche'),
 W('keep every receipt','guardar todos los recibos'),
 W('have a messy car','tener el carro hecho un desastre'),
 W('name their car','ponerle nombre a su carro'),
 W('honk at a red light','tocar el claxon en un semáforo en rojo'),
 W('get lost even with a map app','perderse aunque use el GPS'),
 W('start a karaoke night','armar una noche de karaoke'),
 W('win a dance contest','ganar un concurso de baile'),
 W('do a cartwheel at their age','echarse una maroma a su edad'),
 W('scream on a kiddie ride','gritar en un juego de niños'),
 W('refuse to ride a roller coaster','negarse a subirse a una montaña rusa'),
 W('cry when they lose a board game','llorar cuando pierde en un juego de mesa'),
 W('read all the rules before playing','leer todas las reglas antes de jugar'),
 W('invent their own rules mid-game','inventar sus propias reglas a medio juego'),
 W('become a famous YouTuber','volverse un youtuber famoso'),
 W('become a teacher','volverse maestro'),
 W('live on a farm someday','vivir en un rancho algún día'),
 W('travel to space','viajar al espacio'),
 W('meet a celebrity and not recognize them','conocer a un famoso y no reconocerlo'),
 W('take a hundred photos of their food','tomarle cien fotos a su comida'),
 W('remember everyone’s birthday','acordarse del cumpleaños de todos'),
 W('give a gift they made themselves','dar un regalo hecho por ellos mismos'),
 W('wrap presents perfectly','envolver regalos perfectamente'),
 W('open presents early','abrir los regalos antes de tiempo'),
 W('decorate for a holiday way too early','decorar para una fiesta demasiado temprano'),
 W('dress up for every holiday','disfrazarse en cada día festivo'),
 W('eat the whole bag of chips in one sitting','comerse toda la bolsa de papitas de una sentada'),
 W('drink coffee at midnight','tomar café a medianoche'),
 W('fix anything with tape','arreglar cualquier cosa con cinta'),
 W('break something just by looking at it','romper algo con solo verlo'),
 W('build furniture without reading the instructions','armar muebles sin leer las instrucciones'),
 W('have leftover screws after building furniture','quedarse con tornillos de sobra al armar un mueble'),
 W('kill a cactus','matar un cactus'),
 W('talk to their plants','hablarle a sus plantas'),
 W('have a dog that runs the house','tener un perro que manda en la casa'),
 W('get chased by a goose','ser perseguido por un ganso'),
 W('scream at a spider','gritar al ver una araña'),
 W('save a bug instead of squishing it','salvar un bicho en vez de aplastarlo'),
 W('win at rock, paper, scissors','ganar en piedra, papel o tijera'),
 W('cheat at hide and seek','hacer trampa en las escondidas'),
 W('fall asleep on the couch first','dormirse primero en el sillón'),
 W('stay at a party until the very end','quedarse en una fiesta hasta el final'),
 W('leave a party without saying goodbye','irse de una fiesta sin despedirse'),
 W('say goodbye for an hour before leaving','despedirse durante una hora antes de irse'),
 W('call instead of texting','llamar en vez de mandar mensaje'),
 W('send voice notes that are way too long','mandar audios larguísimos'),
 W('use way too many emojis','usar demasiados emojis'),
 W('have a thousand unread emails','tener mil correos sin leer'),
 W('forget their password every time','olvidar su contraseña cada vez'),
 W('accidentally like an old photo','darle like a una foto vieja por accidente'),
 W('become a professional gamer','volverse jugador profesional de videojuegos'),
 W('beat everyone at trivia','ganarle a todos en preguntas de cultura general'),
 W('know a random fact about everything','saberse un dato curioso de todo'),
 W('tell the same story twice in one night','contar la misma historia dos veces en una noche'),
 W('make up a song about the dog','inventar una canción sobre el perro'),
 W('talk in a fake accent all day','hablar con un acento falso todo el día'),
 W('get a bad haircut and pretend to like it','cortarse mal el pelo y fingir que le gusta'),
 W('cut their own hair','cortarse el pelo ellos mismos'),
 W('wear socks with sandals','usar calcetines con sandalias'),
 W('wear sunglasses indoors','usar lentes de sol adentro'),
 W('have the loudest sneeze','tener el estornudo más fuerte'),
 W('laugh so hard they snort','reírse tanto que se le sale un ronquido'),
 W('cry happy tears at a wedding','llorar de felicidad en una boda'),
 W('be the first one on the dance floor','ser el primero en la pista de baile'),
 W('cook a feast for twenty people','cocinar un banquete para veinte personas'),
 W('burn the toast every morning','quemar el pan tostado cada mañana'),
 W('eat something spicy and pretend it is fine','comer algo picoso y fingir que está bien'),
 W('put hot sauce on dessert','ponerle salsa picante al postre'),
 W('finish a puzzle with a thousand pieces','terminar un rompecabezas de mil piezas'),
];
// the prompt in the other language, shown under the main one
const HEAD={en:'Who is most likely to…',es:'¿Quién tiene más probabilidades de…'};
const other=q=>{const o=LANG==='es'?'en':'es';return`${HEAD[o]} ${q[o]}?`};
// end-of-game roasts, built from the prompts each player "won"
const ROAST0=['{p} got zero votes all night. Either a perfect angel… or the best liar in the room.','Not one vote for {p}. Suspiciously innocent. We are watching you, {p}.'];
const ROAST1=['{p} is officially most likely to {a}. The paperwork has been filed.','Sources confirm {p} will {a} within five years. Set a reminder.','{p}\'s life goal: {a}. Honestly, we believe in you.'];
const ROAST2=['{p} plans to {a}, then {b}, all before breakfast.','{p}\'s autobiography. Chapter 1: how to {a}. Chapter 2: how to {b}.','Breaking news: {p} tried to {a} and {b} on the same day. Witnesses are still recovering.','{p}\'s dating profile: loves to {a}, dreams of being able to {b}.'];
const roastLine=r=>t(r.n===0?ROAST0[r.k%ROAST0.length]:r.n===1?ROAST1[r.k%ROAST1.length]:ROAST2[r.k%ROAST2.length],{p:`<span style="display:inline;color:${r.color};font-weight:800">${esc(r.name)}</span>`,a:esc(r.a?L(r.a):''),b:esc(r.b?L(r.b):'')});
const roastCard=(r,big)=>`<div class="card" style="display:block;text-align:left;border-left:8px solid ${r.color};${big?'font:600 clamp(26px,3vw,48px)/1.25 var(--f-fun);padding:28px 34px;max-width:1000px':'font:600 clamp(17px,1.4vw,22px)/1.3 var(--f-fun);padding:14px 18px'}">${roastLine(r)}${r.votes?`<div class="muted" style="font:700 ${big?'20px':'14px'} var(--f-body,inherit);margin-top:8px">${t(r.votes===1?'1 vote tonight':'{n} votes tonight',{n:r.votes})}</div>`:''}</div>`;
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="12" y="10" width="96" height="40" rx="12" fill="#fff" stroke="#d6336c" stroke-width="4"/><path d="M40 50l-6 12 16-12" fill="#fff" stroke="#d6336c" stroke-width="4" stroke-linejoin="round"/><text x="60" y="38" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="22" font-weight="700" fill="#d6336c">WHO?</text><g fill="#f4c542" stroke="#b8860b" stroke-width="2"><path d="M70 66l14-8 14 8v16H70z"/></g><path d="M74 60l4-8 6 6 6-6 4 8" fill="#f4c542" stroke="#b8860b" stroke-width="2" stroke-linejoin="round"/><circle cx="24" cy="74" r="9" fill="#2f7fd8"/><circle cx="46" cy="76" r="9" fill="#3aa676"/></svg>`;

function create(ctx,roster,set){
  const G={round:0,rounds:set.rounds,phase:'vote',score:{},votes:{},used:new Set(),tally:{},top:[],won:{},recv:{}};
  roster.forEach(id=>G.score[id]=0);
  const P=ctx.P,ids=()=>roster.filter(id=>P(id)),on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  const show=set.show==='on';
  function newRound(){
    G.round++;G.phase='vote';G.votes={};G.tally={};G.top=[];G.gain={};
    let i;do{i=Math.floor(Math.random()*BANK.length)}while(G.used.has(i)&&G.used.size<BANK.length);G.used.add(i);G.q=BANK[i];
    ctx.timer(set.vote);SND.whoosh();
  }
  function reveal(){
    if(G.phase!=='vote')return;
    G.phase='reveal';ctx.stop();
    const tl={};Object.values(G.votes).forEach(v=>{if(P(v))tl[v]=(tl[v]||0)+1});
    G.tally=tl;const max=Math.max(0,...Object.values(tl));
    G.top=max>0?Object.keys(tl).filter(k=>tl[k]===max):[];
    G.top.forEach(id=>(G.won[id]=G.won[id]||[]).push(G.q));for(const id in tl)G.recv[id]=(G.recv[id]||0)+tl[id];
    G.gain={};for(const v in G.votes)if(G.top.includes(G.votes[v])){G.gain[v]=1;G.score[v]=(G.score[v]||0)+1}
    max>0?SND.fanfare():SND.buzz();ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase==='vote'){reveal();return}
    if(G.round>=G.rounds){awards();return}
    newRound();ctx.draw();ctx.push();
  }
  function awards(){
    const off=Math.floor(Math.random()*12);
    G.roasts=shuffle(ids()).map((id,i)=>{const w=shuffle(G.won[id]||[]);return{id,name:name(id),color:P(id).color,n:Math.min(2,w.length),a:w[0],b:w[1],k:off+i,votes:G.recv[id]||0}});
    G.phase='awards';G.ai=0;ctx.stop();SND.drum();ctx.draw();ctx.push();step();
  }
  function step(){clearTimeout(G.t);G.t=setTimeout(()=>{if(G.phase!=='awards')return;
    if(G.ai<G.roasts.length-1){G.ai++;SND.laugh();ctx.draw();ctx.push();step()}else finish()},5200)}
  function finish(){
    clearTimeout(G.t);G.phase='done';const best=Math.max(...ids().map(id=>G.score[id])),R=G.roasts;
    ctx.over({title:'Best at reading the room',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best})),
      side:()=>{const list=R.map(r=>roastCard(r)).join('');const dur=Math.max(20,R.length*7);
        return`<h2 style="margin:0 0 8px">${t('The awards')}</h2><div class="roll" style="height:min(70vh,640px);overflow:hidden;mask-image:linear-gradient(transparent,#000 8%,#000 92%,transparent);-webkit-mask-image:linear-gradient(transparent,#000 8%,#000 92%,transparent)"><div style="display:grid;gap:12px;animation:rollup ${dur}s linear infinite">${list}${list}</div></div><style>@keyframes rollup{from{transform:translateY(0)}to{transform:translateY(calc(-50% - 6px))}}</style>`}});
  }
  function skip(){if(G.phase!=='vote')return;G.round--;newRound();ctx.draw();ctx.push()}
  const allIn=()=>ids().filter(on).every(id=>G.votes[id]);
  const qText=()=>esc(L(G.q));
  return{
    start(){newRound()},
    destroy(){clearTimeout(G.t)},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="sp"></span>${G.phase==='vote'?`<button id="skip">${t('Skip question')}</button>${ctx.clock()}`:''}</div>`;
      const prompt=`<h2 style="margin:0">${t('Who is most likely to…')}</h2><div class="big pop">${qText()}?</div><h2 class="pop" style="margin:0;font-style:italic;color:var(--ink-3)">${esc(other(G.q))}</h2>`;
      if(G.phase==='awards'){const r=G.roasts[G.ai];
        return`<div class="topline"><span class="pill" style="font-size:18px">${t('The awards')} · ${G.ai+1} / ${G.roasts.length}</span><span class="sp"></span><button id="skipa">${t('Skip to results')}</button></div>
          <div class="stage" style="gap:20px"><h1 style="margin:0">${t('And now… the awards!')}</h1><div class="pop" style="display:flex;justify-content:center;width:100%" data-k="${G.ai}">${roastCard(r,true)}</div>
          <div class="chips" style="justify-content:center">${G.roasts.map((x,i)=>ctx.chip(P(x.id),i===G.ai?'turn':i<G.ai?'done':'')).join('')}</div></div>`}
      if(G.phase==='vote')return`${head}<div class="stage">${prompt}<h2>${t('Vote on your phone. You can pick yourself!')}</h2>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.votes[id]?'done':'')).join('')}</div></div>`;
      const max=Math.max(1,...Object.values(G.tally));
      const rows=ids().filter(id=>G.tally[id]).sort((a,b)=>G.tally[b]-G.tally[a]);
      const voters=id=>Object.keys(G.votes).filter(v=>G.votes[v]===id).map(v=>esc(name(v))).join(', ');
      const banner=G.top.length===1?t('The room says: {p}!',{p:esc(name(G.top[0]))}):G.top.length>1?t("It's a tie: {p}",{p:G.top.map(id=>esc(name(id))).join(' & ')}):t('Nobody voted!');
      return`${head}<div class="stage" style="gap:14px">${prompt}<div class="banner pop">${G.top.length?'👑 ':''}${banner}</div>
        <div class="board">${rows.map((id,i)=>`<div class="row pop ${G.top.includes(id)?'win':''}" style="animation-delay:${.3+i*.15}s;position:relative;overflow:hidden"><span style="position:absolute;inset:0 auto 0 0;width:${Math.round(G.tally[id]/max*100)}%;background:var(--g-soft);z-index:0"></span><i style="background:${P(id).color};z-index:1"></i><span style="z-index:1">${esc(name(id))}${show?`<small style="display:block;color:var(--ink-3);font-weight:600">${voters(id)}</small>`:''}</span><span class="sp"></span><span style="z-index:1">${t(G.tally[id]===1?'1 vote':'{n} votes',{n:G.tally[id]})}</span></div>`).join('')}</div>
        <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next question')}</button></div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next;const s=$('#skip');if(s)s.onclick=skip;const sa=$('#skipa');if(sa)sa.onclick=finish},
    key(e){if(G.phase==='reveal'&&(e.key==='Enter'||e.key===' '||e.key==='ArrowRight')){e.preventDefault();next()}},
    timeout(){reveal()},
    left(){if(G.phase==='vote'&&Object.keys(G.votes).length&&allIn())reveal()},
    msg(p,d){
      if(d.a==='vote'&&G.phase==='vote'&&!G.votes[p.id]&&roster.includes(d.id)&&P(d.id)){G.votes[p.id]=d.id;SND.pop();if(allIn())reveal();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='next'&&p.vip&&G.phase==='reveal')next();
    },
    state(p){
      const me=p.id,base={q:G.q,round:G.round,rounds:G.rounds};
      if(G.phase==='awards'||G.phase==='done'){const i=G.roasts.findIndex(r=>r.id===me);return{...base,v:'awards',k:'aw'+(i<=G.ai?'y':'n'),timed:false,mine:i>=0&&i<=G.ai?G.roasts[i]:null}}
      if(G.phase==='vote')return{...base,v:'vote',k:G.round+(G.votes[me]?'v':''),voted:G.votes[me]?name(G.votes[me]):null,
        options:ids().map(id=>({id,name:name(id),color:P(id).color,me:id===me}))};
      return{...base,v:'reveal',k:String(G.round),timed:false,top:G.top.map(name),mine:G.tally[me]||0,gain:G.gain[me]||0,score:G.score[me]};
    }
  };
}

const phone={
  render(S,api,el){
    if(S.v==='awards'){el.innerHTML=`<div class="center"><h1>${t('And now… the awards!')}</h1><p class="muted" style="font-size:18px">${t('Eyes on the TV!')}</p>${S.mine?`<h2>${t('Your award:')}</h2>${roastCard(S.mine)}`:''}</div>`;return}
    const q=`<div class="card"><h2>${t('Round {a} of {b}',{a:S.round,b:S.rounds})} · ${t('Who is most likely to…')}</h2><div style="font:600 24px/1.2 var(--f-fun)">${bi(S.q)}?</div><div class="muted" style="font-style:italic;margin-top:4px">${esc(other(S.q))}</div></div>`;
    if(S.v==='vote'){
      el.innerHTML=`${q}${S.voted?`<div class="center"><h1>${t('Vote locked in!')}</h1><p class="muted" style="font-size:18px">${t('You picked {p}.',{p:`<b style="color:var(--ink)">${esc(S.voted)}</b>`})}</p><p class="muted">${t('Waiting for the others…')}</p></div>`
        :`<h1 style="font-size:24px">${t('Pick someone')}</h1><div class="list">${S.options.map(o=>`<button data-v="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}${o.me?` <small class="muted">(${t('you')})</small>`:''}</button>`).join('')}</div>`}`;
      el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'vote',id:b.dataset.v})});
    }else{
      const head=S.mine?t(S.mine===1?'1 person picked you!':'{n} people picked you!',{n:S.mine}):t('Nobody picked you this time.');
      el.innerHTML=`${q}<div class="center"><h1>${head}</h1><p class="muted" style="font-size:18px">${S.gain?t('You read the room: +1'):t('No point this round')}</p><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div><p class="muted">${t('Eyes on the TV!')}</p>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.round>=S.rounds?'See final scores':'Next question')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
  }
};
registerGame({id:'likely',name:'Most Likely To',tag:'Who in the room would most likely… Point a finger!',players:[3,12],art:ART,
  how:['The TV asks <b>“Who is most likely to…”</b> with something funny.','Everyone secretly votes for a player on their phone (picking yourself is allowed).','The TV reveals the votes. Score <b>1 point</b> if you voted for the room\'s top pick. Most points at the end reads the room best.','At the end, everyone gets a silly award based on what the room voted them most likely to do.'],
  howEs:['La tele pregunta <b>“¿Quién tiene más probabilidades de…?”</b> con algo divertido.','Cada uno vota en secreto por un jugador en su teléfono (puedes votarte a ti mismo).','La tele revela los votos. Ganas <b>1 punto</b> si votaste por el más votado. Quien tenga más puntos al final es quien mejor conoce al grupo.','Al final, cada uno recibe un premio gracioso según lo que el grupo votó que haría.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[8,'8 rounds'],[12,'12 rounds'],[16,'16 rounds']],def:12},{k:'vote',label:'Voting time',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec']],def:30},{k:'show',label:'Show who voted for whom',help:'Yes shows who voted for whom on the TV. No keeps votes secret and only shows the totals.',opts:[['on','Yes'],['off','No (secret votes)']],def:'on'}],
  bot(S){if(S.v==='vote'&&!S.voted&&S.options){const o=S.options.filter(x=>!x.me);return{a:'vote',id:pick(o.length?o:S.options).id}}return null},
  create,phone});
})();
