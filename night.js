/* Game Night: tournament night and the family scoreboard.
   Loaded by the menu (index.html) and, on the TV only, by back.js inside every game.
   Games announce a finished match with a window event; nothing else in them changes:
     gn-result {g, players:[{id,name,rank,win,bot}]}          a match ended
     gn-result {g, coop, rows:[{id,name,win,bot,score,n}]}    Couch Crew: rows best first, ranked here
     gn-round  {g, players:[{id,name,bot,net}]}               casino tables: one round paid out
   Everything is kept in this browser's localStorage (gn-tour, gn-log). Nothing is uploaded. */
(()=>{
'use strict';
const PTS=[5,3,2],PLAYED=1,TABLE_ROUNDS=5,MAXLOG=1000,NIGHT_MS=12*3600e3;
const get=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v??d}catch(e){return d}};
const put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const raw=k=>{try{return localStorage.getItem(k)}catch(e){return null}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fold=s=>String(s||'').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const uid=()=>Math.random().toString(36).slice(2,10);
const lang=()=>(raw('gn-lang')||((navigator.language||'').toLowerCase().startsWith('es')?'es':'en'))==='es'?'es':'en';
const TX={
en:{tour:'Tournament night',board:'Family scoreboard',tourd:'Several games in a row, one running score, one champion.',boardd:'Who has won what, across all your game nights.',
 setup:'Set up tournament night',howmany:'How many games?',fewer:'Fewer games',more:'More games',which:'Which games?',surprise:'Surprise us',mine:"I'll pick",
 crowd:'{n} phones are in the room, so you only see games that work for {n} people.',crowd1:'1 phone is in the room. A tournament needs at least 2.',crowd0:'No phones yet. Have everyone join first, so the TV can offer games that fit your group.',
 lineup:'Tonight\'s games',swap:'Swap',reroll:'Shuffle all',pickhelp:'Tap games in the order you want to play them. Tap again to remove one.',picked:'{n} picked',nopick:'Nothing picked yet.',
 double:'Last game counts double',points:'Points per game: 1st place gets 5, 2nd gets 3, 3rd gets 2, and everyone else who plays gets 1. On a winning team, everyone gets 5.',
 notin:'Games where the whole room wins or loses together are left out, because everyone would get the same points. Casino tables last {r} rounds.',pile:'For a quick game, set "Play to" to "One round" in the lobby.',botwon:'A computer player won',poker:'Poker has no set ending. Tap End game on the TV when you want to count the chips.',
 start:'Start the tournament',need2:'At least 2 phones need to join first.',needg:'Pick at least one game.',cancel:'Cancel',close:'Close',
 gof:'Game {i} of {n}',next:'Up next',play:'Play',swapg:'Swap this game',skip:'Skip it',standings:'Standings',nostand:'Points show up here after the first game.',pts:'pts',
 misfit:'This game is for {a} to {b} people, and {n} are in the room.',wonby:'{p} won',tied:'Tie',skipped:'Skipped',dbl:'Double points',undo:'Undo last result',end:'End tournament',sure:'Tap again to confirm',
 champ:'{p} is the champion!',champs:'{p} are the champions!',nochamp:'Tournament over',again:'New tournament',done:'Done',
 barT:'Tournament · game {i} of {n}',barDone:'Points added',seen:'Already counted for the tournament',goStand:'See the standings',
 savedBot:'A computer player won. Saved to the scoreboard.',saved:'{p} won. Saved to the scoreboard.',savedTie:'It\'s a tie. Saved to the scoreboard.',undoS:'Undo',undone:'Removed.',tr:'Round {i} of {n}',
 tonight:'Tonight',all:'All time',player:'Player',wins:'Wins',played:'Played',cups:'Tournaments won',best:'Best at',empty:'No finished games yet. Wins show up here by themselves after each game.',
 recent:'Recent games',remove:'Remove',rename:'Fix name',save:'Save',mergeh:'Type another player\'s name to join the two together.',clear:'Clear the scoreboard',keep:'Keep a scoreboard on this TV',
 priv:'Names and wins are saved only in this browser, on this TV. They are never uploaded. Clearing the browser or switching to another TV starts a new scoreboard. Anyone who uses this browser can see it.',
 cas:'Computer players are left out. Casino tables count only during a tournament. Team cooking and bomb games have no single winner, so they are not counted.',
 champof:'Tournament',phNext:'Next game: {g}',phYou:'You have {n} points',phRank:'You are number {r}',phOver:'The tournament is over'},
es:{tour:'Noche de torneo',board:'Marcador familiar',tourd:'Varios juegos seguidos, un solo marcador y un campeón.',boardd:'Quién ha ganado qué en todas sus noches de juegos.',
 setup:'Preparar la noche de torneo',howmany:'¿Cuántos juegos?',fewer:'Menos juegos',more:'Más juegos',which:'¿Qué juegos?',surprise:'Sorpréndenos',mine:'Yo elijo',
 crowd:'Hay {n} teléfonos en la sala, así que solo ves juegos para {n} personas.',crowd1:'Hay 1 teléfono en la sala. Un torneo necesita al menos 2.',crowd0:'Todavía no hay teléfonos. Que se unan todos primero para que la tele ofrezca juegos para su grupo.',
 lineup:'Los juegos de esta noche',swap:'Cambiar',reroll:'Mezclar todos',pickhelp:'Toca los juegos en el orden en que quieren jugarlos. Toca otra vez para quitar uno.',picked:'{n} elegidos',nopick:'Todavía no hay ninguno.',
 double:'El último juego vale doble',points:'Puntos por juego: el 1.er lugar gana 5, el 2.º gana 3, el 3.º gana 2 y los demás que jueguen ganan 1. En el equipo ganador, todos ganan 5.',
 notin:'No se incluyen los juegos en los que toda la sala gana o pierde junta, porque todos tendrían los mismos puntos. Las mesas de casino duran {r} rondas.',pile:'Para una partida rápida, elige "Una ronda" en "Jugar hasta" en la sala del juego.',botwon:'Ganó un jugador de la computadora',poker:'El póker no tiene un final fijo. Toca "Terminar juego" en la tele cuando quieran contar las fichas.',
 start:'Empezar el torneo',need2:'Primero deben unirse al menos 2 teléfonos.',needg:'Elige al menos un juego.',cancel:'Cancelar',close:'Cerrar',
 gof:'Juego {i} de {n}',next:'Sigue',play:'Jugar',swapg:'Cambiar este juego',skip:'Saltarlo',standings:'Posiciones',nostand:'Los puntos aparecen aquí después del primer juego.',pts:'pts',
 misfit:'Este juego es para {a} a {b} personas y hay {n} en la sala.',wonby:'Ganó {p}',tied:'Empate',skipped:'Saltado',dbl:'Puntos dobles',undo:'Deshacer el último resultado',end:'Terminar el torneo',sure:'Toca otra vez para confirmar',
 champ:'¡{p} gana el torneo!',champs:'¡{p} ganan el torneo!',nochamp:'Fin del torneo',again:'Nuevo torneo',done:'Listo',
 barT:'Torneo · juego {i} de {n}',barDone:'Puntos sumados',seen:'Ya se contó para el torneo',goStand:'Ver las posiciones',
 savedBot:'Ganó un jugador de la computadora. Guardado en el marcador.',saved:'Ganó {p}. Guardado en el marcador.',savedTie:'Empate. Guardado en el marcador.',undoS:'Deshacer',undone:'Quitado.',tr:'Ronda {i} de {n}',
 tonight:'Esta noche',all:'Desde siempre',player:'Jugador',wins:'Ganados',played:'Jugados',cups:'Torneos ganados',best:'Su mejor juego',empty:'Todavía no hay juegos terminados. Las victorias aparecen aquí solas después de cada juego.',
 recent:'Juegos recientes',remove:'Quitar',rename:'Corregir nombre',save:'Guardar',mergeh:'Escribe el nombre de otro jugador para juntar a los dos.',clear:'Borrar el marcador',keep:'Llevar un marcador en esta tele',
 priv:'Los nombres y las victorias se guardan solo en este navegador, en esta tele. Nunca se suben a internet. Si borras los datos del navegador o cambias de tele, el marcador empieza de nuevo. Cualquiera que use este navegador puede verlo.',
 cas:'No se cuentan los jugadores de la computadora. Las mesas de casino solo cuentan durante un torneo. La cocina en equipo y el juego de la bomba no tienen un solo ganador, así que no se cuentan.',
 champof:'Torneo',phNext:'Siguiente juego: {g}',phYou:'Tienes {n} puntos',phRank:'Vas en el lugar {r}',phOver:'El torneo terminó'}};
const t=(k,v)=>{let r=TX[lang()][k]||k;if(v)r=r.replace(/\{(\w+)\}/g,(m,x)=>v[x]??m);return r};
const list=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+(lang()==='es'?' y ':' and ')+a[a.length-1];

/* ---------- saved data ---------- */
// tournament: {id,at,i,dbl,games:[{k,name,c,min,max,done?:{skip}|{p:[{id,n,pts,win}],log}}]}
const tour=()=>get('gn-tour',null),saveTour=T=>put('gn-tour',T);
// one entry per finished game: {id,d,g,name?,p:[names],w:[names]}; g '_tour' is a tournament champion
const log=()=>get('gn-log',[]),saveLog=L=>put('gn-log',L.slice(-MAXLOG));
const keeping=()=>raw('gn-keep')!=='0';
const cur=T=>T&&T.games[T.i]||null;
function standings(T){
  const who=[];
  T.games.forEach(g=>g.done&&g.done.p&&g.done.p.forEach(p=>{
    // the same phone, or the same name on another phone (say the first one died)
    let w=who.find(x=>x.ids.includes(p.id))||who.find(x=>fold(x.n)===fold(p.n));
    if(!w)who.push(w={ids:[],n:p.n,pts:0,wins:0});
    if(!w.ids.includes(p.id))w.ids.push(p.id);
    w.n=p.n;w.pts+=p.pts;w.wins+=p.win?1:0}));
  who.sort((a,b)=>b.pts-a.pts||b.wins-a.wins||a.n.localeCompare(b.n));
  who.forEach((w,i)=>{const q=who[i-1];w.rank=q&&q.pts===w.pts&&q.wins===w.wins?q.rank:i+1});
  return who;
}

/* ---------- a game finished (TV, inside a game) ---------- */
// Couch Crew rows arrive best first. Numbers and "#2" style places rank one by one; team rows only have winners and the rest.
function rankRows(rows){
  const val=(r,i)=>typeof r.n==='number'?r.n:typeof r.score==='number'?r.score:/^(Winner|#\d+)$/.test(r.score||'')?-i:null;
  const v=rows.map(val),solo=v.every(x=>x!==null),wins=rows.filter(r=>r.win).length;
  let rank=1;
  return rows.map((r,i)=>{
    if(!solo)rank=r.win?1:wins+1;
    else if(i&&(v[i]!==v[i-1]||!!r.win!==!!rows[i-1].win))rank=i+1;
    return{id:r.id,name:r.name,bot:r.bot,win:!!r.win,rank}});
}
let lastSig='',lastAt=0,counted=false;
function result(d){
  if(!d||!d.g||d.coop)return;
  const all=(d.rows?rankRows(d.rows):d.players||[]).filter(p=>p&&p.name);
  const people=all.filter(p=>!p.bot).sort((a,b)=>a.rank-b.rank);
  if(people.length<2)return;
  const sig=d.g+'|'+people.map(p=>p.name+p.rank).join();
  if(sig===lastSig&&Date.now()-lastAt<4000)return;lastSig=sig;lastAt=Date.now();
  // everyone in first place is a tie, which is nobody's win
  const tie=all.every(p=>p.win||p.rank===1),wins=tie?[]:people.filter(p=>p.win).map(p=>p.name);
  const bot=!tie&&!wins.length;
  const id=uid();
  if(keeping()){const L=log();L.push({id,d:Date.now(),g:d.g,p:people.map(p=>p.name),w:wins,...(bot&&{b:1})});saveLog(L)}
  const T=tour(),g=cur(T);
  if(g&&g.k===d.g){
    const x=T.dbl&&T.i===T.games.length-1?2:1;let rk=0;
    // places among the people playing, so computer players never take points away
    const p=people.map((q,i)=>{if(!i||q.rank!==people[i-1].rank)rk=i+1;return{id:q.id,n:q.name,pts:(PTS[rk-1]||PLAYED)*x,win:!tie&&!!q.win}});
    g.done={p,log:id,...(bot&&{b:1})};T.at=Date.now();const i=T.i++;saveTour(T);counted=true;pill();
    bar(`<b>${esc(t('barT',{i:i+1,n:T.games.length}))}</b><span>${p.map(q=>`<i>${esc(q.n)} <em>+${q.pts}</em></i>`).join('')}</span><a class="go" href="${esc(home())}">${t('goStand')}</a>`,true);
  }else if(T&&g&&T.i>0&&T.games[T.i-1].k===d.g){
    bar(`<b>${t('seen')}</b><a class="go" href="${esc(home())}">${t('goStand')}</a>`,true);
  }else if(keeping()){
    bar(`<span>${esc(bot?t('savedBot'):tie?t('savedTie'):t('saved',{p:list(wins)}))}</span><button type="button" id="gnundo">${t('undoS')}</button>`);
    const u=document.getElementById('gnundo');u.onclick=()=>{saveLog(log().filter(e=>e.id!==id));bar(`<span>${t('undone')}</span>`)};
  }
}
const home=()=>{const a=document.getElementById('gn-back');return a?a.href:'../'};
// casino tables never end, so in a tournament they close after a few rounds
const table={g:'',n:0,net:{}};
function round(d){
  const T=tour(),g=cur(T);if(!g||g.k!==d.g||!d.players||!d.players.length)return;
  if(table.g!==d.g){table.g=d.g;table.n=0;table.net={}}
  table.n++;d.players.forEach(p=>{const q=table.net[p.id]||(table.net[p.id]={...p,net:0});q.net+=p.net||0;q.name=p.name});
  pill();if(table.n<TABLE_ROUNDS)return;
  const a=Object.values(table.net).sort((x,y)=>y.net-x.net);
  if(a.filter(p=>!p.bot).length<2)return; // wait until two people have bet
  let r=0;a.forEach((p,i)=>{if(!i||p.net!==a[i-1].net)r=i+1;p.rank=r;p.win=r===1});
  table.g='';result({g:d.g,players:a});pill();
}
let barEl=null,barT=0;
function bar(html,stay){
  css();clearTimeout(barT);if(!barEl){barEl=document.createElement('div');barEl.id='gnbar';barEl.setAttribute('role','status')}
  barEl.className=stay?'stay':'';barEl.innerHTML=html;document.body.appendChild(barEl);
  if(!stay)barT=setTimeout(()=>barEl.remove(),9000);
}
function pill(){
  const a=document.getElementById('gn-back'),T=tour(),g=cur(T);let p=document.getElementById('gnpill');
  const txt=g&&!counted?t('barT',{i:T.i+1,n:T.games.length})+(table.g===g.k?' · '+t('tr',{i:Math.min(table.n+1,TABLE_ROUNDS),n:TABLE_ROUNDS}):''):'';
  if(!txt||!a||!a.parentNode){if(p)p.remove();return}
  if(!p){css();p=document.createElement('span');p.id='gnpill'}
  if(p.textContent!==txt)p.textContent=txt;// back.js keeps its own buttons right after "All games", so only add the pill when it is missing and never fight over the spot
  if(p.parentNode!==a.parentNode)(document.querySelector("header #gn-lead")||document.getElementById('gn-pz')||a).after(p);
}

/* ---------- styles ---------- */
function css(){
  if(document.getElementById('gncss'))return;const s=document.createElement('style');s.id='gncss';s.textContent=`
#gnbar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:80;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 16px;max-width:min(1200px,94vw);padding:12px 18px;border-radius:16px;background:#11201c;color:#fff;font:600 17px/1.3 Calibri,Carlito,"Segoe UI",system-ui,sans-serif;box-shadow:0 10px 34px rgba(0,0,0,.35);animation:gnup .35s ease-out}
#gnbar.stay{font-size:clamp(17px,1.4vw,24px)}#gnbar span{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:center}#gnbar i{font-style:normal}#gnbar em{font-style:normal;color:#f4c542;font-weight:800}
#gnbar a,#gnbar button{font:700 1em Calibri,Carlito,"Segoe UI",system-ui,sans-serif;min-height:44px;padding:0 18px;border-radius:10px;border:0;background:#fff;color:#11201c;display:inline-grid;place-items:center;text-decoration:none;cursor:pointer}
#gnbar a.go{background:#f4c542}
#gnpill{display:inline-flex;align-items:center;flex:none;min-height:32px;padding:0 12px;border-radius:999px;background:#f4c542;color:#11201c;font:700 15px Calibri,Carlito,"Segoe UI",system-ui,sans-serif;white-space:nowrap}
@keyframes gnup{from{opacity:0;transform:translate(-50%,24px)}}
.gnbtns{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 22px}
@media(max-width:640px){.gnbtns{grid-template-columns:1fr}}
.gnbtns button{display:flex;align-items:center;gap:14px;text-align:left;padding:12px 16px;border-radius:14px;border:1px solid var(--line);background:var(--surface);color:var(--ink);font:16px var(--f-ui);cursor:pointer}
.gnbtns button:hover{border-color:var(--accent)}.gnbtns svg{width:44px;height:44px;flex:none}.gnbtns b{display:block;font:600 21px var(--f-fun)}.gnbtns span span{color:var(--ink-2)}
body.gnlive main#tv h1[data-t],body.gnlive .lead,body.gnlive .how{display:none}
.gnt{background:var(--surface);border:2px solid var(--accent);border-radius:18px;padding:20px 22px;margin:0 0 24px}
.gnt .gnh{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 14px}.gnt h2{font:600 clamp(28px,3vw,44px)/1.1 var(--f-fun);margin:0;color:var(--accent)}.gnt h3{font:600 20px var(--f-fun);margin:0 0 8px}
.gnt .two{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px}@media(max-width:820px){.gnt .two{grid-template-columns:1fr}}
.gnn{border-radius:14px;overflow:hidden;border:2px solid var(--g);background:var(--surface)}.gnn .art{height:120px;display:grid;place-items:center;background:color-mix(in srgb,var(--g) 16%,var(--surface))}.gnn .art svg{height:100px;width:auto}
.gnn .tx{padding:12px 16px 16px;display:grid;gap:8px}.gnn b.nm{font:600 28px/1.1 var(--f-fun)}.gnn p{margin:0;color:var(--ink-2)}.gnn .warn{color:var(--ink);background:color-mix(in srgb,#e8a23a 22%,var(--surface));border-radius:10px;padding:8px 12px;font-weight:700}
.gnrow{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.gnb{font:700 16px var(--f-ui);min-height:44px;padding:0 16px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-grid;place-items:center;text-decoration:none}
.gnb.pri{background:var(--accent);border-color:var(--accent);color:#fff;font-size:19px;min-height:54px;padding:0 26px}.gnb.pri:disabled{opacity:.45;cursor:not-allowed}.gnb.lnk{border:0;background:none;color:var(--ink-2);text-decoration:underline;padding:0 6px;min-height:40px;font-size:15px}.gnb.hot{color:#c0392b}
.gns{list-style:none;margin:0;padding:0;display:grid;gap:7px}.gns li{position:relative;display:flex;align-items:center;gap:10px;min-height:44px;padding:0 14px;border-radius:10px;background:var(--surface-2);overflow:hidden;font-size:19px}
.gns li::before{content:'';position:absolute;inset:0 auto 0 0;width:var(--w);background:color-mix(in srgb,var(--accent) 24%,transparent);animation:gnw .8s ease-out}@keyframes gnw{from{width:0}}
.gns li>*{position:relative}.gns .rk{font:600 20px var(--f-fun);width:1.4em;color:var(--ink-2)}.gns .n{flex:1;font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.gns .p{font:600 21px var(--f-fun)}
.gnl{list-style:none;margin:16px 0 0;padding:0;display:flex;flex-wrap:wrap;gap:8px}.gnl li{border:1px solid var(--line);border-left:5px solid var(--g);border-radius:10px;padding:6px 12px;background:var(--surface);display:grid}.gnl small{color:var(--ink-2)}.gnl li.now{background:color-mix(in srgb,var(--g) 14%,var(--surface));border-color:var(--g)}
.gnc{text-align:center}.gnc h2{font-size:clamp(36px,5vw,72px)}.gnc svg.cup{height:clamp(110px,15vw,190px)}.gnc .gns{max-width:620px;margin:18px auto;text-align:left}.gnc .gnrow{justify-content:center}
#gnd{max-width:min(860px,96vw)}#gnd .bd{padding-top:14px}#gnd .bd p{margin:6px 0}#gnd h3{margin:18px 0 8px}#gnd .mut{color:var(--ink-2);font-size:15px}
.gnseg{display:inline-flex;border:1px solid var(--line);border-radius:12px;overflow:hidden}.gnseg button{font:700 17px var(--f-ui);min-height:48px;padding:0 20px;border:0;background:var(--surface);color:var(--ink);cursor:pointer}.gnseg button[aria-pressed=true]{background:var(--accent);color:#fff}
.gnstep{display:flex;align-items:center;gap:10px}.gnstep output{font:600 40px var(--f-fun);min-width:1.6em;text-align:center}.gnstep .gnb{min-width:52px;min-height:52px;font-size:24px}
.gnpickg{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}.gnpickg button{position:relative;display:grid;gap:2px;text-align:left;padding:9px 40px 9px 12px;border-radius:10px;border:2px solid var(--line);border-left:6px solid var(--g);background:var(--surface);color:var(--ink);font:700 16px var(--f-ui);cursor:pointer}.gnpickg small{font-weight:400;color:var(--ink-2)}.gnpickg button[aria-pressed=true]{border-color:var(--g);background:color-mix(in srgb,var(--g) 14%,var(--surface))}.gnpickg em{position:absolute;right:10px;top:50%;transform:translateY(-50%);width:26px;height:26px;border-radius:50%;background:var(--g);color:#fff;font:700 15px/26px var(--f-ui);text-align:center}
.gno{list-style:none;margin:0;padding:0;display:grid;gap:6px}.gno li{display:flex;align-items:center;gap:12px;border:1px solid var(--line);border-left:6px solid var(--g);border-radius:10px;padding:4px 6px 4px 12px;min-height:50px}.gno b{flex:1}.gno span{color:var(--ink-2);font:600 18px var(--f-fun)}
.gnchk{display:flex;align-items:center;gap:10px;min-height:44px;font-weight:700;cursor:pointer}.gnchk input{width:22px;height:22px;accent-color:var(--accent)}
.gntab{width:100%;border-collapse:collapse;font-size:18px}.gntab th{text-align:left;font-size:14px;color:var(--ink-2);padding:6px 8px}.gntab td{padding:8px;border-top:1px solid var(--line)}.gntab .num{text-align:right;font-variant-numeric:tabular-nums}.gntab td.w{font:600 22px var(--f-fun);color:var(--accent)}.gntab button{padding:0;border:0;background:none;color:var(--ink);font:700 18px var(--f-ui);cursor:pointer;text-decoration:underline dotted;text-underline-offset:4px;min-height:36px}
@media(max-width:560px){.gntab .bst{display:none}}
.gnscroll{overflow-x:auto}
.gnrec{list-style:none;margin:0;padding:0}.gnrec li{display:flex;gap:10px;align-items:center;border-top:1px solid var(--line);min-height:46px}.gnrec li>span{flex:1}.gnrec small{color:var(--ink-2)}
.gnfix{display:flex;gap:8px;flex-wrap:wrap;background:var(--surface-2);border-radius:12px;padding:12px;margin:10px 0}.gnfix input{font:600 18px var(--f-ui);min-height:46px;border-radius:10px;border:1px solid var(--line);background:var(--surface);color:var(--ink);padding:0 12px;flex:1;min-width:140px}.gnfix p{flex-basis:100%}
.gnpriv{background:var(--surface-2);border-radius:12px;padding:12px 14px;font-size:15px;color:var(--ink-2)}
.gncf{position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:70}.gncf i{position:absolute;top:-20px;width:11px;height:18px;border-radius:2px;animation:gnfall linear forwards}@keyframes gnfall{to{transform:translateY(110vh) rotate(720deg)}}
#gnph{max-width:460px;margin:0 auto;padding:0 clamp(18px,3vw,40px) 30px}#gnph:empty{display:none}#gnph .gnt{margin:0;padding:16px}#gnph .gnt h2{font-size:26px}#gnph .gns li.me{outline:2px solid var(--accent)}#gnph .gns{margin-top:12px}#gnph p{margin:4px 0}
@media(prefers-reduced-motion:reduce){#gnbar,.gns li::before{animation:none}.gncf{display:none}}`;
  document.head.appendChild(s);
}

const inMenu=typeof GAMES!=='undefined'&&Array.isArray(GAMES)&&!!document.getElementById('grid');
if(!inMenu){
  addEventListener('gn-result',e=>result(e.detail));
  addEventListener('gn-round',e=>round(e.detail));
  pill();const watch=()=>new MutationObserver(pill).observe(document.body,{childList:true,subtree:true}); // headers get redrawn
  document.body?watch():addEventListener('DOMContentLoaded',watch);
  window.GNNight={standings,tour};
  return;
}

/* ====================================================== MENU ====================================================== */
css();
const key=g=>{const m=/^casino-night\/\?game=(\w+)/.exec(g.href);if(m)return'casino-'+m[1];const q=/[?&]game=(\w+)/.exec(g.href);return q?q[1]:g.how};
const COOP=['pots-panic','bomb'],SLOW=['poker-night'];
const byKey=k=>GAMES.find(g=>key(g)===k);
const nameOf=e=>e.g==='_tour'?t('champof'):(byKey(e.g)||{}).name||e.g;
const CUP=`<svg class="cup" viewBox="0 0 64 64" aria-hidden="true"><path d="M14 12H5c0 13 5 18 13 19M50 12h9c0 13-5 18-13 19" fill="none" stroke="#d9a51f" stroke-width="5" stroke-linecap="round"/><path d="M13 6h38v16c0 13-8 21-19 21S13 35 13 22z" fill="#f4c542"/><path d="M20 10v13c0 6 2 10 5 13" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/><rect x="28" y="42" width="8" height="8" fill="#d9a51f"/><rect x="18" y="50" width="28" height="9" rx="3" fill="#0e6e62"/></svg>`;
const BRD=`<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="5" y="8" width="54" height="48" rx="8" fill="#0e6e62"/><rect x="13" y="34" width="10" height="14" rx="2" fill="#fff"/><rect x="27" y="18" width="10" height="30" rx="2" fill="#f4c542"/><rect x="41" y="27" width="10" height="21" rx="2" fill="#fff"/></svg>`;

if(PHONE){
  const box=document.createElement('div');box.id='gnph';document.getElementById('ph').after(box);let last='';
  window.GNNight={phone(b){
    const s=JSON.stringify([b||0,lang(),leaving]);if(s===last)return;last=s;
    if(!b||!Array.isArray(b.s)||leaving){box.innerHTML='';return}
    const me=fold(myName()),mine=b.s.find(x=>fold(x[0])===me);
    box.innerHTML=`<div class="gnt"><h2>${t('tour')}</h2><p>${b.over?t('phOver'):esc(t('gof',{i:b.i,n:b.n}))+' · '+esc(t('phNext',{g:b.g}))}</p>
      ${mine?`<p><b>${t('phYou',{n:+mine[1]||0})}. ${t('phRank',{r:+mine[2]||0})}.</b></p>`:''}${rows(b.s.map(x=>({n:x[0],pts:+x[1]||0,rank:+x[2]||0})),me)}</div>`}};
  return;
}
function rows(S,me){const top=Math.max(1,...S.map(x=>x.pts));
  return`<ol class="gns">${S.map(x=>`<li style="--w:${x.pts/top*100}%" class="${me&&fold(x.n)===me?'me':''}"><span class="rk">${x.rank}</span><span class="n">${esc(x.n)}</span><span class="p">${x.pts} ${t('pts')}</span></li>`).join('')}</ol>`}

window.GNNight={brief(){const T=tour();if(!T)return undefined;const g=cur(T);
  return{i:Math.min(T.i+1,T.games.length),n:T.games.length,g:g?g.name:'',over:!g,s:standings(T).slice(0,12).map(x=>[x.n,x.pts,x.rank])}},standings,rankRows,tour};

const count=()=>Object.keys(people).length;
const fits=(g,n)=>!n||(g.min<=n&&n<=g.max);
const slot=g=>({k:key(g),name:g.name,c:g.c,min:g.min,max:g.max});
const pool=n=>GAMES.filter(g=>!COOP.includes(key(g))&&g.max>1&&fits(g,n));
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
// random games, but not two of the same kind of casino table in one night
function draw(n,howmany,keep=[]){
  const out=[...keep];let cas=out.filter(k=>k.startsWith('casino-')).length;
  for(const g of mix(pool(n))){if(out.length>=howmany)break;const k=key(g);if(out.includes(k)||SLOW.includes(k))continue;
    if(k.startsWith('casino-')){if(cas)continue;cas++}out.push(k)}
  return out;
}
const sec=document.createElement('section');sec.id='gnight';document.querySelector('#tv .gsearch').before(sec);
const dlg=document.createElement('dialog');dlg.id='gnd';dlg.setAttribute('aria-labelledby','gndt');
dlg.innerHTML='<div class="hd" style="background:#0e6e62"><h2 id="gndt"></h2><button type="button" id="gndx"></button></div><div class="bd" id="gndb"></div>';document.body.appendChild(dlg);
const $id=x=>document.getElementById(x);
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>{view=null});$id('gndx').onclick=()=>dlg.close();
let view=null,fix='',scope='tonight',lastN=-1;
// a second tap within 3 seconds confirms
function arm(b,f){let at=0;const txt=b.textContent;b.onclick=()=>{if(Date.now()-at<3000){f();return}at=Date.now();b.textContent=t('sure');b.classList.add('hot');setTimeout(()=>{if(b.isConnected&&Date.now()-at>=3000){b.textContent=txt;b.classList.remove('hot')}},3050)}}
function show(title,v){view=v;$id('gndt').textContent=title;$id('gndx').textContent=t('close');if(!dlg.open)dlg.showModal();dlg.querySelector('.bd').scrollTop=0}

/* ----- set up ----- */
const S={mode:'surprise',n:3,list:[],dbl:false};
function setup(){S.list=draw(count(),S.n);show(t('setup'),'setup');drawSetup()}
function drawSetup(){
  const n=count(),av=pool(n),cap=Math.max(1,draw(n,99).length);
  S.list=S.list.filter(k=>av.some(g=>key(g)===k));
  if(S.mode==='surprise'){S.n=Math.min(S.n,cap);if(S.list.length>S.n)S.list.length=S.n;S.list=draw(n,S.n,S.list)}
  const ready=n>=2&&S.list.length>0,bd=$id('gndb'),top=bd.scrollTop;
  bd.innerHTML=`<p class="gnpriv">${n>1?t('crowd',{n}):n?t('crowd1'):t('crowd0')}</p>
   <h3>${t('which')}</h3><div class="gnseg"><button type="button" data-m="surprise" aria-pressed="${S.mode==='surprise'}">${t('surprise')}</button><button type="button" data-m="mine" aria-pressed="${S.mode==='mine'}">${t('mine')}</button></div>
   ${S.mode==='surprise'?`<h3>${t('howmany')}</h3><div class="gnstep"><button type="button" class="gnb" id="gnm" aria-label="${t('fewer')}" ${S.n<=1?'disabled':''}>−</button><output>${S.n}</output><button type="button" class="gnb" id="gnp" aria-label="${t('more')}" ${S.n>=cap?'disabled':''}>+</button></div>
     <h3>${t('lineup')}</h3><ol class="gno">${S.list.map((k,i)=>{const g=byKey(k);return`<li style="--g:${g.c}"><span>${i+1}</span><b>${esc(g.name)}</b><button type="button" class="gnb" data-sw="${i}" aria-label="${t('swap')} ${esc(g.name)}">${t('swap')}</button></li>`}).join('')}</ol>
     <button type="button" class="gnb lnk" id="gnr">${t('reroll')}</button>`
   :`<h3>${S.list.length?t('picked',{n:S.list.length}):t('nopick')}</h3><p class="mut">${t('pickhelp')}</p><div class="gnpickg">${av.map(g=>{const k=key(g),i=S.list.indexOf(k);return`<button type="button" data-k="${k}" aria-pressed="${i>=0}" style="--g:${g.c}">${esc(g.name)}<small>${g.min}–${g.max} ${tx('players')}</small>${i>=0?`<em>${i+1}</em>`:''}</button>`}).join('')}</div>
     ${S.list.some(k=>SLOW.includes(k))?`<p class="mut">${t('poker')}</p>`:''}`}
   <label class="gnchk"><input type="checkbox" id="gndbl" ${S.dbl?'checked':''}> ${t('double')}</label>
   <p class="mut">${t('points')}</p><p class="mut">${t('notin',{r:TABLE_ROUNDS})}</p>
   <div class="gnrow" style="margin-top:14px"><button type="button" class="gnb pri" id="gngo" ${ready?'':'disabled'}>${t('start')}</button>${ready?'':`<span class="mut">${t(n<2?'need2':'needg')}</span>`}</div>`;
  bd.scrollTop=top;
  bd.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.mode=b.dataset.m;S.list=[];drawSetup()});
  bd.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,i=S.list.indexOf(k);i<0?S.list.push(k):S.list.splice(i,1);drawSetup();const f=bd.querySelector(`[data-k="${k}"]`);if(f)f.focus()});
  bd.querySelectorAll('[data-sw]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sw,o=other(n,S.list);if(o)S.list[i]=o;drawSetup()});
  const on=(id,f)=>{const b=$id(id);if(b)b.onclick=f};
  on('gnm',()=>{S.n--;S.list.length=Math.min(S.list.length,S.n);drawSetup()});on('gnp',()=>{S.n++;drawSetup()});
  on('gnr',()=>{S.list=[];drawSetup()});$id('gndbl').onchange=e=>{S.dbl=e.target.checked};
  on('gngo',()=>{saveTour({id:uid(),at:Date.now(),i:0,dbl:S.dbl,games:S.list.map(k=>slot(byKey(k)))});dlg.close();draw_();sec.scrollIntoView({block:'nearest'})});
}
function other(n,used){const c=mix(pool(n)).map(key).filter(k=>!used.includes(k)&&!SLOW.includes(k)&&!(k.startsWith('casino-')&&used.some(u=>u.startsWith('casino-'))));return c[0]}

