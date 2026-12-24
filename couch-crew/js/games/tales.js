/* Tall Tales: a strange-but-true fact with a blank. Everyone writes a believable fake answer,
   then tries to pick the real one. Score for finding the truth and for fooling friends. */
(()=>{
// q: fact with ____ ; a: the real answer ; d: a house fake used when there are few players
const Q=(qen,qes,aen,aes,den,des)=>({q:{en:qen,es:qes},a:{en:aen,es:aes},d:{en:den,es:des}});
const BANK=[
 Q("In 1932, Australia's army went to 'war' against a flock of ____, and lost.","En 1932, el ejército de Australia libró una 'guerra' contra una bandada de ____, y perdió.","emus","emús","angry pelicans","pelícanos furiosos"),
 Q("A group of flamingos is called a ____.","Un grupo de flamencos en inglés se llama ____.","flamboyance","flamboyance (extravagancia)","pinkery","rosaleda"),
 Q("Wombats are famous for leaving droppings shaped like ____.","Los wombats son famosos porque su caca tiene forma de ____.","cubes","cubos","stars","estrellas"),
 Q("The official national animal of Scotland is the ____.","El animal nacional oficial de Escocia es el ____.","unicorn","unicornio","Loch Ness monster","monstruo del lago Ness"),
 Q("In the 1830s, ketchup was sold in America as a ____.","En la década de 1830, el kétchup se vendía en EE. UU. como ____.","medicine","medicina","hair gel","gel para el pelo"),
 Q("An octopus has ____ hearts.","Un pulpo tiene ____ corazones.","three","tres","eight","ocho"),
 Q("A single day on Venus lasts longer than a Venus ____.","Un solo día en Venus dura más que un ____ de Venus.","year","año","century","siglo"),
 Q("Archaeologists have found ____ in ancient Egyptian tombs that was still safe to eat.","Los arqueólogos han encontrado ____ en tumbas egipcias que aún se podía comer.","honey","miel","cheese","queso"),
 Q("Bananas are very slightly ____.","Los plátanos son ligeramente ____.","radioactive","radiactivos","magnetic","magnéticos"),
 Q("In Switzerland, it's illegal to keep only one ____, because it would get lonely.","En Suiza es ilegal tener un solo ____, porque se sentiría solo.","guinea pig","cuyo (cobayo)","goldfish","pez dorado"),
 Q("Sea otters often ____ while they sleep so they don't drift apart.","Las nutrias marinas suelen ____ mientras duermen para no separarse.","hold hands","tomarse de las manos","sing","cantar"),
 Q("The man who designed the Pringles can asked to be buried in ____.","El hombre que diseñó la lata de Pringles pidió ser enterrado en ____.","a Pringles can","una lata de Pringles","a potato field","un campo de papas"),
 Q("The first item ever sold on eBay was a broken ____.","El primer artículo vendido en eBay fue un ____ roto.","laser pointer","puntero láser","toaster","tostador"),
 Q("The shortest war in recorded history, between Britain and Zanzibar in 1896, lasted about ____.","La guerra más corta de la historia, entre Gran Bretaña y Zanzíbar en 1896, duró unos ____.","38 minutes","38 minutos","3 days","3 días"),
 Q("The little dot over a lowercase 'i' is called a ____.","El puntito sobre la 'i' minúscula se llama en inglés ____.","tittle","tittle (tilde)","dottle","dottle"),
 Q("Nintendo was founded in 1889 as a company that made ____.","Nintendo se fundó en 1889 como una empresa que hacía ____.","playing cards","naipes","umbrellas","paraguas"),
 Q("In seahorses, it's the ____ who carry the babies and give birth.","En los caballitos de mar, son los ____ quienes llevan a las crías y dan a luz.","males","machos","grandparents","abuelos"),
 Q("Butterflies taste their food with their ____.","Las mariposas saborean la comida con sus ____.","feet","patas","wings","alas"),
 Q("The first animals the USA sent into space, in 1947, were ____.","Los primeros animales que EE. UU. envió al espacio, en 1947, fueron ____.","fruit flies","moscas de la fruta","hamsters","hámsteres"),
 Q("The plastic tip at the end of a shoelace is called an ____.","La punta de plástico del cordón del zapato se llama en inglés ____.","aglet","aglet (herrete)","endlet","endlet"),
 Q("Cleopatra lived closer in time to the ____ than to the building of the Great Pyramid.","Cleopatra vivió más cerca en el tiempo de ____ que de la construcción de la Gran Pirámide.","Moon landing","la llegada a la Luna","invention of pizza","la invención de la pizza"),
 Q("Oxford University is older than the ____ Empire.","La Universidad de Oxford es más antigua que el Imperio ____.","Aztec","Azteca","Roman","Romano"),
 Q("In 1700s Britain, pineapples were so precious that people would ____ them.","En la Gran Bretaña del siglo XVIII, las piñas eran tan valiosas que la gente las ____.","rent them to show off at parties","alquilaba para presumir en fiestas","wear them as hats","usaba como sombreros"),
 Q("Under their white fur, polar bears have ____ skin.","Bajo su pelaje blanco, los osos polares tienen la piel ____.","black","negra","pink","rosada"),
 Q("A group of crows is called a ____.","Un grupo de cuervos en inglés se llama ____.","murder","murder (asesinato)","gossip","chisme"),
 Q("In 1992 a cargo ship spilled about 28,000 ____ into the Pacific, and they washed up around the world for years.","En 1992 un barco derramó unos 28.000 ____ en el Pacífico, que llegaron a costas de todo el mundo durante años.","rubber bath toys","juguetes de goma para la bañera","sneakers","tenis"),
 Q("A group of owls is called a ____.","Un grupo de búhos en inglés se llama ____.","parliament","parliament (parlamento)","library","biblioteca"),
 Q("The 'Q' in Q-tips stands for ____.","La 'Q' de los Q-tips significa ____.","Quality","Quality (calidad)","Queen","Queen (reina)"),
 Q("Peanuts aren't really nuts. They're ____.","Los cacahuates no son nueces de verdad. Son ____.","legumes","legumbres","seeds of a palm tree","semillas de palmera"),
 Q("The world's first webcam was set up to keep an eye on a ____.","La primera webcam del mundo se instaló para vigilar ____.","coffee pot","una cafetera","pet hamster","un hámster"),
 Q("Strawberries aren't true berries, but ____ are.","Las fresas no son bayas de verdad, pero ____ sí.","bananas","los plátanos","cherries","las cerezas"),
 Q("One of the oldest recipes ever written down, from ancient Mesopotamia, is for ____.","Una de las recetas escritas más antiguas, de la antigua Mesopotamia, es de ____.","beer","cerveza","pancakes","panqueques"),
 Q("The longest recorded flight of a chicken lasted about ____.","El vuelo más largo registrado de una gallina duró unos ____.","13 seconds","13 segundos","4 minutes","4 minutos"),
 Q("Cows produce more milk when they ____.","Las vacas dan más leche cuando ____.","listen to slow music","escuchan música lenta","wear socks","llevan calcetines"),
 Q("Before erasers, people rubbed out pencil marks with ____.","Antes de las gomas, la gente borraba el lápiz con ____.","bread","pan","onions","cebolla"),
 Q("Lobster was once so common in colonial America that it was fed to ____.","La langosta era tan común en la América colonial que se la daban de comer a ____.","prisoners","los presos","pigeons","las palomas"),
 Q("The fear of long words is called ____.","El miedo a las palabras largas se llama ____.","hippopotomonstrosesquippedaliophobia","hipopotomonstrosesquipedaliofobia","longwordia","palabrofobia"),
 Q("Koalas have fingerprints so similar to ____ that they could confuse a crime scene.","Los koalas tienen huellas dactilares tan parecidas a las de ____ que podrían confundir en la escena de un crimen.","humans","los humanos","gorillas","los gorilas"),
 Q("A blue whale's heart is roughly the size of a ____.","El corazón de una ballena azul es más o menos del tamaño de ____.","small car","un coche pequeño","house","una casa"),
 Q("Hot water can sometimes freeze faster than cold water. This is called the ____ effect.","El agua caliente a veces se congela más rápido que la fría. Se llama efecto ____.","Mpemba","Mpemba","Frostini","Frostini"),
 Q("In ancient Rome, some people used ____ as mouthwash.","En la antigua Roma, algunas personas usaban ____ como enjuague bucal.","urine","orina","wine","vino"),
 Q("A 'jiffy' is a real unit of time used in ____.","Un 'jiffy' es una unidad de tiempo real que se usa en ____.","physics and computing","física e informática","cooking shows","programas de cocina"),
 Q("Scientists have found that rats ____ when they are tickled.","Los científicos han descubierto que las ratas ____ cuando les hacen cosquillas.","laugh","se ríen","sneeze","estornudan"),
 Q("The original name of the search engine Google was ____.","El nombre original del buscador Google era ____.","BackRub","BackRub","SearchPal","SearchPal"),
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M10 20c14-6 30-6 50 4v56c-20-10-36-10-50-4z" fill="#fff" stroke="#7b4bc4" stroke-width="4" stroke-linejoin="round"/><path d="M110 20c-14-6-30-6-50 4v56c20-10 36-10 50-4z" fill="#ece2fb" stroke="#7b4bc4" stroke-width="4" stroke-linejoin="round"/><path d="M20 36h28M20 48h22M72 36h28M72 48h18" stroke="#b9a3e3" stroke-width="4" stroke-linecap="round"/><path d="M84 60l6-14 6 14-6 6z" fill="#f4c542"/><circle cx="30" cy="66" r="7" fill="#e85d4a"/><path d="M27 66l2 2 4-4" stroke="#fff" stroke-width="2" fill="none"/></svg>`;

function create(ctx,roster,set){
  const G={round:0,rounds:set.rounds,phase:'write',score:{},lies:{},picks:{},opts:[],rv:-1,used:new Set()};
  roster.forEach(id=>G.score[id]=0);
  const P=ctx.P,ids=()=>roster.filter(id=>P(id)),on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  function newRound(){
    G.round++;G.phase='write';G.lies={};G.err={};G.picks={};G.rv=-1;G.gain={};
    let i;do{i=Math.floor(Math.random()*BANK.length)}while(G.used.has(i)&&G.used.size<BANK.length);G.used.add(i);G.q=BANK[i];G.lang=LANG;
    ctx.timer(set.write);SND.whoosh();
  }
  function startPick(){
    clearTimeout(G.t);
    const o=[{id:'T',text:QL(G.q.a),truth:true}];
    const ta=[norm(G.q.a.en),norm(G.q.a.es||G.q.a.en)],close=n=>ta.some(tn=>n===tn||(tn.length>3&&(n.includes(tn)||tn.includes(n)&&n.length>3)));
    G.tw=[];const byText={};
    for(const id in G.lies){const n=norm(G.lies[id]);if(!n)continue;if(close(n)){G.tw.push(id);continue}
      if(byText[n]){byText[n].bys.push(id);continue}
      byText[n]={id:'L'+id,text:G.lies[id],by:id,bys:[id]};o.push(byText[n])}
    const hn=norm(QL(G.q.d));if(o.length<4&&!byText[hn]&&!close(hn))o.push({id:'H',text:QL(G.q.d),house:true});
    // every answer looks the same (Guy): ALL CAPS, single spaces, no end punctuation, so nothing gives the real one away
    o.forEach(x=>x.text=String(x.text||'').replace(/\s+/g,' ').trim().replace(/[.!¡¿?,;:]+$/,'').trim().toLocaleUpperCase());
    G.opts=shuffle(o);G.phase='pick';ctx.timer(set.pick);SND.pop();ctx.draw();ctx.push();
  }
  function startReveal(){
    G.phase='reveal';ctx.stop();
    // reveal picked fakes first (fewest fooled first), then the truth
    const cnt=o=>Object.values(G.picks).filter(v=>v===o.id).length;
    G.seq=G.opts.filter(o=>!o.truth&&cnt(o)>0).sort((a,b)=>cnt(a)-cnt(b)).concat(G.opts.filter(o=>o.truth));
    G.gain={};ids().forEach(id=>G.gain[id]=0);
    for(const pid in G.picks){const o=G.opts.find(x=>x.id===G.picks[pid]);if(!o)continue;
      if(o.truth){if(!(G.tw||[]).includes(pid))G.gain[pid]+=2}else(o.bys||[]).forEach(b=>{if(b!==pid&&G.gain[b]!=null)G.gain[b]+=1})}
    (G.tw||[]).forEach(id=>{if(G.gain[id]!=null)G.gain[id]+=2}); // wrote the truth by accident: same as finding it
    G.rv=0;SND.drum();stepLater();ctx.draw();ctx.push();
  }
  function stepLater(){clearTimeout(G.t);G.t=setTimeout(revealNext,G.rv<G.seq.length-1?5000:6500)}
  function revealNext(){
    if(G.phase!=='reveal')return;
    if(G.rv<G.seq.length-1){G.rv++;G.seq[G.rv].truth?SND.ding():SND.laugh();stepLater();ctx.draw();ctx.push();return}
    clearTimeout(G.t);ids().forEach(id=>G.score[id]+=G.gain[id]);G.phase='scores';SND.pop();ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase==='reveal'){revealNext();return}
    if(G.phase!=='scores')return;
    if(G.round>=G.rounds){const best=Math.max(...ids().map(id=>G.score[id]));
      ctx.over({title:'Final scores',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  const allIn=obj=>ids().filter(on).every(id=>obj[id]!==undefined);
  const QL=o=>(G.lang==='es'&&o.es)||o.en;
  const qHTML=()=>`<div class="big">${esc(QL(G.q.q)).replace('____','<span style="color:var(--g)">_____</span>')}</div>`;
  return{
    start(){newRound()},
    destroy(){clearTimeout(G.t)},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="sp"></span>${['write','pick'].includes(G.phase)?ctx.clock():''}</div>`;
      if(G.phase==='write')return`${head}<div class="stage">${qHTML()}<h2>${t('Write a fake answer on your phone that sounds true.')}</h2>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.lies[id]!==undefined?'done':'')).join('')}</div></div>`;
      if(G.phase==='pick')return`${head}<div class="stage">${qHTML()}<h2>${t('Which one is real? Pick on your phone.')}</h2>
        <div class="list" style="width:min(100%,900px);grid-template-columns:repeat(auto-fit,minmax(min(100%,380px),1fr))">${G.opts.map(o=>`<div class="card pop" style="font:600 clamp(22px,2vw,34px) var(--f-fun);text-align:center">${esc(o.text)}</div>`).join('')}</div>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.picks[id]?'done':'')).join('')}</div></div>`;
      if(G.phase==='reveal'){const o=G.seq[G.rv];const who=Object.keys(G.picks).filter(pid=>G.picks[pid]===o.id);
        return`${head}<div class="stage">${qHTML()}
          <div class="card pop" style="font:600 clamp(32px,3.4vw,60px) var(--f-fun);padding:26px 40px;border:4px solid ${o.truth?'#3aa676':'var(--g)'}">${esc(o.text)}</div>
          <h2>${who.length?t('Picked by {p}',{p:who.map(id=>`<b style="color:${P(id)?.color}">${esc(name(id))}</b>`).join(', ')}):t('Nobody picked this one')}</h2>
          <div class="banner pop" style="animation-delay:1.2s;${o.truth?'background:#3aa676':''}">${o.truth?t('THE TRUTH!'):o.house?t('A fake from the house'):t('A fake by {p}',{p:o.bys.map(b=>esc(name(b))).join(' & ')})+(who.length?` (+${who.length})`:'')}</div>
          ${o.truth&&(G.tw||[]).length?`<h2 class="pop" style="animation-delay:1.8s">${t('{p} wrote the real answer! +2',{p:G.tw.map(b=>esc(name(b))).join(' & ')})}</h2>`:''}
          <button id="next">${t('Next')}</button></div>`}
      // scores
      return`${head}<div class="stage"><h1>${t('Scores after round {n}',{n:G.round})}</h1>
        <div class="board">${ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>`<div class="row pop"><i style="background:${P(id).color}"></i>${esc(name(id))}<span class="sp"></span>${G.gain[id]?`<small>+${G.gain[id]}</small>&nbsp;`:''}${G.score[id]}</div>`).join('')}</div>
        <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next question')}</button></div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(e.key==='Enter'||e.key===' '||e.key==='ArrowRight'){e.preventDefault();next()}},
    timeout(){if(G.phase==='write')G.t=setTimeout(startPick,1500);else if(G.phase==='pick')startReveal()},
    left(){if(G.phase==='write'&&allIn(G.lies))startPick();else if(G.phase==='pick'&&allIn(G.picks))startReveal()},
    msg(p,d){
      if(d.a==='lie'&&G.phase==='write'){
        const txt=String(d.text||'').trim().replace(/\s+/g,' ').slice(0,60);if(!txt)return;
        if(G.lies[p.id]===txt)return;
        // no hints while writing (Guy): an answer that matches the truth is accepted silently and scores like finding it;
        // matching fakes are merged into one choice at pick time
        G.lies[p.id]=txt;delete G.err[p.id];SND.pop();if(allIn(G.lies))startPick();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='pick'&&G.phase==='pick'&&!G.picks[p.id]&&G.opts.some(o=>o.id===d.id&&!(o.bys||[]).includes(p.id))){G.picks[p.id]=d.id;SND.pop();
        if(allIn(G.picks))startReveal();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id,base={q:QL(G.q.q),round:G.round,rounds:G.rounds};
      if(G.phase==='write')return{...base,v:'write',k:G.round+(G.lies[me]!==undefined?'d':''),mine:G.lies[me]||'',err:G.err[me]||''};
      if(G.phase==='pick')return{...base,v:'pick',k:G.round+(G.picks[me]?'d':''),opts:G.opts.filter(o=>!(o.bys||[]).includes(me)).map(o=>({id:o.id,text:o.text})),picked:G.picks[me]||null};
      if(G.phase==='reveal')return{...base,v:'reveal',k:G.round+':'+G.rv,timed:false};
      return{...base,v:'scores',k:String(G.round),timed:false,gain:G.gain[me]||0,score:G.score[me]};
    }
  };
}

