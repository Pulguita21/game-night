/* Backyard Nine: a golf card game. Eight cards face down in two rows of four, swap them for low ones,
   match a column to cancel it. Lowest total after the last hole wins.
   Its styles and Spanish text live in this file so the game is one self-contained piece. */
(()=>{
const ACE=-5;
const num=n=>n<0?'−'+-n:String(n);

/* ---------- card art ---------- */
// colours run from good (greens and blues) to bad (oranges and reds)
const INK={'-5':'#8a5a00',0:'#1f8a4c',1:'#1f8a4c',2:'#148a80',3:'#1a7fa8',4:'#2f6fc4',5:'#5a5fcf',6:'#8250c4',7:'#a8479f',8:'#c03f7c',9:'#c4571b',10:'#c9401f',11:'#bb2d2d',12:'#8f1d2c'};
// one backyard thing per value, drawn in a 60x60 box
const ICON={
  '-5':`<ellipse cx="30" cy="50" rx="26" ry="8" fill="#6bbf59"/><ellipse cx="30" cy="50" rx="10" ry="3.6" fill="#1d3b20"/><path d="M30 50V6" stroke="#6b4a2a" stroke-width="3" stroke-linecap="round"/><path d="M31 7l20 8-20 8z" fill="#e5483b"/><circle cx="25" cy="45" r="5.5" fill="#fff" stroke="#9aa5a1" stroke-width="1.5"/>`,
  0:`<g fill="#3fae5a"><circle cx="22" cy="20" r="10"/><circle cx="38" cy="20" r="10"/><circle cx="22" cy="35" r="10"/><circle cx="38" cy="35" r="10"/></g><path d="M30 28c0 12 2 20 8 28" fill="none" stroke="#2b7a3d" stroke-width="4" stroke-linecap="round"/>`,
  1:`<path d="M16 26c0 18 8 28 14 30 6-2 14-12 14-30z" fill="#c98a45"/><path d="M12 26c0-22 36-22 36 0z" fill="#7a4f28"/><path d="M30 10V4" stroke="#7a4f28" stroke-width="4" stroke-linecap="round"/>`,
  2:`<circle cx="30" cy="15" r="9" fill="#2a2a2a"/><circle cx="30" cy="35" r="20" fill="#e5483b"/><path d="M30 15v40" stroke="#2a2a2a" stroke-width="3"/><g fill="#2a2a2a"><circle cx="20" cy="29" r="4"/><circle cx="40" cy="29" r="4"/><circle cx="21" cy="43" r="3.6"/><circle cx="39" cy="43" r="3.6"/></g>`,
  3:`<g fill="#3aa3d8"><ellipse cx="17" cy="22" rx="14" ry="13"/><ellipse cx="43" cy="22" rx="14" ry="13"/></g><g fill="#7cc6ea"><ellipse cx="20" cy="42" rx="10" ry="10"/><ellipse cx="40" cy="42" rx="10" ry="10"/></g><path d="M30 14v38M30 14l-7-9M30 14l7-9" stroke="#263238" stroke-width="3.5" stroke-linecap="round"/>`,
  4:`<path d="M22 32h16l3 22H19z" fill="#f1e3c8"/><path d="M4 34C4 2 56 2 56 34z" fill="#3b7ddd"/><g fill="#fff"><circle cx="20" cy="22" r="4.5"/><circle cx="36" cy="16" r="4"/><circle cx="44" cy="27" r="3.6"/></g>`,
  5:`<path d="M30 34v23" stroke="#3f8f3a" stroke-width="4" stroke-linecap="round"/><g fill="#7b7fe6"><circle cx="30" cy="10" r="8"/><circle cx="44" cy="20" r="8"/><circle cx="39" cy="36" r="8"/><circle cx="21" cy="36" r="8"/><circle cx="16" cy="20" r="8"/></g><circle cx="30" cy="24" r="8" fill="#f4c542"/>`,
  6:`<path d="M12 24h30l-3 30H15z" fill="#9a6bdb"/><path d="M40 38l12-20" stroke="#7a4bc0" stroke-width="5" stroke-linecap="round"/><path d="M46 14l11 7" stroke="#7a4bc0" stroke-width="6" stroke-linecap="round"/><path d="M15 24C8 4 38 4 36 23" fill="none" stroke="#7a4bc0" stroke-width="4.5"/>`,
  7:`<path d="M14 34h32l-5 22H19z" fill="#c9683c"/><rect x="11" y="28" width="38" height="9" rx="2" fill="#dd7f50"/><path d="M30 28V14" stroke="#3f8f3a" stroke-width="4"/><path d="M30 20C18 20 16 10 16 6c10 0 14 6 14 14zM30 18c12 0 14-10 14-14-10 0-14 6-14 14z" fill="#5fae4d"/>`,
  8:`<path d="M6 52h44c6 0 6-12 4-24l-6 1c0 12-4 14-10 14z" fill="#d9a066"/><path d="M50 28l-3-12M55 28l2-12" stroke="#d9a066" stroke-width="3" stroke-linecap="round"/><circle cx="25" cy="32" r="18" fill="#c75b8f"/><path d="M25 32c0-5 8-4 8 2s-13 8-15-1 8-16 17-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  9:`<path d="M30 30V4" stroke="#a87440" stroke-width="5" stroke-linecap="round"/><path d="M30 28L10 44M30 28L50 44" stroke="#d9742b" stroke-width="4"/><path d="M8 44h44" stroke="#d9742b" stroke-width="5" stroke-linecap="round"/><path d="M10 44v12M20 44v12M30 44v12M40 44v12M50 44v12" stroke="#d9742b" stroke-width="4" stroke-linecap="round"/>`,
  10:`<path d="M30 0l15 27H15z" fill="#d8452e"/><circle cx="30" cy="30" r="11" fill="#f3c9a5"/><path d="M17 32c2 22 24 22 26 0-6 5-20 5-26 0z" fill="#fff"/><circle cx="30" cy="31" r="3.4" fill="#e59b7b"/><path d="M17 58c0-14 26-14 26 0z" fill="#2f6fc4"/><g fill="#222"><circle cx="25" cy="27" r="1.7"/><circle cx="35" cy="27" r="1.7"/></g>`,
  11:`<path d="M30 34v20M20 56h20" stroke="#66757c" stroke-width="5" stroke-linecap="round"/><rect x="21" y="27" width="18" height="9" rx="3" fill="#c23a3a"/><g fill="none" stroke="#4fa8dc" stroke-width="3.6" stroke-linecap="round" stroke-dasharray="1 7"><path d="M26 24C22 10 12 8 4 16M34 24c4-14 14-16 22-8M30 24V4"/></g>`,
  12:`<path d="M10 26h40v30H10z" fill="#c98a5a"/><path d="M30 2L3 28h54z" fill="#9c2435"/><path d="M20 56V42c0-13 20-13 20 0v14z" fill="#33211a"/><g fill="#fff"><circle cx="26" cy="44" r="2.6"/><circle cx="34" cy="44" r="2.6"/></g>`
};
const BACK=`<rect width="100" height="140" rx="12" fill="#3c7d2c"/><g fill="#4b9338">${[0,1,2,3,4,5,6].flatMap(r=>[0,1,2,3,4].filter(c=>(r+c)%2===0).map(c=>`<rect x="${c*20}" y="${r*20}" width="20" height="20"/>`)).join('')}</g><rect x="6" y="6" width="88" height="128" rx="8" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><circle cx="50" cy="70" r="24" fill="#fff"/><g fill="#cfd8d4"><circle cx="42" cy="62" r="3"/><circle cx="52" cy="58" r="3"/><circle cx="61" cy="66" r="3"/><circle cx="45" cy="73" r="3"/><circle cx="56" cy="77" r="3"/><circle cx="47" cy="84" r="3"/></g>`;
const cardSVG=v=>v===null||v===undefined?`<svg viewBox="0 0 100 140" aria-hidden="true">${BACK}</svg>`
  :`<svg viewBox="0 0 100 140" aria-hidden="true"><rect x="1.5" y="1.5" width="97" height="137" rx="11" fill="${v===ACE?'#fff1b8':'#fffdf6'}" stroke="${INK[v]}" stroke-width="3"/><text x="50" y="58" text-anchor="middle" font-family="Fredoka,Calibri,sans-serif" font-weight="600" font-size="58" fill="${INK[v]}">${num(v)}</text><svg x="20" y="70" width="60" height="60" viewBox="0 0 60 60">${ICON[v]}</svg></svg>`;
const cardName=v=>v===null?t('Face-down card'):v===ACE?t('Hole in one, minus 5'):String(v);

const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="80" rx="54" ry="8" fill="#a9d08a"/><g transform="rotate(-10 34 46)"><svg x="12" y="14" width="44" height="62" viewBox="0 0 100 140">${BACK}</svg></g><g transform="rotate(9 86 46)">${cardSVG(9).replace('<svg ','<svg x="64" y="14" width="44" height="62" ')}</g><g>${cardSVG(ACE).replace('<svg ','<svg x="37" y="8" width="48" height="67" ')}</g></svg>`;

/* ---------- rules ---------- */
// slots 0-3 are the top row, 4-7 the bottom row, so slot i sits above slot i+4
const newDeck=n=>{const big=n>6,d=[];for(let v=0;v<=12;v++)for(let i=0;i<(big?12:8);i++)d.push(v);for(let i=0;i<(big?6:4);i++)d.push(ACE);return shuffle(d)};
const BONUS=[0,0,-10,-15,-20];
function scoreOf(cards){ // null = still face down, ignored
  let sum=0;const pairs={},cols=[];
  for(let i=0;i<4;i++){const a=cards[i],b=cards[i+4];
    if(a!==null&&a===b){pairs[a]=(pairs[a]||0)+1;cols.push(true);sum+=a===ACE?2*ACE:0}
    else{cols.push(false);sum+=(a||0)+(b||0)}}
  let bonus=0;for(const v in pairs)bonus+=BONUS[pairs[v]];
  return{sum:sum+bonus,bonus,cols};
}

function create(ctx,roster,set){
  const holes=+set.holes||9,limit=+set.turn;
  const G={phase:'tee',hole:0,order:roster.slice(),grid:{},up:{},card:{},total:{},deck:[],pile:[],cur:0,held:null,closer:null,res:null,ver:0,fx:null,away:{}};
  roster.forEach(id=>{G.card[id]=[];G.total[id]=0});
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const curId=()=>G.order[G.cur];
  const seen=id=>G.grid[id].map((v,i)=>G.up[id][i]?v:null);
  const downs=id=>G.up[id].filter(x=>!x).length;
  const top=()=>G.pile[G.pile.length-1];
  const clock=()=>limit?ctx.timer(limit):ctx.stop();
  const fx=(k,o)=>{G.ver++;G.fx={k,at:Date.now(),...o}};
  function newHole(){
    G.hole++;G.phase='tee';G.deck=newDeck(G.order.length);G.held=null;G.closer=null;G.res=null;G.fx=null;G.away={};G.ver++;
    G.order.forEach(id=>{G.grid[id]=G.deck.splice(0,8);G.up[id]=Array(8).fill(false)});
    G.pile=[G.deck.pop()];G.cur=(G.hole-1)%G.order.length;
    clock();SND.whoosh();
  }
  const teed=id=>8-downs(id)>=2;
  function tee(id,i){if(teed(id)||G.up[id][i])return false;G.up[id][i]=true;fx('flip',{id,i});SND.pop();
    if(G.order.every(teed)){G.phase='turn';G.away={};clock()}return true}
  function draw(){
    if(!G.deck.length){const keep=G.pile.pop();G.deck=shuffle(G.pile);G.pile=[keep]}
    return G.deck.pop();
  }
  function chime(id,i){const g=seen(id),a=g[i%4],b=g[i%4+4];if(a!==null&&a===b)SND.ding();else SND.pop()}
  function endTurn(){
    const id=curId();G.held=null;
    if(!G.closer&&!downs(id)){G.closer=id;SND.drum()}
    const n=(G.cur+1)%G.order.length;
    if(G.closer&&G.order[n]===G.closer){finishHole();return}
    G.cur=n;G.away={};clock();
  }
  function finishHole(){
    G.shown={};G.order.forEach(id=>{G.shown[id]=G.up[id].slice();G.up[id]=Array(8).fill(true)});
    G.res={};G.order.forEach(id=>{const r=scoreOf(G.grid[id]);G.res[id]=r;G.card[id].push(r.sum);G.total[id]+=r.sum});
    G.phase='score';G.revealAt=Date.now();ctx.stop();SND.fanfare();
  }
  const last=()=>G.hole>=holes;
  const standings=()=>G.order.slice().sort((a,b)=>G.total[a]-G.total[b]);
  function next(){
    if(G.phase!=='score')return;
    if(!last()){newHole();ctx.draw();ctx.push();return}
    const st=standings(),low=G.total[st[0]],w=st.filter(id=>G.total[id]===low);
    ctx.over({title:w.length>1?'{p} tie for the win!':'{p} wins!',v:{p:w.map(name).join(' & ')},sub:'Lowest score wins',
      rows:st.map(id=>({id,score:'{n} pts',sv:{n:G.total[id]},win:G.total[id]===low})),side:()=>table(true)});
  }
  // one player action. Returns true when something changed.
  function act(id,d){
    if(G.phase==='tee')return d.a==='flip'&&d.i>=0&&d.i<8?tee(id,d.i|0):false;
    if(G.phase!=='turn'||id!==curId())return false;
    const i=d.i|0,ok=i>=0&&i<8;
    if(!G.held){
      if(d.a==='deck'){G.held={c:draw(),src:'deck'};fx('draw',{id});SND.pop();return true}
      if(d.a==='take'){G.held={c:G.pile.pop(),src:'pile'};fx('take',{id});SND.pop();return true}
      return false;
    }
    if(d.a==='swap'&&ok){const old=G.grid[id][i];G.grid[id][i]=G.held.c;G.up[id][i]=true;G.pile.push(old);fx('swap',{id,i});
      if(G.pile.length&&G.held.c===ACE)SND.laugh();chime(id,i);endTurn();return true}
    if(d.a==='back'&&G.held.src==='pile'){G.pile.push(G.held.c);G.held=null;fx('back',{id});SND.pop();return true}
    if(G.held.src!=='deck')return false;
    if(d.a==='flip'&&ok&&!G.up[id][i]){G.pile.push(G.held.c);G.up[id][i]=true;fx('flip',{id,i,drop:true});chime(id,i);endTurn();return true}
    if(d.a==='keep'&&downs(id)===1){G.pile.push(G.held.c);fx('keep',{id,drop:true});SND.pop();endTurn();return true}
    return false;
  }
  // out of time or phone gone: the computer finishes this turn
  function auto(id){
    if(G.phase==='tee'){[0,5,1,2,3,4,6,7].forEach(i=>tee(id,i));return}
    for(let n=0;n<4&&G.phase==='turn'&&curId()===id;n++){const d=bot(stateOf(id));if(!d||!act(id,d))break}
  }
  function stateOf(id){
    const g=seen(id),base={hole:G.hole,holes,grid:g,total:G.total[id],showing:scoreOf(g).sum,ver:G.ver,cols:scoreOf(g).cols};
    if(G.phase==='tee')return{...base,v:'tee',k:G.hole+'.'+(8-downs(id)),left2:Math.max(0,2-(8-downs(id)))};
    if(G.phase==='turn'){const my=curId()===id;
      return{...base,v:'turn',k:G.ver,my,cur:name(curId()),top:G.held&&!G.pile.length?null:top(),empty:!G.pile.length,held:G.held?{c:G.held.c,src:G.held.src}:null,downs:downs(id),
        closer:G.closer?name(G.closer):null,mine:G.closer===id,done:!!G.closer}}
    return{...base,v:'score',k:G.hole+'s',timed:false,pts:G.res[id].sum,bonus:G.res[id].bonus,last:last(),place:standings().findIndex(x=>G.total[x]===G.total[id])+1,of:G.order.length};
  }

  /* ----- TV pieces ----- */
  function table(full){
    const st=standings(),n=G.hole;
    return`<table class="b9t ${full?'full':''}"><thead><tr><th>${t('Player')}</th>${full?Array.from({length:n},(_,i)=>`<th>${i+1}</th>`).join(''):`<th>${t('Hole {n}',{n})}</th>`}<th>${t('Total')}</th></tr></thead><tbody>${st.filter(P).map(id=>`<tr><td><i style="background:${P(id).color}"></i>${esc(name(id))}</td>${full?G.card[id].map(x=>`<td>${num(x)}</td>`).join(''):`<td>${G.card[id].length>=n?num(G.card[id][n-1]):'–'}</td>`}<td><b>${num(G.total[id])}</b></td></tr>`).join('')}</tbody></table>`;
  }
  function seat(id){
    const g=seen(id),sc=scoreOf(g),turn=G.phase==='turn'&&id===curId(),score=G.phase==='score';
    const cards=g.map((v,i)=>{const late=score&&!G.shown[id][i];
      return`<span class="b9c ${sc.cols[i%4]?'pair':''} ${late?'late':''}" ${late?`style="animation-delay:${.15+(i%4)*.12}s"`:''} data-s="${id}:${i}">${cardSVG(v)}</span>`}).join('');
    const tag=G.closer===id?`<em>${t('Finished')}</em>`:turn?`<em>${t(G.closer?'Last turn':'Playing')}</em>`:G.phase==='tee'&&teed(id)?`<em>✓</em>`:'';
    return`<div class="b9seat ${turn?'turn':''} ${P(id)&&P(id).connected?'':'off'}"><div class="b9n"><i style="background:${P(id)?P(id).color:'#999'}"></i><b>${esc(name(id))}</b>${tag}<span class="sp"></span>${score?`<strong class="${sc.sum<=0?'good':''}">${num(sc.sum)}</strong>`:`<small>${t('Showing')} <b>${num(sc.sum)}</b></small>`}</div><div class="b9g">${cards}</div></div>`;
  }
  function render(){
    const n=G.order.length,cols=n<=3?n:n===4?2:n<=6?3:4,rows=n<=3?1:2,id=curId(),score=G.phase==='score';
    let msg;
    if(G.phase==='tee')msg=t('Tee off! Everyone flips two cards on their phone.');
    else if(score){const best=Math.min(...G.order.map(x=>G.res[x].sum));msg=t('{p} played the best hole: {n}',{p:G.order.filter(x=>G.res[x].sum===best).map(x=>esc(name(x))).join(' & '),n:num(best)})}
    else if(G.held)msg=G.held.src==='deck'?t('{p} drew a card. Swap it in, or toss it?',{p:esc(name(id))}):t('{p} took the discard. Where will it go?',{p:esc(name(id))});
    else msg=t("{p}'s turn: draw, or take the discard?",{p:esc(name(id))});
    return`<div class="b9 ${n>6?'tight':''}" style="--cols:${cols};--rows:${rows}">
      <aside class="b9side ${score?'wide':''}"><div class="b9top"><span class="pill">${t('Hole {a} of {b}',{a:G.hole,b:holes})}</span>${!score&&limit?ctx.clock():''}</div>
        <div class="banner">${msg}</div>
        ${G.closer&&!score?`<div class="b9last">${t('{p} turned over every card. One last turn for everyone else!',{p:esc(name(G.closer))})}</div>`:''}
        ${score?`${table(false)}<button class="pri bigbtn" id="next">${t(last()?'See final scores':'Next hole')}</button>`
        :`<div class="b9piles"><div><span class="b9c" id="b9deck">${cardSVG(null)}</span><small>${t('Deck')}</small></div><div><span class="b9c ${G.pile.length?'':'none'}" id="b9pile">${G.pile.length?cardSVG(top()):''}</span><small>${t('Discard')}</small></div>${G.held?`<div class="b9held"><span class="b9c" id="b9held">${cardSVG(G.held.c)}</span><small>${esc(name(id))}</small></div>`:''}</div><p class="b9deck">${t('In the deck: {a} of each number (0 to 12) and {b} hole in ones (−5)',{a:n>6?12:8,b:n>6?6:4})}</p>`}
      </aside><section class="b9seats">${G.order.map(seat).join('')}</section></div>`;
  }
  // slide cards between the piles and the table, only right after the move that caused it
  let played=0;
  function animate(){
    const f=G.fx;if(!f||f.at===played||Date.now()-f.at>700)return;played=f.at;
    const el=s=>document.querySelector(s),slot=f.i!==undefined?el(`[data-s="${f.id}:${f.i}"]`):null,deck=el('#b9deck'),pile=el('#b9pile'),held=el('#b9held');
    const fly=(e,from,ms=450)=>{if(!e||!from||!e.animate)return;const a=e.getBoundingClientRect(),b=from.getBoundingClientRect();
      e.style.zIndex=5;e.animate([{transform:`translate(${b.left-a.left}px,${b.top-a.top}px) scale(${b.width/a.width})`,transformOrigin:'0 0'},{transform:'none',transformOrigin:'0 0'}],{duration:ms,easing:'cubic-bezier(.3,.8,.3,1)'}).onfinish=()=>e.style.zIndex=''};
    const turnOver=e=>e&&e.animate&&e.animate([{transform:'scaleX(0)'},{transform:'scaleX(1.12)'},{transform:'none'}],{duration:380,easing:'ease-out'});
    if(f.k==='draw')fly(held,deck);
    else if(f.k==='take')fly(held,pile);
    else if(f.k==='swap'){fly(slot,pile||deck);fly(pile,slot)}
    else if(f.k==='flip')turnOver(slot);
    if(f.drop)turnOver(pile);
  }
  return{
    start(){newHole()},
    render,
    mounted(){const n=$('#next');if(n)n.onclick=next;animate()},
    key(e){if(G.phase==='score'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='tee')G.order.forEach(auto);else if(G.phase==='turn')auto(curId());ctx.draw();ctx.push()},
    left(){},
    // a player whose phone has been gone for 6 seconds gets computer turns until it is back
    tick(){
      const wait=G.phase==='tee'?G.order.filter(id=>!teed(id)):G.phase==='turn'?[curId()]:[];
      let hit=false;const now=Date.now();
      wait.forEach(id=>{const p=P(id);if(p&&p.connected){delete G.away[id];return}
        if(!G.away[id])G.away[id]=now;else if(now-G.away[id]>6000){delete G.away[id];auto(id);hit=true}});
      if(hit){ctx.draw();ctx.push()}
    },
    msg(p,d){
      if(d.a==='next'){if(p.vip&&d.h===G.hole)next();return}
      if(G.phase==='turn'&&d.ver!==G.ver)return; // a repeat of an older tap
      if(act(p.id,d)){ctx.draw();ctx.push()}
    },
    state:p=>stateOf(p.id),
    G // for tests
  };
}

/* ---------- phone ---------- */
const phone={
  render(S,api,el){
    let mode='swap';
    const send=d=>{el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({...d,ver:S.ver})};
    const grid=live=>`<div class="b9g big ${live||''}">${S.grid.map((v,i)=>`<button type="button" class="b9c ${S.cols[i%4]?'pair':''}" data-i="${i}" aria-label="${esc(cardName(v))}">${cardSVG(v)}</button>`).join('')}</div>`;
    const head=`<div class="b9ph"><span class="pill">${t('Hole {a} of {b}',{a:S.hole,b:S.holes})}</span><span>${t('Showing')} <b>${num(S.showing)}</b></span><span>${t('Total')} <b>${num(S.total)}</b></span></div>`;
    if(S.v==='tee'){
      el.innerHTML=`${head}<h1>${S.left2?t(S.left2===2?'Tee off: flip two cards':'Flip one more'):t('Ready!')}</h1><p class="muted b9hint">${S.left2?t('Tap any two of your cards.'):t('Waiting for the others…')}</p>${grid(S.left2?'live down':'')}`;
      if(S.left2)el.querySelectorAll('[data-i]').forEach(b=>{const i=+b.dataset.i;if(S.grid[i]===null)b.onclick=()=>send({a:'flip',i});else b.disabled=true});
      return;
    }
    if(S.v==='score'){
      el.innerHTML=`${head}<div class="center" style="flex:none"><h1>${t('This hole: {n}',{n:num(S.pts)})}</h1>${S.bonus?`<span class="pill" style="font-size:18px">${t('Matching bonus: {n}',{n:num(S.bonus)})}</span>`:''}<p class="muted" style="margin:0">${t('Place {a} of {b}. Lowest score wins.',{a:S.place,b:S.of})}</p></div>${grid()}
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.last?'See final scores':'Next hole')}</button>`:`<p class="muted b9hint">${t('Eyes on the TV!')}</p>`}`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.sure({a:'next',h:S.hole})};
      return;
    }
    const lastTurn=S.done?`<div class="b9last">${S.mine?t('You finished! Everyone else gets one last turn.'):t('{p} finished. This is your last turn!',{p:esc(S.closer)})}</div>`:'';
    if(!S.my){
      el.innerHTML=`${head}${S.mine?lastTurn:''}<h1>${t("{p}'s turn",{p:esc(S.cur)})}</h1><div class="b9piles small"><div><span class="b9c ${S.empty?'none':''}">${S.empty?'':cardSVG(S.top)}</span><small>${t('Discard')}</small></div>${S.held?`<div><span class="b9c">${cardSVG(S.held.c)}</span><small>${esc(S.cur)}</small></div>`:''}</div>${grid()}`;
      return;
    }
    if(!S.held){
      el.innerHTML=`${head}${lastTurn}<h1>${t('Your turn')}</h1><div class="b9piles"><button type="button" id="dk"><span class="b9c">${cardSVG(null)}</span>${t('Draw a card')}</button><button type="button" id="tk"><span class="b9c">${cardSVG(S.top)}</span>${t('Take this one')}</button></div>${grid()}`;
      el.querySelector('#dk').onclick=()=>send({a:'deck'});el.querySelector('#tk').onclick=()=>send({a:'take'});
      return;
    }
    const view=()=>{
      const flip=mode==='flip',deck=S.held.src==='deck';
      el.innerHTML=`${head}${lastTurn}<div class="b9hold"><span class="b9c ${flip?'gone':''}">${cardSVG(S.held.c)}</span><div><h1>${flip?t('Now flip one'):t('Swap it in')}</h1><p class="muted">${flip?t('Tap a face-down card to turn it over.'):t('Tap the card it should replace.')}</p></div></div>
        ${grid('live'+(flip?' down':''))}
        ${deck?(flip?`<button type="button" class="wide" id="md">${t('Go back')}</button>`
          :`<div class="row"><button type="button" class="wide" id="md">${t('Discard it, flip a card')}</button>${S.downs===1?`<button type="button" class="wide" id="kp">${t('Discard it, change nothing')}</button>`:''}</div>`)
        :`<button type="button" class="wide" id="bk">${t('Put it back')}</button>`}`;
      el.querySelectorAll('[data-i]').forEach(b=>{const i=+b.dataset.i;if(flip&&S.grid[i]!==null)b.disabled=true;else b.onclick=()=>send({a:mode,i})});
      const on=(q,f)=>{const b=el.querySelector(q);if(b)b.onclick=f};
      on('#md',()=>{mode=flip?'swap':'flip';view()});on('#kp',()=>send({a:'keep'}));on('#bk',()=>send({a:'back'}));
    };
    view();
  }
};

/* ---------- bots: they only use what everyone can see ---------- */
const AVG=5.6;
function guess(g){ // expected final value of a layout, with a little credit for columns that could still match
  let s=0;const pairs={};
  for(let i=0;i<4;i++){const a=g[i],b=g[i+4];
    if(a===null&&b===null)s+=2*AVG-1.5;
    else if(a===null||b===null)s+=(a===null?b:a)+AVG-1.2;
    else if(a===b){pairs[a]=(pairs[a]||0)+1;s+=a===ACE?2*ACE:0}
    else s+=a+b-.6}
  for(const v in pairs)s+=BONUS[pairs[v]];
  return s;
}
function best(g,c){let r={i:0,gain:-99};const now=guess(g);
  for(let i=0;i<8;i++){const h=g.slice();h[i]=c;const gain=now-guess(h);if(gain>r.gain)r={i,gain}}return r}
function bot(S){
  if(S.v==='tee')return S.left2?{a:'flip',i:pick([0,1,2,3,4,5,6,7].filter(i=>S.grid[i]===null))}:null;
  if(S.v!=='turn'||!S.my)return null;
  const d=o=>({...o,ver:S.ver});
  if(!S.held)return best(S.grid,S.top).gain>=3.2?d({a:'take'}):d({a:'deck'});
  const b=best(S.grid,S.held.c);
  if(S.held.src==='pile'||b.gain>.8)return d({a:'swap',i:b.i});
  const down=[0,1,2,3,4,5,6,7].filter(i=>S.grid[i]===null);
  if(down.length===1&&!S.done&&S.showing>6)return d({a:'keep'});
  if(!down.length)return d({a:'swap',i:b.i});
  // turn over a card whose partner is still hidden first: more to gain later
  const open=down.filter(i=>S.grid[(i+4)%8]===null);
  return d({a:'flip',i:pick(open.length?open:down)});
}

/* ---------- styles ---------- */
const css=document.createElement('style');css.textContent=`
.g-backnine{--g:#4d7c0f;--g-soft:#e9f3d6}
.b9c{display:block;position:relative;width:var(--w);aspect-ratio:5/7;border-radius:12%/8.6%;box-shadow:0 2px 5px rgba(0,0,0,.22);background:none;border:0;padding:0;min-height:0}
.b9c svg{display:block;width:100%;height:100%;border-radius:12%/8.6%}
.b9c svg svg{border-radius:0}
.b9c.none{border:2px dashed var(--line);box-shadow:none}
.b9c.pair{box-shadow:0 0 0 4px #f4c542,0 2px 5px rgba(0,0,0,.22)}
.b9c.late{animation:b9turn .45s ease-out both}
@keyframes b9turn{from{transform:scaleX(0)}60%{transform:scaleX(1.1)}to{transform:none}}
.b9g{display:grid;grid-template-columns:repeat(4,var(--w));gap:9px;justify-content:center}
.b9{display:grid;grid-template-columns:minmax(250px,19vw) minmax(0,1fr);gap:22px;flex:1;align-items:stretch;--w:min(calc((81vw - 110px)/var(--cols)/4 - 18px),calc(((100vh - 180px)/var(--rows) - 100px)/2*.714),150px)}
.b9:has(.b9side.wide){grid-template-columns:minmax(300px,24vw) minmax(0,1fr);--w:min(calc((76vw - 110px)/var(--cols)/4 - 18px),calc(((100vh - 180px)/var(--rows) - 100px)/2*.714),150px)}
.b9side{display:flex;flex-direction:column;gap:16px;justify-content:center}
.b9top{display:flex;align-items:center;justify-content:space-between;gap:10px}.b9top .pill{font-size:18px}
.b9top .clock{width:92px}.b9top .clock b{font-size:32px}
.b9side .banner{font-size:clamp(19px,1.7vw,30px);line-height:1.2;overflow-wrap:anywhere}
.b9last{background:#f4c542;color:#3a2a00;border-radius:12px;padding:10px 14px;font-weight:700;font-size:clamp(15px,1.15vw,20px);line-height:1.25}
.b9piles{display:flex;gap:14px;justify-content:center;--w:clamp(74px,5.4vw,104px)}
.b9piles>div{display:grid;gap:6px;justify-items:center}.b9piles small{font-weight:700;color:var(--ink-2);font-size:16px;max-width:var(--w);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.b9held .b9c{box-shadow:0 0 0 4px var(--g),0 6px 16px rgba(0,0,0,.3)}
.b9deck{margin:0;text-align:center;font-size:clamp(14px,1vw,18px);line-height:1.3;color:var(--ink-2)}
.b9seats{display:grid;grid-template-columns:repeat(var(--cols),minmax(0,1fr));gap:14px;align-content:center}
.b9seat{background:var(--surface);border:3px solid var(--line);border-radius:16px;padding:10px 12px 14px;display:grid;gap:10px;align-content:center}
.b9seat.turn{border-color:var(--g);background:var(--g-soft)}
.b9seat.off .b9n{opacity:.5}
.b9.tight .turn em{display:none}
:root.th-dark .g-backnine .pill{color:#b5dc7a}
@media (prefers-color-scheme:dark){:root:not([class*=th-]) .g-backnine .pill{color:#b5dc7a}}
.b9n{display:flex;align-items:center;gap:8px;font-size:clamp(16px,1.35vw,24px);min-height:36px;white-space:nowrap}
.b9n i,.b9t i{width:16px;height:16px;border-radius:50%;flex:none;display:inline-block}
.b9n>b{overflow:hidden;text-overflow:ellipsis}.b9n .sp{flex:1}.b9n small{color:var(--ink-2);font-size:.8em}
.b9n em{font-style:normal;font-size:.68em;font-weight:800;background:var(--g);color:#fff;border-radius:999px;padding:1px 9px}
.b9n strong{font:600 1.5em/1 var(--f-fun);color:var(--ink)}.b9n strong.good{color:#1f8a4c}
.b9t{border-collapse:collapse;width:100%;background:var(--surface);border:1px solid var(--line);border-radius:12px;font-size:clamp(16px,1.3vw,22px);overflow:hidden}
.b9t th,.b9t td{padding:6px 9px;text-align:right;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}
.b9t th{color:var(--ink-2);font-size:.8em}.b9t th:first-child,.b9t td:first-child{text-align:left;font-weight:700;overflow-wrap:anywhere}.b9t td i{margin-right:7px}
.b9t.full{font-size:clamp(14px,1.05vw,19px)}.b9t.full th,.b9t.full td{padding:7px 6px}
.b9ph{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:17px;color:var(--ink-2)}.b9ph b{color:var(--ink);font-size:20px}
#gv:has(.b9last){--used:466px}
@media (max-width:350px){#gv{--used:434px}#gv:has(.b9last){--used:520px}}
#gv .b9g.big{--w:min(calc((100vw - 58px)/4),calc((100dvh - var(--used,404px))/2*.714),130px);gap:10px;margin:2px 0}
.b9g.big .b9c{cursor:default}.b9g.big .b9c:disabled{opacity:1}
.b9g.live .b9c:not(:disabled){cursor:pointer;outline:3px dashed var(--g);outline-offset:1px}
.b9g.live.down .b9c:disabled{opacity:.45}
.b9hint{margin:0;text-align:center}
#gv .row .wide{padding:6px 10px;line-height:1.15;font-size:18px}#gv h1{font-size:26px}#gv>h1{text-align:center}
#gv .b9piles{--w:64px}#gv .b9piles.small{--w:52px}
#gv .b9piles button{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px;font-size:18px;border:2px solid var(--g);background:var(--g-soft)}
.b9hold{display:flex;align-items:center;gap:14px;--w:74px}.b9hold p{margin:4px 0 0}.b9hold .b9c{flex:none;box-shadow:0 0 0 4px var(--g)}.b9hold .gone{opacity:.4}
@media (prefers-reduced-motion:reduce){.b9c.late{animation:none}}
`;document.head.appendChild(css);

/* ---------- Spanish ---------- */
Object.assign(I18N,{
'Swap your cards for low ones and match columns. Lowest score after nine holes wins.':'Cambia tus cartas por otras más bajas y empareja columnas. Gana la puntuación más baja tras nueve hoyos.',
'Holes':'Hoyos','3 holes (quick)':'3 hoyos (rápido)','6 holes':'6 hoyos','9 holes':'9 hoyos','No limit':'Sin límite',
'Hole {n}':'Hoyo {n}','Hole {a} of {b}':'Hoyo {a} de {b}','Player':'Jugador','Total':'Total','Showing':'A la vista','Deck':'Mazo','Discard':'Descarte','Finished':'Terminó','Last turn':'Último turno','Playing':'Jugando',
'Face-down card':'Carta boca abajo','Hole in one, minus 5':'Hoyo en uno, menos 5',
'Tee off! Everyone flips two cards on their phone.':'¡A jugar! Cada uno voltea dos cartas en su teléfono.','{p} played the best hole: {n}':'El mejor hoyo fue de {p}: {n}',
'{p} drew a card. Swap it in, or toss it?':'{p} robó una carta. ¿La cambia o la descarta?','{p} took the discard. Where will it go?':'{p} tomó el descarte. ¿Dónde la pondrá?',"{p}'s turn: draw, or take the discard?":'Turno de {p}: ¿roba o toma el descarte?',
'{p} turned over every card. One last turn for everyone else!':'{p} volteó todas sus cartas. ¡Un último turno para los demás!','{p} finished. This is your last turn!':'{p} terminó. ¡Este es tu último turno!','You finished! Everyone else gets one last turn.':'¡Terminaste! Los demás tienen un último turno.',
'Next hole':'Siguiente hoyo','{p} tie for the win!':'¡Empate en el primer lugar: {p}!','Lowest score wins':'Gana la puntuación más baja',
'Tee off: flip two cards':'Para empezar, voltea dos cartas','Flip one more':'Voltea una más','Ready!':'¡Listo!','Tap any two of your cards.':'Toca dos de tus cartas, las que quieras.',
'This hole: {n}':'Este hoyo: {n}','Matching bonus: {n}':'Bono por parejas: {n}','Place {a} of {b}. Lowest score wins.':'Puesto {a} de {b}. Gana la puntuación más baja.',
'Draw a card':'Robar una carta','Take this one':'Tomar esta','Swap it in':'Cámbiala','Now flip one':'Ahora voltea una','Tap a face-down card to turn it over.':'Toca una carta boca abajo para voltearla.','Tap the card it should replace.':'Toca la carta que quieres reemplazar.',
'In the deck: {a} of each number (0 to 12) and {b} hole in ones (−5)':'En el mazo: {a} de cada número (0 a 12) y {b} hoyos en uno (−5)','Go back':'Volver','Discard it, flip a card':'Descartarla y voltear una carta','Discard it, change nothing':'Descartarla sin cambiar nada','Put it back':'Devolverla'
});

registerGame({id:'backnine',name:'Backyard Nine',tag:'Swap your cards for low ones and match columns. Lowest score after nine holes wins.',players:[2,8],art:ART,
  how:['Everyone has 8 cards face down in two rows of four. To start, flip any two. <b>Low cards are good, and the lowest total score wins.</b>','On your turn, <b>draw from the deck</b> or <b>take the top discard</b>, then swap it for any of your cards, face up or face down. If you drew from the deck, you can discard it instead and flip one of your face-down cards.','<b>Match the top and bottom of a column</b> and those two cards count 0. A <b>hole in one</b> card is worth −5, and a pair of them is worth −10.','Two matching columns of the <b>same number</b> earn an extra −10. Three earn −15, and four earn −20.','With only one card left face down, you may discard your draw and change nothing. When someone turns over their last card, everyone else gets one more turn. Then all cards are shown and scored.','<b>The deck:</b> 8 of each number from 0 to 12, plus 4 hole in ones (108 cards). With 7 or 8 players: 12 of each number, plus 6 hole in ones (162 cards).'],
  howEs:['Cada uno tiene 8 cartas boca abajo en dos filas de cuatro. Para empezar, voltea dos. <b>Las cartas bajas son buenas y gana la puntuación total más baja.</b>','En tu turno, <b>roba del mazo</b> o <b>toma la carta del descarte</b>, y cámbiala por cualquiera de tus cartas, boca arriba o boca abajo. Si robaste del mazo, también puedes descartarla y voltear una de tus cartas boca abajo.','<b>Empareja la carta de arriba y la de abajo de una columna</b> y esas dos cartas valen 0. Una carta de <b>hoyo en uno</b> vale −5, y una pareja de ellas vale −10.','Dos columnas emparejadas con el <b>mismo número</b> dan un extra de −10. Tres dan −15 y cuatro dan −20.','Si solo te queda una carta boca abajo, puedes descartar la que robaste sin cambiar nada. Cuando alguien voltea su última carta, los demás tienen un turno más. Luego se muestran todas las cartas y se cuentan los puntos.','<b>El mazo:</b> 8 de cada número del 0 al 12, más 4 hoyos en uno (108 cartas). Con 7 u 8 jugadores: 12 de cada número, más 6 hoyos en uno (162 cartas).'],
  settings:[{k:'holes',label:'Holes',opts:[[3,'3 holes (quick)'],[6,'6 holes'],[9,'9 holes']],def:9},{k:'turn',label:'Time per turn',opts:[[30,'30 sec'],[45,'45 sec'],[60,'60 sec'],[0,'No limit']],def:45}],
  bot,create,phone,scoreOf,newDeck});
})();
