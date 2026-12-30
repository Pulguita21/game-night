/* Couch Crew: the TV host (lobby + game picker) and the phone controller.
   One page does both jobs: no query = TV host, ?join=CODE = phone. */
'use strict';
const LOGO=`<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="18" width="40" height="16" rx="6" fill="var(--accent)"/><rect x="9" y="10" width="30" height="14" rx="5" fill="var(--accent)" opacity=".75"/><rect x="2" y="20" width="9" height="16" rx="4" fill="#e8a23a"/><rect x="37" y="20" width="9" height="16" rx="4" fill="#e8a23a"/><rect x="8" y="34" width="4" height="6" rx="1" fill="var(--ink-3)"/><rect x="36" y="34" width="4" height="6" rx="1" fill="var(--ink-3)"/><circle cx="18" cy="17" r="2.4" fill="#fff"/><circle cx="30" cy="17" r="2.4" fill="#fff"/></svg>`;
const PACK='Couch Crew';
const THEMES=[['','Auto'],['th-light','Light'],['th-white','White'],['th-dark','Dark'],['th-blue','Blue'],['th-green','Green'],['th-red','Red'],['th-pink','Pink'],['th-purple','Purple']];
const HOWOF=g=>LANG==='es'&&g.howEs?g.howEs:g.how;
const REACTS=['Ha!','LOL','Wow','No way!','Liar!','GG'];
const REACT=i=>t(REACTS[i]);
const fmtS=s=>s>=100?Math.floor(s/60)+':'+String(s%60).padStart(2,'0'):String(s);
const clockHTML=total=>`<div class="clock"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" stroke="var(--line)"/><circle class="arc" cx="50" cy="50" r="44" stroke="var(--g)" stroke-linecap="round" stroke-dasharray="276.5" stroke-dashoffset="0"/></svg><b class="secs">${fmtS(total)}</b></div>`;
const chipHTML=(p,extra='',after='')=>p?`<span class="chip ${p.connected?'':'off'} ${extra}"><i style="background:${p.color}">${esc((p.name[0]||'?').toUpperCase())}</i>${esc(p.name)}${after}</span>`:'';

function howModal(gid){const g=GAMES[gid];if(!g)return;const d=document.createElement('div');d.className='modal g-'+gid;
  const col=(lang,title,steps,btn)=>`<div class="howcol" lang="${lang}"><h2 class="fun">${title}</h2><ol>${(steps||[]).map(x=>`<li>${x}</li>`).join('')}</ol></div>`;
  d.innerHTML=`<div class="card howdlg"><div class="howcols">${col('en','How to play '+esc(g.name),g.how)}${g.howEs?col('es','Cómo se juega '+esc(g.name),g.howEs):''}</div><button class="pri" style="min-height:50px">${t('Got it')}</button></div>`;
  document.body.appendChild(d);d.querySelector('button').onclick=()=>d.remove();d.onclick=e=>{if(e.target===d)d.remove()}}

/* ======================================================
   HOST (TV)
   ====================================================== */
