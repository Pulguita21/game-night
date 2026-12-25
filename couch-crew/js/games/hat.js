/* Pass the Hat: everyone writes secret slips (English, Spanish or both) that go in the hat.
   Two teams take turns. The clue-giver's phone shows one slip at a time; teammates guess out loud.
   Same slips all three rounds: 1 describe it, 2 act it out, 3 one word only. TV keeps score. */
(()=>{
const IDEAS=[
 ['Pizza','Pizza'],['Firefighter','Bombero'],['Birthday party','Fiesta de cumpleaños'],['Roller coaster','Montaña rusa'],['Grandma','Abuelita'],['Mariachi band','Mariachi'],
 ['Dentist','Dentista'],['Traffic jam','Tráfico'],['Haunted house','Casa embrujada'],['Taco truck','Puesto de tacos'],['Wedding','Boda'],['Penguin','Pingüino'],
 ['Superhero','Superhéroe'],['Snowman','Muñeco de nieve'],['Selfie','Selfie'],['Alarm clock','Despertador'],['Lawn mower','Cortacésped'],['Piñata','Piñata'],
 ['Soccer goal','Gol'],['Volcano','Volcán'],['Pirate ship','Barco pirata'],['Toothbrush','Cepillo de dientes'],['Karaoke','Karaoke'],['Spaghetti','Espagueti'],
 ['Lifeguard','Salvavidas'],['Elephant','Elefante'],['Hiccups','Hipo'],['Magician','Mago'],['Bubble gum','Chicle'],['Sunburn','Quemadura de sol'],
 ['Zombie','Zombi'],['Hot sauce','Salsa picante'],['Road trip','Viaje en carretera'],['Waiter','Mesero'],['Earthquake','Temblor'],['Ice cream truck','Camión de helados'],
 ['Cowboy','Vaquero'],['Telenovela','Telenovela'],['Lottery ticket','Boleto de lotería'],['Mosquito','Mosquito'],['Baby shower','Baby shower'],['Astronaut','Astronauta'],
 ['Bad haircut','Mal corte de pelo'],['Gym','Gimnasio'],['Quinceañera','Quinceañera'],['Shark attack','Ataque de tiburón'],['Garage sale','Venta de garaje'],['Mermaid','Sirena'],
 ['Fireworks','Fuegos artificiales'],['Chicken','Pollo'],['Lost luggage','Maleta perdida'],['Hammock','Hamaca'],['Robot','Robot'],['Tamales','Tamales'],
 ['Spider web','Telaraña'],['Thunderstorm','Tormenta'],['Mail carrier','Cartero'],['Yoga','Yoga'],['Camping','Acampar'],['Blender','Licuadora'],
 ['Kangaroo','Canguro'],['Flat tire','Llanta ponchada'],['Video call','Videollamada'],['Tooth fairy','Ratón de los dientes'],['Dragon','Dragón'],['Popcorn','Palomitas'],
 ['Barbecue','Carne asada'],['Ninja','Ninja'],['Hairdresser','Peluquero'],['Sleepwalking','Sonámbulo'],['Pool party','Fiesta en la alberca'],['Treasure map','Mapa del tesoro'],
 ['Detective','Detective'],['Cactus','Nopal'],['Bus driver','Chofer'],['Brain freeze','Congelamiento cerebral'],['Butterfly','Mariposa'],['Juggling','Malabares'],
];
const TEAMS={a:{n:'Sun',c:'#e8890c',e:'☀️'},b:{n:'Moon',c:'#4a5bd0',e:'🌙'}};
const RULES=[null,
 {n:'Describe it',d:'Say anything except the words on the slip.'},
 {n:'Act it out',d:'No talking! Act it out.'},
 {n:'One word',d:'Say only ONE word per slip.'}];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="74" rx="44" ry="10" fill="#2b2b2b"/><path d="M34 72V30q0-8 26-8t26 8v42z" fill="#333"/><ellipse cx="60" cy="30" rx="26" ry="8" fill="#444"/><rect x="34" y="58" width="52" height="8" fill="#d9480f"/>
<g transform="rotate(-18 42 20)"><rect x="30" y="8" width="26" height="16" rx="2" fill="#fff" stroke="#bbb"/><path d="M34 14h16M34 18h11" stroke="#999" stroke-width="2"/></g>
<g transform="rotate(14 78 16)"><rect x="66" y="4" width="26" height="16" rx="2" fill="#fff6cc" stroke="#bbb"/><path d="M70 10h16M70 14h9" stroke="#999" stroke-width="2"/></g>
<g transform="rotate(2 60 12)"><rect x="49" y="0" width="24" height="15" rx="2" fill="#fff" stroke="#bbb"/><text x="61" y="11" font-size="9" text-anchor="middle" font-family="Fredoka,sans-serif" fill="#d9480f">?</text></g></svg>`;

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const per=+set.slips||4,turnSec=+set.turn||45,skipMode=set.skip==null?'1':String(set.skip);
  const other=x=>x==='a'?'b':'a';
  const G={phase:'write',team:{a:[],b:[]},idx:{a:0,b:0},turn:Math.random()<.5?'a':'b',round:1,
    slips:[],mine:{},bowl:[],cur:-1,score:{a:0,b:0},got:{},turnGot:[],skips:0,carry:0,bannerUntil:0,newRound:false};
  function makeTeams(list){G.team={a:[],b:[]};shuffle(list).forEach((id,i)=>G.team[i%2?'b':'a'].push(id))}
  if(set.tm){G.team={a:[],b:[]};roster.forEach(id=>G.team[set.tm[id]==='b'?'b':'a'].push(id))}else makeTeams(roster);
  const teamOf=id=>G.team.a.includes(id)?'a':G.team.b.includes(id)?'b':null;
  const giver=()=>{const tm=G.team[G.turn];return tm.length?tm[G.idx[G.turn]%tm.length]:null};
  const doneCount=()=>roster.filter(id=>G.mine[id]&&G.mine[id].length).length;
  function startPlay(){
    if(G.phase!=='write')return;
    // every written slip goes in the hat
    G.slips=[];roster.forEach(id=>(G.mine[id]||[]).forEach(text=>G.slips.push({text,by:id})));
    if(G.slips.length<2)return;
    G.bowl=shuffle(G.slips.map((s,i)=>i));G.phase='ready';G.newRound=true;G.bannerUntil=Date.now()+4000;SND.whoosh();ctx.stop();
  }
  function drawSlip(){const opts=G.bowl.filter(i=>i!==G.cur);G.cur=opts.length?opts[Math.floor(Math.random()*opts.length)]:G.bowl[0]??-1}
  function nextTurn(){G.idx[G.turn]++;G.turn=other(G.turn);G.phase='ready';G.cur=-1;G.carry=0;G.newRound=false;ctx.stop()}
  function go(){
    G.phase='go';G.turnGot=[];G.skips=0;drawSlip();SND.whoosh();
    ctx.timer(G.carry>=5000?Math.ceil(G.carry/1000):turnSec);G.carry=0;
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const w=G.score.a===G.score.b?null:G.score.a>G.score.b?'a':'b';
    setTimeout(()=>{const rows=[...G.team.a,...G.team.b].map(id=>({id,score:t('{t} team',{t:t(TEAMS[teamOf(id)].n)})+' · '+t('{n} guessed',{n:G.got[id]||0}),win:w?teamOf(id)===w:true}))
      .sort((x,y)=>(y.win-x.win));
      ctx.over(w?{title:'{t} team wins!',v:{t:t(TEAMS[w].n)},sub:t('{a} to {b}',{a:Math.max(G.score.a,G.score.b),b:Math.min(G.score.a,G.score.b)}),rows}
        :{title:"It's a tie!",sub:t('{a} to {b}',{a:G.score.a,b:G.score.b}),rows})},3500);
  }
  function gotIt(){
    const g=giver(),i=G.cur;if(i<0)return;
    G.score[G.turn]++;G.got[g]=(G.got[g]||0)+1;G.turnGot.push(i);G.bowl=G.bowl.filter(x=>x!==i);SND.pop();
    if(G.bowl.length){drawSlip();return}
    // hat is empty: round over
    if(G.round>=3){finish();return}
    G.carry=ctx.left();ctx.stop();G.round++;G.bowl=shuffle(G.slips.map((s,i)=>i));G.cur=-1;
    G.phase='ready';G.newRound=true;G.bannerUntil=Date.now()+4000;SND.fanfare();
    if(G.carry<5000){G.carry=0;G.idx[G.turn]++;G.turn=other(G.turn)}
  }
  function skip(){if(skipMode==='0'||(skipMode==='1'&&G.skips>=1)||G.bowl.length<2)return;G.skips++;SND.buzz();drawSlip()}
  const next=()=>{if(G.phase==='write')startPlay();else if(G.phase==='ready'){G.idx[G.turn]++;G.newRound=false}ctx.draw();ctx.push()};
  const ruleBox=(r,big)=>`<div class="hrule ${big?'big pop':''}"><small>${t('Round {n} of 3',{n:r})}</small><b>${t(RULES[r].n)}</b><span>${t(RULES[r].d)}</span></div>`;
  return{
    start(){SND.whoosh()},
    render(){
      const team=x=>`<div class="hteam ${G.phase!=='write'&&G.turn===x?'on':''}" style="--tc:${TEAMS[x].c}"><div class="hthead">${TEAMS[x].e} ${t('{t} team',{t:t(TEAMS[x].n)})}<b>${G.score[x]}</b></div>
        <div class="chips" style="justify-content:center">${G.team[x].map(id=>ctx.chip(P(id),G.phase!=='write'&&id===giver()?'turn':'',G.phase==='write'?(G.mine[id]&&G.mine[id].length?' ✓':''):(G.got[id]?` <em>${G.got[id]}</em>`:''))).join('')}</div></div>`;
      if(G.phase==='write'){
        const n=doneCount();
        return`<div class="topline"><div class="banner">${t('Write {n} secret slips on your phone. English, Spanish or both!',{n:per})}</div></div>
          <div class="hlay">${team('a')}<div class="hcenter">${ART.replace('<svg','<svg class="hhat"')}<div class="hcount">${t('{n} of {m} players done',{n,m:roster.length})}</div>
          <div class="botrow"><button id="shuf">${t('Shuffle teams')}</button><button class="pri" id="next" ${n?'':'disabled'}>${n===roster.length?t('Start'):t('Start now')}</button></div></div>${team('b')}</div>`;
      }
      const g=giver(),tc=TEAMS[G.turn].c,left=G.bowl.length;
      let mid='';
      if(G.phase==='ready')mid=`${ruleBox(G.round,G.newRound)}
        <div class="banner" style="background:${tc};border-color:transparent;color:#fff">${t('{t} team: {p} gives the clues. {p}, tap Start on your phone!',{t:t(TEAMS[G.turn].n),p:esc(name(g))})}${G.carry?' '+t('({s}s left from last round)',{s:Math.ceil(G.carry/1000)}):''}</div>
        <div class="botrow"><button id="next">${t('Skip this player')}</button></div>`;
      else if(G.phase==='go')mid=`${ruleBox(G.round,false)}<div class="banner" style="background:${tc};border-color:transparent;color:#fff">${t('{p} is giving clues. {t} team, guess out loud!',{p:esc(name(g)),t:t(TEAMS[G.turn].n)})}</div>
        <div class="hgot">${G.turnGot.length?G.turnGot.map(i=>`<span class="hslip pop">${esc(G.slips[i].text)}</span>`).join(''):`<span class="muted">${t('Guessed slips show up here.')}</span>`}</div>`;
      else mid=`<div class="banner pop">${t('All three rounds done!')}</div>`;
      return`<div class="topline"><span class="pill">${t('Round {n} of 3',{n:G.round})}</span><span class="pill">${t('{n} slips left in the hat',{n:left})}</span><span class="sp"></span>${G.phase==='go'?ctx.clock():''}</div>
        <div class="hlay">${team('a')}<div class="hcenter">${mid}</div>${team('b')}</div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next;const s=$('#shuf');if(s)s.onclick=()=>{makeTeams(roster);SND.pop();ctx.draw();ctx.push()}},
    timeout(){if(G.phase==='go'){SND.buzz();nextTurn();ctx.draw();ctx.push()}},
    joined(p){if(!roster.includes(p.id))return},
    msg(p,d){
      const id=p.id;
      if(G.phase==='write'&&d.a==='slips'&&Array.isArray(d.list)){
        G.mine[id]=d.list.map(x=>String(x||'').trim().slice(0,60)).filter(Boolean).slice(0,per);SND.pop();
        if(doneCount()===roster.length)startPlay();
      }else if(G.phase==='ready'&&d.a==='go'&&id===giver())go();
      else if(G.phase==='go'&&id===giver()&&d.s===G.cur){if(d.a==='got')gotIt();else if(d.a==='skip')skip();else return}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,tm=teamOf(me),g=giver();
      const base={team:tm,turn:G.turn,round:G.round,sa:G.score.a,sb:G.score.b,inhat:G.bowl.length,giver:g===me,gname:name(g),per,timed:G.phase==='go'};
      if(G.phase==='write')return{...base,v:'write',k:'write:'+(G.mine[me]?1:0),mine:G.mine[me]||null,timed:false};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ready')return{...base,v:'ready',k:'ready:'+G.round+':'+G.turn+':'+g,carry:Math.ceil(G.carry/1000),timed:false};
      // the giver and the other team see the slip; the guessing team does not
      const see=g===me||tm!==G.turn;
      const canSkip=skipMode==='all'||(skipMode==='1'&&G.skips<1);
      return{...base,v:'go',k:'go:'+G.round+':'+G.turn+':'+G.cur+':'+G.skips,slip:see&&G.cur>=0?G.slips[G.cur].text:null,s:G.cur,canSkip:canSkip&&G.bowl.length>1,n:G.turnGot.length};
    }
  };
}

