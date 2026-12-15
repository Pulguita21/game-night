/* Game Night: an "All games" button at the start of each game's TV header that goes back to
   the menu. Hidden on phones that joined a room. Tap twice, so a stray tap doesn't end a game.
   Games redraw their header often, so it is put back whenever it goes missing. */
(()=>{
  const q=new URLSearchParams(location.search);
  if(q.has('join')||q.has('play'))return;
  const a=document.createElement('a');
  a.href='../';a.id='gn-back';a.setAttribute('aria-label','Back to the Game Night menu');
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