/* ----- the menu section ----- */
function draw_(){
  const T=tour();document.body.classList.toggle('gnlive',!!T);
  if(!T){sec.innerHTML=`<div class="gnbtns"><button type="button" id="gnt1">${CUP}<span><b>${t('tour')}</b><span>${t('tourd')}</span></span></button><button type="button" id="gnb1">${BRD}<span><b>${t('board')}</b><span>${t('boardd')}</span></span></button></div>`;
    $id('gnt1').onclick=setup;$id('gnb1').onclick=board;return}
  const g=cur(T),st=standings(T),n=count();
  if(!g){champion(T,st);return}
  const G=byKey(g.k),x2=T.dbl&&T.i===T.games.length-1,bad=n>0&&!fits(g,n);
  sec.innerHTML=`<div class="gnt"><div class="gnh"><h2>${t('tour')}</h2><b style="font-size:20px">${t('gof',{i:T.i+1,n:T.games.length})}</b></div><div class="two">
    <div><h3>${t('next')}</h3><div class="gnn" style="--g:${g.c}"><div class="art">${G?G.art:''}</div><div class="tx"><b class="nm">${esc(g.name)}</b>${x2?`<p><b>${t('dbl')}</b></p>`:''}<p>${G?esc(G.tag[lang()]):''}</p>${SLOW.includes(g.k)?`<p>${t('poker')}</p>`:''}${g.k==='paint-pile'?`<p>${t('pile')}</p>`:''}
      ${bad?`<p class="warn">${t('misfit',{a:g.min,b:g.max,n})}</p>`:''}
      <div class="gnrow">${G?`<a class="gnb pri" id="gnplay" href="${esc(gameHref(G))}">${t('play')}</a>`:''}<button type="button" class="gnb" id="gnswap">${t('swapg')}</button><button type="button" class="gnb" id="gnskip">${t('skip')}</button></div></div></div></div>
    <div><h3>${t('standings')}</h3>${st.length?rows(st):`<p class="muted">${t('nostand')}</p>`}</div></div>
    <ol class="gnl">${T.games.map((q,i)=>`<li style="--g:${q.c}" class="${i===T.i?'now':''}"><b>${i+1}. ${esc(q.name)}</b><small>${esc(doneText(q))}</small></li>`).join('')}</ol>
    <div class="gnrow" style="margin-top:12px">${T.games.some(q=>q.done)?`<button type="button" class="gnb lnk" id="gnundo2">${t('undo')}</button>`:''}<button type="button" class="gnb lnk" id="gnb1">${t('board')}</button><button type="button" class="gnb lnk" id="gnend">${t('end')}</button></div></div>`;
  $id('gnb1').onclick=board;
  $id('gnswap').onclick=()=>{const k=other(n,T.games.map(q=>q.k));if(k){T.games[T.i]=slot(byKey(k));saveTour(T);draw_()}};
  $id('gnskip').onclick=()=>{g.done={skip:1};T.i++;saveTour(T);draw_()};
  wireUndo(T);arm($id('gnend'),()=>{saveTour(null);draw_()});
}
const doneText=q=>{if(!q.done)return'';if(q.done.skip)return t('skipped');const w=q.done.p.filter(p=>p.win).map(p=>p.n);return w.length?t('wonby',{p:list(w)}):t(q.done.b?'botwon':'tied')};
function wireUndo(T){const u=$id('gnundo2');if(u)arm(u,()=>{T.i--;const d=T.games[T.i].done;delete T.games[T.i].done;const gone=[d&&d.log,T.cup];delete T.cup;saveTour(T);saveLog(log().filter(e=>!gone.includes(e.id)));draw_()})}
function champion(T,st){
  const w=st.filter(x=>x.rank===1&&x.pts>0).map(x=>x.n);
  if(w.length&&!T.cup){T.cup=uid();saveTour(T);confetti();
    if(keeping()){const L=log();L.push({id:T.cup,d:Date.now(),g:'_tour',p:st.map(x=>x.n),w});saveLog(L)}}
  sec.innerHTML=`<div class="gnt gnc">${CUP}<h2>${w.length?esc(t(w.length>1?'champs':'champ',{p:list(w)})):t('nochamp')}</h2>${st.length?rows(st):''}
    <ol class="gnl" style="justify-content:center">${T.games.map((q,i)=>`<li style="--g:${q.c};text-align:left"><b>${i+1}. ${esc(q.name)}</b><small>${esc(doneText(q))}</small></li>`).join('')}</ol>
    <div class="gnrow" style="margin-top:18px"><button type="button" class="gnb pri" id="gnag">${t('again')}</button><button type="button" class="gnb" id="gnb1">${t('board')}</button><button type="button" class="gnb" id="gnok">${t('done')}</button><button type="button" class="gnb lnk" id="gnundo2">${t('undo')}</button></div></div>`;
  $id('gnag').onclick=()=>{saveTour(null);draw_();setup()};$id('gnb1').onclick=board;$id('gnok').onclick=()=>{saveTour(null);draw_()};wireUndo(T);
}
function confetti(){const d=document.createElement('div');d.className='gncf';d.setAttribute('aria-hidden','true');const C=['#f4c542','#e85d4a','#3fb3a2','#7b4bc4','#2f7fd8'];
  d.innerHTML=Array.from({length:70},(_,i)=>`<i style="left:${Math.random()*100}%;background:${C[i%5]};animation-duration:${2.6+Math.random()*2.6}s;animation-delay:${Math.random()*1.2}s"></i>`).join('');document.body.appendChild(d);setTimeout(()=>d.remove(),7000)}

