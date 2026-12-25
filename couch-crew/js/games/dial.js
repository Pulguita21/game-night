/* Same Page: one player secretly sees where a target sits on a scale (like Cold to Hot)
   and gives a clue. Their team turns the dial to where they think it is. Both languages everywhere. */
(()=>{
const W=(en,es)=>[en,es];
const CARDS=[
 [W('Cold','Frío'),W('Hot','Caliente')],[W('Useless','Inútil'),W('Useful','Útil')],[W('Easy to spell','Fácil de escribir'),W('Hard to spell','Difícil de escribir')],
 [W('Bad pizza topping','Mal ingrediente de pizza'),W('Great pizza topping','Gran ingrediente de pizza')],[W('Quiet','Silencioso'),W('Loud','Ruidoso')],
 [W('Cheap','Barato'),W('Expensive','Caro')],[W('Boring job','Trabajo aburrido'),W('Exciting job','Trabajo emocionante')],[W('Tiny','Diminuto'),W('Huge','Enorme')],
 [W('Healthy food','Comida sana'),W('Junk food','Comida chatarra')],[W('Underrated','Subestimado'),W('Overrated','Sobrevalorado')],
 [W('Ugly animal','Animal feo'),W('Cute animal','Animal bonito')],[W('Easy to do','Fácil de hacer'),W('Hard to do','Difícil de hacer')],
 [W('Normal pet','Mascota normal'),W('Weird pet','Mascota rara')],[W('Bad movie','Mala película'),W('Great movie','Gran película')],
 [W('Smells bad','Huele mal'),W('Smells good','Huele bien')],[W('Soft','Suave'),W('Hard','Duro')],[W('Slow','Lento'),W('Fast','Rápido')],
 [W('For kids','Para niños'),W('For adults','Para adultos')],[W('Old fashioned','Anticuado'),W('Modern','Moderno')],
 [W('Safe','Seguro'),W('Dangerous','Peligroso')],[W('Sad song','Canción triste'),W('Happy song','Canción alegre')],
 [W('Mild','Suave'),W('Spicy','Picante')],[W('Bad gift','Mal regalo'),W('Great gift','Gran regalo')],[W('Rare','Raro'),W('Common','Común')],
 [W('Fake','Falso'),W('Real','Real')],[W('Light','Ligero'),W('Heavy','Pesado')],[W('Unhealthy habit','Hábito dañino'),W('Healthy habit','Hábito sano')],
 [W('Bad superpower','Mal superpoder'),W('Great superpower','Gran superpoder')],[W('Easy sport','Deporte fácil'),W('Hard sport','Deporte difícil')],
 [W('Dry','Seco'),W('Wet','Mojado')],[W('Short-lived','Dura poco'),W('Lasts forever','Dura para siempre')],[W('Calm','Tranquilo'),W('Scary','Aterrador')],
 [W('Breakfast food','Comida de desayuno'),W('Dinner food','Comida de cena')],[W('Unknown','Desconocido'),W('Famous','Famoso')],
 [W('Bad smell in a car','Mal olor en el carro'),W('Nice smell in a car','Buen olor en el carro')],[W('Hated chore','Quehacer odiado'),W('Fun chore','Quehacer divertido')],
 [W('Sweet','Dulce'),W('Salty','Salado')],[W('Lazy','Flojo'),W('Hard working','Trabajador')],[W('Ugly shoes','Zapatos feos'),W('Nice shoes','Zapatos bonitos')],
 [W('Bad place for a date','Mal lugar para una cita'),W('Great place for a date','Gran lugar para una cita')],
];
const TEAMS={a:{n:'Coral',c:'#e8735a',e:'🪸'},b:{n:'Teal',c:'#14a3a3',e:'🌊'}};
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M12 76a48 48 0 0 1 96 0z" fill="#e3f3f3" stroke="#14a3a3" stroke-width="4"/><path d="M60 76L74 31.5A48 48 0 0 1 86 36z" fill="#f4c542"/><path d="M60 76L80 34A48 48 0 0 1 82 35z" fill="#e8735a"/><path d="M60 76L36 38" stroke="#1d2b3a" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="76" r="7" fill="#1d2b3a"/><text x="16" y="88" font-family="Fredoka,sans-serif" font-size="10" font-weight="700" fill="#2f7fd8">COLD</text><text x="84" y="88" font-family="Fredoka,sans-serif" font-size="10" font-weight="700" fill="#e85d4a">HOT</text></svg>`;
// the dial: 0 = left end, 100 = right end; draws the scoring zones when target is given
function dialSVG(o){
  const R=100,cx=120,cy=118,pt=(v,r)=>{const a=Math.PI*(1-v/100);return[cx+r*Math.cos(a),cy-r*Math.sin(a)]};
  const wedge=(a,b,c)=>{a=Math.max(0,a);b=Math.min(100,b);if(b<=a)return'';const[x1,y1]=pt(a,R),[x2,y2]=pt(b,R);return`<path d="M${cx} ${cy}L${x1.toFixed(1)} ${y1.toFixed(1)}A${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}z" fill="${c}"/>`};
  let z='';if(o.target!=null){const T=o.target;z=wedge(T-12,T+12,'#f4c542')+wedge(T-7.5,T+7.5,'#f08c00')+wedge(T-3,T+3,'#e8735a')}
  const needle=v=>{const[x,y]=pt(v,R-8);return`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${o.nc||'#1d2b3a'}" stroke-width="6" stroke-linecap="round"/>`};
  return`<svg class="dsvg" viewBox="0 0 240 128"><path d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${cx+R} ${cy}z" fill="${o.cover?'#2b3a4a':'#eef6f6'}" stroke="#14a3a3" stroke-width="3"/>${z}${o.cover?'':''}${o.needle!=null?needle(o.needle):''}${(o.needles||[]).map(n=>{const[x,y]=pt(n.v,R-8);return`<path d="M${cx} ${cy}L${x.toFixed(1)} ${y.toFixed(1)}" stroke="${n.c}" stroke-width="6" stroke-linecap="round"/>`}).join('')}<circle cx="${cx}" cy="${cy}" r="8" fill="#1d2b3a"/></svg>`;
}

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const goal=+set.goal||15;
  // 2 or 3 players: everyone is one team playing for a shared best score. 4+: two teams, and BOTH play every round.
  const COOP=roster.length<=3,ROUNDS=8,BK='cc-dial-best-'+roster.length;
  const deck=shuffle(CARDS);let di=0;
  const TM=COOP?['a']:['a','b'];
  const G={team:{a:[],b:[]},score:{a:0,b:0},idx:{a:0,b:0},T:{},phase:'clue',card:null,target:50,round:0,show:0,seq:0,hold:0,after:null};
  if(set.tm&&!COOP)roster.forEach(id=>G.team[set.tm[id]==='b'?'b':'a'].push(id));else shuffle(roster).forEach((id,i)=>G.team[COOP||i%2===0?'a':'b'].push(id));
  const teamOf=id=>G.team.a.includes(id)?'a':'b';
  const isBot=id=>P(id)&&P(id).bot;
  const ptsFor=d=>d<=3?4:d<=7.5?3:d<=12?2:d<=18?1:0;
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function pickPsy(x){const tm=G.team[x];let id,tries=0;do{id=tm[G.idx[x]%tm.length];G.idx[x]++;tries++}while(isBot(id)&&tries<=tm.length);return id}
  function startRound(){
    G.round++;G.card=deck[(di++)%deck.length];G.target=6+Math.floor(Math.random()*89);G.show=0;
    TM.forEach(x=>G.T[x]={psy:pickPsy(x),clue:'',pos:{},lock:null,pts:null});
    G.phase='clue';G.seq++;ctx.timer(+set.ctime||75);SND.whoosh();
  }
  const guessers=x=>G.team[x].filter(id=>id!==G.T[x].psy);
  const avg=x=>{const g=guessers(x),v=Object.entries(G.T[x].pos).filter(([id])=>g.includes(id)).map(([,v])=>v);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):50};
  function maybeGuess(){if(G.phase==='clue'&&TM.every(x=>G.T[x].clue)){G.phase='guess';G.seq++;ctx.timer(+set.gtime||60);SND.pop()}}
  function lockIn(x){const T=G.T[x];if(G.phase!=='guess'||T.lock!=null)return;T.lock=avg(x);SND.pop();
    // a team with only bots guessing locks when its bots are done; reveal once every team has locked
    if(TM.every(y=>G.T[y].lock!=null))reveal()}
  function reveal(){
    G.phase='reveal';ctx.stop();G.seq++;
    TM.forEach(x=>{const T=G.T[x];if(T.lock==null)T.lock=avg(x);T.pts=ptsFor(Math.abs(T.lock-G.target))});
    const step=()=>{G.show++;const x=TM[G.show-1];if(x){G.score[x]+=G.T[x].pts;SND[G.T[x].pts>=3?'fanfare':G.T[x].pts?'ding':'buzz']()}G.seq++;
      if(G.show<TM.length)later(4500,step);else later(6000,afterRound)};
    later(1800,step);
  }
  function afterRound(){
    if(COOP){if(G.round>=ROUNDS)return finish();return startRound()}
    if(TM.some(x=>G.score[x]>=goal)&&G.score.a!==G.score.b)return finish();
    startRound();
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    if(COOP){const sc=G.score.a,best=+(store.get(BK)||0),nb=sc>best;if(nb)store.set(BK,sc);
      const rate=sc>=24?'Mind readers!':sc>=16?'Totally on the same page!':sc>=8?'Getting there!':'Keep practicing!';
      setTimeout(()=>ctx.over({title:'{n} points together!',v:{n:sc},sub:t(rate)+' '+(nb?t('New best score!'):t('Best so far: {n}',{n:best})),rows:G.team.a.map(id=>({id,score:sc+' / '+ROUNDS*4,win:true}))}),1500);return}
    const w=G.score.a>G.score.b?'a':'b';
    const rows=[...G.team.a,...G.team.b].map(id=>({id,score:t('Team {t}',{t:t(TEAMS[teamOf(id)].n)}),win:teamOf(id)===w})).sort((x,y)=>y.win-x.win);
    setTimeout(()=>ctx.over({title:'Team {t} wins!',v:{t:t(TEAMS[w].n)},sub:t('{a} to {b}',{a:Math.max(G.score.a,G.score.b),b:Math.min(G.score.a,G.score.b)}),rows}),1500);
  }
  const ends=c=>`<div class="dends"><span>◀ ${esc(c[0][0])}<small>${esc(c[0][1])}</small></span><span>${esc(c[1][0])} ▶<small>${esc(c[1][1])}</small></span></div>`;
  return{
    start(){startRound()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const status=x=>{const T=G.T[x];if(G.phase==='clue')return T.clue?t('Clue ready ✓'):t('{p} is writing a clue…',{p:esc(name(T.psy))});
        if(G.phase==='guess')return T.lock!=null?t('Locked in ✓'):t('Turning the dial…');return''};
      const team=x=>`<div class="hteam on" style="--tc:${TEAMS[x].c}"><div class="hthead">${COOP?'🤝 '+t('Playing together'):TEAMS[x].e+' '+t('Team {t}',{t:t(TEAMS[x].n)})}<b>${G.score[x]}</b></div>
        <div class="chips" style="justify-content:center">${G.team[x].map(id=>ctx.chip(P(id),G.T[x]&&id===G.T[x].psy?'turn':'',G.T[x]&&id===G.T[x].psy?' 🔮':'')).join('')}</div>
        ${G.phase==='clue'||G.phase==='guess'?`<div class="dstat">${status(x)}</div>`:''}
        ${COOP?`<small style="display:block;text-align:center;margin-top:8px;opacity:.75">${t('Best so far: {n}',{n:+(store.get(BK)||0)})}</small>`:''}</div>`;
      let center='';
      if(G.phase==='clue'||G.phase==='guess'){
        center=`<div class="dwrap">${dialSVG({cover:true})}${ends(G.card)}</div><div class="banner" style="background:#1d2b3a;border-color:transparent;color:#fff">${G.phase==='clue'?
          t(COOP?'The 🔮 player sees the secret spot and writes a word or phrase…':'Each team\'s 🔮 player sees the same secret spot and writes a word or phrase…'):
          t(COOP?'Move the dial on your phones, then lock it in!':'Teams: move the dial on your phones and lock it in. Answers are hidden until everyone locks.')}</div>`;
      }else if(G.phase==='reveal'||G.phase==='end'){
        const shown=TM.slice(0,G.show);const cur=TM[G.show-1];
        const needles=shown.map(x=>({v:G.T[x].lock,c:TEAMS[x].c}));
        center=`<div class="dwrap">${dialSVG({target:G.show?G.target:null,needles})}${ends(G.card)}</div>
          <div class="drev">${TM.map((x,i)=>{const T=G.T[x];const on=i<G.show;return`<div class="drow ${on?'pop':''}" style="--tc:${TEAMS[x].c};opacity:${on?1:.35}">
            <b>${COOP?'🤝':TEAMS[x].e} “${esc(T.clue||'…')}”</b><small>${t('Clue from {p}',{p:esc(name(T.psy))})}</small>
            <span class="dpts">${on?(T.pts?'+'+T.pts:t('Missed!')):'?'}</span></div>`}).join('')}</div>
          ${!G.show?`<div class="banner">${t('Everyone locked in! Revealing…')}</div>`:''}`;
      }
      return`<div class="topline"><span class="pill">${COOP?t('Turn {n} of {m}',{n:G.round,m:ROUNDS}):t('Round {n}',{n:G.round})+' · '+t('First to {n} points',{n:goal})}</span><span class="sp"></span>${G.phase==='clue'||G.phase==='guess'?ctx.clock():''}</div>
        <div class="hlay ${COOP?'coop':''}">${team('a')}<div class="hcenter">${center}</div>${COOP?'':team('b')}</div>`;
    },
    timeout(){
      if(G.phase==='clue'){TM.forEach(x=>{if(!G.T[x].clue)G.T[x].clue='…'});maybeGuess()}
      else if(G.phase==='guess')reveal();
      ctx.draw();ctx.push()},
    msg(p,d){
      const id=p.id,x=teamOf(id),T=G.T[x];if(!T)return;
      if(d.a==='clue'&&G.phase==='clue'&&id===T.psy&&!T.clue){const c=String(d.txt||'').trim().slice(0,40);if(!c)return;T.clue=c;SND.pop();G.seq++;maybeGuess()}
      else if(d.a==='pos'&&G.phase==='guess'&&id!==T.psy&&T.lock==null){T.pos[id]=Math.max(0,Math.min(100,+d.v||0));return}
      else if(d.a==='lock'&&G.phase==='guess'&&id!==T.psy&&T.lock==null){if(d.v!=null)T.pos[id]=Math.max(0,Math.min(100,+d.v));lockIn(x)}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,x=teamOf(me),T=G.T[x]||{};const i=TM.indexOf(x);
      const base={coop:COOP,round:G.round,rounds:ROUNDS,team:x,sa:G.score.a,sb:G.score.b,card:G.card,clue:T.clue,psy:T.psy===me,pname:name(T.psy),bk:G.seq,
        target:T.psy===me||(G.phase==='reveal'&&G.show>i)?G.target:null,lock:T.lock,pts:G.phase==='reveal'&&G.show>i?T.pts:null};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      return{...base,v:G.phase,k:G.phase+':'+G.round+':'+(T.clue?1:0)+(T.lock!=null?1:0)+':'+(G.phase==='reveal'&&G.show>i?1:0),timed:G.phase!=='reveal'};
    }
  };
}

