/* Pigeon Plaza: dozens of identical pigeons wander a town square on the TV. Each player secretly steers
   one of them from their phone. Blend in, grab crumbs at the glowing bread pile, and SHOO any pigeon
   that moves like a player. Shoo a real pigeon and you've just shown everyone where you are. */
(()=>{
const WW=1600,WH=900,SPD=78,FR=95,STN=[[300,250],[1300,250],[300,690],[1300,690]];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="0" y="0" width="120" height="90" fill="#d9cfbf"/><path d="M0 30h120M0 60h120M40 0v90M80 0v90" stroke="#c4b8a4" stroke-width="2"/><circle cx="60" cy="45" r="16" fill="#8fc6e8" stroke="#fff" stroke-width="3"/>${[[22,24,1],[96,22,-1],[30,70,1],[94,68,-1],[62,78,1]].map(([x,y,d])=>`<g transform="translate(${x} ${y}) scale(${d} 1)"><ellipse rx="10" ry="7" fill="#8a93a3"/><circle cx="7" cy="-6" r="5" fill="#6b7586"/><path d="M11-6l4 1-4 1z" fill="#e8a23a"/><circle cx="8" cy="-7" r="1.2" fill="#111"/><path d="M-9 0l-6 3 6 1z" fill="#5d6677"/></g>`).join('')}<ellipse cx="22" cy="24" rx="17" ry="14" fill="none" stroke="#e85d4a" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`;

function drawBird(c,b,now){
  const walk=b.state==='walk'||b.flee;
  const bob=walk?Math.sin(now/90+b.ph)*2.2:0;
  const peck=b.state==='peck'?Math.max(0,Math.sin(now/110+b.ph))*7:0;
  c.save();c.translate(b.x,b.y);
  c.fillStyle='rgba(0,0,0,.16)';c.beginPath();c.ellipse(0,15,15,5,0,0,7);c.fill();
  if(b.out){c.rotate(Math.PI/2.2)}
  c.scale(b.dir,1);c.translate(0,bob*.5);
  // legs
  c.strokeStyle='#d77a4a';c.lineWidth=2.4;const lg=walk?Math.sin(now/90+b.ph)*4:0;
  c.beginPath();c.moveTo(-3,6);c.lineTo(-3+lg,14);c.moveTo(3,6);c.lineTo(3-lg,14);c.stroke();
  // tail + body
  c.fillStyle='#5d6677';c.beginPath();c.moveTo(-12,0);c.lineTo(-22,4);c.lineTo(-12,7);c.fill();
  c.fillStyle='#8a93a3';c.beginPath();c.ellipse(0,0,15,10,0,0,7);c.fill();
  c.fillStyle='#727c8d';c.beginPath();c.ellipse(-3,-1,9,6,-.2,0,7);c.fill();
  // neck sheen + head
  c.save();c.translate(10,-8+peck);c.rotate(peck*.05);
  c.fillStyle='#5e9a8a';c.beginPath();c.ellipse(-2,4,5,5,0,0,7);c.fill();
  c.fillStyle='#6b7586';c.beginPath();c.arc(0,0,6.5,0,7);c.fill();
  c.fillStyle='#e8a23a';c.beginPath();c.moveTo(5,-1);c.lineTo(11,1);c.lineTo(5,2.5);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(2,-1.8,2.2,0,7);c.fill();c.fillStyle='#111';c.beginPath();c.arc(2.4,-1.8,1.2,0,7);c.fill();
  c.restore();
  c.restore();
}

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const G={round:0,rounds:+set.rounds,phase:'play',score:{},crumbs:{},birds:[],me:{},inp:{},cool:{},acc:{},active:0,switchAt:0,puffs:[],feed:[],res:null,raf:0,last:0};
  roster.forEach(id=>G.score[id]=0);
  const ids=()=>roster.filter(id=>P(id));
  const alive=()=>ids().filter(id=>G.me[id]&&!G.me[id].out);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const rpt=()=>[rnd(80,WW-80),rnd(90,WH-60)];
  function newRound(){
    G.round++;G.phase='play';G.puffs=[];G.feed=[];G.res=null;G.active=Math.floor(Math.random()*4);G.switchAt=Date.now()+9000;
    const n=+set.crowd||40;G.birds=[];
    for(let i=0;i<n;i++){const [x,y]=rpt();G.birds.push({x,y,dir:Math.random()<.5?1:-1,state:'idle',until:Date.now()+rnd(0,2500),ph:rnd(0,6),pid:null,out:false,tx:x,ty:y})}
    shuffle(G.birds).slice(0,ids().length).forEach((b,i)=>{const id=ids()[i];b.pid=id;G.me[id]=b;G.crumbs[id]=0;G.acc[id]=0;G.cool[id]=0;G.inp[id]={x:0,y:0}});
    ctx.timer(+set.time);SND.whoosh();
  }
  function pickTarget(b,bias){
    if(Math.random()<bias){const s=Math.random()<.55?STN[G.active]:pick(STN);return[s[0]+rnd(-50,50),s[1]+rnd(-40,40)]}
    // short hops most of the time, like real pigeons
    if(Math.random()<.7)return[Math.max(80,Math.min(WW-80,b.x+rnd(-260,260))),Math.max(90,Math.min(WH-60,b.y+rnd(-180,180)))];
    return rpt();
  }
  function ai(b,now,bias){
    if(b.state==='walk'){const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy);if(d<6||now>b.until){b.state=Math.random()<.45?'peck':'idle';b.until=now+rnd(900,3800);return[0,0]}return[dx/d,dy/d]}
    if(now>b.until){[b.tx,b.ty]=pickTarget(b,bias);b.state='walk';b.until=now+9000}
    return[0,0];
  }
  function step(dt,now){
    if(now>G.switchAt){let a;do{a=Math.floor(Math.random()*4)}while(a===G.active);G.active=a;G.switchAt=now+rnd(8000,12000)}
    for(const b of G.birds){
      if(b.out)continue;
      let v=[0,0],spd=SPD;
      if(b.flee&&now<b.flee){const dx=b.tx-b.x,dy=b.ty-b.y,d=Math.hypot(dx,dy)||1;v=[dx/d,dy/d];spd=SPD*2.6}
      else if(b.flee){b.flee=0;b.state='idle';b.until=now+800}
      else if(b.pid&&!(P(b.pid)&&P(b.pid).bot)){const i=G.inp[b.pid]||{x:0,y:0};const m=Math.hypot(i.x,i.y);
        if(m>.3){v=[i.x/m,i.y/m];b.state='walk'}else{b.state=b.pk&&now<b.pk?'peck':'idle'}}
      else{v=ai(b,now,b.pid?.6:.28);
        if(b.pid&&now>(b.nextShoo||0)){b.nextShoo=now+rnd(9000,16000);if(Math.random()<.35)shoo(b.pid,true)}}
      if(v[0]||v[1]){b.x+=v[0]*spd*dt;b.y+=v[1]*spd*dt;if(Math.abs(v[0])>.15)b.dir=v[0]>0?1:-1}
      // fountain and walls
      const fx=b.x-WW/2,fy=b.y-WH/2,fd=Math.hypot(fx,fy);if(fd<FR){b.x=WW/2+fx/fd*FR;b.y=WH/2+fy/fd*FR}
      b.x=Math.max(40,Math.min(WW-40,b.x));b.y=Math.max(60,Math.min(WH-30,b.y));
      // crumbs at the glowing bread pile
      if(b.pid){const s=STN[G.active];if(Math.hypot(b.x-s[0],b.y-s[1])<75){G.acc[b.pid]+=dt;if(G.acc[b.pid]>=1.5){G.acc[b.pid]=0;G.crumbs[b.pid]++;G.score[b.pid]++;G.dirtyScore=true}}}
    }
  }
  function shoo(id,isBot){
    if(G.phase!=='play')return;const me=G.me[id];if(!me||me.out)return;const now=Date.now();
    if(now<(G.cool[id]||0))return;G.cool[id]=now+5000;
    G.puffs.push({x:me.x,y:me.y,t:now});
    let best=null,bd=80;for(const b of G.birds){if(b===me||b.out)continue;const d=Math.hypot(b.x-me.x,b.y-me.y);if(d<bd){bd=d;best=b}}
    if(!best){SND.pop();return}
    if(best.pid){best.out=true;G.score[id]+=3;SND.crack();G.feed.unshift({t:now,txt:t('{a} shooed {b}!',{a:esc(name(id)),b:esc(name(best.pid))})});G.dirtyScore=true;
      const v=P(best.pid);if(v)ctx.pushOne(v);
      if(alive().length<=1&&ids().length>1)setTimeout(endRound,1200)}
    else{best.flee=now+900;const a=Math.atan2(best.y-me.y,best.x-me.x);best.tx=best.x+Math.cos(a)*240;best.ty=best.y+Math.sin(a)*240;best.dir=Math.cos(a)>0?1:-1;SND.buzz()}
    const p=P(id);if(p&&!isBot)ctx.pushOne(p);
  }
  function endRound(){
    if(G.phase!=='play')return;G.phase='res';ctx.stop();
    alive().forEach(id=>G.score[id]+=2);
    G.res={survivors:alive()};SND.fanfare();ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='res')return;
    if(G.round>=G.rounds){const best=Math.max(...ids().map(id=>G.score[id]));
      ctx.over({title:'Top pigeon',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:G.score[id]===1?'1 point':'{n} points',sv:{n:G.score[id]},win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  function paint(c,now){
    // square
    c.fillStyle='#d9cfbf';c.fillRect(0,0,WW,WH);
    c.strokeStyle='#c9bda9';c.lineWidth=2;for(let x=0;x<WW;x+=80){c.beginPath();c.moveTo(x,40);c.lineTo(x,WH);c.stroke()}for(let y=40;y<WH;y+=80){c.beginPath();c.moveTo(0,y);c.lineTo(WW,y);c.stroke()}
    // hedge and lamps along the top
    c.fillStyle='#4f8a46';c.fillRect(0,0,WW,44);for(let x=30;x<WW;x+=70){c.beginPath();c.arc(x,40,26,Math.PI,0);c.fill()}
    // bread piles
    STN.forEach((s,i)=>{const on=i===G.active;c.save();c.translate(s[0],s[1]);
      if(on){c.fillStyle=`rgba(244,197,66,${.25+.12*Math.sin(now/250)})`;c.beginPath();c.ellipse(0,0,95,62,0,0,7);c.fill()}
      c.strokeStyle=on?'#e8a23a':'#b9ad98';c.lineWidth=4;c.setLineDash([10,8]);c.beginPath();c.ellipse(0,0,78,52,0,0,7);c.stroke();c.setLineDash([]);
      c.fillStyle=on?'#c98a3a':'#bba88c';for(let k=0;k<7;k++){c.beginPath();c.ellipse(Math.cos(k*.9)*22,Math.sin(k*1.7)*10,9,6,k,0,7);c.fill()}
      c.restore()});
    // fountain
    c.fillStyle='#b7ab95';c.beginPath();c.arc(WW/2,WH/2,FR-6,0,7);c.fill();
    c.fillStyle='#8fc6e8';c.beginPath();c.arc(WW/2,WH/2,FR-18,0,7);c.fill();
    c.fillStyle='#fff';c.globalAlpha=.6;for(let k=0;k<3;k++){const r=(now/30+k*25)%60;c.beginPath();c.arc(WW/2,WH/2,r,0,7);c.strokeStyle='#fff';c.lineWidth=2;c.stroke()}c.globalAlpha=1;
    c.fillStyle='#b7ab95';c.beginPath();c.arc(WW/2,WH/2,16,0,7);c.fill();
    // birds, back to front
    const show=G.phase==='res';
    [...G.birds].sort((a,b)=>a.y-b.y).forEach(b=>{
      if((b.out||show)&&b.pid){const col=P(b.pid)?P(b.pid).color:'#000';c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.ellipse(b.x,b.y+4,26,20,0,0,7);c.stroke()}
      drawBird(c,b,now);
      if((b.out||show)&&b.pid){c.font='700 20px Fredoka,sans-serif';c.textAlign='center';c.fillStyle='#1f1f1f';c.fillText(name(b.pid)+(b.out?' 💫':''),b.x,b.y-26)}
    });
    // shoo puffs give the shooer away
    G.puffs=G.puffs.filter(p=>now-p.t<900);G.puffs.forEach(p=>{const k=(now-p.t)/900;c.globalAlpha=1-k;c.fillStyle='#fff';for(let i=0;i<8;i++){const a=i*Math.PI/4;c.beginPath();c.arc(p.x+Math.cos(a)*(20+60*k),p.y+Math.sin(a)*(14+40*k),6+6*(1-k),0,7);c.fill()}c.globalAlpha=1});
  }
  function loop(){
    const cv=document.getElementById('pz');if(!cv){G.raf=0;return}
    const now=Date.now(),dt=Math.min(.05,(now-(G.last||now))/1000);G.last=now;
    if(G.phase==='play')step(dt,now);
    paint(cv.getContext('2d'),now);
    if(G.dirtyScore){G.dirtyScore=false;const sb=document.getElementById('pzsb');if(sb)sb.innerHTML=board();const f=document.getElementById('pzfeed');if(f)f.innerHTML=feed()}
    G.raf=requestAnimationFrame(loop);
  }
  const board=()=>ids().map(id=>ctx.chip(P(id),G.me[id]&&G.me[id].out?'out':'',` <em>${G.score[id]}</em>`)).join('');
  const feed=()=>G.feed.slice(0,3).map(f=>`<div class="pzf">${f.txt}</div>`).join('');
  return{
    start(){newRound()},
    destroy(){cancelAnimationFrame(G.raf);G.raf=0},
    render(){
      const s=G.res?G.res.survivors:[];
      return`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><div class="chips" id="pzsb">${board()}</div><span class="sp"></span>${G.phase==='play'?ctx.clock():''}</div>
        <div class="plaza"><canvas id="pz" width="${WW}" height="${WH}"></canvas><div class="pzfeed" id="pzfeed">${feed()}</div>
        ${G.phase==='res'?`<div class="pzres"><h1>${t('Round over!')}</h1><p>${s.length?t('Still blending in: {p} (+2 each)',{p:s.map(id=>esc(name(id))).join(', ')}):t('Nobody survived!')}</p><button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next round')}</button></div>`:''}</div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next;if(!G.raf){G.last=Date.now();G.raf=requestAnimationFrame(loop)}},
    key(e){if(G.phase==='res'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){endRound()},
    left(p){if(G.inp[p.id])G.inp[p.id]={x:0,y:0}},
    msg(p,d){
      const id=p.id;
      if(d.a==='mv'&&G.phase==='play'){const x=+d.x||0,y=+d.y||0;G.inp[id]={x:Math.max(-1,Math.min(1,x)),y:Math.max(-1,Math.min(1,y))};return}
      if(d.a==='peck'&&G.phase==='play'&&G.me[id]){G.me[id].pk=Date.now()+1400;return}
      if(d.a==='shoo')return shoo(id);
      if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id,b=G.me[me];
      if(G.phase==='res')return{v:'res',k:G.round+'r',timed:false,score:G.score[me]||0,survived:!!(b&&!b.out),last:G.round>=G.rounds};
      if(!b)return{v:'wait',k:'w'};
      const cool=Math.max(0,(G.cool[me]||0)-Date.now());
      return{v:b.out?'out':'play',k:G.round+(b.out?'o':'p'),cool,crumbs:G.crumbs[me]||0,score:G.score[me]||0,round:G.round,rounds:G.rounds,bk:Math.floor(Date.now()/5000)};
    }
  };
}

