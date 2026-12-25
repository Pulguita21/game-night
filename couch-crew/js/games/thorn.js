/* Petal & Thorn: everyone secretly stacks flower-pot tiles (petals are safe, one thorn bites).
   Bid how many tiles you can flip without hitting a thorn. Flip your own stack first. Two good flips wins. */
(()=>{
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="82" rx="50" ry="6" fill="#d9c7a8"/><g><ellipse cx="38" cy="70" rx="22" ry="7" fill="#9c5a32"/><ellipse cx="38" cy="64" rx="22" ry="7" fill="#b86b3c"/><ellipse cx="38" cy="58" rx="22" ry="7" fill="#c97a46" stroke="#8a4a26" stroke-width="2"/></g><g transform="translate(38 58)"><circle r="3" fill="#f4c542"/><g fill="#e0559a"><ellipse cx="0" cy="-6" rx="3" ry="4.5"/><ellipse cx="0" cy="6" rx="3" ry="4.5"/><ellipse cx="-6" cy="0" rx="4.5" ry="3"/><ellipse cx="6" cy="0" rx="4.5" ry="3"/></g></g><g transform="rotate(14 86 44)"><ellipse cx="86" cy="44" rx="22" ry="22" fill="#2f6b34" stroke="#1d4a22" stroke-width="3"/><path d="M76 54l10-24 10 24z" fill="#a7d18c"/><path d="M80 40l-6-4M92 40l6-4M86 30v-6" stroke="#a7d18c" stroke-width="3" stroke-linecap="round"/></g></svg>`;
// round cards drawn in the owner's color: face-down back, petal (flower) or thorn (bramble)
const tileHTML=(k,cls='',c='#3f8f3a')=>{
  const ring=`<circle cx="50" cy="50" r="48" fill="${c}"/><circle cx="50" cy="50" r="48" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/>${Array.from({length:16},(_,i)=>{const a=i*Math.PI/8;return`<circle cx="${50+41*Math.cos(a)}" cy="${50+41*Math.sin(a)}" r="2.6" fill="#fff" fill-opacity=".85"/>`}).join('')}<circle cx="50" cy="50" r="35" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2"/>`;
  let inner;
  if(k==='r')inner=`<circle cx="50" cy="50" r="33" fill="#fff8ee"/><g transform="translate(50 50)">${Array.from({length:8},(_,i)=>`<ellipse rx="7" ry="15" cy="-14" transform="rotate(${i*45})" fill="${c}" stroke="#000" stroke-opacity=".3" stroke-width="1.2"/>`).join('')}${Array.from({length:8},(_,i)=>`<ellipse rx="3" ry="8" cy="-10" transform="rotate(${i*45+22.5})" fill="#fff" fill-opacity=".7"/>`).join('')}<circle r="7" fill="#f4c542" stroke="#b8860b" stroke-width="1.5"/></g>`;
  else if(k==='t')inner=`<circle cx="50" cy="50" r="33" fill="#1e2a1f"/><path d="M30 72C40 58 32 46 44 38S62 30 70 24" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><g fill="${c}"><path d="M37 60l-15-3 11-9z"/><path d="M42 45l-6-15 13 6z"/><path d="M52 35l2-15 9 12z"/><path d="M63 30l14 5-12 6z"/><path d="M33 67l8 12 3-13z"/></g><circle cx="70" cy="24" r="4" fill="#e85d4a"/>`;
  else inner=`<circle cx="50" cy="50" r="33" fill="${c}"/><circle cx="50" cy="50" r="33" fill="#000" fill-opacity=".22"/><g transform="translate(50 50)" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none">${Array.from({length:8},(_,i)=>`<path d="M0 0L0 -26" transform="rotate(${i*45})"/><circle cy="-20" r="4" transform="rotate(${i*45+22.5})"/>`).join('')}<circle r="10"/><circle r="4" fill="#fff" fill-opacity=".7"/></g>`;
  return`<span class="pt ${k?'up':'back'} ${cls}"><svg viewBox="0 0 100 100">${ring}${inner}</svg></span>`};

function create(ctx,roster,set){
  const G={phase:'place',order:roster.slice(),own:{},stack:{},pts:{},cur:0,hi:0,bidder:null,passed:{},flips:[],need:0,res:null,out:{},round:0,log:''};
  roster.forEach(id=>{G.own[id]={r:3,t:1};G.pts[id]=0});
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const alive=()=>G.order.filter(id=>!G.out[id]);
  const left=id=>G.own[id].r+G.own[id].t;
  const hand=id=>{const s=G.stack[id]||[];return{r:G.own[id].r-s.filter(x=>x==='r').length,t:G.own[id].t-s.filter(x=>x==='t').length}};
  const total=()=>alive().reduce((a,id)=>a+G.stack[id].length,0);
  const curId=()=>G.order[G.cur];
  const tt=+set.turn||45;
  function newRound(starter){
    G.round++;G.phase='place';G.hi=0;G.bidder=null;G.passed={};G.flips=[];G.need=0;G.res=null;G.log='';
    alive().forEach(id=>G.stack[id]=[]);
    G.cur=G.order.indexOf(starter&&!G.out[starter]?starter:alive()[0]);G.first=curId();
    ctx.timer(tt);SND.whoosh();
  }
  function advance(){do{G.cur=(G.cur+1)%G.order.length}while(G.out[curId()]||(G.phase==='bid'&&G.passed[curId()]))}
  function place(id,k){const h=hand(id);if(!(h[k]>0))return false;G.stack[id].push(k);SND.pop();return true}
  function allPlaced(){return alive().every(id=>G.stack[id].length>0)}
  function startTurns(){G.phase='turn';ctx.timer(tt)}
  function bid(id,n){
    n=Math.min(n|0,total());if(n<=G.hi||n<1)return;
    G.hi=n;G.bidder=id;SND.pop();
    if(G.phase==='turn'){G.phase='bid';G.passed={}}
    if(n>=total()){startFlip();return}
    advance();ctx.timer(tt);
  }
  function pass(id){G.passed[id]=true;SND.pop();
    if(alive().filter(x=>!G.passed[x]).length<=1){startFlip();return}
    advance();ctx.timer(tt)}
  function startFlip(){
    G.phase='flip';G.need=G.hi;G.flips=[];G.cur=G.order.indexOf(G.bidder);ctx.stop();SND.drum();
    G.autoAt=Date.now()+1200; // own stack flips by itself, one tile at a time
  }
  const flippedOf=id=>G.flips.filter(f=>f.id===id).length;
  function flip(id){
    const s=G.stack[id],n=flippedOf(id);if(n>=s.length)return;
    const k=s[s.length-1-n];G.flips.push({id,k});
    if(k==='t'){fail(id);return}
    SND.pop();
    if(G.flips.length>=G.need)win();
  }
  function win(){
    const b=G.bidder;G.pts[b]++;G.phase='result';G.res={ok:true,by:b};SND.fanfare();
  }
  function fail(owner){
    const b=G.bidder;SND.crack();
    // lose one tile at random
    const pool=[...Array(G.own[b].r).fill('r'),...Array(G.own[b].t).fill('t')];const lost=pick(pool);G.own[b][lost]--;
    if(left(b)<=0)G.out[b]=Date.now();
    G.phase='result';G.res={ok:false,by:b,owner,lost,out:!!G.out[b]};
  }
  function finished(){
    const a=alive();
    if(G.res&&G.res.ok&&G.pts[G.res.by]>=2)return G.res.by;
    if(a.length===1)return a[0];return null;
  }
  function next(){
    if(G.phase!=='result')return;
    const w=finished();
    if(w){const rest=G.order.filter(id=>id!==w).sort((x,y)=>(G.pts[y]-G.pts[x])||((G.out[y]?0:1)-(G.out[x]?0:1)));
      ctx.over({title:'{p} wins!',v:{p:name(w)},sub:'Two clean flips, no thorns',rows:[w,...rest].map((id,i)=>({id,score:G.out[id]?'Out':G.pts[id]===1?'1 point':'{n} points',sv:{n:G.pts[id]},win:i===0}))});return}
    // Guy 2026-12-25: keep one fixed order around the table; each round starts with the next player in that order
    let st=null;const i=G.order.indexOf(G.first);for(let k=1;k<=G.order.length;k++){const c=G.order[(i+k)%G.order.length];if(!G.out[c]){st=c;break}}
    newRound(st);ctx.draw();ctx.push();
  }
  // a player who is away or out of time: play it safe
  function auto(){
    const id=curId(),h=hand(id);
    if(G.phase==='place'){if(!G.stack[id].length)place(id,h.r?'r':'t');advance();if(allPlaced())startTurns();else ctx.timer(tt);return}
    if(G.phase==='turn'){if(h.r>0)place(id,'r');else if(h.t>0)place(id,'t');else{bid(id,G.hi+1);return}advance();ctx.timer(tt);return}
    if(G.phase==='bid'){pass(id);return}
  }
  return{
    start(){newRound(pick(roster))},
    tick(){
      if(G.phase==='flip'&&G.autoAt&&Date.now()>=G.autoAt){const b=G.bidder;
        if(flippedOf(b)<G.stack[b].length&&G.flips.length<G.need){flip(b);G.autoAt=G.phase==='flip'?Date.now()+900:0;ctx.draw();ctx.push()}
        else{G.autoAt=0;if(G.phase==='flip'){ctx.timer(tt);ctx.draw();ctx.push()}}}
    },
    render(){
      const a=alive(),cid=curId();
      const seat=id=>{const s=G.stack[id]||[],n=flippedOf(id),out=G.out[id];
        const tiles=s.map((k,i)=>{const fromTop=s.length-1-i;return fromTop<n?tileHTML(k,'flipped',P(id).color):tileHTML(null,'',P(id).color)}).join('');
        const tag=out?t('Out'):G.phase==='bid'&&G.passed[id]?t('Passed'):G.bidder===id&&G.phase!=='place'?t('Bid {n}',{n:G.hi}):'';
        const turn=!out&&((G.phase==='place'||G.phase==='turn'||G.phase==='bid')&&id===cid||G.phase==='flip'&&id===G.bidder);
        const waiting=G.phase==='place'&&!s.length&&!out;
        return`<div class="tseat ${turn?'turn':''} ${out?'out':''}">${!out?`<div class="tcount" title="${t('Tiles placed')}">${s.length}</div>`:''}<div class="tname">${ctx.chip(P(id),waiting?'':G.phase==='place'?'done':'')}</div>
          <div class="tstack">${tiles||`<span class="muted">${out?'':'…'}</span>`}</div>
          <div class="tmeta"><span>${'★'.repeat(G.pts[id])}${'☆'.repeat(2-G.pts[id])}</span><span>${t('{n} tiles',{n:left(id)})}</span>${tag?`<b>${esc(tag)}</b>`:''}</div></div>`};
      let msg='';
      if(G.phase==='place')msg=t('{p}: place your first tile face down on your phone.',{p:esc(name(cid))});
      else if(G.phase==='turn')msg=t("{p}'s turn: add a tile or start the bidding.",{p:esc(name(cid))});
      else if(G.phase==='bid')msg=t('{p} bids {n}. {q}: raise or pass?',{p:esc(name(G.bidder)),n:G.hi,q:esc(name(cid))});
      else if(G.phase==='flip')msg=t('{p} must flip {n} tiles without hitting a thorn. {f} flipped so far.',{p:esc(name(G.bidder)),n:G.need,f:G.flips.length});
      else if(G.res)msg=G.res.ok?t(G.need===1?'{p} flipped a petal and scores a point!':'{p} flipped {n} petals and scores a point!',{p:esc(name(G.res.by)),n:G.need})
        :G.res.owner===G.res.by?t('{p} hit their OWN thorn! They lose a tile.',{p:esc(name(G.res.by))})
        :t("{p} hit {o}'s thorn! {p} loses a tile.",{p:esc(name(G.res.by)),o:esc(name(G.res.owner))});
      const tl=G.phase==='place'||G.phase==='turn'||G.phase==='bid'||(G.phase==='flip'&&!G.autoAt);
      return`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {n}',{n:G.round})}</span><span class="pill" style="font-size:18px">${t('{n} tiles on the table',{n:total()})}</span><span class="sp"></span>${tl?ctx.clock():''}</div>
        <div class="stage" style="gap:18px">${G.phase!=='place'?`<div class="bidrow"><div class="bidbox"><small>${t('Tiles on the table')}</small><b>${total()}</b></div><div class="bidbox hi ${G.hi?'':'none'}"><small>${t('Highest bid')}</small><b>${G.hi||'–'}</b>${G.bidder?`<span>${esc(name(G.bidder))}</span>`:''}</div>${G.phase==='flip'||G.phase==='result'?`<div class="bidbox"><small>${t('Flipped')}</small><b>${G.flips.length} / ${G.need}</b></div>`:''}</div>`:''}<div class="banner ${G.phase==='result'?'pop':''}" style="${G.res&&!G.res.ok?'background:#c0392b;border-color:#c0392b':''}">${msg}${G.res&&G.res.out?' '+t('{p} is out of tiles!',{p:esc(name(G.res.by))}):''}</div>
        <div class="tseats">${G.order.map(seat).join('')}</div>
        ${G.phase==='result'?`<button class="pri bigbtn" id="next">${t(finished()?'See final scores':'Next round')}</button>`:''}</div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(G.phase==='result'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='flip'){const o=alive().filter(x=>x!==G.bidder&&flippedOf(x)<G.stack[x].length);if(o.length)flip(pick(o));if(G.phase==='flip')ctx.timer(tt);ctx.draw();ctx.push();return}
      auto();ctx.draw();ctx.push()},
    left(p){},
    msg(p,d){
      const id=p.id;if(G.out[id])return;
      if(d.a==='place'&&(d.k==='r'||d.k==='t')){
        if(G.phase==='place'&&id===curId()&&!G.stack[id].length){if(place(id,d.k)){advance();if(allPlaced())startTurns();else ctx.timer(tt)}}
        else if(G.phase==='turn'&&id===curId()){if(place(id,d.k)){advance();ctx.timer(tt)}}
        else return;
      }else if(d.a==='bid'&&(G.phase==='turn'||G.phase==='bid')&&id===curId())bid(id,+d.n);
      else if(d.a==='pass'&&G.phase==='bid'&&id===curId())pass(id);
      else if(d.a==='flip'&&G.phase==='flip'&&id===G.bidder&&!G.autoAt&&d.id!==id&&G.stack[d.id])flip(d.id);
      else if(d.a==='next'&&p.vip&&G.phase==='result')next();
      else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,base={round:G.round,pts:G.pts[me]||0,timed:G.phase!=='result'};
      if(G.out[me]&&G.phase!=='result')return{...base,v:'out',k:'out'};
      const h=hand(me),mine=G.stack[me]||[];
      const common={...base,hand:h,stack:mine,owned:G.own[me],hi:G.hi,total:total()};
      if(G.phase==='place')return{...common,v:'place',k:G.round+'p'+mine.length+':'+curId(),my:curId()===me,cur:name(curId())};
      if(G.phase==='turn'||G.phase==='bid'){const my=curId()===me;
        return{...common,v:G.phase,k:G.round+G.phase+G.hi+':'+curId()+':'+mine.length,my,cur:name(curId()),bidder:G.bidder?name(G.bidder):null}}
      if(G.phase==='flip'){const my=G.bidder===me;
        return{...common,v:'flip',k:G.round+'f'+G.flips.length+(G.autoAt?'a':''),my,ownDone:!G.autoAt,need:G.need,done:G.flips.length,bidder:name(G.bidder),
          targets:my&&!G.autoAt?alive().filter(x=>x!==me&&flippedOf(x)<G.stack[x].length).map(x=>({id:x,name:name(x),color:P(x).color,left:G.stack[x].length-flippedOf(x)})):[]}}
      return{...base,v:'result',k:G.round+'r',ok:G.res.ok,by:name(G.res.by),me_by:G.res.by===me,lost:G.res.by===me?G.res.lost:null,timed:false,last:!!finished()};
    }
  };
}

const phone={
  render(S,api,el){
    const mine=`<div class="card" style="display:grid;gap:8px"><h2 style="margin:0">${t('Your pot')}</h2>
      <div class="tstack big">${S.stack&&S.stack.length?S.stack.map(k=>tileHTML(k,'',S.me.color)).join(''):`<span class="muted">${t('Nothing placed yet')}</span>`}</div>
      ${S.v==='turn'||S.v==='bid'?`<div class="pstats"><span>${t('Tiles on the table')}<b>${S.total}</b></span><span>${t('Highest bid')}<b>${S.hi||'–'}</b></span></div>`:''}<div class="muted">${t('In your hand: {r} petals, {t} thorn',{r:S.hand?S.hand.r:0,t:S.hand?S.hand.t:0})} · ${'★'.repeat(S.pts)}${'☆'.repeat(2-S.pts)}</div></div>`;
    const addBtns=()=>`<div class="row2"><button class="wide" data-place="r" ${S.hand.r?'':'disabled'}>${tileHTML('r','',S.me.color)} ${t('Add a petal')}</button><button class="wide" data-place="t" ${S.hand.t?'':'disabled'}>${tileHTML('t','',S.me.color)} ${t('Add the thorn')}</button></div>`;
    const bidSel=min=>`<div class="row2"><select id="bn" style="font-size:20px;min-height:52px">${Array.from({length:Math.max(0,S.total-min+1)},(_,i)=>min+i).map(n=>`<option>${n}</option>`).join('')}</select><button class="pri wide" id="bid">${t('Bid')}</button></div>`;
    if(S.v==='out'){el.innerHTML=`<div class="center"><h1>${t("You're out of tiles")}</h1><p class="muted">${t('Watch the TV and enjoy the chaos.')}</p></div>`;return}
    if(S.v==='place'){el.innerHTML=`${mine}${S.my?`<h1 style="font-size:24px">${t('Your turn: place your first tile, face down')}</h1>${addBtns()}`:`<div class="center"><h1>${S.stack.length?t('Placed!'):t("{p}'s turn",{p:esc(S.cur)})}</h1><p class="muted">${t('Everyone places one tile at a time, in order. {p} is placing now.',{p:esc(S.cur)})}</p></div>`}`}
    else if(S.v==='turn'||S.v==='bid'){
      if(!S.my)el.innerHTML=`${mine}<div class="center"><h1>${S.v==='bid'?t('Bidding: {n}',{n:S.hi}):t("{p}'s turn",{p:esc(S.cur)})}</h1><p class="muted">${S.v==='bid'?t("It's {p}'s turn to raise or pass.",{p:esc(S.cur)}):t('Waiting…')}</p></div>`;
      else if(S.v==='turn')el.innerHTML=`${mine}<h1 style="font-size:24px">${t('Your turn')}</h1>${S.hand.r+S.hand.t?addBtns():''}<p class="muted" style="margin:0">${t('Or bid how many tiles you can flip without a thorn (your own stack flips first):')}</p>${bidSel(1)}`;
      else el.innerHTML=`${mine}<h1 style="font-size:24px">${t('{p} bid {n}',{p:esc(S.bidder),n:S.hi})}</h1>${S.hi<S.total?bidSel(S.hi+1):''}<button class="wide" id="pass">${t('Pass')}</button>`;
    }else if(S.v==='flip'){
      if(!S.my)el.innerHTML=`${mine}<div class="center"><h1>${t('{p} is flipping',{p:esc(S.bidder)})}</h1><p class="muted">${t('{a} of {b} flipped. Cross your fingers…',{a:S.done,b:S.need})}</p></div>`;
      else if(!S.ownDone)el.innerHTML=`${mine}<div class="center"><h1>${t('Flipping your own pot first…')}</h1></div>`;
      else el.innerHTML=`${mine}<h1 style="font-size:24px">${t('Flip {n} more. Pick a pot:',{n:S.need-S.done})}</h1><div class="list">${S.targets.map(o=>`<button data-f="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)} <small class="muted">${t('{n} left',{n:o.left})}</small></button>`).join('')}</div>`;
    }else{
      el.innerHTML=`<div class="center"><h1>${S.ok?t('{p} scores!',{p:esc(S.by)}):t('Ouch, a thorn!')}</h1>${S.me_by&&!S.ok?`<p class="muted" style="font-size:18px">${t('You lost a {k}.',{k:S.lost==='t'?t('thorn'):t('petal')})}</p>`:''}<p class="muted">${t('Eyes on the TV!')}</p>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.last?'See final scores':'Next round')}</button>`:''}</div>`;
    }
    el.querySelectorAll('[data-place]').forEach(b=>b.onclick=()=>{el.querySelectorAll('button').forEach(x=>x.disabled=true);api.sure({a:'place',k:b.dataset.place})});
    const bb=el.querySelector('#bid');if(bb)bb.onclick=()=>{el.querySelectorAll('button').forEach(x=>x.disabled=true);api.sure({a:'bid',n:+el.querySelector('#bn').value})};
    const pb=el.querySelector('#pass');if(pb)pb.onclick=()=>{el.querySelectorAll('button').forEach(x=>x.disabled=true);api.sure({a:'pass'})};
    el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{el.querySelectorAll('button').forEach(x=>x.disabled=true);api.sure({a:'flip',id:b.dataset.f})});
    const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
  }
};