const phone={render(S,api,el){draw(S,api,el)},update(){}};
function draw(S,api,el){
  const T=TEAMS[S.team],pk=x=>L({en:x[0],es:x[1]});
  const head=S.coop?`<div class="card hphead" style="border-left:8px solid ${T.c}"><b>🤝 ${t('Turn {n} of {m}',{n:S.round,m:S.rounds})}</b><span>${t('Together: {n} points',{n:S.sa})}</span></div>`
    :`<div class="card hphead" style="border-left:8px solid ${T.c}"><b>${T.e} ${t('Team {t}',{t:t(T.n)})}</b><span>🪸 ${S.sa} · 🌊 ${S.sb}</span></div>`;
  const ends=`<div class="dends sm"><span>◀ ${esc(pk(S.card[0]))}</span><span>${esc(pk(S.card[1]))} ▶</span></div>`;
  let body='';
  if(S.v==='clue'){
    if(S.psy&&!S.clue)body=`<h1 class="hmsg">${t('Only you can see the target. Give a clue!')}</h1><div class="dwrap sm">${dialSVG({target:S.target})}${ends}</div>
      <div class="row2"><input id="dc" maxlength="40" autocomplete="off" placeholder="${t('Your clue (English or Spanish)')}" style="font-size:18px"><button class="pri" id="dsend" style="flex:0 0 90px">${t('Send')}</button></div>
      <p class="muted" style="margin:0">${t('Name something that sits at that spot between the two ends.')}</p>`;
    else if(S.psy)body=`<h1 class="hmsg">${t('Clue sent! Waiting for the other team…')}</h1><div class="dwrap sm">${dialSVG({target:S.target})}${ends}</div>`;
    else body=`<h1 class="hmsg">${t('{p} is thinking of a clue…',{p:esc(S.pname)})}</h1><div class="dwrap sm">${dialSVG({cover:true})}${ends}</div>`;
  }else if(S.v==='guess'){
    const clue=`<div class="dclue sm"><small>${t('Clue from {p}',{p:esc(S.pname)})}</small><b>“${esc(S.clue)}”</b></div>`;
    if(S.psy)body=`${clue}<div class="dwrap sm">${dialSVG({target:S.target})}${ends}</div><h1 class="hmsg">${t('No hints! Watch your team guess.')}</h1>`;
    else if(S.lock!=null)body=`${clue}<div class="dwrap sm">${dialSVG({needle:S.lock,nc:T.c})}${ends}</div><h1 class="hmsg">${t('Locked in! Waiting for everyone…')}</h1>`;
    else{const v=api.mem.dv??50;
      body=`${clue}<div class="dwrap sm">${dialSVG({needle:v,nc:T.c})}${ends}</div><input type="range" id="dr" min="0" max="100" value="${v}" class="drange">
        <button class="pri wide" id="dlock">${t('Lock it in')}</button><p class="muted" style="margin:0">${t('Talk it over quietly! Your team\'s average is what counts.')}</p>`}
  }else if(S.v==='reveal'){api.mem.dv=50;
    body=S.pts!=null?`<div class="dwrap sm">${dialSVG({needle:S.lock,target:S.target,nc:T.c})}${ends}</div><h1 class="hmsg">${S.pts?t('+{n} points!',{n:S.pts}):t('Missed!')}</h1>`
      :`<h1 class="hmsg">${t('Look at the TV!')}</h1>`}
  else body=`<h1 class="hmsg">${t('Game over!')}</h1>`;
  el.innerHTML=head+body;
  const dc=el.querySelector('#dc');if(dc){const go=()=>{const v=dc.value.trim();if(!v)return;el.querySelector('#dsend').disabled=true;api.send({a:'clue',txt:v})};el.querySelector('#dsend').onclick=go;dc.onkeydown=e=>{if(e.key==='Enter')go()}}
  const dr=el.querySelector('#dr');
  if(dr){let last=0;const upd=()=>{const v=+dr.value;api.mem.dv=v;const w=el.querySelector('.dwrap');w.innerHTML=dialSVG({needle:v,nc:T.c})+ends;
      const now=Date.now();if(now-last>120){last=now;api.send({a:'pos',v})}};
    dr.oninput=upd;dr.onchange=()=>api.send({a:'pos',v:+dr.value});
    el.querySelector('#dlock').onclick=()=>{el.querySelector('#dlock').disabled=true;api.send({a:'lock',v:+dr.value})}}
}
// bots turn the dial near the middle and lock in
function bot(S){
  if(S.v==='guess'&&!S.psy&&S.lock==null&&Math.random()<.5)return{a:Math.random()<.35?'lock':'pos',v:Math.max(0,Math.min(100,50+Math.round((Math.random()-.5)*60)))};
  return null;
}