const phone={
  render(S,api,el){draw(S,api,el)},
  update(S,api,el){if(S.v!=='write')draw(S,api,el)}
};
function draw(S,api,el){
  const T=TEAMS[S.team]||TEAMS.a,TT=TEAMS[S.turn],my=S.team===S.turn;
  const head=`<div class="card hphead" style="border-left:8px solid ${T.c}"><b>${T.e} ${t('You are on the {t} team',{t:t(T.n)})}</b><span>☀️ ${S.sa} · 🌙 ${S.sb}</span></div>`;
  const rule=S.round&&RULES[S.round]?`<div class="hrule sm"><small>${t('Round {n} of 3',{n:S.round})}</small><b>${t(RULES[S.round].n)}</b><span>${t(RULES[S.round].d)}</span></div>`:'';
  let body='';
  if(S.v==='write'){
    if(S.mine&&!api.mem.edit){
      body=`<h1 class="hmsg">${t('Your slips are in the hat!')}</h1><div class="hlist">${S.mine.map(x=>`<span class="hslip">${esc(x)}</span>`).join('')}</div>
        <p class="muted" style="margin:0">${t('Waiting for everyone else…')}</p><button class="wide" id="edit">${t('Change my slips')}</button>`;
    }else{
      const vals=api.mem.vals||(S.mine?S.mine.slice():[]);
      body=`<h1 class="hmsg">${t('Write {n} slips',{n:S.per})}</h1><p class="muted" style="margin:0">${t('A person, place, thing or action everyone would know. English, Spanish or both!')}</p>
        ${Array.from({length:S.per},(_,i)=>`<div class="row2 hin"><input data-i="${i}" maxlength="60" autocomplete="off" placeholder="${t('Slip {n}',{n:i+1})}" value="${esc(vals[i]||'')}"><button class="hid" data-idea="${i}" title="${t('Need an idea?')}">🎲</button></div>`).join('')}
        <button class="pri wide" id="send">${t('Put them in the hat')}</button><p class="muted" style="margin:0">${t('🎲 gives you an idea in both languages.')}</p>`;
    }
  }else if(S.v==='ready'){
    if(S.giver)body=`${rule}<h1 class="hmsg">${t("You're giving the clues!")}</h1><p class="muted" style="margin:0">${t('Hold your phone so your team can\'t see it.')}${S.carry?' '+t('You have {s}s left from last round.',{s:S.carry}):''}</p><button class="pri wide hbig" id="go">${t('Start')}</button>`;
    else body=`${rule}<h1 class="hmsg">${my?t('Get ready to guess! {p} gives the clues.',{p:esc(S.gname)}):t('{t} team is up. {p} gives the clues.',{t:t(TT.n),p:esc(S.gname)})}</h1>`;
  }else if(S.v==='go'){
    if(S.giver)body=`${rule}<div class="hcard"><small>${t('Get your team to say:')}</small><b>${esc(S.slip||'')}</b></div>
      <button class="pri wide hbig" id="got">${t('Got it!')}</button>${S.canSkip?`<button class="wide" id="skip">${t('Skip')}</button>`:''}
      <p class="muted" style="margin:0">${t('{n} slips left in the hat',{n:S.inhat})} · ${t('{n} so far',{n:S.n})}</p>`;
    else if(my)body=`${rule}<h1 class="hmsg">${t('Guess out loud!')}</h1><p class="muted" style="margin:0">${t('{p} is giving clues. {n} so far.',{p:esc(S.gname),n:S.n})}</p>`;
    else body=`${rule}<div class="hcard other"><small>${t('{p} is trying to get:',{p:esc(S.gname)})}</small><b>${esc(S.slip||'')}</b></div><p class="muted" style="margin:0">${t('Shh! Make sure they follow the round rule.')}</p>`;
  }else body=`<h1>${S.sa===S.sb?t("It's a tie!"):t('{t} team wins!',{t:t(S.sa>S.sb?'Sun':'Moon')})}</h1>`;
  el.innerHTML=head+body;
  el.querySelectorAll('[data-i]').forEach(inp=>inp.oninput=()=>{api.mem.vals=[...el.querySelectorAll('[data-i]')].map(x=>x.value)});
  el.querySelectorAll('[data-idea]').forEach(b=>b.onclick=()=>{const i=+b.dataset.idea,[en,es]=IDEAS[Math.floor(Math.random()*IDEAS.length)];
    const inp=el.querySelector(`[data-i="${i}"]`);inp.value=en===es?en:en+' · '+es;inp.oninput()});
  const s=el.querySelector('#send');if(s)s.onclick=()=>{const list=[...el.querySelectorAll('[data-i]')].map(x=>x.value.trim()).filter(Boolean);
    if(!list.length){el.querySelector('[data-i]').focus();return}api.mem.vals=null;api.mem.edit=false;api.send({a:'slips',list});
    s.disabled=true;s.textContent=t('Sent!')};
  const e=el.querySelector('#edit');if(e)e.onclick=()=>{api.mem.edit=true;api.mem.vals=S.mine.slice();draw(S,api,el)};
  const g=el.querySelector('#go');if(g)g.onclick=()=>{g.disabled=true;api.send({a:'go'})};
  const gt=el.querySelector('#got');if(gt)gt.onclick=()=>{gt.disabled=true;api.send({a:'got',s:S.s})};
  const sk=el.querySelector('#skip');if(sk)sk.onclick=()=>{sk.disabled=true;api.send({a:'skip',s:S.s})};
}

