/* Midnight Coop: hidden roles. Sneaky Foxes hide among the Hens. Each night the Foxes pick a hen
   to carry off, the Owl peeks at one player and the Vet guards one. Each day everyone argues and votes
   someone out of the coop. Hens win when every Fox is gone; Foxes win when they match the Hens. */
(()=>{
const ROLES={
  fox:{n:'Fox',e:'🦊',c:'#e8590c',side:'fox'},
  owl:{n:'Owl',e:'🦉',c:'#7048e8',side:'hen'},
  vet:{n:'Vet',e:'🩺',c:'#0ca678',side:'hen'},
  hen:{n:'Hen',e:'🐔',c:'#f2b705',side:'hen'},
};
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect width="120" height="90" rx="10" fill="#1f2a4a"/><circle cx="96" cy="20" r="11" fill="#f8f1c8"/><circle cx="91" cy="17" r="10" fill="#1f2a4a"/><path d="M18 84V48l26-20 26 20v36z" fill="#b5562e"/><path d="M12 50l32-26 32 26" fill="none" stroke="#7a3518" stroke-width="6" stroke-linecap="round"/><rect x="34" y="58" width="20" height="26" rx="3" fill="#3b1d0f"/><circle cx="44" cy="44" r="6" fill="#f6d365"/><path d="M84 84c0-10 4-18 12-20l-2-10 7 7 7-7-2 10c8 2 12 10 12 20z" fill="#e8590c"/><circle cx="96" cy="72" r="1.8" fill="#1d1d1d"/><circle cx="104" cy="72" r="1.8" fill="#1d1d1d"/><path d="M97 78h6l-3 3z" fill="#1d1d1d"/></svg>`;

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',isBot=id=>P(id)&&P(id).bot;
  const n=roster.length,nf=n>=12?3:n>=8?2:1;
  const G={phase:'brief',day:0,role:{},alive:new Set(roster),ready:new Set(),night:{},peeks:{},lastVet:null,dawn:null,votes:{},callers:new Set(),out:null,seq:0,reveal:+set.reveal!==0,hold:0,after:null,log:[]};
  const pool=[...Array(nf).fill('fox'),'owl',...(n>=6?['vet']:[])];while(pool.length<n)pool.push('hen');
  const deal=shuffle(pool);shuffle(roster).forEach((id,i)=>G.role[id]=deal[i]);
  const living=()=>roster.filter(id=>G.alive.has(id)),foxes=()=>living().filter(id=>G.role[id]==='fox');
  const has=r=>living().some(id=>G.role[id]===r);
  const on=id=>P(id)&&P(id).connected;
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function startNight(){
    G.day++;G.phase='night';G.night={};G.seq++;ctx.timer(+set.night||45);SND.whoosh();
  }
  // everyone alive taps something at night so nobody can tell who has a power by watching
  const nightDone=()=>living().every(id=>G.night[id]!==undefined||!on(id));
  function endNight(){
    if(G.phase!=='night')return;ctx.stop();
    const tally={};foxes().forEach(id=>{const v=G.night[id];if(v&&G.alive.has(v)&&G.role[v]!=='fox')tally[v]=(tally[v]||0)+1});
    let target=null;const mx=Math.max(0,...Object.values(tally));
    if(mx>0)target=pick(Object.keys(tally).filter(k=>tally[k]===mx));
    else{const prey=living().filter(id=>G.role[id]!=='fox');target=prey.length?pick(prey):null} // foxes always strike
    const vet=living().find(id=>G.role[id]==='vet'),guard=vet?G.night[vet]:null;
    if(vet)G.lastVet=guard||null;
    const owl=living().find(id=>G.role[id]==='owl');
    if(owl&&G.night[owl]&&G.alive.has(G.night[owl])){const x=G.night[owl];G.peeks[owl]=G.peeks[owl]||[];G.peeks[owl].push({id:x,fox:G.role[x]==='fox'})}
    if(target&&guard===target){G.dawn={saved:true}}
    else if(target){G.alive.delete(target);G.dawn={who:target};G.log.push({id:target,how:'night',day:G.day})}
    else G.dawn={none:true};
    G.phase='dawn';G.seq++;SND[G.dawn.who?'crack':'ding']();
    later(6500,()=>{if(!checkWin())startDay()});
  }
  function startDay(){G.phase='day';G.ready=new Set();G.seq++;ctx.timer((+set.talk||3)*60)}
  function startVote(){if(G.phase!=='day')return;G.phase='vote';G.votes={};G.seq++;ctx.timer(40);SND.drum()}
  const voteDone=()=>living().every(id=>G.votes[id]!==undefined||!on(id));
  function endVote(){
    if(G.phase!=='vote')return;ctx.stop();
    const tl={};Object.values(G.votes).forEach(v=>{if(v)tl[v]=(tl[v]||0)+1});
    const skips=Object.values(G.votes).filter(v=>v==='').length;
    const mx=Math.max(0,...Object.values(tl)),top=Object.keys(tl).filter(k=>tl[k]===mx);
    G.tally=tl;G.skips=skips;
    if(mx>0&&top.length===1&&mx>skips){G.out=top[0];G.alive.delete(G.out);G.log.push({id:G.out,how:'vote',day:G.day});SND.crack()}
    else{G.out=null;SND.buzz()}
    G.phase='verdict';G.seq++;
    later(7000,()=>{if(!checkWin())startNight()});
  }
  function checkWin(){
    const f=foxes().length,h=living().length-f;
    if(f===0)return finish('hen');if(f>=h)return finish('fox');return false;
  }
  function finish(side){
    G.phase='end';G.win=side;G.seq++;ctx.stop();SND.fanfare();ctx.draw();ctx.push();
    const rows=roster.map(id=>({id,score:`${ROLES[G.role[id]].e} ${t(ROLES[G.role[id]].n)}${G.alive.has(id)?'':' · '+t('out')}`,win:ROLES[G.role[id]].side===side})).sort((a,b)=>b.win-a.win);
    setTimeout(()=>ctx.over({title:side==='fox'?'The Foxes win!':'The Hens win!',sub:t(side==='fox'?'The Foxes ate well tonight.':'Every Fox has been chased off.'),rows}),2500);
    return true;
  }
  const chips=(f)=>`<div class="chips" style="justify-content:center">${roster.map(id=>{const dead=!G.alive.has(id);
    const tag=dead?` <em>${G.reveal?ROLES[G.role[id]].e+' '+t(ROLES[G.role[id]].n):'💤'}</em>`:(f?f(id):'');
    return ctx.chip(P(id),dead?'out':'',tag)}).join('')}</div>`;
  const status=()=>`<span class="pill">${['day','vote','verdict','dawn'].includes(G.phase)?t('Day {n}',{n:G.day}):t('Night {n}',{n:Math.max(1,G.day)})}</span><span class="pill">🦊 × ${foxes().length} · ${t('{n} left in the coop',{n:living().length})}</span>`;
  return{
    start(){G.phase='brief';G.seq++;ctx.timer(30)},
    tick(){
      if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='night'&&nightDone()){endNight();ctx.draw();ctx.push()}
      else if(G.phase==='vote'&&voteDone()){endVote();ctx.draw();ctx.push()}
    },
    render(){
      const head=`<div class="topline">${status()}<span class="sp"></span>${['brief','night','day','vote'].includes(G.phase)?ctx.clock():''}</div>`;
      if(G.phase==='brief')return`${head}<div class="stage coopnight"><h1>${t('Check your phone, secretly')}</h1>
        <h2>${t(nf===1?'Somewhere in this coop hides one sneaky Fox.':'Somewhere in this coop hide {n} sneaky Foxes.',{n:nf})} ${t(n>=6?'There is also a wise Owl and a caring Vet.':'There is also a wise Owl.')}</h2>${ART.replace('<svg','<svg style="width:220px"')}
        ${chips(id=>G.ready.has(id)?' ✓':'')}</div>`;
      if(G.phase==='night')return`${head}<div class="stage coopnight"><div class="moon">🌙</div><h1>${t('Night falls on the coop…')}</h1>
        <h2>${t('Everyone: look at your phone and tap your choice. Keep your face still!')}</h2>
        ${chips(id=>G.night[id]!==undefined?' ✓':'')}</div>`;
      if(G.phase==='dawn'){const d=G.dawn;
        const msg=d.who?t('The sun comes up… {p} was carried off by a Fox!',{p:esc(name(d.who))}):d.saved?t('The sun comes up… the Fox struck, but the Vet saved them!'):t('The sun comes up… a quiet night.');
        return`${head}<div class="stage"><div class="moon">☀️</div><div class="banner pop" style="background:${d.who?'#e8590c':'#0ca678'};border-color:transparent;color:#fff">${msg}</div>
          ${d.who&&G.reveal?`<h1>${t('{p} was a {r}',{p:esc(name(d.who)),r:ROLES[G.role[d.who]].e+' '+t(ROLES[G.role[d.who]].n)})}</h1>`:''}${chips()}</div>`}
      if(G.phase==='day')return`${head}<div class="stage"><h1>${t('Day {n}: who is the Fox?',{n:G.day})}</h1>
        <h2>${t('Talk it out. Accuse, defend, bluff. Tap "Ready to vote" on your phone when you are done talking.')}</h2>
        ${chips(id=>G.ready.has(id)?' 🗳️':'')}</div>`;
      if(G.phase==='vote')return`${head}<div class="stage"><h1>${t('Vote! Who leaves the coop?')}</h1><h2>${t('Vote on your phone. A tie or too many skips means nobody leaves.')}</h2>
        ${chips(id=>G.votes[id]!==undefined?' ✓':'')}</div>`;
      if(G.phase==='verdict'){const o=G.out;
        const rows=Object.entries(G.tally).sort((a,b)=>b[1]-a[1]).map(([id,v])=>`<span class="pill">${esc(name(id))}: ${v}</span>`).join('')+(G.skips?`<span class="pill">${t('Skip')}: ${G.skips}</span>`:'');
        return`${head}<div class="stage"><div class="banner pop">${o?t('The coop chased out {p}!',{p:esc(name(o))}):t('No agreement. Nobody leaves today.')}</div>
          ${o&&G.reveal?`<h1>${t('{p} was a {r}',{p:esc(name(o)),r:ROLES[G.role[o]].e+' '+t(ROLES[G.role[o]].n)})}</h1>`:''}<div class="chips" style="justify-content:center">${rows}</div>${chips()}</div>`}
      const w=G.win;return`${head}<div class="stage"><div class="banner pop" style="background:${w==='fox'?'#e8590c':'#f2b705'};border-color:transparent;color:#fff">${t(w==='fox'?'The Foxes win!':'The Hens win!')}</div>
        <div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),ROLES[G.role[id]].side===w?'turn':'',` <em>${ROLES[G.role[id]].e} ${t(ROLES[G.role[id]].n)}</em>`)).join('')}</div></div>`;
    },
    timeout(){
      if(G.phase==='brief'){startNight()}
      else if(G.phase==='night')endNight();
      else if(G.phase==='day')startVote();
      else if(G.phase==='vote')endVote();
      ctx.draw();ctx.push();
    },
    left(){},
    msg(p,d){
      const me=p.id,alive=G.alive.has(me),r=G.role[me];
      if(d.a==='ready'&&G.phase==='brief'){G.ready.add(me);if(roster.filter(on).every(id=>G.ready.has(id))){startNight();ctx.draw();ctx.push()}else{ctx.draw();ctx.pushOne(p)}return}
      if(!alive)return;
      if(d.a==='night'&&G.phase==='night'&&G.night[me]===undefined){
        const x=d.id||'';
        if(x&&(!G.alive.has(x)))return;
        if(r==='fox'&&x&&G.role[x]==='fox')return;
        if(r==='vet'&&x&&x===G.lastVet)return;
        if((r==='owl')&&x===me)return;
        G.night[me]=x;SND.tick();
        if(nightDone())endNight();
      }
      else if(d.a==='talked'&&G.phase==='day'){G.ready.add(me);if(G.ready.size>living().filter(on).length/2)startVote()}
      else if(d.a==='vote'&&G.phase==='vote'&&G.votes[me]===undefined){const x=d.id||'';if(x&&(!G.alive.has(x)||x===me))return;G.votes[me]=x;SND.tick();if(voteDone())endVote()}
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,r=G.role[me],alive=G.alive.has(me);
      const others=living().filter(id=>id!==me).map(id=>({id,name:name(id),color:P(id).color,fox:r==='fox'&&G.role[id]==='fox'}));
      const base={role:r,alive,day:G.day,bk:G.seq,mates:r==='fox'?roster.filter(id=>id!==me&&G.role[id]==='fox').map(name):[],peeks:r==='owl'?(G.peeks[me]||[]).map(x=>({name:name(x.id),fox:x.fox})):[],nf};
      if(G.phase==='brief')return{...base,v:'brief',k:'b'+(G.ready.has(me)?'r':'')};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false,win:G.win,mine:ROLES[r].side===G.win};
      if(!alive)return{...base,v:'out',k:'out:'+G.phase+G.seq,timed:false,roles:roster.map(id=>({name:name(id),role:G.role[id],alive:G.alive.has(id)}))};
      if(G.phase==='night'){
        const done=G.night[me]!==undefined;
        let opts=others;
        if(r==='fox')opts=others.filter(o=>!o.fox);
        if(r==='vet')opts=[{id:me,name:name(me)+' ('+t('you')+')',color:P(me).color},...others].filter(o=>o.id!==G.lastVet);
        const plan=r==='fox'?foxes().filter(id=>id!==me&&G.night[id]).map(id=>({by:name(id),who:name(G.night[id])})):[];
        return{...base,v:'night',k:'n'+G.day+(done?'d':'')+(r==='fox'?plan.length:''),opts,done,plan};
      }
      if(G.phase==='dawn')return{...base,v:'dawn',k:'dawn'+G.day,timed:false,dawn:G.dawn.who?{who:name(G.dawn.who),me:G.dawn.who===me}:G.dawn};
      if(G.phase==='day')return{...base,v:'day',k:'day'+G.day+(G.ready.has(me)?'r':''),done:G.ready.has(me)};
      if(G.phase==='vote')return{...base,v:'vote',k:'vote'+G.day+(G.votes[me]!==undefined?'v':''),done:G.votes[me]!==undefined,others};
      return{...base,v:'verdict',k:'ver'+G.day,timed:false,out:G.out?name(G.out):''};
    }
  };
}

const roleCard=S=>{const R=ROLES[S.role];
  const extra=S.role==='fox'?(S.mates.length?t('Your fellow Fox: {p}',{p:S.mates.map(esc).join(', ')}):t('You are the only Fox. Good luck!'))
    :S.role==='owl'?t('Each night, peek at one player to learn if they are a Fox.')
    :S.role==='vet'?t('Each night, guard one player (you can pick yourself, but not the same one two nights in a row).')
    :t('You have no night power. Use your eyes and ears!');
  return`<div class="secret coopcard" style="--rc:${R.c}"><span class="cover">${t('Tap to show')}</span><small>${t('Your secret role')}</small><b>${R.e} ${t(R.n)}</b>
    <small>${t(R.side==='fox'?'Team Fox: carry off the Hens without getting caught.':'Team Hen: find and vote out every Fox.')}</small><small>${extra}</small>
    ${S.peeks.length?`<small>${S.peeks.map(x=>`${esc(x.name)}: ${x.fox?'🦊 '+t('Fox!'):'🐔 '+t('not a Fox')}`).join(' · ')}</small>`:''}<small style="opacity:.7">${t('Tap to hide')}</small></div>`};
const list=(opts,attr)=>`<div class="list">${opts.map(o=>`<button data-${attr}="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`;
const phone={
  render(S,api,el){
    const card=roleCard(S);let body='';
    if(S.v==='brief')body=`<p class="muted" style="margin:0">${t('Keep your role secret. Hold your phone close.')}</p><div class="grow"></div>${S.k.endsWith('r')?`<p class="muted" style="text-align:center">${t('Waiting for everyone…')}</p>`:`<button class="pri wide" id="ok">${t('Got it')}</button>`}`;
    else if(S.v==='night'){
      if(S.done)body=`<div class="center"><h1 class="hmsg">🌙 ${t('Done. Sleep tight…')}</h1><p class="muted">${t('Wait for morning.')}</p></div>`;
      else if(S.role==='fox')body=`<h1 class="hmsg">🦊 ${t('Pick a Hen to carry off')}</h1>${S.plan.length?`<p class="muted" style="margin:0">${S.plan.map(x=>t('{a} wants {b}',{a:esc(x.by),b:esc(x.who)})).join(' · ')}</p>`:''}${list(S.opts,'n')}`;
      else if(S.role==='owl')body=`<h1 class="hmsg">🦉 ${t('Who do you want to peek at?')}</h1>${list(S.opts,'n')}`;
      else if(S.role==='vet')body=`<h1 class="hmsg">🩺 ${t('Who do you want to guard tonight?')}</h1>${list(S.opts,'n')}`;
      else body=`<h1 class="hmsg">🐔 ${t('Who seems sneaky? Tap a hunch')}</h1><p class="muted" style="margin:0">${t('This does nothing, it just keeps everyone tapping so nobody can tell who has a power.')}</p>${list(S.opts,'n')}`;
    }
    else if(S.v==='dawn'){const d=S.dawn;body=`<div class="center"><h1 class="hmsg">☀️ ${d.who?(d.me?t('Oh no, the Fox got you!'):t('{p} was carried off!',{p:esc(d.who)})):d.saved?t('The Vet saved someone!'):t('A quiet night.')}</h1></div>`}
    else if(S.v==='day')body=S.done?`<div class="center"><h1 class="hmsg">🗳️ ${t('Waiting for the vote…')}</h1><p class="muted">${t('Voting starts when most of the coop is ready.')}</p></div>`
      :`<h1 class="hmsg">${t('Talk it out!')}</h1><p class="muted" style="margin:0">${t('Who is acting weird? Share what you know (or pretend to).')}</p><div class="grow"></div><button class="pri wide" id="talked">${t('Ready to vote')}</button>`;
    else if(S.v==='vote')body=S.done?`<div class="center"><h1 class="hmsg">${t('Vote in')}</h1><p class="muted">${t('Waiting for the others…')}</p></div>`
      :`<h1 class="hmsg">${t('Who leaves the coop?')}</h1>${list(S.others,'v')}<button id="skip">${t('Skip vote')}</button>`;
    else if(S.v==='verdict')body=`<div class="center"><h1 class="hmsg">${S.out?t('{p} is out!',{p:esc(S.out)}):t('Nobody leaves today.')}</h1></div>`;
    else if(S.v==='out')body=`<div class="center"><h1 class="hmsg">💤 ${t("You're out of the coop")}</h1><p class="muted">${t('Stay quiet and enjoy the show. Here is who is who:')}</p></div>
      <div class="list">${S.roles.map(x=>`<div class="card" style="padding:8px 12px;${x.alive?'':'opacity:.55'}">${ROLES[x.role].e} <b>${esc(x.name)}</b> · ${t(ROLES[x.role].n)}</div>`).join('')}</div>`;
    else body=`<div class="center"><h1 class="hmsg">${t(S.mine?'Your side wins!':'Your side lost this one')}</h1></div>`;
    el.innerHTML=(S.v==='out'||S.v==='end'?'':card)+body;
    const ok=el.querySelector('#ok');if(ok)ok.onclick=()=>{ok.disabled=true;api.sure({a:'ready'})};
    el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-n]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'night',id:b.dataset.n})});
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v],#skip').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');api.sure({a:'vote',id:b.dataset.v})});
    const sk=el.querySelector('#skip');if(sk)sk.onclick=()=>{el.querySelectorAll('[data-v],#skip').forEach(x=>x.disabled=true);api.sure({a:'vote',id:''})};
    const tk=el.querySelector('#talked');if(tk)tk.onclick=()=>{tk.disabled=true;api.sure({a:'talked'})};
  },
  update(){},
  timeup(S,api){if(S.v==='brief'&&!S.k.endsWith('r'))api.send({a:'ready'})}
};
// bots play along: foxes hunt hens, everyone else picks at random, votes are random but never a fellow fox
function bot(S){
  if(S.v==='brief'&&!S.k.endsWith('r'))return{a:'ready'};
  if(S.v==='night'&&!S.done&&S.opts.length)return{a:'night',id:pick(S.opts).id};
  if(S.v==='day'&&!S.done)return{a:'talked'};
  if(S.v==='vote'&&!S.done){const o=S.others.filter(x=>!x.fox);return{a:'vote',id:o.length&&Math.random()<.85?pick(o).id:''}}
  return null;
}
registerGame({id:'coop',name:'Midnight Coop',tag:'Sneaky Foxes hide among the Hens. Find them before they eat the coop.',players:[5,12],art:ART,bot,
  how:['Everyone secretly gets a role on their phone: 🦊 <b>Fox</b>, 🐔 <b>Hen</b>, 🦉 <b>Owl</b> (peeks at one player each night) or 🩺 <b>Vet</b> (guards one player each night). Foxes know each other.','<b>Night:</b> everyone taps something on their phone, so nobody can tell who has a power. The Foxes pick a Hen to carry off.','<b>Morning:</b> the TV says who was taken (unless the Vet guarded them).','<b>Day:</b> talk it out, then vote someone out of the coop. A tie means nobody leaves.','Hens win when every Fox is gone. Foxes win when there are as many Foxes as Hens left.'],
  howEs:['Cada quien recibe en secreto un papel en su teléfono: 🦊 <b>Zorro</b>, 🐔 <b>Gallina</b>, 🦉 <b>Búho</b> (espía a un jugador cada noche) o 🩺 <b>Veterinario</b> (protege a un jugador cada noche). Los zorros se conocen entre sí.','<b>Noche:</b> todos tocan algo en su teléfono, así nadie sabe quién tiene un poder. Los zorros eligen una gallina para llevársela.','<b>Mañana:</b> la tele dice a quién se llevaron (a menos que el veterinario lo haya protegido).','<b>Día:</b> platíquenlo y voten para sacar a alguien del gallinero. Un empate significa que nadie sale.','Las gallinas ganan cuando no queda ningún zorro. Los zorros ganan cuando hay tantos zorros como gallinas.'],
  settings:[{k:'talk',label:'Talk time',opts:[[2,'2 min'],[3,'3 min'],[5,'5 min']],def:3},{k:'night',label:'Night time',opts:[[30,'30 sec'],[45,'45 sec'],[60,'60 sec']],def:45},
    {k:'reveal',label:'Show role when out',help:'When someone is carried off or voted out, the TV shows what they were. Turn off for a harder game.',opts:[[1,'Yes'],[0,'No']],def:1}],
  create,phone});
})();