// bots: bluff a little, bid on what they know is safe
function bot(S){
  if(S.v==='place'&&S.my&&!S.stack.length)return{a:'place',k:S.hand.t&&Math.random()<.3?'t':'r'};
  if(S.v==='turn'&&S.my){
    const safe=S.stack.every(k=>k==='r');
    if(S.hand.r+S.hand.t&&Math.random()<.6)return{a:'place',k:S.hand.r&&(Math.random()<.75||!S.hand.t)?'r':'t'};
    return{a:'bid',n:Math.max(1,Math.min(S.total,safe?S.stack.length+(Math.random()<.5?1:0):1))};
  }
  if(S.v==='bid'&&S.my){const safe=S.stack.every(k=>k==='r');const cap=safe?S.stack.length+1:0;
    return S.hi<cap&&S.hi<S.total&&Math.random()<.6?{a:'bid',n:S.hi+1}:{a:'pass'}}
  if(S.v==='flip'&&S.my&&S.ownDone&&S.targets.length)return{a:'flip',id:pick(S.targets).id};
  return null;
}

registerGame({id:'thorn',name:'Petal & Thorn',tag:'Stack petals, hide a thorn, bid how many you can flip.',players:[3,8],art:ART,
  how:['Everyone has 4 tiles on their phone: 3 <b>petals</b> and 1 <b>thorn</b>. Each round, going around in order, everyone places one tile face down in their pot, one player at a time.','Turns always go in the same order around the table, and each round starts with the next player. On your turn, either <b>add another tile</b> to your pot or <b>start the bidding</b>: say how many tiles you can flip without hitting a thorn.','Players then raise or pass. The highest bidder must flip that many tiles, <b>starting with their own pot</b>, then picking from other pots.','All petals? You score a point. <b>Two points wins.</b> Hit a thorn? You lose one of your tiles for good. Lose them all and you\'re out.'],
  howEs:['Cada uno tiene 4 fichas en su teléfono: 3 <b>pétalos</b> y 1 <b>espina</b>. En cada ronda, por turnos y en orden, todos ponen una ficha boca abajo en su maceta, de uno en uno.','Los turnos siempre siguen el mismo orden y cada ronda empieza el siguiente jugador. En tu turno, <b>añade otra ficha</b> a tu maceta o <b>empieza la apuesta</b>: di cuántas fichas puedes voltear sin encontrar una espina.','Los demás suben o pasan. Quien apuesta más debe voltear esas fichas, <b>empezando por su propia maceta</b>, y luego eligiendo de otras.','¿Todo pétalos? Ganas un punto. <b>Con dos puntos ganas.</b> ¿Te salió una espina? Pierdes una de tus fichas para siempre. Si te quedas sin fichas, quedas fuera.'],
  settings:[{k:'turn',label:'Time per turn',opts:[[30,'30 sec'],[45,'45 sec'],[60,'60 sec']],def:45}],
  bot,create,phone});
})();
