/* Zinger: everyone writes funny answers to silly prompts, two players per prompt,
   then the room votes for the funnier one. Prompts show in English and Spanish; answers can be in either. */
(()=>{
const W=(en,es)=>[en,es];
const PROMPTS=[
 W('The worst thing to say on a first date','Lo peor que puedes decir en una primera cita'),
 W('A terrible name for a pet goldfish','Un nombre terrible para un pez dorado'),
 W('What grandma really keeps in her purse','Lo que la abuela realmente guarda en su bolsa'),
 W('The real reason the chicken crossed the road','La verdadera razón por la que la gallina cruzó el camino'),
 W('A bad slogan for a taco truck','Un mal eslogan para un puesto de tacos'),
 W('The worst superpower to have','El peor superpoder que podrías tener'),
 W('What dogs are really barking about','De qué ladran los perros en realidad'),
 W('A rejected flavor of ice cream','Un sabor de helado que fue rechazado'),
 W('Something you should never say at a wedding','Algo que nunca debes decir en una boda'),
 W('The strangest thing to find in your shoe','Lo más raro que podrías encontrar en tu zapato'),
 W('A new holiday nobody asked for','Un día festivo nuevo que nadie pidió'),
 W('What the fridge light does when the door is closed','Lo que hace la luz del refri cuando la puerta está cerrada'),
 W('A terrible thing to yell on a roller coaster','Algo terrible para gritar en una montaña rusa'),
 W('The worst gift to give your boss','El peor regalo para tu jefe'),
 W('A movie title that would make everyone leave the theater','Un título de película que haría que todos salieran del cine'),
 W('What cats think about all day','En qué piensan los gatos todo el día'),
 W('A bad name for a hair salon','Un mal nombre para un salón de belleza'),
 W('The secret ingredient in the school cafeteria food','El ingrediente secreto de la comida de la cafetería'),
 W('Something you should not do at the dentist','Algo que no debes hacer en el dentista'),
 W('The worst excuse for being late','La peor excusa para llegar tarde'),
 W('A strange thing to collect','Una cosa rara para coleccionar'),
 W('A text you never want to get from your mom','Un mensaje que nunca quieres recibir de tu mamá'),
 W('The worst thing to hear from your pilot','Lo peor que puedes oír de tu piloto'),
 W('A bad idea for a reality show','Una mala idea para un reality show'),
 W('What aliens would think of Earth','Lo que pensarían los extraterrestres de la Tierra'),
 W('A terrible job for a vampire','Un trabajo terrible para un vampiro'),
 W('The worst thing to put on a pizza','Lo peor que le puedes poner a una pizza'),
 W('What babies are really thinking','Lo que los bebés realmente están pensando'),
 W('A new rule for soccer that would make it more fun','Una regla nueva para el fútbol que lo haría más divertido'),
 W('The worst song to play at a funeral','La peor canción para poner en un funeral'),
 W('Something that would make a piñata party awkward','Algo que haría incómoda una fiesta de piñata'),
 W('A weird thing to whisper to a stranger','Algo raro para susurrarle a un desconocido'),
 W('The worst name for a boat','El peor nombre para un barco'),
 W('A bad thing to say during a job interview','Algo malo que decir en una entrevista de trabajo'),
 W('What your phone would say if it could talk','Lo que diría tu teléfono si pudiera hablar'),
 W('The most useless invention ever','El invento más inútil de la historia'),
 W('A bad tip from a fitness coach','Un mal consejo de un entrenador'),
 W('The worst thing to find in a hotel room','Lo peor que puedes encontrar en un cuarto de hotel'),
 W('What pigeons are planning','Lo que están planeando las palomas'),
 W('A bad name for a perfume','Un mal nombre para un perfume'),
 W('The worst thing to bring to a potluck','Lo peor que puedes llevar a una comida compartida'),
 W('A surprising thing to see in church','Algo sorprendente de ver en la iglesia'),
];
const BOT=['A very confused llama','Three raccoons in a trench coat','Socks with sandals','Grandma\'s secret salsa','A dancing taco','Una cobija con olor a abuela','Un chihuahua con lentes de sol','Tamales de chocolate','Pure chaos','My cousin Kevin','A spoon. Just one spoon.','Un mariachi muy cansado','Expired yogurt','Las llaves que perdí en 2009'];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><g transform="rotate(-6 40 36)"><rect x="10" y="14" width="56" height="38" rx="10" fill="#fff" stroke="#f08c00" stroke-width="4"/><path d="M26 52l-4 12 14-12" fill="#fff" stroke="#f08c00" stroke-width="4" stroke-linejoin="round"/><text x="38" y="40" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="20" font-weight="700" fill="#f08c00">HA!</text></g><g transform="rotate(7 84 48)"><rect x="58" y="30" width="54" height="36" rx="10" fill="#f08c00"/><path d="M96 66l6 12-14-12" fill="#f08c00"/><text x="85" y="55" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="20" font-weight="700" fill="#fff">LOL</text></g></svg>`;

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const rounds=+set.rounds||3,writeSec=+set.time||75;
  const bag=shuffle(PROMPTS);let bi=0;
  const G={round:0,phase:'write',score:{},list:[],vi:0,votes:{},seq:0,hold:0,after:null};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function startRound(){
    G.round++;const order=shuffle(roster),n=order.length;
    // prompt i goes to player i and player i+1, so everyone gets two prompts and every prompt has two writers
    G.list=order.map((id,i)=>({q:bag[(bi++)%bag.length],a:id,b:order[(i+1)%n],ans:{}}));
    G.phase='write';G.vi=0;G.votes={};G.seq++;ctx.timer(writeSec);SND.whoosh();
  }
  const mine=id=>G.list.map((x,i)=>({i,x})).filter(o=>o.x.a===id||o.x.b===id);
  const allIn=()=>G.list.every(x=>x.ans[x.a]!=null&&x.ans[x.b]!=null);
  function startVote(){G.list.forEach(x=>{[x.a,x.b].forEach(id=>{if(x.ans[id]==null)x.ans[id]=''})});G.phase='vote';G.vi=0;G.votes={};G.seq++;ctx.timer(25);SND.ding()}
  const voters=x=>roster.filter(id=>id!==x.a&&id!==x.b);
  function result(){
    const x=G.list[G.vi];G.phase='result';ctx.stop();
    const va=Object.values(G.votes).filter(v=>v==='a').length,vb=Object.values(G.votes).filter(v=>v==='b').length,tot=va+vb;
    const mult=G.round;
    // blank answers get no points; 100 points per vote; a clean sweep is a Zinger (+100 bonus)
    const ga=x.ans[x.a]?va*100*mult+(tot&&vb===0&&va>1?100*mult:0):0,gb=x.ans[x.b]?vb*100*mult+(tot&&va===0&&vb>1?100*mult:0):0;
    G.score[x.a]+=ga;G.score[x.b]+=gb;
    x.res={va,vb,ga,gb,sweep:(va>1&&vb===0)?'a':(vb>1&&va===0)?'b':null,who:{...G.votes}};
    G.seq++;SND[x.res.sweep?'fanfare':'pop']();
    later(6500,()=>{G.vi++;G.votes={};if(G.vi<G.list.length){G.phase='vote';G.seq++;ctx.timer(25)}else if(G.round<rounds)startRound();else finish()});
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const rows=roster.map(id=>({id,score:G.score[id]})).sort((a,b)=>b.score-a.score);const top=rows[0].score;rows.forEach(r=>r.win=r.score===top);
    setTimeout(()=>ctx.over({title:'{p} wins!',v:{p:rows.filter(r=>r.win).map(r=>name(r.id)).join(' & ')},rows}),1200);
  }
  const blank=s=>s?esc(s):`<em class="muted">${t('(no answer)')}</em>`;
  return{
    start(){startRound()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const chips=roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>{let cls='';
        if(G.phase==='write')cls=mine(id).every(o=>o.x.ans[id]!=null)?'turn':'';
        return ctx.chip(P(id),cls,` <em>${G.score[id]}</em>`)}).join('');
      let body='';
      if(G.phase==='write'){
        const n=roster.filter(id=>mine(id).every(o=>o.x.ans[id]!=null)).length;
        body=`<div class="zround pop">${t('Round {n} of {m}',{n:G.round,m:rounds})}${G.round>1?' · '+t('×{n} points',{n:G.round}):''}</div>
          <div class="banner">${t('Write funny answers to your 2 prompts on your phone. English or Spanish!')}</div><div class="hcount">${t('{n} of {m} players done',{n,m:roster.length})}</div>`;
      }else if(G.list[G.vi]){
        const x=G.list[G.vi],r=G.phase==='result'?x.res:null;
        const card=(k,id)=>`<div class="zans ${r?(r.sweep===k?'sweep':''):''}"><div class="ztxt">${blank(x.ans[id])}</div>
          ${r?`<div class="zby">${ctx.chip(P(id))}<b>${r['v'+k]} ${t(r['v'+k]===1?'vote':'votes')}</b><span>+${r['g'+k]}</span></div><div class="zvoters">${Object.entries(r.who).filter(([v,c])=>c===k).map(([v])=>esc(name(v))).join(', ')}</div>`:''}
          ${r&&r.sweep===k?`<div class="zbadge pop">${t('ZINGER!')}</div>`:''}</div>`;
        const voted=Object.keys(G.votes).length,need=voters(x).length;
        body=`<div class="zq"><small>${G.vi+1} / ${G.list.length}</small><b>${esc(x.q[0])}</b><span>${esc(x.q[1])}</span></div>
          <div class="zpair">${card('a',x.a)}<div class="zvs">${t('vs')}</div>${card('b',x.b)}</div>
          ${r?'':`<div class="banner">${t('Vote for the funnier answer on your phone. {n} of {m} voted.',{n:voted,m:need})}</div>`}`;
      }
      return`<div class="topline"><div class="chips">${chips}</div><span class="sp"></span>${['write','vote'].includes(G.phase)?ctx.clock():''}</div><div class="stage" style="gap:16px">${body}</div>`;
    },
    timeout(){if(G.phase==='write')startVote();else if(G.phase==='vote')result();ctx.draw();ctx.push()},
    msg(p,d){
      const id=p.id;
      if(d.a==='ans'&&G.phase==='write'){const x=G.list[d.i|0];if(!x||(x.a!==id&&x.b!==id))return;x.ans[id]=String(d.txt||'').trim().slice(0,80);SND.pop();if(allIn())startVote()}
      else if(d.a==='vote'&&G.phase==='vote'){const x=G.list[G.vi];if(!x||id===x.a||id===x.b||!['a','b'].includes(d.c))return;G.votes[id]=d.c;SND.pop();
        if(voters(x).every(v=>G.votes[v]||!(P(v)&&P(v).connected!==false)))result()}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,base={sc:G.score[me],round:G.round,rounds,bk:G.seq+':'+Object.keys(G.votes).length};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='write'){const m=mine(me);const todo=m.filter(o=>o.x.ans[me]==null);
        return{...base,v:'write',k:'write:'+G.round+':'+todo.length,todo:todo.map(o=>({i:o.i,q:o.x.q})),total:m.length,timed:true}}
      const x=G.list[G.vi];const author=x.a===me||x.b===me;
      return{...base,v:G.phase,k:G.phase+':'+G.round+':'+G.vi+':'+(G.votes[me]||''),q:x.q,A:x.ans[x.a]||'',B:x.ans[x.b]||'',author,voted:G.votes[me]||null,
        res:G.phase==='result'?{ga:me===x.a?x.res.ga:me===x.b?x.res.gb:null}:null,timed:G.phase==='vote'};
    }
  };
}

const phone={render(S,api,el){draw(S,api,el)},update(){}};
function draw(S,api,el){
  const pk=x=>L({en:x[0],es:x[1]});
  const head=`<div class="card hphead"><b>${t('Round {n} of {m}',{n:S.round,m:S.rounds})}</b><span style="font-size:20px">${S.sc}</span></div>`;
  let body='';
  if(S.v==='write'){
    if(S.todo.length){const o=S.todo[0];
      body=`<h1 class="hmsg">${t('Prompt {n} of {m}',{n:S.total-S.todo.length+1,m:S.total})}</h1><div class="zq sm"><b>${esc(pk(o.q))}</b></div>
        <textarea id="zt" maxlength="80" rows="3" placeholder="${t('Your funniest answer (English or Spanish)')}"></textarea>
        <button class="pri wide" id="zs">${t('Send')}</button><p class="muted" style="margin:0">${t('Someone else answers the same prompt. The room votes for the funnier one.')}</p>`;
    }else body=`<h1 class="hmsg">${t('Done! Waiting for the others…')}</h1>`;
  }else if(S.v==='vote'||S.v==='result'){
    const q=`<div class="zq sm"><b>${esc(pk(S.q))}</b></div>`;
    if(S.v==='result')body=`${q}<h1 class="hmsg">${S.res&&S.res.ga!=null?t('You got +{n}!',{n:S.res.ga}):t('Look at the TV!')}</h1>`;
    else if(S.author)body=`${q}<h1 class="hmsg">${t("That's your prompt! Sit back while the room votes.")}</h1>`;
    else body=`${q}<h1 class="hmsg">${S.voted?t('Voted!'):t('Which is funnier?')}</h1>
      <button class="zpick ${S.voted==='a'?'on':''}" data-c="a" ${S.voted?'disabled':''}>${esc(S.A)||'…'}</button>
      <button class="zpick ${S.voted==='b'?'on':''}" data-c="b" ${S.voted?'disabled':''}>${esc(S.B)||'…'}</button>`;
  }else body=`<h1 class="hmsg">${t('Game over!')}</h1>`;
  el.innerHTML=head+body;
  const ta=el.querySelector('#zt');
  if(ta){if(api.mem.zt)ta.value=api.mem.zt;ta.oninput=()=>api.mem.zt=ta.value;
    el.querySelector('#zs').onclick=()=>{const v=ta.value.trim();if(!v){ta.focus();return}api.mem.zt='';el.querySelector('#zs').disabled=true;api.send({a:'ans',i:S.todo[0].i,txt:v})}}
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-c]').forEach(x=>x.disabled=true);b.classList.add('on');api.send({a:'vote',c:b.dataset.c})});
}
function bot(S){
  if(S.v==='write'&&S.todo.length)return{a:'ans',i:S.todo[0].i,txt:pick(BOT)};
  if(S.v==='vote'&&!S.author&&!S.voted)return{a:'vote',c:Math.random()<.5?'a':'b'};
  return null;
}

registerGame({id:'zing',name:'Zinger',tag:'Write funny answers to silly prompts, then vote for the funniest.',players:[3,12],art:ART,bot,
  how:['Each round, everyone gets <b>2 silly prompts</b> on their phone, like "A terrible name for a pet goldfish". Write the funniest answer you can, in <b>English or Spanish</b>.','Every prompt goes to two players. The TV shows both answers side by side, and everyone else votes for the funnier one.','You get <b>100 points per vote</b>. Win every vote and it\'s a <b>ZINGER</b>, worth a bonus. Points double in round 2 and triple in round 3.','Most points at the end wins. Blank answers score nothing, so write something!'],
  howEs:['Cada ronda, todos reciben <b>2 frases chistosas</b> en su teléfono, como "Un nombre terrible para un pez dorado". Escribe la respuesta más graciosa que puedas, en <b>inglés o español</b>.','Cada frase la reciben dos jugadores. La tele muestra las dos respuestas lado a lado y los demás votan por la más graciosa.','Ganas <b>100 puntos por voto</b>. Si te llevas todos los votos es un <b>ZINGER</b>, con puntos extra. Los puntos se duplican en la ronda 2 y se triplican en la 3.','Gana quien tenga más puntos al final. Las respuestas en blanco no ganan nada, ¡así que escribe algo!'],
  settings:[{k:'rounds',label:'Rounds',opts:[[2,'2'],[3,'3']],def:3},{k:'time',label:'Writing time',opts:[[60,'60 sec'],[75,'75 sec'],[90,'90 sec'],[120,'2 min']],def:75}],
  create,phone});
})();
