/* Surprise Skunk: a "don't draw the bad card" game. Players hold action cards on their phones and take turns
   drawing from one pile on the TV. Draw a Skunk without a Defuse and you're out. Last clean critter wins. */
(()=>{
/* ---------- cards ----------
   Rules follow the classic 56-card "don't draw the bad one" game. Names of moves are plain words; the animals,
   pictures, joke lines and wording are our own. x: [English, Spanish] */
const C={
  skunk:{n:['Skunk','Zorrillo'],c:'#000000',j:['Run.','Corre.'],d:["Show it right away. No Defuse? You're out!",'Muéstralo de inmediato. ¿Sin Desactivar? ¡Quedas fuera!'],
    x:['A Nope can\'t stop it.','Un ¡Nel! no lo detiene.']},
  tomato:{n:['Defuse','Desactivar'],c:'#3f8f1f',j:['Take a very long bath.','Date un baño muy largo.'],d:['Drew a Skunk? You stay in. Hide it back in the pile.','¿Robaste un Zorrillo? Sigues en juego. Escóndelo en el mazo.'],
    x:['It plays by itself when you draw a Skunk. Then you secretly choose where the Skunk goes.','Se juega sola cuando robas un Zorrillo. Luego eliges en secreto dónde va.']},
  tag:{n:['Attack','Ataque'],c:'#e8590c',j:['Release the angry goose.','Suelta al ganso enojado.'],d:["Don't draw. The next player takes 2 turns.",'No robes. El siguiente jugador toma 2 turnos.'],
    x:['If you were attacked yourself, the turns you still owe are passed on too, plus 2 more.','Si te atacaron a ti, también pasas los turnos que debías, más 2.']},
  tip:{n:['Skip','Saltar'],c:'#1c7ed6',j:['Strap a rocket to a snail.','Ponle un cohete a un caracol.'],d:['End your turn without drawing.','Termina tu turno sin robar.'],
    x:['If you were attacked, 1 Skip only ends 1 of your turns.','Si te atacaron, 1 Saltar solo termina 1 de tus turnos.']},
  please:{n:['Favor','Favor'],c:'#495057',j:['Bring out the puppy eyes.','Pon ojitos de perrito.'],d:['Pick a player. They must give you a card.','Elige a un jugador. Debe darte una carta.'],
    x:['They choose which card you get.','Esa persona decide qué carta te da.']},
  blow:{n:['Shuffle','Revolver'],c:'#8a6d4b',j:['Aim a leaf blower at the deck.','Apunta una sopladora al mazo.'],d:['Shuffle the draw pile.','Revuelve el mazo.'],
    x:['Great when you know a Skunk is on top.','Ideal cuando sabes que hay un Zorrillo arriba.']},
  sniff:{n:['See the Future','Ver el futuro'],c:'#d6336c',j:['Ask the psychic goldfish.','Pregúntale al pez vidente.'],d:['Secretly look at the top 3 cards.','Mira en secreto las 3 primeras cartas.'],
    x:['Only your phone shows them.','Solo tu teléfono las muestra.']},
  nuh:{n:['Nope','¡Nel!'],c:'#c92a2a',j:['The cactus has spoken.','El cactus ha hablado.'],d:['Stop any card. Play it at any time.','Detén cualquier carta. Juégala cuando sea.'],
    x:["The button pops up when you can use it. You can Nope a Nope. It can't stop a Skunk or a Defuse.",'El botón aparece cuando la puedes usar. Puedes cancelar otro ¡Nel! No detiene a un Zorrillo ni a Desactivar.']},
  rev:{n:['Reveal the Future','Revelar el futuro'],c:'#6741d9',j:['Tell a parrot a secret.','Cuéntale un secreto a un loro.'],d:['Show everyone the top 3 cards.','Muestra a todos las 3 primeras cartas.'],
    x:['They appear on the TV and on every phone. Extra card, can be turned off in the settings.','Aparecen en la tele y en todos los teléfonos. Carta extra, se puede quitar en los ajustes.']},
  bot:{n:['Bottom Card','Carta del fondo'],c:'#c2255c',j:['A mole has a suggestion.','Un topo tiene una sugerencia.'],d:['Look at the bottom card. Keep it or put it on top. Ends your turn.','Mira la carta del fondo. Quédatela o ponla arriba. Termina tu turno.'],
    x:["If it's a Skunk, put it on top and wish the next player luck. Extra card, can be turned off in the settings.",'Si es un Zorrillo, ponlo arriba y deséale suerte al siguiente. Carta extra, se puede quitar en los ajustes.']},
  rac:{n:['Business Raccoon','Mapache Ejecutivo'],c:'#546e7a',pet:1,j:['Has a 3 o\'clock.','Tiene junta a las 3.']},
  pos:{n:['Dramatic Possum','Tlacuache Dramático'],c:'#9c4f73',pet:1,j:['Fainted again.','Se desmayó otra vez.']},
  hed:{n:['Punk Hedgehog','Erizo Punk'],c:'#7b2cbf',pet:1,j:['It is not a phase.','No es una etapa.']},
  bad:{n:['Grumpy Badger','Tejón Gruñón'],c:'#37474f',pet:1,j:['Before coffee.','Antes del café.']},
  frg:{n:['Smug Frog','Rana Presumida'],c:'#2b8a3e',pet:1,j:['Knows something.','Sabe algo.']}};
const PETD=['Useless alone. Collect 2 or 3 of the same critter.','Sola no sirve. Junta 2 o 3 del mismo animalito.'];
for(const k in C)if(C[k].pet)C[k].x=['2 of the same steal a random card. 3 of the same let you ask for the card you want.','2 iguales roban una carta al azar. 3 iguales te dejan pedir la carta que quieras.'];
const X=a=>a?(LANG==='es'?a[1]:a[0]):'';
const ORDER=['tomato','nuh','tag','tip','please','blow','sniff','rev','bot','rac','pos','hed','bad','frg'];
const COUNT={tag:4,tip:4,please:4,blow:4,sniff:5,nuh:5,rac:4,pos:4,hed:4,bad:4,frg:4},EXTRA={rev:2,bot:2};
const NM=k=>X(C[k].n);
const COMBO=[
  ['2️⃣',['Any 2 of the same card','2 cartas iguales, las que sean'],['Steal a random card from a player.','Róbale una carta al azar a un jugador.']],
  ['3️⃣',['Any 3 of the same card','3 cartas iguales, las que sean'],['Name a card and ask a player for it. If they have it, you get it.','Pídele a un jugador una carta por su nombre. Si la tiene, es tuya.']],
  ['5️⃣',['5 different cards','5 cartas diferentes'],['Take any card you want from the played pile.','Toma la carta que quieras de las ya jugadas.']]];
const sv=(s,cls='')=>`<svg viewBox="0 0 64 64" aria-hidden="true"${cls?` class="${cls}"`:''}>${s}</svg>`;
/* Pictures: our own scenes and characters, in a loose hand-inked cartoon style (black ink lines, bulging eyes,
   mostly white characters on loud backgrounds). viewBox 200 x 200. */
const INK='stroke="#111" stroke-linecap="round" stroke-linejoin="round"';
const g=(s,w=4.5,f='#fff')=>`<g ${INK} stroke-width="${w}" fill="${f}">${s}</g>`;
const ln=(d,w=4,c='#111')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const pa=(d,f,w)=>`<path d="${d}"${f?` fill="${f}"`:''}${w!==undefined?` stroke-width="${w}"`:''}/>`;
// bulging eye with a tiny, slightly lost pupil
const bug=(x,y,r,dx=0,dy=0,p=.22)=>`<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${(r*1.07).toFixed(1)}" fill="#fff" stroke="#111" stroke-width="3.6"/><circle cx="${x+dx}" cy="${y+dy}" r="${(r*p).toFixed(1)}" fill="#111"/>`;
const word=(s,x,y,z,r=0,f='#fff')=>`<text x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})" font-family="Bangers,Fredoka,sans-serif" font-size="${z}" text-anchor="middle" fill="${f}" stroke="#111" stroke-width="${z*.16}" paint-order="stroke" stroke-linejoin="round">${s}</text>`;
const pc=(x,y,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-10-15q10-2 20 1l1 28q-11 2-21-1z" fill="#fff" stroke="#111" stroke-width="3.2" stroke-linejoin="round"/><path d="M-5-8l11 1-1 14-10-1z" fill="${c}"/></g>`;
const S2=(s,cls='')=>`<svg viewBox="0 0 200 200" aria-hidden="true"${cls?` class="${cls}"`:''}>${s}</svg>`;

const SKUNK_=
  // gas cloud, tail, body, arms up, mad face
  `<path d="M12 70c-12-20 6-36 20-26 2-18 28-20 32-4 14-8 26 6 18 18-10 14-24 4-34 14-10 8-28 10-36-2z" fill="#adb5bd" stroke="#495057" stroke-width="3.500"/>`+ln('M26 58q6-8 12 0t12 0 12-1',3,'#495057')+
  g(pa('M124 158c30-4 42-30 36-58-4-22-22-30-18-48 3-14 20-20 34-10 24 18 22 62 10 86-10 22-34 38-58 38z','#000')+pa('M138 146c20-12 28-36 22-62-4-16-10-22-4-32 5-7 14-4 19 4 12 22 6 50-4 66-8 14-20 24-33 24z','#fff',3))+
  g(pa('M66 118c-10 20-14 44-4 58 16 10 56 10 70-1 8-16 2-42-10-58z','#000')+pa('M84 124c-6 18-7 36-2 50h30c5-16 3-34-4-50z','#fff',3)+
    pa('M66 128C50 126 34 116 26 98l-12-1 9-7-6-11 11 5 4-11 6 13c5 16 16 24 32 27z','#000')+pa('M122 126c14-4 20-14 20-26l-9-7 11-1 1-12 7 10 11-5-6 11c0 20-12 36-30 40z','#000')+
    pa('M70 176c-10 2-18 6-16 12 10 4 26 3 33-2zM124 176c10 2 17 7 15 12-10 4-25 2-31-3z','#000'))+
  g(pa('M52 50c-10-6-18-20-8-26 9-5 18 4 20 13zM130 48c10-7 16-21 6-26-9-4-18 5-19 14z','#000')+pa('M46 78c-2-30 18-50 46-50s48 20 46 50c-1 28-20 46-46 46S48 106 46 78z','#000')+pa('M92 27c-9 10-12 24-9 38l10 5 9-5c3-14 0-28-10-38z','#fff',3))+
  bug(70,72,19,4,3)+bug(116,70,16,-4,4)+ln('M50 48l28 10M136 46l-26 11',6,'#fff')+
  g(pa('M88 87q5-4 10 0l-5 6z','#ff8fab',3)+pa('M62 99c18 7 44 7 60-1-2 17-14 24-30 24s-28-8-30-23z','#7a0f1c',3.500)+pa('M66 100l6 9 7-6 7 8 7-7 7 7 7-8 6 5 4-9c-16 5-36 5-51 1z','#fff',2.500));

const ART_={
  skunk:SKUNK_,
  tomato:// bubble bath under a shower
    g(pa('M200 14h-34c-10 0-14 5-14 14v6h-10c-2 8-6 12-12 16h52c-5-4-9-8-11-16h-9v-4h38z','#ced4da'))+ln('M134 60l-5 13M147 60l-3 15M160 60l2 14M174 60l5 13M126 82l-3 8M184 82l3 9',4,'#1c7ed6')+
    g(pa('M58 56c-10-4-18-18-9-24s18 3 20 11zM114 52c9-5 15-19 6-24s-17 5-18 12z','#000')+pa('M44 84c-3-30 13-48 40-48s42 18 40 48l-6 34H50z','#000')+pa('M84 35c-8 9-11 21-8 32l8 5 9-5c2-12-1-23-9-32z','#fff',3))+
    bug(65,79,17,-2,6)+bug(105,78,15,3,6)+ln('M47 59q12-10 24-1M95 58q10-8 22 1',4,'#fff')+g(pa('M79 93q5-3 10 0l-5 6z','#ff8fab',3))+ln('M74 108q10 6 21-1',4,'#fff')+
    // rubber duck on the head
    g(pa('M66 26c-3-9 6-12 14-9-3-12 14-16 17-5l9 2-8 5c10 3 8 13-2 14-10 2-26 2-30-7z','#ffd43b',3.500))+`<circle cx="90" cy="11" r="2" fill="#111"/>`+
    g(pa('M18 122c54-7 110-8 166 0l-4 14c-2 32-24 44-52 45H78c-34-1-52-16-55-45z')+pa('M44 174l-10 17 14-1 9-14zM156 172l11 18-14 1-9-14z','#ffd43b'))+
    // foam
    g('<circle cx="30" cy="108" r="13"/><circle cx="172" cy="107" r="14"/><circle cx="52" cy="114" r="14"/><circle cx="150" cy="104" r="16"/><circle cx="128" cy="113" r="14"/><circle cx="74" cy="118" r="12"/><circle cx="100" cy="118" r="13"/>'+pa('M12 118c10-8 20-2 26 1 8-7 20-6 26 1 8-7 20-6 27 0 8-6 19-6 26 0 8-7 20-6 27 0 8-6 18-5 24 0 8-6 16-4 22 0 2 7-1 13-8 14-6 8-14 6-18 0-5 9-16 9-20 0-6 7-14 7-20 0-5 16-18 14-22 0-6 7-15 7-20 0-5 7-14 7-19 0-5 11-17 10-21 0-6 6-14 5-19 0-8 0-13-7-11-16z'),4)+
    `<g fill="none" stroke="#111" stroke-width="3"><circle cx="18" cy="74" r="8"/><circle cx="30" cy="56" r="5"/><circle cx="12" cy="48" r="4"/><circle cx="186" cy="84" r="6"/></g>`+ln('M46 108q3-6 9-5M144 98q4-6 10-4M166 102q3-5 8-3M25 103q3-4 7-3M84 158q14 9 30-1M16 72q1-3 4-3',3),
  tag:// goose chasing a terrified potato
    ln('M6 84h26M2 102h18M10 120h14',4,'#fff')+
    g(pa('M30 118c-2-28 22-44 50-41 12 1 17-6 17-19V34c0-19 12-29 27-27 15 1 22 13 20 28-3 14-12 20-14 34-4 24 6 42-6 62-9 16-34 22-58 20-22-1-35-14-36-33z')+pa('M36 108C20 104 10 92 8 78c12 6 22 8 36 8z')+pa('M58 104c12 16 38 14 50-6-1 24-16 34-32 32-10-2-17-12-18-26z','#dee2e6',3.500)+
      pa('M142 22c14-10 32-12 46-6-10 6-22 11-38 13z','#ff922b')+pa('M142 34c14 2 30 8 40 20-16 1-30-4-42-11z','#ff922b')+pa('M146 29l5 5 5-6 5 6 5-7 5 5','#fff',2.500))+
    bug(119,24,12,4,2)+bug(137,22,9,2,2)+ln('M106 8l20 8M148 8l-14 6',6)+
    ln('M68 150l-10 22-12 4m12-4l4 12M96 148l12 18-6 11m6-11l13 4',5,'#d9480f')+ln('M44 122q6 6 13 5M88 62q8 2 14-1M84 70q9 2 15-1',3)+
    g(pa('M142 134c-2-20 10-32 24-31 16 1 24 14 22 32-1 20-10 31-23 31-14-1-22-14-23-32z','#e8c07a'))+bug(158,124,9,-3,-1)+bug(176,123,7.500,-3,-1)+
    g(pa('M158 142c4-7 14-7 17 0 1 11-3 17-9 17s-9-7-8-17z','#7a0f1c',3))+ln('M143 128l-14-14-8 2m8-2l-1-8M187 126l9-14M153 164l-14 14-8-4M176 164l8 16 10-3',4.500)+ln('M150 152l4 2M181 148l3-3M168 109l3 2',3)+
    `<path d="M136 98l-8-8M190 100l6-8M166 96V85" stroke="#fff" stroke-width="3.600" stroke-linecap="round"/>`,
  tip:ln('M4 88h30M0 112h22M8 136h16',4.500,'#fff')+
    g(pa('M62 34L30 20l14 20-32 0 26 14-18 20 38-14z','#ffd43b')+pa('M60 38l-18-4 8 11-16 4 26 6z','#fa5252',3))+
    g(pa('M58 26c30-8 62-10 92-4 10 6 20 13 25 22-8 8-18 13-28 16-28 4-58 2-88-3-6-10-6-22-1-31z','#ced4da')+pa('M150 22c10 6 20 13 25 22-8 8-18 13-28 16-4-12-3-26 3-38z','#e03131')+pa('M74 25l-14-17 32 13zM74 58l-12 14 32-10z','#e03131'))+`<circle cx="108" cy="41" r="9" fill="#74c0fc" stroke="#111" stroke-width="4"/>`+
    g(pa('M20 172c20-8 32-10 40-24h76c18 0 22-14 20-34l-3-18 24-3c8 24 14 50 4 68-8 14-24 17-44 17-42 1-80 0-117-6z')+pa('M40 122c-4-34 20-60 54-60 36 0 58 24 56 58-2 26-20 40-52 40-34 0-55-12-58-38z','#ff8787'))+
    ln('M96 116c-2-9 11-12 16-3 6 13-8 25-23 21-20-6-22-32-5-43 18-12 46-5 51 17',4.500)+ln('M58 100l5 5M66 84l5 5M124 74l-3 6M52 128l7-1M140 134l-6-3',3)+
    ln('M160 96l-6-26M174 95l10-24',5)+bug(151,60,15,5,-1,.2)+bug(186,60,12,3,-2,.22)+
    g(pa('M166 112c8 4 17 2 21-4 3 13-1 22-10 23-8 0-12-8-11-19z','#7a0f1c',3.500)+pa('M170 122c-6 12-22 14-34 10-6-2-6-11 1-11 10 0 18 4 26-6z','#ff8fab',3.500))+ln('M24 184h60M100 187h56',4,'#fff')+ln('M154 122l-9-5',3),
  please:// a very sad dog with an empty bowl
    g(pa('M48 62C24 58 6 84 12 118c2 12 14 14 22 6 10-10 16-26 20-40zM152 62c24-4 42 22 36 56-2 12-14 14-22 6-10-10-16-26-20-40z','#b08968')+pa('M42 92c-4-42 22-70 58-70s62 28 58 70c-2 32-18 52-58 52S44 124 42 92z')+pa('M112 28c24 4 42 24 44 52-8 20-34 20-44 4-7-16-8-38 0-56z','#d9b38c',3.500))+
    `<g fill="#fff" stroke="#111" stroke-width="4"><circle cx="75" cy="78" r="25"/><circle cx="127" cy="78" r="23"/></g><circle cx="76" cy="84" r="17" fill="#111"/><circle cx="126" cy="84" r="16" fill="#111"/><circle cx="69" cy="77" r="6" fill="#fff"/><circle cx="82" cy="90" r="3.500" fill="#fff"/><circle cx="119" cy="77" r="6" fill="#fff"/><circle cx="132" cy="90" r="3.500" fill="#fff"/>`+
    ln('M50 48q14-14 32-12M150 48q-12-14-30-12',5.500)+g(pa('M92 108c5-5 13-5 18 0-1 7-5 11-9 11s-8-4-9-11z','#111'))+ln('M101 120v7m-15 7q15-13 30 0',4)+
    g(pa('M56 106c8 12 10 22 2 25-10 2-12-10-2-25zM146 106c9 12 10 21 3 25-10 1-12-11-3-25z','#74c0fc',3))+
    ln('M36 26q6-14 18-16M20 40l-8-6M178 44l9-7',4,'#fff')+
    g(pa('M50 156h102l12 30c-40 8-88 8-126 0z','#e03131')+pa('M48 156c30-9 76-9 106 0-30 9-76 9-106 0z','#7a0f1c')+pa('M66 148c-6-10-22-6-21 5 0 11 16 14 23 5zM136 148c6-10 22-6 21 5 0 11-16 14-23 5z','#fff'))+ln('M52 149v8M58 151v7M146 151v7M152 149v8',3)+ln('M84 176q16 4 34 0',3.500,'#fff'),
  blow:// chicken with a leaf blower
    g(pa('M20 110C4 96 4 74 14 62c6 8 12 12 20 14-4-12 0-20 6-26 8 14 16 22 22 34z')+pa('M24 126c-6-30 10-46 30-54 10-10 8-28 18-38 10-9 28-6 32 8 6 24 8 44 4 66-2 32-20 50-46 48-22-2-34-14-38-30z')+pa('M70 32c-6-10 2-18 9-12 0-12 13-14 15-3 9-6 16 3 10 14-8 8-24 9-34 1z','#e03131')+pa('M104 48l24 6-23 10z','#ff922b')+pa('M100 66c8 0 10 14 3 18-8 1-10-12-3-18z','#e03131',3.500))+
    bug(80,48,12,5,1)+bug(98,45,9,3,2)+ln('M66 32l18 6',5)+ln('M50 154l-6 26-12 4m12-4l8 8M76 152l4 28-12 6m12-6l12 5',5,'#d9480f')+
    g(pa('M72 96c-6-10 6-18 17-16l24 4c10 2 12 24 4 32l-30 4c-10 0-14-10-15-24z','#ffd43b')+pa('M114 88l38 6c6 6 6 18 0 24l-38-2z','#868e96')+pa('M46 100c16 2 30 0 44-10l10 8c-12 18-32 26-52 22z'))+ln('M56 110l10-1M40 134q8 6 16 2M58 142q7 3 13-1',3)+
    ln('M160 92q14-8 34-4M162 106q16-3 36 2M160 118q14 8 32 6',4.500,'#fff')+
    pc(142,34,-24,'#e03131')+pc(178,56,30,'#1c7ed6')+pc(136,152,48,'#2b8a3e')+pc(176,154,-20,'#d6336c')+pc(114,16,14,'#7048e8')+pc(184,18,70,'#e8590c'),
  sniff:// psychic goldfish
    ln('M20 40l5 12 12 4-12 5-5 12-4-12-12-5 12-4zM176 24l4 9 9 3-9 4-4 9-3-9-9-4 9-3zM182 110l3 7 7 2-7 3-3 7-2-7-7-3 7-2z',3.500,'#fff')+
    g(pa('M46 160h108l20 28c-50 6-100 6-148 0z','#7a4a24')+pa('M30 96C28 52 58 24 100 24s74 28 72 72c-2 40-30 70-72 70s-68-30-70-70z','#d0f4fb'))+`<path d="M36 112c20-10 38 6 62-2s46-8 68 0c-6 32-30 50-66 50s-58-18-64-48z" fill="#66d9e8" opacity=".75"/>`+
    g(pa('M132 100c12-16 24-22 34-22-4 10-4 18-2 24 4 8 4 16 2 24-12-2-24-8-34-20z','#ff922b')+pa('M46 104c0-24 20-38 46-38s46 16 48 38c-2 22-22 36-48 36s-46-14-46-36z','#ff922b')+pa('M88 140c4 10 14 14 22 12 0-6-2-12-6-15z','#ff922b')+
      pa('M58 70C56 46 70 34 92 34s36 14 32 36c-20-8-46-8-66 0z','#fff')+ln('M62 58q26-14 58-2M70 45q18-9 40-2',3))+`<path d="M92 30l7 9-7 10-7-10z" fill="#e64980" stroke="#111" stroke-width="3"/>`+
    bug(66,96,16,-4,-3,.2)+bug(102,95,18,4,-3,.2)+`<path d="M62 92l3 3 3-4M99 92l3 3 3-4" fill="none"/>`+g(pa('M72 120c6-5 16-5 22 0-2 10-6 12-11 12s-10-3-11-12z','#7a0f1c',3.500))+ln('M118 116q6 4 4 12M126 108q5 4 4 11',3)+
    `<circle cx="50" cy="60" r="5" fill="none" stroke="#111" stroke-width="3"/><circle cx="42" cy="76" r="3" fill="none" stroke="#111" stroke-width="2.500"/>`+ln('M58 40q-14 10-16 24',5,'#fff'),
  nuh:// fed-up cactus
    ln('M10 176q90-12 182 2',4,'#5c0a14')+
    g(pa('M54 182c-4-46-6-92 2-124 5-20 22-30 38-29 20 1 32 14 35 34 5 38 3 80-1 119z','#69b34c')+pa('M56 122c-22 4-38-8-40-30-1-14 0-24 8-26 10-2 13 8 13 20 0 10 6 14 18 12zM128 130c22 4 36-8 38-28 1-12 0-22-8-24-9-1-13 6-13 18 0 10-6 13-17 11z','#69b34c')+pa('M80 32c-4-12 6-18 12-11 4-10 16-6 13 4 10 0 9 12 0 14-10 3-20 1-25-7z','#ff8fab',3.500))+
    bug(76,72,16,2,3)+bug(110,72,14,-2,3)+pa('M56 60c12-4 26-2 38 8l-1-14c-12-8-26-8-37-2zM130 60c-10-4-22-2-32 8l1-13c10-8 22-8 31-3z','#69b34c')+ln('M57 60q18-3 36 9M129 60q-16-3-31 9',5.500)+
    ln('M76 106q17-14 34 0',5)+ln('M70 126v8M92 120v9M112 128v8M80 148v8M102 150v8M68 164v7M118 160v8M24 84h5M22 100l6-1M152 96h6M156 112l5-3M64 46l-8-4M122 44l8-4M54 92l-9-3',3.200)+
    g(pa('M128 10c20-5 48-5 62 1 6 12 6 28 0 40-12 6-26 6-38 5l-14 16 1-18c-6-1-10-2-13-4-4-12-4-28 2-40z'))+`<text x="159" y="45" font-family="Bangers,Fredoka,sans-serif" font-size="34" text-anchor="middle" fill="#c92a2a">NO.</text>`,
  rev:// parrot that cannot keep a secret
    g(pa('M34 190c-10-46-8-110 14-138 16-20 46-18 56 4 10 24 6 48-4 72-8 24-14 42-16 62z','#51cf66')+pa('M46 118c16-10 38 0 38 24-2 16-10 26-26 28-12-8-16-32-12-52z','#1c7ed6')+pa('M58 44C46 34 44 18 52 6c6 6 10 12 11 20 2-12 8-20 18-24-1 12-2 22-8 34-4 6-10 10-15 8z','#fa5252')+
      pa('M100 60c16-8 32 0 34 18-12-3-20-3-30 1z','#ffd43b')+pa('M102 92c10 0 18 4 22 12-10 5-20 4-26-2z','#ffd43b')+pa('M103 80c8-3 16-3 24-1l-5 24c-8-6-14-9-20-10z','#7a0f1c',3))+bug(74,64,18,5,2,.18)+bug(98,56,12,3,1,.2)+
    ln('M52 134l8 4M50 148l9 2M60 156l7-1M44 100l6 4M52 90l6 4',3)+
    g(pa('M128 84l44-32c10 20 12 56 4 80l-48-26z','#f1f3f5')+pa('M128 84c-8 4-8 18 0 22z','#adb5bd')+pa('M172 52c9 20 12 56 4 80 10-2 16-20 15-42-1-22-9-38-19-38z','#adb5bd')+pa('M140 112l4 18 11-1-2-12z','#adb5bd',3.500)+pa('M82 128c18 4 36-2 56-14l6 8c-20 20-44 28-64 22z','#51cf66'))+
    word('AAAA!',146,32,32,-7,'#ffd43b')+pc(112,172,-14,'#e03131')+pc(140,170,3,'#1c7ed6')+pc(168,172,16,'#ffd43b'),
  bot:// mole with giant glasses
    `<path d="M0 74c40-8 160-8 200 0v126H0z" fill="#5c3518"/>`+ln('M0 74q24-8 50-5t52-2 50 3 48 4',9,'#2b8a3e')+ln('M16 70l-4-16M26 68l2-18M36 67l8-13M158 67l-5-14M168 68l2-18M178 70l8-13',4,'#2b8a3e')+
    `<path d="M30 200c-8-66 22-104 70-104s80 40 70 104z" fill="#2a1608" stroke="#111" stroke-width="4"/>`+
    g(pa('M50 200c-8-50 14-82 48-82s60 30 52 82z','#868e96')+pa('M76 168c10-8 36-8 46 0 2 14-10 20-23 20s-25-6-23-20z','#ff8fab')+pa('M86 188l-2 10 10 0 1-9zM100 188v11l10-1-1-11z','#fff',3))+
    `<g fill="#e7f5ff" stroke="#111" stroke-width="5"><circle cx="72" cy="142" r="23"/><circle cx="126" cy="141" r="21"/></g><path d="M95 140q5-4 10 0" stroke="#111" stroke-width="5" fill="none"/><circle cx="76" cy="143" r="4" fill="#111"/><circle cx="121" cy="142" r="3.600" fill="#111"/>`+ln('M58 130l8-8M112 129l7-7',3.500,'#fff')+
    ln('M80 172l-20-3M80 178l-19 5M118 172l20-4M118 178l20 4M92 119l-3-9M100 118v-11M108 119l4-9',3)+
    g(pa('M150 172c-4-18 0-34 8-48l14 4c-2 18-4 34-8 50z','#868e96'))+`<g transform="translate(166 100) rotate(14)"><path d="M-18-28q18-4 37 1l1 54q-19 4-38-1z" fill="#fff" stroke="#111" stroke-width="4.500" stroke-linejoin="round"/><text x="0" y="16" font-family="Bangers,Fredoka,sans-serif" font-size="42" text-anchor="middle" fill="#c2255c">?</text></g>`+ln('M150 126l-8-5M155 121l-6-8M172 131l10-2',4.500,'#ff8fab')+
    ln('M18 118q10-8 14 2t14 0',8,'#111')+ln('M18 118q10-8 14 2t14 0',4,'#ff8fab')+`<ellipse cx="18" cy="150" rx="9" ry="6" fill="#8d6239" stroke="#111" stroke-width="3"/>`,
  rac:// important raccoon
    g(pa('M52 50c-12-10-14-28-4-32s22 6 25 18zM132 48c10-12 12-28 2-32s-21 8-23 19z','#868e96')+pa('M34 200c0-34 14-54 32-60h54c22 6 34 26 34 60z','#1f2a44')+pa('M76 140l18 26 20-26z')+pa('M90 152l10 0 6 40-11 8-10-8z','#e03131',3.500)+
      pa('M40 82c-2-32 20-52 53-52s54 20 52 52c-2 36-22 66-52 66S42 118 40 82z','#ced4da'))+pa('M38 78c18-20 42-14 54 2 14-18 38-20 55-2-4 24-34 32-55 12-20 20-50 12-54-12z','#1c1c22')+
    bug(68,80,16,3,2)+bug(117,79,14,-2,2)+ln('M48 56q12-9 26-3M108 53q12-7 26 3',5)+g(pa('M82 106c6-5 17-5 23 0-2 8-7 11-12 11s-10-4-11-11z','#111'))+ln('M93 118v6M76 130q17-9 34 1',4)+ln('M52 112l-22-4M54 119l-21 5M132 112l22-4M130 119l21 5',3)+
    g(pa('M150 152c-6-4-6-14 2-16l12-4 4 12-10 6z','#868e96')+pa('M128 154c22-6 46-6 64-1 4 14 4 28 0 40-22 5-44 5-64 0-3-14-3-26 0-39z','#a0612b')+pa('M148 151c0-14 24-14 24-1','none'))+
    g(pa('M136 152c-4-16 6-24 14-30-2 10 2 20 8 28zM176 150c0-12 6-18 14-20-2 8-1 15 2 22z','#ffd43b',3.500))+ln('M172 142l-4-22 8-12-6-12',3)+ln('M156 172h9M22 26l12 8M166 34l12-9M172 54h14',4),
  pos:// dramatic possum on a couch
    g(pa('M10 118c-4-26 6-40 22-38 14 2 16 16 16 34l128 4c12 0 16 8 15 22l-3 30H14z','#c2255c')+pa('M22 170l-6 20h12l5-19zM170 170l5 20h12l-3-20z','#7a4a24')+
      pa('M80 122c10-22 40-30 66-22 24 6 34 20 30 38-22 10-68 10-92 2z','#ced4da')+ pa('M168 124c10-12 20-30 10-46-4-6-12-2-9 4 6 14-2 28-13 34z','#ff8fab')+
      pa('M130 102c-4-18 2-34 8-44l12 3c-4 14-4 28 0 42zM106 102c-8-16-6-32-2-44l12 1c-1 14 2 28 8 40z','#ced4da'))+ln('M136 60l-4-8M143 59l1-9M150 62l6-6M102 60l-6-7M109 58V48M116 60l5-7',3.500)+
    g(pa('M22 70c-16 2-22-14-12-21 11-6 20 4 21 13zM84 54c2-15 18-20 24-9 4 11-6 19-17 19z','#3b2f36')+pa('M18 86c0-24 18-36 40-36s40 14 40 36c0 28-16 54-30 68-6 5-14 5-18-1C34 138 18 114 18 86z')+pa('M46 146c5-5 18-5 22 0 0 9-6 13-12 13s-11-5-10-13z','#ff8fab'))+
    ln('M30 78l18 18M48 78l-18 18M68 77l18 18M86 77l-18 18',6)+ln('M50 126q10-8 18 1',4)+g(pa('M66 128c8 2 14 10 11 20-3 6-12 5-12-2 1-6-1-10-4-14z','#ff8fab',3.200))+
    g(pa('M108 118c-6-22-22-36-42-44l-6 12c18 8 28 22 32 40z','#ced4da'))+ln('M62 74l-10-6M60 80l-12-1M60 86l-9 6',3.500)+word('*sigh*',146,30,30,8,'#fff'),
  hed:// hedgehog with a guitar
    g(pa('M36 134L12 128l16-14-20-12 22-8-12-20 24 2-4-24 22 12 8-22 14 18 16-20 10 20 20-16 4 22 22-8-6 22 24 2-14 18 20 14-22 8 12 20-24 0z','#7a5a34')+pa('M68 50L56 8l20 24L82 2l14 28L112 0l4 30 20-20-10 42z','#ff3d9a')+pa('M46 112c0-34 20-56 52-56s52 24 50 56c-2 30-20 48-50 48s-52-18-52-48z','#f6dfbd')+pa('M56 158c-6 14-6 26-2 36h84c6-12 4-26-3-37-24 8-54 8-79 1z','#1c1c22'))+
    bug(76,102,17,3,1)+bug(120,101,15,-2,2)+ln('M56 82l30 10M142 82l-28 10',6.500)+g(pa('M90 118c4-5 14-5 18 0-1 8-5 11-9 11s-8-4-9-11z','#111')+pa('M74 134c16 7 36 7 52-1-3 14-12 20-26 20s-23-6-26-19z','#7a0f1c',3.500)+pa('M80 136l5 7 6-5 6 6 7-6 6 5 6-8c-12 4-25 4-36 1z','#fff',2.500))+`<circle cx="150" cy="122" r="6" fill="none" stroke="#ffd43b" stroke-width="4"/>`+
    g(pa('M22 186c-10-16 4-30 18-26 8-12 26-10 32 0 14 2 18 18 8 28-16 12-44 12-58-2z','#e03131')+pa('M70 164l104-32 4 11-102 36z','#7a4a24',3.500)+pa('M172 128l20-10 6 16-18 12z','#1c1c22'))+`<circle cx="46" cy="178" r="7" fill="#111"/>`+ln('M56 172l116-36',2,'#fff')+g(pa('M58 156c-8-6-2-16 6-14l14 4-2 14zM126 160c-6-8 2-16 10-13l12 6-4 14z','#f6dfbd',3.500))+word('SKREE!',160,36,21,16,'#ffd43b'),
  bad:// badger before coffee
    g(pa('M48 48c-12-8-15-24-5-29s20 5 23 16zM136 46c11-9 13-24 3-29s-20 6-21 17z','#1c1c22')+pa('M26 200c-2-36 10-58 32-64h74c24 6 36 28 34 64z','#74a9d8')+pa('M66 138l28 62 30-62c-18-6-40-6-58 0z','#fff')+pa('M36 82c0-34 22-54 56-54s58 20 57 54c-2 40-24 70-57 70S37 122 36 82z')+pa('M60 34c14 16 18 50 12 84-18-4-32-18-35-36 0-22 8-38 23-48zM126 34c-14 16-19 50-13 84 18-4 32-18 36-36 0-22-9-39-23-48z','#1c1c22',3.500))+
    bug(65,78,17,2,5)+bug(121,78,16,-2,5)+`<path d="M47 74c8-12 28-12 36 0-10-2-24-2-36 0zM104 74c8-12 26-12 34 0-10-2-22-2-34 0z" fill="#495057" stroke="#111" stroke-width="3.500"/>`+ln('M50 100q15 8 30-1M106 99q15 8 29 1',4,'#adb5bd')+ln('M44 58l34 8M142 58l-34 8',6,'#fff')+
    g(pa('M78 112c8-6 22-6 30 0-2 10-9 14-15 14s-13-5-15-14z','#111'))+ln('M93 127v5M72 144q21-14 42 0',4.500)+ln('M58 116l-20 0M58 123l-18 6M128 116l20 0M128 123l18 6M80 34l-3-12M92 32l1-14M104 34l5-12',3)+
    g(pa('M130 148c18-4 40-4 56 0l-4 42c-14 5-34 5-48 0z','#ffd43b')+pa('M186 156c14-4 16 24-3 24','none')+pa('M130 148c18-6 40-6 56 0-18 6-40 6-56 0z','#5c3518',3.500)+pa('M118 172c-6-8 2-16 10-13l16 5c4 6 2 16-4 18z','#868e96'))+ln('M146 136q-7-8 0-16t0-16M166 136q-7-8 0-16t0-16',4,'#fff')+`<text x="163" y="172" font-family="Bangers,Fredoka,sans-serif" font-size="17" text-anchor="middle" fill="#111">GRR</text>`,
  frg:// smug frog with tea
    g(pa('M20 200c-8-34 6-56 26-60h98c22 6 32 28 26 60z','#40c057')+pa('M62 146c18 10 50 10 70 0l-4 54H64z','#d3f9d8',3.500)+pa('M36 62c-6-24 6-40 24-40s28 16 24 38zM106 60c-4-24 8-39 26-38s28 18 22 40z','#40c057')+pa('M14 104c0-34 34-54 80-54s84 20 82 54c-2 32-36 50-82 50s-80-18-80-50z','#40c057'))+
    bug(60,50,20,6,6)+bug(130,50,19,-6,6)+`<path d="M38 50c-2-20 10-28 23-28s24 9 22 26c-14-5-30-4-45 2zM109 48c0-18 10-26 22-26s22 9 20 27c-13-5-28-5-42-1z" fill="#2f9e44" stroke="#111" stroke-width="4"/>`+
    ln('M30 102c30 34 96 38 134-10-2-6 4-8 8-4',5.500)+ln('M86 84l3 3M102 84l-3 3',4.500)+ln('M36 118q-6-3-8-9M44 74l5 3M150 76l6-3M28 88l6 1M158 124l7-3',3.200)+
    g(pa('M116 160c18-4 38-4 54 0-2 18-10 30-27 31-17-1-26-13-27-31z')+pa('M170 164c14-3 14 16-4 17','none')+pa('M116 160c16-5 38-5 54 0-16 5-38 5-54 0z','#a0612b',3.500)+pa('M98 168c-4-6 0-12 8-11l16 4 2 9-14 6z','#40c057',3.500))+ln('M100 160l-9-9M104 157l-2-11',4)+ln('M134 148q-6-7 0-14M152 148q-6-7 0-14',3.500,'#fff')+
    ln('M12 30l8 5M10 48h9M186 28l-8 6M190 46h-9',4,'#fff')};
// picture backgrounds: top color, bottom color
const BG={"skunk": "#f4f4f5,#8b8f96", "tomato": "#c9ef7f,#4f9e20", "tag": "#ffe14d,#f0701a", "tip": "#7cc8ff,#1565c0", "please": "#dee2e6,#5c636a", "blow": "#e6d2b5,#a07f55", "sniff": "#ff8fc4,#d11f73", "nuh": "#ff6b61,#9c1420", "rev": "#b79bff,#5a2ad0", "bot": "#ffb14d,#d81b78", "rac": "#ffe08a,#d9a11b", "pos": "#ffd3e4,#e0709f", "hed": "#8ff0e4,#12a095", "bad": "#ffc9a3,#d9672e", "frg": "#fff3a0,#e3c21a"};
// little symbols for the card corners
const ICO={skunk:'💥',tomato:'🛁',tag:'⚡',tip:'⏭️',please:'🙏',blow:'🔀',sniff:'👁️',nuh:'✋',rev:'📣',bot:'⤵️',rac:'🐾',pos:'🐾',hed:'🐾',bad:'🐾',frg:'🐾'};
const STINK=sv('<path d="M8 40c-6-10 4-18 11-14 2-12 20-12 22-1 12-4 20 8 13 16 2 10-10 14-16 9-6 7-16 6-18-1-6 2-12-3-12-9z" fill="#a9c94a"/><path d="M20 34q4-5 8 0t8 0 8 0M18 43q4-5 8 0t8 0 8 0" stroke="#5c7a0b" stroke-width="3" fill="none" stroke-linecap="round"/>','stink');
const TAIL=sv('<path d="M32 60C14 50 10 26 24 10c10-9 26 0 22 12-3 9-14 4-10-2-14 6-10 26-4 40z" fill="#23232b"/><path d="M32 54C22 44 18 28 27 15c5-5 13-4 15 1-6-2-12 1-14 8-2 9 1 20 4 30z" fill="#fff"/>');
const cardTop=k=>`<span class="hd"><i>${ICO[k]}</i><b>${esc(NM(k))}</b></span>`;
// small card (hand, piles): symbol, name, picture. big card: also the joke line and what it does
const card=(k,w,cls='',tag='div',attr='',badge='')=>`<${tag} class="su-card ${cls}" ${attr} style="--c:${C[k].c}${w?`;--w:${w}px`:''}">${cardTop(k)}<span class="pic" style="background:linear-gradient(${BG[k]})">${S2(ART_[k])}</span>${badge}</${tag}>`;
const big=(k,w,cls='')=>`<div class="su-card big ${cls}" style="--c:${C[k].c}${w?`;--w:${w}px`:''}">${cardTop(k)}<em>${esc(X(C[k].j))}</em><span class="pic" style="background:linear-gradient(${BG[k]})">${S2(ART_[k])}<q>${esc(X(C[k].pet?PETD:C[k].d))}</q></span></div>`;
const back=w=>`<div class="su-card back" style="--w:${w}px">${TAIL}</div>`;
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><ellipse cx="62" cy="83" rx="52" ry="5" fill="#dee2e6"/><g transform="rotate(-9 28 50)"><rect x="6" y="20" width="42" height="56" rx="5" fill="#fff" stroke="#111" stroke-width="2"/><rect x="10" y="28" width="34" height="43" rx="4" fill="#ff9a2e"/><g transform="translate(10 33) scale(.17)">${ART_.tag}</g></g><g transform="translate(42 6) scale(.39)">${SKUNK_}</g></svg>`;

const kinds=h=>{const m=new Map();h.forEach(k=>m.set(k,(m.get(k)||0)+1));return[...m]};

/* ---------- Spanish ---------- */
Object.assign(I18N,{
"Draw cards, dodge the skunks, last one clean wins.":'Roba cartas, esquiva a los zorrillos y gana el último limpio.',

'Card guide':'Guía de cartas','Back to the game':'Volver al juego','You have {n}':'Tienes {n}','Stop that card with Nope!':'¡Cancélala con tu Nel!','Your turn! Tap to go back':'¡Tu turno! Toca para volver','Pick a card to give':'Elige una carta para dar',
'1 card':'1 carta','Draw pile':'Mazo','Played':'Jugadas','Nothing yet':'Nada aún','{m} cards, {n} skunks':'{m} cartas, {n} zorrillos','{m} cards, 1 skunk':'{m} cartas, 1 zorrillo',
"{p}'s turn":'Turno de {p}','Play cards, or draw one to end the turn':'Juega cartas, o roba una para terminar el turno','{n} turns to take!':'¡Le tocan {n} turnos!',
'{p} plays {c}':'{p} juega {c}','{p} plays {c} on {q}':'{p} juega {c} contra {q}','{p} plays 2 {c} cards to steal from {q}':'{p} juega 2 cartas de {c} para robarle a {q}',
'{p} plays 3 {c} cards to ask {q} for: {w}':'{p} juega 3 cartas de {c} para pedirle a {q}: {w}',
'Got a Nope? Tap it now!':'¿Tienes una carta ¡Nel!? ¡Tócala ya!','{p} says Nope! Cancelled!':'¡{p} dice Nel! ¡Cancelada!','{p} says Nope! It\'s back on!':'¡{p} dice Nel! ¡Sigue en pie!',
'{p} is choosing a card to give {q}':'{p} está eligiendo una carta para {q}','{p} drew a SKUNK!':'¡{p} robó un ZORRILLO!','Do they have a Defuse?':'¿Tendrá Desactivar?',
'Phew! {p} used a Defuse!':'¡Uf! ¡{p} usó Desactivar!','Now hiding the skunk back in the pile…':'Ahora esconde al zorrillo en el mazo…','PSSSHHH! {p} got skunked!':'¡PSSSHHH! ¡El zorrillo roció a {p}!','{n} players still clean':'Quedan {n} jugadores limpios',
'{p} draws a card':'{p} roba una carta','{p} keeps the bottom card':'{p} se queda con la carta del fondo','{p} puts the bottom card on top':'{p} pone la carta del fondo hasta arriba','{p} is looking at the bottom card…':'{p} está mirando la carta del fondo…','The next 3 cards!':'¡Las próximas 3 cartas!','{p} shows everyone the top 3 cards':'{p} les muestra a todos las 3 primeras cartas','{p} plays 5 different cards to take {w} from the played pile':'{p} juega 5 cartas diferentes para tomar {w} de las ya jugadas','{p} takes {w} from the played pile':'{p} toma {w} de las ya jugadas','You took {c}':'Tomaste {c}','Combo':'Combo',"It isn't there anymore. {p} gets nothing!":'Ya no está. ¡{p} se queda sin nada!','{p} ran out of time and draws a card':'A {p} se le acabó el tiempo y roba una carta','{p} skips the draw':'{p} se salta el robo','{p} attacks! {q} takes {n} turns!':'¡{p} ataca! ¡A {q} le tocan {n} turnos!',
'{p} sees the future':'{p} ve el futuro','{p} shuffles the pile':'{p} revuelve el mazo','{p} gives {q} a card':'{p} le da una carta a {q}','{p} steals a card from {q}':'{p} le roba una carta a {q}','{p} takes {w} from {q}':'{p} le quita {w} a {q}',"{q} doesn't have it. {p} gets nothing!":'{q} no la tiene. ¡{p} se queda sin nada!','Nothing left to take from {q}':'{q} ya no tiene cartas','{p}\'s combo was cancelled':'Se canceló el combo de {p}','{c} was cancelled':'Se canceló: {c}','{p} hid the skunk somewhere in the pile':'{p} escondió al zorrillo en algún lugar del mazo','{p} got skunked and is out':'El zorrillo roció a {p} y queda fuera','{p} used a Defuse':'{p} usó Desactivar',
'The skunks are hidden. {p} starts!':'Los zorrillos están escondidos. ¡Empieza {p}!',
'Skunked!':'¡Rociado!','{p} is the last one clean!':'¡{p} es el último limpio!','Everyone else needs a very long bath':'Los demás necesitan un baño muy largo',
'Your cards ({n})':'Tus cartas ({n})','You have no cards':'No tienes cartas','Tap a card to see what it does':'Toca una carta para ver qué hace',
'You have {n} turns to take':'Te tocan {n} turnos','Draw a card':'Robar carta','ends your turn':'termina tu turno','uses up 1 turn':'gasta 1 turno','Play it':'Jugarla','Play 2: steal a random card':'Jugar 2: robar una al azar','Play 3: ask for a card':'Jugar 3: pedir una carta',
'Who?':'¿A quién?','Which card do you want?':'¿Qué carta quieres?','You drew {c}':'Robaste {c}','{p} gave you {c}':'{p} te dio {c}','You gave {p} {c}':'Le diste {c} a {p}','You took {c} from {p}':'Le quitaste {c} a {p}','{p} took {c} from you':'{p} te quitó {c}',
'Top of the pile':'Arriba del mazo','1st':'1.ª','2nd':'2.ª','3rd':'3.ª','Waiting to see if anyone says Nope!':'Esperando por si alguien dice ¡Nel!','{n} left':'te quedan {n}',
'{p} wants a card. Pick one to give:':'{p} quiere una carta. Elige cuál darle:','A SKUNK!':'¡UN ZORRILLO!','Defuse to the rescue!':'¡Desactivar al rescate!','Look at the TV!':'¡Mira la tele!',
'Hide the skunk':'Esconde al zorrillo','Only you know where it goes. Pick a spot in the pile ({n} cards):':'Solo tú sabes dónde queda. Elige un lugar en el mazo ({n} cartas):','On top (next card!)':'Hasta arriba (¡la próxima!)','2nd card':'2.ª carta','3rd card':'3.ª carta','4th card':'4.ª carta','5th card':'5.ª carta','In the middle':'En medio','At the bottom':'Hasta el fondo','Anywhere, surprise me':'Donde sea, sorpresa',
'You got skunked!':'¡El zorrillo te roció!','Watch the rest on the TV, from a safe distance.':'Mira el resto en la tele, a una distancia segura.',
'Time to say Nope!':'Tiempo para decir ¡Nel!','How long everyone has to cancel a card after it is played.':'Cuánto tiempo hay para cancelar una carta después de que se juega.','Deck':'Mazo de cartas','Full deck':'Completo','Short game':'Partida corta','Full deck is the classic game. Short game takes out part of the draw pile.':'El mazo completo es el juego clásico. La partida corta quita parte del mazo.',
'Extra cards':'Cartas extra','Adds Reveal the Future and Bottom Card. Turn off for the classic deck.':'Agrega Revelar el futuro y Carta del fondo. Quítalas para jugar con el mazo clásico.','On':'Sí','Off':'No',
'The bottom card':'La carta del fondo','Keep it':'Quedármela','Put it on top':'Ponerla hasta arriba',"Keep it and you're skunked, unless you have a Defuse!":'¡Si te la quedas te rocía, a menos que tengas Desactivar!',
'Combo: any 5 different cards':'Combo: 5 cartas diferentes','Pick 5 different cards ({n} of 5)':'Elige 5 cartas diferentes ({n} de 5)','Never mind':'Mejor no','Which played card do you want?':'¿Qué carta jugada quieres?',
'Combos':'Combos','Critters':'Animalitos','You can use any cards for these, not just critters. What the cards normally do is ignored.':'Puedes usar cualquier carta, no solo animalitos. Lo que hacen normalmente no cuenta.','How a turn works':'Cómo es un turno','Play as many cards as you want, or none. Then draw 1 card to end your turn.':'Juega las cartas que quieras, o ninguna. Luego roba 1 carta para terminar tu turno.','It plays by itself when you need it.':'Se juega sola cuando la necesitas.'});

/* ---------- host ---------- */
function create(ctx,roster,set){
  const P=ctx.P,on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  const G={phase:'turn',seq:1,order:roster.slice(),cur:0,turns:1,tagged:false,hand:{},out:[],pile:[],disc:[],seen:{},note:{},log:[],pend:null,awayAt:0,job:null};
  const alive=()=>G.order.filter(id=>!G.out.includes(id)),cur=()=>G.order[G.cur];
  const bump=()=>{G.seq++;G.awayAt=0};
  const show=()=>{ctx.draw();ctx.push()};
  // delays run on Date.now (checked in tick) so the site's Pause button freezes them too
  const after=(ms,fn)=>{G.job={at:Date.now()+ms,fn,ms}};
  const log=(k,v)=>{G.log.unshift({k,v:v||{}});G.log.length=Math.min(G.log.length,12)};
  const fmt=e=>t(e.k,Object.fromEntries(Object.entries(e.v).map(([k,x])=>[k,k==='c'||k==='w'?esc(NM(x)):k==='n'?x:esc(name(x))])));
  const nextId=from=>{let i=G.order.indexOf(from);do{i=(i+1)%G.order.length}while(G.out.includes(G.order[i]));return G.order[i]};
  const skunks=()=>G.pile.filter(k=>k==='skunk').length;
  const changed=()=>{G.seen={}};
  const take=(id,k,n=1)=>{for(let i=0;i<n;i++){const j=G.hand[id].indexOf(k);if(j<0)return false;G.hand[id].splice(j,1)}return true};
  const note=(id,k,v)=>{G.note[id]={k,v}};

  function setup(){
    // classic deck: 46 cards + 6 Defuses for 2-5 players. Bigger groups mix in more of the same cards.
    const n=roster.length,mul=n<6?1:n<8?1.5:2,defs=Math.round(6*mul);let deck=[];
    Object.entries(set.extra==='off'?COUNT:{...COUNT,...EXTRA}).forEach(([k,c])=>{for(let i=0;i<Math.round(c*mul);i++)deck.push(k)});
    deck=shuffle(deck);
    roster.forEach(id=>{G.hand[id]=['tomato',...deck.splice(0,7)]});
    G.pile=set.deck==='short'?deck.slice(0,Math.max(5,Math.min(deck.length,n*3))):deck;
    for(let i=0;i<(n<4?2:defs-n);i++)G.pile.push('tomato');
    for(let i=0;i<n-1;i++)G.pile.push('skunk');
    G.pile=shuffle(G.pile);
    G.cur=Math.floor(Math.random()*n);log('The skunks are hidden. {p} starts!',{p:cur()});
    turn();
  }
  function turn(){G.phase='turn';G.pend=null;G.job=null;bump();ctx.timer(set.turn)}
  function endTurn(){
    if(G.turns>1){G.turns--;turn();return}
    G.turns=1;G.tagged=false;G.cur=G.order.indexOf(nextId(cur()));turn();
  }
  function draw(id,bottom,late){
    const k=bottom?G.pile.pop():G.pile.shift();changed();delete G.note[id];
    if(k!=='skunk'){G.hand[id].push(k);note(id,'You drew {c}',{c:k});
      log(late?'{p} ran out of time and draws a card':bottom?'{p} keeps the bottom card':'{p} draws a card',{p:id});SND.pop();endTurn();show();return}
    G.phase='skunk';G.stage=0;G.pend=null;bump();ctx.stop();SND.drum();
    after(2600,()=>{
      G.stage=1;bump();
      if(take(id,'tomato')){G.disc.push('tomato');G.phase='hide';log('{p} used a Defuse',{p:id});SND.splash();ctx.timer(20)}
      else{G.out.push(id);G.disc.push(...G.hand[id],'skunk');G.hand[id]=[];log('{p} got skunked and is out',{p:id});SND.buzz();
        after(3200,()=>{const a=alive();if(a.length<=1){finish(a[0]);return}
          G.turns=1;G.tagged=false;G.cur=G.order.indexOf(nextId(id));turn();show()})}
      show()});
    show();
  }
  function hide(id,pos){
    const n=G.pile.length;const at=pos==='rnd'?Math.floor(Math.random()*(n+1)):pos==='mid'?Math.floor(n/2):pos==='end'?n:Math.max(0,Math.min(n,pos|0));
    G.pile.splice(at,0,'skunk');changed();log('{p} hid the skunk somewhere in the pile',{p:id});SND.whoosh();endTurn();show();
  }
  function finish(w){
    const rest=G.out.slice().reverse();
    ctx.over({title:'{p} is the last one clean!',v:{p:name(w)},sub:'Everyone else needs a very long bath',rows:[w,...rest].map((id,i)=>({id,score:i?'#'+(i+1):'Winner',win:!i}))});
  }
  const played=()=>[...new Set(G.disc)].filter(k=>k!=='skunk').sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b));
  function play(id,d){
    const h=G.hand[id];let A;
    if(d.n===5){ // any 5 different cards: take a card from the played pile
      const ks=[...new Set(Array.isArray(d.ks)?d.ks.map(String):[])],w=String(d.w||'');
      if(ks.length!==5||ks.some(k=>!h.includes(k))||!played().includes(w))return;
      ks.forEach(k=>take(id,k));A={k:ks[0],ks,n:5,q:null,w,at:G.disc.length};G.disc.push(...ks);
    }else{
      const k=String(d.k),n=d.n===3?3:d.n===2?2:1;if(!ORDER.includes(k)||h.filter(x=>x===k).length<n)return;
      if(n===1&&(C[k].pet||k==='tomato'||k==='nuh'))return;
      const needs=n>1||k==='please',q=needs?String(d.q||''):k==='tag'?nextId(id):null;
      if(needs&&(q===id||!alive().includes(q)||!G.hand[q].length))return;
      const w=n===3?String(d.w||''):null;if(n===3&&!ORDER.includes(w))return;
      take(id,k,n);for(let i=0;i<n;i++)G.disc.push(k);A={k,n,q,w};
    }
    delete G.note[id];G.pend={by:id,nuh:[],...A};G.phase='pend';ctx.stop();SND.pop();arm();show();
  }
  const arm=()=>{bump();after(set.nuh*1000,resolve)};
  function nuh(id){
    if(!take(id,'nuh'))return;G.disc.push('nuh');G.pend.nuh.push(id);SND.buzz();arm();show();
  }
  function resolve(){
    const A=G.pend,{by,k,n,q,w}=A;G.pend=null;
    if(A.nuh.length%2){log(n>1?'{p}\'s combo was cancelled':'{c} was cancelled',n>1?{p:by}:{c:k});turn();show();return}
    if(n===5){const i=G.disc.indexOf(w);
      if(i<0)log("It isn't there anymore. {p} gets nothing!",{p:by});
      else{G.disc.splice(i,1);G.hand[by].push(w);note(by,'You took {c}',{c:w});log('{p} takes {w} from the played pile',{p:by,w});SND.ding()}
      turn();show();return}
    if(n===3){
      if(take(q,w)){G.hand[by].push(w);note(by,'You took {c} from {p}',{c:w,p:q});note(q,'{p} took {c} from you',{c:w,p:by});log('{p} takes {w} from {q}',{p:by,q,w});SND.ding()}
      else{log("{q} doesn't have it. {p} gets nothing!",{p:by,q,w});SND.buzz()}
      turn();show();return}
    if(n===2){
      if(!G.hand[q].length)log('Nothing left to take from {q}',{q});
      else{const c=pick(G.hand[q]);take(q,c);G.hand[by].push(c);note(by,'You took {c} from {p}',{c,p:q});note(q,'{p} took {c} from you',{c,p:by});log('{p} steals a card from {q}',{p:by,q});SND.ding()}
      turn();show();return}
    if(k==='tip'){log('{p} skips the draw',{p:by});SND.whoosh();endTurn()}
    else if(k==='tag'){const add=(G.tagged?G.turns:0)+2;G.cur=G.order.indexOf(nextId(by));G.turns=add;G.tagged=true;log('{p} attacks! {q} takes {n} turns!',{p:by,q:cur(),n:add});SND.whoosh();turn()}
    else if(k==='sniff'){G.seen[by]=G.pile.slice(0,3);log('{p} sees the future',{p:by});turn()}
    else if(k==='blow'){G.pile=shuffle(G.pile);changed();log('{p} shuffles the pile',{p:by});SND.whoosh();turn()}
    else if(k==='rev'){alive().forEach(id=>G.seen[id]=G.pile.slice(0,3));log('{p} shows everyone the top 3 cards',{p:by});G.phase='reveal';SND.ding();bump();after(6500,()=>{turn();show()})}
    else if(k==='bot'){G.phase='bottom';bump();ctx.timer(15)}
    else if(!G.hand[q].length){log('Nothing left to take from {q}',{q});turn()}
    else if(k==='please'){G.phase='give';G.give={from:q,to:by};bump();ctx.timer(15)}
    show();
  }
  function give(k){
    const{from,to}=G.give;if(!take(from,k))return;G.hand[to].push(k);
    note(to,'{p} gave you {c}',{c:k,p:from});note(from,'You gave {p} {c}',{c:k,p:to});log('{p} gives {q} a card',{p:from,q:to});SND.ding();turn();show();
  }
  function bottom(id,keep){
    if(keep){draw(id,true);return}
    G.pile.unshift(G.pile.pop());changed();delete G.note[id];log('{p} puts the bottom card on top',{p:id});SND.whoosh();endTurn();show();
  }
  const actor=()=>G.phase==='give'?G.give.from:['turn','hide','bottom'].includes(G.phase)?cur():null;
  function auto(){
    if(G.phase==='turn')draw(cur(),false,true);
    else if(G.phase==='give')give(pick(G.hand[G.give.from]));
    else if(G.phase==='hide')hide(cur(),'rnd');
    else if(G.phase==='bottom')bottom(cur(),G.pile[G.pile.length-1]!=='skunk');
  }
  const pendText=A=>{const v={p:`<u style="text-decoration-color:${P(A.by)?.color}">${esc(name(A.by))}</u>`,c:esc(NM(A.k)),q:A.q?esc(name(A.q)):'',w:A.w?esc(NM(A.w)):''};
    return t(A.n===5?'{p} plays 5 different cards to take {w} from the played pile':A.n===3?'{p} plays 3 {c} cards to ask {q} for: {w}':A.n===2?'{p} plays 2 {c} cards to steal from {q}':A.q?'{p} plays {c} on {q}':'{p} plays {c}',v)};
  const nuhText=A=>t(A.nuh.length%2?'{p} says Nope! Cancelled!':"{p} says Nope! It's back on!",{p:esc(name(A.nuh[A.nuh.length-1]))});
  const bar=()=>{const left=Math.max(0,G.job?G.job.at-Date.now():0);return`<div class="su-bar"><i style="--from:${(left/(set.nuh*1000)).toFixed(3)};animation-duration:${left}ms"></i></div>`};
  function mid(){
    const c=cur(),nm=esc(name(c));
    if(G.phase==='turn')return`<h1>${t("{p}'s turn",{p:nm})}</h1>${G.turns>1?`<span class="pill" style="font-size:22px;background:#f4c542;color:#2a2000">${t('{n} turns to take!',{n:G.turns})}</span>`:''}<h2>${t('Play cards, or draw one to end the turn')}</h2>`;
    if(G.phase==='pend'){const A=G.pend,off=A.nuh.length%2;
      return`<div class="su-act">${A.n===1?big(A.k,170,off?'nope':''):(A.ks||Array(A.n).fill(A.k)).map(k=>card(k,A.n===5?84:104,off?'nope':'')).join('')}${A.nuh.length?big('nuh',170,'pop'):''}</div><h1 style="font-size:clamp(24px,2.5vw,44px)!important">${A.nuh.length?nuhText(A):pendText(A)}</h1><h2>${t('Got a Nope? Tap it now!')}</h2>${bar()}`}
    if(G.phase==='reveal')return`<h1>${t('The next 3 cards!')}</h1><div class="su-act">${G.pile.slice(0,3).map((k,i)=>`<div class="su-ord">${card(k,130,'pop')}${t(['1st','2nd','3rd'][i])}</div>`).join('')}</div>`;
    if(G.phase==='bottom')return`${big('bot',170)}<h1 style="font-size:clamp(24px,2.6vw,46px)!important">${t('{p} is looking at the bottom card…',{p:nm})}</h1>`;
    if(G.phase==='give')return`${big('please',170)}<h1 style="font-size:clamp(24px,2.6vw,46px)!important">${t('{p} is choosing a card to give {q}',{p:esc(name(G.give.from)),q:esc(name(G.give.to))})}</h1>`;
    if(G.phase==='hide')return`${big('tomato',170,'pop')}<h1>${t('Phew! {p} used a Defuse!',{p:nm})}</h1><h2>${t('Now hiding the skunk back in the pile…')}</h2>`;
    return`${S2(SKUNK_,'su-skunk '+(G.stage?'gone':'pop'))}<h1 class="pop">${t(G.stage?'PSSSHHH! {p} got skunked!':'{p} drew a SKUNK!',{p:nm})}</h1><h2>${G.stage?(alive().length>1?t('{n} players still clean',{n:alive().length}):''):t('Do they have a Defuse?')}</h2>`;
  }
  return{
    start(){SND.whoosh();setup()},
    render(){
      const n=skunks(),top=G.disc[G.disc.length-1],act=G.phase==='give'?G.give.from:cur(),tgt=G.phase==='pend'?G.pend.q:G.phase==='give'?G.give.to:null;
      return`<div class="stage" style="gap:16px;justify-content:flex-start">
        <div class="su-lawn">
          <div class="su-pile"><div class="stack">${back(130)}</div><div style="margin-top:8px">${t('Draw pile')}<br>${t(n===1?'{m} cards, 1 skunk':'{m} cards, {n} skunks',{m:G.pile.length,n})}</div></div>
          <div class="su-mid">${mid()}</div>
          <div class="su-pile">${G.phase!=='skunk'&&G.phase!=='pend'&&ctx.left()?ctx.clock():top?card(top,130):`<div class="su-empty">${t('Nothing yet')}</div>`}<div>${G.phase!=='skunk'&&G.phase!=='pend'&&ctx.left()?'':t('Played')}</div></div>
        </div>
        <div class="su-seats">${G.order.map(id=>{const p=P(id),out=G.out.includes(id);return`<div class="su-seat ${out?'out':''} ${!out&&id===act?'turn':''} ${id===tgt?'tgt':''}">${out?STINK:`<i style="background:${p?p.color:'#888'}">${esc((name(id)[0]||'?').toUpperCase())}</i>`}<div style="overflow:hidden"><b style="display:block">${esc(name(id))}</b><small>${out?t('Skunked!'):on(id)?t(G.hand[id].length===1?'1 card':'{n} cards',{n:G.hand[id].length}):t('away')}</small></div>${out?'':`<span class="n">${G.hand[id].length}</span>`}</div>`}).join('')}</div>
        <ul class="su-log">${G.log.slice(0,3).map(e=>`<li>${fmt(e)}</li>`).join('')}</ul></div>`;
    },
    timeout:auto,
    tick(){
      if(window.GN_PAUSED)return;
      if(G.job&&Date.now()>=G.job.at){const f=G.job.fn;G.job=null;f();return}
      const a=actor();if(a&&!on(a)){if(!G.awayAt)G.awayAt=Date.now()+4000;else if(Date.now()>G.awayAt)auto()}else G.awayAt=0;
    },
    msg(p,d){
      const me=p.id;if(d.r!==G.seq||G.out.includes(me))return;
      if(G.phase==='pend'){const L=G.pend.nuh;if(d.a==='nuh'&&me!==(L.length?L[L.length-1]:G.pend.by))nuh(me);return}
      if(actor()!==me)return;
      if(G.phase==='turn'){if(d.a==='draw')draw(me);else if(d.a==='play')play(me,d)}
      else if(G.phase==='give'){if(d.a==='give'&&G.hand[me].includes(d.k))give(d.k)}
      else if(G.phase==='hide'&&d.a==='hide')hide(me,d.pos);
      else if(G.phase==='bottom'&&d.a==='bottom')bottom(me,!!d.keep);
    },
    state(p){
      const me=p.id,A=G.pend;
      if(G.out.includes(me))return{v:G.phase==='skunk'&&cur()===me?'skunk':'out',k:G.stage+'o',stage:1,timed:false};
      const nt=G.note[me];
      const s={r:G.seq,k:G.seq,hand:G.hand[me].slice().sort((a,b)=>ORDER.indexOf(a)-ORDER.indexOf(b)),pile:G.pile.length,sk:skunks(),who:name(cur()),my:cur()===me,turns:G.turns,dk:played(),seen:G.seen[me]||null,
        note:nt?{k:nt.k,c:nt.v.c,p:nt.v.p?name(nt.v.p):''}:null,last:G.log[0]?{k:G.log[0].k,v:Object.fromEntries(Object.entries(G.log[0].v).map(([k,x])=>[k,k==='c'||k==='w'||k==='n'?x:name(x)]))}:null,
        ps:alive().filter(id=>id!==me).map(id=>({id,name:name(id),color:P(id)?.color,n:G.hand[id].length}))};
      if(G.phase==='turn')return{...s,v:'turn',timed:cur()===me};
      if(G.phase==='pend'){const L=A.nuh,last=L.length?L[L.length-1]:A.by;
        return{...s,v:'pend',timed:false,A:{k:A.k,ks:A.ks||null,n:A.n,w:A.w,p:name(A.by),q:A.q?name(A.q):'',off:L.length%2,nuh:L.length?name(last):'',mine:A.by===me,onme:A.q===me},can:last!==me&&G.hand[me].includes('nuh'),ms:G.job?Math.max(0,G.job.at-Date.now()):0,tot:set.nuh*1000}}
      if(G.phase==='give')return{...s,v:G.give.from===me?'give':'wait',to:name(G.give.to),wk:'{p} is choosing a card to give {q}',wv:{p:name(G.give.from),q:name(G.give.to)},timed:G.give.from===me};
      if(G.phase==='reveal')return{...s,v:'wait',wk:'The next 3 cards!',wv:{p:''},timed:false};
      if(G.phase==='bottom')return{...s,v:cur()===me?'bottom':'wait',card:cur()===me?G.pile[G.pile.length-1]:null,wk:'{p} is looking at the bottom card…',wv:{p:name(cur())},timed:cur()===me};
      if(G.phase==='hide')return{...s,v:cur()===me?'hide':'wait',wk:'{p} hides',wv:{p:name(cur())},timed:cur()===me};
      return{...s,v:cur()===me?'skunk':'wait',stage:G.stage,wk:G.stage?'PSSSHHH! {p} got skunked!':'{p} drew a SKUNK!',wv:{p:name(cur())},timed:false};
    }
  };
}

/* ---------- phone ---------- */
const handHTML=(S,sel,title)=>`<div class="secret su-sec"><span class="cover">${t('Tap to peek')}</span><small>${title||t('Your cards ({n})',{n:S.hand.length})}</small><div class="su-hand">${kinds(S.hand).map(([k,n])=>card(k,0,(sel instanceof Set?sel.has(k):sel===k)?'sel':'','button',`data-k="${k}"`,n>1?`<em class="x" style="font-style:normal">×${n}</em>`:'')).join('')||`<small>${t('You have no cards')}</small>`}</div></div>`;
const bindHand=(el,fn)=>el.querySelectorAll('.su-hand [data-k]').forEach(b=>b.onclick=e=>{e.stopPropagation();fn(b.dataset.k)});
const logLine=l=>{if(!l)return'';const v={};Object.entries(l.v).forEach(([k,x])=>v[k]=k==='c'||k==='w'?esc(NM(x)):esc(x));return t(l.k,v)};
const noteHTML=S=>S.note?`<div class="su-note">${card(S.note.c,52)}<span>${t(S.note.k,{c:esc(NM(S.note.c)),p:esc(S.note.p)})}</span></div>`:'';
const seenHTML=S=>S.seen?`<div class="su-info"><b>${t('Top of the pile')}</b><div class="su-peek">${S.seen.map((k,i)=>`<div>${card(k,78)}${t(['1st','2nd','3rd'][i])}</div>`).join('')}</div></div>`:'';
const hid=(el,api)=>{if(api.mem.hid){const s=el.querySelector('.secret');if(s)s.classList.add('hidden')}};
// card guide: every card, grouped by type. Opens over any phone screen, and warns you when the game needs you.
let LS=null,guide=null;
const GB=()=>`<button class="su-gb" type="button">📖 ${t('Card guide')}</button>`;
const alertText=S=>!S?'':S.v==='pend'&&S.can?'Stop that card with Nope!':S.v==='turn'&&S.my?'Your turn! Tap to go back':S.v==='give'?'Pick a card to give':S.v==='hide'?'Hide the skunk':S.v==='bottom'?'The bottom card':'';
function closeGuide(){if(guide){clearInterval(guide.iv);guide.remove();guide=null}}
function guideAlert(){if(!guide)return;const a=guide.querySelector('.al'),x=alertText(LS);a.hidden=!x;a.textContent=x?t(x):''}
function openGuide(){
  closeGuide();const hand=LS&&LS.hand||[],own=k=>{const n=hand.filter(x=>x===k).length;return n?`<i class="own">${t('You have {n}',{n})}</i>`:''};
  guide=document.createElement('div');guide.className='su-guide';
  const row=k=>`<div class="gr">${card(k,84)}<div>${own(k)}<p><b>${esc(X(C[k].d))}</b></p><p>${esc(X(C[k].x))}</p></div></div>`;
  guide.innerHTML=`<header><b>${t('Card guide')}</b><button type="button" class="cl">✕ ${t('Back to the game')}</button></header><button type="button" class="al" hidden></button>
    <section><h3>${t('How a turn works')}</h3><p>${t('Play as many cards as you want, or none. Then draw 1 card to end your turn.')}</p></section>
    ${['skunk',...ORDER].filter(k=>!C[k].pet).map(k=>`<section style="--c:${C[k].c}"><h3>${ICO[k]} ${esc(NM(k))}</h3>${row(k)}</section>`).join('')}
    <section><h3>🐾 ${t('Critters')}</h3><div class="pets">${ORDER.filter(k=>C[k].pet).map(k=>`<div>${card(k,84)}${own(k)}</div>`).join('')}</div><p><b>${esc(X(PETD))}</b></p></section>
    <section><h3>${t('Combos')}</h3>${COMBO.map(([i,a,b])=>`<div class="gr"><span class="ci">${i}</span><div><p><b>${esc(X(a))}</b></p><p>${esc(X(b))}</p></div></div>`).join('')}<p>${t('You can use any cards for these, not just critters. What the cards normally do is ignored.')}</p></section>`;
  document.body.appendChild(guide);guide.querySelectorAll('.cl,.al').forEach(b=>b.onclick=closeGuide);
  guide.iv=setInterval(()=>{if(!document.querySelector('#gv'))closeGuide()},400);guideAlert();
}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.su-gb'))openGuide()});
const phone={render(S,api,el){
  LS=S;guideAlert();
  const lock=()=>el.querySelectorAll('button:not(.su-gb)').forEach(b=>b.disabled=true);
  const send=d=>{lock();api.sure({...d,r:S.r})};
  const pileTxt=S.v==='out'?'':t(S.sk===1?'{m} cards, 1 skunk':'{m} cards, {n} skunks',{m:S.pile,n:S.sk});
  const top=(txt,mine)=>`<div class="su-top ${mine?'me':''}"><div><b>${txt}</b>${t('Draw pile')}: ${pileTxt}</div>${GB()}</div>`;
  if(S.v==='out'||(S.v==='skunk'&&S.stage)){el.innerHTML=`<div class="center">${S2(SKUNK_).replace('<svg','<svg style="width:190px"')}<h1>${t('You got skunked!')}</h1><p class="muted" style="font-size:18px">${t('Watch the rest on the TV, from a safe distance.')}</p>${GB()}</div>`;return}
  if(S.v==='skunk'){el.innerHTML=`<div class="center">${S2(SKUNK_).replace('<svg','<svg class="shake" style="width:230px"')}<h1 style="font-size:46px">${t('A SKUNK!')}</h1><p style="font-size:20px;margin:0">${S.hand.includes('tomato')?t('Defuse to the rescue!'):t('Look at the TV!')}</p></div>`;return}
  if(S.v==='hide'){
    const n=S.pile,o=[[0,'On top (next card!)'],[1,'2nd card'],[2,'3rd card'],[3,'4th card'],[4,'5th card']].filter(x=>x[0]<n);
    if(n>6)o.push(['mid','In the middle']);o.push(['end','At the bottom'],['rnd','Anywhere, surprise me']);
    el.innerHTML=`<div class="center" style="justify-content:flex-start">${S2(SKUNK_).replace('<svg','<svg style="width:110px"')}<h1>${t('Hide the skunk')}</h1><p class="muted" style="font-size:17px;margin:0">${t('Only you know where it goes. Pick a spot in the pile ({n} cards):',{n})}</p><div class="su-spots">${o.map(([v,l])=>`<button data-p="${v}">${t(l)}</button>`).join('')}</div>${GB()}</div>`;
    el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const v=b.dataset.p;send({a:'hide',pos:isNaN(+v)?v:+v})});return}
  if(S.v==='bottom'){
    el.innerHTML=`<div class="center" style="justify-content:flex-start"><h1>${t('The bottom card')}</h1>${big(S.card,210)}${S.card==='skunk'?`<p class="err" style="margin:0;font-size:18px">${t("Keep it and you're skunked, unless you have a Defuse!")}</p>`:''}<div class="su-spots"><button class="${S.card==='skunk'?'':'pri'}" data-b="1">${t('Keep it')}</button><button class="${S.card==='skunk'?'pri':''}" data-b="0">${t('Put it on top')}</button></div>${GB()}</div>`;
    el.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>send({a:'bottom',keep:b.dataset.b==='1'}));return}
  if(S.v==='give'){el.innerHTML=`${top(t('{p} wants a card. Pick one to give:',{p:esc(S.to)}),true)}${handHTML(S)}`;bindHand(el,k=>send({a:'give',k}));hid(el,api);return}
  if(S.v==='pend'){const A=S.A,v={p:esc(A.p),q:esc(A.q),c:esc(NM(A.k)),w:A.w?esc(NM(A.w)):''};
    const txt=t(A.n===5?'{p} plays 5 different cards to take {w} from the played pile':A.n===3?'{p} plays 3 {c} cards to ask {q} for: {w}':A.n===2?'{p} plays 2 {c} cards to steal from {q}':A.q?'{p} plays {c} on {q}':'{p} plays {c}',v);
    const nuhs=S.hand.filter(k=>k==='nuh').length;
    el.innerHTML=`<div class="su-info" style="align-items:center;text-align:center">${A.n===1?big(A.k,190,A.off?'nope':''):`<div class="su-peek">${(A.ks||Array(A.n).fill(A.k)).map(k=>card(k,A.n===5?58:84,A.off?'nope':'')).join('')}</div>`}<b>${txt}</b>${A.nuh?`<span class="err">${t(A.off?'{p} says Nope! Cancelled!':"{p} says Nope! It's back on!",{p:esc(A.nuh)})}</span>`:''}<div class="su-bar"><i style="--from:${(S.ms/S.tot).toFixed(3)};animation-duration:${S.ms}ms"></i></div></div>
      ${S.can?`<button class="wide su-nuh" id="nuh">${esc(NM('nuh'))}<small style="display:block;font-size:15px">${t('{n} left',{n:nuhs})}</small></button>`:`<p class="muted" style="text-align:center;margin:0">${t('Waiting to see if anyone says Nope!')}</p>`}${handHTML(S)}${GB()}`;
    const b=el.querySelector('#nuh');if(b)b.onclick=()=>send({a:'nuh'});bindHand(el,()=>{});hid(el,api);return}
  if(S.v==='turn'&&S.my){
    let sel=null,step=null,q=null,five=null;const have=k=>S.hand.filter(x=>x===k).length;
    const targets=S.ps.filter(p=>p.n),canFive=kinds(S.hand).length>=5&&S.dk.length>0;
    const go=(n,qid,w)=>send({a:'play',k:sel,n,q:qid,w});
    const draw=()=>{
      let info='';
      if(five)info=five.size<5?`<b>${t('Pick 5 different cards ({n} of 5)',{n:five.size})}</b><button class="wide" id="nv">${t('Never mind')}</button>`
        :`<b>${t('Which played card do you want?')}</b><div class="su-hand">${S.dk.map(k=>card(k,0,'','button',`data-f="${k}"`)).join('')}</div><button class="wide" id="nv">${t('Never mind')}</button>`;
      else if(step&&step.want)info=`<b>${t('Which card do you want?')}</b><div class="su-hand">${ORDER.map(k=>card(k,0,'','button',`data-w="${k}"`)).join('')}</div>`;
      else if(step)info=`<b>${t('Who?')}</b><div class="list">${targets.map(p=>`<button data-q="${p.id}"><i style="background:${p.color}"></i>${esc(p.name)}<span class="muted" style="margin-left:auto">${t(p.n===1?'1 card':'{n} cards',{n:p.n})}</span></button>`).join('')}</div>`;
      else if(sel){const c=C[sel],n=have(sel);
        info=`<div class="su-look">${big(sel,168)}<div>${c.x?`<span>${esc(X(c.x))}</span>`:''}${!c.pet&&sel!=='tomato'&&sel!=='nuh'&&(sel!=='please'||targets.length)?`<button class="pri wide" data-n="1">${t('Play it')}</button>`:''}</div></div>`
          +(targets.length&&n>=2?`<button class="wide su-cb" data-n="2">${t('Play 2: steal a random card')}</button>`:'')+(targets.length&&n>=3?`<button class="wide su-cb" data-n="3">${t('Play 3: ask for a card')}</button>`:'')}
      el.innerHTML=`${top(S.turns>1?`${t('Your turn!')} ${t('You have {n} turns to take',{n:S.turns})}`:t('Your turn!'),true)}${sel||five?'':noteHTML(S)}${seenHTML(S)}
        ${info?`<div class="su-info">${info}</div>`:''}${handHTML(S,five||sel)}${info?'':`<p class="muted" style="margin:0;text-align:center">${t('Tap a card to see what it does')}</p>${canFive?`<button class="wide su-cb" id="cf">${t('Combo: any 5 different cards')}</button>`:''}`}
        <button class="${sel||five?'':'pri'} wide ${sel||five?'':'su-draw'}" id="dr" style="min-height:66px">${t('Draw a card')}<small style="display:block;font-size:14px;opacity:.85">${t(S.turns>1?'uses up 1 turn':'ends your turn')}</small></button>`;
      bindHand(el.querySelector('.su-sec'),k=>{if(five){if(five.has(k))five.delete(k);else if(five.size<5)five.add(k)}else sel=sel===k&&!step?null:k;step=null;draw();if(five?five.size===5:sel)scrollTo(0,0)});
      el.querySelector('#dr').onclick=()=>send({a:'draw'});
      const cf=el.querySelector('#cf'),nv=el.querySelector('#nv');if(cf)cf.onclick=()=>{five=new Set();draw()};if(nv)nv.onclick=()=>{five=null;draw()};
      el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>send({a:'play',n:5,ks:[...five],w:b.dataset.f}));
      el.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const n=+b.dataset.n;
        if(n===1&&sel!=='please')return go(1);
        if(targets.length===1){q=targets[0].id;if(n===3){step={n,want:1};draw()}else go(n,q)}else{step={n};draw()}});
      el.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{q=b.dataset.q;if(step.n===3){step.want=1;draw()}else go(step.n,q)});
      el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>go(3,q,b.dataset.w));
      hid(el,api);
    };
    draw();return}
  // waiting: browse your own cards while others play
  let sel=null;const wait=S.v==='wait'&&S.wk!=='{p} hides'?t(S.wk,{p:esc(S.wv.p),q:esc(S.wv.q||'')}):S.v==='wait'?t('Phew! {p} used a Defuse!',{p:esc(S.wv.p)}):t("{p}'s turn",{p:esc(S.who)});
  const draw=()=>{el.innerHTML=`${top(wait)}${S.last?`<p class="muted" style="margin:0;text-align:center">${logLine(S.last)}</p>`:''}${sel?'':noteHTML(S)}${seenHTML(S)}${sel?`<div class="su-info"><div class="su-look">${big(sel,168)}<div>${esc(X(C[sel].x))}</div></div></div>`:''}${handHTML(S,sel)}${sel?'':`<p class="muted" style="margin:0;text-align:center">${t('Tap a card to see what it does')}</p>`}`;
    bindHand(el,k=>{sel=sel===k?null:k;draw();if(sel)scrollTo(0,0)});hid(el,api)};
  draw();
}};

/* ---------- bots: only use what their own phone would show ---------- */
const WORTH={tomato:9,nuh:7,tip:6,tag:6,bot:4,sniff:4,rev:3,blow:3,please:3};
function bot(S){
  const r=S.r,has=k=>S.hand.includes(k);
  if(S.v==='pend'){if(!S.can)return null;const A=S.A;
    const want=A.mine?A.off&&A.k!=='blow':A.off?false:A.onme;
    return Math.random()<(want?.65:A.off||A.nuh?0:.06)?{a:'nuh',r}:null}
  if(S.v==='give')return{a:'give',r,k:S.hand.slice().sort((a,b)=>(WORTH[a]||1)-(WORTH[b]||1))[0]};
  if(S.v==='hide'){const x=Math.random();return{a:'hide',r,pos:x<.3?0:x<.5?1+Math.floor(Math.random()*3):x<.65?'end':'rnd'}}
  if(S.v==='bottom')return{a:'bottom',r,keep:S.card!=='skunk'};
  if(S.v!=='turn'||!S.my)return null;
  const risk=S.seen?(S.seen[0]==='skunk'?1:0):S.sk/S.pile,use=k=>({a:'play',k,r});
  const tg=S.ps.filter(p=>p.n).sort((a,b)=>b.n-a.n),q=tg.length?(Math.random()<.5?tg[0]:pick(tg)).id:null;
  if(risk>0&&q){
    const m=kinds(S.hand).filter(([k,n])=>C[k].pet&&n>=2);
    if(m.length&&Math.random()<(has('tomato')?.3:.8)){const[k,n]=m[0];return n>=3?{a:'play',k,n:3,q,w:has('tomato')?'nuh':'tomato',r}:{a:'play',k,n:2,q,r}}
    if(!has('tomato')&&S.dk.includes('tomato')){const ks=kinds(S.hand).map(x=>x[0]).sort((a,b)=>(WORTH[a]||1)-(WORTH[b]||1)).slice(0,5);if(ks.length===5&&Math.random()<.7)return{a:'play',n:5,ks,w:'tomato',r}}
    if(has('please')&&Math.random()<.3)return{...use('please'),q}}
  const scared=risk===1||risk>(has('tomato')?.34:.16);
  if(scared){
    if(!S.seen)for(const k of['sniff','rev'])if(has(k))return use(k);
    for(const k of risk===1?['tag','tip','bot','blow']:['tag','tip'])if(has(k)&&(risk===1||Math.random()<.7))return use(k)}
  return{a:'draw',r};
}

registerGame({id:'skunk',name:'Surprise Skunk',tag:'Draw cards, dodge the skunks, last one clean wins.',players:[2,10],art:ART,
  how:['Everyone gets <b>1 Defuse and 7 cards</b>. Your cards are only on your phone. The TV shows the draw pile, with <b>Skunks</b> hidden in it: one fewer than the number of players.','On your turn, play as many cards as you want, or none. Then <b>draw 1 card</b> to end your turn.','Draw a <b>Skunk</b> without a Defuse and you\'re out. With a <b>Defuse</b> you stay in, and you secretly hide the Skunk back in the pile.','<b>Combos:</b> any 2 of the same card steal a random card, any 3 of the same let you ask for a card, and 5 different cards take any played card.','Hold a <b>Nope</b>? Tap it fast to stop someone\'s card. Forgot what a card does? Tap <b>Card guide</b> on your phone.','Last player still in wins.'],
  howEs:['Todos reciben <b>1 Desactivar y 7 cartas</b>. Tus cartas solo están en tu teléfono. La tele muestra el mazo, con <b>Zorrillos</b> escondidos: uno menos que el número de jugadores.','En tu turno, juega las cartas que quieras, o ninguna. Luego <b>roba 1 carta</b> para terminar tu turno.','Si robas un <b>Zorrillo</b> sin Desactivar, quedas fuera. Con <b>Desactivar</b> sigues en juego y escondes al Zorrillo en el mazo en secreto.','<b>Combos:</b> 2 cartas iguales, las que sean, roban una al azar; 3 iguales te dejan pedir una carta; y 5 diferentes toman cualquier carta ya jugada.','¿Tienes un <b>¡Nel!</b>? Tócalo rápido para detener la carta de alguien. ¿No recuerdas qué hace una carta? Toca <b>Guía de cartas</b> en tu teléfono.','Gana el último que siga en juego.'],
  settings:[{k:'deck',label:'Deck',help:'Full deck is the classic game. Short game takes out part of the draw pile.',opts:[['full','Full deck'],['short','Short game']],def:'full'},
    {k:'extra',label:'Extra cards',help:'Adds Reveal the Future and Bottom Card. Turn off for the classic deck.',opts:[['on','On'],['off','Off']],def:'on'},
    {k:'turn',label:'Time per turn',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec'],[60,'60 sec']],def:45},
    {k:'nuh',label:'Time to say Nope!',help:'How long everyone has to cancel a card after it is played.',opts:[[3,'3 sec'],[5,'5 sec'],[8,'8 sec']],def:5}],
  bot,create,phone});
})();
