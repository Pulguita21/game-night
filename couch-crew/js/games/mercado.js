/* Mercado Mayhem: a loud, real-time card-trading game. Nobody takes turns. Everyone starts with 9 mixed
   goods and shouts how many matching cards they want to trade. When two players with the same number both hit
   Trade, the cards swap. The first to collect all 9 of one good rings the bell. Phones hold the cards, the TV shows who is shouting what number.
   Styles and Spanish text live in this file so the shared css and i18n files stay untouched. */
(()=>{
const SET=9,PEN=20;
// art is drawn in a 60x60 box
const GOODS={
  mango:{v:100,bg:'#ffe08a',n:{en:'Mangoes',es:'Mangos'},a:'<path d="M43 14c11 9 9 30-5 37-13 6-29-1-29-15 0-15 18-31 34-22z" fill="#ff922b" stroke="#c25a00" stroke-width="2"/><path d="M41 18c8 8 6 22-3 28" fill="none" stroke="#e03131" stroke-width="5" stroke-linecap="round" opacity=".55"/><path d="M42 14c0-6 6-9 12-8-1 6-6 9-12 8z" fill="#2f9e44" stroke="#1b6b2c" stroke-width="1.5"/>'},
  cacao:{v:90,bg:'#ead2bd',n:{en:'Cacao',es:'Cacao'},a:'<g transform="rotate(35 30 31)"><ellipse cx="30" cy="31" rx="14" ry="23" fill="#8a4b2a" stroke="#4f2611" stroke-width="2"/><path d="M30 9v44M23 13c-4 11-4 26 0 36M37 13c4 11 4 26 0 36" stroke="#5d2f17" stroke-width="2" fill="none"/><path d="M30 8V2" stroke="#2f7d32" stroke-width="4" stroke-linecap="round"/></g>'},
  avocado:{v:85,bg:'#d3efc0',n:{en:'Avocados',es:'Aguacates'},a:'<path d="M30 5c8 0 10 9 13 17 3 7 6 11 6 18 0 10-9 16-19 16s-19-6-19-16c0-7 3-11 6-18 3-8 5-17 13-17z" fill="#e6f2a2" stroke="#2b6a30" stroke-width="5"/><circle cx="30" cy="38" r="9" fill="#8a4b2a" stroke="#5a2c14" stroke-width="2"/>'},
  concha:{v:80,bg:'#ffd6e7',n:{en:'Conchas',es:'Conchas'},a:'<path d="M5 42c0-19 11-32 25-32s25 13 25 32c0 7-50 7-50 0z" fill="#e0a45c" stroke="#96602a" stroke-width="2"/><path d="M9 36c1-14 10-23 21-23s20 9 21 23c-8 4-34 4-42 0z" fill="#f783ac"/><path d="M30 13v26M30 13c-8 6-11 15-11 25M30 13c8 6 11 15 11 25M22 16c-7 5-10 12-10 21M38 16c7 5 10 12 10 21" stroke="#fff" stroke-width="2.4" fill="none"/>'},
  chile:{v:75,bg:'#ffc9c0',n:{en:'Chiles',es:'Chiles'},a:'<path d="M40 15c10 3 10 16 2 25-8 10-22 15-35 14 14-5 18-13 20-23 2-10 5-18 13-16z" fill="#e03131" stroke="#8f1515" stroke-width="2"/><path d="M33 17c4-5 11-5 14 1-5 3-10 3-14-1z" fill="#2f9e44"/><path d="M41 13c0-5 3-8 8-8" stroke="#2f7d32" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M41 24c0 8-6 15-13 20" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/>'},
  melon:{v:65,bg:'#c5f6e4',n:{en:'Melons',es:'Sandías'},a:'<g transform="translate(30 34) scale(1.120) rotate(-14) translate(-30 -31)"><path d="M4 20h52a26 28 0 0 1-52 0z" fill="#2b8a3e"/><path d="M8 19h44a22 23 0 0 1-44 0z" fill="#e9fac8"/><path d="M11 18h38a19 20 0 0 1-38 0z" fill="#fa5252"/><g fill="#2b1a12"><ellipse cx="22" cy="24" rx="1.8" ry="3"/><ellipse cx="30" cy="28" rx="1.8" ry="3"/><ellipse cx="38" cy="24" rx="1.8" ry="3"/><ellipse cx="25" cy="33" rx="1.6" ry="2.4"/><ellipse cx="35" cy="33" rx="1.6" ry="2.4"/></g></g>'},
  lime:{v:60,bg:'#fff6a8',n:{en:'Limes',es:'Limones'},a:'<circle cx="30" cy="30" r="24" fill="#5c940d" stroke="#3d6409" stroke-width="2"/><circle cx="30" cy="30" r="20" fill="#f4fce3"/><g fill="#a9e34b" stroke="#82c91e" stroke-width="1">'+Array.from({length:8},(_,i)=>`<path d="M30 28L24.500 14.500Q30 10 35.500 14.500z" transform="rotate(${i*45} 30 30)"/>`).join('')+'</g>'},
  flor:{v:50,bg:'#dccbff',n:{en:'Marigolds',es:'Cempasúchil'},a:'<path d="M30 34v24" stroke="#2f7d32" stroke-width="4"/><path d="M30 52c-9 0-13-4-15-9 8-1 13 2 15 9z" fill="#2f9e44"/>'+[[20,'#f76707'],[14,'#ff922b'],[8,'#ffc078']].map(([r,c],k)=>Array.from({length:12},(_,i)=>`<circle cx="30" cy="${25-r+4}" r="${r/3+1.200}" fill="${c}" stroke="#c94f00" stroke-width=".6" transform="rotate(${i*30+k*15} 30 25)"/>`).join('')).join('')+'<circle cx="30" cy="25" r="4" fill="#e8590c"/>'},
  // specials
  pinata:{sp:1,bg:'#fff3bf',n:{en:'Piñata',es:'Piñata'},a:'<g stroke="#5c1a56" stroke-width="1.500"><path d="M30 3l7 16H23z" fill="#ff4da6"/><path d="M57 23L44 34l-5-14z" fill="#ffd43b"/><path d="M47 55L32 46l13-10z" fill="#22b8cf"/><path d="M13 55l2-19 13 10z" fill="#82c91e"/><path d="M3 23l18-3-5 14z" fill="#ff922b"/><circle cx="30" cy="31" r="14" fill="#b5179e"/></g><path d="M18 27q12 6 24 0M17 34q13 6 26 0" stroke="#ffd43b" stroke-width="3" fill="none"/>'},
  raccoon:{sp:1,bg:'#dee2e6',n:{en:'Raccoon',es:'Mapache'},a:'<path d="M10 22L8 6l14 8zM50 22L52 6l-14 8z" fill="#6c757d" stroke="#343a40" stroke-width="2"/><path d="M30 10c15 0 25 9 25 21 0 10-13 22-25 22S5 41 5 31c0-12 10-21 25-21z" fill="#868e96" stroke="#343a40" stroke-width="2"/><path d="M6 32c4-9 17-10 24-3 7-7 20-6 24 3-3 9-17 11-24 4-7 7-21 5-24-4z" fill="#212529"/><path d="M30 31c-5 6-9 9-11 13 3 5 7 8 11 8s8-3 11-8c-2-4-6-7-11-13z" fill="#f1f3f5"/><circle cx="19" cy="31" r="4" fill="#fff"/><circle cx="41" cy="31" r="4" fill="#fff"/><circle cx="20" cy="31" r="2" fill="#111"/><circle cx="40" cy="31" r="2" fill="#111"/><ellipse cx="30" cy="42" rx="4" ry="3" fill="#111"/><path d="M30 45v3M25 47q5 4 10 0" stroke="#111" stroke-width="1.500" fill="none"/><path d="M27 12l3 9 3-9z" fill="#343a40"/>'}
};
const KEYS=Object.keys(GOODS),PLAIN=KEYS.filter(k=>!GOODS[k].sp);
const pic=k=>`<svg viewBox="0 0 60 60" aria-hidden="true">${GOODS[k].a}</svg>`;
const both=k=>{const n=GOODS[k].n;return n.en===n.es?esc(n.en):`${esc(L(n))} <small>${esc(LANG==='es'?n.en:n.es)}</small>`};
const tagOf=k=>t(k==='pinata'?'WILD':'BAD');
const cardHTML=(k,cls='',attr='',tag='span')=>`<${tag} class="mkc ${cls} ${GOODS[k].sp?'sp-'+k:''} ${L(GOODS[k].n).length>9?'ln':''}" ${/style=/.test(attr)?'':`style="--cb:${GOODS[k].bg}"`} ${attr}>${GOODS[k].sp?`<em>${tagOf(k)}</em>`:''}${pic(k)}<b>${esc(L(GOODS[k].n))}</b></${tag}>`;
const BELL='<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 5a3 3 0 0 1 3 3c7 1 11 7 11 14 0 8 2 10 5 13H5c3-3 5-5 5-13 0-7 4-13 11-14a3 3 0 0 1 3-3z" fill="#f4c542" stroke="#9a6b00" stroke-width="2"/><path d="M19 38a5 5 0 0 0 10 0z" fill="#9a6b00"/></svg>';
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="16" y="30" width="5" height="50" fill="#7a5a3a"/><rect x="99" y="30" width="5" height="50" fill="#7a5a3a"/><rect x="10" y="60" width="100" height="22" rx="4" fill="#b97a45"/><path d="M10 68h100M10 75h100" stroke="#8a5630" stroke-width="1.500"/><g stroke="#7d0f6d" stroke-width="1">${[0,1,2,3,4,5].map(i=>`<path d="M${8+i*17.330} 10h17.330v20a8.660 8.660 0 0 1-17.330 0z" fill="${i%2?'#fff':'#b5179e'}"/>`).join('')}</g><svg x="16" y="36" width="28" height="28" viewBox="0 0 60 60">${GOODS.mango.a}</svg><svg x="46" y="36" width="28" height="28" viewBox="0 0 60 60">${GOODS.avocado.a}</svg><svg x="76" y="36" width="28" height="28" viewBox="0 0 60 60">${GOODS.chile.a}</svg></svg>`;

document.head.insertAdjacentHTML('beforeend',`<style>
.g-mercado{--g:#b5179e;--g-soft:#fbe3f6}
.mkc{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:var(--cb);color:#1d1420;border:2px solid #0003;border-radius:12px;width:var(--w,84px);aspect-ratio:5/6;padding:4px 2px;min-height:0;box-shadow:0 2px 5px #0002;flex:none;overflow:hidden}
.mkc svg{width:72%;flex:1;min-height:0}.mkc b{font:700 12px/1.1 var(--f-ui);white-space:nowrap}
.mkc[class*=sp-]{padding-top:0}.mkc em{align-self:stretch;margin:0 -3px;text-align:center;font:800 12.500px/1.500 var(--f-ui);font-style:normal;letter-spacing:.04em;color:#fff;white-space:nowrap}
.mkc.sp-pinata{border:3px solid #e8a200;box-shadow:0 0 0 2px #ffe066}.mkc.sp-pinata em{background:linear-gradient(90deg,#d6336c,#b5179e,#1c7ed6)}
.mkc.sp-raccoon{border:3px solid #c92a2a;background:repeating-linear-gradient(135deg,#dee2e6 0 9px,#ffc9c9 9px 18px)}.mkc.sp-raccoon em{background:#c92a2a}
.mktag{font:800 .8em/1.500 var(--f-ui);padding:0 .5em;border-radius:6px;color:#fff;background:#b5179e;white-space:nowrap}.mktag.bad{background:#c92a2a}
.mkexplain{display:flex;gap:clamp(16px,3vw,50px);justify-content:center;align-items:center;flex-wrap:wrap}.mkexplain div{display:flex;gap:12px;align-items:center;text-align:left;font:600 clamp(17px,1.4vw,24px)/1.2 var(--f-ui);max-width:24em}.mkexplain .mkc{--w:78px}
.mkboard{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;background:#20382f;border:6px solid #8a5a34;border-radius:16px;padding:8px 14px;color:#fff;flex:1}
.mktop{flex-wrap:nowrap}.mktop .pill{flex:none}
.mkrows{display:grid;grid-template-columns:repeat(var(--cols,1),minmax(0,1fr));gap:10px;width:min(100%,calc(var(--cols,1)*620px))}
.mkrows .mkpen{color:#c0392b}
.mkboard div{display:flex;align-items:center;gap:8px;font:600 clamp(16px,1.25vw,22px)/1.05 var(--f-ui)}
.mkboard i{width:42px;height:42px;border-radius:10px;background:var(--cb);display:grid;place-items:center;flex:none}.mkboard i svg{width:36px}
.mkboard small{display:block;font-size:.72em;opacity:.75;font-weight:500}.mkboard em{font:600 1.35em var(--f-fun);color:#ffe066;font-style:normal;margin:0 8px 0 2px}
.mkstalls{display:grid;grid-template-columns:repeat(var(--cols,4),minmax(0,1fr));gap:clamp(12px,1.4vw,24px);width:100%}
.mkstall{position:relative;background:var(--surface);border:2px solid var(--line);border-top:0;border-radius:14px;overflow:hidden;box-shadow:0 5px 0 #0001}
.mkawn{height:34px;background:repeating-linear-gradient(90deg,var(--pc) 0 26px,#fff 26px 52px);border-bottom:4px solid #0002}
.mkshout{height:clamp(96px,15vh,150px);display:grid;place-items:center;font:600 clamp(20px,1.8vw,30px) var(--f-fun);color:var(--ink-3)}
.mkshout b{display:grid;place-items:center;min-width:1.5em;height:1.35em;border-radius:.35em;background:var(--g);color:#fff;font:600 clamp(64px,10.500vh,108px)/1 var(--f-fun);animation:pop .3s cubic-bezier(.2,1.4,.4,1) both}
.mkfoot{display:flex;align-items:center;gap:8px;padding:7px 12px;background:var(--surface-2);font-weight:700;font-size:clamp(16px,1.35vw,23px)}
.mkfoot span:first-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mkfoot .sp{flex:1}.mkfoot em{font:600 1.1em var(--f-fun);font-style:normal;color:var(--g);white-space:nowrap}
.mkfeed{min-height:40px;font:600 clamp(18px,1.6vw,27px) var(--f-fun);color:var(--ink-2)}
.mkfly{position:fixed;z-index:20;width:64px;height:78px;border-radius:11px;background:var(--g);border:4px solid #fff;box-shadow:0 6px 16px #0005;pointer-events:none}
.mkstall.deal{outline:6px solid #f4c542;outline-offset:2px}.mkfoot u{text-decoration:none;background:#f4c542;color:#3a2800;border-radius:7px;padding:1px 8px;font-size:.85em}
.mkswap{position:fixed;inset:0;z-index:60;background:#1a0f18e0;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;padding:14px}
.mkswap h3{margin:0;font:600 24px var(--f-fun)}.mkswap .mv{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;--w:62px;max-width:360px}
.mkswap .ar{font:700 34px/1 var(--f-fun);color:#ffe066}
.mkswap .out .mkc{animation:mkout 1s .35s cubic-bezier(.5,0,.8,.5) both}.mkswap .in .mkc{animation:mkin .7s calc(1s + var(--i)*.07s) cubic-bezier(.2,1.3,.4,1) both}.mkswap .in h3{animation:mkfade .3s .95s both}
@keyframes mkout{0%{transform:none}25%{transform:translateY(14px) scale(1.080)}100%{transform:translateY(-62vh) rotate(24deg);opacity:.2}}
@keyframes mkin{from{transform:translateY(-55vh) rotateY(180deg)}to{transform:none}}@keyframes mkfade{from{opacity:0}}
.mkhandtv{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;--w:clamp(76px,7vw,118px)}.mkhandtv .mkc b{font-size:15px}
.mkbell{width:72px;animation:mkring .18s 10 alternate}@keyframes mkring{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}
.mkpen,.board .row small.mkpen{color:#c0392b;font-weight:800}:root.th-dark .mkpen,:root.th-dark .board .row small.mkpen{color:#ff8a7a}
.mkph{display:flex;flex-direction:column;gap:10px;flex:1}
.mkothers{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
.mkothers button{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:0 6px;text-align:left;padding:4px 8px 4px 9px;min-height:50px;border-radius:12px;border:2px solid var(--line);border-left:9px solid var(--pc);background:var(--surface);touch-action:manipulation;line-height:1.150}
.mkothers span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;font-size:16px}.mkothers small{grid-row:2;font-size:13px;font-weight:600;color:var(--ink-3);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mkothers b{grid-row:1/3;grid-column:2;font:600 30px/1 var(--f-fun);color:var(--ink);min-width:26px;text-align:center}
.mkothers .fit{background:#0f5a26;border-color:#0f5a26;border-left-color:var(--pc);color:#fff}.mkothers .fit b,.mkothers .fit small{color:#fff}
.mkothers .wait{background:#fff3bf;border-color:#e8a200;border-left-color:var(--pc);color:#3a2800}.mkothers .wait b,.mkothers .wait small{color:#3a2800}
.mkothers .wants{animation:mkpulse .45s infinite alternate}
.mkothers .arm{outline:2px solid #f4c542}
.mkhand{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px;--w:100%}
.mkhand .mkc{touch-action:manipulation;transition:transform .08s;padding:4px 1px}
.mkhand .mkc b{font-size:11.500px}
.mkhand .mkc.ln b{font-size:10px;letter-spacing:-.3px}.mkhand button.mkc[aria-pressed]{background:var(--cb);color:#1d1420;aspect-ratio:3/4}
.mkhand .sel{border-color:#b5179e;box-shadow:0 0 0 2px #b5179e,inset 0 0 0 3px #b5179e}
.mkhand .new{animation:mknew 1.100s ease-out}@keyframes mknew{0%{transform:scale(.6);box-shadow:0 0 0 10px #f4c542}60%{box-shadow:0 0 0 6px #f4c542}}
.mkmsg{min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;gap:6px;font-weight:700;font-size:16px;line-height:1.2;color:var(--ink-2)}
.mkmsg i{width:28px;height:28px;border-radius:7px;background:var(--cb);display:inline-grid;place-items:center;flex:none}.mkmsg i svg{width:24px}
.mkmsg.bad{color:#c0392b}:root.th-dark .mkmsg.bad{color:#ff8a7a}
.mkgorow{display:flex;gap:8px}.mkgorow .mkall{flex:none;min-height:58px;padding:0 14px;font:600 18px var(--f-fun);touch-action:manipulation}
.mkgo{min-height:58px;flex:1;padding:0 8px;font:600 21px/1.1 var(--f-fun);touch-action:manipulation}
.mkgo.live{background:var(--surface);color:var(--g);border:3px dashed var(--g)}
.mkring{min-height:74px;font:600 30px var(--f-fun);background:#f4c542;color:#3a2800;border:4px solid #9a6b00;width:100%;display:flex;align-items:center;justify-content:center;gap:12px;animation:mkpulse .5s infinite alternate;touch-action:manipulation}
.mkring svg{width:46px}@keyframes mkpulse{to{box-shadow:0 0 0 4px #f4c542aa}}
.mkgo[aria-disabled]{opacity:.5}
.mklock.why{border-color:#c92a2a;background:#c92a2a;color:#fff;animation:shake .4s}.mklock.why>i{display:none}.mklock.why svg{filter:none;opacity:1}
.mklock{width:100%;text-align:left;touch-action:manipulation;line-height:1.250;padding:6px 12px!important;position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;min-height:42px;border:2px solid var(--line);border-radius:12px;padding:0 12px;font-weight:700;font-size:15px;color:var(--ink-2);background:var(--surface)}
.mklock>i{position:absolute;inset:0 auto 0 0;background:#f4c54255}.mklock>*:not(i){position:relative}.mklock svg{width:26px;filter:grayscale(1);opacity:.6;flex:none}
.th-dark .g-mercado .mkfoot em,.th-dark .g-mercado .pill,.th-dark .g-mercado .howto h3,.th-dark .g-mercado .mkgo.live{color:#ff9bea}
@media(prefers-color-scheme:dark){:root:not([class*=th-]) .g-mercado .mkfoot em,:root:not([class*=th-]) .g-mercado .pill,:root:not([class*=th-]) .g-mercado .howto h3,:root:not([class*=th-]) .g-mercado .mkgo.live{color:#ff9bea}}
@media(max-height:820px) and (min-width:901px){.g-mercado .tv main{padding-top:12px;padding-bottom:8px;gap:10px}.g-mercado .stage{gap:10px!important}.mkawn{height:20px}.mkshout{height:12.500vh}.mkshout b{font-size:9vh}.mkfoot{padding:4px 12px}.g-mercado .stage .banner{padding:7px 18px;font-size:22px}.mkboard{padding:5px 12px;gap:6px 10px}.mkboard i{width:32px;height:32px}.mkboard i svg{width:28px}.mkfeed{min-height:28px;font-size:19px}.mkbell{width:46px;margin-top:-34px}.mkhandtv{--w:66px}.mkhandtv .mkc b{font-size:11px}.mkrows{gap:6px}.mkrows .row{padding:4px 12px}.g-mercado .stage #next{min-height:48px}}
@media(max-height:760px) and (max-width:600px){.g-mercado .ph{gap:8px;padding-top:calc(env(safe-area-inset-top,0px) + 6px)}.mkph{gap:7px}.mkothers{gap:5px}.mkothers button{min-height:39px;padding-top:1px;padding-bottom:1px}.mkothers span{font-size:15px}.mkothers small{font-size:12px}.mkothers b{font-size:25px}.mkmsg{min-height:36px;font-size:15px}.mkhand{gap:5px}.mkhand button.mkc[aria-pressed]{aspect-ratio:1}.mkgo,.mkgorow .mkall{min-height:46px}.mkring{min-height:58px;font-size:25px}.mkring svg{width:36px}.mklock{min-height:38px}}
@media(max-width:900px){.mkstalls{grid-template-columns:repeat(2,minmax(0,1fr))}}
</style>`);

Object.assign(I18N,{
"The bell can't ring until the market opens.":'La campana no puede sonar hasta que abra el mercado.','Not yet! You have {n} of 9 {g}. You need {m} more.':'¡Todavía no! Tienes {n} de 9: {g}. Te faltan {m}.','(Your Piñata counts as 1.)':'(Tu Piñata cuenta como 1.)','You also need to trade away the Raccoon, the BAD card.':'También tienes que deshacerte del Mapache, la carta MALA.','You have all 9 {g}, but the Raccoon (BAD card) blocks the bell. Trade it away!':'Tienes las 9: {g}, pero el Mapache (carta MALA) bloquea la campana. ¡Cámbialo!','The market is not open yet. Wait for the timer.':'El mercado todavía no abre. Espera el reloj.','First tap the cards you want to trade, then shout.':'Primero toca las cartas que quieres cambiar y luego grita.',
'WILD':'COMODÍN','BAD':'MALA','Wild card':'Comodín','Bad card':'Carta mala','counts as any good. Trade it with any cards.':'vale por cualquier producto. Cámbiala con cualquier carta.','you can\'t win while you hold it. Slip it into any trade!':'no puedes ganar mientras la tengas. ¡Escóndela en cualquier cambio!',
'trading {n}':'cambia {n}','Trade!':'¡Cambiar!','waiting…':'esperando…','wants to trade!':'¡quiere cambiar!','{p} wants to trade {n} cards with you! Tap their name to trade.':'¡{p} quiere cambiar {n} cartas contigo! Toca su nombre para cambiar.','{p} wants to trade 1 card with you! Tap their name to trade.':'¡{p} quiere cambiar 1 carta contigo! Toca su nombre para cambiar.',
'Waiting for {p} to hit Trade too…':'Esperando a que {p} también toque Cambiar…','Green means you match. Tap to trade!':'Verde: tienen el mismo número. ¡Toca para cambiar!','All {n}':'Las {n}','You traded with {p}':'Cambiaste con {p}','You got':'Recibiste',
'Pick matching cards':'Elige cartas iguales','You have the BAD card! Slip the Raccoon into any trade.':'¡Tienes la carta MALA! Mete el Mapache en cualquier cambio.','Bell locked':'Campana cerrada',
'Trade cards by shouting numbers. First to collect all 9 of one good rings the bell.':'Cambia cartas gritando números. El primero en juntar las 9 de un producto toca la campana.',
'Market time':'Tiempo del mercado','When time runs out, nobody rings the bell. The biggest matching set scores half its price.':'Si se acaba el tiempo, nadie toca la campana. El grupo más grande de cartas iguales gana la mitad de su precio.',
'2 min':'2 min','3 min':'3 min','5 min':'5 min','Piñata and Raccoon':'Piñata y Mapache','Two extra cards. The Piñata is the wild card. The Raccoon is the bad card: you can\'t win until you trade it away.':'Dos cartas extra. La Piñata es comodín. El Mapache no te deja ganar hasta que lo cambies.',
'From round 2':'Desde la ronda 2','Every round':'En todas las rondas','Never':'Nunca','Bot speed':'Velocidad de los bots','Relaxed':'Tranquila','Normal':'Normal','Quick':'Rápida','4 rounds':'4 rondas','6 rounds':'6 rondas',
'Look at your cards! The market opens in a moment…':'¡Mira tus cartas! El mercado abre en un momento…','Shout your number! Trade any amount of matching cards. First to 9 of a kind rings the bell.':'¡Grita tu número! Cambia las cartas iguales que quieras. El primero con 9 iguales toca la campana.',
'{a} and {b} swapped {n}!':'¡{a} y {b} cambiaron {n}!','{p} rings the bell!':'¡{p} toca la campana!','{p} cornered the {g}!':'¡{p} se quedó con todo: {g}!','Double with the Piñata!':'¡Doble con la Piñata!',
"Time's up! Biggest set: {p}":'¡Se acabó el tiempo! El grupo más grande: {p}',"Time's up! Nobody scores.":'¡Se acabó el tiempo! Nadie gana puntos.','{n} matching cards, half price':'{n} cartas iguales, mitad de precio',
'stuck with the {k}':'se quedó con: {k}','picking…':'eligiendo…','away':'ausente','{n} swaps':'{n} cambios',
'Market opens soon. Find your best set!':'El mercado abre pronto. ¡Busca tu mejor grupo!','Tap matching cards, then shout how many.':'Toca cartas iguales y luego grita cuántas.',
'Shout "{n}!"':'¡Grita "{n}"!','Shouting "{n}!" Tap to stop':'Gritando "{n}". Toca para parar',
'Now pick {n} matching cards for {p}.':'Ahora elige {n} cartas iguales para {p}.','{p} is not shouting a number yet.':'{p} todavía no grita un número.','Too late! That swap is gone.':'¡Muy tarde! Ese cambio ya no está.',
'You gave':'Diste','and got':'y recibiste','RING THE BELL!':'¡TOCA LA CAMPANA!','You have a full set!':'¡Tienes el grupo completo!','Best set':'Mejor grupo',
'You rang the bell!':'¡Tocaste la campana!','You had the biggest set!':'¡Tuviste el grupo más grande!','{p} rang the bell':'{p} tocó la campana','The market closed':'El mercado cerró',
'{n} this round':'{n} en esta ronda','No points this round':'Sin puntos en esta ronda','Best trader in the mercado':'Mejor comerciante del mercado','Best traders in the mercado':'Mejores comerciantes del mercado','Playing for:':'Precios:'
});
const signed=n=>(n>0?'+':n<0?'−':'')+Math.abs(n);

/* what a hand is worth right now: biggest set, and whether it can ring the bell */
function judge(h){
  const c={};h.forEach(x=>c[x.g]=(c[x.g]||0)+1);
  const pin=!!c.pinata,raccoon=!!c.raccoon;let g=null;
  PLAIN.forEach(k=>{if(c[k]&&(!g||c[k]>c[g]))g=k}); // PLAIN is in price order, so ties go to the pricier good
  const n=g?c[g]:0;
  return{c,g,n,eff:n+(pin?1:0),pin,raccoon,full:!raccoon&&n+(pin?1:0)>=SET,dbl:!raccoon&&pin&&n>=SET};
}
// the two special cards can ride along with anything; the rest must all be the same good
const validSet=cs=>cs.length>=1&&new Set(cs.map(x=>x.g).filter(g=>!GOODS[g].sp)).size<=1;

function create(ctx,roster,set){
  const G={phase:'ready',round:0,rounds:+set.rounds||4,goods:[],hand:{},offer:{},ask:{},score:{},swaps:{},note:{},gain:{},q:{},feed:'',res:null,sp:false,v:0,nid:0};
  const B={},SPEED={slow:9000,mid:6000,fast:3200}[set.speed]||6000,MIN=+set.time||3;
  roster.forEach(id=>{G.score[id]=0;G.q[id]=0;B[id]={}});
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  let dirty=false;
  const touch=()=>{G.v++;dirty=true};
  function deal(){
    G.round++;G.phase='ready';G.res=null;G.offer={};G.ask={};G.note={};G.gain={};G.feed='';
    G.sp=set.sp==='on'||(set.sp!=='off'&&G.round>1);
    const inPlay=new Set(shuffle(PLAIN).slice(0,roster.length));G.goods=PLAIN.filter(k=>inPlay.has(k));
    let deck=[];G.goods.forEach(g=>{for(let i=0;i<SET;i++)deck.push(g)});if(G.sp)deck.push('pinata','raccoon');
    deck=shuffle(deck).map((g,i)=>({i:G.round*100+i,g}));
    const seat=shuffle(roster);roster.forEach(id=>{G.hand[id]=[];G.swaps[id]=0;B[id]={}});
    deck.forEach((c,i)=>G.hand[seat[i%seat.length]].push(c));
    roster.forEach(sortHand);
    touch();ctx.timer(G.round===1?9:6);SND.whoosh();
  }
  function sortHand(id){G.hand[id].sort((a,b)=>KEYS.indexOf(a.g)-KEYS.indexOf(b.g)||a.i-b.i)}
  function open(){G.phase='market';touch();const now=Date.now();roster.forEach(id=>B[id].at=now+800+Math.random()*SPEED);ctx.timer(MIN*60);SND.ding()}
  const cardsOf=(id,ids)=>{if(!Array.isArray(ids))return null;const u=[...new Set(ids)];const cs=u.map(i=>G.hand[id].find(c=>c.i===i));return cs.every(Boolean)&&validSet(cs)?cs:null};
  // an ask is one half of a trade: it lasts until either player changes their number
  function drop(id){delete G.offer[id];delete G.ask[id];roster.forEach(x=>{if(G.ask[x]===id)delete G.ask[x]})}
  function post(id,ids){const cs=cardsOf(id,ids);if(!cs)return false;const c=cs.map(x=>x.i),o=G.offer[id];
    if(o&&o.n===c.length&&o.cards.every(i=>c.includes(i)))return true;
    drop(id);G.offer[id]={n:c.length,cards:c,at:Date.now()};touch();paint();SND.tick();return true}
  // the trade only happens once both players have hit Trade on each other
  function ask(id,to){
    const a=G.offer[id],b=G.offer[to];if(id===to||!a||!b||a.n!==b.n)return false;
    if(G.ask[to]===id)return swap(id,to);
    G.ask[id]=to;touch();paint();SND.tick();ctx.pushOne(P(to));
    if(P(to)&&(P(to).bot||!P(to).connected))B[to].at=Math.min(B[to].at||0,Date.now()+700+Math.random()*1300);
    return true}
  function swap(id,to){
    const mine=cardsOf(id,G.offer[id].cards),theirs=cardsOf(to,G.offer[to].cards);if(!mine||!theirs)return false;
    const take=(x,cs)=>G.hand[x]=G.hand[x].filter(c=>!cs.includes(c));
    take(id,mine);take(to,theirs);G.hand[id].push(...theirs);G.hand[to].push(...mine);sortHand(id);sortHand(to);
    drop(id);drop(to);G.swaps[id]++;G.swaps[to]++;
    const kinds=cs=>cs.map(c=>c.g);
    G.note[id]={id:++G.nid,p:name(to),gave:kinds(mine),got:kinds(theirs)};G.note[to]={id:++G.nid,p:name(id),gave:kinds(theirs),got:kinds(mine)};
    B[id].last=to;B[to].last=id;[id,to].forEach(x=>{B[x].at=Date.now()+(judge(G.hand[x]).full?1800:SPEED*.5)+Math.random()*1500});
    G.feed=t('{a} and {b} swapped {n}!',{a:esc(name(id)),b:esc(name(to)),n:mine.length});
    touch();paint();fly(id,to,mine.length);SND.whoosh();ctx.pushOne(P(id));ctx.pushOne(P(to));return true;
  }
  function settle(res){
    G.phase='result';G.res=res;G.offer={};G.ask={};G.gain={};
    roster.forEach(id=>{const j=judge(G.hand[id]),w=res.win.includes(id);let g=w?res.pts[id]:0;
      if(!w&&j.pin)g-=PEN;if(!w&&j.raccoon)g-=PEN;G.gain[id]=g;G.score[id]+=g});
    touch();ctx.stop();ctx.draw();ctx.push();dirty=false;
  }
  function ring(id){const j=judge(G.hand[id]);if(!j.full)return;SND.fanfare();SND.ding();
    settle({how:'bell',win:[id],pts:{[id]:GOODS[j.g].v*(j.dbl?2:1)},dbl:j.dbl,g:j.g})}
  function closeMarket(){
    const js=roster.map(id=>({id,j:judge(G.hand[id])})).filter(x=>!x.j.raccoon),m=Math.max(0,...js.map(x=>x.j.eff));
    const w=js.filter(x=>x.j.eff===m&&m>0),pts={};w.forEach(x=>pts[x.id]=Math.round(GOODS[x.j.g].v/2));SND.buzz();
    settle({how:'time',win:w.map(x=>x.id),pts,n:m});
  }
  const last=()=>G.round>=G.rounds;
  function next(){
    if(G.phase!=='result')return;
    if(last()){const top=Math.max(...roster.map(id=>G.score[id])),w=roster.filter(id=>G.score[id]===top);
      ctx.over({title:w.length>1?"It's a tie: {p}":'{p} wins!',v:{p:w.map(name).join(' & ')},sub:w.length>1?'Best traders in the mercado':'Best trader in the mercado',
        rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} points',sv:{n:G.score[id]},win:G.score[id]===top}))});return}
    deal();ctx.draw();ctx.push();
  }

  /* ----- traders run by the TV: bots, and the stall of anyone whose phone dropped out ----- */
  function think(id,away){
    const b=B[id],now=Date.now(),h=G.hand[id],j=judge(h);
    b.at=now+(away?SPEED*1.500:SPEED)*(.6+Math.random()*.8);
    if(j.full&&!away){ring(id);return}
    // pick a good to chase, and change plans if it isn't going anywhere
    if(!away){
      if(!b.goal||!(j.c[b.goal]>0)||j.n>(j.c[b.goal]||0)+1){b.goal=j.g;b.n=0;b.since=now}
      if((j.c[b.goal]||0)!==b.n){b.n=j.c[b.goal]||0;b.since=now}
      else if(now-b.since>18000&&Math.random()<.25){const o=PLAIN.filter(k=>k!==b.goal&&j.c[k]>=2);if(o.length){b.goal=pick(o);b.n=j.c[b.goal];b.since=now}}
    }else b.goal=null;
    // someone already hit Trade on this stall: usually say yes
    const suitors=roster.filter(x=>G.ask[x]===id);
    if(suitors.length&&Math.random()<.85){ask(id,pick(suitors));return}
    const raccoon=h.find(c=>c.g==='raccoon'),by={};
    h.forEach(c=>{if(!GOODS[c.g].sp&&c.g!==b.goal)(by[c.g]=by[c.g]||[]).push(c)});
    const groups=Object.values(by);
    // n matching cards this trader can spare, slipping the bad card in with them when it can
    const spare=n=>{if(raccoon&&Math.random()<.8){if(n===1)return[raccoon];const g=groups.filter(x=>x.length>=n-1);if(g.length)return[raccoon,...pick(g).slice(0,n-1)]}
      const exact=groups.filter(g=>g.length===n),more=groups.filter(g=>g.length>n),g=exact.length?pick(exact):more.length?pick(more):null;return g?g.slice(0,n):null};
    if(G.ask[id]&&now-b.asked<SPEED*1.200)return; // give them a moment to answer
    for(const to of shuffle(roster.filter(x=>x!==id&&G.offer[x]))){
      if(b.last===to&&Math.random()<.6)continue;
      const cs=spare(G.offer[to].n);if(cs&&Math.random()<.85&&post(id,cs.map(c=>c.i))&&ask(id,to)){b.asked=now;return}}
    const o=G.offer[id];if(o&&now-o.at<SPEED*2.200)return;
    let n=groups.length?(Math.random()<.65?Math.max(...groups.map(g=>g.length)):pick(groups).length):1;
    if(n>1&&Math.random()<.35)n=1+Math.floor(Math.random()*n);
    const cs=spare(n);if(cs)post(id,cs.map(c=>c.i));
  }

  /* ----- TV ----- */
  const cols=()=>{const n=roster.length;return n<=4?n:n<=6?3:4};
  const stallIn=id=>{const p=P(id)||{},o=G.offer[id];return`<div class="mkawn"></div><div class="mkshout">${o?`<b>${o.n}</b>`:`<span>${G.phase==='market'?t(p.connected===false?'away':'picking…'):'…'}</span>`}</div><div class="mkfoot"><span>${esc(p.name||'?')}${G.ask[id]?` <u>→ ${esc(name(G.ask[id]))}</u>`:''}</span><span class="sp"></span><em>${G.score[id]<0?signed(G.score[id]):G.score[id]}</em></div>`};
  const cache={};
  function paint(){ // update only the stalls that changed, so the numbers don't flicker
    if(G.phase!=='market')return;
    roster.forEach(id=>{const el=document.getElementById('mk-'+id);if(!el)return;const h=stallIn(id);if(cache[id]!==h){cache[id]=h;el.innerHTML=h}});
    const f=$('#mkfeed');if(f&&f.innerHTML!==G.feed)f.innerHTML=G.feed;
  }
  function fly(a,b,n){
    const A=document.getElementById('mk-'+a),Z=document.getElementById('mk-'+b);if(!A||!Z||!A.animate||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    [A,Z].forEach(e=>{e.classList.add('deal');setTimeout(()=>e.classList.remove('deal'),1500)});
    const mid=e=>{const r=e.getBoundingClientRect();return[r.left+r.width/2-32,r.top+r.height/2-39]};
    [[A,Z],[Z,A]].forEach(([f,g],s)=>{const[x,y]=mid(f),[x2,y2]=mid(g);
      for(let i=0;i<n;i++){const d=document.createElement('div');d.className='mkfly';d.style.background=P(s?b:a).color;d.style.left=x+'px';d.style.top=y+'px';document.body.appendChild(d);
        d.animate([{transform:'none',opacity:1},{transform:`translate(${(x2-x)/2}px,${(y2-y)/2-70+s*40}px) rotate(180deg) scale(1.200)`,offset:.5},{transform:`translate(${x2-x}px,${y2-y}px) rotate(360deg)`,opacity:.9}],{duration:1100,delay:i*90,easing:'ease-in-out',fill:'backwards'}).onfinish=()=>d.remove();
        setTimeout(()=>d.remove(),2400)}});
  }
  const explain=()=>`<div class="mkexplain"><div>${cardHTML('pinata')}<span><span class="mktag">${t('Wild card')}</span> ${t('counts as any good. Trade it with any cards.')}</span></div><div>${cardHTML('raccoon')}<span><span class="mktag bad">${t('Bad card')}</span> ${t("you can't win while you hold it. Slip it into any trade!")}</span></div></div>`;
  const boardHTML=()=>`<div class="mkboard">${[...G.goods].map(k=>`<div style="--cb:${GOODS[k].bg}"><i>${pic(k)}</i><span>${both(k)}</span><em>${GOODS[k].v}</em></div>`).join('')}</div>`;

  return{
    G, // read by the automated tests only
    start(){window.scrollTo(0,0);deal()},
    tick(){
      if(window.GN_PAUSED)return;
      if(G.phase==='market'){const now=Date.now();
        for(const id of shuffle(roster)){if(G.phase!=='market')break;const p=P(id),bot=p&&p.bot,away=!p||!p.connected;
          if(!bot&&!away){B[id].off=0;continue}
          if(away&&!B[id].off){B[id].off=now;B[id].at=now+6000}
          if(now>=(B[id].at||0))think(id,away)}}
      if(dirty){dirty=false;ctx.push()}
    },
    render(){
      const head=`<div class="topline mktop"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span>${G.phase!=='result'?boardHTML()+ctx.clock():''}</div>`;
      if(G.phase!=='result'){
        roster.forEach(id=>cache[id]=stallIn(id));
        return`${head}<div class="stage" style="gap:16px">
          <div class="banner">${G.phase==='ready'?t('Look at your cards! The market opens in a moment…'):t('Shout your number! Trade any amount of matching cards. First to 9 of a kind rings the bell.')}</div>
          <div class="mkstalls" style="--cols:${cols()}">${roster.map(id=>`<div class="mkstall" id="mk-${id}" style="--pc:${(P(id)||{}).color||'#888'}">${cache[id]}</div>`).join('')}</div>
          <div class="mkfeed" id="mkfeed">${G.phase==='market'?G.feed:''}</div>${G.sp?explain():''}</div>`;
      }
      const r=G.res,w=r.win[0],who=r.win.map(id=>esc(name(id))).join(' & ');
      const rows=roster.slice().sort((a,b)=>G.score[b]-G.score[a]);
      const stuck=id=>{const j=judge(G.hand[id]);return r.win.includes(id)?'':[j.pin?'pinata':'',j.raccoon?'raccoon':''].filter(Boolean).map(k=>`<small class="mkpen">${t('stuck with the {k}',{k:esc(L(GOODS[k].n))})} (${tagOf(k)})</small>`).join(' ')};
      return`${head}<div class="stage" style="gap:16px">${r.how==='bell'?`<div class="mkbell">${BELL}</div>`:''}
        <div class="banner pop">${r.how==='bell'?`${t('{p} cornered the {g}!',{p:who,g:esc(L(GOODS[r.g].n))})}${r.dbl?' '+t('Double with the Piñata!'):''}`:w?t("Time's up! Biggest set: {p}",{p:who}):t("Time's up! Nobody scores.")}</div>
        ${r.how==='time'&&w?`<h2>${t('{n} matching cards, half price',{n:r.n})}</h2>`:''}
        ${w?`<div class="mkhandtv">${G.hand[w].map((c,i)=>cardHTML(c.g,'pop',)).join('')}</div>`:''}
        <div class="board mkrows" style="--cols:${rows.length>4?2:1}">${rows.map(id=>`<div class="row ${r.win.includes(id)?'win':''}"><i style="background:${(P(id)||{}).color}"></i>${esc(name(id))} ${stuck(id)}<span class="sp"></span>${G.gain[id]?`<span class="${G.gain[id]<0?'mkpen':''}" style="${G.gain[id]>0?'color:var(--g)':''}">${signed(G.gain[id])}</span>`:''}<span>${G.score[id]<0?signed(G.score[id]):G.score[id]}</span></div>`).join('')}</div>
        <button class="pri bigbtn" id="next">${t(last()?'See final scores':'Next round')}</button></div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(G.phase==='result'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='ready'){open();ctx.draw();ctx.push()}else if(G.phase==='market')closeMarket()},
    left(p){drop(p.id);touch()},
    joined(p){B[p.id].off=0;touch()},
    msg(p,d){
      const id=p.id;
      if(d.a==='next'){if(p.vip)next();return}
      if(G.phase!=='market')return;
      if(d.a==='ring'){ring(id);return}
      // each tap is numbered, so a repeated or late message can't undo a newer tap
      const q=+d.q||0;if(q<=G.q[id])return;G.q[id]=q;
      if(d.a==='offer'){if(!post(id,d.c)){touch();ctx.pushOne(p)}}
      else if(d.a==='stop'){if(G.offer[id]){drop(id);touch();paint()}}
      else if(d.a==='unask'){if(G.ask[id]){delete G.ask[id];touch();paint()}}
      // hitting Trade sends the cards too, so one tap both shouts the number and asks
      else if(d.a==='ask'&&roster.includes(d.to)){const o=G.offer[d.to],c=cardsOf(id,d.c);
        if(!o||!c||o.n!==c.length||!post(id,d.c)||!ask(id,d.to)){G.note[id]={id:++G.nid,late:1};touch();ctx.pushOne(p)}}
    },
    state(p){
      const me=p.id,j=judge(G.hand[me]);
      const base={round:G.round,rounds:G.rounds,score:G.score[me],hand:G.hand[me].map(c=>[c.i,c.g])};
      if(G.phase==='result')return{...base,v:'result',k:G.round+'r',timed:false,how:G.res.how,won:G.res.win.includes(me),by:G.res.win.map(name).join(' & '),g:G.res.g||null,gain:G.gain[me],last:last()};
      return{...base,v:G.phase,k:G.round+':'+G.v,full:j.full,best:j.g,n:j.eff,raccoon:j.raccoon,mine:G.offer[me]?G.offer[me].cards:null,note:G.note[me]||null,
        stalls:roster.filter(x=>x!==me).map(x=>({id:x,name:name(x),color:(P(x)||{}).color,n:G.offer[x]?G.offer[x].n:0,ask:G.ask[x]===me?1:0,mine:G.ask[me]===x?1:0}))};
    }
  };
}

/* ---------- phone ----------
   The market changes many times a second, so this view redraws often and keeps the player's picks in U.
   It reacts on pointerdown: a redraw between press and release would otherwise swallow the tap. */
// the trade, played out over the whole phone: your cards fly off to them, theirs land face up. A tap skips it.
function showSwap(n){
  document.querySelectorAll('.mkswap').forEach(x=>x.remove());
  const d=document.createElement('div');d.className='mkswap g-mercado';
  d.innerHTML=`<h3>${t('You traded with {p}',{p:esc(n.p)})}</h3><div class="out"><div class="mv">${n.gave.map(k=>cardHTML(k)).join('')}</div></div><div class="ar">⇅</div><div class="in"><h3>${t('You got')}</h3><div class="mv">${n.got.map((k,i)=>cardHTML(k,'',`style="--cb:${GOODS[k].bg};--i:${i}"`)).join('')}</div></div>`;
  document.body.appendChild(d);d.addEventListener('pointerdown',e=>{e.preventDefault();d.remove()});setTimeout(()=>d.remove(),2700);
}
let U={round:0,sel:[],arm:null,seen:null,q:0,tip:null};
const phone={
  render(S,api,el){
    if(S.v==='result'){
      document.querySelectorAll('.mkswap').forEach(x=>x.remove());
      U.round=0;
      el.innerHTML=`<div class="center"><h1>${S.won?t(S.how==='bell'?'You rang the bell!':'You had the biggest set!'):S.how==='bell'?t('{p} rang the bell',{p:esc(S.by)}):t('The market closed')}</h1>
        <div class="pill" style="font-size:22px">${S.gain?t('{n} this round',{n:signed(S.gain)}):t('No points this round')}</div>
        <p class="muted" style="margin:0;font-size:18px">${t('Score: {n}',{n:S.score})}</p>
        <div class="mkhand" style="width:100%">${S.hand.map(([,g])=>cardHTML(g)).join('')}</div>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.last?'See final scores':'Next round')}</button>`:`<p class="muted">${t('Eyes on the TV!')}</p>`}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'});setTimeout(()=>{if(n.isConnected)n.disabled=false},2500)};
      return;
    }
    const ids=S.hand.map(c=>c[0]);
    if(U.round!==S.round)U={round:S.round,sel:[],arm:null,seen:ids,q:U.q,tip:null,note:S.note?S.note.id:0};
    U.sel=U.sel.filter(i=>ids.includes(i));
    const fresh=ids.filter(i=>!U.seen.includes(i));U.seen=ids;
    if(S.note&&S.note.id!==U.note){U.note=S.note.id;U.arm=null;
      if(S.note.late)say(t('Too late! That swap is gone.'),1);
      else{const m=a=>a.map(k=>`<i style="--cb:${GOODS[k].bg}">${pic(k)}</i>`).join('');U.sel=[];U.tip={h:`${t('You gave')} ${m(S.note.gave)} ${t('and got')} ${m(S.note.got)}`,till:Date.now()+6500};showSwap(S.note);try{navigator.vibrate&&navigator.vibrate(60)}catch(e){}}}
    const live=S.v==='market',goodOf=i=>(S.hand.find(c=>c[0]===i)||[])[1];
    function say(h,bad){U.tip={h,bad,till:Date.now()+3500}}
    const q=()=>U.q=Math.max(U.q+1,Date.now());
    const mineOn=()=>S.mine&&S.mine.length===U.sel.length&&S.mine.every(i=>U.sel.includes(i));
    if(S.mine&&!U.dropped&&!U.sel.length)U.sel=S.mine.slice(); // reopened phone: pick up where it was
    if(!S.mine)U.dropped=false;
    const stall=id=>S.stalls.find(x=>x.id===id);
    const trade=id=>{api.send({a:'ask',to:id,c:U.sel.slice(),q:q()});U.arm=null;U.tip=null;U.dropped=false};
    function tapStall(id){const o=stall(id);if(!o||!live)return;
      if(o.mine){api.send({a:'unask',q:q()});return}
      if(!o.n){U.arm=null;say(t('{p} is not shouting a number yet.',{p:esc(o.name)}));return}
      if(U.sel.length===o.n){trade(id);return}
      U.arm=U.arm===id?null:id;U.tip=null}
    function setSel(s){U.sel=s;U.tip=null;
      if(S.mine&&!U.dropped){U.dropped=true;api.send({a:'stop',q:q()})}
      const o=U.arm&&stall(U.arm);if(o&&o.n&&s.length===o.n)trade(o.id)}
    function tapCard(i){
      if(!live)return;const g=goodOf(i);let s=U.sel;
      if(s.includes(i))s=s.filter(x=>x!==i);
      else{if(!GOODS[g].sp)s=s.filter(x=>GOODS[goodOf(x)].sp||goodOf(x)===g);s=[...s,i]} // specials go with anything
      setSel(s)}
    // "All 4": every matching card of the good being picked
    const allOf=()=>{const g=U.sel.map(goodOf).find(x=>!GOODS[x].sp);if(!g)return null;const a=S.hand.filter(c=>c[1]===g).map(c=>c[0]);return a.some(i=>!U.sel.includes(i))?{n:a.length+U.sel.filter(i=>GOODS[goodOf(i)].sp).length,ids:[...a,...U.sel.filter(i=>GOODS[goodOf(i)].sp)]}:null};
    function go(){if(!live){say(t('The market is not open yet. Wait for the timer.'),1);return}
      if(S.mine&&!U.dropped){U.dropped=true;U.sel=[];api.send({a:'stop',q:q()});return}
      if(U.sel.length){U.dropped=false;api.send({a:'offer',c:U.sel.slice(),q:q()})}
      else say(t('First tap the cards you want to trade, then shout.'),1)}
    // why the bell won't ring yet, in plain words
    const whyNot=()=>{const g=S.best?esc(L(GOODS[S.best].n)):'';if(!live)return t("The bell can't ring until the market opens.");
      if(S.n>=SET&&S.raccoon)return t('You have all 9 {g}, but the Raccoon (BAD card) blocks the bell. Trade it away!',{g});
      return[t('Not yet! You have {n} of 9 {g}. You need {m} more.',{n:S.n,g,m:SET-S.n}),S.hand.some(c=>c[1]==='pinata')?t('(Your Piñata counts as 1.)'):'',S.raccoon?t('You also need to trade away the Raccoon, the BAD card.'):''].filter(Boolean).join(' ')};
    function draw(){
      if(!el.isConnected)return;
      const n=U.sel.length,on=S.mine&&!U.dropped;
      if(U.arm&&!(stall(U.arm)||{}).n)U.arm=null;
      const o=U.arm&&stall(U.arm),fits=live&&n&&S.stalls.some(x=>x.n===n),wants=live&&S.stalls.find(x=>x.ask),wait=S.stalls.find(x=>x.mine),all=live&&allOf();
      const tip=U.tip&&U.tip.till>Date.now()?U.tip:null;
      const msg=wants?t(wants.n===1?'{p} wants to trade 1 card with you! Tap their name to trade.':'{p} wants to trade {n} cards with you! Tap their name to trade.',{p:esc(wants.name),n:wants.n})
        :tip?tip.h:o?t('Now pick {n} matching cards for {p}.',{n:o.n,p:esc(o.name)}):wait?t('Waiting for {p} to hit Trade too…',{p:esc(wait.name)}):S.full?t('You have a full set!'):fits?t('Green means you match. Tap to trade!'):S.raccoon&&!n?t('You have the BAD card! Slip the Raccoon into any trade.'):live?t('Tap matching cards, then shout how many.'):t('Market opens soon. Find your best set!');
      const why=U.why>Date.now();
      const row=x=>{const fit=live&&n&&x.n===n,st=x.ask?'wants to trade!':x.mine?'waiting…':fit?'Trade!':x.n?'trading {n}':live?'picking…':'…';
        return`<button data-st="${x.id}" class="${x.mine?'wait':fit||x.ask?'fit':''} ${x.ask?'wants':''} ${U.arm===x.id?'arm':''}" style="--pc:${x.color}"><span>${esc(x.name)}</span><small>${t(st,{n:x.n})}</small><b>${x.n||''}</b></button>`};
      el.innerHTML=`<div class="mkph"><div class="mkothers">${S.stalls.map(row).join('')}</div>
        <div class="mkmsg ${tip&&tip.bad&&!wants?'bad':''}" role="status"><span>${msg}</span></div>
        <div class="mkhand">${S.hand.map(([i,g])=>cardHTML(g,`${U.sel.includes(i)?'sel':''} ${fresh.includes(i)?'new':''}`,`data-c="${i}" aria-pressed="${U.sel.includes(i)}"`,'button')).join('')}</div>
        <div class="mkgorow">${all?`<button class="mkall" id="all">${t('All {n}',{n:all.n})}</button>`:''}<button class="pri mkgo ${on?'live':''}" id="go" ${live&&(n||on)?'':'aria-disabled="true"'}>${on?t('Shouting "{n}!" Tap to stop',{n:S.mine.length}):n?t('Shout "{n}!"',{n}):t('Pick matching cards')}</button></div>
        ${S.full&&live?`<button class="mkring" id="ring">${BELL}${t('RING THE BELL!')}</button>`:`<button class="mklock ${why?'why':''}" id="lock"><i style="width:${Math.min(100,S.n/SET*100)}%"></i>${BELL}<span>${why?whyNot():`${t('Bell locked')} · ${S.best?esc(L(GOODS[S.best].n)):''} ${Math.min(SET,S.n)}/${SET}`}</span></button>`}</div>`;
    }
    const act=e=>{const b=e.target.closest('button');if(!b||b.disabled||!el.contains(b))return;
      if(e.type==='click'&&e.detail!==0)return; // real taps were handled on pointerdown; this is keyboard use
      if(e.type==='pointerdown')e.preventDefault();
      if(b.dataset.st)tapStall(b.dataset.st);else if(b.dataset.c)tapCard(+b.dataset.c);else if(b.id==='ring'){b.disabled=true;api.sure({a:'ring'});return}else if(b.id==='all'){const a=allOf();if(a)setSel(a.ids)}else if(b.id==='go')go();else if(b.id==='lock')U.why=Date.now()+5000;else return;
      fresh.length=0;draw();clearTimeout(U.t);U.t=setTimeout(draw,Math.max(U.why||0,U.tip?U.tip.till:0)-Date.now()+60)};
    el.addEventListener('pointerdown',act);el.addEventListener('click',act);
    draw();
    if(U.tip)setTimeout(()=>{fresh.length=0;draw()},Math.max(50,U.tip.till-Date.now()+60));
  }
};

registerGame({id:'mercado',name:'Mercado Mayhem',tag:'Trade cards by shouting numbers. First to collect all 9 of one good rings the bell.',players:[3,8],art:ART,
  how:['Everyone gets 9 mixed market cards on their phone. There are <b>no turns</b>: everybody trades at the same time.','Tap <b>any number of matching cards</b>, press <b>Shout</b>, and yell your number out loud. Nobody sees which good it is!','Your phone lists everyone and how many cards they\'re trading. Same number as you? Tap their name. When you have <b>both hit Trade</b>, the cards swap.','Collect <b>all 9 of one good</b> and hit <b>Ring the bell</b> to win its price. Tap it too early and it tells you what you\'re still missing.','From round 2, two extra cards appear. The <b>Piñata is the WILD card</b>: it counts as any good, and can go into a trade with any cards (9 of a kind plus the Piñata scores double). The <b>Raccoon is the BAD card</b>: you can\'t win while you hold it, so slip it into a trade with any cards. Stuck with either when the bell rings: −20 each.'],
  howEs:['Cada quien recibe 9 cartas mezcladas del mercado en su teléfono. <b>No hay turnos</b>: todos cambian al mismo tiempo.','Toca <b>todas las cartas iguales que quieras</b>, presiona <b>Grita</b> y di tu número en voz alta. ¡Nadie ve qué producto es!','Tu teléfono muestra a todos y cuántas cartas cambia cada quien. ¿Tienen el mismo número? Toca su nombre. Cuando <b>los dos toquen Cambiar</b>, las cartas se intercambian.','Junta <b>las 9 cartas de un producto</b> y <b>toca la campana</b> para ganar su precio. Si la tocas antes de tiempo, te dice qué te falta.','Desde la ronda 2 aparecen dos cartas extra. La <b>Piñata es el COMODÍN</b>: vale por cualquier producto y se puede cambiar con cualquier carta (9 iguales más la Piñata valen el doble). El <b>Mapache es la carta MALA</b>: no puedes ganar mientras lo tengas, así que escóndelo en un cambio con cualquier carta. Si te quedas con alguna cuando suena la campana: −20 por cada una.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[4,'4 rounds'],[6,'6 rounds'],[8,'8 rounds']],def:4},
    {k:'time',label:'Market time',help:'When time runs out, nobody rings the bell. The biggest matching set scores half its price.',opts:[[2,'2 min'],[3,'3 min'],[5,'5 min']],def:3},
    {k:'sp',label:'Piñata and Raccoon',help:'Two extra cards. The Piñata is the wild card. The Raccoon is the bad card: you can\'t win until you trade it away.',opts:[['r2','From round 2'],['on','Every round'],['off','Never']],def:'r2'},
    {k:'speed',label:'Bot speed',opts:[['slow','Relaxed'],['mid','Normal'],['fast','Quick']],def:'mid'}],
  bot:()=>null, // the game runs its own bots in tick(), at market speed
  create,phone});
})();
