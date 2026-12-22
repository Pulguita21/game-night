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
  return`<svg class="dsvg" viewBox="0 0 240 128"><path d="M${cx-R} ${cy}A${R} ${R} 0 0 1 ${cx+R} ${cy}z" fill="${o.cover?'#2b3a4a':'#eef6f6'}" stroke="#14a3a3" stroke-width="3"/>${z}${o.cover?'':''}${o.needle!=null?needle(o.needle):''}<circle cx="${cx}" cy="${cy}" r="8" fill="#1d2b3a"/></svg>`;
}

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const goal=+set.goal||10;
  const other=x=>x==='a'?'b':'a';
  const deck=shuffle(CARDS);let di=0;
  const G={team:{a:[],b:[]},score:{a:0,b:0},turn:Math.random()<.5?'a':'b',idx:{a:0,b:0},phase:'clue',card:null,target:50,clue:'',psy:null,pos:{},lock:null,side:null,sideBy:null,res:null,seq:0,hold:0,after:null};
  shuffle(roster).forEach((id,i)=>G.team[i%2?'b':'a'].push(id));
  const teamOf=id=>G.team.a.includes(id)?'a':'b';
  const isBot=id=>P(id)&&P(id).bot;
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function startTurn(depth=0){
    const tm=G.team[G.turn];let tries=0;
    // bots can't give clues, so a human on the team is the psychic
    do{G.psy=tm[G.idx[G.turn]%tm.length];G.idx[G.turn]++;tries++}while(isBot(G.psy)&&tries<=tm.length);
    if(isBot(G.psy)&&depth<2){G.turn=other(G.turn);return startTurn(depth+1)}
    G.card=deck[(di++)%deck.length];G.target=6+Math.floor(Math.random()*89);G.clue='';G.pos={};G.lock=null;G.side=null;G.res=null;G.phase='clue';G.seq++;ctx.stop();SND.whoosh();
  }
  const guessers=()=>G.team[G.turn].filter(id=>id!==G.psy);
  const avg=()=>{const v=Object.entries(G.pos).filter(([id])=>guessers().includes(id)).map(([,v])=>v);return v.length?Math.round(v.reduce((a,b)=>a+b,0)/v.length):50};
  function lockIn(){if(G.phase!=='guess')return;G.lock=avg();G.phase='side';G.seq++;ctx.timer(25);SND.pop()}
  function reveal(){
    G.phase='reveal';ctx.stop();const d=Math.abs(G.lock-G.target);const pts=d<=3?4:d<=7.5?3:d<=12?2:0;
    const truth=G.target<G.lock?'left':'right';const sidePt=pts<4&&G.side&&G.side===truth?1:0;
    G.score[G.turn]+=pts;G.score[other(G.turn)]+=sidePt;G.res={pts,sidePt,truth};G.seq++;SND[pts>=3?'fanfare':pts?'ding':'buzz']();
    const win=['a','b'].find(x=>G.score[x]>=goal);
    later(7000,()=>{if(win||G.score.a>=goal||G.score.b>=goal)return finish();G.turn=other(G.turn);startTurn()});
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const w=G.score.a===G.score.b?null:G.score.a>G.score.b?'a':'b';
    const rows=[...G.team.a,...G.team.b].map(id=>({id,score:t('Team {t}',{t:t(TEAMS[teamOf(id)].n)}),win:w?teamOf(id)===w:true})).sort((x,y)=>y.win-x.win);
    setTimeout(()=>ctx.over(w?{title:'Team {t} wins!',v:{t:t(TEAMS[w].n)},sub:t('{a} to {b}',{a:Math.max(G.score.a,G.score.b),b:Math.min(G.score.a,G.score.b)}),rows}:{title:"It's a tie!",rows}),1500);
  }
  const ends=c=>`<div class="dends"><span>◀ ${esc(c[0][0])}<small>${esc(c[0][1])}</small></span><span>${esc(c[1][0])} ▶<small>${esc(c[1][1])}</small></span></div>`;
  return{
    start(){startTurn()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const team=x=>`<div class="hteam ${G.turn===x?'on':''}" style="--tc:${TEAMS[x].c}"><div class="hthead">${TEAMS[x].e} ${t('Team {t}',{t:t(TEAMS[x].n)})}<b>${G.score[x]}</b></div>
        <div class="chips" style="justify-content:center">${G.team[x].map(id=>ctx.chip(P(id),id===G.psy?'turn':'',id===G.psy?' 🔮':'')).join('')}</div></div>`;
      const tc=TEAMS[G.turn].c,ot=TEAMS[other(G.turn)];
      let msg='',needle=null,target=null;
      if(G.phase==='clue')msg=t('{p} sees the target and is thinking of a clue…',{p:esc(name(G.psy))});
      else if(G.phase==='guess'){needle=avg();msg=t('Team {t}: move the dial on your phones, then lock it in!',{t:t(TEAMS[G.turn].n)})}
      else if(G.phase==='side'){needle=G.lock;msg=t('Team {t}: is the target LEFT or RIGHT of the dial? (+1 point)',{t:t(ot.n)})}
      else if(G.phase==='reveal'){needle=G.lock;target=G.target;const r=G.res;
        msg=(r.pts?t('Team {t} scores {n}!',{t:t(TEAMS[G.turn].n),n:r.pts}):t('Missed!'))+(r.sidePt?' '+t('Team {t} guessed the side: +1',{t:t(ot.n)}):'')}
      return`<div class="topline"><span class="pill">${t('First to {n} points',{n:goal})}</span><span class="sp"></span>${G.phase==='side'?ctx.clock():''}</div>
        <div class="hlay">${team('a')}<div class="hcenter">
          <div class="dwrap">${dialSVG({needle,target,nc:tc})}${ends(G.card)}</div>
          ${G.clue?`<div class="dclue pop"><small>${t('Clue from {p}',{p:esc(name(G.psy))})}</small><b>“${esc(G.clue)}”</b></div>`:''}
          ${G.side?`<div class="pill">${t('Team {t} says: {s}',{t:t(ot.n),s:t(G.side==='left'?'LEFT':'RIGHT')})}</div>`:''}
          <div class="banner" style="background:${G.phase==='side'?ot.c:tc};border-color:transparent;color:#fff">${msg}</div>
        </div>${team('b')}</div>`;
    },
    timeout(){if(G.phase==='side'){reveal();ctx.draw();ctx.push()}},
    msg(p,d){
      const id=p.id,tm=teamOf(id);
      if(d.a==='clue'&&G.phase==='clue'&&id===G.psy){const c=String(d.txt||'').trim().slice(0,40);if(!c)return;G.clue=c;G.phase='guess';G.seq++;SND.pop()}
      else if(d.a==='pos'&&G.phase==='guess'&&tm===G.turn&&id!==G.psy){G.pos[id]=Math.max(0,Math.min(100,+d.v||0));ctx.draw();return}
      else if(d.a==='lock'&&G.phase==='guess'&&tm===G.turn&&id!==G.psy){if(d.v!=null)G.pos[id]=Math.max(0,Math.min(100,+d.v));lockIn()}
      else if(d.a==='side'&&G.phase==='side'&&tm!==G.turn&&['left','right'].includes(d.s)){G.side=d.s;G.sideBy=id;reveal()}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,tm=teamOf(me);
      const base={team:tm,turn:G.turn,sa:G.score.a,sb:G.score.b,card:G.card,clue:G.clue,psy:G.psy===me,pname:name(G.psy),bk:G.seq,
        target:G.psy===me||G.phase==='reveal'?G.target:null,lock:G.lock,res:G.res};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      return{...base,v:G.phase,k:G.phase+':'+G.seq,timed:G.phase==='side'};
    }
  };
}