function host(){
  // opened from the Game Night menu for one game (?game=id): show just that game, no picker
  const FOCUS=!!GAMES[Q.get('game')];
  const toMenu=()=>{location.href='../?room='+H.code+(LOCAL?'&local=1':'')};
  const H={code:'',phase:'lobby',players:[],gid:GAMES[Q.get('game')]?Q.get('game'):GAMES[store.get('cc-game')]?store.get('cc-game'):GAME_ORDER[0],
    theme:store.get('cc-theme')||'',es:store.get('cc-es-tv')==='1',deadline:0,total:0,over:null};
  let inst=null,timeFired=false;
  const links=new Map();
  const app=$('#app');
  const joinURL=()=>{const u=new URL(location.href);u.search='';u.hash='';return u.href+'?join='+H.code+(LOCAL?'&local=1':'')+(T.broker?'&b='+T.broker:'')};
  const P=id=>H.players.find(p=>p.id===id);
  const live=()=>H.players.filter(p=>p.connected);
  // players a game can use: bots only join games that know how to play them
  const playable=g=>live().filter(p=>!p.bot||g.bot);
  // teams (Guy 2026-12-25): the party leader (or the TV) can pick the teams or leave them random.
  // Team games register teams:{keys:[[key,name]...],min,from}; the pick goes to create() as set.tm={playerId:key}
  const TM={};const tmOf=gid=>TM[gid]||(TM[gid]={mode:'random',map:{}});
  const teamsOn=g=>!!g.teams&&playable(g).length>=(g.teams.from||0);
  function teamFix(g){const T=tmOf(g.id),ks=g.teams.keys.map(k=>k[0]),ps=playable(g).map(p=>p.id);
    Object.keys(T.map).forEach(id=>{if(!ps.includes(id)||!ks.includes(T.map[id]))delete T.map[id]});
    ps.forEach(id=>{if(!T.map[id]){const n=ks.map(k=>ps.filter(x=>T.map[x]===k).length);T.map[id]=ks[n.indexOf(Math.min(...n))]}});return T}
  function teamShuffle(g){const T=tmOf(g.id),ks=g.teams.keys.map(k=>k[0]);T.map={};shuffle(playable(g).map(p=>p.id)).forEach((id,i)=>T.map[id]=ks[i%ks.length]);T.mode='pick'}
  const teamView=g=>{const T=teamFix(g);return g.teams.keys.map(([k,n])=>({k,n,ids:playable(g).filter(p=>T.map[p.id]===k).map(p=>({id:p.id,name:p.name,color:p.color}))}))};
  const teamBad=g=>{if(!teamsOn(g)||tmOf(g.id).mode!=='pick')return'';const m=g.teams.min||1;return teamView(g).some(x=>x.ids.length<m)?t('Each team needs at least {n} players.',{n:m}):''};
  function teamOp(g,d){if(!teamsOn(g))return;const T=tmOf(g.id),ks=g.teams.keys.map(k=>k[0]);
    if(d.op==='mode'&&(d.v==='random'||d.v==='pick')){T.mode=d.v;if(d.v==='pick')teamFix(g)}
    else if(d.op==='shuffle')teamShuffle(g);
    else if(d.op==='move'){teamFix(g);if(T.map[d.id]){T.map[d.id]=ks.includes(d.k)?d.k:ks[(ks.indexOf(T.map[d.id])+1)%ks.length];T.mode='pick'}}
    else return;SND.pop();H.phase==='over'?viewOver():viewLobby();pushAll()}
  const teamHTML=g=>{const T=tmOf(g.id),pick=T.mode==='pick',bad=teamBad(g);
    return`<div class="teambox g-${g.id}"><div class="trow"><label class="tsel"><span>${t('Teams')}</span><select data-tmode><option value="random"${pick?'':' selected'}>🎲 ${t('Random every game')}</option><option value="pick"${pick?' selected':''}>✋ ${t("I'll pick the teams")}</option></select></label><button data-tshuf>🔀 ${t('Shuffle teams')}</button></div>
      ${pick?`<p class="muted">${t('Tap a name to move it to the other team.')}</p><div class="tcols">${teamView(g).map(x=>`<div class="tcol"><b>${esc(t(x.n))}</b>${x.ids.map(p=>`<button data-tmove="${p.id}" class="tchip"><i style="background:${p.color}"></i>${esc(p.name)}</button>`).join('')||`<span class="muted">${t('Nobody yet')}</span>`}</div>`).join('')}</div>`
        :`<p class="muted">${t('Teams are mixed at random when the game starts.')}</p>`}${bad?`<p class="twarn">${bad}</p>`:''}</div>`};
  const setting=(gid,k)=>{const s=(GAMES[gid].settings||[]).find(x=>x.k===k);const v=store.get('cc-set-'+gid+'-'+k);return v!==null&&s.opts.some(o=>String(o[0])===v)?(isNaN(+v)?v:+v):s.def};

  function shell(inner){
    const g=H.phase==='lobby'?null:GAMES[H.gid];
    setGame(g?g.id:'');
    app.innerHTML=`<div class="tv"><header><div class="logo fun">${g?g.art.replace('<svg','<svg style="width:1.6em;height:1.2em"'):LOGO}${g?esc(g.name):PACK}</div>${H.code?`<span class="pill">${t('Room')} ${H.code}</span>`:''}<span class="sp"></span>
      <label class="muted" style="font-size:14px">${t('Theme')} <select id="theme" aria-label="${t('Theme')}">${THEMES.map(([v,n])=>`<option value="${v}"${v===H.theme?' selected':''}>${t(n)}</option>`).join('')}</select></label>
      <button id="es" title="${t('Change language')}">${LANG==='es'?'English':'Español'}</button>
      <button id="snd" aria-pressed="${SND.on}">${SND.on?t('Sound on'):t('Sound off')}</button><button id="fs">${t('Full screen')}</button>
      ${H.phase!=='lobby'?`<button id="howb">${t('How to play')}</button><button id="quit">${t('End game')}</button>`:''}</header><main>${inner}</main></div>`;
    $('#theme').onchange=e=>{H.theme=e.target.value;store.set('cc-theme',H.theme);setTheme(H.theme);pushAll()};
    $('#es').onclick=e=>{setLang(LANG==='es'?'en':'es');redraw();pushAll()};
    $('#snd').onclick=e=>{const on=SND.toggle();e.target.textContent=on?t('Sound on'):t('Sound off');e.target.setAttribute('aria-pressed',on)};
    $('#fs').onclick=()=>{try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()}catch(e){}};
    const hb=$('#howb');if(hb)hb.onclick=()=>howModal(H.gid);
    const q=$('#quit');if(q){let armed=0;q.onclick=()=>{if(Date.now()-armed>3000){armed=Date.now();q.textContent=t('Tap again to end');setTimeout(()=>{if(q.isConnected)q.textContent=t('End game')},3000);return}toLobby()}}
    tickClock();
  }
  function redraw(){if(H.phase==='lobby')viewLobby();else if(H.phase==='over')viewOver();else drawGame()}
  function notice(t){let n=$('#notice');if(!n){n=document.createElement('div');n.id='notice';n.className='toast';document.body.appendChild(n)}n.textContent=t;clearTimeout(notice.t);notice.t=setTimeout(()=>n.remove(),5000)}
  function fixVip(){let first=H.players.find(p=>p.connected&&!p.bot)||H.players.find(p=>!p.bot);if(window.GNLead)first=GNLead(H.players,first);H.players.forEach(p=>p.vip=p===first)}
  // party leader hand-off from the site's back.js (TV crown button or the leader's phone)
  window.GN_LEADS={list:()=>H.players.filter(p=>!p.bot).map(p=>({name:p.name,vip:!!p.vip,on:!!p.connected})),apply:()=>{fixVip();redraw();pushAll()}};

  /* ----- lobby with game picker ----- */
  function viewLobby(){
    const g=GAMES[H.gid],n=playable(g).length,bots=H.players.filter(p=>p.bot).length;
    const tooFew=n<g.players[0],tooMany=n>g.players[1];
    shell(`<div class="lobby">
      <section>
        ${FOCUS?`<div class="focushead g-${g.id}"><div class="art">${g.art}</div><div><h1 class="fun">${esc(g.name)}</h1><p class="lead">${esc(t(g.tag))}</p><span class="pill">${t('{a}–{b} players',{a:g.players[0],b:g.players[1]})}</span></div></div>`:`<h1 class="fun">${t('Pick a game')}</h1>
        <p class="lead">${t('Everyone joins once on their phone, then you can play any of these. Phones hold the secrets, the TV holds the fun.')}</p>
        <div class="picker">${GAME_ORDER.map(id=>{const x=GAMES[id];return`<button class="gcard g-${id}" data-g="${id}" aria-pressed="${id===H.gid}"><div class="art">${x.art}</div><b>${esc(x.name)}</b><span>${esc(t(x.tag))}</span><small>${t('{a}–{b} players',{a:x.players[0],b:x.players[1]})}</small></button>`}).join('')}</div>`}
        <div class="howto g-${g.id}"><h3>${t('How {g} works',{g:esc(g.name)})}</h3><ol>${HOWOF(g).map(s=>`<li>${s}</li>`).join('')}</ol></div>
        <div class="settings g-${g.id}">${(g.settings||[]).map(s=>`<label><span>${esc(t(s.label))}${s.help?QM(s.help):''}</span><select data-set="${s.k}">${s.opts.map(([v,l])=>`<option value="${v}"${String(v)===String(setting(g.id,s.k))?' selected':''}>${esc(t(l))}</option>`).join('')}</select></label>`).join('')}</div>
        ${teamsOn(g)?teamHTML(g):''}
      </section>
      <aside class="joinbox">
        <div class="fun" style="font-size:28px">${t('Scan to join')}</div>
        <div class="qr" id="qr"></div>
        <div class="muted">${t('or open the link and enter code')}</div>
        <div class="code">${H.code}</div>
        <div class="url">${esc(joinURL())}</div>
        <div class="chips" style="justify-content:center;margin-top:6px">${H.players.length?H.players.map(p=>chipHTML(p,'',`${p.vip?`<span title="${t('Party leader')}" style="margin-left:4px">👑</span>`:''}<button data-kick="${p.id}" aria-label="${t('Remove')} ${esc(p.name)}">✕</button>`)).join(''):`<span class="muted" style="font-size:18px">${t('Waiting for phones to join…')}</span>`}</div>
        <div class="botrow"><button id="addbot" ${H.players.length>=12?'disabled':''}>${t('+ Add a bot')}</button>${bots?`<button id="rmbot">${t('Remove bots')}</button>`:''}</div>
        ${bots&&!g.bot?`<p class="muted" style="margin:0">${t("Bots sit out {g}: it's a game you play by talking.",{g:esc(g.name)})}</p>`:''}
        <div class="g-${g.id}" style="width:100%"><button class="pri bigbtn" id="start" ${tooFew||tooMany||teamBad(g)?'disabled':''} style="width:100%">${t('Start {g}',{g:esc(g.name)})}</button></div>
        <p class="muted" style="margin:0">${tooFew?t('Needs at least {n} players.',{n:g.players[0]}):tooMany?t('{g} takes up to {n} players.',{g:g.name,n:g.players[1]}):t('The party leader (👑) can also pick and start from their phone. Tap 👑 at the top to change who leads.')}</p>
      </aside></div>`);
    try{const q=qrcode(0,'M');q.addData(joinURL());q.make();$('#qr').innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})}catch(e){$('#qr').textContent=t('QR unavailable')}
    $$('[data-g]').forEach(b=>b.onclick=()=>pickGame(b.dataset.g));
    $$('[data-set]').forEach(s=>s.onchange=()=>store.set('cc-set-'+g.id+'-'+s.dataset.set,s.value));
    $$('[data-kick]').forEach(b=>b.onclick=()=>{const p=P(b.dataset.kick);if(p&&p.link)p.link.send({t:'kicked'});H.players=H.players.filter(x=>x!==p);fixVip();viewLobby();pushAll()});
    $('#start').onclick=()=>startGame();
    document.querySelectorAll('[data-tmode]').forEach(b=>b.onchange=()=>teamOp(g,{op:'mode',v:b.value}));document.querySelectorAll('[data-tshuf]').forEach(b=>b.onclick=()=>teamOp(g,{op:'shuffle'}));
    document.querySelectorAll('[data-tmove]').forEach(b=>b.onclick=()=>teamOp(g,{op:'move',id:b.dataset.tmove}));
    $('#addbot').onclick=()=>addBot();const rb=$('#rmbot');if(rb)rb.onclick=()=>{H.players=H.players.filter(p=>!p.bot);fixVip();viewLobby();pushAll()};
  }
  function pickGame(id){if(FOCUS||!GAMES[id]||H.phase!=='lobby')return;H.gid=id;store.set('cc-game',id);SND.pop();viewLobby();pushAll()}

  /* ----- running a game ----- */
  const ctx={
    es:false,
    P,all:()=>H.players,
    push:()=>pushAll(),pushOne:p=>pushOne(p),
    draw:()=>drawGame(),
    notice,
    timer(sec,long){H.total=sec;timeFired=false;if((sec>12||long)&&noLimit()){H.deadline=0;H.free=true;return}H.free=false;H.deadline=Date.now()+sec*1000;tickClock()},
    stop(){H.deadline=0;H.free=false},
    left(){return H.free?H.total*1000:H.deadline?Math.max(0,H.deadline-Date.now()):0}, // no time limit: games see a full clock
    clock(){return H.free?`<div class="clock free"><b>∞</b><button class="pri" data-tup>⏭ ${t("Time's up")}</button></div>`:clockHTML(Math.ceil(ctx.left()/1000)||H.total)},
    chip:chipHTML,
    over(res){dispatchEvent(new CustomEvent('gn-result',{detail:{g:H.gid,coop:!!GAMES[H.gid].coop,rows:(res.rows||[]).map(r=>{const p=P(r.id)||{};return{id:r.id,name:p.name,bot:!!p.bot,win:!!r.win,score:r.score,n:r.sv&&r.sv.n}})}}));H.phase='over';H.over=res;H.deadline=0;SND.fanfare();viewOver();pushAll()},
  };
  function drawGame(){if(H.phase!=='game'||!inst)return;shell(inst.render());inst.mounted&&inst.mounted()}
  const BOTNAMES=['Robo Rita','Beep Bob','Chip','Pixel','Bolt','Nova','Sprocket','Gizmo'];
  function addBot(){
    if(H.players.length>=12)return;const n=BOTNAMES.find(x=>!H.players.some(p=>p.name===x))||'Bot '+(H.players.length+1);
    const used=new Set(H.players.map(x=>x.color));
    H.players.push({id:'bot-'+Math.random().toString(36).slice(2,8),name:n,color:COLORS.find(c=>!used.has(c))||COLORS[H.players.length%COLORS.length],vip:false,bot:true,connected:true,link:null});
    fixVip();SND.pop();viewLobby();pushAll()}
  // bots read the same screen a phone would get, then answer after a human-ish pause
  setInterval(()=>{
    if(H.phase!=='game'||!inst)return;const g=GAMES[H.gid];if(!g.bot)return;
    H.players.forEach(p=>{if(!p.bot||!H.roster.includes(p.id))return;
      let S;try{S=stateFor(p)}catch(e){return}if(!S||!S.v)return;
      const k=S.v+':'+S.k+':'+(S.err||'')+':'+(S.bk||'');if(p._k===k)return;
      if(!p._at||p._pk!==k){p._pk=k;p._at=Date.now()+1200+Math.random()*2600;return}
      if(Date.now()<p._at)return;
      p._k=k;p._at=0;let d=null;try{d=g.bot(S,p)}catch(e){}
      if(d&&H.phase==='game'&&inst)inst.msg(p,{...d,t:'g'})})
  },400);
  function startGame(){
    const g=GAMES[H.gid],ps=playable(g);
    if(ps.length<g.players[0]||ps.length>g.players[1]){notice(ps.length<g.players[0]?t('Needs at least {n} players.',{n:g.players[0]}):t('{g} takes up to {n} players.',{g:g.name,n:g.players[1]}));return}
    if(inst&&inst.destroy)inst.destroy();
    const set={};(g.settings||[]).forEach(s=>set[s.k]=setting(g.id,s.k));
    if(teamsOn(g)&&tmOf(g.id).mode==='pick'){const bad=teamBad(g);if(bad){notice(bad);return}set.tm={...teamFix(g).map}}
    H.phase='game';H.over=null;H.deadline=0;
    H.roster=shuffle(ps.map(p=>p.id));
    inst=g.create(ctx,H.roster.slice(),set);
    SND.whoosh();inst.start();drawGame();pushAll();
  }
  function toLobby(){if(inst&&inst.destroy)inst.destroy();inst=null;H.phase='lobby';H.deadline=0;H.over=null;
    H.players=H.players.filter(p=>p.connected);fixVip();viewLobby();pushAll()}
  function viewOver(){
    const o=H.over,g=GAMES[H.gid];
    const rows=(o.rows||[]).map(r=>({...r,p:P(r.id)})).filter(r=>r.p);
    const side=o.side?o.side():'';
    shell(`${side?'<div class="split" style="align-items:start">':''}<div class="stage">
      <span class="pill" style="font-size:18px">${esc(g.name)}</span>
      <h1 class="pop">${esc(t(o.title||'Game over!',o.v))}</h1>${o.sub?`<h2>${esc(t(o.sub,o.v))}</h2>`:''}
      <div class="board">${rows.map((r,i)=>`<div class="row ${r.win?'win':''} pop" style="animation-delay:${i*.08}s"><i style="background:${r.p.color}"></i>${esc(r.p.name)}${r.win?` <small>${t('WINNER')}</small>`:''}<span class="sp"></span>${esc(t(String(r.score??''),r.sv))}</div>`).join('')}</div>
      ${g.teams&&teamsOn(g)?teamHTML(g):''}
      <div class="navrow"><button class="pri bigbtn" id="again">${t('Play again')}</button><button class="bigbtn" id="lobby">${t(FOCUS?'All games':'Choose another game')}</button></div>
    </div>${side?`<aside class="side">${side}</aside></div>`:''}`);
    $('#again').onclick=startGame;$('#lobby').onclick=FOCUS?toMenu:toLobby;
    document.querySelectorAll('[data-tmode]').forEach(b=>b.onchange=()=>teamOp(g,{op:'mode',v:b.value}));document.querySelectorAll('[data-tshuf]').forEach(b=>b.onclick=()=>teamOp(g,{op:'shuffle'}));
    document.querySelectorAll('[data-tmove]').forEach(b=>b.onclick=()=>teamOp(g,{op:'move',id:b.dataset.tmove}));
  }
  const noLimit=()=>{const g=GAMES[H.gid];return!!g&&(g.settings||[]).some(s=>s.k==='nolimit')&&setting(H.gid,'nolimit')==='off'};
  // no time limit: the leader (or a click on the TV) ends the current timer by hand
  function timeUp(){if(!H.free||!inst||H.phase!=='game')return;H.free=false;timeFired=true;SND.pop();inst.timeout&&inst.timeout();drawGame();pushAll()}
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-tup]'))timeUp()});
  function tickClock(){
    if(!H.deadline)return;
    const left=Math.max(0,H.deadline-Date.now()),s=Math.ceil(left/1000);
    $$('.secs').forEach(b=>{if(b.textContent!=fmtS(s)){b.textContent=fmtS(s);if(s<=5&&s>0)SND.tick()}});
    $$('.arc').forEach(a=>a.setAttribute('stroke-dashoffset',String(276.5*(1-left/(H.total*1000)))));
    if(!left&&!timeFired&&inst&&H.phase==='game'){timeFired=true;H.deadline=0;inst.timeout&&inst.timeout()}
  }
  setInterval(()=>{tickClock();if(inst&&H.phase==='game'&&inst.tick)inst.tick()},250);

  /* ----- per-player state ----- */
  function stateFor(p){
    const g=GAMES[H.gid];
    const base={t:'state',lang:LANG,theme:H.theme,me:{id:p.id,name:p.name,color:p.color,vip:!!p.vip},players:live().length,code:H.code,game:H.gid,focus:FOCUS};
    if(H.phase==='lobby'){const sets=p.vip?(g.settings||[]).map(x=>({k:x.k,label:x.label,help:x.help||'',opts:x.opts,cur:setting(H.gid,x.k)})):[];
      const tg=GAMES[H.gid],tm=p.vip&&teamsOn(tg)?{mode:tmOf(tg.id).mode,teams:teamView(tg),bad:teamBad(tg)}:null;
      return{...base,v:'lobby',k:H.gid+(sets.length?'|'+sets.map(x=>x.cur).join(','):'')+(tm?'|'+JSON.stringify(tm):''),sets,tm,games:GAME_ORDER.map(id=>({id,name:GAMES[id].name,tag:GAMES[id].tag,min:GAMES[id].players[0],max:GAMES[id].players[1]}))}}
    if(H.phase==='over'){const r=(H.over.rows||[]).find(x=>x.id===p.id);const og=GAMES[H.gid];
      const sets=p.vip?(og.settings||[]).map(x=>({k:x.k,label:x.label,help:x.help||'',opts:x.opts,cur:setting(H.gid,x.k)})):[];
      const tm=p.vip&&teamsOn(og)?{mode:tmOf(og.id).mode,teams:teamView(og),bad:teamBad(og)}:null;
      return{...base,v:'over',k:(sets.length?sets.map(x=>x.cur).join(','):'')+(tm?'|'+JSON.stringify(tm):''),sets,tm,title:H.over.title,tv:H.over.v||null,mine:r?{score:r.score,sv:r.sv||null,win:!!r.win}:null}}
    if(!H.roster.includes(p.id))return{...base,v:'late',k:''};
    const st=inst.state(p)||{v:'wait',k:''};
    const out={...base,...st};
    if(H.deadline&&st.timed!==false)out.left=Math.max(0,H.deadline-Date.now());
    if(H.free&&st.timed!==false){out.free=true;out.k=String(out.k||'')+'|free'}
    return out;
  }
  const keyOf=st=>st.game+':'+st.v+':'+(st.k??'')+(st.me&&st.me.vip?':L':'');
  const pushOne=p=>{if(p&&p.link&&p.connected)p.link.send(stateFor(p))};
  function pushAll(){H.players.forEach(pushOne)}

  /* ----- network ----- */
  const handlers={
    onConnect(l){},
    onPing(l,k){const pid=links.get(l.id);const p=pid&&P(pid);if(!pid){l.send({t:'who'});return}if(!p||p.link!==l)return;if(typeof k==='string'&&k!==keyOf(stateFor(p)))pushOne(p)},
    onClose(l){const pid=links.get(l.id);links.delete(l.id);const p=pid&&P(pid);if(!p||p.link!==l)return;
      p.connected=false;p.link=null;if(p.vip)fixVip();
      if(H.phase==='lobby')viewLobby();else if(H.phase==='game'&&inst){inst.left&&inst.left(p);drawGame()}
      pushAll()},
    onData(l,d){
      if(!d||typeof d!=='object')return;
      if(d.t==='hello'){
        const pid=String(d.pid||'').slice(0,40);let name=String(d.name||'').trim().slice(0,16)||'Player';
        let p=P(pid);
        // a phone that died can come back on another phone: same name takes over the dropped player
        if(!p)p=H.players.find(x=>!x.bot&&!x.connected&&x.name.toLowerCase()===name.toLowerCase())||null;
        if(!p){
          if(H.players.length>=12){l.send({t:'full'});return}
          let base=name,n=2;while(H.players.some(x=>x.name.toLowerCase()===name.toLowerCase()))name=base.slice(0,13)+' '+n++;
          const used=new Set(H.players.map(x=>x.color));
          p={id:pid,name,color:COLORS.find(c=>!used.has(c))||COLORS[H.players.length%COLORS.length],vip:false};
          H.players.push(p);
        }
        if(p.link&&p.link!==l)links.delete(p.link.id);
        const back=!p.connected;p.link=l;p.connected=true;links.set(l.id,pid);fixVip();
        if(H.phase==='lobby')viewLobby();else if(H.phase==='game'&&inst){if(back&&inst.joined)inst.joined(p);drawGame()}
        SND.pop();pushAll();return;
      }
      const pid=links.get(l.id);const p=pid&&P(pid);if(!p)return;
      if(d.t==='rename'){let n=String(d.name||'').trim().slice(0,16);if(!n)return;let base=n,k=2;while(H.players.some(x=>x!==p&&x.name.toLowerCase()===n.toLowerCase()))n=base.slice(0,13)+' '+k++;
        p.name=n;redraw();pushAll();return}
      if(d.t==='pick'&&p.vip)return pickGame(d.g);
      // the party leader changes the game's settings from their phone (Guy 2026-12-24)
      if(d.t==='set'&&p.vip&&(H.phase==='lobby'||H.phase==='over')){const sd=(GAMES[H.gid].settings||[]).find(x=>x.k===d.k);
        if(sd&&sd.opts.some(o=>String(o[0])===String(d.v))){store.set('cc-set-'+H.gid+'-'+sd.k,String(d.v));H.phase==='over'?viewOver():viewLobby();pushAll()}return}
      if(d.t==='tup'&&p.vip)return timeUp();
      if(d.t==='team'&&p.vip&&(H.phase==='lobby'||H.phase==='over'))return teamOp(GAMES[H.gid],d);
      if(d.t==='start'&&p.vip&&(H.phase==='lobby'||H.phase==='over'))return startGame();
      if(d.t==='lobby'&&p.vip&&H.phase==='over')return FOCUS?toMenu():toLobby();
      if(d.t==='react'){const now=Date.now();if(now-(p.lastR||0)<700)return;p.lastR=now;SND.pop();
        const f=document.createElement('div');f.className='float';f.textContent=`${REACT(Math.max(0,Math.min(REACTS.length-1,d.i|0)))} · ${p.name}`;f.style.left=(5+Math.random()*80)+'vw';document.body.appendChild(f);setTimeout(()=>f.remove(),3100);return}
      if(d.t==='g'&&H.phase==='game'&&inst&&H.roster.includes(p.id))inst.msg(p,d);
    }
  };
  addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,select,textarea'))return;if(H.phase==='game'&&inst&&inst.key)inst.key(e)});

  async function boot(){
    shell(`<div class="stage"><h1>${t('Opening a room…')}</h1></div>`);
    const A='BCDFGHJKLMNPQRSTVWXZ';
    const GR=(Q.get('room')||'').toUpperCase().replace(/[^A-Z]/g,'');
    const code=GR.length===4?GR:Array.from({length:4},()=>A[Math.floor(Math.random()*A.length)]).join('');
    try{H.code=await T.listen(code,handlers);viewLobby()}
    catch(e){shell(`<div class="stage"><h1>${t("Can't open a room")}</h1><h2>${esc(e&&e.message||t('Connection failed'))}. ${t('Check the internet connection and reload.')}</h2><button class="pri bigbtn" onclick="location.reload()">${t('Try again')}</button></div>`)}
  }
  boot();
}