const phone={
  render(S,api,el){
    const q=`<div class="card"><h2>${t('Round {a} of {b}',{a:S.round,b:S.rounds})}</h2><div style="font:600 24px/1.2 var(--f-fun)">${bi(S.q)}</div></div>`;
    if(S.v==='write'){
      if(S.k.endsWith('d')){el.innerHTML=`${q}<div class="center"><h1>${t('Locked in!')}</h1><p class="muted" style="font-size:18px">${t('Your fake:')} <b style="color:var(--ink)">${esc(S.mine)}</b></p><button id="ed">${t('Change it')}</button></div>`;
        el.querySelector('#ed').onclick=()=>{api.mem.edit=true;phone._write(S,api,el,q)};return}
      phone._write(S,api,el,q);
    }else if(S.v==='pick'){
      el.innerHTML=`${q}${S.picked?`<div class="center"><h1>${t('Got it!')}</h1><p class="muted">${t('Waiting for everyone to pick…')}</p></div>`:`<h1 style="font-size:24px">${t('Which one is real?')}</h1><div class="list">${S.opts.map(o=>`<button data-o="${o.id}">${esc(o.text)}</button>`).join('')}</div><p class="muted" style="margin:0">${t("Your own fake isn't shown.")}</p>`}`;
      el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-o]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'pick',id:b.dataset.o})});
    }else if(S.v==='reveal'){
      el.innerHTML=`${q}<div class="center"><h1>${t('Eyes on the TV!')}</h1>${S.me.vip?`<button class="wide" id="nx">${t('Next')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>api.send({a:'next'});
    }else{
      el.innerHTML=`<div class="center"><h1>${S.gain?t('+{n} this round!',{n:S.gain}):t('No points this round')}</h1><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.round>=S.rounds?'See final scores':'Next question')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
  },
  _write(S,api,el,q){
    el.innerHTML=`${q}<h1 style="font-size:24px">${t('Write a fake answer')}</h1><p class="muted" style="margin:0">${t('Make it sound true, so others fall for it.')}</p>
      <input id="tx" maxlength="60" autocomplete="off" autocapitalize="characters" style="text-transform:uppercase" enterkeyhint="done" placeholder="${t('Your fake answer')}" value="${esc(S.mine||'')}">
      <div class="err" id="er">${esc(t(S.err||''))}</div><button class="pri wide" id="ok">${t('Send fake answer')}</button>`;
    const send=()=>{const v=el.querySelector('#tx').value.trim();if(!v)return;api.sure({a:'lie',text:v});el.querySelector('#ok').textContent=t('Sending…')};
    el.querySelector('#ok').onclick=send;el.querySelector('#tx').onkeydown=e=>{if(e.key==='Enter')send()};
  },
  update(S,api,el){
    if(S.v==='write'&&S.err){const e=el.querySelector('#er');if(e)e.textContent=t(S.err);const b=el.querySelector('#ok');if(b)b.textContent=t('Send fake answer')}
  },
  timeup(S,api,el){if(S.v==='write'&&!S.k.endsWith('d')){const tx=el.querySelector('#tx');if(tx&&tx.value.trim())api.send({a:'lie',text:tx.value.trim()})}}
};
registerGame({id:'tales',name:'Tall Tales',tag:'Fake an answer to a weird true fact.',players:[3,10],art:ART,
  how:['The TV shows a strange but <b>true</b> fact with a word missing.','Everyone writes a convincing <b>fake answer</b> on their phone.','All answers are mixed together. Pick the one you think is real: <b>2 points</b> for finding the truth, <b>1 point</b> for every friend who falls for your fake.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds'],[8,'8 rounds']],def:5},{k:'write',label:'Writing time',opts:[[45,'45 sec'],[60,'60 sec'],[90,'90 sec']],def:60},{k:'pick',label:'Picking time',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec']],def:30}],
  howEs:['La tele muestra un dato raro pero <b>verdadero</b> al que le falta una palabra.','Cada uno escribe una <b>respuesta falsa</b> convincente en su teléfono.','Se mezclan todas las respuestas. Elige la que crees que es real: <b>2 puntos</b> por encontrar la verdad y <b>1 punto</b> por cada amigo que caiga en tu mentira.'],
  bot(S){
    if(S.v==='write'&&!S.k.endsWith('d')){const q=pick(BANK);return{a:'lie',text:(LANG==='es'?(Math.random()<.5?q.d.es:q.a.es):(Math.random()<.5?q.d.en:q.a.en))}}
    if(S.v==='pick'&&!S.picked&&S.opts&&S.opts.length)return{a:'pick',id:pick(S.opts).id};
    return null},
  create,phone});
})();