const phone={render(S,api,el){draw(S,api,el)},update(){}};
function draw(S,api,el){
  const T=TEAMS[S.team],my=S.team===S.turn,pk=x=>L({en:x[0],es:x[1]});
  const head=`<div class="card hphead" style="border-left:8px solid ${T.c}"><b>${T.e} ${t('Team {t}',{t:t(T.n)})}</b><span>🪸 ${S.sa} · 🌊 ${S.sb}</span></div>`;
  const ends=`<div class="dends sm"><span>◀ ${esc(pk(S.card[0]))}</span><span>${esc(pk(S.card[1]))} ▶</span></div>`;
  let body='';
  if(S.v==='clue'){
    if(S.psy)body=`<h1 class="hmsg">${t('Only you can see the target. Give a clue!')}</h1><div class="dwrap sm">${dialSVG({target:S.target})}${ends}</div>
      <div class="row2"><input id="dc" maxlength="40" autocomplete="off" placeholder="${t('Your clue (English or Spanish)')}" style="font-size:18px"><button class="pri" id="dsend" style="flex:0 0 90px">${t('Send')}</button></div>
      <p class="muted" style="margin:0">${t('Name something that sits at that spot between the two ends.')}</p>`;
    else body=`<h1 class="hmsg">${t('{p} is thinking of a clue…',{p:esc(S.pname)})}</h1><div class="dwrap sm">${dialSVG({cover:true})}${ends}</div>`;
  }else if(S.v==='guess'){
    const clue=`<div class="dclue sm"><small>${t('Clue')}</small><b>“${esc(S.clue)}”</b></div>`;
    if(my&&!S.psy){const v=api.mem.dv??50;
      body=`${clue}<div class="dwrap sm">${dialSVG({needle:v,nc:T.c})}${ends}</div><input type="range" id="dr" min="0" max="100" value="${v}" class="drange">
        <button class="pri wide" id="dlock">${t('Lock it in')}</button><p class="muted" style="margin:0">${t('Talk it over! The TV shows your team\'s average.')}</p>`;}
    else if(S.psy)body=`${clue}<div class="dwrap sm">${dialSVG({target:S.target})}${ends}</div><h1 class="hmsg">${t('No hints! Watch your team guess.')}</h1>`;
    else body=`${clue}<h1 class="hmsg">${t('The other team is turning the dial. Get ready to guess LEFT or RIGHT!')}</h1>`;
  }else if(S.v==='side'){
    if(!my)body=`<h1 class="hmsg">${t('Is the target LEFT or RIGHT of their dial?')}</h1><div class="dwrap sm">${dialSVG({needle:S.lock})}${ends}</div>
      <div class="row2"><button class="dside" data-s="left">◀ ${t('LEFT')}</button><button class="dside" data-s="right">${t('RIGHT')} ▶</button></div>`;
    else body=`<h1 class="hmsg">${t('Locked! The other team guesses left or right.')}</h1>`;
  }else if(S.v==='reveal')body=`<div class="dwrap sm">${dialSVG({needle:S.lock,target:S.target})}${ends}</div><h1 class="hmsg">${S.res.pts?t('+{n} points!',{n:S.res.pts}):t('Missed!')}</h1>`;
  else body=`<h1 class="hmsg">${t('Game over!')}</h1>`;
  el.innerHTML=head+body;
  const dc=el.querySelector('#dc');if(dc){const go=()=>{const v=dc.value.trim();if(!v)return;el.querySelector('#dsend').disabled=true;api.send({a:'clue',txt:v})};el.querySelector('#dsend').onclick=go;dc.onkeydown=e=>{if(e.key==='Enter')go()}}
  const dr=el.querySelector('#dr');
  if(dr){let last=0;const upd=()=>{const v=+dr.value;api.mem.dv=v;const w=el.querySelector('.dwrap');w.innerHTML=dialSVG({needle:v,nc:T.c})+ends;
      const now=Date.now();if(now-last>120){last=now;api.send({a:'pos',v})}};
    dr.oninput=upd;dr.onchange=()=>api.send({a:'pos',v:+dr.value});
    el.querySelector('#dlock').onclick=()=>{el.querySelector('#dlock').disabled=true;api.send({a:'lock',v:+dr.value})}}
  el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-s]').forEach(x=>x.disabled=true);api.send({a:'side',s:b.dataset.s})});
}
// bots turn the dial near the right spot, and sometimes guess the side
function bot(S){
  if(S.v==='guess'&&S.team===S.turn&&!S.psy&&Math.random()<.5){return{a:Math.random()<.3?'lock':'pos',v:Math.max(0,Math.min(100,50+Math.round((Math.random()-.5)*60)))}}
  if(S.v==='side'&&S.team!==S.turn&&Math.random()<.5)return{a:'side',s:Math.random()<.5?'left':'right'};
  return null;
}