/* ======================================================
   PHONE
   ====================================================== */
const psets=S=>(S.sets&&S.sets.length)||S.tm?`<div class="psets"><h3>${t('Game settings')}</h3>${(S.sets||[]).map(x=>`<label><span>${esc(t(x.label))}</span><select data-pset="${x.k}">${x.opts.map(([v,l])=>`<option value="${v}"${String(v)===String(x.cur)?' selected':''}>${esc(t(l))}</option>`).join('')}</select></label>`).join('')}${ptm(S)}</div>`:'';
const ptm=S=>{const m=S.tm;if(!m)return'';const pick=m.mode==='pick';
  return`<div class="pteams"><label><span>${t('Teams')}</span><select data-ptmode><option value="random"${pick?'':' selected'}>🎲 ${t('Random every game')}</option><option value="pick"${pick?' selected':''}>✋ ${t("I'll pick the teams")}</option></select></label><div class="trow"><button data-ptshuf>🔀 ${t('Shuffle teams')}</button></div>
    ${pick?`<p class="muted" style="margin:0">${t('Tap a name to move it to the other team.')}</p><div class="tcols">${m.teams.map(x=>`<div class="tcol"><b>${esc(t(x.n))}</b>${x.ids.map(p=>`<button data-ptmove="${p.id}" class="tchip"><i style="background:${p.color}"></i>${esc(p.name)}</button>`).join('')||`<span class="muted">${t('Nobody yet')}</span>`}</div>`).join('')}</div>`
      :`<p class="muted" style="margin:0">${t('Teams are mixed at random when the game starts.')}</p>`}${m.bad?`<p class="twarn">${esc(m.bad)}</p>`:''}</div>`};
