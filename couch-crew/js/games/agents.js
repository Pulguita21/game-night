/* Word Agents: two teams, 25 words on the TV. Each team's Handler secretly knows which words are theirs
   and gives one-word clues. Teammates guess on their phones. Avoid the other team's words and the Trap. */
(()=>{
const W=(en,es)=>({en,es});
const BANK=[
 ['apple','manzana'],['moon','luna'],['ship','barco'],['tiger','tigre'],['piano','piano'],['castle','castillo'],['rocket','cohete'],['bridge','puente'],['shadow','sombra'],['crown','corona'],
 ['ghost','fantasma'],['pirate','pirata'],['honey','miel'],['glass','vaso'],['snow','nieve'],['desert','desierto'],['robot','robot'],['dragon','dragón'],['chair','silla'],['window','ventana'],
 ['island','isla'],['doctor','doctor'],['circus','circo'],['clock','reloj'],['key','llave'],['forest','bosque'],['engine','motor'],['bank','banco'],['school','escuela'],['bottle','botella'],
 ['camera','cámara'],['diamond','diamante'],['volcano','volcán'],['ninja','ninja'],['soup','sopa'],['cheese','queso'],['parrot','loro'],['shark','tiburón'],['spider','araña'],['circle','círculo'],
 ['battery','batería'],['music','música'],['wheel','rueda'],['ring','anillo'],['star','estrella'],['comet','cometa'],['ice','hielo'],['fire','fuego'],['wind','viento'],['storm','tormenta'],
 ['garden','jardín'],['mirror','espejo'],['ladder','escalera'],['blanket','cobija'],['pillow','almohada'],['dream','sueño'],['beach','playa'],['wave','ola'],['sand','arena'],['shell','concha'],
 ['knight','caballero'],['queen','reina'],['king','rey'],['witch','bruja'],['giant','gigante'],['mouse','ratón'],['cat','gato'],['dog','perro'],['horse','caballo'],['cow','vaca'],
 ['milk','leche'],['bread','pan'],['egg','huevo'],['chocolate','chocolate'],['pepper','pimienta'],['lemon','limón'],['banana','plátano'],['tomato','tomate'],['corn','maíz'],['bean','frijol'],
 ['train','tren'],['plane','avión'],['bus','autobús'],['bike','bici'],['road','camino'],['map','mapa'],['ticket','boleto'],['hotel','hotel'],['camp','campamento'],['tent','tienda'],
 ['phone','teléfono'],['letter','carta'],['stamp','sello'],['paper','papel'],['pencil','lápiz'],['book','libro'],['story','cuento'],['secret','secreto'],['spy','espía'],['code','código'],
 ['gold','oro'],['silver','plata'],['coin','moneda'],['treasure','tesoro'],['map','plano'],['bomb','bomba'],['laser','láser'],['alien','extraterrestre'],['planet','planeta'],['sun','sol'],
 ['heart','corazón'],['hand','mano'],['eye','ojo'],['nose','nariz'],['tooth','diente'],['hair','pelo'],['shoe','zapato'],['hat','sombrero'],['glove','guante'],['scarf','bufanda'],
 ['party','fiesta'],['cake','pastel'],['candle','vela'],['balloon','globo'],['gift','regalo'],['game','juego'],['ball','pelota'],['goal','gol'],['team','equipo'],['medal','medalla'],
 ['jungle','selva'],['river','río'],['mountain','montaña'],['cave','cueva'],['lake','lago'],['farm','granja'],['city','ciudad'],['tower','torre'],['wall','muro'],['door','puerta'],
 ['nurse','enfermera'],['chef','cocinero'],['police','policía'],['farmer','granjero'],['artist','artista'],['clown','payaso'],['magic','magia'],['wand','varita'],['potion','poción'],['crystal','cristal'],
 ['night','noche'],['morning','mañana'],['winter','invierno'],['summer','verano'],['rain','lluvia'],['cloud','nube'],['rainbow','arcoíris'],['thunder','trueno'],['fog','niebla'],['ocean','océano'],
].map(([en,es])=>W(en,es));
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><g font-family="Fredoka,sans-serif" font-weight="700" font-size="9" text-anchor="middle">${[0,1,2].map(r=>[0,1,2,3].map(c=>{const col=[['#e85d4a','#fff','#2f7fd8','#fff'],['#fff','#2f7fd8','#fff','#e85d4a'],['#2f2f2f','#fff','#e85d4a','#fff']][r][c];return`<rect x="${8+c*27}" y="${8+r*24}" width="24" height="20" rx="4" fill="${col}" stroke="#ccc"/>`}).join('')).join('')}</g><g transform="translate(86 52)"><circle r="16" fill="#1d2b3a"/><rect x="-14" y="-6" width="28" height="7" rx="3" fill="#111"/><circle cx="-6" cy="-3" r="3" fill="#9cd"/><circle cx="6" cy="-3" r="3" fill="#9cd"/><path d="M-18-10h36" stroke="#111" stroke-width="4"/><path d="M-12-10l4-10h16l4 10" fill="#111"/></g></svg>`;
const TEAMN={r:'Red',b:'Blue'};
let gameNo=0;

function create(ctx,roster,set){
  gameNo++;
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  // teams: alternate (or picked by the leader); Handlers are random
  const sh=roster.slice();const team={r:[],b:[]};if(set.tm)sh.forEach(id=>team[set.tm[id]==='b'?'b':'r'].push(id));else sh.forEach((id,i)=>team[i%2?'b':'r'].push(id));
  const handler={r:pick(team.r),b:pick(team.b)}; // Guy 2026-12-25: Handlers are picked at random each game
  const teamOf=id=>team.r.includes(id)?'r':'b';
  const first=Math.random()<.5?'r':'b',other=x=>x==='r'?'b':'r';
  const words=shuffle(BANK).filter((w,i,a)=>a.findIndex(x=>x.en===w.en||x.es===w.es)===i).slice(0,25);
  const key=shuffle([...Array(first==='r'?9:8).fill('r'),...Array(first==='b'?9:8).fill('b'),...Array(7).fill('n'),'x']);
  const G={turn:first,phase:'clue',clue:null,left:0,rev:Array(25).fill(false),winner:null,why:'',log:[],picks:{}};
  const tt=+set.timer||0;
  const remain=x=>key.filter((k,i)=>k===x&&!G.rev[i]).length;
  function timer(){if(tt)ctx.timer(G.phase==='clue'?tt:tt);else ctx.stop()}
  function switchTurn(){G.turn=other(G.turn);G.phase='clue';G.clue=null;G.left=0;G.picks={};timer()}
  function end(w,why){G.winner=w;G.why=why;G.phase='end';ctx.stop();SND.fanfare();ctx.draw();ctx.push();
    setTimeout(()=>{const rows=[...team[w],...team[other(w)]].map(id=>({id,score:t(TEAMN[teamOf(id)])+(id===handler[teamOf(id)]?' · '+t('Handler'):''),win:teamOf(id)===w}));
      ctx.over({title:'{t} team wins!',v:{t:t(TEAMN[w])},sub:why,rows})},4500)}
  function reveal(i,by){
    if(G.rev[i])return;G.rev[i]=true;const k=key[i];G.log.push({i,k,by});G.picks={};
    if(k==='x'){SND.crack();end(other(G.turn),'The other team found the Trap!');return}
    if(remain('r')===0){end('r','Found all their words');return}
    if(remain('b')===0){end('b','Found all their words');return}
    if(k===G.turn){SND.pop();G.left--;if(G.left===0)switchTurn()}
    else{k==='n'?SND.buzz():SND.buzz();switchTurn()}
  }
  return{
    start(){timer();SND.whoosh()},
    render(){
      const T=G.turn,tc=T==='r'?'#e85d4a':'#2f7fd8';
      const roster=x=>`<div class="ateam ${x}"><b>${t(TEAMN[x])} · ${t('{n} left',{n:remain(x)})}</b><div class="chips" style="justify-content:center">${team[x].map(id=>ctx.chip(P(id),id===handler[x]?'turn':'',id===handler[x]?` <em>${t('Handler')}</em>`:'')).join('')}</div></div>`;
      const grid=`<div class="agrid">${words.map((w,i)=>{const k=key[i],r=G.rev[i]||G.phase==='end';const votes=Object.values(G.picks).filter(v=>v===i).length;
        return`<div class="aw ${r?'k'+k:''} ${G.rev[i]?'rev':''} ${G.phase==='end'&&!G.rev[i]?'ghost':''}">${esc(L(w))}${votes?`<i>${'●'.repeat(votes)}</i>`:''}${k==='x'&&r?'<span>💣</span>':''}</div>`}).join('')}</div>`;
      const status=G.phase==='end'?`<div class="banner pop" style="background:${G.winner==='r'?'#e85d4a':'#2f7fd8'};border-color:transparent;color:#fff">${t('{t} team wins!',{t:t(TEAMN[G.winner])})} ${esc(t(G.why))}</div>`
        :G.phase==='clue'?`<div class="banner" style="background:${tc};border-color:transparent;color:#fff">${t('{t} team: your Handler {p} is thinking of a clue…',{t:t(TEAMN[T]),p:esc(name(handler[T]))})}</div>`
        :`<div class="banner" style="background:${tc};border-color:transparent;color:#fff">${t('Clue:')} <b style="font-size:1.25em;letter-spacing:1px">${esc(G.clue.w.toUpperCase())} · ${G.clue.n===0?'∞':G.clue.n}</b> &nbsp; ${t('{n} guesses left',{n:G.left>50?'∞':G.left})}</div>`;
      return`<div class="topline">${status}<span class="sp"></span>${tt&&G.phase!=='end'?ctx.clock():''}</div>
        <div class="alay">${roster('r')}${grid}${roster('b')}</div>`;
    },
    timeout(){if(G.phase==='clue'||G.phase==='guess'){switchTurn();ctx.draw();ctx.push()}},
    msg(p,d){
      const id=p.id,tm=teamOf(id);
      if(G.phase==='clue'&&d.a==='clue'&&id===handler[G.turn]){
        const w=String(d.w||'').trim().split(/\s+/)[0].slice(0,24);const n=Math.max(0,Math.min(9,d.n|0));
        if(!w)return;if(words.some((x,i)=>!G.rev[i]&&(norm(x.en)===norm(w)||norm(x.es)===norm(w)))){p.err=t("That word is on the board. Pick another clue.");ctx.pushOne(p);return}
        p.err='';G.clue={w,n,team:G.turn};G.left=n===0?99:n+1;G.phase='guess';G.picks={};SND.pop();timer();
      }else if(G.phase==='guess'&&tm===G.turn&&id!==handler[G.turn]){
        if(d.a==='pick'&&d.i>=0&&d.i<25&&!G.rev[d.i]){
          // one guesser: reveal at once. More: reveal when half the guessers agree
          G.picks[id]=d.i;const gs=team[tm].filter(x=>x!==handler[tm]&&P(x)&&P(x).connected);
          const agree=gs.filter(x=>G.picks[x]===d.i).length;
          if(agree*2>=gs.length||gs.length<=1)reveal(d.i,id);else SND.pop();
        }else if(d.a==='stop'&&G.log.some(l=>l.by&&teamOf(l.by)===tm&&l.k===tm)){switchTurn()}
        else if(d.a==='stop'&&G.clue){switchTurn()}
        else return;
      }else return;
      ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,tm=teamOf(me),isH=handler[tm]===me;
      const base={team:tm,handler:isH,turn:G.turn,words:words.map(L),rev:G.rev,gl:G.left,clue:G.clue,rr:remain('r'),rb:remain('b'),err:p.err||'',bk:G.log.length+':'+Object.keys(G.picks).length};
      if(isH)Object.assign(base,{key});else base.shown=G.rev.map((r,i)=>r?key[i]:null);
      if(G.phase==='end')return{...base,v:'end',k:'end',key,timed:false,winner:G.winner};
      return{...base,v:G.phase,k:G.phase+':'+G.turn+':'+G.log.length,mine:G.picks[me]??null,timed:!!tt};
    }
  };
}

const phone={
  render(S,api,el){draw(S,api,el)},
  update(S,api,el){draw(S,api,el)}
};
// long words on the small phone board: smaller text, and a soft hyphen near the middle so they never break mid-letter at random
const shy=w=>{w=String(w);const fs=w.length>11?9:w.length>8?10:11;let h=esc(w);
  if(w.length>8&&!/\s/.test(w)){const m=Math.round(w.length/2);let c=m;for(let d=0;d<4;d++){if(/[aeiouáéíóú]/i.test(w[m+d-1]||'')&&!/[aeiouáéíóú]/i.test(w[m+d]||'')){c=m+d;break}if(/[aeiouáéíóú]/i.test(w[m-d-1]||'')&&!/[aeiouáéíóú]/i.test(w[m-d]||'')){c=m-d;break}}h=esc(w.slice(0,c))+'&shy;'+esc(w.slice(c))}
  return`<span class="awt" style="font-size:${fs}px">${h}</span>`};
function draw(S,api,el){
  const T=S.turn,my=S.team===T,col={r:'#e85d4a',b:'#2f7fd8'};
  const head=`<div class="card" style="border-left:8px solid ${col[S.team]}"><b>${t('You are on the {t} team',{t:t(TEAMN[S.team])})}${S.handler?' · '+t('Handler'):''}</b><div class="muted">${t('Red {a} left · Blue {b} left',{a:S.rr,b:S.rb})}</div></div>`;
  const known=S.key||S.shown;
  const canPick=S.v==='guess'&&my&&!S.handler;
  const grid=`<div class="agrid ph">${S.words.map((w,i)=>{const k=known&&known[i];return`<button class="aw ${k?'k'+k:''} ${S.rev[i]?'rev':''} ${S.mine===i?'mine':''}" data-w="${i}" ${canPick&&!S.rev[i]?'':'disabled'}>${shy(w)}${k==='x'?' 💣':''}</button>`}).join('')}</div>`;
  let top='';
  if(S.v==='end')top=`<h1>${t('{t} team wins!',{t:t(TEAMN[S.winner])})}</h1>`;
  else if(S.v==='clue'&&my&&S.handler)top=`<h2 style="margin:0">${t('Give your team a one-word clue and a number')}</h2>
    <div class="row2"><input id="cw" maxlength="24" placeholder="${t('One word')}" autocomplete="off" style="font-size:20px"><select id="cn" style="font-size:20px;max-width:90px">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<option value="${n}">${n===0?'∞':n}</option>`).join('')}</select></div>
    <button class="pri wide" id="send">${t('Send clue')}</button>${S.err?`<div class="err">${esc(S.err)}</div>`:''}<p class="muted" style="margin:0">${t('Colored words are yours. Avoid the other team and the 💣 Trap!')}</p>`;
  else if(S.v==='clue')top=`<h2 style="margin:0">${t('Waiting for the {t} Handler\'s clue…',{t:t(TEAMN[T])})}</h2>`;
  else if(canPick)top=`<h2 style="margin:0">${t('Clue:')} <b>${esc(S.clue.w.toUpperCase())} · ${S.clue.n===0?'∞':S.clue.n}</b></h2><p class="muted" style="margin:0">${t('Talk it over, then tap a word. {n} guesses left.',{n:S.gl>50?'∞':S.gl})}</p>`;
  else top=`<h2 style="margin:0">${t('Clue:')} <b>${esc(S.clue.w.toUpperCase())} · ${S.clue.n===0?'∞':S.clue.n}</b></h2><p class="muted" style="margin:0">${S.handler&&my?t("Your team is guessing. No hints, Handler!"):t('The {t} team is guessing.',{t:t(TEAMN[T])})}</p>`;
  const v=api.mem.cw;
  // Guy 2026-12-25: a clear Done button right under the clue, not hidden below the board
  el.innerHTML=`${head}${top}${canPick?`<button class="pri wide" id="stop" style="background:#11201c;border-color:#11201c;min-height:52px;font-size:19px">✋ ${t('Done guessing')}</button>`:''}${grid}`;
  const cw=el.querySelector('#cw');if(cw&&v)cw.value=v;if(cw)cw.oninput=()=>api.mem.cw=cw.value;
  const s=el.querySelector('#send');if(s)s.onclick=()=>{const w=cw.value.trim();if(!w)return;api.mem.cw='';api.send({a:'clue',w,n:+el.querySelector('#cn').value})};
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>api.send({a:'pick',i:+b.dataset.w}));
  const st=el.querySelector('#stop');if(st)st.onclick=()=>{st.disabled=true;api.send({a:'stop'})};
}