registerGame({id:'dial',name:'Same Page',tag:'Give a clue so your team can find a hidden spot on a scale, like Cold to Hot.',players:[4,12],art:ART,bot,
  how:['Two teams take turns. Each turn the TV shows a scale with two ends, like <b>Cold ◀ ▶ Hot</b>, in English and Spanish.','One player on the team (🔮) secretly sees where the <b>target</b> is on their phone and gives a one-line clue, like "coffee" for somewhere near Hot. Clues can be in either language.','Teammates talk it over and move the dial on their phones. The TV shows the team\'s average. Tap <b>Lock it in</b> when ready.','Closer = more points (4, 3 or 2). Then the other team guesses if the target is <b>left or right</b> of the dial for 1 point. First team to the goal wins.'],
  howEs:['Dos equipos se turnan. En cada turno la tele muestra una escala con dos extremos, como <b>Frío ◀ ▶ Caliente</b>, en inglés y español.','Un jugador del equipo (🔮) ve en secreto en su teléfono dónde está el <b>objetivo</b> y da una pista corta, como "café" para algo cerca de Caliente. Las pistas pueden ir en cualquier idioma.','Los compañeros lo platican y mueven el dial en sus teléfonos. La tele muestra el promedio del equipo. Toquen <b>Fijar</b> cuando estén listos.','Más cerca = más puntos (4, 3 o 2). Luego el otro equipo adivina si el objetivo está a la <b>izquierda o derecha</b> del dial por 1 punto. Gana el primer equipo en llegar a la meta.'],
  settings:[{k:'goal',label:'Points to win',opts:[[7,'7'],[10,'10'],[15,'15']],def:10}],
  create,phone});
})();