/* ----- scoreboard ----- */
function tally(L){
  const m=new Map();const at=n=>{const k=fold(n);let r=m.get(k);if(!r)m.set(k,r={n,w:0,g:0,c:0,by:{}});r.n=n;return r};
  L.forEach(e=>{e.p.forEach(n=>{const r=at(n);if(e.g!=='_tour')r.g++});e.w.forEach(n=>{const r=at(n);if(e.g==='_tour')r.c++;else{r.w++;r.by[e.g]=(r.by[e.g]||0)+1}})});
  return[...m.values()].map(r=>({...r,best:Object.entries(r.by).sort((a,b)=>b[1]-a[1])[0]})).sort((a,b)=>b.w-a.w||b.c-a.c||a.g-b.g||a.n.localeCompare(b.n));
}
function board(){fix='';scope=log().some(e=>Date.now()-e.d<NIGHT_MS)?'tonight':'all';show(t('board'),'board');drawBoard()}
function drawBoard(){
  const L=log(),since=scope==='tonight'?L.filter(e=>Date.now()-e.d<NIGHT_MS):L,R=tally(since),bd=$id('gndb');
  const when=d=>new Date(d).toLocaleDateString(lang()==='es'?'es':'en',{month:'short',day:'numeric'});
  bd.innerHTML=`<div class="gnseg"><button type="button" data-s="tonight" aria-pressed="${scope==='tonight'}">${t('tonight')}</button><button type="button" data-s="all" aria-pressed="${scope==='all'}">${t('all')}</button></div>
   ${R.length?`<div class="gnscroll"><table class="gntab"><tr><th>${t('player')}</th><th class="num">${t('wins')}</th><th class="num">${t('played')}</th><th class="num">${t('cups')}</th><th class="bst">${t('best')}</th></tr>${R.map(r=>`<tr><td><button type="button" data-n="${esc(r.n)}" title="${t('rename')}">${esc(r.n)}</button></td><td class="num w">${r.w}</td><td class="num">${r.g}</td><td class="num">${r.c?'🏆 '+r.c:'–'}</td><td class="bst">${r.best?esc(nameOf({g:r.best[0]})):'–'}</td></tr>`).join('')}</table></div>`:`<p>${t('empty')}</p>`}
   ${fix?`<form class="gnfix" id="gnfx"><p><b>${t('rename')}: ${esc(fix)}</b><br><span class="mut">${t('mergeh')}</span></p><input id="gnfi" maxlength="16" value="${esc(fix)}" aria-label="${t('rename')}"><button class="gnb">${t('save')}</button><button type="button" class="gnb" id="gnfc">${t('cancel')}</button></form>`:''}
   ${since.length?`<h3>${t('recent')}</h3><ul class="gnrec">${since.slice(-12).reverse().map(e=>`<li><span><b>${esc(nameOf(e))}</b> · ${esc(e.w.length?t('wonby',{p:list(e.w)}):t(e.b?'botwon':'tied'))} <small>${when(e.d)}</small></span><button type="button" class="gnb lnk" data-x="${e.id}">${t('remove')}</button></li>`).join('')}</ul>`:''}
   <label class="gnchk" style="margin-top:14px"><input type="checkbox" id="gnk" ${keeping()?'checked':''}> ${t('keep')}</label>
   <p class="gnpriv">${t('priv')}</p><p class="mut">${t('cas')}</p>${L.length?`<button type="button" class="gnb lnk" id="gnclr">${t('clear')}</button>`:''}`;
  bd.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{scope=b.dataset.s;drawBoard()});
  bd.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{fix=b.dataset.n;drawBoard();const i=$id('gnfi');i.focus();i.select()});
  bd.querySelectorAll('[data-x]').forEach(b=>arm(b,()=>{saveLog(log().filter(e=>e.id!==b.dataset.x));drawBoard()}));
  $id('gnk').onchange=e=>{try{localStorage.setItem('gn-keep',e.target.checked?'1':'0')}catch(x){}};
  const c=$id('gnclr');if(c)arm(c,()=>{put('gn-log',null);drawBoard()});
  const f=$id('gnfx');if(f){$id('gnfc').onclick=()=>{fix='';drawBoard()};f.onsubmit=e=>{e.preventDefault();const v=$id('gnfi').value.trim().slice(0,16);if(v)renameAll(fix,v);fix='';drawBoard();draw_()}}
}
function renameAll(a,b){
  const A=fold(a),sw=l=>{const o=[];l.map(n=>fold(n)===A||fold(n)===fold(b)?b:n).forEach(n=>{if(!o.includes(n))o.push(n)});return o};
  saveLog(log().map(e=>({...e,p:sw(e.p),w:sw(e.w)})));
  const T=tour();if(T){T.games.forEach(g=>g.done&&g.done.p&&g.done.p.forEach(p=>{if(fold(p.n)===A)p.n=b}));saveTour(T)}
}

draw_();
$id('lang').addEventListener('change',()=>{draw_();if(view==='setup'){show(t('setup'),view);drawSetup()}else if(view==='board'){show(t('board'),view);drawBoard()}});
setInterval(()=>{const n=count();if(n===lastN)return;lastN=n;if(view==='setup')drawSetup();if(cur(tour()))draw_()},1000);
addEventListener('pageshow',e=>{if(e.persisted)draw_()});
})();
