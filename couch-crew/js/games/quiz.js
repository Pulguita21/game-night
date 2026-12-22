/* Brain Grid: a quiz board. Pick a category and value, everyone races to BUZZ,
   the fastest buzz picks from 4 choices. Questions and choices are in English and Spanish. */
(()=>{
const W=(en,es)=>[en,es];
// each question: [question, [4 choices], index of the right one]; 5 per category, easiest first
const CATS=[
 {n:W('Animals','Animales'),q:[
  [W('Which animal says "moo"?','¿Qué animal dice "mu"?'),[W('Cow','Vaca'),W('Dog','Perro'),W('Duck','Pato'),W('Cat','Gato')],0],
  [W('How many legs does a spider have?','¿Cuántas patas tiene una araña?'),[W('6','6'),W('8','8'),W('10','10'),W('4','4')],1],
  [W('What is a baby kangaroo called?','¿Cómo se llama la cría del canguro?'),[W('Cub','Cachorro'),W('Kid','Cabrito'),W('Joey','Joey'),W('Calf','Becerro')],2],
  [W('Which is the largest animal that has ever lived?','¿Cuál es el animal más grande que ha existido?'),[W('African elephant','Elefante africano'),W('Blue whale','Ballena azul'),W('T. rex','T. rex'),W('Giraffe','Jirafa')],1],
  [W('How many hearts does an octopus have?','¿Cuántos corazones tiene un pulpo?'),[W('1','1'),W('2','2'),W('3','3'),W('8','8')],2]]},
 {n:W('Food','Comida'),q:[
  [W('Guacamole is made mostly from which fruit?','¿De qué fruta se hace principalmente el guacamole?'),[W('Mango','Mango'),W('Avocado','Aguacate'),W('Lime','Limón'),W('Banana','Plátano')],1],
  [W('Which country did pizza come from?','¿De qué país es originaria la pizza?'),[W('Italy','Italia'),W('France','Francia'),W('Spain','España'),W('Greece','Grecia')],0],
  [W('What gives chili peppers their heat?','¿Qué hace que los chiles piquen?'),[W('Sugar','Azúcar'),W('Salt','Sal'),W('Capsaicin','Capsaicina'),W('Vinegar','Vinagre')],2],
  [W('Tortillas are traditionally made from which grain?','¿De qué grano se hacen tradicionalmente las tortillas?'),[W('Rice','Arroz'),W('Oats','Avena'),W('Barley','Cebada'),W('Corn','Maíz')],3],
  [W('Which nut is used to make marzipan?','¿Qué fruto seco se usa para hacer mazapán tradicional?'),[W('Peanut','Cacahuate'),W('Almond','Almendra'),W('Walnut','Nuez'),W('Cashew','Nuez de la India')],1]]},
 {n:W('Around the World','Por el mundo'),q:[
  [W('Which is the largest ocean?','¿Cuál es el océano más grande?'),[W('Atlantic','Atlántico'),W('Indian','Índico'),W('Pacific','Pacífico'),W('Arctic','Ártico')],2],
  [W('What is the capital of Mexico?','¿Cuál es la capital de México?'),[W('Guadalajara','Guadalajara'),W('Mexico City','Ciudad de México'),W('Monterrey','Monterrey'),W('Cancún','Cancún')],1],
  [W('How many continents are there?','¿Cuántos continentes hay (en el modelo de 7)?'),[W('5','5'),W('6','6'),W('7','7'),W('8','8')],2],
  [W('The Amazon River is mostly in which country?','¿En qué país está la mayor parte del río Amazonas?'),[W('Brazil','Brasil'),W('Peru','Perú'),W('Colombia','Colombia'),W('Argentina','Argentina')],0],
  [W('What is the capital of Australia?','¿Cuál es la capital de Australia?'),[W('Sydney','Sídney'),W('Melbourne','Melbourne'),W('Canberra','Canberra'),W('Perth','Perth')],2]]},
 {n:W('Science','Ciencia'),q:[
  [W('Which planet do we live on?','¿En qué planeta vivimos?'),[W('Mars','Marte'),W('Earth','Tierra'),W('Venus','Venus'),W('Jupiter','Júpiter')],1],
  [W('Water freezes at how many degrees Celsius?','¿A cuántos grados Celsius se congela el agua?'),[W('0','0'),W('10','10'),W('32','32'),W('100','100')],0],
  [W('Which planet is known as the Red Planet?','¿Qué planeta es conocido como el planeta rojo?'),[W('Jupiter','Júpiter'),W('Saturn','Saturno'),W('Mars','Marte'),W('Mercury','Mercurio')],2],
  [W('What gas do plants take in from the air?','¿Qué gas toman las plantas del aire?'),[W('Oxygen','Oxígeno'),W('Helium','Helio'),W('Nitrogen','Nitrógeno'),W('Carbon dioxide','Dióxido de carbono')],3],
  [W('What is the chemical symbol for gold?','¿Cuál es el símbolo químico del oro?'),[W('Go','Go'),W('Gd','Gd'),W('Au','Au'),W('Ag','Ag')],2]]},
 {n:W('Sports','Deportes'),q:[
  [W('How many players does a soccer team have on the field?','¿Cuántos jugadores tiene un equipo de fútbol en la cancha?'),[W('9','9'),W('10','10'),W('11','11'),W('12','12')],2],
  [W('In which sport do you hit a home run?','¿En qué deporte se batea un jonrón?'),[W('Baseball','Béisbol'),W('Tennis','Tenis'),W('Golf','Golf'),W('Hockey','Hockey')],0],
  [W('How many points is a touchdown worth?','¿Cuántos puntos vale un touchdown?'),[W('3','3'),W('6','6'),W('7','7'),W('2','2')],1],
  [W('How often are the Summer Olympics held?','¿Cada cuánto se hacen los Juegos Olímpicos de verano?'),[W('Every 2 years','Cada 2 años'),W('Every 3 years','Cada 3 años'),W('Every 4 years','Cada 4 años'),W('Every 5 years','Cada 5 años')],2],
  [W('How long is a marathon, about?','¿Cuánto mide un maratón, más o menos?'),[W('10 km','10 km'),W('21 km','21 km'),W('42 km','42 km'),W('50 km','50 km')],2]]},
 {n:W('The Human Body','El cuerpo humano'),q:[
  [W('How many fingers are on one hand?','¿Cuántos dedos hay en una mano?'),[W('4','4'),W('5','5'),W('6','6'),W('10','10')],1],
  [W('Which organ pumps blood?','¿Qué órgano bombea la sangre?'),[W('Lungs','Pulmones'),W('Brain','Cerebro'),W('Heart','Corazón'),W('Liver','Hígado')],2],
  [W('What is the largest organ of the body?','¿Cuál es el órgano más grande del cuerpo?'),[W('Skin','Piel'),W('Liver','Hígado'),W('Brain','Cerebro'),W('Stomach','Estómago')],0],
  [W('How many teeth does an adult usually have?','¿Cuántos dientes tiene normalmente un adulto?'),[W('20','20'),W('28','28'),W('32','32'),W('36','36')],2],
  [W('Where is the smallest bone in the body?','¿Dónde está el hueso más pequeño del cuerpo?'),[W('Toe','Dedo del pie'),W('Ear','Oído'),W('Nose','Nariz'),W('Finger','Dedo de la mano')],1]]},
 {n:W('Numbers','Números'),q:[
  [W('How many days are in a week?','¿Cuántos días tiene una semana?'),[W('5','5'),W('6','6'),W('7','7'),W('8','8')],2],
  [W('How many minutes are in an hour?','¿Cuántos minutos tiene una hora?'),[W('30','30'),W('60','60'),W('90','90'),W('100','100')],1],
  [W('What is 12 times 12?','¿Cuánto es 12 por 12?'),[W('124','124'),W('132','132'),W('144','144'),W('156','156')],2],
  [W('How many sides does a hexagon have?','¿Cuántos lados tiene un hexágono?'),[W('5','5'),W('6','6'),W('7','7'),W('8','8')],1],
  [W('How many days are in a leap year?','¿Cuántos días tiene un año bisiesto?'),[W('364','364'),W('365','365'),W('366','366'),W('367','367')],2]]},
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="8" width="104" height="74" rx="8" fill="#2a1f6b"/>${[0,1,2,3].map(c=>[0,1,2].map(r=>`<rect x="${14+c*25}" y="${14+r*22}" width="22" height="18" rx="3" fill="${c===2&&r===1?'#2a1f6b':'#5b3cc4'}" stroke="#f4c542" stroke-width="1.5"/>${c===2&&r===1?'':`<text x="${25+c*25}" y="${27+r*22}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="#f4c542">${(r+1)*100}</text>`}`).join('')).join('')}<g transform="translate(94 70)"><circle r="13" fill="#e85d4a" stroke="#fff" stroke-width="3"/><text y="5" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="13" font-weight="700" fill="#fff">?</text></g></svg>`;
const both=x=>x[0]===x[1]?esc(x[0]):`${esc(x[0])}<small>${esc(x[1])}</small>`;
const LET='ABCD';

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const ncat=+set.cats||4,ansSec=+set.time||12;
  const cats=shuffle(CATS).slice(0,ncat);
  const G={phase:'pick',picker:pick(roster),used:cats.map(()=>[false,false,false,false,false]),score:{},cur:null,
    buzz:{},out:{},who:null,liveAt:0,closeAt:0,goAt:0,hold:0,after:null,last:null,seq:0};
  roster.forEach(id=>G.score[id]=0);
  const left=()=>G.used.flat().filter(u=>!u).length;
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function startPick(){G.phase='pick';G.cur=null;G.buzz={};G.out={};G.who=null;G.last=null;G.seq++;if(!left())return finish();ctx.timer(25)}
  function choose(c,r){
    if(G.phase!=='pick'||G.used[c][r])return;G.used[c][r]=true;const q=cats[c].q[r];
    G.cur={c,r,q:q[0],o:q[1],a:q[2],v:(r+1)*100};G.phase='read';G.goAt=Date.now()+3500;G.seq++;ctx.stop();SND.whoosh();
  }
  function openBuzz(){G.phase='buzz';G.buzz={};G.closeAt=0;G.liveAt=Date.now();G.seq++;SND.ding()}
  function reveal(){G.phase='show';G.seq++;ctx.stop();later(4000,startPick)}
  function answer(id,i){
    if(G.phase!=='answer'||id!==G.who||G.hold)return;ctx.stop();const ok=i===G.cur.a;
    G.last={id,i,ok};G.seq++;
    if(ok){G.score[id]+=G.cur.v;G.picker=id;SND.fanfare();G.phase='show';later(3500,startPick)}
    else{G.score[id]-=G.cur.v;G.out[id]=1;SND.buzz();
      const anyone=roster.some(x=>!G.out[x]&&P(x)&&P(x).connected!==false);
      later(1800,()=>{G.last=null;if(anyone)openBuzz();else reveal()})}
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const rows=roster.map(id=>({id,score:G.score[id]})).sort((a,b)=>b.score-a.score);const top=rows[0].score;rows.forEach(r=>r.win=r.score===top);
    setTimeout(()=>ctx.over({title:'{p} wins!',v:{p:rows.filter(r=>r.win).map(r=>name(r.id)).join(' & ')},rows}),1500);
  }
  return{
    start(){startPick()},
    tick(){const now=Date.now();
      if(G.hold&&now>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='read'&&now>=G.goAt){openBuzz();ctx.draw();ctx.push();return}
      if(G.phase==='buzz'){
        if(G.closeAt&&now>=G.closeAt){const ids=Object.keys(G.buzz).sort((a,b)=>G.buzz[a]-G.buzz[b]);G.who=ids[0];G.phase='answer';G.seq++;SND.pop();ctx.timer(ansSec);ctx.draw();ctx.push();return}
        if(!G.closeAt&&now-G.liveAt>10000){reveal();ctx.draw();ctx.push()}
      }
    },
    render(){
      const chips=roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>ctx.chip(P(id),id===G.picker&&G.phase==='pick'||id===G.who&&G.phase==='answer'?'turn':G.out[id]?'out':'',` <em>${G.score[id]}</em>`)).join('');
      let body='';
      if(G.phase==='pick'){
        body=`<div class="qgrid" style="--n:${cats.length}">${cats.map(c=>`<div class="qcat">${both(c.n)}</div>`).join('')}
          ${[0,1,2,3,4].map(r=>cats.map((c,ci)=>`<button class="qcell ${G.used[ci][r]?'used':''}" data-cell="${ci}-${r}" ${G.used[ci][r]?'disabled':''}>${G.used[ci][r]?'':(r+1)*100}</button>`).join('')).join('')}</div>
          <div class="banner">${t('{p}, pick a question on your phone (or tap one here).',{p:esc(name(G.picker))})}</div>`;
      }else if(G.cur){
        const q=G.cur,cat=cats[q.c].n;
        const opts=q.o.map((o,i)=>{const show=G.phase==='show'||(G.last&&G.last.ok);const cls=show&&i===q.a?'right':G.last&&G.last.i===i&&!G.last.ok?'wrong':'';
          return`<div class="qopt ${cls}"><b>${LET[i]}</b><span>${both(o)}</span></div>`}).join('');
        let msg='';
        if(G.phase==='read')msg=t('Read it… the buzzers open in a moment.');
        else if(G.phase==='buzz')msg=Object.keys(G.out).length?t('Wrong! Anyone else? BUZZ!'):t('BUZZ NOW!');
        else if(G.phase==='answer')msg=G.last?(G.last.ok?t('{p} is right! +{v}',{p:esc(name(G.last.id)),v:q.v}):t('{p} is wrong. −{v}',{p:esc(name(G.last.id)),v:q.v})):t('{p} buzzed first ({s}s). Pick A, B, C or D on your phone.',{p:esc(name(G.who)),s:(G.buzz[G.who]/1000).toFixed(2)});
        else if(G.phase==='show')msg=G.last&&G.last.ok?t('{p} is right! +{v}',{p:esc(name(G.last.id)),v:q.v}):t('The answer was {a}.',{a:LET[q.a]});
        body=`<div class="qcard ${G.phase==='buzz'?'live':''}"><small>${esc(cat[0])}${cat[0]===cat[1]?'':' / '+esc(cat[1])} · ${q.v}</small><b>${esc(q.q[0])}</b><span>${esc(q.q[1])}</span></div>
          <div class="qopts">${opts}</div><div class="banner ${G.phase==='buzz'?'pop':''}">${msg}</div>`;
      }
      return`<div class="topline"><div class="chips">${chips}</div><span class="sp"></span>${['pick','answer'].includes(G.phase)&&!G.hold?ctx.clock():''}</div><div class="stage" style="gap:14px">${body}</div>`;
    },
    mounted(){$$('[data-cell]').forEach(b=>b.onclick=()=>{const[c,r]=b.dataset.cell.split('-').map(Number);choose(c,r);ctx.draw();ctx.push()})},
    timeout(){
      if(G.phase==='pick'){const open=[];G.used.forEach((col,c)=>col.forEach((u,r)=>{if(!u)open.push([c,r])}));if(open.length){const[c,r]=pick(open);choose(c,r)}}
      else if(G.phase==='answer'&&!G.hold)answer(G.who,-1);
      ctx.draw();ctx.push();
    },
    msg(p,d){
      const id=p.id;
      if(d.a==='cell'&&id===G.picker)choose(d.c|0,d.r|0);
      else if(d.a==='buzz'){if(G.phase!=='buzz'||G.out[id]||G.buzz[id]!=null)return;
        G.buzz[id]=Math.max(80,Math.min(9000,+d.rt||9000));SND.pop();
        const can=roster.filter(x=>!G.out[x]).length;if(!G.closeAt)G.closeAt=Date.now()+1000;if(Object.keys(G.buzz).length>=can)G.closeAt=Date.now()}
      else if(d.a==='ans')answer(id,d.i|0);
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,q=G.cur;
      const base={sc:G.score[me],cats:cats.map(c=>c.n),used:G.used,picker:G.picker===me,pname:name(G.picker),bk:G.seq,
        q:q?{q:q.q,o:q.o,v:q.v,cat:cats[q.c].n}:null,out:!!G.out[me],buzzed:G.buzz[me]!=null,who:name(G.who),mine:G.phase==='answer'&&G.who===me&&!G.hold,
        last:G.last?{ok:G.last.ok,me:G.last.id===me}:null,a:G.phase==='show'||(G.last&&G.last.ok)?q.a:null};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      return{...base,v:G.phase,k:G.phase+':'+G.seq,timed:(G.phase==='pick'&&base.picker)||base.mine};
    }
  };
}

const phone={render(S,api,el){draw(S,api,el)},update(){}};
function draw(S,api,el){
  const pk=x=>L({en:x[0],es:x[1]});
  const head=`<div class="card hphead"><b>${t('Your score')}</b><span style="font-size:22px">${S.sc}</span></div>`;
  let body='';
  if(S.v==='pick'){
    if(S.picker)body=`<h1 class="hmsg">${t('Your pick! Choose a question:')}</h1><div class="qgrid sm" style="--n:${S.cats.length}">${S.cats.map(c=>`<div class="qcat">${esc(pk(c))}</div>`).join('')}
      ${[0,1,2,3,4].map(r=>S.cats.map((c,ci)=>`<button class="qcell ${S.used[ci][r]?'used':''}" data-c="${ci}" data-r="${r}" ${S.used[ci][r]?'disabled':''}>${S.used[ci][r]?'':(r+1)*100}</button>`).join('')).join('')}</div>`;
    else body=`<h1 class="hmsg">${t('{p} is picking a question…',{p:esc(S.pname)})}</h1>`;
  }else if(S.q){
    const qc=`<div class="qcard sm"><small>${esc(pk(S.q.cat))} · ${S.q.v}</small><b>${esc(pk(S.q.q))}</b></div>`;
    if(S.v==='read')body=`${qc}<h1 class="hmsg">${t('Get ready to buzz…')}</h1><button class="pbuzz" disabled>${t('BUZZ')}</button>`;
    else if(S.v==='buzz'){
      if(S.out)body=`${qc}<h1 class="hmsg">${t("You missed this one. Others can buzz.")}</h1>`;
      else body=`${qc}<button class="pbuzz ${S.buzzed?'':'live'}" id="pbuzz" ${S.buzzed?'disabled':''}>${S.buzzed?'✓':t('BUZZ')}</button>`;
    }else if(S.v==='answer'&&S.mine)body=`${qc}<h1 class="hmsg">${t('Pick your answer:')}</h1><div class="qopts sm">${S.q.o.map((o,i)=>`<button class="qopt" data-i="${i}"><b>${LET[i]}</b><span>${esc(pk(o))}</span></button>`).join('')}</div>`;
    else{
      const res=S.last&&S.last.me?(S.last.ok?`<h1 class="hmsg" style="color:#23742f">${t('Right!')}</h1>`:`<h1 class="hmsg" style="color:#b33">${t('Wrong!')}</h1>`):'';
      body=`${qc}${res||`<h1 class="hmsg">${S.v==='answer'?t('{p} is answering…',{p:esc(S.who)}):''}</h1>`}<div class="qopts sm">${S.q.o.map((o,i)=>`<div class="qopt ${S.a===i?'right':''}"><b>${LET[i]}</b><span>${esc(pk(o))}</span></div>`).join('')}</div>`;
    }
  }else if(S.v==='end')body=`<h1 class="hmsg">${t('Game over!')}</h1>`;
  el.innerHTML=head+body;
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-c]').forEach(x=>x.disabled=true);api.send({a:'cell',c:+b.dataset.c,r:+b.dataset.r})});
  el.querySelectorAll('.qopt[data-i]').forEach(b=>b.onclick=()=>{el.querySelectorAll('.qopt[data-i]').forEach(x=>x.disabled=true);b.classList.add('chosen');api.send({a:'ans',i:+b.dataset.i})});
  const bz=el.querySelector('#pbuzz');
  if(bz){const t0=performance.now();bz.onpointerdown=e=>{e.preventDefault();if(bz.disabled)return;bz.disabled=true;bz.textContent='✓';bz.classList.remove('live');api.send({a:'buzz',rt:Math.round(performance.now()-t0)})}}
}

function bot(S){
  if(S.v==='pick'&&S.picker){const o=[];S.used.forEach((col,c)=>col.forEach((u,r)=>{if(!u)o.push([c,r])}));const[c,r]=pick(o);return{a:'cell',c,r}}
  if(S.v==='buzz'&&!S.out&&!S.buzzed&&Math.random()<.8)return{a:'buzz',rt:450+Math.floor(Math.random()*900)};
  if(S.mine){const q=CATS.flatMap(c=>c.q).find(x=>x[0][0]===S.q.q[0]);const right=q?q[2]:0;return{a:'ans',i:Math.random()<.65?right:Math.floor(Math.random()*4)}}
  return null;
}

registerGame({id:'quiz',name:'Brain Grid',tag:'A quiz board: pick a category, buzz in first, and choose the right answer.',players:[2,10],art:ART,bot,
  how:['The TV shows a board of categories and point values. Every question and choice is in <b>English and Spanish</b>.','The picker chooses a square on their phone. After a moment to read, everyone gets a big <b>BUZZ</b> button. The fastest tap answers (each phone times its own tap, so slow Wi-Fi doesn\'t matter).','The buzzer picks <b>A, B, C or D</b>. Right: win the points and pick next. Wrong: lose the points, and everyone else can buzz again.','When the board is empty, the highest score wins.'],
  howEs:['La tele muestra un tablero de categorías y puntos. Cada pregunta y opción está en <b>inglés y español</b>.','Quien elige escoge una casilla en su teléfono. Después de un momento para leer, todos tienen un gran botón <b>BUZZ</b>. El toque más rápido responde (cada teléfono mide su propio toque, así que el Wi-Fi lento no importa).','Quien tocó primero elige <b>A, B, C o D</b>. Si acierta, gana los puntos y elige la siguiente. Si falla, pierde los puntos y los demás pueden tocar otra vez.','Cuando se acaba el tablero, gana el puntaje más alto.'],
  settings:[{k:'cats',label:'Categories',opts:[[3,'3'],[4,'4'],[5,'5']],def:4},{k:'time',label:'Answer time',opts:[[8,'8 sec'],[12,'12 sec'],[20,'20 sec']],def:12}],
  create,phone});
})();
