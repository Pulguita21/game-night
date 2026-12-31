/* Line Up: put four things in order (oldest to newest, smallest to biggest…) by tapping them on your phone.
   A point for each one in the right spot, and a bonus for a perfect line. English and Spanish together. */
(()=>{
const W=(en,es)=>({en,es});
const S=(how,items)=>({how,items:items.map(([en,es,v,n])=>({en,es,v,n}))}); // items listed in the correct order; n = note shown at the reveal
const SETS=[
 // Guy 2026-12-31: "Make it harder questions. No easy bs" -> all close calls now
 S(W('Invented first → last','Inventado primero → último'),[['Telescope','Telescopio',1,'1608'],['Electric battery','Pila eléctrica',2,'1800'],['Photograph','Fotografía',3,'1826'],['Telephone','Teléfono',4,'1876']]),
 S(W('Company founded first → last','Empresa fundada primero → última'),[['Coca-Cola','Coca-Cola',1,'1886'],['Nintendo','Nintendo',2,'1889'],['Ford','Ford',3,'1903'],['Disney','Disney',4,'1923']]),
 S(W('Company founded first → last','Empresa fundada primero → última'),[['Microsoft','Microsoft',1,'1975'],['Apple','Apple',2,'1976'],['Amazon','Amazon',3,'1994'],['Netflix','Netflix',4,'1997']]),
 S(W('Born first → last','Nació primero → último'),[['George Washington','George Washington',1,'1732'],['Mozart','Mozart',2,'1756'],['Napoleon','Napoleón',3,'1769'],['Beethoven','Beethoven',4,'1770']]),
 S(W('Born first → last','Nació primero → último'),[['Pablo Picasso','Pablo Picasso',1,'1881'],['Diego Rivera','Diego Rivera',2,'1886'],['Salvador Dalí','Salvador Dalí',3,'1904'],['Frida Kahlo','Frida Kahlo',4,'1907']]),
 S(W('Happened first → last','Pasó primero → último'),[['Pac-Man comes out','Sale Pac-Man',1,'1980'],['First Space Shuttle launch','Primer lanzamiento del transbordador espacial',2,'1981'],['Chernobyl disaster','Desastre de Chernóbil',3,'1986'],['Berlin Wall falls','Cae el Muro de Berlín',4,'1989']]),
 S(W('Happened first → last','Pasó primero → último'),[['Battle of the Alamo','Batalla de El Álamo',1,'1836'],['Mexican-American War begins','Empieza la guerra entre México y EE. UU.',2,'1846'],['Reform Laws (Leyes de Reforma)','Leyes de Reforma',3,'1859'],['Battle of Puebla','Batalla de Puebla',4,'1862']]),
 S(W('Independence first → last','Independencia primero → último'),[['United States','Estados Unidos',1,'1776'],['Haiti','Haití',2,'1804'],['Mexico','México',3,'1821'],['Brazil','Brasil',4,'1822']]),
 S(W('Built first → last','Construido primero → último'),[['Stonehenge (first stage)','Stonehenge (primera etapa)',1,'~3000 BC'],['Great Pyramid of Giza','Gran Pirámide de Guiza',2,'~2560 BC'],['Roman Colosseum','Coliseo romano',3,'80 AD'],['El Castillo, Chichén Itzá','El Castillo, Chichén Itzá',4,'~1000 AD']]),
 S(W('Smallest planet → biggest','Planeta más chico → más grande'),[['Mercury','Mercurio',1,'4,879 km'],['Mars','Marte',2,'6,779 km'],['Venus','Venus',3,'12,104 km'],['Earth','Tierra',4,'12,742 km']]),
 S(W('Shortest day → longest (one spin)','Día más corto → más largo (una vuelta)'),[['Jupiter','Júpiter',1,'~10 h'],['Earth','Tierra',2,'24 h'],['Mars','Marte',3,'~24.6 h'],['Venus','Venus',4,'~243 days']]),
 S(W('Smallest country → biggest (land)','País más chico → más grande (territorio)'),[['Indonesia','Indonesia',1,'1.90 M km²'],['Mexico','México',2,'1.96 M km²'],['Saudi Arabia','Arabia Saudita',3,'2.15 M km²'],['Argentina','Argentina',4,'2.78 M km²']]),
 S(W('Fewest people → most people','Menos habitantes → más habitantes'),[['Japan','Japón',1,'~124 M'],['Mexico','México',2,'~131 M'],['Russia','Rusia',3,'~144 M'],['Bangladesh','Bangladés',4,'~173 M']]),
 S(W('Smallest US state → biggest (area)','Estado de EE. UU. más chico → más grande (área)'),[['New Mexico','Nuevo México',1,'~315,000 km²'],['Montana','Montana',2,'~381,000 km²'],['California','California',3,'~424,000 km²'],['Texas','Texas',4,'~696,000 km²']]),
 S(W('Fewest people → most (US states)','Menos habitantes → más (estados de EE. UU.)'),[['New York','Nueva York',1,'~20 M'],['Florida','Florida',2,'~23 M'],['Texas','Texas',3,'~31 M'],['California','California',4,'~39 M']]),
 S(W('Smallest Mexican state → biggest (area)','Estado mexicano más chico → más grande (área)'),[['Durango','Durango',1,'~123,000 km²'],['Coahuila','Coahuila',2,'~151,000 km²'],['Sonora','Sonora',3,'~179,000 km²'],['Chihuahua','Chihuahua',4,'~247,000 km²']]),
 S(W('Fewest people → most (metro area)','Menos habitantes → más (zona metropolitana)'),[['Tijuana','Tijuana',1,'~2.2 M'],['Puebla','Puebla',2,'~3.2 M'],['Monterrey','Monterrey',3,'~5.3 M'],['Mexico City','Ciudad de México',4,'~22 M']]),
 S(W('Lowest city → highest (elevation)','Ciudad más baja → más alta (altitud)'),[['Denver','Denver',1,'1,609 m'],['Mexico City','Ciudad de México',2,'2,240 m'],['Bogotá','Bogotá',3,'2,640 m'],['La Paz','La Paz',4,'3,640 m']]),
 S(W('Shortest building → tallest','Edificio más bajo → más alto'),[['Taipei 101','Taipei 101',1,'508 m'],['One World Trade Center','One World Trade Center',2,'541 m'],['Shanghai Tower','Torre de Shanghái',3,'632 m'],['Burj Khalifa','Burj Khalifa',4,'828 m']]),
 S(W('Shortest river → longest','Río más corto → más largo'),[['Mississippi','Misisipi',1,'~3,730 km'],['Yenisei','Yeniséi',2,'~5,540 km'],['Yangtze','Yangtsé',3,'~6,300 km'],['Nile','Nilo',4,'~6,650 km']]),
 S(W('Shortest mountain → tallest','Montaña más baja → más alta'),[['Lhotse','Lhotse',1,'8,516 m'],['Kangchenjunga','Kanchenjunga',2,'8,586 m'],['K2','K2',3,'8,611 m'],['Mount Everest','Monte Everest',4,'8,849 m']]),
 S(W('Smallest lake → biggest','Lago más chico → más grande'),[['Lake Michigan','Lago Míchigan',1,'~58,000 km²'],['Lake Victoria','Lago Victoria',2,'~69,000 km²'],['Lake Superior','Lago Superior',3,'~82,000 km²'],['Caspian Sea','Mar Caspio',4,'~371,000 km²']]),
 S(W('Smallest desert → biggest','Desierto más chico → más grande'),[['Gobi','Gobi',1,'~1.3 M km²'],['Arabian','Arábigo',2,'~2.3 M km²'],['Sahara','Sahara',3,'~9.2 M km²'],['Antarctica','Antártida',4,'~14 M km²']]),
 S(W('Slowest → fastest (top speed)','Más lento → más rápido (velocidad máxima)'),[['Greyhound','Galgo',1,'~72 km/h'],['Pronghorn','Berrendo',2,'~88 km/h'],['Cheetah','Guepardo',3,'~110 km/h'],['Peregrine falcon (diving)','Halcón peregrino (en picada)',4,'~390 km/h']]),
 S(W('Lightest → heaviest (adult)','Más ligero → más pesado (adulto)'),[['Polar bear','Oso polar',1,'~450 kg'],['Giraffe','Jirafa',2,'~1,200 kg'],['African elephant','Elefante africano',3,'~6,000 kg'],['Blue whale','Ballena azul',4,'~150,000 kg']]),
 S(W('Shortest pregnancy → longest','Embarazo más corto → más largo'),[['Dog','Perro',1,'~63 days'],['Human','Humano',2,'~280 days'],['Horse','Caballo',3,'~340 days'],['Elephant','Elefante',4,'~650 days']]),
 S(W('Shortest life → longest (usual lifespan)','Vida más corta → más larga (normalmente)'),[['Cat','Gato',1,'~15 years'],['Horse','Caballo',2,'~28 years'],['Elephant','Elefante',3,'~65 years'],['Greenland shark','Tiburón de Groenlandia',4,'~300+ years']]),
 S(W('Lowest atomic number → highest','Número atómico más bajo → más alto'),[['Oxygen','Oxígeno',1,'8'],['Iron','Hierro',2,'26'],['Silver','Plata',3,'47'],['Gold','Oro',4,'79']]),
 S(W('Lowest melting point → highest','Punto de fusión más bajo → más alto'),[['Lead','Plomo',1,'327 °C'],['Aluminum','Aluminio',2,'660 °C'],['Gold','Oro',3,'1,064 °C'],['Iron','Hierro',4,'1,538 °C']]),
 S(W('Mildest → spiciest','Menos picante → más picante'),[['Jalapeño','Jalapeño',1,'2,500-8,000 SHU'],['Serrano','Serrano',2,'10,000-23,000 SHU'],['Cayenne','Cayena',3,'30,000-50,000 SHU'],['Habanero','Habanero',4,'100,000-350,000 SHU']]),
 S(W('Oldest movie → newest','Película más vieja → más nueva'),[['Jurassic Park','Jurassic Park',1,'1993'],['The Lion King','El rey león',2,'1994'],['Toy Story','Toy Story',3,'1995'],['Titanic','Titanic',4,'1997']]),
 S(W('Oldest song → newest','Canción más vieja → más nueva'),[['Hotel California (Eagles)','Hotel California (Eagles)',1,'1976'],['Thriller (Michael Jackson)','Thriller (Michael Jackson)',2,'1982'],['Like a Prayer (Madonna)','Like a Prayer (Madonna)',3,'1989'],['Smells Like Teen Spirit (Nirvana)','Smells Like Teen Spirit (Nirvana)',4,'1991']]),
 S(W('Oldest game console → newest','Consola más vieja → más nueva'),[['Sega Genesis (Mega Drive)','Sega Genesis (Mega Drive)',1,'1988'],['Super Nintendo','Super Nintendo',2,'1990'],['PlayStation','PlayStation',3,'1994'],['Nintendo 64','Nintendo 64',4,'1996']]),
 S(W('First US president → last','Presidente de EE. UU. primero → último'),[['Ulysses S. Grant','Ulysses S. Grant',1,'18th'],['Woodrow Wilson','Woodrow Wilson',2,'28th'],['Harry Truman','Harry Truman',3,'33rd'],['Richard Nixon','Richard Nixon',4,'37th']]),
 S(W('First Mexican president → last','Presidente de México primero → último'),[['Benito Juárez','Benito Juárez',1,'1858'],['Porfirio Díaz','Porfirio Díaz',2,'1876'],['Lázaro Cárdenas','Lázaro Cárdenas',3,'1934'],['Vicente Fox','Vicente Fox',4,'2000']]),
 S(W('World Cup host, first → last','Sede del Mundial, primero → último'),[['Italy','Italia',1,'1990'],['United States','Estados Unidos',2,'1994'],['France','Francia',3,'1998'],['South Korea & Japan','Corea del Sur y Japón',4,'2002']]),
 S(W('Summer Olympics host, first → last','Sede olímpica de verano, primero → último'),[['Atlanta','Atlanta',1,'1996'],['Sydney','Sídney',2,'2000'],['Athens','Atenas',3,'2004'],['Beijing','Pekín',4,'2008']]),
 S(W('Fewest native speakers → most','Menos hablantes nativos → más'),[['Portuguese','Portugués',1,'~250 M'],['English','Inglés',2,'~380 M'],['Spanish','Español',3,'~485 M'],['Mandarin Chinese','Chino mandarín',4,'~940 M']])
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
