/* Line Up: put four things in order (oldest to newest, smallest to biggest…) by tapping them on your phone.
   A point for each one in the right spot, and a bonus for a perfect line. English and Spanish together. */
(()=>{
const W=(en,es)=>({en,es});
const S=(how,items)=>({how,items:items.map(([en,es,v,n])=>({en,es,v,n}))}); // items listed in the correct order; n = note shown at the reveal
const SETS=[
 S(W('Invented first → last','Inventado primero → último'),[['Telephone','Teléfono',1,'1876'],['Light bulb','Foco',2,'1879'],['Airplane','Avión',3,'1903'],['Television','Televisión',4,'1927']]),
 S(W('Smallest planet → biggest','Planeta más chico → más grande'),[['Mercury','Mercurio',1],['Mars','Marte',2],['Earth','Tierra',3],['Jupiter','Júpiter',4]]),
 S(W('Slowest animal → fastest','Animal más lento → más rápido'),[['Sloth','Perezoso',1,'~0.3 km/h'],['Person running','Persona corriendo',2,'~40 km/h'],['Horse','Caballo',3,'~88 km/h'],['Cheetah','Guepardo',4,'~110 km/h']]),
 S(W('Shortest → tallest','Más bajo → más alto'),[['Statue of Liberty','Estatua de la Libertad',1,'93 m'],['Eiffel Tower','Torre Eiffel',2,'330 m'],['Empire State Building','Empire State',3,'443 m'],['Burj Khalifa','Burj Khalifa',4,'828 m']]),
 S(W('Oldest movie → newest','Película más vieja → más nueva'),[['The Wizard of Oz','El mago de Oz',1,'1939'],['Star Wars','La guerra de las galaxias',2,'1977'],['Titanic','Titanic',3,'1997'],['Frozen','Frozen',4,'2013']]),
 S(W('Fewest people → most people','Menos habitantes → más habitantes'),[['Canada','Canadá',1,'~41 M'],['Spain','España',2,'~48 M'],['Mexico','México',3,'~130 M'],['United States','Estados Unidos',4,'~340 M']]),
 S(W('Smallest country → biggest (land)','País más chico → más grande (territorio)'),[['Spain','España',1],['Mexico','México',2],['Brazil','Brasil',3],['Canada','Canadá',4]]),
 S(W('Smallest ocean → biggest','Océano más chico → más grande'),[['Arctic','Ártico',1],['Indian','Índico',2],['Atlantic','Atlántico',3],['Pacific','Pacífico',4]]),
 S(W('Happened first → last','Pasó primero → último'),[['Columbus reaches the Americas','Colón llega a América',1,'1492'],['US Declaration of Independence','Independencia de EE. UU.',2,'1776'],['Mexico\'s fight for independence begins','Empieza la independencia de México',3,'1810'],['First Moon landing','Llegada a la Luna',4,'1969']]),
 S(W('Coldest → hottest','Más frío → más caliente'),[['Ice cube','Cubito de hielo',1,'0 °C'],['Room temperature','Temperatura ambiente',2,'~21 °C'],['Human body','Cuerpo humano',3,'37 °C'],['Boiling water','Agua hirviendo',4,'100 °C']]),
 S(W('Fewest legs → most legs','Menos patas → más patas'),[['Snake','Serpiente',1,'0'],['Chicken','Gallina',2,'2'],['Dog','Perro',3,'4'],['Spider','Araña',4,'8']]),
 S(W('Lightest → heaviest','Más ligero → más pesado'),[['Mouse','Ratón',1],['Cat','Gato',2],['Horse','Caballo',3],['Elephant','Elefante',4]]),
 S(W('Smallest number → biggest','Número más chico → más grande'),[['A dozen','Una docena',1,'12'],['A score','Una veintena',2,'20'],['A century','Un siglo (años)',3,'100'],['A gross','Una gruesa',4,'144']]),
 S(W('Oldest game console → newest','Consola más vieja → más nueva'),[['Atari 2600','Atari 2600',1,'1977'],['Nintendo Entertainment System','Nintendo (NES)',2,'1985'],['PlayStation','PlayStation',3,'1994'],['Nintendo Switch','Nintendo Switch',4,'2017']]),
 S(W('Shortest river → longest','Río más corto → más largo'),[['Thames','Támesis',1,'~346 km'],['Rio Grande','Río Bravo',2,'~3,000 km'],['Mississippi','Misisipi',3,'~3,700 km'],['Nile','Nilo',4,'~6,650 km']]),
 S(W('Fewest players on the field per team → most','Menos jugadores en cancha por equipo → más'),[['Tennis (singles)','Tenis (individual)',1,'1'],['Basketball','Básquetbol',2,'5'],['Baseball','Béisbol',3,'9'],['Soccer','Fútbol',4,'11']]),
 S(W('Rainbow order, top to bottom','Orden del arcoíris, de arriba a abajo'),[['Red','Rojo',1],['Yellow','Amarillo',2],['Green','Verde',3],['Blue','Azul',4]]),
 S(W('Closest to the Sun → farthest','Más cerca del Sol → más lejos'),[['Mars','Marte',1],['Jupiter','Júpiter',2],['Saturn','Saturno',3],['Neptune','Neptuno',4]]),
 S(W('Mildest → spiciest','Menos picante → más picante'),[['Bell pepper','Pimiento morrón',1],['Jalapeño','Jalapeño',2],['Habanero','Habanero',3],['Carolina Reaper','Carolina Reaper',4]]),
 S(W('Born first → last','Nació primero → último'),[['Frida Kahlo','Frida Kahlo',1,'1907'],['Elvis Presley','Elvis Presley',2,'1935'],['Michael Jackson','Michael Jackson',3,'1958'],['Shakira','Shakira',4,'1977']]),
 S(W('Smallest ball → biggest','Pelota más chica → más grande'),[['Golf ball','Pelota de golf',1],['Tennis ball','Pelota de tenis',2],['Soccer ball','Balón de fútbol',3],['Basketball','Balón de básquetbol',4]]),
 S(W('Smallest value → biggest (US coins)','Menor valor → mayor (monedas de EE. UU.)'),[['Penny','Penny',1,'1¢'],['Nickel','Nickel',2,'5¢'],['Dime','Dime',3,'10¢'],['Quarter','Quarter',4,'25¢']]),
 S(W('Invented first → last','Inventado primero → último'),[['Paper','Papel',1,'~100'],['Printing press','Imprenta',2,'~1440'],['Steam engine','Máquina de vapor',3,'1712'],['Internet','Internet',4,'1983']]),
 S(W('Shortest mountain → tallest','Montaña más baja → más alta'),[['Mount Fuji','Monte Fuji',1,'3,776 m'],['Pico de Orizaba','Pico de Orizaba',2,'5,636 m'],['Denali','Denali',3,'6,190 m'],['Mount Everest','Monte Everest',4,'8,849 m']]),
 S(W('Shortest life → longest (usual lifespan)','Vida más corta → más larga (normalmente)'),[['Hamster','Hámster',1,'~2-3'],['Dog','Perro',2,'~10-13'],['Horse','Caballo',3,'~25-30'],['Giant tortoise','Tortuga gigante',4,'100+']]),
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><g font-family="Fredoka,sans-serif" font-weight="700" font-size="13"><rect x="14" y="8" width="92" height="16" rx="5" fill="#fff" stroke="#0b7285" stroke-width="2.5"/><text x="22" y="20" fill="#0b7285">1</text><rect x="14" y="28" width="92" height="16" rx="5" fill="#fff" stroke="#0b7285" stroke-width="2.5"/><text x="22" y="40" fill="#0b7285">2</text><rect x="14" y="48" width="92" height="16" rx="5" fill="#e3fafc" stroke="#0b7285" stroke-width="2.5"/><text x="22" y="60" fill="#0b7285">3</text><rect x="14" y="68" width="92" height="16" rx="5" fill="#fff" stroke="#0b7285" stroke-width="2.5"/><text x="22" y="80" fill="#0b7285">4</text></g><g fill="#ffc078"><rect x="36" y="13" width="40" height="6" rx="3"/><rect x="36" y="33" width="54" height="6" rx="3"/><rect x="36" y="53" width="30" height="6" rx="3"/><rect x="36" y="73" width="48" height="6" rx="3"/></g><path d="M100 46l8-8v16z" fill="#0b7285"/></svg>`;

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const rounds=+set.rounds||8,time=+set.time||40;
  const deck=shuffle(SETS).slice(0,rounds);
  const G={phase:'ask',r:0,set:null,shown:[],ans:{},score:{},seq:0,hold:0,after:null,res:{}};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function next(){
    if(G.r>=deck.length)return finish();
    G.set=deck[G.r];G.r++;let sh;do{sh=shuffle([0,1,2,3])}while(sh.every((x,i)=>x===i));G.shown=sh; // never shown already in order
    G.ans={};G.res={};G.phase='ask';G.seq++;ctx.timer(time);SND.whoosh();
  }
  function reveal(){
    if(G.phase!=='ask')return;ctx.stop();G.phase='reveal';G.seq++;
    Object.entries(G.ans).forEach(([id,ord])=>{const right=ord.filter((x,i)=>x===i).length;const pts=right+(right===4?2:0);G.res[id]={right,pts};G.score[id]+=pts});
    SND[Object.values(G.res).some(r=>r.right===4)?'fanfare':'ding']();later(8000,next);
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const best=Math.max(...roster.map(id=>G.score[id]));
    ctx.over({title:'Final scores',rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});
  }
  return{
    start(){next()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const head=`<div class="topline"><span class="pill">${t('Round {a} of {b}',{a:G.r,b:deck.length})}</span><span class="sp"></span>${G.phase==='ask'?ctx.clock():''}</div>`;
      if(G.phase==='end')return`${head}<div class="stage"><h1>${t('Game over!')}</h1></div>`;
      const st=G.set,how=`<div class="kq"><b>${esc(st.how.en)}</b><small>${esc(st.how.es)}</small></div>`;
      const board=`<div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),G.phase==='ask'&&G.ans[id]?'done':'',` <em>${G.score[id]}${G.phase==='reveal'&&G.res[id]?` (+${G.res[id].pts})`:''}</em>`)).join('')}</div>`;
      if(G.phase==='ask')return`${head}<div class="stage">${how}<div class="olist">${G.shown.map(i=>`<div class="oitem"><span><b>${esc(st.items[i].en)}</b><small>${esc(st.items[i].es)}</small></span></div>`).join('')}</div>
        <div class="banner">${t('Tap them in order on your phone!')}</div>${board}</div>`;
      return`${head}<div class="stage">${how}<div class="olist">${st.items.map((it,i)=>`<div class="oitem ok pop" style="animation-delay:${i*.35}s"><i>${i+1}</i><span><b>${esc(it.en)}</b><small>${esc(it.es)}</small></span>${it.n?`<em>${esc(it.n)}</em>`:''}</div>`).join('')}</div>${board}</div>`;
    },
    timeout(){reveal();ctx.draw();ctx.push()},
    left(){if(G.phase==='ask'&&roster.filter(on).every(id=>G.ans[id])){reveal();ctx.draw();ctx.push()}},
    msg(p,d){
      if(d.a!=='order'||G.phase!=='ask'||G.ans[p.id])return;
      const o=(d.o||[]).map(Number);if(o.length!==4||new Set(o).size!==4||!o.every(x=>x>=0&&x<4))return;
      G.ans[p.id]=o;SND.tick();if(roster.filter(on).every(id=>G.ans[id]))reveal();ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,st=G.set,base={how:st&&st.how,score:G.score[me],bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ask')return{...base,v:'ask',k:'a'+G.r+(G.ans[me]?'d':''),done:!!G.ans[me],items:G.shown.map(i=>({i,en:st.items[i].en,es:st.items[i].es}))};
      const r=G.res[me];return{...base,v:'reveal',k:'r'+G.r,timed:false,right:r?r.right:null,pts:r?r.pts:0,items:st.items.map(x=>({en:x.en,es:x.es,n:x.n}))};
    }
  };
}
const phone={
  render(S,api,el){
    if(S.v==='ask'){
      if(S.done){el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Locked in!')}</h1><p class="muted">${t('Waiting for the others…')}</p></div>`;return}
      const pickd=api.mem.ord&&api.mem.k===S.k?api.mem.ord:[];api.mem.k=S.k;api.mem.ord=pickd;
      const draw=()=>{const ord=api.mem.ord;
        el.innerHTML=`<h1 class="hmsg">${bi(S.how)}</h1><p class="muted" style="margin:0">${t('Tap them in order, first to last. Tap again to undo.')}</p>
          <div class="list">${S.items.map(it=>{const k=ord.indexOf(it.i);return`<button data-o="${it.i}" class="${k>=0?'opicked':''}"><b class="klet">${k>=0?k+1:'·'}</b> ${bi(it)}</button>`}).join('')}</div>
          <button class="pri wide" id="ogo" ${ord.length===4?'':'disabled'}>${t('Lock it in')}</button>`;
        el.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const i=+b.dataset.o,k=ord.indexOf(i);if(k>=0)ord.splice(k);else ord.push(i);draw()});
        el.querySelector('#ogo').onclick=()=>{if(ord.length!==4)return;el.querySelector('#ogo').disabled=true;api.sure({a:'order',o:ord.slice()})}};
      draw();
    }else if(S.v==='reveal')el.innerHTML=`<div class="center"><h1 class="hmsg">${S.right==null?t('No answer this time'):S.right===4?t('Perfect! +{n}',{n:S.pts}):t('{n} of 4 in the right spot',{n:S.right})}</h1>
      <div class="list">${S.items.map((it,i)=>`<div class="card" style="padding:8px 12px;text-align:left"><b>${i+1}.</b> ${bi(it)}${it.n?` <span class="muted">· ${esc(it.n)}</span>`:''}</div>`).join('')}</div><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div></div>`;
    else el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Game over!')}</h1></div>`;
  },
  update(){}
};
function bot(S){if(S.v==='ask'&&!S.done){return{a:'order',o:shuffle(S.items.map(x=>x.i))}}return null}
registerGame({id:'order',name:'Line Up',tag:'Put four things in order: oldest to newest, smallest to biggest, mildest to spiciest.',players:[1,12],art:ART,bot,
  how:['The TV shows 4 things and how to sort them, like <b>Oldest movie → newest</b>, in English and Spanish.','On your phone, tap them in order, first to last. Tap again to undo, then <b>Lock it in</b>.','You get <b>1 point</b> for each one in the right spot, and <b>+2</b> for a perfect line.','The TV reveals the right order with the facts. Most points wins.'],
  howEs:['La tele muestra 4 cosas y cómo ordenarlas, como <b>Película más vieja → más nueva</b>, en inglés y español.','En tu teléfono, tócalas en orden, de la primera a la última. Toca otra vez para deshacer y luego <b>Fijar</b>.','Ganas <b>1 punto</b> por cada una en su lugar correcto y <b>+2</b> si todo queda perfecto.','La tele revela el orden correcto con los datos. Gana quien tenga más puntos.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[6,'6'],[8,'8'],[12,'12']],def:8},{k:'time',label:'Time per round',opts:[[25,'25 sec'],[40,'40 sec'],[60,'60 sec']],def:40}],
  create,phone});
})();