registerGame({id:'hat',teams:{keys:[['a','Sun'],['b','Moon']],min:2},name:'Pass the Hat',tag:'Write slips, then describe, act and one-word them across three rounds.',players:[4,12],art:ART,
  how:['Everyone secretly writes a few <b>slips</b> on their phone (a person, place, thing or action). English, Spanish or both is fine. They all go in the hat.','Players split into <b>Team Sun</b> and <b>Team Moon</b>. On your turn, your phone shows one slip at a time. Get your team to say it before time runs out, then tap <b>Got it!</b>','<b>Round 1:</b> describe it with any words except the ones on the slip. <b>Round 2:</b> act it out, no talking. <b>Round 3:</b> say just one word.','It\'s the same slips every round, so remember them! When the hat empties, the next round starts. Most slips guessed after round 3 wins.'],
  howEs:['Todos escriben en secreto unos <b>papelitos</b> en su teléfono (una persona, lugar, cosa o acción). En inglés, español o los dos. Todos van al sombrero.','Los jugadores se dividen en <b>Equipo Sol</b> y <b>Equipo Luna</b>. En tu turno, tu teléfono muestra un papelito a la vez. Haz que tu equipo lo diga antes de que se acabe el tiempo y toca <b>¡Lo adivinaron!</b>','<b>Ronda 1:</b> descríbelo con cualquier palabra menos las del papelito. <b>Ronda 2:</b> actúalo, sin hablar. <b>Ronda 3:</b> di solo una palabra.','Son los mismos papelitos cada ronda, ¡recuérdalos! Cuando el sombrero se vacía, empieza la siguiente ronda. Gana el equipo con más papelitos después de la ronda 3.'],
  settings:[{k:'slips',label:'Slips per player',opts:[[3,'3'],[4,'4'],[5,'5']],def:4},
    {k:'turn',label:'Turn length',opts:[[30,'30 sec'],[45,'45 sec'],[60,'60 sec']],def:45},
    {k:'skip',label:'Skips per turn',help:'How many times the clue-giver can put a slip back and draw another during one turn.',opts:[['0','None'],['1','1'],['all','Unlimited']],def:'1'}],
  create,phone});
})();
