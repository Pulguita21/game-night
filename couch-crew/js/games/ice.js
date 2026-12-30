/* Last Call (id 'ice', was Thin Ice; Guy 2026-12-30: "change the theme to a bar ... death by revolver ... cards KQJ and A wild").
   A bluffing card game in a late-night bar, similar to Liar's Bar. Each round names the table card (Kings, Queens or Jacks).
   Players lay 1-3 cards face down and claim they're all that card. The next player plays on, or calls "Liar!".
   Whoever was wrong takes their turn with the revolver: six chambers, one bullet, and every empty click makes the next pull riskier.
   Own characters, names and art. Cards are drawn like the Game Night poker deck (K/Q/J portraits). Ace = wild. */
(()=>{
const RK={K:{en:'King',p:'Kings',es:'Rey',ps:'Reyes'},Q:{en:'Queen',p:'Queens',es:'Reina',ps:'Reinas'},J:{en:'Jack',p:'Jacks',es:'Jota',ps:'Jotas'},A:{en:'Ace',p:'Aces',es:'As',ps:'Ases'}};
const ONE=k=>LANG==='es'?RK[k].es:RK[k].en,MANY=k=>LANG==='es'?RK[k].ps:RK[k].p,NK=(k,n)=>(n===1?ONE(k):MANY(k));
const SUIT={s:'♠',h:'♥',d:'♦',c:'♣'};
// K/Q/J portraits copied from the Game Night poker deck (Poker Night) so every card game on the site matches
function gnFace(r,red){
  const robe=red?'#d8473a':'#2f4f8f',trim='#f2b31b',bg={K:'#fbeec5',Q:'#fde2ea',J:'#e2eefb'}[r],word={K:'KING',Q:'QUEEN',J:'JACK'}[r];
  const skin='#f7dcc2',hair={K:'#9aa0a6',Q:'#7a4a2a',J:'#b5742f'}[r];
  let head='',extra='';
  if(r==='K'){head=`<path d="M17 25 L19 11 L25 18 L30 8 L35 18 L41 11 L43 25 Z" fill="#f2b31b" stroke="#a87a00" stroke-width="1.2"/><circle cx="30" cy="16" r="2" fill="#d8473a"/><circle cx="22" cy="20" r="1.5" fill="#2f74d0"/><circle cx="38" cy="20" r="1.5" fill="#2f74d0"/>`;
    extra=`<path d="M22 37 Q30 50 38 37 Q36 44 30 46 Q24 44 22 37Z" fill="#e8e8ea" stroke="#9aa0a6"/><path d="M25 36 Q30 34 35 36" stroke="#9aa0a6" stroke-width="1.6" fill="none"/>`}
  if(r==='Q'){head=`<path d="M17 37 Q14 22 22 18 Q30 13 38 18 Q46 22 43 37 L43 47 L38 40 L22 40 L17 47Z" fill="${hair}"/><path d="M22 21 L26 15 L30 19 L34 15 L38 21 Z" fill="#f2b31b" stroke="#a87a00" stroke-width="1"/><circle cx="30" cy="17.5" r="1.6" fill="#d8473a"/>`;
    extra=`<path d="M27.5 37.5 Q30 39 32.5 37.5" stroke="#d8473a" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="24.5" cy="34" r="1.6" fill="#f3a9b5" opacity=".8"/><circle cx="35.5" cy="34" r="1.6" fill="#f3a9b5" opacity=".8"/>`}
  if(r==='J'){head=`<path d="M19 25 Q20 14 31 14 Q42 14 41 25 Z" fill="${robe}"/><rect x="18" y="23" width="25" height="4" rx="2" fill="${trim}"/><path d="M38 17 Q48 6 52 10 Q46 12 41 20Z" fill="#3aa676"/>`;
    extra=`<path d="M19 27 Q18 34 21 37 L21 27Z M41 27 Q42 34 39 37 L39 27Z" fill="${hair}"/><path d="M27 38 Q30 40 33 38" stroke="#7a4a2a" stroke-width="1.4" fill="none" stroke-linecap="round"/>`}
  return `<svg class="gnf" viewBox="0 0 60 80" aria-hidden="true"><rect x="2" y="2" width="56" height="76" rx="6" fill="${bg}" stroke="${robe}" stroke-width="1.5"/>
    <path d="M8 74 Q9 52 30 50 Q51 52 52 74 Z" fill="${robe}"/><path d="M30 50 L26 74 M30 50 L34 74" stroke="${trim}" stroke-width="2"/><path d="M14 60 Q30 66 46 60" stroke="${trim}" stroke-width="2.4" fill="none"/>
    ${r!=='Q'?`<path d="M20 26 Q19 32 21 36" stroke="${hair}" stroke-width="3" fill="none"/><path d="M40 26 Q41 32 39 36" stroke="${hair}" stroke-width="3" fill="none"/>`:''}
    ${r==='Q'?head:''}<ellipse cx="30" cy="31" rx="9.5" ry="11" fill="${skin}" stroke="#c99f7f" stroke-width=".8"/>
    <circle cx="26.5" cy="30" r="1.4" fill="#2a2a2a"/><circle cx="33.5" cy="30" r="1.4" fill="#2a2a2a"/>${extra}${r!=='Q'?head:''}
    <rect x="9" y="64" width="42" height="11" rx="3" fill="#fff" opacity=".92"/><text x="30" y="72.6" text-anchor="middle" font-family="Calibri,Carlito,sans-serif" font-weight="800" font-size="8.5" fill="${robe}" letter-spacing=".6">${word}</text></svg>`}
// c = 'Ks' etc. size in px (card width)
function card(c,size=64,cls=''){
  if(!c)return`<span class="lc-pc back ${cls}" style="font-size:${size/2.5}px"></span>`;
  const r=c[0],s=c[1],S=SUIT[s]+'︎',red=s==='h'||s==='d',k=`<b>${r}</b><i>${S}</i>`;
  const mid=r==='A'?`<span class="m">${S}</span><span class="wild">${t('WILD')}</span>`:gnFace(r,red);
  return`<span class="lc-pc ${red?'red':''} ${r==='A'?'ace':'face'} ${cls}" style="font-size:${size/2.5}px" role="img" aria-label="${ONE(r)}"><span class="k">${k}</span>${mid}<span class="k br">${k}</span></span>`;
}
// eight original bar regulars
const CAST=[['Cowboy','Vaquero','#b5742f','#f1c9a5'],['Bartender','Cantinero','#2b2b2b','#e0ac82'],['Grandma Rosa','Abuela Rosa','#8e5ba8','#f3d2b8'],['Magician','Mago','#3a2f7a','#c98e63'],
  ['Sailor','Marinero','#1f4f8f','#f0c3a0'],['Chef','Chef','#d8473a','#8d5a3b'],['Biker','Motociclista','#3a3a3a','#d9a27a'],['Professor','Profesor','#2f6f4f','#f5d5bd']];
const CNAME=i=>{const c=CAST[i%CAST.length];return LANG==='es'?c[1]:c[0]};
function person(i,size=64,ghost=false){
  const [en,,shirt,skin]=CAST[i%CAST.length];
  if(ghost)return`<svg class="lc-who ghost" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><path d="M14 58V30a18 18 0 0 1 36 0v28l-6-5-6 5-6-5-6 5-6-5z" fill="#eef3f7" stroke="#b9c6d0" stroke-width="2"/><circle cx="25" cy="30" r="4" fill="#3a4a56"/><circle cx="39" cy="30" r="4" fill="#3a4a56"/><ellipse cx="32" cy="42" rx="4" ry="5" fill="#3a4a56"/></svg>`;
  const hat={Cowboy:`<path d="M10 22c6 2 38 2 44 0-2 4-6 5-10 5H20c-4 0-8-1-10-5z" fill="#8a5a2b"/><path d="M20 23c0-9 4-13 12-13s12 4 12 13z" fill="#a8703a"/><path d="M20 20h24" stroke="#5a3a1a" stroke-width="2"/>`,
    Bartender:`<path d="M19 22c1-8 6-11 13-11s12 3 13 11c-4-3-9-4-13-4s-9 1-13 4z" fill="#1d1d1d"/>`,
    'Grandma Rosa':`<circle cx="32" cy="11" r="6" fill="#c9c9c9"/><path d="M18 25c0-9 6-13 14-13s14 4 14 13c-3-4-8-6-14-6s-11 2-14 6z" fill="#d6d6d6"/>`,
    Magician:`<rect x="21" y="2" width="22" height="18" rx="2" fill="#1d1d1d"/><rect x="21" y="15" width="22" height="3" fill="#d8473a"/><path d="M15 20h34" stroke="#1d1d1d" stroke-width="4" stroke-linecap="round"/>`,
    Sailor:`<path d="M19 19c2-6 7-8 13-8s11 2 13 8z" fill="#fff" stroke="#c9d3dd"/><rect x="18" y="18" width="28" height="4" rx="2" fill="#1f4f8f"/>`,
    Chef:`<path d="M20 20v-6a6 6 0 0 1 4-11 8 8 0 0 1 16 0 6 6 0 0 1 4 11v6z" fill="#fff" stroke="#d6dde3"/>`,
    Biker:`<path d="M18 22c0-8 6-12 14-12s14 4 14 12z" fill="#d8473a"/><circle cx="24" cy="16" r="1.4" fill="#fff"/><circle cx="34" cy="14" r="1.4" fill="#fff"/><circle cx="40" cy="18" r="1.4" fill="#fff"/>`,
    Professor:`<path d="M19 26c-2-4 0-6 2-6M45 26c2-4 0-6-2-6" stroke="#9aa0a6" stroke-width="3" fill="none" stroke-linecap="round"/>`}[en]||'';
  const face={Cowboy:`<path d="M25 37c3-2 11-2 14 0-3 3-11 3-14 0z" fill="#6b4423"/>`,
    Bartender:`<path d="M27 47l5 3 5-3-5-2z" fill="#d8473a"/><path d="M28 39q4 2 8 0" stroke="#5a3a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    'Grandma Rosa':`<circle cx="26" cy="31" r="4.4" fill="none" stroke="#7a5a3a" stroke-width="1.4"/><circle cx="38" cy="31" r="4.4" fill="none" stroke="#7a5a3a" stroke-width="1.4"/><path d="M30.4 31h3.2" stroke="#7a5a3a" stroke-width="1.4"/><path d="M28 39q4 2 8 0" stroke="#b0434b" stroke-width="1.8" fill="none" stroke-linecap="round"/>`,
    Magician:`<path d="M24 38q4-3 8 0q4-3 8 0" stroke="#1d1d1d" stroke-width="2" fill="none" stroke-linecap="round"/>`,
    Sailor:`<path d="M20 34c0 10 6 15 12 15s12-5 12-15c-3 4-7 5-12 5s-9-1-12-5z" fill="#e2e2e2"/><path d="M29 40q3 1.5 6 0" stroke="#5a3a2a" stroke-width="1.4" fill="none"/>`,
    Chef:`<path d="M24 37c3-1 6 0 8 1 2-1 5-2 8-1-2 3-6 3-8 2-2 1-6 1-8-2z" fill="#2a1a10"/>`,
    Biker:`<rect x="20" y="28" width="11" height="6" rx="2" fill="#111"/><rect x="33" y="28" width="11" height="6" rx="2" fill="#111"/><path d="M31 31h2" stroke="#111" stroke-width="2"/><path d="M27 40q5 2 10 0" stroke="#5a3a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>`,
    Professor:`<rect x="21" y="28" width="9" height="7" rx="2" fill="none" stroke="#333" stroke-width="1.4"/><rect x="34" y="28" width="9" height="7" rx="2" fill="none" stroke="#333" stroke-width="1.4"/><path d="M30 31h4" stroke="#333" stroke-width="1.4"/><path d="M25 38c3-2 11-2 14 0-3 2-11 2-14 0z" fill="#9aa0a6"/>`}[en]||'';
  const eyes=en==='Grandma Rosa'||en==='Biker'||en==='Professor'?'':`<circle cx="26" cy="31" r="2" fill="#222"/><circle cx="38" cy="31" r="2" fill="#222"/>`;
  return`<svg class="lc-who" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><path d="M8 64c0-13 10-18 24-18s24 5 24 18z" fill="${shirt}"/><circle cx="32" cy="32" r="14" fill="${skin}"/>${eyes}${face}${hat}</svg>`;
}
// revolver drawn side-on, and its cylinder seen from the front (spins while you wait)
const GUN=`<svg class="lc-gun" viewBox="0 0 220 120" aria-hidden="true"><path d="M60 30h120l8 8v14H60z" fill="#5f6b75"/><path d="M60 34h124" stroke="#8a97a2" stroke-width="3"/><rect x="176" y="24" width="8" height="8" fill="#5f6b75"/>
  <path d="M40 30h28v32H40z" fill="#4a545c"/><rect x="44" y="36" width="20" height="20" rx="4" fill="#6f7c86"/><path d="M48 36v20M56 36v20" stroke="#4a545c" stroke-width="2"/>
  <path d="M36 28l-10-8 6-4 12 10z" fill="#3a4248"/><path d="M40 60c-6 10-10 30-6 52h26c-4-18 0-34 8-46z" fill="#7a4a2a"/><path d="M44 72c-2 10-2 22 0 32M52 70c-2 10-2 24 0 34" stroke="#5a3418" stroke-width="2"/>
  <path d="M62 62c0 14 6 18 14 18" stroke="#3a4248" stroke-width="5" fill="none"/><path d="M68 62c2 6 4 10 2 14" stroke="#3a4248" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const cyl=(used,live)=>`<svg class="lc-cyl" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#6f7c86" stroke="#3a4248" stroke-width="4"/><circle cx="50" cy="50" r="9" fill="#3a4248"/>
  ${Array.from({length:6},(_,i)=>{const a=(i*60-90)*Math.PI/180,x=50+28*Math.cos(a),y=50+28*Math.sin(a);return`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="11" fill="${i<used?'#2a2f33':'#1a1d20'}" stroke="#a9b4bd" stroke-width="2"/>${live&&i===used?`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5" fill="#c9a227"/>`:''}`}).join('')}</svg>`;
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="0" y="58" width="120" height="32" rx="6" fill="#6b3f22"/><rect x="0" y="58" width="120" height="6" fill="#8a5530"/>
  <g transform="translate(14 14) rotate(-10)"><rect width="26" height="36" rx="3" fill="#fff" stroke="#2f4f8f" stroke-width="2"/><text x="13" y="24" text-anchor="middle" font-weight="800" font-size="16" fill="#2f4f8f">K</text></g>
  <g transform="translate(40 8) rotate(6)"><rect width="26" height="36" rx="3" fill="#fff" stroke="#d8473a" stroke-width="2"/><text x="13" y="24" text-anchor="middle" font-weight="800" font-size="16" fill="#d8473a">A</text></g>
  <g transform="translate(58 36) scale(.28)">${GUN.replace('class="lc-gun" ','')}</g></svg>`;

const css=document.createElement('style');css.textContent=`
.g-ice{--g:#c9822b;--g-soft:#f6e3c6}
.lc-bar{width:100%;border-radius:24px;padding:18px;background:radial-gradient(ellipse at 50% 0%,#5a3a22 0%,#2b1a10 60%,#1d120b 100%);color:#f6e9d8;box-shadow:inset 0 0 0 3px #7a5232;display:grid;gap:14px;justify-items:center;position:relative}
.lc-table{display:flex;align-items:center;justify-content:center;gap:28px;flex-wrap:wrap;width:min(100%,1040px);background:radial-gradient(ellipse,#2f6b45,#1d4a2f);border:10px solid #6b3f22;border-radius:120px;padding:14px 34px;box-shadow:0 10px 0 #3a2414,inset 0 0 30px #0006}
.lc-tc{text-align:center;display:grid;justify-items:center;gap:4px}
.lc-tc small{font:800 14px var(--f-ui,inherit);letter-spacing:.12em;text-transform:uppercase;color:#f2d38a}
.lc-tc>b{font:700 30px var(--f-fun);color:#fff}
.lc-mid{text-align:center;min-width:280px;display:grid;justify-items:center;gap:8px}
.lc-pile{display:flex;gap:8px;justify-content:center;min-height:40px}
.lc-claim{font:700 26px var(--f-fun);color:#fff}
.lc-deck{display:flex;gap:14px;flex-wrap:wrap;justify-content:center;align-items:center;font-weight:700;color:#e8d5bd;font-size:16px}
.lc-deck span{display:inline-flex;align-items:center;gap:6px;background:#0004;border-radius:999px;padding:3px 12px}.lc-deck span.on{background:#c9822b;color:#fff}
.lc-pc{position:relative;width:2.5em;height:3.5em;border-radius:.28em;background:#fff;color:#1f2a28;box-shadow:0 .08em .25em rgba(0,0,0,.45);flex:none;font-family:var(--f-fun);line-height:1;display:inline-block;vertical-align:middle;overflow:hidden}
.lc-pc.red{color:#d8473a}
.lc-pc .k{position:absolute;left:.12em;top:.1em;display:flex;flex-direction:column;align-items:center;font-weight:800;line-height:.95;z-index:1}
.lc-pc .k b{font-size:.62em;letter-spacing:-.04em}.lc-pc .k i{font-style:normal;font-size:.44em}
.lc-pc .k.br{left:auto;top:auto;right:.12em;bottom:.1em;transform:rotate(180deg)}
.lc-pc .m{position:absolute;inset:0;display:grid;place-items:center;font-size:1.45em;padding-bottom:.25em}
.lc-pc .wild{position:absolute;left:.3em;right:.3em;bottom:.45em;background:#f2b31b;color:#3a2600;border-radius:.12em;font:800 .32em/1.5 var(--f-ui,sans-serif);text-align:center;letter-spacing:.08em}
.lc-pc .gnf{position:absolute;left:.5em;top:.3em;width:calc(100% - 1em);height:calc(100% - .6em)}
.lc-pc.back{background:repeating-linear-gradient(45deg,#7a1f24 0 .18em,#9c2a30 .18em .36em);border:.12em solid #f6e9d8}
.lc-pc.good{box-shadow:0 0 0 .12em #3aa676,0 .1em .4em #000a}.lc-pc.bad{box-shadow:0 0 0 .12em #ff4d4d,0 .1em .4em #000a}
.lc-pc.flip{animation:lcflip .5s ease-out}
@keyframes lcflip{0%{transform:rotateY(90deg) scale(1.15)}100%{transform:none}}
.lc-seats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px;width:100%;padding-top:14px}
.lc-seat{position:relative;background:linear-gradient(#3a2516,#2a1a0f);border:3px solid #6b4a30;border-radius:18px;padding:12px 10px 10px;display:grid;justify-items:center;gap:4px;text-align:center}
.lc-seat.turn{border-color:#f2b31b;box-shadow:0 0 0 4px #f2b31b55,0 0 24px #f2b31b55}
.lc-seat.out{opacity:.55}
.lc-seat.hot{border-color:#ff4d4d;box-shadow:0 0 0 4px #ff4d4d55}
.lc-seat .lc-who{width:62px;height:62px}
.lc-seat b{font-size:19px;color:#fff;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lc-seat small{font-size:14px;color:#d9c4a8;font-weight:700}
.lc-ch{display:flex;gap:4px}.lc-ch span{width:13px;height:13px;border-radius:50%;background:#c9a227;box-shadow:inset 0 0 0 2px #7a5a10}.lc-ch span.x{background:#3a2a1a;box-shadow:inset 0 0 0 2px #5a4a3a}
.lc-hb{position:absolute;top:-14px;left:50%;transform:translateX(-50%);background:#7a1f24;color:#fff;border-radius:999px;padding:2px 10px;display:flex;align-items:baseline;gap:4px;font-weight:700;font-size:13px;white-space:nowrap}
.lc-hb b{font-size:18px}
.lc-seat.dead .lc-who{animation:lcghost 1.6s ease-out both}
@keyframes lcghost{0%{transform:translateY(10px);opacity:0}100%{transform:none;opacity:1}}
.lc-seat.fell{animation:lctip .7s ease-in both}
@keyframes lctip{0%{transform:none}30%{transform:translateX(-8px) rotate(-3deg)}100%{transform:rotate(8deg) translateY(6px);opacity:.6}}
.lc-say{font:700 clamp(26px,3vw,48px)/1.15 var(--f-fun);text-align:center;color:#fff;margin:0}
.lc-say em{font-style:normal;color:#f2b31b}
.lc-liar{position:fixed;inset:0;z-index:60;display:grid;place-items:center;pointer-events:none;background:radial-gradient(circle,#7a0d12cc,#1a0305ee);animation:lcfade .3s both}
.lc-liar div{text-align:center;color:#fff}
.lc-liar b{display:block;font:900 clamp(90px,16vw,260px)/1 var(--f-fun);color:#ff3b3b;text-shadow:0 0 30px #000,0 8px 0 #4a0004;letter-spacing:.04em;animation:lcslam .55s cubic-bezier(.2,1.6,.4,1) both}
.lc-liar span{display:block;font:700 clamp(26px,3vw,48px) var(--f-fun);margin-top:10px;animation:lcfade .4s .35s both}
@keyframes lcslam{0%{transform:scale(4) rotate(-12deg);opacity:0}100%{transform:scale(1) rotate(-4deg);opacity:1}}
@keyframes lcfade{from{opacity:0}to{opacity:1}}
.lc-shake{animation:lcshake .45s}
@keyframes lcshake{0%,100%{transform:none}20%{transform:translate(-12px,6px)}40%{transform:translate(10px,-8px)}60%{transform:translate(-8px,4px)}80%{transform:translate(6px,-2px)}}
.lc-gunbox{display:grid;grid-template-columns:auto auto;align-items:center;justify-content:center;gap:28px;background:#0007;border-radius:24px;padding:16px 30px;width:min(100%,1040px)}
.lc-gun{width:min(34vw,360px);height:auto;filter:drop-shadow(0 8px 0 #0008)}
.lc-cyl{width:min(16vw,170px);height:auto}
.lc-cyl.spin{animation:lcspin 1.1s linear infinite}.lc-cyl.slow{animation:lcspin 2.6s cubic-bezier(.1,.7,.3,1) 1 both}
@keyframes lcspin{to{transform:rotate(360deg)}}
.lc-odds{font:800 22px var(--f-ui,inherit);color:#f2b31b;text-align:center}
.lc-beat{animation:lcbeat .9s ease-in-out infinite}
@keyframes lcbeat{0%,100%{transform:scale(1)}15%{transform:scale(1.06)}30%{transform:scale(1)}45%{transform:scale(1.04)}}
.lc-bang{position:fixed;inset:0;z-index:60;pointer-events:none;display:grid;place-items:center;animation:lcflash 1.4s ease-out both}
.lc-bang b{font:900 clamp(110px,18vw,300px)/1 var(--f-fun);color:#ff3b3b;text-shadow:0 0 40px #fff,0 10px 0 #4a0004;animation:lcslam .4s cubic-bezier(.2,1.6,.4,1) both}
@keyframes lcflash{0%{background:#fff}12%{background:#fffc}100%{background:#0000}}
.lc-click{font:900 clamp(60px,8vw,130px)/1 var(--f-fun);color:#cfd8dc;letter-spacing:.06em;animation:lcfade .3s both}
/* phone */
.lc-top{display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:linear-gradient(#3a2516,#24160d);color:#f6e9d8}
.lc-top .lc-who{width:46px;height:46px;flex:none}
.lc-top .lc-pc{font-size:17px}
.lc-hand{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;padding:6px 0 2px}
.lc-hand button{padding:0;border:0;background:none;min-height:0;border-radius:8px;transition:transform .15s}
.lc-hand button .lc-pc{font-size:27px}
.lc-hand button.sel{transform:translateY(-12px)}.lc-hand button.sel .lc-pc{box-shadow:0 0 0 .1em #f2b31b,0 .1em .4em #000a}
.lc-secret{background:#24160d;border-radius:16px;padding:10px 10px 12px;color:#f6e9d8;position:relative}
.lc-secret>small{display:block;text-align:center;font-weight:700;color:#d9c4a8}
.lc-liarbtn{width:100%;min-height:64px;border-radius:16px;border:0;background:#c62828;color:#fff;font:900 26px var(--f-fun);letter-spacing:.04em;box-shadow:0 5px 0 #7a1414}
.lc-pull{width:100%;min-height:72px;border-radius:18px;border:0;background:#2b2b2b;color:#fff;font:800 24px var(--f-fun);box-shadow:0 5px 0 #000}
.lc-ph-gun{display:grid;justify-items:center;gap:8px;text-align:center}
.lc-ph-gun .lc-cyl{width:150px}
`;document.head.appendChild(css);

function create(ctx,roster,set){
  const G={phase:'play',round:0,hand:{},out:{},order:roster.slice(),cur:0,last:null,pile:0,plays:0,who:{},gun:{},autoAt:0,outAt:{},res:null};
  roster.forEach((id,i)=>{G.who[id]=i;G.gun[id]={b:Math.floor(Math.random()*6),n:0}});
  const P=ctx.P,on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?',isBot=id=>P(id)&&P(id).bot;
  const alive=()=>G.order.filter(id=>!G.out[id]);
  const curId=()=>G.order[G.cur];
  const left=id=>6-G.gun[id].n; // chambers still to come; the chance the next pull fires is 1 in left
  function deal(starter){
    G.round++;G.phase='play';G.last=null;G.pile=0;G.plays=0;G.res=null;G.forced=false;G.played={};
    // a fixed, known deck like the bar game: 6 Kings, 6 Queens, 6 Jacks + 2 wild Aces (bigger for 5-6 players)
    const a=alive(),big=a.length>4;
    G.deckCount=big?{K:9,Q:9,J:9,A:3}:{K:6,Q:6,J:6,A:2};
    const deck=[];let si=0;Object.entries(G.deckCount).forEach(([k,n])=>{for(let i=0;i<n;i++)deck.push(k+'shdc'[si++%4])});
    const d=shuffle(deck);a.forEach((id,i)=>G.hand[id]=d.slice(i*5,i*5+5).sort((x,y)=>'KQJA'.indexOf(x[0])-'KQJA'.indexOf(y[0])));
    G.table=pick(['K','Q','J']);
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
  // stages: 0 LIAR! slam, 1 cards flip one by one, 2 loser picks up the revolver (waits for their phone), 3 hammer back, 4 bang or click
  function call(id){
    const L=G.last;const lie=L.cards.some(c=>c[0]!==G.table&&c[0]!=='A');
    const loser=lie?L.by:id;
    G.res={by:id,lie,loser,stage:0,flip:0,cards:L.cards,bidder:L.by,at:Date.now()+2300,hb:0};
    G.phase='reveal';ctx.stop();SND.slam();ctx.draw();ctx.push();
  }
  function pull(){
    const R=G.res;if(!R||R.stage!==2)return;
    R.stage=3;R.at=Date.now()+2200;SND.cock();ctx.draw();ctx.push();
  }
  function fire(){
    const R=G.res,g=G.gun[R.loser];
    R.left=left(R.loser);R.dead=g.n===g.b;
    if(R.dead){G.out[R.loser]=true;G.outAt[R.loser]=Date.now();SND.bang()}else{g.n++;SND.click()}
    R.stage=4;R.shown=Date.now();ctx.draw();ctx.push();
  }
  function step(){
    const R=G.res;if(!R)return;const now=Date.now();
    if((R.stage===2||R.stage===3)&&now>=R.hb){R.hb=now+(R.stage===3?520:900);SND.heart()}
    if(now<R.at)return;
    if(R.stage===0){R.stage=1;R.flip=1;R.at=now+900;SND.pop()}
    else if(R.stage===1){if(R.flip<R.cards.length){R.flip++;R.at=now+900;SND.pop()}else if(!R.verdict){R.verdict=true;R.at=now+2600;R.lie?SND.buzz():SND.ding()}
      else{R.stage=2;R.left=left(R.loser);R.at=now+(isBot(R.loser)?3500:!on(R.loser)?4000:12000);SND.whoosh()}}
    else if(R.stage===2){pull();return}
    else if(R.stage===3){fire();return}
    else return;
    ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='reveal'||G.res.stage<4)return;
    const a=alive();
    if(a.length<=1){
      const rest=G.order.filter(id=>id!==a[0]).sort((x,y)=>(G.outAt[y]||0)-(G.outAt[x]||0));
      ctx.over({title:'{p} is the last one standing!',v:{p:name(a[0])},sub:'Last call: they close the bar',rows:[a[0],...rest].map((id,i)=>({id,score:i===0?'Winner':'#'+(i+1),win:i===0}))});return}
    deal(G.out[G.res.loser]?null:G.res.loser);ctx.draw();ctx.push();
  }
  function auto(){
    const id=curId();
    if(G.forced||(G.last&&!G.hand[id].length)){call(id);return}
    const h=G.hand[id];let i=h.findIndex(c=>c[0]===G.table||c[0]==='A');if(i<0)i=0;play(id,[i]);
  }
  const chambers=id=>`<div class="lc-ch" title="${t('Revolver: {n} chambers left',{n:left(id)})}">${Array.from({length:6},(_,j)=>`<span class="${j<G.gun[id].n?'x':''}"></span>`).join('')}</div>`;
  const seats=()=>{const R=G.res;return`<div class="lc-seats">${G.order.map(id=>{
    const showDead=G.out[id]&&!(R&&R.loser===id&&R.stage<4);const hot=R&&R.loser===id&&R.stage>=2&&R.stage<4;const hn=G.hand[id]?G.hand[id].length:0,pd=G.played&&G.played[id]||0;
    return`<div class="lc-seat ${G.phase==='play'&&id===curId()?'turn':''} ${showDead?'out':''} ${hot?'hot':''} ${R&&R.loser===id&&R.stage===4&&R.dead?'dead':''}">${showDead?'':`<div class="lc-hb"><b>${hn}</b>${t(hn===1?'card':'cards')}</div>`}
      ${person(G.who[id],62,showDead||(R&&R.loser===id&&R.stage===4&&R.dead))}<b>${esc(name(id))}${P(id)&&!P(id).connected?` <em style="font-size:13px;opacity:.7">(${t('away')})</em>`:''}</b>
      <small>${showDead?t('Out of the game'):pd?t('Put down {n} this round',{n:pd}):esc(CNAME(G.who[id]))}</small>${showDead?'':chambers(id)}</div>`}).join('')}</div>`};
  const tableHTML=(mid)=>{const K=G.table;return`<div class="lc-table">
      <div class="lc-tc"><small>${t('Table card')}</small>${card(K+'s',96)}<b>${MANY(K)}</b></div>
      <div class="lc-mid">${mid}</div></div>`};
  const deckRow=()=>`<div class="lc-deck"><b>${t('In the deck')}:</b>${['K','Q','J','A'].map(k=>`<span class="${k===G.table?'on':''}">${G.deckCount[k]} ${esc(NK(k,G.deckCount[k]))}${k==='A'?' ('+t('wild')+')':''}</span>`).join('')}<small>${t('{n} cards each',{n:5})}</small></div>`;
  return{
    start(){deal(pick(roster))},
    destroy(){},
    render(){
      const K=G.table,R=G.res;
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {n}',{n:G.round})}</span><span class="sp"></span>${G.phase==='play'?ctx.clock():''}${G.phase==='reveal'&&R.stage===4?`<button class="pri bigbtn" id="next">${t(alive().length<=1?'See the winner':'Next round')}</button>`:''}</div>`;
      if(G.phase==='play'){const c=curId();
        const mid=G.last?`<div class="lc-pile">${G.last.cards.map(()=>card(null,58)).join('')}</div><div class="lc-claim">${t('{p} says: {n} {k}',{p:esc(name(G.last.by)),n:G.last.cards.length,k:NK(K,G.last.cards.length)})}</div><small style="color:#d9c4a8;font-weight:700">${t(G.pile===1?'Pile: 1 card':'Pile: {n} cards',{n:G.pile})}</small>`:`<div class="lc-claim" style="opacity:.75">${t('Nothing played yet')}</div>`;
        return`${head}<div class="lc-bar">${tableHTML(mid)}${deckRow()}
          <h1 class="lc-say">${t(G.forced?'{p} has no cards left to play… must call “Liar!”':G.last?'{p}: play cards, or call “Liar!” on {q}':'{p}: play 1 to 3 cards',{p:`<em>${esc(name(c))}</em>`,q:G.last?esc(name(G.last.by)):''})}</h1>
          ${seats()}</div>`}
      // reveal
      const fl=R.stage>=2?R.cards.length:R.flip;
      const pile=`<div class="lc-pile">${R.cards.map((c,i)=>i<fl?card(c,70,(c[0]===K||c[0]==='A'?'good':'bad')+(R.stage===1&&i===fl-1?' flip':'')):card(null,70)).join('')}</div>`;
      const verdict=R.stage>1||R.verdict?`<div class="lc-claim" style="color:${R.lie?'#ff6b6b':'#7ee08a'}">${t(R.lie?'{p} was LYING!':'{p} told the truth!',{p:esc(name(R.bidder))})}</div>`:`<div class="lc-claim">${t('{p} said {n} {k}…',{p:esc(name(R.bidder)),n:R.cards.length,k:NK(K,R.cards.length)})}</div>`;
      let body='';
      if(R.stage<=1)body=tableHTML(pile+verdict)+`<h1 class="lc-say">${t('{c} called {p} a liar!',{c:`<em>${esc(name(R.by))}</em>`,p:esc(name(R.bidder))})}</h1>`;
      else{
        const L=R.stage===4?R.left:left(R.loser);
        const gunbox=`<div class="lc-gunbox ${R.stage===3?'lc-beat':''}">${GUN}<div style="display:grid;justify-items:center;gap:8px">${R.stage===4&&!R.dead?`<div class="lc-click">*${t('click')}*</div>`:cyl(G.gun[R.loser].n-(R.stage===4&&!R.dead?1:0),false).replace('class="lc-cyl"',`class="lc-cyl ${R.stage===2?'spin':R.stage===3?'slow':''}"`)}<div class="lc-odds">${t('{n} chambers left · 1 in {n}',{n:L})}</div></div></div>`;
        const say=R.stage===2?t('{p} picks up the revolver… one bullet, six chambers.',{p:`<em>${esc(name(R.loser))}</em>`})+`<br><span style="font-size:.6em;opacity:.85">${t(isBot(R.loser)||!on(R.loser)?'Pulling the trigger…':'Waiting for {p} to pull the trigger on their phone',{p:esc(name(R.loser))})}</span>`
          :R.stage===3?t('{p} pulls the trigger…',{p:`<em>${esc(name(R.loser))}</em>`})
          :R.dead?`<span style="color:#ff6b6b">${t('BANG! {p} is out!',{p:esc(name(R.loser))})}</span>`:`<span style="color:#7ee08a">${t('Click… {p} survives!',{p:esc(name(R.loser))})}</span><br><span style="font-size:.6em;opacity:.85">${t('Next time is riskier: 1 in {n}',{n:Math.max(1,left(R.loser))})}</span>`;
        body=`<div class="lc-pile" style="margin-top:-4px">${R.cards.map(c=>card(c,46,c[0]===K||c[0]==='A'?'good':'bad')).join('')}</div>${gunbox}<h1 class="lc-say">${say}</h1>`;
      }
      const big=R.stage===0?`<div class="lc-liar"><div><b>${t('LIAR!')}</b><span>${t('{c} calls out {p}!',{c:esc(name(R.by)),p:esc(name(R.bidder))})}</span></div></div>`
        :R.stage===4&&R.dead&&Date.now()-R.shown<1500?`<div class="lc-bang"><b>${t('BANG!')}</b></div>`:'';
      return`${head}<div class="lc-bar ${R.stage===0||(R.stage===4&&R.dead&&Date.now()-R.shown<1500)?'lc-shake':''}">${body}${seats()}${deckRow()}</div>${big}`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}},
    timeout(){if(G.phase==='play')auto()},
    tick(){
      if(G.phase==='play'&&!on(curId())){if(!G.autoAt)G.autoAt=Date.now()+4000;else if(Date.now()>G.autoAt){G.autoAt=0;auto()}}
      if(G.phase==='reveal'){step();const R=G.res;if(R.stage===4&&R.dead&&!R.cleared&&Date.now()-R.shown>=1500){R.cleared=true;ctx.draw()}}
    },
    msg(p,d){
      const me=p.id;
      if(G.phase==='play'&&curId()===me&&d.r===G.plays){
        if(d.a==='call'&&G.last&&G.last.by!==me)call(me);
        else if(d.a==='play'&&!G.forced&&Array.isArray(d.idx)){const h=G.hand[me];const idx=[...new Set(d.idx.map(x=>x|0))].filter(i=>i>=0&&i<h.length);if(idx.length>=1&&idx.length<=3)play(me,idx)}
      }else if(d.a==='pull'&&G.phase==='reveal'&&G.res.stage===2&&G.res.loser===me)pull();
      else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id;
      const base={hand:G.hand[me]||[],table:G.table,deck:G.deckCount,gl:left(me),used:G.gun[me].n,seat:G.who[me],round:G.round};
      if(G.out[me]&&!(G.phase==='reveal'&&G.res.loser===me))return{...base,v:'out',k:'out',timed:false};
      if(G.phase==='play'){const my=curId()===me;
        return{...base,v:'play',k:G.round+':'+G.plays+(my?'me':''),my,r:G.plays,forced:my&&G.forced,last:G.last?{by:name(G.last.by),n:G.last.cards.length,mine:G.last.by===me}:null,who:name(curId())}}
      const R=G.res;
      return{...base,v:'rev',k:G.round+':'+R.stage+(R.verdict?'v':''),timed:false,stage:R.stage,lie:R.lie,loser:R.loser===me,caller:name(R.by),bidder:name(R.bidder),loserName:name(R.loser),verdict:!!R.verdict||R.stage>1,dead:!!R.dead,odds:R.stage===4?R.left:left(R.loser)};
    }
  };
}

const phone={
  render(S,api,el){
    const K=S.table;
    const top=`<div class="lc-top">${person(S.seat,46)}<div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:700;opacity:.85">${t("You're the {c}",{c:esc(CNAME(S.seat))})}</div>
      <div class="fun" style="font-size:19px">${t('Table card')}: ${MANY(K)}</div><div style="font-size:12px;font-weight:700;opacity:.85">${t('In the deck')}: ${['K','Q','J','A'].map(k=>`${S.deck[k]} ${esc(NK(k,S.deck[k]))}`).join(' · ')}</div>
      <div class="lc-ch" style="margin-top:4px;align-items:center">${Array.from({length:6},(_,j)=>`<span class="${j<S.used?'x':''}"></span>`).join('')}<small style="margin-left:6px;font-weight:700">${t('1 in {n}',{n:S.gl})}</small></div></div>${card(K+'h',40)}</div>`;
    const handH=sel=>`<div class="lc-secret secret"><span class="cover">${t('Tap to peek')}</span><small>${t('Your hand ({n}) · Aces are wild',{n:S.hand.length})}</small><div class="lc-hand">${S.hand.map((c,i)=>`<button class="${sel&&sel.has(i)?'sel':''}" data-i="${i}" aria-label="${ONE(c[0])}">${card(c,68)}</button>`).join('')||`<small>${t('No cards left')}</small>`}</div></div>`;
    if(S.v==='play'){
      if(!S.my){el.innerHTML=`${top}${handH()}<div class="center"><h1 style="font-size:26px">${t("{p}'s turn",{p:esc(S.who)})}</h1>${S.last?`<p class="muted" style="font-size:17px">${t(S.last.mine?'You played {n} {k}.':'{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:NK(K,S.last.n)})}</p>`:''}</div>`;phone._hid(el,api);return}
      if(S.forced){el.innerHTML=`${top}<div class="center"><h1>${t("You're out of cards to play")}</h1><p class="muted" style="font-size:18px">${t('{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:NK(K,S.last.n)})} ${t('You must check them.')}</p><button class="lc-liarbtn" id="call">${t('LIAR!')}</button></div>`;
        el.querySelector('#call').onclick=e=>{e.target.disabled=true;api.sure({a:'call',r:S.r})};return}
      const sel=new Set();
      const draw=()=>{
        el.innerHTML=`${top}<h1 style="font-size:26px;margin:4px 0">${t('Your turn!')}</h1>${S.last&&!S.last.mine?`<div class="card" style="padding:10px 14px"><b>${t('{p} played {n} {k}.',{p:esc(S.last.by),n:S.last.n,k:NK(K,S.last.n)})}</b> ${t('Believe them?')}</div><button class="lc-liarbtn" id="call">${t('LIAR!')}</button>`:''}
          ${handH(sel)}<p class="muted" style="margin:0;text-align:center">${t("Tap 1 to 3 cards. You'll say they're all {k}.",{k:MANY(K)})}</p>
          <button class="pri wide" id="play" ${sel.size?'':'disabled'}>${sel.size?t('Play {n} as {k}',{n:sel.size,k:NK(K,sel.size)}):t('Pick cards to play')}</button>`;
        el.querySelectorAll('[data-i]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();const i=+b.dataset.i;if(sel.has(i))sel.delete(i);else if(sel.size<3)sel.add(i);draw()});
        el.querySelector('#play').onclick=()=>{if(!sel.size)return;el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'play',idx:[...sel],r:S.r})};
        const c=el.querySelector('#call');if(c)c.onclick=()=>{el.querySelectorAll('button').forEach(b=>b.disabled=true);api.sure({a:'call',r:S.r})};
      };
      draw();
    }else if(S.v==='rev'){
      let body='';
      if(S.stage<2)body=`<h1>${S.verdict?t(S.lie?'{p} was LYING!':'{p} told the truth!',{p:esc(S.bidder)}):t('{c} called {p} a liar!',{c:esc(S.caller),p:esc(S.bidder)})}</h1><p class="muted">${t('Look at the TV!')}</p>`;
      else if(S.loser&&S.stage===2)body=`<div class="lc-ph-gun">${cyl(S.used,false).replace('class="lc-cyl"','class="lc-cyl spin"')}<h1 style="margin:0">${t('Your turn with the revolver.')}</h1><p class="muted" style="margin:0;font-size:17px">${t('{n} chambers left. 1 in {n} it fires.',{n:S.odds})}</p><button class="lc-pull" id="pull">🔫 ${t('Pull the trigger')}</button></div>`;
      else if(S.stage<4)body=`<div class="lc-ph-gun">${cyl(S.used,false).replace('class="lc-cyl"','class="lc-cyl spin"')}<h1 style="margin:0">${t(S.loser?'Here goes…':'{p} has the revolver…',{p:esc(S.loserName)})}</h1><p class="muted" style="margin:0">${t('1 in {n}',{n:S.odds})}</p></div>`;
      else body=`<h1>${S.loser?(S.dead?t('BANG! You\'re out.'):t('Click! You survive.')):(S.dead?t('BANG! {p} is out!',{p:esc(S.loserName)}):t('Click… {p} survives!',{p:esc(S.loserName)}))}</h1>${S.me.vip?`<button class="pri wide" id="nx">${t('Next round')}</button>`:`<p class="muted">${t('Look at the TV!')}</p>`}`;
      el.innerHTML=`${top}<div class="center">${body}</div>`;
      const pl=el.querySelector('#pull');if(pl)pl.onclick=()=>{pl.disabled=true;api.sure({a:'pull'})};
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }else{
      el.innerHTML=`<div class="center"><h1>${t("You're out of the game!")}</h1><p class="muted" style="font-size:18px">${t('Grab a drink and watch the rest on the TV.')}</p>${person(S.seat,140,true)}</div>`;
    }
  },
  _hid(el,api){if(api.mem.hid){const s=el.querySelector('.secret');if(s)s.classList.add('hidden')}}
};
Object.assign(I18N,{
  'WILD':'COMODÍN','wild':'comodín','Table card':'Carta de la mesa','In the deck':'En el mazo','{n} cards each':'{n} cartas cada uno',
  'Revolver: {n} chambers left':'Revólver: quedan {n} recámaras','Out of the game':'Fuera del juego','Put down {n} this round':'Puso {n} esta ronda',
  '{p} says: {n} {k}':'{p} dice: {n} {k}','Pile: 1 card':'Montón: 1 carta','Pile: {n} cards':'Montón: {n} cartas','Nothing played yet':'Nada jugado aún',
  '{p} has no cards left to play… must call “Liar!”':'{p} ya no tiene cartas… ¡tiene que gritar “¡Mentiroso!”!',
  '{p}: play cards, or call “Liar!” on {q}':'{p}: juega cartas o grítale “¡Mentiroso!” a {q}','{p}: play 1 to 3 cards':'{p}: juega de 1 a 3 cartas',
  '{p} was LYING!':'¡{p} estaba MINTIENDO!','{p} told the truth!':'¡{p} dijo la verdad!','{p} said {n} {k}…':'{p} dijo {n} {k}…','{c} called {p} a liar!':'¡{c} le dijo mentiroso a {p}!',
  'click':'clic','{n} chambers left · 1 in {n}':'Quedan {n} recámaras · 1 entre {n}',
  '{p} picks up the revolver… one bullet, six chambers.':'{p} toma el revólver… una bala, seis recámaras.',
  'Pulling the trigger…':'Jalando el gatillo…','Waiting for {p} to pull the trigger on their phone':'Esperando a que {p} jale el gatillo en su teléfono',
  '{p} pulls the trigger…':'{p} jala el gatillo…','BANG! {p} is out!':'¡BANG! ¡{p} queda fuera!','Click… {p} survives!':'Clic… ¡{p} sobrevive!',
  'Next time is riskier: 1 in {n}':'La próxima es más peligrosa: 1 entre {n}','LIAR!':'¡MENTIROSO!','{c} calls out {p}!':'¡{c} desenmascara a {p}!','BANG!':'¡BANG!',
  "You're the {c}":'Eres {c}','1 in {n}':'1 entre {n}','Your hand ({n}) · Aces are wild':'Tu mano ({n}) · Los ases son comodín',
  "Tap 1 to 3 cards. You'll say they're all {k}.":'Toca de 1 a 3 cartas. Dirás que todas son {k}.',
  'Your turn with the revolver.':'Te toca el revólver.','{n} chambers left. 1 in {n} it fires.':'Quedan {n} recámaras. 1 entre {n} de que dispare.',
  'Pull the trigger':'Jalar el gatillo','Here goes…':'Ahí va…','{p} has the revolver…':'{p} tiene el revólver…',"BANG! You're out.":'¡BANG! Quedas fuera.','Click! You survive.':'¡Clic! Sobrevives.',
  "You're out of the game!":'¡Quedaste fuera del juego!','Grab a drink and watch the rest on the TV.':'Pide algo de tomar y mira el resto en la tele.',
  'Last call: they close the bar':'Última ronda: cierran el bar'
});
registerGame({id:'ice',name:'Last Call',tag:'Bluff your cards at the bar. Get caught and face the revolver.',players:[2,6],art:ART,
  how:['Each round the TV names the <b>table card</b>: Kings, Queens or Jacks. Your phone shows your secret hand of 5. <b>Aces are wild</b> and count as anything.','On your turn, lay 1 to 3 cards face down and say they\'re all the table card. Or call <b>LIAR!</b> on the player before you, and their cards flip over.','Whoever was wrong takes a turn with the <b>revolver</b>: six chambers, one bullet. It starts at <b>1 in 6</b>, and every empty click makes your next turn riskier (1 in 5, 1 in 4…). Last one standing wins.'],
  settings:[{k:'turn',label:'Time per turn',opts:[[30,'30 sec'],[40,'40 sec'],[60,'60 sec']],def:40}],
  howEs:['Cada ronda la tele anuncia la <b>carta de la mesa</b>: Reyes, Reinas o Jotas. Tu teléfono muestra tu mano secreta de 5. <b>Los ases son comodín</b> y valen como cualquier carta.','En tu turno, pon de 1 a 3 cartas boca abajo y di que todas son la carta de la mesa. O grita <b>¡MENTIROSO!</b> al jugador anterior y sus cartas se voltean.','Quien se equivocó toma el <b>revólver</b>: seis recámaras, una bala. Empieza en <b>1 entre 6</b>, y cada clic vacío hace más peligroso tu siguiente turno (1 entre 5, 1 entre 4…). Gana el último que quede.'],
  bot(S){
    if(S.v!=='play'||!S.my)return null;const canCall=S.last&&!S.last.mine;
    if(S.forced||!S.hand.length)return canCall?{a:'call',r:S.r}:null;
    if(canCall&&Math.random()<(S.last.n>=2?.45:.25))return{a:'call',r:S.r};
    const good=S.hand.map((c,i)=>c[0]===S.table||c[0]==='A'?i:-1).filter(i=>i>=0);
    let idx=good.slice(0,1+Math.floor(Math.random()*Math.min(3,Math.max(1,good.length))));
    if(!idx.length||Math.random()<.2)idx=[Math.floor(Math.random()*S.hand.length)];
    return{a:'play',idx,r:S.r}},
  create,phone});
})();
