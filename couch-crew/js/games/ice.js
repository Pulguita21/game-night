/* Thin Ice: a bluffing card game on a frozen lake. Each round names "today's treat" (acorns,
   berries or pinecones). Players lay 1-3 cards face down and claim they're all that treat. The next player can call
   "Bluff!". Whoever was wrong steps out further on the ice: every step makes it likelier to break. */
(()=>{
const FISH={T:{en:'Acorn',p:'Acorns',es:'Bellota',ps:'Bellotas',c:'#8d5a2b'},S:{en:'Berry',p:'Berries',es:'Baya',ps:'Bayas',c:'#c2185b'},P:{en:'Pinecone',p:'Pinecones',es:'Piña de pino',ps:'Piñas de pino',c:'#6d4c2f'},L:{en:'Golden Snowflake',p:'Golden Snowflakes',es:'Copo dorado',ps:'Copos dorados',c:'#d4a017'}};
const fishSVG=k=>({
  T:`<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M18 16c0-8 24-8 24 0z" fill="#6d4c2f"/><path d="M18 15h24v3H18z" fill="#5a3d22"/><path d="M30 6v-4" stroke="#5a3d22" stroke-width="3" stroke-linecap="round"/><path d="M20 18h20c0 10-4 18-10 20-6-2-10-10-10-20z" fill="#b07a3e"/><path d="M24 22c1 6 3 10 5 12" stroke="#fff6" stroke-width="2" fill="none"/></svg>`,
  S:`<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M30 10c4-6 10-6 14-4-4 1-8 3-10 6z" fill="#3aa676"/><circle cx="22" cy="24" r="9" fill="#c2185b"/><circle cx="36" cy="22" r="9" fill="#d81b60"/><circle cx="29" cy="31" r="8" fill="#ad1457"/><circle cx="19" cy="21" r="2" fill="#fff9"/><circle cx="33" cy="19" r="2" fill="#fff9"/><path d="M29 16l1-6" stroke="#3aa676" stroke-width="2"/></svg>`,
  P:`<svg viewBox="0 0 60 40" aria-hidden="true"><path d="M30 2c8 4 12 14 12 22s-6 14-12 14-12-6-12-14 4-18 12-22z" fill="#8d5a2b"/><path d="M20 14h20M18 22h24M19 30h22M26 6l-6 30M34 6l6 30M30 2v36" stroke="#5a3d22" stroke-width="1.6" fill="none"/></svg>`,
  L:`<svg viewBox="0 0 60 40" aria-hidden="true"><g stroke="#d4a017" stroke-width="3.4" stroke-linecap="round"><path d="M30 3v34M15 11l30 18M45 11L15 29"/><path d="M30 9l-4-4M30 9l4-4M30 31l-4 4M30 31l4 4M19 13l-5 0M19 13l-1-5M41 27l5 0M41 27l1 5M41 13l5 0M41 13l1-5M19 27l-5 0M19 27l-1 5" stroke-width="2.4"/></g><circle cx="30" cy="20" r="4" fill="#f4c542"/></svg>`}[k]);
const card=(k,cls='',w)=>k?`<div class="fcard ${cls}"${w?` style="--w:${w}px"`:''}>${fishSVG(k)}<span>${FISH[k].en}</span></div>`:`<div class="fcard back ${cls}"${w?` style="--w:${w}px"`:''}></div>`;
const ONE=k=>LANG==='es'?FISH[k].es:FISH[k].en,MANY=k=>LANG==='es'?FISH[k].ps:FISH[k].p,NK=(k,n)=>(n===1?ONE(k):MANY(k)).toLowerCase();
const CNAME=i=>{const c=CRIT[i%CRIT.length];return LANG==='es'?c[1]:c[0]};
const CRIT=[['Otter','Nutria','#8d6e63','round'],['Moose','Alce','#6d4c41','antler'],['Arctic hare','Liebre ártica','#b0bec5','long'],['Lynx','Lince','#c49a6c','point'],['Walrus','Morsa','#a1887f','none'],['Beaver','Castor','#795548','round'],['Snowy owl','Búho nival','#cfd8dc','tuft'],['Fox','Zorro','#e07b39','point']];
function critter(i,size=64){
  const [, ,c,e]=CRIT[i%CRIT.length];
  const ears={round:`<circle cx="18" cy="18" r="8" fill="${c}"/><circle cx="46" cy="18" r="8" fill="${c}"/>`,point:`<path d="M12 26l4-20 12 12zM52 26l-4-20-12 12z" fill="${c}"/><path d="M15 10l1 8 5-3z" fill="#222"/><path d="M49 10l-1 8-5-3z" fill="#222"/>`,
    long:`<ellipse cx="22" cy="10" rx="5" ry="14" fill="${c}"/><ellipse cx="42" cy="10" rx="5" ry="14" fill="${c}"/>`,antler:`<path d="M18 20l-6-14m6 14l-14-6m14 6l2-14M46 20l6-14m-6 14l14-6m-14 6l-2-14" stroke="#c8a165" stroke-width="4" stroke-linecap="round"/>`,
    tuft:`<path d="M16 20l2-12 8 8zM48 20l-2-12-8 8z" fill="${c}"/>`,none:''}[e];
  const extra=CRIT[i%CRIT.length][0]==='Walrus'?'<path d="M27 46v12M37 46v12" stroke="#fff" stroke-width="4" stroke-linecap="round"/>':CRIT[i%CRIT.length][0]==='Snowy owl'?'<path d="M29 40l3 5 3-5z" fill="#e8a23a"/>':'';
  return`<svg class="crit" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true">${ears}<circle cx="32" cy="36" r="22" fill="${c}"/><ellipse cx="32" cy="44" rx="12" ry="9" fill="#fff9"/><circle cx="24" cy="32" r="4" fill="#fff"/><circle cx="40" cy="32" r="4" fill="#fff"/><circle cx="24" cy="32" r="2" fill="#111"/><circle cx="40" cy="32" r="2" fill="#111"/><ellipse cx="32" cy="40" rx="3.5" ry="2.5" fill="#222"/>${extra}</svg>`;
}
const crackSVG=n=>n?`<svg class="crk" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="#7fb6d6" stroke-width="1.4" fill="none">${['M50 100L46 80 54 66 48 50','M48 50L30 40 22 26','M48 50L66 38 74 22','M46 80L26 86 10 82','M54 66L74 74 92 70','M30 40L10 46'].slice(0,n).map(d=>`<path d="${d}"/>`).join('')}</g></svg>`:'';
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="66" rx="54" ry="18" fill="#cfeaf7" stroke="#fff" stroke-width="3"/><path d="M40 66l10-8 6 6 12-10M62 64l8 8 14-2" stroke="#7fb6d6" stroke-width="2.5" fill="none"/><g transform="translate(28 8)">${critter(0,52).replace('class="crit" ','')}</g><g transform="rotate(-14 92 30)"><rect x="80" y="12" width="24" height="34" rx="4" fill="#fff" stroke="#9cc" stroke-width="2"/><circle cx="88" cy="32" r="5" fill="#c2185b"/><circle cx="96" cy="30" r="5" fill="#d81b60"/><circle cx="92" cy="37" r="5" fill="#ad1457"/></g></svg>`;

function create(ctx,roster,set){
  const G={phase:'play',round:0,cracks:{},hand:{},out:{},order:roster.slice(),cur:0,last:null,pile:0,plays:0,crit:{},autoAt:0,outAt:{}};
  roster.forEach((id,i)=>{G.cracks[id]=0;G.crit[id]=i});
  const P=ctx.P,on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  const alive=()=>G.order.filter(id=>!G.out[id]);
  const curId=()=>G.order[G.cur];
  function deal(starter){
    G.round++;G.phase='play';G.last=null;G.pile=0;G.plays=0;G.res=null;G.forced=false;G.played={};
    // a fixed, known deck like the bar game: 6 of each treat + 2 Golden Snowflakes (bigger for 5-6 players)
    const a=alive(),big=a.length>4,ks=['T','S','P'];
    G.deckCount=big?{T:9,S:9,P:9,L:3}:{T:6,S:6,P:6,L:2};
    const deck=[];Object.entries(G.deckCount).forEach(([k,n])=>{for(let i=0;i<n;i++)deck.push(k)});
    const d=shuffle(deck);a.forEach((id,i)=>G.hand[id]=d.slice(i*5,i*5+5).sort());
    G.table=pick(ks);
    G.cur=G.order.indexOf(starter&&!G.out[starter]?starter:a[0]);
    SND.whoosh();timer();
  }
  function timer(){ctx.timer(set.turn);G.autoAt=0}
  function nextActor(){
    // next alive player with cards; if nobody else holds cards, the next alive player must call
    const others=alive().filter(id=>id!==G.last.by&&G.hand[id].length);
    let i=G.cur;
    if(!others.length){do{i=(i+1)%G.order.length}while(G.out[G.order[i]]||G.order[i]===G.last.by);G.cur=i;G.forced=true;return}
    do{i=(i+1)%G.order.length}while(G.out[G.order[i]]||!G.hand[G.order[i]].length);G.cur=i;G.forced=false;
  }
  function play(id,idx){
    const h=G.hand[id];const cards=idx.map(i=>h[i]);G.hand[id]=h.filter((_,i)=>!idx.includes(i));
    G.last={by:id,cards};G.pile+=cards.length;G.plays++;G.played[id]=(G.played[id]||0)+cards.length;SND.pop();
    nextActor();timer();ctx.draw();ctx.push();
  }
  function call(id){
    const L=G.last;const lie=L.cards.some(k=>k!==G.table&&k!=='L');
    const loser=lie?L.by:id;
    G.cracks[loser]++;const odds=Math.min(6,G.cracks[loser]);
    const broke=Math.random()*6<odds;
    G.res={by:id,lie,loser,odds,broke,stage:0,cards:L.cards,bidder:L.by};
    G.phase='reveal';ctx.stop();SND.drum();ctx.draw();ctx.push();
    clearTimeout(G.t);
    G.t=setTimeout(()=>{if(G.phase!=='reveal')return;G.res.stage=1;SND.drum();ctx.draw();ctx.push();
      G.t=setTimeout(()=>{if(G.phase!=='reveal')return;G.res.stage=2;
        if(broke){G.out[loser]=true;G.outAt[loser]=Date.now();SND.crack();setTimeout(()=>SND.splash(),350)}else SND.crack();
        ctx.draw();ctx.push()},2600)},2600);
  }
  function next(){
    if(G.phase!=='reveal'||G.res.stage<2)return;
    const a=alive();
    if(a.length<=1){
      const rest=G.order.filter(id=>id!==a[0]).sort((x,y)=>(G.outAt[y]||0)-(G.outAt[x]||0));
      ctx.over({title:'{p} is the last one standing!',v:{p:name(a[0])},sub:'The ice held for them',rows:[a[0],...rest].map((id,i)=>({id,score:i===0?'Winner':'#'+(i+1),win:i===0}))});return}
    deal(G.res.loser);ctx.draw();ctx.push();
  }
  function auto(){
    const id=curId();
    if(G.forced||(G.last&&!G.hand[id].length)){call(id);return}
    const h=G.hand[id];let i=h.findIndex(k=>k===G.table||k==='L');if(i<0)i=0;play(id,[i]);
  }
  const floes=()=>`<div class="floes">${G.order.map(id=>{const out=G.out[id]&&!(G.phase==='reveal'&&G.res.loser===id&&G.res.stage<2);
    const n=G.cracks[id];
    const hn=G.hand[id]?G.hand[id].length:0,pd=G.played[id]||0;
    return`<div class="floe ${G.phase==='play'&&id===curId()?'turn':''} ${out?'out':''} ${G.phase==='reveal'&&G.res.loser===id&&G.res.stage===2?'shake':''}">${crackSVG(n)}${out?'':`<div class="handbadge" title="${t('{n} cards',{n:hn})}"><b>${hn}</b><span>${t(hn===1?'card':'cards')}</span></div>`}${critter(G.crit[id])}<b>${esc(name(id))}${P(id)&&!P(id).connected?` <em class="muted" style="font-size:14px">(${t('away')})</em>`:''}</b>
      <small>${out?t('Fell through!'):pd?t('Put down {n} this round',{n:pd}):CNAME(G.crit[id])}</small>
      <div class="cracks" title="${t('Cracks')}">${Array.from({length:6},(_,j)=>`<span class="${j<n?'on':''}"></span>`).join('')}</div></div>`}).join('')}</div>`;
  return{
    start(){deal(pick(roster))},
    destroy(){clearTimeout(G.t)},
    render(){
      const K=G.table;
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {n}',{n:G.round})}</span><span class="sp"></span>${G.phase==='play'?ctx.clock():''}${G.phase==='reveal'&&G.res.stage===2?`<button class="pri bigbtn" id="next">${t(alive().length<=1?'See the winner':'Next round')}</button>`:''}</div>`;
      const table=`<div class="lake" style="display:flex;align-items:center;gap:26px;justify-content:center;flex-wrap:wrap;width:min(100%,1000px)">
        <div class="todaybox"><div class="fun" style="font-size:22px">${t("Today's treat")}</div>${card(G.table,'today',170)}<div class="fun" style="font-size:34px">${MANY(K)}</div></div>
        <div style="text-align:center;min-width:260px"><div class="fun" style="font-size:20px">${t(G.pile===1?'Stash: 1 card':'Stash: {n} cards',{n:G.pile})}</div>
          ${G.phase==='reveal'?`<div class="pile">${G.res.cards.map(k=>card(k,k===G.table||k==='L'?'good':'bad',80)).join('')}</div>`:G.last?`<div class="pile">${G.last.cards.map(()=>card(null,'',70)).join('')}</div><div class="fun" style="font-size:24px">${t('{p} says: {n} {k}',{p:esc(name(G.last.by)),n:G.last.cards.length,k:NK(K,G.last.cards.length)})}</div>`:`<div class="fun" style="font-size:24px;opacity:.7">${t('Nothing played yet')}</div>`}</div></div>`;
      const deckRow=`<div class="deckrow"><b>${t('In the deck')}:</b>${['T','S','P','L'].map(k=>`<span class="${k===K?'on':''}">${fishSVG(k)}<b>${G.deckCount[k]}</b> ${esc(NK(k,G.deckCount[k]))}</span>`).join('')}<small>${t('{n} cards each',{n:5})}</small></div>`;
      if(G.phase==='play'){const c=curId();
        return`${head}<div class="stage" style="gap:16px">${table}${deckRow}
          <h1 style="font-size:clamp(28px,3vw,52px)">${t(G.forced?'{p} has no cards left to play… must call “Bluff!”':G.last?'{p}: play cards, or call “Bluff!” on {q}':'{p}: play 1 to 3 cards',{p:`<span style="color:${P(c)?.color}">${esc(name(c))}</span>`,q:G.last?esc(name(G.last.by)):''})}</h1>
          ${floes()}</div>`}
      const R=G.res;
      const verdict=t(R.lie?'{p} was bluffing!':'{p} told the truth!',{p:esc(name(R.bidder))});
      const stageTxt=R.stage===0?'':R.stage===1?`<h1 class="pop" style="font-size:clamp(30px,3.4vw,56px)">${t('{p} steps further onto the ice… {o} chance it breaks',{p:esc(name(R.loser)),o:`<span style="color:var(--g)">${t('{n} in 6',{n:R.odds})}</span>`})}</h1>`
        :R.broke?`<h1 class="pop" style="color:#d8473a;font-size:clamp(30px,3.4vw,56px)">${t('CRACK! SPLASH! {p} fell through!',{p:esc(name(R.loser))})}</h1>`:`<h1 class="pop" style="color:#3aa676;font-size:clamp(30px,3.4vw,56px)">${t('Creak… the ice holds! {p} is safe.',{p:esc(name(R.loser))})}</h1>`;
      return`${head}<div class="stage" style="gap:14px">
        <div class="banner pop">${t('{p} called “Bluff!”:',{p:esc(name(R.by))})} ${verdict}</div>${table}${stageTxt}${floes()}${deckRow}
</div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}},
    timeout(){if(G.phase==='play')auto()},
    tick(){if(G.phase==='play'&&!on(curId())){if(!G.autoAt)G.autoAt=Date.now()+4000;else if(Date.now()>G.autoAt){G.autoAt=0;auto()}}},
    msg(p,d){
      const me=p.id;
      if(G.phase==='play'&&curId()===me&&d.r===G.plays){
        if(d.a==='call'&&G.last&&G.last.by!==me)call(me);
        else if(d.a==='play'&&!G.forced&&Array.isArray(d.idx)){const h=G.hand[me];const idx=[...new Set(d.idx.map(x=>x|0))].filter(i=>i>=0&&i<h.length);if(idx.length>=1&&idx.length<=3)play(me,idx)}
      }else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id;
      const base={hand:G.hand[me]||[],table:G.table,deck:G.deckCount,cracks:G.cracks[me],crit:G.crit[me],critName:CRIT[G.crit[me]%CRIT.length].slice(0,2),round:G.round};
      if(G.out[me]&&!(G.phase==='reveal'&&G.res.loser===me))return{...base,v:'out',k:'out',timed:false};
      if(G.phase==='play'){const my=curId()===me;
        return{...base,v:'play',k:G.round+':'+G.plays+(my?'me':''),my,r:G.plays,forced:my&&G.forced,last:G.last?{by:name(G.last.by),n:G.last.cards.length,mine:G.last.by===me}:null,who:name(curId())}}
      const R=G.res;
      return{...base,v:'rev',k:G.round+':'+R.stage,timed:false,stage:R.stage,lie:R.lie,loser:R.loser===me,odds:R.odds,broke:R.broke,loserName:name(R.loser)};
    }
  };
}

const phone={
  render(S,api,el){
    const K=S.table,tk=n=>NK(K,n);
    const top=`<div class="lake" style="display:flex;align-items:center;gap:12px;padding:12px 14px"><div class="todayph">${fishSVG(K)}</div><div style="flex:1"><div style="font-size:13px;font-weight:700;opacity:.8">${t("You're the {c}",{c:esc(CNAME(S.crit))})}</div>
      <div class="fun" style="font-size:20px">${t("Today's treat")}: ${MANY(K)}</div>${S.deck?`<div style="font-size:12px;font-weight:700;opacity:.85">${t('In the deck')}: ${['T','S','P','L'].map(k=>`${S.deck[k]} ${esc(NK(k,S.deck[k]))}`).join(' · ')}</div>`:''}
      <div class="cracks" style="display:flex;gap:4px;margin-top:4px">${Array.from({length:6},(_,j)=>`<span style="width:18px;height:7px;border-radius:4px;background:${j<S.cracks?'#1f86b8':'#fff'}"></span>`).join('')}<small style="margin-left:6px;font-weight:700">${t(S.cracks===1?'1 crack':'{n} cracks',{n:S.cracks})}</small></div></div></div>`;
    const handH=sel=>`<div class="secret" style="background:#0f5f86;padding:10px 10px 14px"><span class="cover">${t('Tap to peek')}</span><small>${t('Your hand ({n}) · Golden Snowflakes count as anything',{n:S.hand.length})}</small><div class="hand">${S.hand.map((k,i)=>`<button class="fcard ${sel&&sel.has(i)?'sel':''}" data-i="${i}">${fishSVG(k)}<span>${ONE(k)}</span></button>`).join('')||`<small>${t('No cards left')}</small>`}</div></div>`;
    if(S.v==='play'){
      if(!S.my){el.innerHTML=`${top}${handH()}<div class="center"><h1 style="font-size:26px">${t("{p}'s turn",{p:esc(S.who)})}</h1>${S.last?`<p class="muted" style="font-size:17px">${t(S.last.mine?'You played {n} {k}.':'{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:tk(S.last.n)})}</p>`:''}</div>`;phone._hid(el,api);return}
      if(S.forced){el.innerHTML=`${top}<div class="center"><h1>${t("You're out of cards to play")}</h1><p class="muted" style="font-size:18px">${t('{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:tk(S.last.n)})} ${t('You must check them.')}</p><button class="warn wide" id="call">${t('Bluff!')}</button></div>`;
        el.querySelector('#call').onclick=e=>{e.target.disabled=true;api.sure({a:'call',r:S.r})};return}
      const sel=new Set();
      const draw=()=>{
        el.innerHTML=`${top}<h1 style="font-size:26px">${t('Your turn!')}</h1>${S.last&&!S.last.mine?`<div class="card" style="padding:10px 14px"><b>${t('{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:tk(S.last.n)})}</b> ${t('Believe them?')}</div><button class="warn wide" id="call">${t('Bluff! Flip their cards')}</button>`:''}
          ${handH(sel)}<p class="muted" style="margin:0;text-align:center">${t("Tap 1 to 3 cards. You'll claim they're all {k}.",{k:tk(2)})}</p>
          <button class="pri wide" id="play" ${sel.size?'':'disabled'}>${sel.size?t('Play {n} as {k}',{n:sel.size,k:tk(sel.size)}):t('Pick cards to play')}</button>`;
        el.querySelectorAll('[data-i]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const i=+b.dataset.i;if(sel.has(i))sel.delete(i);else if(sel.size<3)sel.add(i);draw()});
        el.querySelector('#play').onclick=()=>{if(!sel.size)return;el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'play',idx:[...sel],r:S.r})};
        const c=el.querySelector('#call');if(c)c.onclick=()=>{el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'call',r:S.r})};
      };
      draw();
    }else if(S.v==='rev'){
      const msg=t(S.stage<2?(S.loser?'Uh oh, you were wrong. Stepping onto the ice… ({n} in 6)':'{p} was wrong. Watch the ice…'):(S.loser?(S.broke?'Splash! You fell through.':'Phew! The ice held.'):(S.broke?'{p} fell through!':'The ice held for {p}.')),{n:S.odds,p:esc(S.loserName)});
      el.innerHTML=`${top}<div class="center"><h1>${msg}</h1><p class="muted">${t('Look at the TV!')}</p>${S.stage===2&&S.me.vip?`<button class="pri wide" id="nx">${t('Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }else{
      el.innerHTML=`<div class="center"><h1>${t('You fell through the ice!')}</h1><p class="muted" style="font-size:18px">${t('Dry off and watch the rest on the TV.')}</p>${critter(S.crit,140)}</div>`;
    }
  },
  _hid(el,api){if(api.mem.hid){const s=el.querySelector('.secret');if(s)s.classList.add('hidden')}}
};
registerGame({id:'ice',name:'Thin Ice',tag:'Bluff your cards. Wrong calls crack the ice.',players:[2,6],art:ART,
  how:['Each round names <b>today\'s treat</b>: acorns, berries or pinecones. Your phone shows your secret hand (Golden Snowflakes count as anything).','On your turn, lay 1 to 3 cards face down and claim they\'re all today\'s treat. Or first call <b>Bluff!</b> on the last player.','Whoever was wrong steps further out on the ice: <b>1 in 6</b> chance it breaks the first time, <b>2 in 6</b> the next, and so on. Last critter standing wins.'],
  settings:[{k:'turn',label:'Time per turn',opts:[[30,'30 sec'],[40,'40 sec'],[60,'60 sec']],def:40}],
  howEs:['Cada ronda anuncia el <b>premio del día</b>: bellotas, bayas o piñas de pino. Tu teléfono muestra tu mano secreta (los Copos dorados valen como cualquier carta).','En tu turno, pon de 1 a 3 cartas boca abajo y di que todas son el premio del día. O antes grita <b>¡Farol!</b> al jugador anterior.','Quien se equivocó avanza más sobre el hielo: <b>1 entre 6</b> de que se rompa la primera vez, <b>2 entre 6</b> la siguiente, y así. Gana el último animal en pie.'],
  bot(S){
    if(S.v!=='play'||!S.my)return null;const canCall=S.last&&!S.last.mine;
    if(S.forced||!S.hand.length)return canCall?{a:'call',r:S.r}:null;
    if(canCall&&Math.random()<(S.last.n>=2?.45:.25))return{a:'call',r:S.r};
    const good=S.hand.map((k,i)=>k===S.table||k==='L'?i:-1).filter(i=>i>=0);
    let idx=good.slice(0,1+Math.floor(Math.random()*Math.min(3,Math.max(1,good.length))));
    if(!idx.length||Math.random()<.2)idx=[Math.floor(Math.random()*S.hand.length)];
    return{a:'play',idx,r:S.r}},
  create,phone});
})();
