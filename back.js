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
  const rDN=Date.now.bind(Date),rPN=performance.now.bind(performance),rRAF=window.requestAnimationFrame.bind(window),rCAF=window.cancelAnimationFrame.bind(window);
  let PZ=false,pAt=0,pAtP=0,off=0,offP=0;window.GN_PAUSED=false;
  Date.now=()=>PZ?pAt:rDN()-off;performance.now=()=>PZ?pAtP:rPN()-offP;
  let rid=0;const rmap=new Map();
  window.requestAnimationFrame=cb=>{const id=++rid;const f=()=>{if(PZ){rmap.set(id,rRAF(f));return}rmap.delete(id);cb(performance.now())};rmap.set(id,rRAF(f));return id};
  window.cancelAnimationFrame=id=>{const r=rmap.get(id);if(r!=null){rCAF(r);rmap.delete(id)}};
  let ES=false;try{ES=(localStorage.getItem('gn-lang')||((navigator.language||'').toLowerCase().startsWith('es')?'es':'en'))==='es'}catch(e){}
  const FONT='Calibri,Carlito,"Segoe UI",system-ui,sans-serif';
  let send=null,veil=null,pbtn=null,cbtn=null,hbtn=null,goBtn=null,isLead=TV;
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
    if(veil){goBtn.style.display=isLead?'':'none';veil.lastChild.style.display=isLead?'none':''}
    if(veil){if(on)document.body.appendChild(veil);else veil.remove()}
    if(pbtn)pbtn.textContent=on?'▶':'⏸'};
  const ask=on=>{if(TV){setPause(on);send&&send()}else if(isLead)send&&send({t:'pz',on:!!on,by:myName()})};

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

  // i = this TV page's id: when the TV reopens the same game (play it again from the menu), phones reload into the new one
  const I=Math.random().toString(36).slice(2,8);
  if(ROOM.length===4)withHub(()=>{const h=GNHub.open(ROOM,m=>{if(!m)return;
      if(m.t==='pz'){const L=leadNow();if(L&&lk(m.by)===lk(L.ld)){setPause(m.on);send&&send()}} // only the party leader's phone can pause
      else if(m.t==='lead'&&m.name){const L=leadNow();if(L&&lk(m.by)===lk(L.ld)&&L.nm.some(n=>lk(n)===lk(m.name)))makeLead(L.nm.find(n=>lk(n)===lk(m.name)))}
      else if(m.t==='menu'){const L=leadNow();if(L&&L.ld&&lk(m.by)===lk(L.ld))location.href=`../?room=${ROOM}${loc}`}}); // leader's phone: back to the menu to pick the next game
    const say=()=>h.send({t:'at',g:here,i:I,p:PZ,...(leadNow()||{})});send=say;setTimeout(say,1500);setInterval(say,2000)});
  if(HUBJ.length===4){
    let tvI='',gone=false;
    const reload=()=>{if(gone)return;gone=true;keepName();location.reload()};
    let L=null;
    withHub(()=>{const h=GNHub.open(HUBJ,m=>{if(!m||m.t!=='at'||!m.g||gone)return;
      if(m.g===here){if(m.i){if(tvI&&m.i!==tvI)reload();tvI=m.i}setPause(!!m.p);
        L=m.ld?{ld:m.ld,nm:m.nm||[]}:null;isLead=!!L&&lk(L.ld)===lk(myName());
        if(cbtn)cbtn.style.display=isLead&&L.nm.length>1?'':'none';if(pbtn)pbtn.style.display=isLead?'':'none';if(hbtn)hbtn.style.display=isLead?'':'none';
        if(veil&&goBtn){goBtn.style.display=isLead?'':'none';veil.lastChild.style.display=isLead?'none':''}return}
      gone=true;keepName();location.href=m.g==='menu'?`../?hub=${HUBJ}${loc}`:`../${encodeURIComponent(m.g)}/?join=${HUBJ}&hub=1${loc}`});
      send=o=>h.send(o);
      const addBtn=()=>{if(pbtn||!document.body)return;
        const bar=document.createElement('div');bar.id='gn-ctl';bar.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:6px';
        const st='width:44px;height:36px;border-radius:12px;border:1px solid rgba(0,0,0,.15);background:rgba(255,255,255,.88);font-size:18px;line-height:1;cursor:pointer;padding:0';
        pbtn=document.createElement('button');pbtn.id='gn-pz';pbtn.textContent='⏸';pbtn.setAttribute('aria-label',ES?'Pausar el juego':'Pause the game');pbtn.style.cssText=st+';display:none';pbtn.onclick=()=>ask(!PZ);
        cbtn=document.createElement('button');cbtn.id='gn-lead';cbtn.textContent='👑';cbtn.setAttribute('aria-label',ES?'Pasar el liderazgo':'Hand off party leader');cbtn.style.cssText=st+';display:none';
        cbtn.onclick=()=>{if(pop){closePop();return}if(!L)return;const meN=myName();pickLead(L.nm.filter(n=>lk(n)!==lk(meN)),'',n=>send({t:'lead',name:n,by:meN}),cbtn)};
        hbtn=document.createElement('button');hbtn.id='gn-home';hbtn.style.cssText=st+';display:none;width:auto;padding:0 12px;font-size:15px;font-weight:700;white-space:nowrap';
        const hIdle=ES?'← Juegos':'← Games';hbtn.textContent=hIdle;hbtn.setAttribute('aria-label',ES?'Volver al menú para elegir otro juego':'Back to the menu to pick another game');
        let hArm=0;hbtn.onclick=()=>{if(Date.now()-hArm<3000){send&&send({t:'menu',by:myName()});hbtn.disabled=true;return}
          hArm=Date.now();hbtn.textContent=ES?'¿Salir? Toca otra vez':'Leave? Tap again';hbtn.style.background='#d8473a';hbtn.style.color='#fff';
          setTimeout(()=>{if(Date.now()-hArm>=3000){hbtn.textContent=hIdle;hbtn.style.background='rgba(255,255,255,.88)';hbtn.style.color=''}},3050)};
        bar.append(hbtn,pbtn,cbtn);document.body.appendChild(bar);
        // on phones with a top bar, sit in a small row right under it so nothing is ever covered
        const FLOAT=bar.style.cssText,dock=()=>{const sp=[...document.querySelectorAll('.bar>.sp,.pbar>.sp')].find(e=>e.offsetParent);
          if(sp){const top=sp.parentNode;if(bar.previousSibling!==top){top.after(bar);bar.style.cssText='display:flex;gap:8px;justify-content:flex-end;margin:4px 0 8px;padding:0 4px';[pbtn,cbtn].forEach(b=>{b.style.width='44px';b.style.height='34px';b.style.fontSize='17px'});hbtn.style.height='34px'}}
          else{if(bar.parentNode!==document.body){document.body.appendChild(bar);bar.style.cssText=FLOAT;[pbtn,cbtn].forEach(b=>{b.style.width='44px';b.style.height='36px';b.style.fontSize='18px'})}
            bar.style.visibility=document.querySelector('dialog[open]')?'hidden':''}};
        dock();new MutationObserver(dock).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['open']})};
      document.body?addBtn():addEventListener('DOMContentLoaded',addBtn)});
    // an iPhone that was locked or in another app for a while rejoins fresh when it comes back, no scanning
    let hid=0;document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')hid=Date.now();else if(hid&&Date.now()-hid>25000)reload();else hid=0});
    addEventListener('pageshow',e=>{if(e.persisted)reload()});
  }
  if(!TV)return;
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
