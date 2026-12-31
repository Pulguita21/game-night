/* Game Night: an "All games" button at the start of each game's TV header that goes back to
   the menu. Hidden on phones that joined a room. Tap twice, so a stray tap doesn't end a game.
   Games redraw their header often, so it is put back whenever it goes missing.
   With a shared room (?room=CODE on the TV, ?hub on phones) it also keeps phones following the TV. */
(()=>{
  const q=new URLSearchParams(location.search);
  const here=location.pathname.replace(/\/[^/]*$/,'').split('/').pop();
  const loc=q.get('local')==='1'?'&local=1'+(q.get('pid')?`&pid=${encodeURIComponent(q.get('pid'))}&name=${encodeURIComponent(q.get('name')||'')}`:''):'';
  const clean=s=>(s||'').toUpperCase().replace(/[^A-Z]/g,'');
  const TV=!q.has('join')&&!q.has('play');
  // a TV game opened on its own (old link or bookmark) gets a room code too, so phones can follow it back to the menu
  if(TV&&clean(q.get('room')).length!==4){const A='ABCDEFGHJKLMNPQRSTUVWXYZ';q.set('room',Array.from({length:4},()=>A[Math.floor(Math.random()*A.length)]).join(''));location.replace(location.pathname+'?'+q.toString()+location.hash);return}
  // every phone listens for the TV, including phones that scanned the QR inside a game (no &hub)
  const ROOM=clean(q.get('room')),HUBJ=clean(q.get('join'));
  const KEY={'couch-crew':'cc-name','doodle-relay':'dr-name','paint-pile':'pp-name','poker-night':'pn-name','casino-night':'cn-name','sofa-speedway':'ss-name','pots-panic':'pp-name','putter-patter':'pt-name'}[here];
  const keepName=()=>{try{if(q.has('hub')||!KEY)return;const n=localStorage.getItem(KEY);if(n)localStorage.setItem('gn-name',n)}catch(e){}};
  const withHub=f=>{const sc=document.createElement('script');sc.src='../hub.js';sc.onload=f;document.head.appendChild(sc)};
  /* ---- Pause, for every game. The TV or any phone can pause. While paused, game time stands still:
     Date.now, performance.now and animation frames are frozen, so clocks, countdowns and moving games stop
     and pick up where they left off. Network timers keep running, so nobody gets disconnected.
     window.GN_PAUSED is true while paused, for games that use setTimeout. ---- */
  const rDN=Date.now.bind(Date);window.GN_NOW=rDN;const rPN=performance.now.bind(performance),rRAF=window.requestAnimationFrame.bind(window),rCAF=window.cancelAnimationFrame.bind(window);
  let PZ=false,pAt=0,pAtP=0,off=0,offP=0;window.GN_PAUSED=false;
  Date.now=()=>PZ?pAt:rDN()-off;performance.now=()=>PZ?pAtP:rPN()-offP;
  let rid=0;const rmap=new Map();
  window.requestAnimationFrame=cb=>{const id=++rid;const f=()=>{if(PZ){rmap.set(id,rRAF(f));return}rmap.delete(id);cb(performance.now())};rmap.set(id,rRAF(f));return id};
  window.cancelAnimationFrame=id=>{const r=rmap.get(id);if(r!=null){rCAF(r);rmap.delete(id)}};
  // Games block double-tap zoom with a touchend check on Date.now(). While paused Date.now() stands still, so every tap
  // looked like a double tap and iPhones dropped the click: Resume never fired (Guy 2026-12-31). Keep those taps away from the games while paused.
  addEventListener('touchend',e=>{if(PZ)e.stopPropagation()},{capture:true});
  let ES=false;try{ES=(localStorage.getItem('gn-lang')||((navigator.language||'').toLowerCase().startsWith('es')?'es':'en'))==='es'}catch(e){}
  const FONT='Calibri,Carlito,"Segoe UI",system-ui,sans-serif';
  let SETS=[],sbtn=null,span=null;
  let pzBy='',hk=null,send=null,veil=null,pbtn=null,cbtn=null,hbtn=null,rbtn=null,rpan=null,goBtn=null,isLead=TV;
  // leader's phone: a TV remote panel. Drag on the pad to scroll the TV; "Back to my game" returns to playing
  const remote=on=>{if(!on){if(rpan){rpan.remove();rpan=null}return}if(rpan||!send)return;
    rpan=document.createElement('div');rpan.id='gn-rpan';
    rpan.style.cssText=`position:fixed;inset:0;z-index:99990;background:#11201c;color:#fff;display:flex;flex-direction:column;gap:12px;padding:16px;padding-top:max(16px,env(safe-area-inset-top));font:700 18px ${FONT}`;
    const B=(txt,css)=>{const b=document.createElement('button');b.textContent=txt;b.style.cssText=`min-height:56px;border-radius:14px;border:0;background:#2b4a42;color:#fff;font:800 19px ${FONT};cursor:pointer;${css||''}`;return b};
    const top=document.createElement('div');top.style.cssText='display:flex;align-items:center;gap:10px';
    const tl=document.createElement('div');tl.style.cssText='flex:1';tl.innerHTML=`📺 ${ES?'Controlando la tele':'Controlling the TV'}<div style="font:400 14px ${FONT};opacity:.75">${ES?'Desliza el dedo en el recuadro para mover la pantalla grande.':'Slide your finger on the pad to scroll the big screen.'}</div>`;
    const back=B(ES?'📱 Mi juego':'📱 My game','background:#2f9e44;padding:0 16px');back.onclick=()=>remote(false);
    top.append(tl,back);
    const pad=document.createElement('div');pad.style.cssText='flex:1;min-height:200px;border-radius:18px;border:2px dashed #ffffff55;display:grid;place-items:center;text-align:center;font:700 20px '+FONT+';opacity:.9;touch-action:none;user-select:none;-webkit-user-select:none';
    pad.textContent=ES?'↕ Desliza aquí':'↕ Slide here';
    let y0=null,acc=0,tm=null;const flush=()=>{tm=null;if(Math.abs(acc)>=2){send({t:'scroll',dy:Math.round(acc*3),by:myName()});acc=0}};
    pad.addEventListener('pointerdown',e=>{y0=e.clientY;try{pad.setPointerCapture(e.pointerId)}catch(_){}});
    pad.addEventListener('pointermove',e=>{if(y0==null)return;e.preventDefault();acc+=y0-e.clientY;y0=e.clientY;if(!tm)tm=setTimeout(flush,90)});
    const up=()=>{y0=null;flush()};pad.addEventListener('pointerup',up);pad.addEventListener('pointercancel',up);
    pad.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
    const row=document.createElement('div');row.style.cssText='display:grid;grid-template-columns:1fr 1fr;gap:10px';
    const go=o=>()=>send({...o,t:'scroll',by:myName()});
    const bu=B(ES?'▲ Arriba':'▲ Up'),bd=B(ES?'▼ Abajo':'▼ Down'),bt=B(ES?'⤒ Al inicio':'⤒ Top'),be=B(ES?'⤓ Al final':'⤓ Bottom');
    bu.onclick=go({page:-1});bd.onclick=go({page:1});bt.onclick=go({to:'top'});be.onclick=go({to:'end'});
    row.append(bu,bd,bt,be);rpan.append(top,pad,row);document.body.appendChild(rpan)};
  // leader's phone: the game's settings, copied from the TV's lobby
  const setPanel=mode=>{if(!mode){if(span){span.remove();span=null}return}
    if(mode==='refresh'){if(!span)return;const cur=JSON.stringify(SETS.map(x=>[x.id,x.o.length]));
      if(span.dataset.k!==cur){span.remove();span=null;setPanel(true);return}
      SETS.forEach(x=>{const el=span.querySelector(`select[data-id="${x.id}"]`);if(el&&document.activeElement!==el&&Date.now()-(+el.dataset.t||0)>2500)el.value=x.v});return}
    if(span||!send||!SETS.length)return;
    span=document.createElement('div');span.id='gn-span';span.dataset.k=JSON.stringify(SETS.map(x=>[x.id,x.o.length]));
    span.style.cssText=`position:fixed;inset:0;z-index:99990;background:#11201c;color:#fff;display:flex;flex-direction:column;gap:10px;padding:16px;padding-top:max(16px,env(safe-area-inset-top));overflow:auto;font:700 18px ${FONT}`;
    const top=document.createElement('div');top.style.cssText='display:flex;align-items:center;gap:10px;flex-wrap:wrap';
    const tl=document.createElement('div');tl.style.cssText='flex:1;min-width:160px';tl.innerHTML=`⚙️ ${ES?'Ajustes del juego':'Game settings'}<div style="font:400 14px ${FONT};opacity:.75">${ES?'Los cambios salen en la tele al instante.':'Changes show on the TV right away.'}</div>`;
    const back=document.createElement('button');back.textContent=ES?'✓ Listo':'✓ Done';back.style.cssText=`min-height:48px;padding:0 18px;border-radius:14px;border:0;background:#2f9e44;color:#fff;font:800 18px ${FONT};cursor:pointer`;back.onclick=()=>setPanel(false);
    top.append(tl,back);span.appendChild(top);
    SETS.forEach(x=>{const row=document.createElement('label');row.style.cssText='display:flex;flex-direction:column;gap:6px;background:#1d3530;border-radius:14px;padding:10px 12px';
      const t=document.createElement('span');t.textContent=x.l;t.style.cssText='font:700 16px '+FONT+';overflow-wrap:anywhere';
      const se=document.createElement('select');se.dataset.id=x.id;se.style.cssText=`min-height:46px;border-radius:10px;border:0;padding:0 10px;font:600 17px ${FONT};background:#fff;color:#11201c;width:100%`;
      x.o.forEach(([v,tx])=>{const o=document.createElement('option');o.value=v;o.textContent=tx;se.appendChild(o)});se.value=x.v;
      se.onchange=()=>{se.dataset.t=Date.now();send({t:'gset',id:x.id,v:se.value,by:myName()})};row.append(t,se);span.appendChild(row)});
    document.body.appendChild(span)};
  const setPause=on=>{on=!!on;if(on===PZ)return;
    if(on){pAt=Date.now();pAtP=performance.now();PZ=true}else{off=rDN()-pAt;offP=rPN()-pAtP;PZ=false}
    window.GN_PAUSED=PZ;
    if(on&&!veil){veil=document.createElement('div');veil.id='gn-pause';
      veil.style.cssText=`position:fixed;inset:0;z-index:99999;background:rgba(17,32,28,.82);display:grid;place-items:center;align-content:center;gap:18px;color:#fff;font:700 22px ${FONT};text-align:center;padding:20px`;
      veil.innerHTML=`<div style="font-size:clamp(56px,12vw,140px);line-height:1">⏸</div><div style="font-size:clamp(34px,6vw,72px)">${ES?'En pausa':'Paused'}</div><div style="opacity:.8">${ES?'El reloj está detenido para todos.':'The clock is stopped for everyone.'}</div>`;
      const go=document.createElement('button');go.textContent=ES?'▶ Seguir jugando':'▶ Resume';
      go.style.cssText=`min-height:64px;padding:0 34px;border-radius:16px;border:0;background:#2f9e44;color:#fff;font:800 24px ${FONT};cursor:pointer`;
      go.onclick=()=>ask(false);veil.appendChild(go);goBtn=go;
      const nb=document.createElement('div');nb.id='gn-pznote';nb.style.cssText='opacity:.8;font-size:18px';nb.textContent=ES?'Solo el líder del grupo (👑) puede seguir.':'Only the party leader (👑) can resume.';veil.appendChild(nb)}
    if(veil){const cr=isLead||(!TV&&pzBy&&lk(myName())===pzBy);goBtn.style.display=cr?'':'none';veil.lastChild.style.display=cr?'none':''}
    if(veil){if(on)document.body.appendChild(veil);else veil.remove()}
    if(pbtn)pbtn.textContent=on?'▶':'⏸'};
  let askN=0;
  const ask=on=>{if(TV){if(!on)pzBy='';setPause(on);send&&send()}else if(isLead||(!on&&pzBy&&lk(myName())===pzBy)){const m={t:'pz',on:!!on,by:myName()};send&&send(m);
    // if the TV didn't answer (the connection can go stale while paused on a phone), reconnect and try again.
    // Only the newest tap retries: an old "pause" retry must never undo a "resume" tapped right after it (Guy 2026-12-25)
    const n=++askN;setTimeout(()=>{if(n!==askN||PZ===!!on)return;hk&&hk();setTimeout(()=>{if(n===askN&&PZ!==!!on)send&&send(m)},2500)},3000)}};

  /* ---- Party leader: the phone that can start games and change settings. The TV (or the leader's phone)
     can hand it to someone else. The choice is kept by name for this room, so it carries over between games.
     Games call GNLead(players, theirDefault) inside fixVip and expose window.GN_LEADS={list(),apply()}. ---- */
  const lk=s=>String(s||'').trim().toLowerCase();
  const myName=()=>{try{return(q.get('local')==='1'&&q.get('name'))||(q.has('hub')&&localStorage.getItem('gn-name'))||(KEY&&localStorage.getItem(KEY))||localStorage.getItem('gn-name')||''}catch(e){return''}};
  const leadGet=()=>{try{const o=JSON.parse(localStorage.getItem('gn-lead')||'null');return o&&o.room===ROOM?lk(o.name):''}catch(e){return''}};
  const leadSet=n=>{try{localStorage.setItem('gn-lead',JSON.stringify({room:ROOM,name:n}))}catch(e){}};
  window.GNLead=(players,def)=>{if(!TV)return def;const want=leadGet();
    const p=want&&players.find(x=>!x.bot&&!x.gone&&x.connected!==false&&lk(x.name)===want);
    if(p)return p;if(!want&&def&&!def.bot)leadSet(def.name);return def};
  const leadNow=()=>{const L=window.GN_LEADS;if(!L){const n=leadGet();return n?{ld:n,nm:[]}:null}try{const l=L.list();return{ld:(l.find(x=>x.vip)||{}).name||'',nm:l.filter(x=>x.on).map(x=>x.name)}}catch(e){return null}};
  const makeLead=n=>{if(!window.GN_LEADS)return;leadSet(n);try{GN_LEADS.apply()}catch(e){}send&&send()};
  let pop=null;const closePop=()=>{if(pop){pop.remove();pop=null}};
  const pickLead=(names,cur,onPick,anchor)=>{closePop();pop=document.createElement('div');pop.id='gn-leadpop';
    const r=anchor.getBoundingClientRect();
    pop.style.cssText=`position:fixed;z-index:99998;top:${Math.round(r.bottom+8)}px;left:${Math.max(8,Math.min(innerWidth-268,Math.round(r.left+r.width/2-130)))}px;width:260px;background:#fff;color:#11201c;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:12px;font:700 17px ${FONT}`;
    pop.innerHTML=`<div style="margin:0 4px 8px">${ES?'¿Quién es el líder del grupo?':'Who leads the party?'}</div><div style="font:400 14px ${FONT};opacity:.75;margin:0 4px 10px">${ES?'El líder empieza los juegos y cambia los ajustes en su teléfono.':'The leader starts games and changes settings from their phone.'}</div>`;
    names.forEach(n=>{const b=document.createElement('button');b.textContent=(lk(n)===lk(cur)?'👑 ':'')+n;
      b.style.cssText=`display:block;width:100%;text-align:left;min-height:46px;margin:4px 0;padding:0 14px;border-radius:12px;border:1px solid #dbe3e1;background:${lk(n)===lk(cur)?'#fff3bf':'#f4f7f6'};font:700 18px ${FONT};cursor:pointer;color:#11201c`;
      b.onclick=e=>{e.stopPropagation();closePop();if(lk(n)!==lk(cur))onPick(n)};pop.appendChild(b)});
    if(!names.length)pop.insertAdjacentHTML('beforeend',`<div style="font:400 15px ${FONT}">${ES?'Nadie se ha unido todavía.':'Nobody has joined yet.'}</div>`);
    document.body.appendChild(pop)};
  document.addEventListener('click',e=>{if(pop&&!pop.contains(e.target)&&e.target!==cbtn)closePop()},true);

  // the party leader's phone can scroll the TV (Guy 2026-12-24): scroll whatever part of the page actually scrolls
  const scroller=()=>{const se=document.scrollingElement||document.documentElement;if(se.scrollHeight>se.clientHeight+20)return se;
    let best=null,area=0;document.querySelectorAll('body *').forEach(e=>{if(e.scrollHeight<=e.clientHeight+20||!e.offsetParent)return;const o=getComputedStyle(e).overflowY;if(o!=='auto'&&o!=='scroll')return;const a=e.clientWidth*e.clientHeight;if(a>area){area=a;best=e}});return best||se};
  const tvScroll=m=>{const el=scroller();const h=el===document.scrollingElement?innerHeight:el.clientHeight;
    if(m.to==='top')el.scrollTo({top:0});else if(m.to==='end')el.scrollTo({top:el.scrollHeight});
    else if(m.page)el.scrollBy({top:m.page*h*.8});else el.scrollBy({top:Math.max(-2000,Math.min(2000,+m.dy||0)),behavior:'auto'})};
  // the leader's phone can change the game's lobby settings (Guy 2026-12-25): the TV lists its visible drop-downs,
  // the phone shows the same ones, and a change is applied to the TV's own drop-down as if it was picked there.
  // Couch Crew games already do this themselves.
  const setEls=()=>here==='couch-crew'?[]:[...document.querySelectorAll('select[id]')].filter(e=>e.offsetParent&&!e.disabled&&!e.closest('header,dialog,[id^="gn-"]'));
  const setLabel=e=>{const lab=e.closest('label')||(e.id&&document.querySelector(`label[for="${e.id}"]`));if(!lab)return e.getAttribute('aria-label')||e.id;
    const c=lab.cloneNode(true);c.querySelectorAll('select,button,.hq,.qm').forEach(x=>x.remove());return c.textContent.replace(/[?？]\s*$/,'').replace(/\s+/g,' ').trim()||e.id};
  const tvSets=()=>{try{return setEls().slice(0,16).map(e=>({id:e.id,l:setLabel(e).slice(0,40),v:e.value,o:[...e.options].map(o=>[o.value,o.text.trim().slice(0,40)])}))}catch(e){return[]}};
  // i = this TV page's id: when the TV reopens the same game (play it again from the menu), phones reload into the new one
  const I=Math.random().toString(36).slice(2,8);
  if(ROOM.length===4)withHub(()=>{const h=GNHub.open(ROOM,m=>{if(!m)return;
      if(m.t==='pz'){const L=leadNow();const ok=(L&&lk(m.by)===lk(L.ld))||(!m.on&&PZ&&pzBy&&lk(m.by)===pzBy);if(ok){pzBy=m.on?lk(m.by):'';setPause(m.on);send&&send()}} // the leader pauses; the leader or whoever paused can resume
      else if(m.t==='lead'&&m.name){const L=leadNow();if(L&&lk(m.by)===lk(L.ld)&&L.nm.some(n=>lk(n)===lk(m.name)))makeLead(L.nm.find(n=>lk(n)===lk(m.name)))}
      else if(m.t==='gset'){const L=leadNow();if(L&&L.ld&&lk(m.by)===lk(L.ld)){const el=setEls().find(e=>e.id===m.id);
        if(el&&[...el.options].some(o=>o.value===String(m.v))){el.value=String(m.v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));setTimeout(()=>send&&send(),150)}}}
      else if(m.t==='scroll'){const L=leadNow();if(L&&L.ld&&lk(m.by)===lk(L.ld))tvScroll(m)}
      else if(m.t==='menu'){const L=leadNow();if(L&&L.ld&&lk(m.by)===lk(L.ld))location.href=`../?room=${ROOM}${loc}`}}); // leader's phone: back to the menu to pick the next game
    const say=()=>{const o={t:'at',g:here,i:I,p:PZ,pb:pzBy,...(leadNow()||{})};const st=tvSets();if(st.length)o.st=st;h.send(o)};send=say;setTimeout(say,1500);setInterval(say,2000)});
  if(HUBJ.length===4){
    let tvI='',gone=false;
    const reload=()=>{if(gone)return;gone=true;keepName();location.reload()};
    let L=null;
    withHub(()=>{const h=GNHub.open(HUBJ,m=>{if(!m||m.t!=='at'||!m.g||gone)return;
      if(m.g===here){if(m.i){if(tvI&&m.i!==tvI)reload();tvI=m.i}pzBy=String(m.pb||'');setPause(!!m.p);
        L=m.ld?{ld:m.ld,nm:m.nm||[]}:null;isLead=!!L&&lk(L.ld)===lk(myName());SETS=Array.isArray(m.st)?m.st:[];
        if(sbtn)sbtn.style.display=isLead&&SETS.length?'':'none';if(span){if(!isLead||!SETS.length)setPanel(false);else setPanel('refresh')}
        if(cbtn)cbtn.style.display=isLead&&L.nm.length>1?'':'none';if(pbtn)pbtn.style.display=isLead?'':'none';if(hbtn)hbtn.style.display=isLead?'':'none';if(rbtn)rbtn.style.display=isLead?'':'none';if(!isLead&&rpan)remote(false);
        if(veil&&goBtn){const cr=isLead||(pzBy&&lk(myName())===pzBy);goBtn.style.display=cr?'':'none';veil.lastChild.style.display=cr?'none':''}return}
      gone=true;keepName();location.href=m.g==='menu'?`../?hub=${HUBJ}${loc}`:`../${encodeURIComponent(m.g)}/?join=${HUBJ}&hub=1${loc}`});
      send=o=>h.send(o);hk=()=>h.kick&&h.kick();
      const addBtn=()=>{if(pbtn||!document.body)return;
        const bar=document.createElement('div');bar.id='gn-ctl';bar.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:6px';
        const st='width:44px;height:36px;border-radius:12px;border:1px solid rgba(0,0,0,.15);background:#ffffff;color:#11201c;font-size:18px;line-height:1;cursor:pointer;padding:0;box-shadow:0 1px 3px rgba(0,0,0,.25)';
        pbtn=document.createElement('button');pbtn.id='gn-pz';pbtn.textContent='⏸';pbtn.setAttribute('aria-label',ES?'Pausar el juego':'Pause the game');pbtn.style.cssText=st+';display:none';pbtn.onclick=()=>ask(!PZ);
        cbtn=document.createElement('button');cbtn.id='gn-lead';cbtn.textContent='👑';cbtn.setAttribute('aria-label',ES?'Pasar el liderazgo':'Hand off party leader');cbtn.style.cssText=st+';display:none';
        cbtn.onclick=()=>{if(pop){closePop();return}if(!L)return;const meN=myName();pickLead(L.nm.filter(n=>lk(n)!==lk(meN)),'',n=>send({t:'lead',name:n,by:meN}),cbtn)};
        hbtn=document.createElement('button');hbtn.id='gn-home';hbtn.style.cssText=st+';display:none;width:auto;padding:0 12px;font-size:15px;font-weight:700;white-space:nowrap';
        const hIdle=ES?'← Juegos':'← Games';hbtn.textContent=hIdle;hbtn.setAttribute('aria-label',ES?'Volver al menú para elegir otro juego':'Back to the menu to pick another game');
        let hArm=0;hbtn.onclick=()=>{if(Date.now()-hArm<3000){send&&send({t:'menu',by:myName()});hbtn.disabled=true;return}
          hArm=Date.now();hbtn.textContent=ES?'¿Salir? Toca otra vez':'Leave? Tap again';hbtn.style.background='#d8473a';hbtn.style.color='#fff';
          setTimeout(()=>{if(Date.now()-hArm>=3000){hbtn.textContent=hIdle;hbtn.style.background='#ffffff';hbtn.style.color='#11201c'}},3050)};
        rbtn=document.createElement('button');rbtn.id='gn-remote';rbtn.textContent='📺';rbtn.style.cssText=st+';display:none';rbtn.setAttribute('aria-label',ES?'Controlar la tele':'Control the TV');
        rbtn.onclick=()=>remote(true);
        sbtn=document.createElement('button');sbtn.id='gn-sets';sbtn.textContent='⚙️';sbtn.style.cssText=st+';display:none';sbtn.setAttribute('aria-label',ES?'Ajustes del juego':'Game settings');
        sbtn.onclick=()=>setPanel(true);
        bar.append(hbtn,pbtn,cbtn,sbtn,rbtn);document.body.appendChild(bar);
        // on phones with a top bar, sit in a small row right under it so nothing is ever covered
        const FLOAT=bar.style.cssText,dock=()=>{const sp=[...document.querySelectorAll('.bar>.sp,.pbar>.sp,.hud>.sp')].find(e=>e.offsetParent);
          if(sp){const top=sp.parentNode;if(bar.previousSibling!==top){top.after(bar);bar.style.cssText='display:flex;gap:8px;justify-content:flex-end;margin:4px 0 8px;padding:0 4px';[pbtn,cbtn].forEach(b=>{b.style.width='44px';b.style.height='34px';b.style.fontSize='17px'});hbtn.style.height='34px'}}
          else{if(bar.parentNode!==document.body){document.body.appendChild(bar);bar.style.cssText=FLOAT;[pbtn,cbtn].forEach(b=>{b.style.width='44px';b.style.height='36px';b.style.fontSize='18px'})}
            bar.style.visibility=document.querySelector('dialog[open]')?'hidden':''}};
        dock();new MutationObserver(dock).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})};
      document.body?addBtn():addEventListener('DOMContentLoaded',addBtn)});
    // an iPhone that was locked or in another app for a while rejoins fresh when it comes back, no scanning
    let hid=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hid=rDN();else if(hid&&rDN()-hid>25000)reload();else hid=0});
    addEventListener('pageshow',e=>{if(e.persisted)reload()});
  }
  if(!TV)return;
  // a game opened from a phone has had no click on the TV yet, and browsers keep sound (and the lotería caller) off until one
  try{if(navigator.userActivation&&!navigator.userActivation.hasBeenActive){const sn=document.createElement('button');sn.id='gn-snd';
    sn.textContent=ES?'🔊 Haz clic aquí para activar el sonido':'🔊 Click here to turn on sound';
    sn.style.cssText=`position:fixed;left:50%;top:78px;transform:translateX(-50%);z-index:99980;min-height:52px;padding:0 24px;border-radius:999px;border:0;background:#f4c542;color:#11201c;font:800 20px ${FONT};box-shadow:0 8px 30px rgba(0,0,0,.25);cursor:pointer`;
    const done=()=>{sn.remove();removeEventListener('pointerdown',done,true);removeEventListener('keydown',done,true)};
    addEventListener('pointerdown',done,true);addEventListener('keydown',done,true);
    const put=()=>document.body.appendChild(sn);document.body?put():addEventListener('DOMContentLoaded',put)}}catch(e){}
  const nj=document.createElement('script');nj.src='../night.js';document.head.appendChild(nj); // tournament + scoreboard, TV only
  const a=document.createElement('a');
  a.href=ROOM.length===4?`../?room=${ROOM}${loc}`:'../';a.id='gn-back';a.setAttribute('aria-label','Back to the Game Night menu');
  let es=false;try{es=(localStorage.getItem('gn-lang')||((navigator.language||'').toLowerCase().startsWith('es')?'es':'en'))==='es'}catch(e){}
  const idle=es?'← Todos los juegos':'← All games';a.textContent=idle;
  const base='display:inline-flex;align-items:center;flex:none;min-height:40px;padding:0 14px;border-radius:10px;border:1px solid var(--line,#dbe3e1);font:700 15px Calibri,Carlito,"Segoe UI",system-ui,sans-serif;text-decoration:none;white-space:nowrap;';
  const calm=base+'background:var(--surface-2,#eef2f1);color:var(--ink,#11201c)';
  const hot=base+'background:#d8473a;color:#fff;border-color:#d8473a';
  a.style.cssText=calm;
  let armed=0;
  a.addEventListener('click',e=>{
    if(Date.now()-armed<3000)return; // second tap: go
    e.preventDefault();armed=Date.now();a.textContent=es?'Toca otra vez para salir':'Tap again to leave';a.style.cssText=hot;
    setTimeout(()=>{if(Date.now()-armed>=3000){a.textContent=idle;a.style.cssText=calm}},3050);
  });
  pbtn=document.createElement('button');pbtn.id='gn-pz';pbtn.textContent='⏸';pbtn.title=ES?'Pausar':'Pause';pbtn.setAttribute('aria-label',ES?'Pausar el juego':'Pause the game');
  pbtn.style.cssText=calm+';margin-left:6px;cursor:pointer;font-size:18px';pbtn.onclick=()=>ask(!PZ);
  cbtn=document.createElement('button');cbtn.id='gn-lead';cbtn.textContent='👑';cbtn.title=ES?'Líder del grupo':'Party leader';cbtn.setAttribute('aria-label',cbtn.title);
  cbtn.style.cssText=calm+';margin-left:6px;cursor:pointer;font-size:18px';
  cbtn.onclick=()=>{if(pop){closePop();return}const L=leadNow();if(L)pickLead(L.nm,L.ld,makeLead,cbtn)};
  const de=document.documentElement,fsOK=!!(de.requestFullscreen||de.webkitRequestFullscreen);
  const fbtn=document.createElement('button');fbtn.id='gn-fs';fbtn.textContent='⛶';fbtn.title=ES?'Pantalla completa':'Full screen';fbtn.setAttribute('aria-label',fbtn.title);
  fbtn.style.cssText=calm+';margin-left:6px;cursor:pointer;font-size:18px';
  fbtn.onclick=()=>{const d=document;if(d.fullscreenElement||d.webkitFullscreenElement)(d.exitFullscreen||d.webkitExitFullscreen).call(d);else(de.requestFullscreen||de.webkitRequestFullscreen).call(de)};
  const hasOwnFS=h=>[...h.querySelectorAll('button')].some(b=>b!==fbtn&&/full ?screen|pantalla completa/i.test(b.textContent));
  const place=()=>{const h=document.querySelector('header');if(!h)return;
    if(fsOK&&!hasOwnFS(h)){if(fbtn.parentNode!==h)h.appendChild(fbtn)}else if(fbtn.parentNode)fbtn.remove();if(h.firstChild!==a)h.insertBefore(a,h.firstChild);if(a.nextSibling!==pbtn)h.insertBefore(pbtn,a.nextSibling);
    const want=!!window.GN_LEADS;if(want&&pbtn.nextSibling!==cbtn)h.insertBefore(cbtn,pbtn.nextSibling);else if(!want&&cbtn.parentNode)cbtn.remove()};
  const start=()=>{place();new MutationObserver(place).observe(document.body,{childList:true,subtree:true})};
  document.body?start():addEventListener('DOMContentLoaded',start);
})();