registerGame({id:'agents',timers:false,teams:{keys:[['r','Red'],['b','Blue']],min:2},name:'Word Agents',tag:'Two teams, one-word clues, and a Trap you must not touch.',players:[4,12],art:ART,
  how:['Players split into <b>Red</b> and <b>Blue</b>. Each team has a <b>Handler</b> whose phone shows which of the 25 words on the TV belong to their team.','On your team\'s turn, the Handler sends a <b>one-word clue and a number</b>, like "OCEAN 2", that links that many of your words.','Teammates talk it over and tap words on their phones. Your word? Keep going (up to the number + 1). A neutral word or the other team\'s word ends your turn.','First team to find all their words wins. Touch the <b>💣 Trap</b> and your team loses instantly!'],
  howEs:['Los jugadores se dividen en <b>Rojo</b> y <b>Azul</b>. Cada equipo tiene un <b>Enlace</b> cuyo teléfono muestra cuáles de las 25 palabras de la tele son de su equipo.','En el turno de tu equipo, el Enlace manda <b>una pista de una palabra y un número</b>, como "OCÉANO 2", que conecta esa cantidad de palabras suyas.','Los compañeros lo hablan y tocan palabras en su teléfono. ¿Es suya? Sigan (hasta el número + 1). Una palabra neutral o del otro equipo termina su turno.','Gana el primer equipo que encuentre todas sus palabras. ¡Si tocan la <b>💣 Trampa</b>, pierden al instante!'],
  settings:[{k:'timer',label:'Turn timer',opts:[[0,'Off'],[90,'90 sec'],[120,'2 min'],[180,'3 min']],def:0}],
  create,phone});
})();
