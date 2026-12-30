/* Poll Party: two teams guess the most popular answers to a made-up survey.
   Made for mixed rooms: the TV shows every question and answer in English AND Spanish,
   each phone reads in its own language, and a typed answer matches in either language. */
(()=>{
// [points, English, Spanish, ...extra words that also count]
const Q=[
 {q:['Name something people bring to a picnic','Algo que la gente lleva a un pícnic'],a:[[31,'Sandwiches','Sándwiches','sandwich','torta','tortas'],[22,'Blanket','Cobija','manta','mantel','tablecloth'],[17,'Drinks','Bebidas','soda','refresco','juice','jugo','water','agua'],[12,'Fruit','Fruta','watermelon','sandia','apple','manzana'],[9,'Chips','Papitas','papas','botana','snacks'],[6,'Basket','Canasta','cesta']]},
 {q:['Name something you find in a kitchen drawer','Algo que encuentras en un cajón de la cocina'],a:[[34,'Spoons','Cucharas','silverware','cubiertos','utensils','forks','tenedores'],[21,'Knives','Cuchillos','knife'],[15,'Batteries','Pilas','baterias'],[12,'Rubber bands','Ligas','ligas','gomas'],[9,'Scissors','Tijeras'],[6,'Takeout menus','Menús','menus','menu']]},
 {q:['Name a reason you might be late to work','Una razón para llegar tarde al trabajo'],a:[[36,'Traffic','Tráfico','trafico','transito','accident','choque'],[24,'Overslept','Me quedé dormido','sleep','dormido','alarm','alarma','despertador'],[14,'Car trouble','El carro','car','carro','coche','auto','flat','llanta'],[11,'Kids','Los niños','children','ninos','hijos'],[8,'Weather','El clima','clima','rain','lluvia','snow','nieve'],[5,'Bus','Autobús','train','tren','camion']]},
 {q:['Name an animal you would see on a farm','Un animal que verías en una granja'],a:[[32,'Cow','Vaca'],[23,'Pig','Cerdo','puerco','marrano','cochino'],[18,'Chicken','Gallina','hen','pollo','rooster','gallo'],[12,'Horse','Caballo'],[8,'Sheep','Borrego','oveja','lamb'],[5,'Goat','Chivo','cabra']]},
 {q:['Name something people do on their birthday','Algo que la gente hace en su cumpleaños'],a:[[33,'Eat cake','Comer pastel','cake','pastel','torta','tarta'],[25,'Party','Fiesta','celebrate','celebrar'],[16,'Open gifts','Abrir regalos','gifts','regalos','presents'],[11,'Go out to eat','Salir a comer','restaurant','restaurante','dinner','cena'],[8,'Blow out candles','Soplar las velas','candles','velas'],[5,'Sing','Cantar','mañanitas','mananitas','song']]},
 {q:['Name something you take to the beach','Algo que llevas a la playa'],a:[[30,'Towel','Toalla'],[25,'Sunscreen','Bloqueador','sunblock','protector','bloqueador solar','bronceador'],[16,'Umbrella','Sombrilla','paraguas'],[12,'Cooler','Hielera','nevera'],[9,'Sunglasses','Lentes de sol','lentes','gafas','shades'],[6,'Chair','Silla']]},
 {q:['Name a food people put hot sauce on','Una comida a la que le ponen salsa picante'],a:[[35,'Tacos','Tacos','taco'],[20,'Eggs','Huevos','egg','huevo'],[15,'Pizza','Pizza'],[13,'Chips','Papitas','papas','fries'],[9,'Wings','Alitas','chicken','pollo'],[6,'Fruit','Fruta','mango','pepino','cucumber']]},
 {q:['Name something you do before going to bed','Algo que haces antes de dormir'],a:[[38,'Brush teeth','Lavarme los dientes','teeth','dientes','cepillar'],[20,'Shower','Bañarme','bath','bano','banarme','ducha'],[16,'Look at my phone','Ver el celular','phone','celular','telefono'],[11,'Watch TV','Ver la tele','tv','tele','television'],[8,'Pray','Rezar','orar'],[5,'Read','Leer','book','libro']]},
 {q:['Name a job where you wear a uniform','Un trabajo donde usas uniforme'],a:[[30,'Police','Policía','cop','officer','policia'],[22,'Nurse','Enfermera','enfermero','doctor','medico'],[18,'Firefighter','Bombero','fireman'],[12,'Soldier','Soldado','military','militar','army','ejercito'],[10,'Mail carrier','Cartero','mailman','postal'],[6,'Chef','Cocinero','cook','chef']]},
 {q:['Name something that makes a baby cry','Algo que hace llorar a un bebé'],a:[[34,'Hungry','Hambre','hunger','food','comida','milk','leche'],[24,'Dirty diaper','Pañal sucio','diaper','panal'],[17,'Tired','Sueño','sleepy','cansado'],[12,'Loud noise','Ruido','noise','ruido fuerte'],[8,'Teething','Los dientes','teeth','dientes'],[5,'Shots','Vacunas','vacuna','shot','doctor']]},
 {q:['Name a fruit that is yellow','Una fruta amarilla'],a:[[44,'Banana','Plátano','platano','guineo'],[26,'Lemon','Limón amarillo','limon'],[12,'Pineapple','Piña','pina','ananas'],[9,'Mango','Mango'],[5,'Pear','Pera'],[4,'Apple','Manzana amarilla','manzana']]},
 {q:['Name something people lose all the time','Algo que la gente pierde todo el tiempo'],a:[[39,'Keys','Llaves','key','llave'],[22,'Phone','Celular','telefono','cell'],[14,'Remote','Control remoto','control','remote control'],[11,'Glasses','Lentes','anteojos','gafas'],[8,'Socks','Calcetines','sock','calcetin'],[6,'Wallet','Cartera','billetera']]},
 {q:['Name a place where you have to be quiet','Un lugar donde hay que estar callado'],a:[[37,'Library','Biblioteca'],[26,'Church','Iglesia','misa','mass'],[14,'Hospital','Hospital'],[10,'Movie theater','Cine','movies','theater'],[8,'School','Escuela','classroom','salon','test','examen'],[5,'Funeral','Funeral','velorio']]},
 {q:['Name something you put on a hot dog','Algo que le pones a un hot dog'],a:[[34,'Ketchup','Cátsup','catsup','ketchup','salsa de tomate'],[27,'Mustard','Mostaza'],[14,'Onions','Cebolla','onion','cebollas'],[11,'Relish','Pepinillos','pickles','relish'],[8,'Chili','Chili','chile'],[6,'Cheese','Queso']]},
 {q:['Name a sport played with a ball','Un deporte que se juega con pelota'],a:[[35,'Soccer','Fútbol','futbol','soccer ball'],[24,'Basketball','Básquetbol','basquet','basketball','baloncesto'],[17,'Baseball','Béisbol','beisbol'],[11,'American football','Fútbol americano','americano','nfl'],[8,'Volleyball','Voleibol','volley','voli'],[5,'Tennis','Tenis']]},
 {q:['Name something you see at a wedding','Algo que ves en una boda'],a:[[30,'Cake','Pastel','torta'],[26,'Bride','Novia','dress','vestido'],[16,'Rings','Anillos','ring','anillo'],[12,'Flowers','Flores','flower','flor','bouquet','ramo'],[10,'Dancing','Baile','dance','bailar'],[6,'Priest','Padre','sacerdote','pastor']]},
 {q:['Name something that gets hot','Algo que se pone caliente'],a:[[33,'Stove','Estufa','oven','horno'],[22,'Sun','Sol'],[17,'Coffee','Café','cafe','tea','te'],[12,'Car','Carro','coche','engine','motor'],[10,'Iron','Plancha'],[6,'Phone','Celular','laptop','computer','computadora']]},
 {q:['Name something you buy at the grocery store every week','Algo que compras cada semana en el súper'],a:[[37,'Milk','Leche'],[23,'Bread','Pan'],[16,'Eggs','Huevos','egg','huevo'],[12,'Tortillas','Tortillas','tortilla'],[7,'Fruit','Fruta','bananas','platanos'],[5,'Meat','Carne','chicken','pollo']]},
 {q:['Name something people are afraid of','Algo a lo que la gente le tiene miedo'],a:[[31,'Spiders','Arañas','spider','arana'],[22,'Snakes','Víboras','snake','vibora','serpiente','culebra'],[18,'Heights','Las alturas','height','alturas'],[13,'The dark','La oscuridad','dark','oscuridad'],[9,'Ghosts','Fantasmas','ghost','fantasma'],[7,'Clowns','Payasos','clown','payaso']]},
 {q:['Name a reason people go to the doctor','Una razón para ir al doctor'],a:[[35,'Sick','Enfermedad','enfermo','flu','gripa','gripe','cold','resfriado'],[22,'Checkup','Chequeo','revision','physical'],[17,'Pain','Dolor','hurt','duele'],[12,'Fever','Fiebre','temperature','temperatura'],[8,'Shots','Vacunas','vaccine','vacuna'],[6,'Broken bone','Hueso roto','broken','fracture','fractura']]},
 {q:['Name something you find in a purse','Algo que encuentras en una bolsa de mujer'],a:[[30,'Wallet','Cartera','billetera','money','dinero'],[24,'Makeup','Maquillaje','lipstick','labial','pintalabios'],[17,'Keys','Llaves','key','llave'],[12,'Phone','Celular','telefono'],[10,'Gum','Chicle','candy','dulces'],[7,'Tissues','Pañuelos','kleenex','panuelos']]},
 {q:['Name a holiday where families eat a big meal','Una fiesta donde las familias comen mucho'],a:[[42,'Thanksgiving','Día de Acción de Gracias','accion de gracias','gracias','turkey','pavo'],[30,'Christmas','Navidad','nochebuena','christmas eve'],[12,'Easter','Pascua','semana santa'],[8,'New Year','Año Nuevo','ano nuevo','new years'],[5,'Fourth of July','Cuatro de julio','4th of july','independence','independencia'],[3,'Mother\'s Day','Día de las Madres','madres','mothers day']]},
 {q:['Name something that has wheels','Algo que tiene ruedas'],a:[[36,'Car','Carro','coche','auto'],[24,'Bike','Bicicleta','bicycle','bici'],[14,'Skateboard','Patineta','skates','patines'],[11,'Bus','Autobús','camion','autobus'],[9,'Shopping cart','Carrito','cart','carrito del super'],[6,'Stroller','Carriola','carreola','cochecito']]},
 {q:['Name something kids ask for at the store','Algo que los niños piden en la tienda'],a:[[38,'Candy','Dulces','dulce','chocolate'],[25,'Toys','Juguetes','toy','juguete'],[13,'Ice cream','Helado','nieve','paleta'],[11,'Chips','Papitas','papas','snacks'],[8,'Soda','Refresco','soda','juice','jugo'],[5,'Gum','Chicle']]},
 {q:['Name a pet that lives in a cage or tank','Una mascota que vive en jaula o pecera'],a:[[34,'Fish','Pez','pescado','goldfish','pececito','peces'],[24,'Hamster','Hámster','hamster'],[16,'Bird','Pájaro','parrot','perico','loro','pajaro'],[12,'Turtle','Tortuga'],[8,'Snake','Víbora','serpiente','vibora'],[6,'Rabbit','Conejo','bunny']]},
 {q:['Name something you do at a party','Algo que haces en una fiesta'],a:[[36,'Dance','Bailar','dancing','baile'],[24,'Eat','Comer','food','comida'],[16,'Drink','Tomar','beber','drinks','bebidas'],[12,'Talk','Platicar','hablar','chat'],[7,'Play games','Jugar','games','juegos'],[5,'Sing','Cantar','karaoke']]},
 {q:['Name a word you might yell at a soccer game','Algo que gritas en un partido de fútbol'],a:[[45,'Goal','Gol','gooool'],[18,'Referee','Árbitro','ref','arbitro','arbitro vendido'],[14,'Pass it','Pásala','pass','pasala','pasa'],[10,'Shoot','Tira','tirale','dispara','chuta'],[8,'Come on','Vamos','lets go','dale'],[5,'Offside','Fuera de lugar','fuera']]},
 {q:['Name something you wear in winter','Algo que usas en invierno'],a:[[36,'Coat','Abrigo','jacket','chamarra','chaqueta'],[22,'Gloves','Guantes','glove','guante','mittens'],[17,'Scarf','Bufanda'],[13,'Hat','Gorro','beanie','gorra'],[7,'Boots','Botas','boot','bota'],[5,'Sweater','Suéter','sueter','hoodie','sudadera']]},
 {q:['Name something people do on a long car ride','Algo que haces en un viaje largo en carro'],a:[[30,'Sleep','Dormir','nap'],[26,'Listen to music','Escuchar música','music','musica','sing','cantar'],[16,'Eat snacks','Comer botanas','snacks','eat','comer','botana'],[12,'Look at phone','Ver el celular','phone','celular'],[10,'Play games','Jugar','games','juegos','i spy','veo veo'],[6,'Talk','Platicar','hablar']]},
 {q:['Name something that is red','Algo que es rojo'],a:[[29,'Apple','Manzana'],[24,'Fire truck','Camión de bomberos','firetruck','bomberos'],[18,'Strawberry','Fresa','strawberries','fresas'],[13,'Stop sign','Señal de alto','stop','alto'],[10,'Blood','Sangre'],[6,'Tomato','Tomate','jitomate']]},
 {q:['Name something you see in the sky','Algo que ves en el cielo'],a:[[31,'Sun','Sol'],[26,'Clouds','Nubes','cloud','nube'],[18,'Moon','Luna'],[12,'Stars','Estrellas','star','estrella'],[8,'Birds','Pájaros','bird','pajaro','pajaros'],[5,'Airplane','Avión','plane','avion']]},
 {q:['Name a breakfast food','Una comida de desayuno'],a:[[30,'Eggs','Huevos','egg','huevo','huevos rancheros'],[22,'Pancakes','Hot cakes','hotcakes','panqueques','waffles'],[18,'Cereal','Cereal'],[13,'Bacon','Tocino'],[10,'Chilaquiles','Chilaquiles'],[7,'Toast','Pan tostado','tostada','bread','pan']]},
];
const TEAMS={a:{n:'Lime',c:'#3aa64a',e:'🍋'},b:{n:'Chili',c:'#d8473a',e:'🌶️'}};
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="8" width="104" height="74" rx="10" fill="#1d3f8f"/><rect x="12" y="12" width="96" height="66" rx="7" fill="#2a55b8"/>${[0,1,2].map(r=>[0,1].map(c=>`<rect x="${17+c*45}" y="${17+r*20}" width="41" height="16" rx="3" fill="${r===0&&c===0?'#fff':'#f4c542'}" stroke="#b8860b"/>`).join('')).join('')}<text x="37" y="29" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="9" font-weight="700" fill="#1d3f8f">TACOS 35</text>${[1,2,3,4,5].map((n,i)=>{const r=Math.floor((i+1)/2),c=(i+1)%2;return`<text x="${37+c*45}" y="${29+r*20}" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="10" font-weight="700" fill="#1d3f8f">${n+1}</text>`}).join('')}<g transform="translate(92 66) rotate(-8)"><circle r="15" fill="#d8473a" stroke="#fff" stroke-width="3"/><path d="M-6-6L6 6M6-6L-6 6" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g></svg>`;

// ---- answer matching, in either language ----
const STOP=new Set(['a','an','the','my','your','some','el','la','los','las','un','una','unos','unas','mi','mis','de','del','to','al']);
const stem=w=>w.length>4&&w.endsWith('es')?w.slice(0,-2):w.length>3&&w.endsWith('s')?w.slice(0,-1):w;
function lev(a,b){if(Math.abs(a.length-b.length)>2)return 9;const d=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
const words=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ ]/g,' ').split(/\s+/).filter(w=>w&&!STOP.has(w));
function close(g,k){if(g===k||stem(g)===stem(k))return true;const n=k.length;if(n<6)return false;const d=lev(g,k);return d<=1||(n>=8&&d===2&&Math.abs(g.length-n)<=1)}
// how well a guess fits one answer: 0 = no match, higher = closer (so "fútbol americano" beats "fútbol")
function matches(guess,ans){
  const gw=words(guess);if(!gw.length)return 0;const gj=gw.join('');let best=0;
  for(const key of ans.slice(1)){const kw=words(key);if(!kw.length)continue;const kj=kw.join('');let sc=0;
    if(close(gj,kj))sc=100+kj.length;
    else if(kw.length===1?gw.some(g=>close(g,kj)):gj.includes(kj))sc=kj.length;
    // every word of a short key shows up in the guess ("brush teeth" ~ "brushing my teeth")
    else if(kw.every(k=>gw.some(g=>close(g,k)||(k.length>=5&&g.startsWith(k.slice(0,5))))))sc=kj.length;
    // a single-word guess that is a main word of the key ("dientes" ~ "lavarme los dientes")
    else if(gw.length===1&&gw[0].length>=4&&kw.length>1&&kw.some(k=>close(gw[0],k)))sc=gw[0].length;
    if(sc>best)best=sc}
  return best;
}

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?';
  const rounds=+set.rounds||4,ansSec=+set.time||30,dbl=set.double!=='0';
  const other=x=>x==='a'?'b':'a';
  const qs=shuffle(Q).slice(0,rounds);
  const G={team:{a:[],b:[]},score:{a:0,b:0},round:0,phase:'face',q:null,rev:[],pot:0,strikes:0,control:null,idx:{a:0,b:0},
    face:null,last:null,log:[],by:[],hold:0,after:null,stealer:null,winner:null,revealAt:0,nextAt:0,xflash:0,seq:0};
  if(set.tm)roster.forEach(id=>G.team[set.tm[id]==='b'?'b':'a'].push(id));else shuffle(roster).forEach((id,i)=>G.team[i%2?'b':'a'].push(id));
  const teamOf=id=>G.team.a.includes(id)?'a':'b';
  const mult=()=>dbl&&G.round===rounds&&rounds>1?2:1;
  const cur=()=>{if(G.phase==='face')return null;if(G.phase==='steal')return G.stealer;if(G.phase!=='play')return null;const t=G.team[G.control];return t[G.idx[G.control]%t.length]};
  function startRound(){
    G.round++;G.q=qs[G.round-1];G.rev=G.q.a.map(()=>false);G.by=[];G.log=[];G.pot=0;G.strikes=0;G.control=null;G.last=null;G.stealer=null;G.winner=null;
    const fa=G.team.a[(G.round-1)%G.team.a.length],fb=G.team.b[(G.round-1)%G.team.b.length];
    G.face={a:fa,b:fb,ans:{},first:null,stage:'ready',goAt:Date.now()+3000+Math.random()*2500,buzz:{},closeAt:0,who:null};G.phase='face';G.seq++;ctx.stop();SND.whoosh();
  }
  // which unrevealed answer does this guess hit? -1 none, -2 already on the board
  function find(txt){let bi=-1,bs=0;G.q.a.forEach((a,j)=>{const sc=matches(txt,a);if(sc>bs){bs=sc;bi=j}});return bi<0?-1:G.rev[bi]?-2:bi}
  function reveal(i,by){if(G.rev[i])return;G.rev[i]=true;if(by)G.by[i]=by;G.pot+=G.q.a[i][0]*mult();SND.pop()}
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  // after an answer in the face-off: a #1 answer (or both answered) settles it, otherwise the other player gets a turn
  function faceStep(){
    const f=G.face;
    later(1800,()=>{const tm=f.a===f.who?'a':'b',r=f.ans[tm];
      if(f.stage==='ans1'&&!(r&&r.i===0)){f.stage='ans2';f.who=f[other(tm)];G.last=null;G.seq++;ctx.timer(Math.max(5,Math.round(ansSec/2)),true)}else faceDone()});
  }
  function buzzWinner(){
    const f=G.face,ids=Object.keys(f.buzz);
    let w=ids.length?ids.sort((x,y)=>f.buzz[x]-f.buzz[y])[0]:(Math.random()<.5?f.a:f.b);
    f.who=w;f.first=f.a===w?'a':'b';f.stage='ans1';G.seq++;SND.pop();ctx.timer(ansSec);
  }
  function faceDone(){
    const f=G.face,ra=f.ans.a,rb=f.ans.b;
    const rank=r=>r&&r.i>=0?r.i:99;
    let w;if(rank(ra)===99&&rank(rb)===99)w=f.first||(Math.random()<.5?'a':'b');else w=rank(ra)<=rank(rb)?(rank(ra)===rank(rb)?f.first:'a'):'b';
    if(G.rev.every(Boolean)){G.control=w;return roundWon(w)}
    f.stage='pp';f.win=w;f.chooser=f[w];G.last=null;G.seq++;SND.fanfare&&SND.pop();ctx.timer(15);
  }
  // play the board yourselves, or pass it to the other team
  function choose(play){
    const f=G.face;if(G.phase!=='face'||f.stage!=='pp')return;
    const w=play?f.win:other(f.win);f.passed=!play;
    G.control=w;G.phase='play';G.idx[w]=G.team[w].indexOf(f[w])+1;G.seq++;ctx.timer(ansSec);
  }
  function roundWon(w){
    G.winner=w;G.phase='reveal';ctx.stop();G.score[w]+=G.pot;G.revealAt=Date.now()+1200;G.seq++;SND.fanfare();
    G.nextAt=Date.now()+12000;
  }
  function strike(){
    G.strikes++;G.xflash=Date.now();SND.buzz();
    if(G.strikes>=3){later(2600,()=>{G.phase='steal';const st=other(G.control);G.stealer=G.team[st][G.idx[st]%G.team[st].length];G.idx[st]++;G.last=null;G.seq++;ctx.timer(ansSec)})}
    else{G.idx[G.control]++;later(1600,()=>{G.last=null;G.seq++;ctx.timer(ansSec)})}
  }
  function answer(id,txt){
    txt=String(txt||'').trim().slice(0,40);if(!txt)return;
    const i=find(txt);
    if(G.phase==='face'){
      const f=G.face;if(!['ans1','ans2'].includes(f.stage)||id!==f.who)return;
      const tm=f.a===id?'a':'b';f.ans[tm]={txt,i};if(i>=0)reveal(i,id);
      G.last={txt,by:id,i,seq:++G.seq};G.log.push(G.last);ctx.stop();faceStep();
      return;
    }
    if(G.phase==='play'&&id===cur()){
      ctx.stop();G.last={txt,by:id,i,seq:++G.seq};G.log.push(G.last);
      if(i>=0){reveal(i,id);G.idx[G.control]++;if(G.rev.every(Boolean))later(1400,()=>roundWon(G.control));else later(1200,()=>{G.last=null;G.seq++;ctx.timer(ansSec)})}
      else if(i===-2){later(1500,()=>{G.last=null;G.seq++;ctx.timer(ansSec)})}
      else strike();
      return;
    }
    if(G.phase==='steal'&&id===G.stealer){
      ctx.stop();G.last={txt,by:id,i,seq:++G.seq};G.log.push(G.last);
      if(i>=0){reveal(i,id);later(1800,()=>roundWon(other(G.control)))}
      else if(i===-2){later(1500,()=>{G.last=null;G.seq++;ctx.timer(ansSec)})}
      else{G.xflash=Date.now();SND.buzz();later(1800,()=>roundWon(G.control))}
    }
  }
  // the TV can count a missed guess as a board answer (for spelling or wording the matcher missed)
  function overrule(i){
    const L=G.last;if(!L||L.i>=0||G.rev[i]||!G.hold)return;
    L.i=i;L.fixed=true;reveal(i,L.by);
    if(G.phase==='face'){const tm=G.face.a===L.by?'a':'b';if(G.face.ans[tm])G.face.ans[tm].i=i}
    else if(G.phase==='play'){G.strikes=Math.max(0,G.strikes-1);if(G.rev.every(Boolean))later(1400,()=>roundWon(G.control));else later(1200,()=>{G.last=null;G.seq++;ctx.timer(ansSec)})}
    else if(G.phase==='steal')later(1800,()=>roundWon(other(G.control)));
    ctx.draw();ctx.push();
  }
  function next(){if(G.phase!=='reveal')return;if(G.round>=rounds)return finish();startRound();ctx.draw();ctx.push()}
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const w=G.score.a===G.score.b?null:G.score.a>G.score.b?'a':'b';
    setTimeout(()=>{const rows=[...G.team.a,...G.team.b].map(id=>({id,score:t('Team {t}',{t:t(TEAMS[teamOf(id)].n)}),win:w?teamOf(id)===w:true})).sort((x,y)=>y.win-x.win);
      ctx.over(w?{title:'Team {t} wins!',v:{t:t(TEAMS[w].n)},sub:t('{a} to {b}',{a:Math.max(G.score.a,G.score.b),b:Math.min(G.score.a,G.score.b)}),rows}
        :{title:"It's a tie!",sub:t('{a} to {b}',{a:G.score.a,b:G.score.b}),rows})},2500);
  }
  const bothLang=x=>x[0]===x[1]?esc(x[0]):`${esc(x[0])}<small>${esc(x[1])}</small>`;
  return{
    start(){startRound()},
    tick(){
      if(G.phase==='face'&&G.face){const f=G.face,now=Date.now();
        if(f.stage==='ready'&&now>=f.goAt){f.stage='buzz';f.liveAt=now;G.seq++;SND.whoosh();ctx.draw();ctx.push();return}
        // wait a moment after the first buzz so the fastest tap wins, not the fastest Wi-Fi
        if(f.stage==='buzz'&&((f.closeAt&&now>=f.closeAt)||now-f.liveAt>10000)){buzzWinner();ctx.draw();ctx.push();return}
      }
      if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push();return}
      if(G.phase==='reveal'){
        // show the answers nobody found, one by one
        if(Date.now()>=G.revealAt){const j=G.rev.findIndex(r=>!r);if(j>=0){G.rev[j]='late';G.revealAt=Date.now()+700;SND.pop();ctx.draw();ctx.push()}}
        if(Date.now()>=G.nextAt){next()}
      }
      if(G.xflash&&Date.now()-G.xflash>1500){G.xflash=0;ctx.draw()}
    },
    render(){
      const team=x=>`<div class="hteam ${G.control===x&&G.phase!=='reveal'?'on':''}" style="--tc:${TEAMS[x].c}"><div class="hthead">${TEAMS[x].e} ${t('Team {t}',{t:t(TEAMS[x].n)})}<b>${G.score[x]}</b></div>
        <div class="chips" style="justify-content:center">${G.team[x].map(id=>ctx.chip(P(id),id===cur()||(G.phase==='face'&&(G.face.a===id||G.face.b===id))?'turn':'')).join('')}</div>${plog(x)}</div>`;
      // every guess this round, right or wrong, under the team that said it
      const plog=x=>{const L=G.log.filter(e=>teamOf(e.by)===x).slice(-6).reverse();return L.length?`<div class="plog"><small>${t('Guesses')}</small>${L.map(e=>`<div class="${e.i>=0?'ok':e.i===-2?'dup':'no'}"><b>${esc(name(e.by))}</b><span>${e.i===-3?esc(e.txt):'“'+esc(e.txt)+'”'}</span><i>${e.i>=0?'✓':e.i===-2?'=':'✕'}</i></div>`).join('')}</div>`:''};
      const q=G.q;if(!q)return'';
      const tiles=q.a.map((a,i)=>{const r=G.rev[i];const can=!r&&G.hold&&G.last&&G.last.i<0;
        return`<button class="ptile ${r?'open':''} ${r==='late'?'late':''} ${G.last&&G.last.i===i?'pop':''}" data-tile="${i}" ${can?'':'tabindex="-1"'}>${r?`<span class="pa">${bothLang([a[1],a[2]])}${G.by[i]&&r!=='late'?`<em class="pby" style="--tc:${TEAMS[teamOf(G.by[i])].c}">${esc(name(G.by[i]))}</em>`:''}</span><b>${a[0]*mult()}</b>`:`<i>${i+1}</i>`}</button>`}).join('');
      const strikes=`<div class="pstrikes">${[0,1,2].map(i=>`<span class="${i<G.strikes?'on':''}">✕</span>`).join('')}</div>`;
      let msg='';const L=G.last;
      if(G.phase==='face'){const f=G.face,vs=`${esc(name(f.a))} ${t('vs')} ${esc(name(f.b))}`;
        msg=f.stage==='ready'?`${t('Face-off!')} ${vs}. ${t('Get ready to buzz…')}`
          :f.stage==='buzz'?`${t('BUZZ NOW!')} ${vs}`
          :`${t('{p} buzzed first ({s}s) and answers. Take your time!',{p:esc(name(f.who)),s:f.buzz[f.who]!=null?(f.buzz[f.who]/1000).toFixed(2):'–'})}`;
        if(f.stage==='ans2')msg=t('Not the top answer. {p}, can you beat it? Half the time!',{p:esc(name(f.who))});
        if(f.stage==='pp')msg=t('{p} wins the face-off for Team {t}! Play the board or pass it?',{p:esc(name(f.chooser)),t:t(TEAMS[f.win].n)});}
      else if(G.phase==='play')msg=t("Team {t}'s board. {p} is answering.",{t:t(TEAMS[G.control].n),p:esc(name(cur()))});
      else if(G.phase==='steal')msg=t('3 strikes! Team {t}, talk it over: {p} gets one guess to steal the points.',{t:t(TEAMS[other(G.control)].n),p:esc(name(G.stealer))});
      else if(G.phase==='reveal')msg=G.pot?t('Team {t} wins the round: +{n}',{t:t(TEAMS[G.winner].n),n:G.pot}):t('No points this round.');
      else msg=t('Game over!');
      const tc=G.control?TEAMS[G.phase==='steal'?other(G.control):G.control].c:'var(--g)';
      const said=L?`<div class="psaid ${L.i>=0?'ok':L.i===-2?'dup':'no'} pop"><small>${esc(name(L.by))}:</small> “${esc(L.txt)}” ${L.i>=0?'✓':L.i===-2?t('(already up there)'):'✕'}</div>`:'';
      const fix=L&&L.i===-1&&G.hold?`<div class="muted" style="font-size:18px">${t('Should that count? Click the answer it matches.')}</div>`:'';
      return`<div class="topline"><span class="pill">${t('Round {n} of {m}',{n:G.round,m:rounds})}${mult()>1?' · '+t('Double points!'):''}</span><span class="sp"></span>${['face','play','steal'].includes(G.phase)&&!G.hold&&!(G.phase==='face'&&['ready','buzz'].includes(G.face.stage))?ctx.clock():''}</div>
        <div class="hlay">${team('a')}<div class="hcenter">
          <div class="pq"><b>${esc(q.q[0])}</b><span>${esc(q.q[1])}</span></div>
          <div class="pboard">${tiles}</div>
          <div class="prow"><div class="ppot"><small>${t('Round points')}</small><b>${G.pot}</b></div>${strikes}</div>
          ${said}${fix}
          <div class="banner" style="background:${tc};border-color:transparent;color:#fff">${msg}</div>
          ${G.phase==='reveal'?`<div class="botrow"><button class="pri" id="next">${G.round>=rounds?t('See results'):t('Next round')}</button></div>`:''}
        </div>${team('b')}</div>
        ${G.xflash?`<div class="callwrap"><div class="pbigx pop">${'✕'.repeat(G.phase==='steal'?1:Math.max(1,G.strikes))}</div></div>`:''}`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next;$$('[data-tile]').forEach(b=>b.onclick=()=>overrule(+b.dataset.tile))},
    timeout(){
      if(G.hold)return;
      if(G.phase==='face'&&G.face.stage==='pp'){choose(true);ctx.draw();ctx.push();return}
      if(G.phase==='face'&&['ans1','ans2'].includes(G.face.stage)){const tm=G.face.a===G.face.who?'a':'b';G.face.ans[tm]={txt:'',i:-1};G.last={txt:t('(time ran out)'),by:G.face.who,i:-3,seq:++G.seq};G.log.push(G.last);faceStep()}
      else if(G.phase==='play'){G.last={txt:t('(time ran out)'),by:cur(),i:-3,seq:++G.seq};G.log.push(G.last);strike()}
      else if(G.phase==='steal'){G.xflash=Date.now();SND.buzz();later(1500,()=>roundWon(G.control))}
      ctx.draw();ctx.push();
    },
    msg(p,d){
      if(d.a==='buzz'){const f=G.face;if(G.phase!=='face'||!f||f.stage!=='buzz'||(p.id!==f.a&&p.id!==f.b)||f.buzz[p.id]!=null)return;
        // phones send their own reaction time, measured on the phone, so a slow connection doesn't lose
        f.buzz[p.id]=Math.max(80,Math.min(9000,+d.rt||9000));if(!f.closeAt)f.closeAt=Date.now()+1200;if(Object.keys(f.buzz).length>=2)f.closeAt=Date.now();SND.pop();ctx.draw();ctx.push();return}
      if(d.a==='pp'){if(G.phase==='face'&&G.face.stage==='pp'&&p.id===G.face.chooser&&!G.hold){choose(!!d.play);ctx.draw();ctx.push()}return}
      if(d.a!=='ans'||G.hold)return;answer(p.id,d.txt);ctx.draw();ctx.push()},
    state(p){
      const me=p.id,tm=teamOf(me),q=G.q;
      const base={team:tm,round:G.round,rounds,sa:G.score.a,sb:G.score.b,q:q?q.q:null,strikes:G.strikes,pot:G.pot,control:G.control,
        board:q?q.a.map((a,i)=>G.rev[i]?[a[1],a[2],a[0]*mult()]:null):[],n:q?q.a.length:0,
        last:G.last?{txt:G.last.txt,ok:G.last.i>=0,dup:G.last.i===-2,by:name(G.last.by)}:null,bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      let mine=false,who='';
      let stage='',facer=false,buzzed=false,pp=false;
      if(G.phase==='face'){const f=G.face;stage=f.stage;facer=f.a===me||f.b===me;buzzed=f.buzz[me]!=null;mine=['ans1','ans2'].includes(f.stage)&&f.who===me&&!G.hold;who=['ans1','ans2'].includes(f.stage)?name(f.who):f.stage==='pp'?name(f.chooser):name(f.a)+' · '+name(f.b);pp=f.stage==='pp'&&f.chooser===me}
      else if(G.phase==='play'||G.phase==='steal'){mine=cur()===me&&!G.hold;who=name(cur())}
      return{...base,v:G.phase,k:G.phase+':'+G.round+':'+G.seq+':'+(mine?1:0)+':'+stage+(pp?':pp':''),mine,pp,who,stage,ppTeam:G.phase==='face'&&G.face.stage==='pp'?G.face.win:null,facer,buzzed,stealTeam:G.phase==='steal'?other(G.control):null,timed:!G.hold&&['face','play','steal'].includes(G.phase)&&!['ready','buzz'].includes(stage),winner:G.winner};
    }
  };
}

const phone={
  render(S,api,el){draw(S,api,el)},
  update(S,api,el){}
};
function draw(S,api,el){
  const T=TEAMS[S.team];
  const pick=pair=>L({en:pair[0],es:pair[1]});
  const head=`<div class="card hphead" style="border-left:8px solid ${T.c}"><b>${T.e} ${t('Team {t}',{t:t(T.n)})}</b><span>🍋 ${S.sa} · 🌶️ ${S.sb}</span></div>`;
  if(S.v==='end'){el.innerHTML=head+`<h1 class="hmsg">${S.sa===S.sb?t("It's a tie!"):t('Team {t} wins!',{t:t(S.sa>S.sb?'Lime':'Chili')})}</h1>`;return}
  const q=S.q?`<div class="pq ph1"><b>${esc(pick(S.q))}</b></div>`:'';
  const board=`<div class="pboard sm">${S.board.map((a,i)=>`<div class="ptile ${a?'open':''}">${a?`<span class="pa">${esc(pick(a))}</span><b>${a[2]}</b>`:`<i>${i+1}</i>`}</div>`).join('')}</div>`;
  const strikes=`<div class="pstrikes sm">${[0,1,2].map(i=>`<span class="${i<S.strikes?'on':''}">✕</span>`).join('')}</div>`;
  const last=S.last?`<div class="psaid sm ${S.last.ok?'ok':S.last.dup?'dup':'no'}"><small>${esc(S.last.by)}:</small> “${esc(S.last.txt)}” ${S.last.ok?'✓':S.last.dup?'':'✕'}</div>`:'';
  let top='';
  if(S.mine){
    top=`<h1 class="hmsg">${S.v==='face'?t('Face-off! Your answer:'):S.v==='steal'?t('Your team\'s steal guess:'):t('Your turn! Your answer:')}</h1>
      <div class="row2"><input id="pans" maxlength="40" autocomplete="off" placeholder="${t('English or Spanish')}" style="font-size:20px"><button class="pri" id="psend" style="flex:0 0 96px">${t('Send')}</button></div>`;
  }else if(S.v==='face'&&S.facer&&(S.stage==='ready'||S.stage==='buzz')){
    top=`<h1 class="hmsg">${S.buzzed?t('Buzzed! Wait for the TV…'):S.stage==='ready'?t('Get ready… tap when it turns green!'):t('BUZZ!')}</h1>
      <button class="pbuzz ${S.stage==='buzz'&&!S.buzzed?'live':''}" id="pbuzz" ${S.buzzed?'disabled':''}>${S.buzzed?'✓':t('BUZZ')}</button>
      <p class="muted" style="margin:0">${t('Fastest tap answers first, with plenty of time to type.')}</p>`;
  }else if(S.pp){
    top=`<h1 class="hmsg">${t('You won the face-off! Should your team play this board, or pass it to the other team?')}</h1>
      <div class="row2"><button class="pri" id="pplay" style="min-height:60px;font-size:20px">${t('Play')}</button><button id="ppass" style="min-height:60px;font-size:20px">${t('Pass')}</button></div>`;
  }else if(S.v==='face'&&S.stage==='pp')top=`<h1 class="hmsg">${t('{p} won the face-off and is choosing: play or pass?',{p:esc(S.who)})}</h1>`;
  else if(S.v==='face')top=`<h1 class="hmsg">${S.stage==='ans1'||S.stage==='ans2'?t('{p} is answering…',{p:esc(S.who)}):t('Face-off: {p}',{p:esc(S.who)})}</h1>`;
  else if(S.v==='play')top=`<h1 class="hmsg">${S.control===S.team?t('{p} is answering. Help out loud!',{p:esc(S.who)}):t('Listen in. If they get 3 strikes, your team can steal!')}</h1>`;
  else if(S.v==='steal')top=`<h1 class="hmsg">${S.stealTeam===S.team?t('Steal! Talk it over. {p} types your team\'s answer.',{p:esc(S.who)}):t('3 strikes! The other team is trying to steal.')}</h1>`;
  else if(S.v==='reveal')top=`<h1 class="hmsg">${t('Team {t} wins the round!',{t:t(TEAMS[S.winner].n)})}</h1>`;
  el.innerHTML=`${head}${q}${top}${last}${board}<div class="prow sm"><span>${t('Round points')}: <b>${S.pot}</b></span>${strikes}</div>`;
  const bz=el.querySelector('#pbuzz');
  if(bz){const t0=performance.now();if(!api.mem.pen||api.mem.pen.r!==S.round)api.mem.pen={r:S.round,v:0};
    bz.onpointerdown=e=>{e.preventDefault();if(bz.disabled)return;
      if(S.stage!=='buzz'){api.mem.pen.v+=600;bz.classList.add('early');setTimeout(()=>bz.classList.remove('early'),300);return}
      bz.disabled=true;bz.textContent='✓';api.send({a:'buzz',rt:Math.round(performance.now()-t0+api.mem.pen.v)})}}
  const pb=el.querySelector('#pplay'),ps=el.querySelector('#ppass');
  if(pb){const go=v=>{pb.disabled=ps.disabled=true;api.send({a:'pp',play:v})};pb.onclick=()=>go(true);ps.onclick=()=>go(false)}
  const inp=el.querySelector('#pans');
  if(inp){if(api.mem.ans)inp.value=api.mem.ans;inp.oninput=()=>api.mem.ans=inp.value;
    const go=()=>{const v=inp.value.trim();if(!v)return;api.mem.ans='';el.querySelector('#psend').disabled=true;api.send({a:'ans',txt:v})};
    el.querySelector('#psend').onclick=go;inp.onkeydown=e=>{if(e.key==='Enter')go()}}
}

// bots: sometimes know a board answer (in either language), sometimes guess wrong
function bot(S,p){
  if(S.pp)return{a:'pp',play:Math.random()<.8};
  if(S.v==='face'&&S.facer&&S.stage==='buzz'&&!S.buzzed)return{a:'buzz',rt:350+Math.floor(Math.random()*700)};
  if(!S.mine)return null;
  const id=S.q&&Q.find(x=>x.q[0]===S.q[0]);if(!id)return{a:'ans',txt:'pizza'};
  const open=id.a.map((a,i)=>i).filter(i=>!S.board[i]);
  if(open.length&&Math.random()<.55){const a=id.a[open[Math.floor(Math.random()*Math.min(open.length,4))]];return{a:'ans',txt:Math.random()<.5?a[1]:a[2]}}
  return{a:'ans',txt:['pizza','music','zapatos','the moon','gato','money'][Math.floor(Math.random()*6)]};
}

registerGame({id:'poll',teams:{keys:[['a','Lime'],['b','Chili']],min:1},name:'Poll Party',tag:'Two teams guess what the crowd said. Questions and answers in English and Spanish at the same time.',players:[2,12],art:ART,bot,
  how:['Players split into <b>Team Lime</b> and <b>Team Chili</b>. Each round the TV shows a survey question, in English and Spanish, with hidden answers.','<b>Face-off:</b> one player from each team races to tap <b>BUZZ</b>. The fastest tap answers first, with plenty of time to type. A #1 answer wins it; otherwise the other player gets <b>half the time</b> to beat it. Whoever wins the face-off picks: <b>Play</b> the board, or <b>Pass</b> it to the other team.','The team in control takes turns typing answers. Each hidden answer you find adds its points. A wrong answer is a <b>strike</b>.','After <b>3 strikes</b>, the other team talks it over and gets one guess to <b>steal</b> all the points. Type in English or Spanish, both count!'],
  howEs:['Los jugadores se dividen en <b>Equipo Limón</b> y <b>Equipo Chile</b>. Cada ronda la tele muestra una pregunta de encuesta, en inglés y español, con respuestas ocultas.','<b>Cara a cara:</b> un jugador de cada equipo compite por tocar <b>BUZZ</b>. El más rápido responde primero, con tiempo de sobra para escribir. La respuesta #1 gana; si no, el otro jugador tiene <b>la mitad del tiempo</b> para superarla. Quien gane el cara a cara elige: <b>Jugar</b> el tablero o <b>Pasarlo</b> al otro equipo.','El equipo con el control se turna para escribir respuestas. Cada respuesta oculta que encuentren suma sus puntos. Una respuesta incorrecta es un <b>tache</b>.','Con <b>3 taches</b>, el otro equipo lo platica y tiene un intento para <b>robar</b> todos los puntos. Escriban en inglés o español, ¡las dos cuentan!'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3'],[4,'4'],[5,'5']],def:4},
    {k:'time',label:'Answer time',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec']],def:30},
    {k:'double',label:'Double points last round',opts:[['1','Yes'],['0','No']],def:'1'}],
  create,phone});
})();