function phone(){
  // stop pinch / double-tap zoom and text selection while playing (iOS Safari ignores user-scalable=no)
  for(const g of ['gesturestart','gesturechange','gestureend'])document.addEventListener(g,e=>e.preventDefault(),{passive:false});
  document.addEventListener('touchmove',e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false});
  let lastTouch=0;document.addEventListener('touchend',e=>{const now=Date.now();if(now-lastTouch<350&&!e.target.closest('input,textarea'))e.preventDefault();lastTouch=now},{passive:false});
  document.addEventListener('selectstart',e=>{if(!e.target.closest||!e.target.closest('input,textarea'))e.preventDefault()});
  const app=$('#app');
  let code=JOIN,link=null,S=null,viewKey='',deadline=0,firedKey='';
  const HUB=Q.has('hub');
  const pid=(LOCAL&&Q.get('pid'))||(HUB&&store.get('gn-pid'))||(()=>{let v=store.get('cc-pid');if(!v){v=uid();store.set('cc-pid',v)}return v})();
  let name=(LOCAL&&Q.get('name'))||(HUB&&store.get('gn-name'))||store.get('cc-name')||'';
  const api={send:d=>link&&link.send({...d,t:'g'}),es:false,get S(){return S},
    // local memory for a game view that should survive state refreshes
    mem:{},
    // send and keep re-sending every 3s while this screen is still showing (the relay can drop a message)
    sure(d){const k=viewKey;const m={...d,t:'g'};link&&link.send(m);clearInterval(api._s);api._s=setInterval(()=>{if(viewKey!==k){clearInterval(api._s);return}link&&link.send(m)},3000)}};

  function bar(){
    if(!S||!S.me)return '';
    return `<div class="bar"><button class="me" id="me" aria-label="${t('Change your name')}"><i style="background:${S.me.color}"></i><span id="myname">${esc(S.me.name)}</span><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M4 20l1-5L16 4l4 4L9 19z" fill="none" stroke="currentColor" stroke-width="2"/></svg></button><span class="sp"></span><button class="es" id="hwb">${t('How to play')}</button><button class="es" id="esb" title="${t('Change language')}">${LANG==='es'?'EN':'ES'}</button><span class="timer" id="timer" hidden>–</span></div>`;
  }
  const logo=()=>`<div class="logo fun" style="font-size:38px">${LOGO}${PACK}</div>`;
  function joinForm(msg){
    S=null;viewKey='';setGame('');
    app.innerHTML=`<div class="ph"><div class="center" style="justify-content:flex-start;padding-top:6vh">
      ${logo()}
      <form id="jf" class="card" style="width:100%;max-width:420px;text-align:left">
        <div style="display:flex;justify-content:flex-end"><button type="button" class="es" id="esj" style="min-height:36px;border-radius:999px">${LANG==='es'?'English':'Español'}</button></div>
        <label><h2>${t('Room code')}</h2><input id="code" value="${esc(code)}" maxlength="4" autocapitalize="characters" autocomplete="off" placeholder="ABCD" style="text-transform:uppercase;letter-spacing:4px;font-weight:700"></label>
        <label><h2>${t('Your name')}</h2><input id="nm" value="${esc(name)}" maxlength="16" autocomplete="nickname" placeholder="${t('Name')}"></label>
        ${msg?`<div class="err">${esc(msg)}</div>`:''}
        <button class="pri" style="min-height:52px;font-size:18px;background:var(--accent);border-color:var(--accent)">${t('Join game')}</button>
      </form>
      <p class="muted">${t('Look at the TV for the room code.')}</p></div></div>`;
    $('#esj').onclick=()=>{code=$('#code').value;name=$('#nm').value;setLang(LANG==='es'?'en':'es');joinForm(msg)};
    $(code?'#nm':'#code').focus();
    $('#jf').onsubmit=e=>{e.preventDefault();
      const c=$('#code').value.toUpperCase().replace(/[^A-Z]/g,'');const n=$('#nm').value.trim();
      if(c.length!==4){joinForm(t('Enter the 4-letter code from the TV.'));return}
      if(!n){joinForm(t('Enter your name.'));return}
      code=c;name=n;store.set('cc-name',n);
      const u=new URL(location.href);u.searchParams.set('join',c);history.replaceState(null,'',u);
      connect()};
  }
  function connecting(text){app.innerHTML=`<div class="ph"><div class="center">${logo()}<h1>${esc(text)}</h1><p class="muted" id="cstat" style="font-size:17px;max-width:30em">${t('Starting…')}</p><button id="back">${t('Change name or code')}</button></div></div>`;$('#back').onclick=()=>{link=null;joinForm()}}

  function connect(){
    connecting(t('Joining room {c}…',{c:code}));
    link=T.connect(code,{
      onStatus(s,n){
        if(s==='open'){link.send({t:'hello',pid,name});const b=$('#netbar');if(b)b.remove();return}
        const msg=t({server:'Reaching the game server…',tv:'Connecting to the TV…',nohost:"Can't find room {c}. Check the code on the TV and that the TV page is still open.",lost:'Connection dropped, retrying…',error:"The game didn't load fully. Reload this page."}[s]||'Connecting…',{c:code});
        const hint=n>=3?' '+t('If this keeps happening, try switching between Wi-Fi and mobile data.'):'';
        if(!S){const el=$('#cstat');if(el)el.textContent=msg+(n>1?' '+t('(try {n})',{n}):'')+hint}
        else{let b=$('#netbar');if(!b){b=document.createElement('div');b.id='netbar';b.className='netbar';document.body.appendChild(b)}b.textContent=msg+hint}
      },
      ping(){return viewKey},
      onData(d){if(!d||typeof d!=='object')return;
        if(d.t==='who'){link.send({t:'hello',pid,name});return}
        if(d.t==='kicked'){joinForm(t('The host removed you from the room.'));return}
        if(d.t==='full'){joinForm(t('That room is full (12 players).'));return}
        if(d.t==='state'){S=d;setTheme(d.theme||store.get('cc-theme')||'');deadline=typeof d.left==='number'?Date.now()+d.left:0;render()}
      }});
  }

  function render(){
    const key=S.game+':'+S.v+':'+(S.k??'')+(S.me&&S.me.vip?':L':'');
    const mod=GAMES[S.game]&&GAMES[S.game].phone;
    if(key===viewKey){refresh();if(mod&&mod.update&&!['lobby','over','late'].includes(S.v))mod.update(S,api,$('#gv'));return}
    api.mem={hid:api.mem.hid};
    viewKey=key;
    setGame(S.v==='lobby'?'':S.game);
    const v=S.v;
    if(v==='lobby'){
      const g=S.games.find(x=>x.id===S.game)||S.games[0];
      app.innerHTML=`<div class="ph">${bar()}<div class="center" style="justify-content:flex-start"><h1>${t("You're in!")}</h1>
        <div class="pill" id="cnt"></div>
        ${S.me.vip&&S.focus?`${GAMES[g.id].art.replace('<svg','<svg style="width:180px;height:auto"')}<p class="muted" style="font-size:18px;margin:0">${t('Next up:')} <b style="color:var(--ink)">${esc(g.name)}</b></p>
          <button class="pri wide" id="go" style="background:var(--accent);border-color:var(--accent)">${t('Start {g}',{g:esc(g.name)})}</button>${psets(S)}`
        :S.me.vip?`<p class="muted" style="margin:0">${t("You're the host's helper. Pick a game:")}</p>
          <div class="pickgame">${S.games.map(x=>`<button data-pick="${x.id}" class="g-${x.id}" aria-pressed="${x.id===S.game}">${GAMES[x.id].art}<div><b>${esc(x.name)}</b><span>${t('{a}–{b} players',{a:x.min,b:x.max})} · ${esc(t(x.tag))}</span></div></button>`).join('')}</div>
          <button class="pri wide" id="go" style="background:var(--accent);border-color:var(--accent)">${t('Start {g}',{g:esc(g.name)})}</button>${psets(S)}`
        :`<p class="muted" style="font-size:18px;margin:0">${t('Next up:')} <b style="color:var(--ink)">${esc(g.name)}</b></p><p class="muted" style="margin:0">${t('Waiting for the party leader (👑) to start.')}<br>${t('Tap your name at the top to change it.')}</p>${GAMES[g.id].art.replace('<svg','<svg style="width:180px;height:auto"')}`}
        </div></div>`;
      $$('[data-pick]').forEach(b=>b.onclick=()=>link.send({t:'pick',g:b.dataset.pick}));
      const go=$('#go');if(go)go.onclick=()=>link.send({t:'start'});
      $$('[data-pset]').forEach(x=>x.onchange=()=>link.send({t:'set',k:x.dataset.pset,v:x.value}));
      document.querySelectorAll('[data-ptmode]').forEach(b=>b.onchange=()=>link.send({t:'team',op:'mode',v:b.value}));document.querySelectorAll('[data-ptshuf]').forEach(b=>b.onclick=()=>link.send({t:'team',op:'shuffle'}));
      document.querySelectorAll('[data-ptmove]').forEach(b=>b.onclick=()=>link.send({t:'team',op:'move',id:b.dataset.ptmove}));
    }else if(v==='late'){
      app.innerHTML=`<div class="ph">${bar()}<div class="center"><h1>${t('Game in progress')}</h1><p class="muted" style="font-size:18px">${t("You're in the room. You'll join in when this game ends. Watch the TV in the meantime!")}</p></div></div>`;
    }else if(v==='over'){
      app.innerHTML=`<div class="ph">${bar()}<div class="center"><h1>${S.mine&&S.mine.win?t('You won!'):esc(t(S.title||'Game over!',S.tv))}</h1>
        ${S.mine&&S.mine.score!=null&&S.mine.score!==''?`<div class="pill" style="font-size:20px">${esc(t(String(S.mine.score),S.mine.sv))}</div>`:''}
        <p class="muted">${t('Results are on the TV.')}</p>
        <div class="reacts">${REACTS.map((x,i)=>`<button data-r="${i}">${REACT(i)}</button>`).join('')}</div>
        ${S.me.vip?`<button class="pri wide" id="again">${t('Play again')}</button><button class="wide" id="lob">${t(S.focus?'All games':'Choose another game')}</button>${psets(S)}`:`<p class="muted">${t('The party leader (👑) can start the next game.')}</p>`}</div></div>`;
      $$('[data-r]').forEach(b=>b.onclick=()=>link.send({t:'react',i:+b.dataset.r}));
      const a=$('#again');if(a)a.onclick=()=>link.send({t:'start'});
      const l=$('#lob');if(l)l.onclick=()=>link.send({t:'lobby'});
      $$('[data-pset]').forEach(x=>x.onchange=()=>link.send({t:'set',k:x.dataset.pset,v:x.value}));
      document.querySelectorAll('[data-ptmode]').forEach(b=>b.onchange=()=>link.send({t:'team',op:'mode',v:b.value}));document.querySelectorAll('[data-ptshuf]').forEach(b=>b.onclick=()=>link.send({t:'team',op:'shuffle'}));
      document.querySelectorAll('[data-ptmove]').forEach(b=>b.onclick=()=>link.send({t:'team',op:'move',id:b.dataset.ptmove}));
    }else if(mod){
      app.innerHTML=`<div class="ph">${bar()}${S.free&&S.me.vip?`<button class="tup" id="tup">⏭ ${t("Time's up")} <small>${t('(no time limit)')}</small></button>`:''}<div id="gv" style="display:flex;flex-direction:column;gap:12px;flex:1"></div></div>`;
      const tu=$('#tup');if(tu)tu.onclick=()=>{tu.disabled=true;link.send({t:'tup'})};
      mod.render(S,api,$('#gv'));
    }
    refresh();
  }
  // tap the secret card to hide / show it (for nosy neighbours)
  app.addEventListener('click',e=>{const s=e.target.closest('.secret');if(s){s.classList.toggle('hidden');api.mem.hid=s.classList.contains('hidden')}});
  app.addEventListener('click',e=>{if(e.target.closest('#hwb')&&S)howModal(S.game)});
  app.addEventListener('click',e=>{if(!e.target.closest('#esb'))return;setLang(LANG==='es'?'en':'es');viewKey='';render()});
  app.addEventListener('click',e=>{if(!e.target.closest('#me')||!S||!link)return;
    const d=document.createElement('div');d.className='modal';
    d.innerHTML=`<form class="card" style="width:100%;max-width:380px"><h2>${t('Change your name')}</h2><input id="nn" maxlength="16" value="${esc(S.me.name)}" autocomplete="nickname"><div class="row"><button type="button" id="nc">${t('Cancel')}</button><button class="pri" style="background:var(--accent);border-color:var(--accent)">${t('Save')}</button></div></form>`;
    document.body.appendChild(d);const i=d.querySelector('#nn');i.focus();i.select();
    d.querySelector('#nc').onclick=()=>d.remove();d.onclick=ev=>{if(ev.target===d)d.remove()};
    d.querySelector('form').onsubmit=ev=>{ev.preventDefault();const n=i.value.trim();if(n){name=n;store.set('cc-name',n);link.send({t:'rename',name:n});const m=$('#myname');if(m)m.textContent=n}d.remove()};
  });
  function refresh(){
    const mn=$('#myname');if(mn&&S.me&&mn.textContent!==S.me.name)mn.textContent=S.me.name;
    const c=$('#cnt');if(c)c.textContent=S.players===1?t('1 player in the room'):t('{n} players in the room',{n:S.players});
    if(api.mem.hid){const s=$('.secret');if(s)s.classList.add('hidden')}
  }
  setInterval(()=>{const t=$('#timer');if(!t)return;
    if(!deadline){if(S&&S.free&&S.v!=='lobby'){t.hidden=false;t.textContent='∞';t.classList.remove('low')}else t.hidden=true;return}
    t.hidden=false;const s=Math.max(0,Math.ceil((deadline-Date.now())/1000));t.textContent=s>=100?fmtS(s):s+'s';t.classList.toggle('low',s<=10);
    if(s===0&&firedKey!==viewKey){firedKey=viewKey;const mod=S&&GAMES[S.game]&&GAMES[S.game].phone;if(mod&&mod.timeup)mod.timeup(S,api,$('#gv'))}},250);

  if(code&&name)connect();else joinForm();
}

/* ---------- start ---------- */
try{IS_PHONE?phone():host()}catch(e){$('#app').innerHTML='<p style="padding:24px">'+t('Something went wrong:')+' '+esc(e.message)+'</p>';console.error(e)}