registerGame({id:'dial',teams:{keys:[['a','Coral'],['b','Teal']],min:2,from:4},name:'Same Page',tag:'Every team gives a clue for the same hidden spot on a scale. Closest dial wins.',players:[2,12],art:ART,bot,
  how:['Every round the TV shows a scale with two ends, like <b>Cold ◀ ▶ Hot</b>, in English and Spanish.','On each team, one player (🔮) secretly sees the same hidden spot on their phone and types a word or phrase for it, like "coffee" for somewhere near Hot. Both teams write at the same time, in either language.','Teammates read their clue and move the dial on their phones, then <b>Lock it in</b>. Nothing is shown until every team has locked.','The TV reveals each team one after the other. Closer = more points: 4, 3, 2 or 1. First team to the goal wins.','With <b>2 or 3 players</b> you play together as one team: take turns giving the clue for 8 rounds and try to beat your best score.'],
  howEs:['En cada ronda la tele muestra una escala con dos extremos, como <b>Frío ◀ ▶ Caliente</b>, en inglés y español.','En cada equipo, un jugador (🔮) ve en secreto en su teléfono el mismo punto escondido y escribe una palabra o frase, como "café" para algo cerca de Caliente. Los dos equipos escriben al mismo tiempo, en cualquier idioma.','Los compañeros leen su pista, mueven el dial en sus teléfonos y tocan <b>Fijar</b>. No se muestra nada hasta que todos los equipos fijen.','La tele revela cada equipo uno tras otro. Más cerca = más puntos: 4, 3, 2 o 1. Gana el primer equipo en llegar a la meta.','Con <b>2 o 3 jugadores</b> juegan juntos como un solo equipo: se turnan para dar la pista durante 8 rondas e intentan superar su mejor puntuación.'],
  settings:[{k:'goal',label:'Points to win',opts:[[10,'10'],[15,'15'],[20,'20']],def:15},{k:'gtime',label:'Time to guess',opts:[[45,'45 sec'],[60,'60 sec'],[90,'90 sec']],def:60}],
  create,phone});
})();
