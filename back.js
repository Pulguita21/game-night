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
  // i = this TV page's id: when the TV reopens the same game (play it again from the menu), phones reload into the new one
  const I=Math.random().toString(36).slice(2,8);
  if(ROOM.length===4)withHub(()=>{const h=GNHub.open(ROOM,()=>{});const say=()=>h.send({t:'at',g:here,i:I});setTimeout(say,1500);setInterval(say,2000)});
  if(HUBJ.length===4){
    let tvI='',gone=false;
    const reload=()=>{if(gone)return;gone=true;keepName();location.reload()};
    withHub(()=>{GNHub.open(HUBJ,m=>{if(!m||m.t!=='at'||!m.g||gone)return;
      if(m.g===here){if(m.i){if(tvI&&m.i!==tvI)reload();tvI=m.i}return}
      gone=true;keepName();location.href=m.g==='menu'?`../?hub=${HUBJ}${loc}`:`../${encodeURIComponent(m.g)}/?join=${HUBJ}&hub=1${loc}`})});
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
  const place=()=>{const h=document.querySelector('header');if(h&&h.firstChild!==a)h.insertBefore(a,h.firstChild)};
  const start=()=>{place();new MutationObserver(place).observe(document.body,{childList:true,subtree:true})};
  document.body?start():addEventListener('DOMContentLoaded',start);
})();
