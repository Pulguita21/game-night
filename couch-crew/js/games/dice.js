/* Cup & Bluff: everyone hides their own dice under a cup (their phone). Take turns raising a bid
   on how many of a face are on the whole table, or call "Liar!". Wrong side loses a die. */
(()=>{
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="60" cy="80" rx="52" ry="8" fill="#1f5a3b"/><path d="M22 76l8-54h36l8 54z" fill="#c0392b"/><rect x="26" y="18" width="44" height="8" rx="3" fill="#8e2a20"/><path d="M34 34h28" stroke="#fff" stroke-width="3" opacity=".4"/><g transform="rotate(-12 92 62)"><rect x="78" y="48" width="28" height="28" rx="6" fill="#fff" stroke="#ccc"/><circle cx="85" cy="55" r="3" fill="#222"/><circle cx="92" cy="62" r="3" fill="#222"/><circle cx="99" cy="69" r="3" fill="#222"/></g></svg>`;
const die=(f,cls='',s)=>`<span class="die f${f} ${cls}"${s?` style="--s:${s}px"`:''}>${'<i></i>'.repeat(9)}</span>`;
const blank=s=>`<span class="die"${s?` style="--s:${s}px;background:#3a2a20;border-color:#3a2a20"`:''}></span>`;

function create(ctx,roster,set){
  const wild=set.wild==='on';
  const G={outAt:{},phase:'roll',dice:{},count:{},round:0,bid:null,hist:[],cur:0,order:roster.slice(),last:null,autoAt:0};
  roster.forEach(id=>G.count[id]=set.dice);
  const P=ctx.P,on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  const alive=()=>G.order.filter(id=>G.count[id]>0);
  const total=()=>alive().reduce((a,id)=>a+G.count[id],0);
  const curId=()=>G.order[G.cur];
  function roll(starter){
    G.round++;G.phase='bid';G.bid=null;G.hist=[];G.call=null;
    alive().forEach(id=>G.dice[id]=Array.from({length:G.count[id]},()=>1+Math.floor(Math.random()*6)).sort());
    G.cur=G.order.indexOf(starter&&G.count[starter]>0?starter:alive()[0]);
    SND.roll();turnTimer();
  }
  function turnTimer(){ctx.timer(set.turn);G.autoAt=0}
  function advance(){do{G.cur=(G.cur+1)%G.order.length}while(G.count[G.order[G.cur]]<=0)}
  const minFace=wild?2:1;
  function valid(q,f){if(!(q>=1&&q<=total()&&f>=minFace&&f<=6))return false;if(!G.bid)return true;return q>G.bid.q||(q===G.bid.q&&f>G.bid.f)}
  function bid(id,q,f){G.bid={q,f,by:id};G.hist.push({q,f,by:id});SND.pop();advance();turnTimer();ctx.draw();ctx.push()}
  function call(id){
    if(!G.bid)return;
    const {q,f,by}=G.bid;
    let n=0;alive().forEach(pid=>G.dice[pid].forEach(d=>{if(d===f||(wild&&d===1&&f!==1))n++}));
    const loser=n>=q?id:by;
    G.call={by:id,n,loser,q,f,bidder:by};G.phase='reveal';ctx.stop();SND.drum();
    G.count[loser]--;if(G.count[loser]<=0)G.outAt[loser]=Date.now();
    setTimeout(()=>{if(G.phase==='reveal'){G.count[loser]?SND.buzz():SND.crack()}},1400);
    ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='reveal')return;
    const a=alive();
    if(a.length<=1){
      const rest=G.order.filter(id=>id!==a[0]).sort((x,y)=>(G.outAt[y]||0)-(G.outAt[x]||0));
      ctx.over({title:'{p} wins!',v:{p:name(a[0])},sub:'Last cup standing',rows:[a[0],...rest].map((id,i)=>({id,score:i===0?'Winner':'#'+(i+1),win:i===0}))});return}
    roll(G.call.loser);ctx.draw();ctx.push();
  }
  function auto(){
    const id=curId();const mine=G.dice[id]||[];
    if(!G.bid){const f=mostCommon(mine);bid(id,Math.max(1,mine.filter(d=>d===f||(wild&&d===1)).length),f);return}
    const {q,f}=G.bid;const own=mine.filter(d=>d===f||(wild&&d===1&&f!==1)).length;
    const exp=own+(total()-mine.length)*(wild&&f!==1?1/3:1/6);
    if(q>exp+.6){call(id);return}
    // smallest raise: same quantity, higher face, else +1
    if(f<6)bid(id,q,f+1);else if(q+1<=total())bid(id,q+1,minFace);else call(id);
  }
  function mostCommon(arr){const c={};arr.forEach(d=>{if(d>=minFace)c[d]=(c[d]||0)+1});let best=6,bn=-1;for(const k in c)if(c[k]>bn){bn=c[k];best=+k}return best}
  return{
    start(){roll(pick(roster))},
    render(){
      const a=alive(),cid=curId();
      const seats=`<div class="seats">${G.order.map(id=>{const out=G.count[id]<=0&&!(G.phase==='reveal'&&G.call.loser===id);
        const showDice=G.phase==='reveal'&&G.dice[id];
        return`<div class="seat ${G.phase==='bid'&&id===cid?'turn':''} ${out?'out':''}"><div class="nm"><i style="background:${P(id)?.color}"></i>${esc(name(id))}${P(id)&&!P(id).connected?` <em class="muted">(${t('away')})</em>`:''}</div>
          <div class="mini">${showDice?G.dice[id].map(d=>die(d,d===G.call.f||(wild&&d===1&&G.call.f!==1)?'hit':'dim')).join(''):out?`<span class="muted">${t('Out')}</span>`:Array.from({length:G.count[id]},()=>blank(30)).join('')}</div></div>`}).join('')}</div>`;
      const bidHTML=G.bid?`<div class="bidbig pop"><span>${G.bid.q} ×</span>${die(G.bid.f,'',90)}</div><h2>${t('by {p}',{p:esc(name(G.bid.by))})}</h2>`:`<div class="bidbig" style="font-size:clamp(28px,3vw,50px)">${t('No bid yet')}</div>`;
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {n}',{n:G.round})}</span><span class="pill" style="font-size:18px">${t('{n} dice on the table',{n:total()})}</span>${wild?`<span class="pill" style="font-size:18px">${t('1s are wild')}</span>`:''}<span class="sp"></span>${G.phase==='bid'?ctx.clock():`<button class="pri bigbtn" id="next">${t(alive().length<=1?'See the winner':'Next round')}</button>`}</div>`;
      if(G.phase==='bid')return`${head}<div class="stage" style="gap:18px">
        <div class="felt" style="width:min(100%,900px);display:flex;flex-direction:column;align-items:center;gap:8px">${bidHTML.replace('<h2>','<h2 style="color:#fff">')}</div>
        <h1 style="font-size:clamp(30px,3vw,54px)">${t('{p}: raise or call “Liar!”',{p:`<span style="color:${P(cid)?.color}">${esc(name(cid))}</span>`})}</h1>
        ${seats}
        <div class="chips" style="justify-content:center">${G.hist.slice(-8).map(h=>`<span class="chip" style="padding:4px 12px">${esc(name(h.by))}: ${h.q} × ${die(h.f,'',26)}</span>`).join('')}</div></div>`;
      const c=G.call;const cut=G.count[c.loser]<=0;
      return`${head}<div class="stage" style="gap:16px">
        <div class="banner pop">${t('{p} called “Liar!” on {b}',{p:esc(name(c.by)),b:`${c.q} × ${die(c.f,'',40)}`})}</div>
        <h1 class="pop" style="animation-delay:.9s">${t(c.n===1?'There is {n}!':'There are {n}!',{n:c.n})}</h1>
        <h2 class="pop" style="animation-delay:1.4s">${t(cut?'{p} loses a die and is out!':'{p} loses a die.',{p:esc(name(c.loser))})}</h2>
        ${seats}</div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(G.phase==='reveal'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='bid')auto()},
    tick(){if(G.phase==='bid'&&!on(curId())){if(!G.autoAt)G.autoAt=Date.now()+4000;else if(Date.now()>G.autoAt){G.autoAt=0;auto()}}},
    msg(p,d){
      const me=p.id;
      if(G.phase==='bid'&&curId()===me&&d.r===G.hist.length){
        if(d.a==='bid'&&valid(d.q|0,d.f|0))bid(me,d.q|0,d.f|0);
        else if(d.a==='call'&&G.bid&&G.bid.by!==me)call(me);
      }else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id;const mine=G.dice[me]&&G.count[me]>0?G.dice[me]:[];
      const base={dice:G.phase==='reveal'&&G.call.loser===me?G.dice[me]:mine,count:G.count[me],wild,minFace,total:total(),bid:G.bid?{q:G.bid.q,f:G.bid.f,by:name(G.bid.by)}:null,round:G.round};
      if(G.count[me]<=0&&!(G.phase==='reveal'&&G.call.loser===me))return{...base,v:'out',k:'out',timed:false};
      if(G.phase==='bid'){const my=curId()===me;return{...base,v:'bid',k:G.round+':'+G.hist.length+(my?'me':''),my,r:G.hist.length,who:name(curId()),mineIsBid:G.bid&&G.bid.by===me}}
      const c=G.call;return{...base,v:'reveal',k:String(G.round),timed:false,msg:c.loser===me?(G.count[me]<=0?'You lost your last die. You\'re out!':'You lose a die!'):'Safe this time!',n:c.n};
    }
  };
}

const phone={
  render(S,api,el){
    const mine=`<div class="secret" style="background:#1f5a3b"><span class="cover">${t('Tap to peek')}</span><small>${t('Your dice ({n})',{n:S.dice.length})}</small><div class="dice">${S.dice.map(d=>die(d,'',50)).join('')}</div><small style="opacity:.7">${t('Tap to hide')}${S.wild?' · '+t('1s are wild'):''}</small></div>`;
    const bidLine=S.bid?`<div class="card" style="align-items:center;padding:10px"><h2>${t('Current bid by {p}',{p:esc(S.bid.by)})}</h2><div class="bidbig" style="font-size:40px;gap:10px">${S.bid.q} × ${die(S.bid.f,'',46)}</div></div>`:`<div class="card" style="text-align:center"><h2>${t('No bid yet this round')}</h2></div>`;
    if(S.v==='bid'){
      if(!S.my){el.innerHTML=`${mine}${bidLine}<div class="center"><h1 style="font-size:26px">${t('{p} is thinking…',{p:esc(S.who)})}</h1><p class="muted">${t('Total on the table: {n} dice',{n:S.total})}</p></div>`;return}
      // build the smallest legal bid to start from
      let q=S.bid?S.bid.q:1,f=S.bid?S.bid.f:S.minFace;
      if(S.bid){if(f<6)f++;else{q++;f=S.minFace}}
      const st={q,f};
      const ok=()=>!S.bid||st.q>S.bid.q||(st.q===S.bid.q&&st.f>S.bid.f);
      const draw=()=>{
        el.innerHTML=`${mine}${bidLine}<h1 style="font-size:26px">${t('Your move!')}</h1>
          <div class="card" style="gap:10px"><h2>${t('Raise the bid: at least…')}</h2>
            <div class="stepper" style="justify-content:center"><button id="qm" aria-label="${t('Fewer')}">−</button><b>${st.q}</b><button id="qp" aria-label="${t('More')}">+</button><span class="muted">${t('of')}</span></div>
            <div class="faces">${[1,2,3,4,5,6].map(x=>`<button data-f="${x}" aria-pressed="${x===st.f}" ${x<S.minFace?'disabled':''}>${die(x,'',38)}</button>`).join('')}</div>
            <button class="pri wide" id="bid" ${ok()?'':'disabled'}>${t('Bid {q} × {f}',{q:st.q,f:st.f})}${ok()?'':' '+t('(too low)')}</button></div>
          ${S.bid&&!S.mineIsBid?`<button class="warn wide" id="liar">${t('Liar!')}</button>`:''}`;
        el.querySelector('#qm').onclick=()=>{if(st.q>1){st.q--;draw()}};
        el.querySelector('#qp').onclick=()=>{if(st.q<S.total){st.q++;draw()}};
        el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{st.f=+b.dataset.f;draw()});
        el.querySelector('#bid').onclick=()=>{if(!ok())return;el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'bid',q:st.q,f:st.f,r:S.r})};
        const l=el.querySelector('#liar');if(l)l.onclick=()=>{el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'call',r:S.r})};
        if(api.mem.hid)el.querySelector('.secret').classList.add('hidden');
      };
      draw();
    }else if(S.v==='reveal'){
      el.innerHTML=`${mine}<div class="center"><h1>${esc(t(S.msg))}</h1><p class="muted" style="font-size:18px">${t('There were {n} on the table. Look at the TV!',{n:S.n})}</p>
        ${S.me.vip?`<button class="pri wide" id="nx">${t('Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }else{
      el.innerHTML=`<div class="center"><h1>${t("You're out")}</h1><p class="muted" style="font-size:18px">${t('No dice left. Stick around and heckle. Watch the TV!')}</p>${ART.replace('<svg','<svg style="width:180px"')}</div>`;
    }
  }
};
registerGame({id:'dice',name:'Cup & Bluff',tag:'Bid on hidden dice. Call the liar.',players:[2,8],art:ART,
  how:['Everyone rolls dice in secret. Only <b>your</b> phone shows <b>your</b> dice.','On your turn, raise the bid on how many of a face are on the <b>whole table</b> (like “five 4s”), or call <b>Liar!</b> on the last bid.','All dice are revealed. If the bid was there, the caller loses a die; if not, the bidder does. Last player with dice wins.'],
  settings:[{k:'dice',label:'Dice each',help:'How many dice each player starts with. More dice means a longer game.',opts:[[3,'3 dice'],[4,'4 dice'],[5,'5 dice']],def:5},{k:'wild',label:'1s are wild',help:'If Yes, 1s count as any face when a bid is checked, so big bids are safer.',opts:[['on','Yes'],['off','No']],def:'on'},{k:'turn',label:'Time per turn',help:'How long each player has to raise the bid or call Liar. If time runs out, the game plays for them.',opts:[[30,'30 sec'],[45,'45 sec'],[60,'60 sec']],def:45}],
  howEs:['Todos tiran los dados en secreto. Solo <b>tu</b> teléfono muestra <b>tus</b> dados.','En tu turno, sube la apuesta de cuántos dados de una cara hay en <b>toda la mesa</b> (por ejemplo “cinco 4”), o grita <b>¡Mentiroso!</b> a la última apuesta.','Se muestran todos los dados. Si la apuesta se cumple, pierde un dado quien acusó; si no, quien apostó. Gana el último con dados.'],
  bot(S){
    if(S.v!=='bid'||!S.my)return null;const w=S.wild,mine=S.dice||[],mf=S.minFace,others=S.total-mine.length;
    const cnt=f=>mine.filter(d=>d===f||(w&&d===1&&f!==1)).length,exp=f=>cnt(f)+others*(w&&f!==1?1/3:1/6);
    if(!S.bid){let best=6,bn=-1;for(let f=mf;f<=6;f++)if(cnt(f)>bn){bn=cnt(f);best=f}return{a:'bid',q:Math.max(1,bn),f:best,r:S.r}}
    const {q,f}=S.bid;if(!S.mineIsBid&&q>exp(f)+.6)return{a:'call',r:S.r};
    const opts=[];for(let ff=mf;ff<=6;ff++){const nq=ff>f?q:q+1;if(nq<=S.total)opts.push({q:nq,f:ff,e:exp(ff)-nq+Math.random()*.4})}
    opts.sort((a,b)=>b.e-a.e);const o=opts[0];
    if((!o||o.e<-1.2)&&!S.mineIsBid)return{a:'call',r:S.r};return o?{a:'bid',q:o.q,f:o.f,r:S.r}:null},
  create,phone});
})();