const phone={
  render(S,api,el){
    clearInterval(api.mem.iv);
    if(S.v==='wait'){el.innerHTML=`<div class="center"><h1>${t('Next round soon…')}</h1></div>`;return}
    if(S.v==='out'){el.innerHTML=`<div class="center"><h1>${t('You got shooed! 💫')}</h1><p class="muted" style="font-size:18px">${t('Watch the TV and see who else gets caught.')}</p><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div></div>`;return}
    if(S.v==='res'){el.innerHTML=`<div class="center"><h1>${S.survived?t('You blended in! +2'):t('Round over')}</h1><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div><p class="muted">${t('Eyes on the TV!')}</p>${S.me.vip?`<button class="pri wide" id="nx">${t(S.last?'See final scores':'Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};return}
    el.innerHTML=`<p class="muted" style="margin:0;text-align:center">${t('Find your pigeon: move a little and watch the TV. Act natural!')}</p>
      <div class="joy" id="joy"><div class="knob" id="knob"></div></div>
      <div class="row2"><button class="wide" id="peck" style="min-height:64px;font-size:20px">🐦 ${t('Peck')}</button><button class="pri wide" id="shoo" style="min-height:64px;font-size:22px;background:#e85d4a;border-color:#e85d4a">💨 ${t('Shoo!')}</button></div>
      <p class="muted" style="margin:0;text-align:center;font-size:14px">${t('Shoo the pigeon next to yours. A player is out (+3 for you). A real pigeon just flaps off, and everyone saw where you are.')}</p>`;
    const joy=el.querySelector('#joy'),knob=el.querySelector('#knob');let last=0,cur={x:0,y:0},sent={x:9,y:9};
    const send=(force)=>{const now=Date.now();if(!force&&now-last<90)return;if(Math.abs(cur.x-sent.x)<.05&&Math.abs(cur.y-sent.y)<.05&&!force)return;last=now;sent={...cur};api.send({a:'mv',x:+cur.x.toFixed(2),y:+cur.y.toFixed(2)})};
    const setFrom=e=>{const r=joy.getBoundingClientRect(),tp=e.touches?e.touches[0]:e;let x=(tp.clientX-r.left-r.width/2)/(r.width/2),y=(tp.clientY-r.top-r.height/2)/(r.height/2);const m=Math.hypot(x,y);if(m>1){x/=m;y/=m}
      cur={x,y};knob.style.transform=`translate(${x*r.width*.35}px,${y*r.height*.35}px)`;send()};
    const stop=()=>{cur={x:0,y:0};knob.style.transform='';send(true);setTimeout(()=>send(true),120)};
    joy.addEventListener('touchstart',e=>{e.preventDefault();setFrom(e)},{passive:false});joy.addEventListener('touchmove',e=>{e.preventDefault();setFrom(e)},{passive:false});joy.addEventListener('touchend',stop);
    let down=false;joy.onmousedown=e=>{down=true;setFrom(e)};window.onmousemove=e=>{if(down)setFrom(e)};window.onmouseup=()=>{if(down){down=false;stop()}};
    // keep re-sending while held (the relay can drop a message)
    api.mem.iv=setInterval(()=>{if(cur.x||cur.y)send(true)},400);
    el.querySelector('#peck').onclick=()=>api.send({a:'peck'});
    const sh=el.querySelector('#shoo');sh.onclick=()=>{api.send({a:'shoo'});sh.disabled=true;setTimeout(()=>{if(sh.isConnected)sh.disabled=false},5000)};
    if(S.cool>0){sh.disabled=true;setTimeout(()=>{if(sh.isConnected)sh.disabled=false},S.cool)}
  },
  update(S,api,el){}
};

registerGame({id:'pigeon',name:'Pigeon Plaza',tag:'You are one of 40 identical pigeons. Blend in, grab crumbs, shoo the players.',players:[2,12],art:ART,
  how:['The TV shows a town square full of identical pigeons. <b>One of them is you</b>, and you steer it with the joystick on your phone. Nobody else knows which one.','Move a little and watch the TV to find yourself, but <b>act natural</b>: walk, stop and peck like the real pigeons do.','Stand in the <b>glowing bread pile</b> to collect crumbs (+1 each). The pile moves around the square.','Think a pigeon next to you is a player? Tap <b>Shoo!</b> Catch a player for +3 and they\'re out for the round. Shoo a real pigeon and the puff shows everyone where you are.','Still in the crowd when time runs out? +2. Most points after all rounds wins.'],
  howEs:['La tele muestra una plaza llena de palomas idénticas. <b>Una de ellas eres tú</b>, y la mueves con el joystick de tu teléfono. Nadie más sabe cuál.','Muévete un poco y mira la tele para encontrarte, pero <b>actúa natural</b>: camina, detente y picotea como las palomas de verdad.','Párate en el <b>montón de pan que brilla</b> para juntar migajas (+1 cada una). El montón cambia de lugar.','¿Crees que la paloma de al lado es un jugador? Toca <b>¡Fuera!</b> Si atrapas a un jugador ganas +3 y queda fuera de la ronda. Si espantas a una paloma de verdad, la nubecita muestra a todos dónde estás.','¿Sigues entre la multitud al terminar el tiempo? +2. Gana quien tenga más puntos al final.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds']],def:3},{k:'time',label:'Round length',opts:[[60,'60 sec'],[90,'90 sec'],[120,'2 min']],def:90},{k:'crowd',label:'Pigeons in the square',opts:[[30,'30'],[40,'40'],[55,'55']],def:40}],
  bot(){return null},create,phone});
})();
