/* Mole Hunt: everyone knows where you all are, except the Mole. Ask each other questions to
   sniff out the Mole without giving the place away. The Mole tries to blend in or work it out. */
(()=>{
const PL=(en,es,roles)=>({en,es,roles:roles.map(([a,b])=>({en:a,es:b}))});
const PLACES=[
 PL('Lighthouse','Faro',[['Keeper','Farero'],['Ship captain','Capitán de barco'],['Tourist','Turista'],['Painter','Pintor'],['Seagull expert','Experto en gaviotas'],['Electrician','Electricista']]),
 PL('Ski lodge','Cabaña de esquí',[['Ski instructor','Instructor de esquí'],['Snowboarder','Snowboarder'],['Barista','Barista'],['Injured skier','Esquiador lesionado'],['Lift operator','Operador del telesilla'],['Rich tourist','Turista rico']]),
 PL('Space station','Estación espacial',[['Commander','Comandante'],['Space scientist','Científico espacial'],['Space tourist','Turista espacial'],['Engineer','Ingeniero'],['Doctor','Médico'],['Alien in disguise','Extraterrestre disfrazado']]),
 PL('Wedding','Boda',[['Bride or groom','Novia o novio'],['Wedding planner','Organizador de bodas'],['DJ','DJ'],['Grumpy uncle','Tío gruñón'],['Photographer','Fotógrafo'],['Flower kid','Niño de las flores']]),
 PL('Bowling alley','Boliche',[['Champion bowler','Campeón de boliche'],['Shoe renter','Alquilador de zapatos'],['Birthday kid','Cumpleañero'],['Snack bar cook','Cocinero del bar'],['Mechanic','Mecánico'],['First-timer','Principiante']]),
 PL('Zoo','Zoológico',[['Zookeeper','Cuidador'],['Vet','Veterinario'],['Lost child','Niño perdido'],['Ice cream seller','Heladero'],['School teacher','Maestro'],['Escaped monkey','Mono escapado']]),
 PL('Movie set','Set de cine',[['Director','Director'],['Movie star','Estrella de cine'],['Stunt double','Doble de acción'],['Makeup artist','Maquillador'],['Extra','Extra'],['Camera operator','Camarógrafo']]),
 PL('Food truck festival','Festival de food trucks',[['Taco chef','Chef de tacos'],['Food critic','Crítico gastronómico'],['Hungry teenager','Adolescente hambriento'],['Musician','Músico'],['Cashier','Cajero'],['Health inspector','Inspector de sanidad']]),
 PL('Submarine','Submarino',[['Captain','Capitán'],['Sonar operator','Operador de sonar'],['Cook','Cocinero'],['Marine biologist','Biólogo marino'],['Mechanic','Mecánico'],['New recruit','Recluta nuevo']]),
 PL('Ice cream factory','Fábrica de helados',[['Flavor inventor','Inventor de sabores'],['Taste tester','Catador'],['Forklift driver','Conductor de montacargas'],['Tour guide','Guía turístico'],['Boss','Jefe'],['Kid on a tour','Niño de visita']]),
 PL('Rodeo','Rodeo',[['Bull rider','Jinete de toros'],['Rodeo clown','Payaso de rodeo'],['Announcer','Locutor'],['Horse','Caballo'],['Nacho seller','Vendedor de nachos'],['Cowboy fan','Fan vaquero']]),
 PL('Laundromat','Lavandería',[['Owner','Dueño'],['Student','Estudiante'],['Lost-sock hunter','Cazador de calcetines'],['Repair person','Técnico'],['Sleepy parent','Padre con sueño'],['Detective','Detective']]),
 PL('Volcano observatory','Observatorio volcánico',[['Volcano scientist','Vulcanólogo'],['Helicopter pilot','Piloto de helicóptero'],['Journalist','Periodista'],['Hiker','Excursionista'],['Drone operator','Operador de drones'],['Nervous intern','Becario nervioso']]),
 PL('Treehouse','Casa del árbol',[['Club leader','Líder del club'],['Little sibling','Hermanito'],['Squirrel','Ardilla'],['Builder','Constructor'],['Parent with snacks','Padre con meriendas'],['Spy from next door','Espía vecino']]),
 PL('Car wash','Autolavado',[['Car wash worker','Lavador'],['Customer','Cliente'],['Owner','Dueño'],['Dog in the car','Perro en el coche'],['Vending machine fixer','Técnico de la máquina'],['Influencer','Influencer']]),
 PL('Library','Biblioteca',[['Librarian','Bibliotecario'],['Student cramming','Estudiante estudiando'],['Author','Autor'],['Toddler','Niño pequeño'],['Security guard','Guardia de seguridad'],['Book club member','Miembro del club de lectura']]),
 PL('Hospital','Hospital',[['Surgeon','Cirujano'],['Nurse','Enfermero'],['Patient','Paciente'],['Visitor','Visita'],['Janitor','Conserje'],['Ambulance driver','Conductor de ambulancia']]),
 PL('Pirate-themed water park','Parque acuático pirata',[['Lifeguard','Salvavidas'],['Costumed pirate','Pirata disfrazado'],['Swimmer','Nadador'],['Snack seller','Vendedor de botanas'],['Slide tester','Probador de toboganes'],['Sunburned dad','Papá quemado por el sol']]),
 PL('Airport','Aeropuerto',[['Pilot','Piloto'],['Flight attendant','Auxiliar de vuelo'],['Security officer','Agente de seguridad'],['Late traveler','Viajero atrasado'],['Baggage handler','Maletero'],['Duty-free seller','Vendedor de free shop']]),
 PL('Haunted house tour','Recorrido de casa embrujada',[['Tour guide','Guía'],['Ghost actor','Actor fantasma'],['Scared teen','Adolescente asustado'],['Skeptic','Escéptico'],['Ticket seller','Taquillero'],['Real ghost','Fantasma de verdad']]),
 PL('Farmers market','Mercado de agricultores',[['Farmer','Granjero'],['Beekeeper','Apicultor'],['Chef','Chef'],['Musician','Músico'],['Dog walker','Paseador de perros'],['Cheese maker','Quesero']]),
 PL('Gym','Gimnasio',[['Personal trainer','Entrenador personal'],['Bodybuilder','Fisicoculturista'],['Yoga teacher','Maestro de yoga'],['Beginner','Principiante'],['Front desk','Recepcionista'],['Someone who just came for the sauna','Alguien que solo vino al sauna']]),
 PL('Camping trip','Campamento',[['Camp leader','Líder del campamento'],['Bear watcher','Vigilante de osos'],['Marshmallow roaster','Tostador de bombones'],['Lost hiker','Excursionista perdido'],['Park ranger','Guardabosques'],['Mosquito magnet','Imán de mosquitos']]),
 PL('Recording studio','Estudio de grabación',[['Singer','Cantante'],['Producer','Productor'],['Drummer','Baterista'],['Sound engineer','Ingeniero de sonido'],['Manager','Mánager'],['Pizza delivery','Repartidor de pizza']]),
 PL('Bakery','Panadería',[['Head baker','Panadero jefe'],['Cake decorator','Decorador de pasteles'],['Customer','Cliente'],['Delivery driver','Repartidor'],['Apprentice','Aprendiz'],['Food blogger','Bloguero de comida']]),
 PL('Beach','Playa',[['Lifeguard','Salvavidas'],['Surfer','Surfista'],['Ice cream seller','Vendedor de helados'],['Sunbather','Bañista'],['Kid building a sandcastle','Niño haciendo un castillo de arena'],['Tourist','Turista']]),
 PL('School','Escuela',[['Teacher','Maestro'],['Student','Estudiante'],['Principal','Director'],['Janitor','Conserje'],['Lunch lady','Señora de la cafetería'],['Bus driver','Chofer del autobús']]),
 PL('Supermarket','Supermercado',[['Cashier','Cajero'],['Shopper','Cliente'],['Stock clerk','Reponedor'],['Butcher','Carnicero'],['Manager','Gerente'],['Kid in the cart','Niño en el carrito']]),
 PL('Restaurant','Restaurante',[['Chef','Chef'],['Waiter','Mesero'],['Customer','Cliente'],['Dishwasher','Lavaplatos'],['Host','Anfitrión'],['Food critic','Crítico de comida']]),
 PL('Movie theater','Cine',[['Ticket seller','Taquillero'],['Popcorn seller','Vendedor de palomitas'],['Moviegoer','Espectador'],['Couple on a date','Pareja en una cita'],['Usher','Acomodador'],['Projectionist','Proyeccionista']]),
 PL('Circus','Circo',[['Clown','Payaso'],['Acrobat','Acróbata'],['Lion tamer','Domador de leones'],['Ringmaster','Maestro de ceremonias'],['Juggler','Malabarista'],['Kid in the crowd','Niño del público']]),
 PL('Pizza place','Pizzería',[['Pizza maker','Pizzero'],['Delivery driver','Repartidor'],['Cashier','Cajero'],['Hungry customer','Cliente con hambre'],['Birthday kid','Niño del cumpleaños'],['Manager','Gerente']]),
 PL('Bank','Banco',[['Teller','Cajero'],['Security guard','Guardia de seguridad'],['Manager','Gerente'],['Customer','Cliente'],['Robber','Ladrón'],['Loan officer','Asesor de préstamos']]),
 PL('Police station','Estación de policía',[['Police officer','Policía'],['Detective','Detective'],['Chief','Jefe'],['Suspect','Sospechoso'],['Witness','Testigo'],['Lawyer','Abogado']]),
 PL('Fire station','Estación de bomberos',[['Firefighter','Bombero'],['Fire chief','Jefe de bomberos'],['Truck driver','Conductor del camión'],['Cook','Cocinero'],['Dalmatian owner','Dueño del dálmata'],['Visiting kid','Niño de visita']]),
 PL('Hotel','Hotel',[['Receptionist','Recepcionista'],['Bellhop','Botones'],['Guest','Huésped'],['Housekeeper','Camarista'],['Chef','Chef'],['Manager','Gerente']]),
 PL('Cruise ship','Crucero',[['Captain','Capitán'],['Passenger','Pasajero'],['Entertainer','Animador'],['Cook','Cocinero'],['Lifeguard','Salvavidas'],['Waiter','Mesero']]),
 PL('Amusement park','Parque de diversiones',[['Ride operator','Operador de juegos'],['Mascot','Mascota'],['Teenager','Adolescente'],['Parent','Papá o mamá'],['Cotton candy seller','Vendedor de algodón de azúcar'],['Kid','Niño']]),
 PL('Museum','Museo',[['Tour guide','Guía'],['Security guard','Guardia de seguridad'],['Artist','Artista'],['Student on a field trip','Estudiante de excursión'],['Tourist','Turista'],['Gift shop clerk','Vendedor de la tienda']]),
 PL('Hair salon','Salón de belleza',[['Hairdresser','Estilista'],['Customer','Cliente'],['Receptionist','Recepcionista'],['Nail artist','Manicurista'],['Gossiper','Chismoso'],['Trainee','Aprendiz']]),
 PL("Dentist's office","Consultorio del dentista",[['Dentist','Dentista'],['Assistant','Asistente'],['Patient','Paciente'],['Scared kid','Niño asustado'],['Receptionist','Recepcionista'],['Parent','Papá o mamá']]),
 PL('Soccer stadium','Estadio de fútbol',[['Player','Jugador'],['Referee','Árbitro'],['Coach','Entrenador'],['Fan','Aficionado'],['Snack seller','Vendedor de botanas'],['Announcer','Comentarista']]),
 PL('Swimming pool','Alberca',[['Lifeguard','Salvavidas'],['Swimmer','Nadador'],['Swim teacher','Maestro de natación'],['Kid on a float','Niño en un flotador'],['Sunbather','Persona tomando el sol'],['Snack bar worker','Empleado del bar']]),
 PL('Park','Parque',[['Dog walker','Paseador de perros'],['Jogger','Corredor'],['Kid on the swings','Niño en los columpios'],['Ice cream seller','Vendedor de helados'],['Grandparent','Abuelo'],['Gardener','Jardinero']]),
 PL('Farm','Granja',[['Farmer','Granjero'],['Tractor driver','Conductor del tractor'],['Vet','Veterinario'],['Farmhand','Peón'],['Visiting kid','Niño de visita'],['Egg collector','Recolector de huevos']]),
 PL('Gas station','Gasolinera',[['Cashier','Cajero'],['Driver','Conductor'],['Trucker','Trailero'],['Mechanic','Mecánico'],['Snack buyer','Comprador de botanas'],['Road tripper','Viajero de carretera']]),
 PL('Post office','Oficina de correos',[['Mail carrier','Cartero'],['Clerk','Empleado'],['Customer','Cliente'],['Package sorter','Clasificador de paquetes'],['Manager','Gerente'],['Person in a long line','Persona en una fila larga']]),
 PL('Shopping mall','Centro comercial',[['Security guard','Guardia de seguridad'],['Shopper','Comprador'],['Store clerk','Vendedor'],['Teenager','Adolescente'],['Food court worker','Empleado de comida rápida'],['Santa or Easter bunny','Santa o el conejo de Pascua']]),
 PL('Coffee shop','Cafetería',[['Barista','Barista'],['Writer on a laptop','Escritor con laptop'],['Customer','Cliente'],['Manager','Gerente'],['Student','Estudiante'],['Person on a first date','Persona en una primera cita']]),
 PL('Concert','Concierto',[['Singer','Cantante'],['Drummer','Baterista'],['Fan','Fan'],['Security guard','Guardia de seguridad'],['Sound engineer','Ingeniero de sonido'],['T-shirt seller','Vendedor de playeras']]),
 PL('Birthday party','Fiesta de cumpleaños',[['Birthday kid','Cumpleañero'],['Parent','Papá o mamá'],['Guest','Invitado'],['Clown','Payaso'],['Cake maker','Pastelero'],['Grandma','Abuela']]),
 PL('Pet store','Tienda de mascotas',[['Clerk','Vendedor'],['Dog groomer','Estilista de perros'],['Customer','Cliente'],['Fish expert','Experto en peces'],['Kid','Niño'],['Owner','Dueño']]),
 PL('City bus','Autobús de la ciudad',[['Bus driver','Chofer'],['Commuter','Pasajero'],['Student','Estudiante'],['Grandparent','Abuelo'],['Tourist','Turista'],['Musician','Músico']]),
 PL('Office','Oficina',[['Boss','Jefe'],['Intern','Practicante'],['Accountant','Contador'],['IT person','Técnico de sistemas'],['Receptionist','Recepcionista'],['Cleaner','Persona de limpieza']]),
 PL('Playground','Parque infantil',[['Kid on the slide','Niño en la resbaladilla'],['Parent','Papá o mamá'],['Babysitter','Niñera'],['Ice cream seller','Vendedor de helados'],['Teenager','Adolescente'],['Grandparent','Abuelo']]),
 PL('Ice rink','Pista de hielo',[['Figure skater','Patinador artístico'],['Hockey player','Jugador de hockey'],['Beginner','Principiante'],['Coach','Entrenador'],['Zamboni driver','Conductor de la pulidora'],['Hot chocolate seller','Vendedor de chocolate caliente']]),
 PL('Aquarium','Acuario',[['Diver','Buzo'],['Tour guide','Guía'],['Dolphin trainer','Entrenador de delfines'],['Tourist','Turista'],['Kid','Niño'],['Biologist','Biólogo']]),
 PL('Car repair shop','Taller mecánico',[['Mechanic','Mecánico'],['Customer','Cliente'],['Owner','Dueño'],['Tire changer','Llantero'],['Apprentice','Aprendiz'],['Tow truck driver','Chofer de grúa']]),
 PL('Toy store','Juguetería',[['Clerk','Vendedor'],['Kid','Niño'],['Parent','Papá o mamá'],['Grandparent','Abuelo'],['Toy tester','Probador de juguetes'],['Manager','Gerente']]),
 PL('Construction site','Obra en construcción',[['Builder','Albañil'],['Crane operator','Operador de grúa'],['Architect','Arquitecto'],['Electrician','Electricista'],['Foreman','Capataz'],['Inspector','Inspector']]),
 PL('Barbershop','Peluquería',[['Barber','Peluquero'],['Customer','Cliente'],['Kid getting a first haircut','Niño en su primer corte'],['Owner','Dueño'],['Man waiting','Señor esperando'],['Trainee','Aprendiz']]),
 PL('Wedding reception','Recepción de boda',[['DJ','DJ'],['Waiter','Mesero'],['Bride\'s cousin','Primo de la novia'],['Photographer','Fotógrafo'],['Flower girl','Niña de las flores'],['Dancing uncle','Tío que baila']]),
 PL('Taco stand','Puesto de tacos',[['Taquero','Taquero'],['Customer','Cliente'],['Salsa maker','El de las salsas'],['Cashier','Cajero'],['Hungry student','Estudiante con hambre'],['Late-night customer','Cliente de madrugada']]),
 PL('Church festival','Kermés',[['Organizer','Organizador'],['Food seller','Vendedor de comida'],['Game booth worker','Encargado de un juego'],['Kid','Niño'],['Musician','Músico'],['Grandma','Abuela']]),
];

// Mole Hunt: Categories (Guy 2026-12-24): everyone knows a secret person or thing; the Mole only knows the category
const I=(en,es)=>({en,es:es||en});
const CATS=[
 {en:'Athletes',es:'Deportistas',items:[I('Lionel Messi'),I('Cristiano Ronaldo'),I('LeBron James'),I('Michael Jordan'),I('Serena Williams'),I('Usain Bolt'),I('Tom Brady'),I('Simone Biles'),I('Tiger Woods'),I('Roger Federer'),I('Rafael Nadal'),I('Shohei Ohtani'),I('Kylian Mbappé'),I('Neymar'),I('Muhammad Ali'),I('Stephen Curry'),I('Michael Phelps'),I('Pelé'),I('Diego Maradona'),I('Canelo Álvarez'),I('Lewis Hamilton'),I('Kobe Bryant'),I('Babe Ruth'),I('Fernando Valenzuela')]},
 {en:'Sports',es:'Deportes',items:[I('Soccer','Fútbol'),I('Basketball','Básquetbol'),I('Baseball','Béisbol'),I('American football','Fútbol americano'),I('Tennis','Tenis'),I('Golf'),I('Boxing','Box'),I('Swimming','Natación'),I('Volleyball','Voleibol'),I('Ice hockey','Hockey sobre hielo'),I('Surfing','Surf'),I('Skateboarding','Patineta'),I('Bowling','Boliche'),I('Cycling','Ciclismo'),I('Wrestling','Lucha libre'),I('Gymnastics','Gimnasia'),I('Skiing','Esquí'),I('Karate'),I('Ping-pong'),I('Rugby'),I('Archery','Tiro con arco'),I('Car racing','Carreras de autos'),I('Horse racing','Carreras de caballos'),I('Rock climbing','Escalada')]},
 {en:'Characters',es:'Personajes',items:[I('Mickey Mouse'),I('SpongeBob','Bob Esponja'),I('Mario'),I('Pikachu'),I('Batman'),I('Spider-Man','El Hombre Araña'),I('Superman'),I('Harry Potter'),I('Shrek'),I('Homer Simpson'),I('Darth Vader'),I('Elsa'),I('Buzz Lightyear'),I('Woody'),I('Scooby-Doo'),I('Bugs Bunny'),I('Sonic'),I('Winnie the Pooh','Winnie Pooh'),I('Iron Man'),I('Wonder Woman','La Mujer Maravilla'),I('Goku'),I('Dora the Explorer','Dora la Exploradora'),I('Peppa Pig'),I('Barbie')]},
 {en:'Singers',es:'Cantantes',items:[I('Bad Bunny'),I('Taylor Swift'),I('Shakira'),I('Michael Jackson'),I('Elvis Presley'),I('Beyoncé'),I('Selena'),I('Vicente Fernández'),I('Luis Miguel'),I('Drake'),I('Rihanna'),I('Ed Sheeran'),I('Madonna'),I('Eminem'),I('Lady Gaga'),I('Bruno Mars'),I('Juan Gabriel'),I('Karol G'),I('Peso Pluma'),I('Daddy Yankee'),I('Freddie Mercury'),I('Adele'),I('Justin Bieber'),I('Billie Eilish')]},
 {en:'Animals',es:'Animales',items:[I('Lion','León'),I('Elephant','Elefante'),I('Giraffe','Jirafa'),I('Penguin','Pingüino'),I('Shark','Tiburón'),I('Dolphin','Delfín'),I('Monkey','Mono'),I('Snake','Serpiente'),I('Eagle','Águila'),I('Kangaroo','Canguro'),I('Panda'),I('Horse','Caballo'),I('Cow','Vaca'),I('Chicken','Gallina'),I('Owl','Búho'),I('Frog','Rana'),I('Bear','Oso'),I('Zebra','Cebra'),I('Octopus','Pulpo'),I('Turtle','Tortuga'),I('Bat','Murciélago'),I('Camel','Camello'),I('Crocodile','Cocodrilo'),I('Butterfly','Mariposa')]},
 {en:'Foods',es:'Comidas',items:[I('Pizza'),I('Tacos'),I('Sushi'),I('Hamburger','Hamburguesa'),I('Hot dog'),I('Ice cream','Helado'),I('Pozole'),I('Tamales'),I('Spaghetti','Espagueti'),I('Pancakes','Hot cakes'),I('Burrito'),I('Fried chicken','Pollo frito'),I('Salad','Ensalada'),I('Popcorn','Palomitas'),I('Donut','Dona'),I('Enchiladas'),I('Ramen'),I('Churros'),I('Guacamole'),I('Cereal'),I('French fries','Papas fritas'),I('Quesadilla'),I('Cheesecake','Pay de queso'),I('Birthday cake','Pastel de cumpleaños')]},
 {en:'Countries',es:'Países',items:[I('Mexico','México'),I('United States','Estados Unidos'),I('Brazil','Brasil'),I('Japan','Japón'),I('Italy','Italia'),I('France','Francia'),I('Spain','España'),I('China'),I('Canada','Canadá'),I('Argentina'),I('Egypt','Egipto'),I('India'),I('Australia'),I('Germany','Alemania'),I('England','Inglaterra'),I('Russia','Rusia'),I('Colombia'),I('Peru','Perú'),I('South Korea','Corea del Sur'),I('Cuba'),I('Greece','Grecia'),I('Kenya','Kenia'),I('Ireland','Irlanda'),I('Jamaica')]},
 {en:'Famous places',es:'Lugares famosos',items:[I('Eiffel Tower','Torre Eiffel'),I('Statue of Liberty','Estatua de la Libertad'),I('Great Wall of China','Gran Muralla China'),I('Pyramids of Giza','Pirámides de Guiza'),I('Chichén Itzá'),I('Grand Canyon','Gran Cañón'),I('Niagara Falls','Cataratas del Niágara'),I('Mount Everest','Monte Everest'),I('Machu Picchu'),I('Colosseum','Coliseo'),I('Big Ben'),I('Golden Gate Bridge','Puente Golden Gate'),I('Disneyland'),I('Hollywood sign','Letrero de Hollywood'),I('Times Square'),I('Taj Mahal'),I('Christ the Redeemer','Cristo Redentor'),I('Leaning Tower of Pisa','Torre de Pisa'),I('Sydney Opera House','Ópera de Sídney'),I('Mount Rushmore','Monte Rushmore'),I('Las Vegas Strip','Las Vegas'),I('White House','Casa Blanca'),I('Stonehenge'),I('Angel of Independence','Ángel de la Independencia')]},
 {en:'Jobs',es:'Oficios',items:[I('Doctor'),I('Teacher','Maestro'),I('Firefighter','Bombero'),I('Police officer','Policía'),I('Chef'),I('Pilot','Piloto'),I('Astronaut','Astronauta'),I('Farmer','Granjero'),I('Dentist','Dentista'),I('Mechanic','Mecánico'),I('Plumber','Plomero'),I('Nurse','Enfermero'),I('Lawyer','Abogado'),I('Barber','Peluquero'),I('Mail carrier','Cartero'),I('Singer','Cantante'),I('Actor'),I('Vet','Veterinario'),I('Lifeguard','Salvavidas'),I('Clown','Payaso'),I('Taxi driver','Taxista'),I('Baker','Panadero'),I('Scientist','Científico'),I('Photographer','Fotógrafo')]},
 {en:'Things at home',es:'Cosas de la casa',items:[I('Fridge','Refrigerador'),I('Sofa','Sillón'),I('TV','Tele'),I('Bed','Cama'),I('Toilet','Escusado'),I('Microwave','Microondas'),I('Washing machine','Lavadora'),I('Lamp','Lámpara'),I('Mirror','Espejo'),I('Toothbrush','Cepillo de dientes'),I('Pillow','Almohada'),I('Broom','Escoba'),I('Oven','Horno'),I('Shower','Regadera'),I('Clock','Reloj'),I('Fan','Ventilador'),I('Remote control','Control remoto'),I('Trash can','Bote de basura'),I('Blender','Licuadora'),I('Door','Puerta'),I('Window','Ventana'),I('Stairs','Escaleras'),I('Bathtub','Tina'),I('Vacuum cleaner','Aspiradora')]},
];
const ART_CAT=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="10" width="46" height="34" rx="6" fill="#2f7d46"/><text x="31" y="33" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="18" font-weight="700" fill="#fff">⚽</text><rect x="62" y="10" width="46" height="34" rx="6" fill="#e8a23a"/><text x="85" y="33" text-anchor="middle" font-size="18">🍕</text><rect x="8" y="50" width="46" height="34" rx="6" fill="#2f7fd8"/><text x="31" y="73" text-anchor="middle" font-size="18">🎤</text><rect x="62" y="50" width="46" height="34" rx="6" fill="#11201c"/><text x="85" y="75" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="24" font-weight="700" fill="#f4c542">?</text></svg>`;
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><path d="M8 78c10-26 30-34 52-34s42 8 52 34z" fill="#7a5a3a"/><ellipse cx="60" cy="46" rx="26" ry="24" fill="#5b4636"/><circle cx="50" cy="42" r="8" fill="#fff"/><circle cx="70" cy="42" r="8" fill="#fff"/><circle cx="50" cy="42" r="3" fill="#111"/><circle cx="70" cy="42" r="3" fill="#111"/><path d="M42 42h-6M84 42h-6M58 42h4" stroke="#111" stroke-width="2.5"/><ellipse cx="60" cy="54" rx="6" ry="4" fill="#e0559a"/><path d="M30 26c10-14 50-14 60 0z" fill="#2f7d46"/><rect x="26" y="24" width="68" height="6" rx="3" fill="#24603a"/></svg>`;

function create(ctx,roster,set,CAT){
  const TYPE=!!CAT&&set.mode==='type'; // Guy 2026-12-25: topic only on the TV, the Mole types a guess, the room votes if it's close enough
  const G={round:0,rounds:set.rounds,score:{},phase:'brief',used:new Set()};
  roster.forEach(id=>G.score[id]=0);
  const P=ctx.P,ids=()=>roster.filter(id=>P(id)),on=id=>P(id)&&P(id).connected,name=id=>P(id)?P(id).name:'?';
  function newRound(){G.judged=null;G.guess=null;
    G.round++;G.phase='brief';G.ready=new Set();G.called=new Set();G.acc=null;G.votes={};G.result=null;G.prev=null;G.target=null;G.answered=false;
    const ps=ids();G.mole=pick(ps);G.roles={};
    if(CAT){const pool=set.cat&&set.cat!=='any'?CATS.filter(c=>c.en===set.cat):CATS;
      let c;do{c=pick(pool)}while(pool.length>1&&c===G.cat);G.cat=c;
      do{G.place=pick(c.items)}while(G.used.has(G.place.en)&&c.items.some(x=>!G.used.has(x.en)));G.used.add(G.place.en);
      G.pool=c.items.slice().sort((a,b)=>L(a).localeCompare(L(b)));ps.forEach(id=>G.roles[id]=null)}
    else{let i;do{i=Math.floor(Math.random()*PLACES.length)}while(G.used.has(i)&&G.used.size<PLACES.length);G.used.add(i);G.place=PLACES[i];
    // each round shows 24 possible places (the real one hidden among them), so the list stays readable
    G.pool=shuffle([G.place,...shuffle(PLACES.filter(x=>x!==G.place)).slice(0,23)]).sort((a,b)=>L(a).localeCompare(L(b)));
    const roles=shuffle(G.place.roles);ps.forEach((id,j)=>G.roles[id]=roles[j%roles.length])}
    G.asker=pick(ps.filter(id=>id!==G.mole))||ps[0];
    ctx.timer(30);
  }
  function startPlay(){G.phase='play';ctx.timer(set.mins*60);SND.whoosh();ctx.draw();ctx.push()}
  const voters=()=>ids().filter(id=>on(id)&&id!==(G.acc&&G.acc.sus));
  function accuse(by,sus){
    G.saved=ctx.left();G.acc={by,sus};G.votes={[by]:true};G.phase='defend';ctx.timer(60);SND.drum();ctx.draw();ctx.push()  // 1 minute to defend before the vote (Guy 2026-12-24)
  }
  function startAccVote(){if(G.phase!=='defend')return;G.phase='acc';ctx.timer(25);SND.whoosh();checkAcc();if(G.phase==='acc'){ctx.draw();ctx.push()}
  }
  function checkAcc(force){
    const vs=voters(),yes=vs.filter(id=>G.votes[id]===true).length,no=vs.filter(id=>G.votes[id]===false).length;
    const need=Math.floor(vs.length/2)+1;
    if(yes>=need){end(G.acc.sus===G.mole?'caught':'wrong',G.acc.sus);return}
    if(no>vs.length-need||force||vs.every(id=>G.votes[id]!==undefined)){
      // vote failed: back to questioning
      ctx.notice(t('Not enough votes. Keep questioning!'));G.acc=null;G.votes={};G.phase='play';ctx.timer(Math.max(15,Math.round(G.saved/1000)));SND.buzz();ctx.draw();ctx.push()}
  }
  function startFinal(){G.phase='final';G.votes={};ctx.timer(40);SND.drum();ctx.draw();ctx.push()}
  function tallyFinal(){
    const tl={};Object.values(G.votes).forEach(v=>tl[v]=(tl[v]||0)+1);
    const max=Math.max(0,...Object.values(tl)),top=Object.keys(tl).filter(k=>tl[k]===max);
    G.tally=tl;
    if(max>0&&top.length===1)end(top[0]===G.mole?'caught':'wrong',top[0]);else end('tie',null);
  }
  const nrm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9ñ]/g,'');
  const judges=()=>ids().filter(id=>id!==G.mole&&on(id));
  function typed(w){w=String(w||'').trim().slice(0,40);if(!w)return;G.guess=w;
    if([G.place.en,G.place.es].some(x=>nrm(x)===nrm(w))){end('guessright',null);return}
    if(!judges().length){end('guesswrong',w);return}
    G.phase='judge';G.judge={};ctx.timer(25);SND.whoosh();ctx.draw();ctx.push()}
  function decideJudge(){const v=Object.values(G.judge),y=v.filter(x=>x).length;G.judged={y,n:v.length-y};end(y>v.length-y?'guessright':'guesswrong',G.guess)}
  function end(kind,who){
    G.phase='res';ctx.stop();G.result={kind,who};if(kind!=='guessright'&&kind!=='guesswrong')G.judged=null;
    const others=ids().filter(id=>id!==G.mole);
    if(kind==='caught'){others.forEach(id=>G.score[id]+=1);if(G.acc&&G.acc.by!==G.mole)G.score[G.acc.by]+=1;SND.fanfare()}
    else if(kind==='guessright'){G.score[G.mole]+=3;SND.laugh()}
    else if(kind==='guesswrong'){others.forEach(id=>G.score[id]+=1);SND.buzz()}
    else{G.score[G.mole]+=2;SND.laugh()}
    ctx.draw();ctx.push();
  }
  function next(){
    if(G.phase!=='res')return;
    if(G.round>=G.rounds){const best=Math.max(...ids().map(id=>G.score[id]));
      ctx.over({title:'Final scores',rows:ids().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});return}
    newRound();ctx.draw();ctx.push();
  }
  const placesHTML=()=>`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:6px;width:100%">${G.pool.map(p=>`<div class="card" style="padding:6px 10px;font-weight:700;font-size:15px;border-radius:10px">${esc(L(p))}</div>`).join('')}</div>`;
  const resText=()=>{const r=G.result,m=esc(name(G.mole));
    const w=r.kind==='wrong'?esc(name(r.who)):r.kind==='guesswrong'?esc(L(G.pool.find(x=>x.en===r.who)||r.who)):'';
    return t({caught:'Caught! {m} was the Mole.',wrong:'Wrong person! {w} was innocent. {m} was the Mole.',tie:'No agreement… {m} the Mole slips away!',guessright:CAT?'{m} the Mole worked out the secret!':'{m} the Mole worked out the place!',guesswrong:'{m} the Mole guessed “{w}”, and got it wrong!'}[r.kind],{m,w})};
  return{
    start(){newRound()},
    render(){
      const head=`<div class="topline"><span class="pill" style="font-size:18px">${t('Round {a} of {b}',{a:G.round,b:G.rounds})}</span><span class="sp"></span>${G.phase==='res'?'':ctx.clock()}</div>`;
      if(G.phase==='brief')return`${head}<div class="stage"><h1>${t('Check your phone, secretly')}</h1><h2>${CAT?t('Everyone knows the secret ({c})… except the Mole.',{c:L(G.cat).toLowerCase()}):t('Everyone knows the place and their role… except the Mole.')}</h2>${ART.replace('<svg','<svg style="width:240px"')}
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.ready.has(id)?'done':'')).join('')}</div></div>`;
      if(G.phase==='play'){
        const a=G.asker,tg=G.target;
        return`${head}<div class="stage" style="gap:16px">
          <h1 style="font-size:clamp(34px,4vw,70px)">${tg?t('{a} is questioning {b}',{a:`<span style="color:${P(a)?.color}">${esc(name(a))}</span>`,b:`<span style="color:${P(tg)?.color}">${esc(name(tg))}</span>`}):t('{a}, pick someone to question',{a:`<span style="color:${P(a)?.color}">${esc(name(a))}</span>`})}</h1>
          <h2>${t(CAT?'Ask about the secret without giving it away. Anyone can call a vote from their phone.':'Ask about the place without giving it away. Anyone can call a vote from their phone.')}</h2>
          <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===a||id===tg?'turn':'',G.called.has(id)?` <em>${t('accused')}</em>`:'')).join('')}</div>
          ${TYPE?`<div class="banner" style="font-size:clamp(28px,3.4vw,52px);margin-top:10px">${t('Category: {c}',{c:esc(L(G.cat))})}</div><h2>${t('The Mole can type a guess at any time. The room decides if it is close enough.')}</h2>`:`<h2 style="margin-top:8px">${CAT?t('Category: {c}',{c:esc(L(G.cat))}):t('Possible places')}</h2>${placesHTML()}`}</div>`}
      if(G.phase==='defend')return`${head}<div class="stage"><div class="banner pop">${t('{a} accuses {b}!',{a:esc(name(G.acc.by)),b:esc(name(G.acc.sus))})}</div><h1>${t('{p}, you have 1 minute to defend yourself',{p:esc(name(G.acc.sus))})}</h1><h2>${t('Everyone listen. The vote starts when time runs out.')}</h2></div>`;
      if(G.phase==='acc')return`${head}<div class="stage"><div class="banner pop">${t('{a} accuses {b}!',{a:esc(name(G.acc.by)),b:esc(name(G.acc.sus))})}</div><h1>${t('Is {p} the Mole?',{p:esc(name(G.acc.sus))})}</h1><h2>${t('Everyone else votes on their phone. A majority yes ends the round.')}</h2>
        <div class="chips" style="justify-content:center">${voters().map(id=>ctx.chip(P(id),G.votes[id]!==undefined?'done':'')).join('')}</div></div>`;
      if(G.phase==='judge'){const n=Object.keys(G.judge).length;return`${head}<div class="stage"><div class="banner pop">${t('{p} is the Mole!',{p:esc(name(G.mole))})}</div><h1>${t('{p} guessed “{w}”',{p:esc(name(G.mole)),w:esc(G.guess)})}</h1>
        <h2>${t('The secret was: {p}',{p:esc(L(G.place))})}</h2><h2>${t('Is that close enough? Vote on your phone.')}</h2><div class="pill" style="font-size:20px">${t('{n} of {m} voted',{n,m:judges().length})}</div></div>`}
      if(G.phase==='final')return`${head}<div class="stage"><h1>${t("Time's up! Final vote")}</h1><h2>${t('Everyone picks who they think the Mole is. Most votes decides.')}</h2>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),G.votes[id]?'done':'')).join('')}</div></div>`;
      return`${head}<div class="stage" style="gap:16px"><div class="banner pop">${resText()}</div>${TYPE&&G.judged?`<h2>${t(G.result.kind==='guessright'?'The room said close enough! ({y} yes, {n} no)':'The room said not close enough. ({y} yes, {n} no)',G.judged)}</h2>`:''}
        <h1>${t(CAT?'The secret was: {p}':'The place was: {p}',{p:esc(L(G.place))})}</h1>
        <div class="chips" style="justify-content:center">${ids().map(id=>ctx.chip(P(id),id===G.mole?'turn':'',` <em>${id===G.mole?t('Mole')+' · ':G.roles[id]?esc(L(G.roles[id]))+' · ':''}${G.score[id]}</em>`)).join('')}</div>
        <button class="pri bigbtn" id="next">${t(G.round>=G.rounds?'See final scores':'Next round')}</button></div>`;
    },
    mounted(){const n=$('#next');if(n)n.onclick=next},
    key(e){if(G.phase==='res'&&(e.key==='Enter'||e.key===' ')){e.preventDefault();next()}},
    timeout(){if(G.phase==='defend')startAccVote();else if(G.phase==='brief')startPlay();else if(G.phase==='play')startFinal();else if(G.phase==='acc')checkAcc(true);else if(G.phase==='final')tallyFinal();else if(G.phase==='judge')decideJudge()},
    tick(){if(G.phase==='play'){if(!on(G.asker)){G.asker=pick(ids().filter(on))||G.asker;G.target=null;ctx.draw();ctx.push()}}},
    left(p){if(G.phase==='brief'&&ids().filter(on).every(id=>G.ready.has(id)))startPlay();
      if(G.phase==='acc')checkAcc();if(G.phase==='final'&&ids().filter(on).every(id=>G.votes[id]))tallyFinal();
      if(G.phase==='play'&&G.target===p.id){G.target=null;ctx.draw();ctx.push()}},
    msg(p,d){
      const me=p.id;
      if(d.a==='ready'&&G.phase==='brief'){G.ready.add(me);if(ids().filter(on).every(id=>G.ready.has(id)))startPlay();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='ask'&&G.phase==='play'&&G.asker===me&&!G.target&&roster.includes(d.id)&&d.id!==me){G.target=d.id;SND.pop();ctx.draw();ctx.push()}
      else if(d.a==='answered'&&G.phase==='play'&&G.target===me){G.prev=G.asker;G.asker=me;G.target=null;SND.tick();ctx.draw();ctx.push()}
      else if(d.a==='accuse'&&G.phase==='play'&&!G.called.has(me)&&roster.includes(d.id)&&d.id!==me){G.called.add(me);accuse(me,d.id)}
      else if(d.a==='vote_now'&&G.phase==='defend'&&(me===G.acc.sus||p.vip))startAccVote();
      else if(d.a==='yes'&&G.phase==='acc'&&me!==G.acc.sus&&G.votes[me]===undefined){G.votes[me]=!!d.v;checkAcc();if(G.phase==='acc'){ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='final'&&G.phase==='final'&&!G.votes[me]&&roster.includes(d.id)&&d.id!==me){G.votes[me]=d.id;if(ids().filter(on).every(id=>G.votes[id]))tallyFinal();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='tguess'&&TYPE&&me===G.mole&&['play','defend','acc','final'].includes(G.phase)){G.result=null;typed(d.w)}
      else if(d.a==='judge'&&G.phase==='judge'&&me!==G.mole&&!(me in G.judge)){G.judge[me]=!!d.yes;SND.pop();if(judges().every(id=>id in G.judge))decideJudge();else{ctx.draw();ctx.pushOne(p)}}
      else if(d.a==='guess'&&!TYPE&&me===G.mole&&['play','defend','acc','final'].includes(G.phase)){const pl=G.pool.find(x=>x.en===d.place);if(!pl)return;G.result=null;end(pl===G.place?'guessright':'guesswrong',pl.en)}
      else if(d.a==='next'&&p.vip)next();
    },
    state(p){
      const me=p.id,mole=me===G.mole;
      const base={round:G.round,rounds:G.rounds,secret:mole?{mole:true,cat:CAT?{en:G.cat.en,es:G.cat.es}:null}:{place:{en:G.place.en,es:G.place.es},role:G.roles[me],cat:CAT?{en:G.cat.en,es:G.cat.es}:null},places:mole&&!TYPE?G.pool.map(x=>({en:x.en,es:x.es})):null,type:TYPE};
      const others=ids().filter(id=>id!==me).map(id=>({id,name:name(id),color:P(id).color}));
      if(G.phase==='brief')return{...base,v:'brief',k:G.round+(G.ready.has(me)?'r':'')};
      if(G.phase==='play'){const role=G.asker===me?(G.target?'asking':'ask'):G.target===me?'answer':'watch';
        return{...base,v:'play',k:G.round+':'+role+':'+(role==='watch'?'':G.asker+G.target)+(G.called.has(me)?'c':''),role,asker:name(G.asker),target:G.target?name(G.target):'',canCall:!G.called.has(me),
          askable:others,others}}
      if(G.phase==='defend'){const sus=G.acc.sus===me;return{...base,v:'defend',k:G.round+':d:'+G.acc.sus+(p.vip?'L':''),sus:name(G.acc.sus),by:name(G.acc.by),me_sus:sus,lead:!!p.vip}}
      if(G.phase==='acc'){const sus=G.acc.sus===me;return{...base,v:'acc',k:G.round+':'+G.acc.sus+(G.votes[me]!==undefined?'v':''),sus:name(G.acc.sus),by:name(G.acc.by),me_sus:sus,voted:G.votes[me]!==undefined}}
      if(G.phase==='judge')return mole?{...base,v:'jwait',k:G.round+'jw',guess:G.guess}:{...base,v:'judge',k:G.round+'j'+(me in G.judge?'v':''),voted:me in G.judge,guess:G.guess,who:name(G.mole),place:{en:G.place.en,es:G.place.es}};
      if(G.phase==='final')return{...base,v:'final',k:G.round+(G.votes[me]?'v':''),voted:!!G.votes[me],others};
      const r=G.result.kind;
      const win=mole?['tie','wrong','guessright'].includes(r):['caught','guesswrong'].includes(r);
      return{...base,v:'res',k:String(G.round),timed:false,win,place:{en:G.place.en,es:G.place.es},mole:name(G.mole),score:G.score[me]};
    }
  };
}

const watchTxt=S=>S.target?t('{a} is questioning {b}',{a:S.asker,b:S.target}):t('{a} is choosing who to question',{a:S.asker});
const voteIn=()=>`<div class="center"><h1>${t('Vote in')}</h1><p class="muted">${t('Waiting for the others…')}</p></div>`;
const phone={
  render(S,api,el){
    const s=S.secret;
    const sec=`<div class="secret"><span class="cover">${t('Tap to show')}</span>${s.mole?`<small>${t('Your secret')}</small><b>${t("You're the Mole!")}</b><small>${s.cat?t('Nobody told you the secret. The category is {c}. Listen closely, blend in, and guess it before you get caught.',{c:bi(s.cat)}):t('Nobody told you where you are. Listen closely, blend in, and guess the place before you get caught.')}</small>`:`<small>${s.cat?t('The secret')+' · '+bi(s.cat):t('The place')}</small><b>${bi(s.place)}</b>${s.role?`<small>${t('Your role:')} ${bi(s.role)}</small>`:''}`}<small style="opacity:.7">${t('Tap to hide')}</small></div>`;
    const guessBtn=s.mole?`<button id="mg">${t(s.cat?'I know it!':'I know the place!')}</button>`:'';
    if(S.v==='brief'){
      el.innerHTML=`<h2>${t('Round {a} of {b}',{a:S.round,b:S.rounds})}</h2>${sec}<p class="muted" style="margin:0">${t(s.mole?'Act natural. Your questions and answers should sound like you belong.':(s.cat?'Ask and answer questions that prove you know the secret, without making it obvious to the Mole.':'Ask and answer questions that prove you know the place, without making it obvious to the Mole.'))}</p><div class="grow"></div>
        ${S.k.endsWith('r')?`<p class="muted" style="text-align:center">${t('Waiting for everyone…')}</p>`:`<button class="pri wide" id="ok">${t('Got it')}</button>`}`;
      const b=el.querySelector('#ok');if(b)b.onclick=()=>api.sure({a:'ready'});
    }else if(S.v==='play'){
      let main='';
      if(S.role==='ask')main=`<h1 style="font-size:26px">${t('Your turn to ask!')}</h1><p class="muted" style="margin:0">${t('Pick who to question, then ask them out loud.')}</p><div class="list">${S.askable.map(o=>`<button data-ask="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`;
      else if(S.role==='asking')main=`<h1 style="font-size:26px">${t('Ask {p} your question out loud',{p:esc(S.target)})}</h1><p class="muted" style="margin:0">${t("When they answer, it's their turn to ask.")}</p>`;
      else if(S.role==='answer')main=`<h1 style="font-size:26px">${t('{p} is asking you!',{p:esc(S.asker)})}</h1><p class="muted" style="margin:0">${t('Answer out loud, then tap below. You ask next.')}</p><button class="pri wide" id="ans">${t("I've answered")}</button>`;
      else main=`<h1 style="font-size:24px" id="wt">${esc(watchTxt(S))}</h1>`;
      el.innerHTML=`${sec}${main}<div class="grow"></div>${guessBtn}${S.canCall?`<button class="warn" id="acc">${t('Accuse someone')}</button>`:`<p class="muted" style="margin:0;text-align:center">${t("You've used your accusation this round.")}</p>`}`;
      el.querySelectorAll('[data-ask]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-ask]').forEach(x=>x.disabled=true);api.sure({a:'ask',id:b.dataset.ask})});
      const ans=el.querySelector('#ans');if(ans)ans.onclick=()=>{ans.disabled=true;api.sure({a:'answered'})};
      const acc=el.querySelector('#acc');if(acc)acc.onclick=()=>phone._list(el,t('Who is the Mole?'),t('You can accuse once per round. Everyone else then votes yes or no.'),S.others.map(o=>[o.id,`<i style="background:${o.color}"></i>${esc(o.name)}`]),id=>api.sure({a:'accuse',id}),()=>phone.render(S,api,el));
    }else if(S.v==='defend'){
      el.innerHTML=`<div class="banner">${S.me_sus?t('{a} accuses you!',{a:esc(S.by)}):t('{a} accuses {b}!',{a:esc(S.by),b:esc(S.sus)})}</div>${sec}
        <div class="center"><h1>${S.me_sus?t('Defend yourself!'):t('Listen to {p}',{p:esc(S.sus)})}</h1><p class="muted" style="font-size:18px">${S.me_sus?t('You have 1 minute to convince everyone. Then they vote.'):t('{p} has 1 minute to defend themselves. Then you vote.',{p:esc(S.sus)})}</p>
        ${S.me_sus||S.lead?`<button id="vn">${t(S.me_sus?"I'm done, start the vote":'Start the vote now')}</button>`:''}</div><div class="grow"></div>${guessBtn}`;
      const vn=el.querySelector('#vn');if(vn)vn.onclick=()=>{vn.disabled=true;api.sure({a:'vote_now'})};
    }else if(S.v==='acc'){
      el.innerHTML=`<div class="banner">${S.me_sus?t('{a} accuses you!',{a:esc(S.by)}):t('{a} accuses {b}!',{a:esc(S.by),b:esc(S.sus)})}</div>${sec}
        ${S.me_sus?`<div class="center"><h1>${t('Defend yourself!')}</h1><p class="muted">${t('Everyone else is voting.')}</p></div>`:S.voted?voteIn():`<h1 style="font-size:26px">${t('Is {p} the Mole?',{p:esc(S.sus)})}</h1><div class="row"><button class="pri wide" data-y="1">${t('Yes')}</button><button class="wide" data-y="0">${t('No')}</button></div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-y]').forEach(x=>x.disabled=true);api.sure({a:'yes',v:b.dataset.y==='1'})});
    }else if(S.v==='final'){
      el.innerHTML=`${sec}${S.voted?voteIn():`<h1 style="font-size:26px">${t("Who's the Mole?")}</h1><div class="list">${S.others.map(o=>`<button data-f="${o.id}"><i style="background:${o.color}"></i>${esc(o.name)}</button>`).join('')}</div>`}<div class="grow"></div>${guessBtn}`;
      el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-f]').forEach(x=>x.disabled=true);api.sure({a:'final',id:b.dataset.f})});
    }else if(S.v==='jwait'){
      el.innerHTML=`<div class="center"><h1>${t('You guessed “{w}”',{w:esc(S.guess)})}</h1><p class="muted" style="font-size:18px">${t('The others are voting on whether it is close enough…')}</p></div>`;
    }else if(S.v==='judge'){
      el.innerHTML=`<h1>${t('Close enough?')}</h1><p style="font-size:20px;margin:0">${t('{p} guessed “{w}”',{p:esc(S.who),w:esc(S.guess)})}</p><p class="muted" style="margin:0">${t('The secret was')} ${bi(S.place)}</p>
        ${S.voted?`<p class="muted" style="font-size:18px">${t('Vote sent. Waiting for the others…')}</p>`:`<div class="row" style="gap:10px"><button class="pri" data-j="1" style="flex:1;min-height:64px;font-size:22px;background:#0f5a26;border-color:#0f5a26">✓ ${t('Close enough')}</button><button data-j="0" style="flex:1;min-height:64px;font-size:22px;background:#a3261b;border-color:#a3261b;color:#fff">✕ ${t('Not close')}</button></div>`}`;
      el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-j]').forEach(x=>x.disabled=true);api.sure({a:'judge',yes:b.dataset.j==='1'})});
    }else if(S.v==='res'){
      el.innerHTML=`<div class="center"><h1>${t(S.win?'Your side wins!':'Your side lost this one')}</h1><p class="muted" style="font-size:18px">${t(S.secret.cat?'The secret was {p}. The Mole was {m}.':'The place was {p}. The Mole was {m}.',{p:`<b style="color:var(--ink)">${bi(S.place)}</b>`,m:esc(S.mole)})}</p><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div>
        ${S.me.vip?`<button class="pri wide" id="nx">${t(S.round>=S.rounds?'See final scores':'Next round')}</button>`:''}</div>`;
      const n=el.querySelector('#nx');if(n)n.onclick=()=>{n.disabled=true;api.send({a:'next'})};
    }
    const mg=el.querySelector('#mg');
    if(mg&&S.type)mg.onclick=()=>{
      el.innerHTML=`<h1 style="font-size:26px">${t('What is it?')}</h1><p class="muted" style="margin:0">${t('Type your guess, in English or Spanish. If it is not exact, everyone votes on whether it is close enough. Right wins you 3 points, wrong ends the round for the others.')}</p>
        <input id="tg" maxlength="40" autocomplete="off" style="font-size:22px;min-height:56px" placeholder="${t('Your guess')}"><div class="row" style="gap:10px"><button id="bk" style="flex:1">${t('Back')}</button><button class="pri" id="tgo" style="flex:2">${t('Send my guess')}</button></div>`;
      const i=el.querySelector('#tg');i.focus();el.querySelector('#bk').onclick=()=>phone.render(S,api,el);
      const go=()=>{const w=i.value.trim();if(!w)return;el.querySelector('#tgo').disabled=true;api.sure({a:'tguess',w})};el.querySelector('#tgo').onclick=go;i.onkeydown=e=>{if(e.key==='Enter')go()}};
    else if(mg)mg.onclick=()=>phone._list(el,t(S.secret.cat?'What is it?':'Where are we?'),t('Careful: one guess only. Right wins you 3 points, wrong ends the round for the others.'),S.places.map(p=>[p.en,bi(p)]),place=>api.sure({a:'guess',place}),()=>phone.render(S,api,el));
  },
  _list(el,title,sub,items,go,back){
    el.innerHTML=`<h1 style="font-size:26px">${title}</h1><p class="muted" style="margin:0">${sub}</p><button id="bk">${t('Back')}</button><div class="list">${items.map(([v,h])=>`<button data-v="${esc(v)}">${h}</button>`).join('')}</div>`;
    el.querySelector('#bk').onclick=back;
    el.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{el.querySelectorAll('[data-v]').forEach(x=>x.disabled=true);b.setAttribute('aria-pressed','true');go(b.dataset.v)});
  },
  update(S,api,el){const w=el.querySelector('#wt');if(w&&S.v==='play')w.textContent=watchTxt(S)},
  timeup(S,api){if(S.v==='brief'&&!S.k.endsWith('r'))api.send({a:'ready'})}
};
registerGame({id:'mole',name:'Mole Hunt',tag:'Find the one who doesn\'t know where you are.',players:[3,10],art:ART,
  how:['Everyone secretly learns the <b>place</b> and a role, except the <b>Mole</b>.','Take turns questioning each other out loud. Prove you know the place without saying it.','Accuse anyone at any time (once per round). The accused gets <b>1 minute to defend themselves</b>, then everyone votes. Or when the timer ends, everyone votes. The Mole wins by escaping, or by naming the place.'],
  settings:[{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds']],def:3},{k:'mins',label:'Round length',opts:[[5,'5 min'],[7,'7 min'],[9,'9 min']],def:7}],
  howEs:['Todos descubren en secreto el <b>lugar</b> y un papel, menos el <b>Topo</b>.','Por turnos, háganse preguntas en voz alta. Demuestra que conoces el lugar sin decirlo.','Acusa a quien quieras en cualquier momento (una vez por ronda). El acusado tiene <b>1 minuto para defenderse</b> y luego todos votan. O al acabar el tiempo, todos votan. El Topo gana si escapa o si adivina el lugar.'],
  create:(c,r,st)=>create(c,r,st,false),phone});
registerGame({id:'molecat',name:'Mole Hunt: Categories',tag:'Everyone knows the secret athlete, character or thing… except the Mole.',players:[3,10],art:ART_CAT,
  how:['Everyone sees the same <b>secret</b> on their phone (like an athlete, a cartoon character or a food), except the <b>Mole</b>, who only sees the <b>category</b>.','Take turns asking each other questions out loud about it. Prove you know it without saying it.','Accuse anyone at any time (once per round). The accused gets <b>1 minute to defend themselves</b>, then everyone votes. Or when the timer ends, everyone votes.','The Mole wins by escaping, or by naming the secret from the list on the TV.'],
  howEs:['Todos ven el mismo <b>secreto</b> en su teléfono (un deportista, un personaje, una comida…), menos el <b>Topo</b>, que solo ve la <b>categoría</b>.','Por turnos, háganse preguntas en voz alta sobre eso. Demuestra que lo conoces sin decirlo.','Acusa a quien quieras en cualquier momento (una vez por ronda). El acusado tiene <b>1 minuto para defenderse</b> y luego todos votan. O al acabar el tiempo, todos votan.','El Topo gana si escapa o si adivina el secreto de la lista en la tele.'],
  settings:[{k:'mode',label:'How the Mole guesses',help:'Pick from a list: the TV shows every possible answer and the Mole picks one. Type it in: the TV only shows the category, the Mole types a guess, and if it is not exact everyone votes on whether it is close enough.',opts:[['list','Pick from a list on the TV'],['type','Type it in (only the category on the TV)']],def:'list'},{k:'cat',label:'Category',opts:[['any','Mix them up'],...CATS.map(c=>[c.en,c.en])],def:'any'},{k:'rounds',label:'Rounds',opts:[[3,'3 rounds'],[5,'5 rounds']],def:3},{k:'mins',label:'Round length',opts:[[5,'5 min'],[7,'7 min'],[9,'9 min']],def:5}],
  create:(c,r,st)=>create(c,r,st,true),phone});
})();
