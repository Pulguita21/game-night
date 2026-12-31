/* Ballpark: every answer is a number. Type your best guess on your phone; closest guesses score.
   No trivia expert needed, just a good hunch. Questions in English and Spanish. */
(()=>{
const W=(en,es)=>({en,es});
// [question, answer, unit]
const BANK=[
 [W('How tall is the Eiffel Tower, in meters?','¿Cuánto mide la Torre Eiffel, en metros?'),330,W('meters','metros')],
 [W('How many bones are in an adult human body?','¿Cuántos huesos tiene el cuerpo de un adulto?'),206,W('bones','huesos')],
 [W('How many keys are on a standard piano?','¿Cuántas teclas tiene un piano normal?'),88,W('keys','teclas')],
 [W('In what year did the first iPhone come out?','¿En qué año salió el primer iPhone?'),2007,null],
 [W('How many countries are members of the United Nations?','¿Cuántos países son miembros de la ONU?'),193,W('countries','países')],
 [W('At what temperature does water boil, in °F?','¿A qué temperatura hierve el agua, en °F?'),212,W('°F','°F')],
 [W('In what year did people first walk on the Moon?','¿En qué año caminó el ser humano por primera vez en la Luna?'),1969,null],
 [W('How tall is Mount Everest, in meters?','¿Cuánto mide el Monte Everest, en metros?'),8849,W('meters','metros')],
 [W('How many states does Mexico have, counting Mexico City?','¿Cuántas entidades tiene México, contando la Ciudad de México?'),32,null],
 [W('How many minutes are in one day?','¿Cuántos minutos tiene un día?'),1440,W('minutes','minutos')],
 [W('How many hearts does an octopus have?','¿Cuántos corazones tiene un pulpo?'),3,W('hearts','corazones')],
 [W('In what year did the Titanic sink?','¿En qué año se hundió el Titanic?'),1912,null],
 [W('How many teeth does an adult usually have, counting wisdom teeth?','¿Cuántos dientes tiene un adulto, contando las muelas del juicio?'),32,W('teeth','dientes')],
 [W('How far is the Moon from Earth, in kilometers (on average)?','¿Qué tan lejos está la Luna de la Tierra, en kilómetros (en promedio)?'),384400,W('km','km')],
 [W('In what year did Mexico\'s fight for independence begin?','¿En qué año empezó la lucha por la independencia de México?'),1810,null],
 [W('How many squares are on a chess board?','¿Cuántas casillas tiene un tablero de ajedrez?'),64,W('squares','casillas')],
 [W('How many seconds are in one hour?','¿Cuántos segundos tiene una hora?'),3600,W('seconds','segundos')],
 [W('How tall is the Statue of Liberty from the ground to the torch, in meters?','¿Cuánto mide la Estatua de la Libertad del suelo a la antorcha, en metros?'),93,W('meters','metros')],
 [W('About how many people live in Mexico, in millions?','¿Cuántas personas viven en México, en millones (más o menos)?'),130,W('million','millones')],
 [W('About how many people live in the United States, in millions?','¿Cuántas personas viven en Estados Unidos, en millones (más o menos)?'),340,W('million','millones')],
 [W('How many bones does a shark have?','¿Cuántos huesos tiene un tiburón?'),0,W('bones','huesos')],
 [W('What is normal human body temperature, in °C?','¿Cuál es la temperatura normal del cuerpo, en °C?'),37,W('°C','°C')],
 [W('How many feet are in one mile?','¿Cuántos pies tiene una milla?'),5280,W('feet','pies')],
 [W('How tall is the Burj Khalifa, the world\'s tallest building, in meters?','¿Cuánto mide el Burj Khalifa, el edificio más alto del mundo, en metros?'),828,W('meters','metros')],
 [W('In what year was Coca-Cola invented?','¿En qué año se inventó la Coca-Cola?'),1886,null],
 [W('How many letters are in the Spanish alphabet?','¿Cuántas letras tiene el abecedario en español?'),27,W('letters','letras')],
 [W('How many time zones does Russia have?','¿Cuántos husos horarios tiene Rusia?'),11,W('time zones','husos horarios')],
 [W('In what year was the first Super Bowl played?','¿En qué año se jugó el primer Super Bowl?'),1967,null],
 [W('How many World Cups has Brazil won?','¿Cuántos Mundiales ha ganado Brasil?'),5,W('cups','copas')],
 [W('How high is a basketball hoop, in feet?','¿A qué altura está un aro de básquetbol, en pies?'),10,W('feet','pies')],
 [W('How old was the oldest person ever on record?','¿Cuántos años tenía la persona más longeva registrada?'),122,W('years','años')],
 [W('How long is a marathon, in miles?','¿Cuánto mide un maratón, en millas?'),26.2,W('miles','millas')],
 [W('How many eyes does a honeybee have?','¿Cuántos ojos tiene una abeja?'),5,W('eyes','ojos')],
 [W('In what year did the Berlin Wall fall?','¿En qué año cayó el Muro de Berlín?'),1989,null],
 [W('How many players are on a soccer field at once, both teams together?','¿Cuántos jugadores hay en una cancha de fútbol, sumando los dos equipos?'),22,W('players','jugadores')],
 [W('How many days does it take Earth to go around the Sun?','¿Cuántos días tarda la Tierra en darle la vuelta al Sol?'),365,W('days','días')],
 [W('How many legs do 10 spiders have in total?','¿Cuántas patas tienen 10 arañas en total?'),80,W('legs','patas')],
 [W('How many hours does a sloth sleep in a day in the wild, about?','¿Cuántas horas duerme un perezoso al día en la naturaleza, más o menos?'),10,W('hours','horas')],
 [W('How long is the Great Pyramid of Giza on each side, in meters?','¿Cuánto mide cada lado de la Gran Pirámide de Giza, en metros?'),230,W('meters','metros')],
 [W('How many strings does a violin have?','¿Cuántas cuerdas tiene un violín?'),4,W('strings','cuerdas')],
 [W('In what year did the Mexico City Metro open?','¿En qué año se inauguró el Metro de la Ciudad de México?'),1969,null],
 [W('How many cards are in a standard deck, without jokers?','¿Cuántas cartas tiene una baraja normal, sin comodines?'),52,W('cards','cartas')],
 // 200 more, Guy 2026-12-31
 [W('How many days are in a leap year?','¿Cuántos días tiene un año bisiesto?'),366,W('days','días')],
 [W('How many weeks are in a year?','¿Cuántas semanas tiene un año?'),52,W('weeks','semanas')],
 [W('How many hours are in one week?','¿Cuántas horas tiene una semana?'),168,W('hours','horas')],
 [W('How many seconds are in one day?','¿Cuántos segundos tiene un día?'),86400,W('seconds','segundos')],
 [W('How many minutes are in one week?','¿Cuántos minutos tiene una semana?'),10080,W('minutes','minutos')],
 [W('How many years are in a millennium?','¿Cuántos años tiene un milenio?'),1000,W('years','años')],
 [W('How many months have exactly 31 days?','¿Cuántos meses tienen exactamente 31 días?'),7,W('months','meses')],
 [W('How many days are in the month of February in a leap year?','¿Cuántos días tiene febrero en un año bisiesto?'),29,W('days','días')],
 [W('How many days does the Moon take to go around Earth, about?','¿Cuántos días tarda la Luna en dar la vuelta a la Tierra, más o menos?'),27,W('days','días')],
 [W('How many minutes long is a regulation NBA game, not counting overtime?','¿Cuántos minutos dura un partido oficial de la NBA, sin tiempo extra?'),48,W('minutes','minutos')],
 [W('How many minutes long is a soccer match, not counting extra time?','¿Cuántos minutos dura un partido de fútbol, sin tiempo agregado?'),90,W('minutes','minutos')],
 [W('How many minutes is one period of an NHL hockey game?','¿Cuántos minutos dura un periodo de hockey de la NHL?'),20,W('minutes','minutos')],
 [W('How many minutes long is an NFL game, not counting overtime?','¿Cuántos minutos dura un partido de la NFL, sin tiempo extra?'),60,W('minutes','minutos')],
 [W('How many innings are in a regular baseball game?','¿Cuántas entradas tiene un partido normal de béisbol?'),9,W('innings','entradas')],
 [W('How many rounds are in a championship boxing fight?','¿Cuántos rounds tiene una pelea de campeonato de boxeo?'),12,W('rounds','rounds')],
 [W('In what year did Christopher Columbus first reach the Americas?','¿En qué año llegó Cristóbal Colón por primera vez a América?'),1492,null],
 [W('In what year did the United States declare independence?','¿En qué año declaró su independencia Estados Unidos?'),1776,null],
 [W('In what year did World War II end?','¿En qué año terminó la Segunda Guerra Mundial?'),1945,null],
 [W('In what year did World War I begin?','¿En qué año empezó la Primera Guerra Mundial?'),1914,null],
 [W('In what year did the Mexican Revolution begin?','¿En qué año empezó la Revolución Mexicana?'),1910,null],
 [W('In what year was the Battle of Puebla, celebrated on Cinco de Mayo?','¿En qué año fue la Batalla de Puebla, que se celebra el Cinco de Mayo?'),1862,null],
 [W('In what year did Mexico City host the Summer Olympics?','¿En qué año fue la Ciudad de México sede de los Juegos Olímpicos?'),1968,null],
 [W('In what year did Mexico host its first World Cup?','¿En qué año fue México sede de su primer Mundial?'),1970,null],
 [W('In what year did the Wright brothers make their first powered flight?','¿En qué año hicieron los hermanos Wright su primer vuelo con motor?'),1903,null],
 [W('In what year did Google start?','¿En qué año empezó Google?'),1998,null],
 [W('In what year did Facebook launch?','¿En qué año salió Facebook?'),2004,null],
 [W('In what year did YouTube launch?','¿En qué año salió YouTube?'),2005,null],
 [W('In what year did the first Harry Potter book come out?','¿En qué año salió el primer libro de Harry Potter?'),1997,null],
 [W('In what year did the first Toy Story movie come out?','¿En qué año salió la primera película de Toy Story?'),1995,null],
 [W('In what year did Disneyland open in California?','¿En qué año abrió Disneyland en California?'),1955,null],
 [W('In what year did the Golden Gate Bridge open?','¿En qué año se abrió el puente Golden Gate?'),1937,null],
 [W('In what year did the Eiffel Tower open?','¿En qué año se inauguró la Torre Eiffel?'),1889,null],
 [W('In what year was the first Nintendo Game Boy released?','¿En qué año salió el primer Game Boy de Nintendo?'),1989,null],
 [W('In what year did the Panama Canal open?','¿En qué año se abrió el Canal de Panamá?'),1914,null],
 [W('In what year did Abraham Lincoln become president?','¿En qué año se convirtió Abraham Lincoln en presidente?'),1861,null],
 [W('In what year did the first Star Wars movie come out?','¿En qué año salió la primera película de Star Wars?'),1977,null],
 [W('In what year did the Beatles first play on The Ed Sullivan Show in the U.S.?','¿En qué año tocaron los Beatles por primera vez en el programa de Ed Sullivan en EE. UU.?'),1964,null],
 [W('In what year did the Chernobyl nuclear accident happen?','¿En qué año fue el accidente nuclear de Chernóbil?'),1986,null],
 [W('In what year did the euro coins and bills first come into use?','¿En qué año empezaron a usarse las monedas y billetes del euro?'),2002,null],
 [W('In what year was the first Mario Bros. game for the NES (Super Mario Bros.) released?','¿En qué año salió Super Mario Bros. para el NES?'),1985,null],
 [W('In what year did Benito Juárez become president of Mexico for the first time?','¿En qué año fue Benito Juárez presidente de México por primera vez?'),1858,null],
 [W('In what year did the Aztec capital Tenochtitlan fall to the Spanish?','¿En qué año cayó Tenochtitlan ante los españoles?'),1521,null],
 [W('In what year did the first Pokémon games come out in Japan?','¿En qué año salieron los primeros juegos de Pokémon en Japón?'),1996,null],
 [W('In what year did Hawaii become a U.S. state?','¿En qué año se convirtió Hawái en estado de EE. UU.?'),1959,null],
 [W('In what year did Texas become a U.S. state?','¿En qué año se convirtió Texas en estado de EE. UU.?'),1845,null],
 [W('How many chambers does the human heart have?','¿Cuántas cavidades tiene el corazón humano?'),4,W('chambers','cavidades')],
 [W('How many baby teeth do children usually have?','¿Cuántos dientes de leche tienen los niños normalmente?'),20,W('teeth','dientes')],
 [W('How many pairs of ribs does a person have?','¿Cuántos pares de costillas tiene una persona?'),12,W('pairs','pares')],
 [W('How many bones are in one human hand, wrist included?','¿Cuántos huesos tiene una mano humana, contando la muñeca?'),27,W('bones','huesos')],
 [W('How many liters of blood does an adult have, about?','¿Cuántos litros de sangre tiene un adulto, más o menos?'),5,W('liters','litros')],
 [W('How many legs does a lobster have?','¿Cuántas patas tiene una langosta?'),10,W('legs','patas')],
 [W('How many legs does an insect have?','¿Cuántas patas tiene un insecto?'),6,W('legs','patas')],
 [W('How many arms does a starfish usually have?','¿Cuántos brazos tiene normalmente una estrella de mar?'),5,W('arms','brazos')],
 [W('How many humps does a dromedary camel have?','¿Cuántas jorobas tiene un dromedario?'),1,W('humps','jorobas')],
 [W('How many months is an elephant pregnant, about?','¿Cuántos meses dura el embarazo de una elefanta, más o menos?'),22,W('months','meses')],
 [W('How many teeth does an adult dog have?','¿Cuántos dientes tiene un perro adulto?'),42,W('teeth','dientes')],
 [W('How fast can a cheetah run at top speed, in km/h, about?','¿Qué tan rápido puede correr un guepardo, en km/h, más o menos?'),110,W('km/h','km/h')],
 [W('How tall can a giraffe grow, in feet, about?','¿Cuánto puede medir una jirafa, en pies, más o menos?'),18,W('feet','pies')],
 [W('How many tons can a blue whale weigh, about?','¿Cuántas toneladas puede pesar una ballena azul, más o menos?'),150,W('tons','toneladas')],
 [W('How many years can a Galápagos tortoise live, about?','¿Cuántos años puede vivir una tortuga de Galápagos, más o menos?'),150,W('years','años')],
 [W('How many species of penguin are there, about?','¿Cuántas especies de pingüino hay, más o menos?'),18,W('species','especies')],
 [W('How many stomachs does a cow have? (or stomach compartments)','¿Cuántos estómagos tiene una vaca? (o compartimentos)'),4,null],
 [W('How many legs does a crab have, counting its claws?','¿Cuántas patas tiene un cangrejo, contando las pinzas?'),10,W('legs','patas')],
 [W('How many whiskers does a cat usually have on its face, about?','¿Cuántos bigotes tiene normalmente un gato en la cara, más o menos?'),24,W('whiskers','bigotes')],
 [W('How many times a minute does an adult heart beat when resting, about?','¿Cuántas veces por minuto late el corazón de un adulto en reposo, más o menos?'),70,W('beats','latidos')],
 [W('How many muscles are in the human body, about?','¿Cuántos músculos tiene el cuerpo humano, más o menos?'),600,W('muscles','músculos')],
 [W('How many planets are in our solar system?','¿Cuántos planetas hay en nuestro sistema solar?'),8,W('planets','planetas')],
 [W('How many moons does Mars have?','¿Cuántas lunas tiene Marte?'),2,W('moons','lunas')],
 [W('How many minutes does sunlight take to reach Earth, about?','¿Cuántos minutos tarda la luz del Sol en llegar a la Tierra, más o menos?'),8,W('minutes','minutos')],
 [W('How many Earths could fit across the Sun\'s width, about?','¿Cuántas Tierras cabrían a lo ancho del Sol, más o menos?'),109,W('Earths','Tierras')],
 [W('How many days does Mars take to go around the Sun, about?','¿Cuántos días tarda Marte en dar la vuelta al Sol, más o menos?'),687,W('days','días')],
 [W('How many hours long is one day on Jupiter, about?','¿Cuántas horas dura un día en Júpiter, más o menos?'),10,W('hours','horas')],
 [W('How far is the Sun from Earth, in millions of kilometers (about)?','¿Qué tan lejos está el Sol de la Tierra, en millones de kilómetros (más o menos)?'),150,W('million km','millones de km')],
 [W('How many continents are there?','¿Cuántos continentes hay?'),7,W('continents','continentes')],
 [W('How many oceans are there?','¿Cuántos océanos hay?'),5,W('oceans','océanos')],
 [W('How many countries are in South America?','¿Cuántos países hay en América del Sur?'),12,W('countries','países')],
 [W('How many countries are in Central America?','¿Cuántos países hay en Centroamérica?'),7,W('countries','países')],
 [W('How many states are in the United States?','¿Cuántos estados tiene Estados Unidos?'),50,W('states','estados')],
 [W('How many provinces does Canada have?','¿Cuántas provincias tiene Canadá?'),10,W('provinces','provincias')],
 [W('How long is the Nile River, in kilometers (about)?','¿Cuánto mide el río Nilo, en kilómetros (más o menos)?'),6650,W('km','km')],
 [W('How deep is the deepest point of the ocean, in meters (about)?','¿Qué tan profundo es el punto más hondo del océano, en metros (más o menos)?'),10900,W('meters','metros')],
 [W('How tall is the volcano Popocatépetl, in meters (about)?','¿Cuánto mide el volcán Popocatépetl, en metros (más o menos)?'),5400,W('meters','metros')],
 [W('How tall is Pico de Orizaba, Mexico\'s highest mountain, in meters (about)?','¿Cuánto mide el Pico de Orizaba, la montaña más alta de México, en metros (más o menos)?'),5636,W('meters','metros')],
 [W('How long is the border between Mexico and the United States, in kilometers (about)?','¿Cuánto mide la frontera entre México y Estados Unidos, en kilómetros (más o menos)?'),3145,W('km','km')],
 [W('How many kilometers around is Earth at the equator, about?','¿Cuántos kilómetros mide la Tierra alrededor del ecuador, más o menos?'),40075,W('km','km')],
 [W('How old is Earth, in millions of years (about)?','¿Cuántos millones de años tiene la Tierra, más o menos?'),4500,W('million years','millones de años')],
 [W('What is the hottest temperature ever recorded on Earth, in °F (Death Valley)?','¿Cuál es la temperatura más alta registrada en la Tierra, en °F (Valle de la Muerte)?'),134,W('°F','°F')],
 [W('At what temperature does water freeze, in °F?','¿A qué temperatura se congela el agua, en °F?'),32,W('°F','°F')],
 [W('How many thousand kilometers does light travel in one second, about?','¿Cuántos miles de kilómetros viaja la luz en un segundo, más o menos?'),300,W('thousand km','mil km')],
 [W('How many people have walked on the Moon?','¿Cuántas personas han caminado en la Luna?'),12,W('people','personas')],
 [W('How many stars are on the flag of the United States?','¿Cuántas estrellas tiene la bandera de Estados Unidos?'),50,W('stars','estrellas')],
 [W('How many stripes are on the flag of the United States?','¿Cuántas franjas tiene la bandera de Estados Unidos?'),13,W('stripes','franjas')],
 [W('How many points does a maple leaf on Canada\'s flag have?','¿Cuántas puntas tiene la hoja de maple de la bandera de Canadá?'),11,W('points','puntas')],
 [W('How many players are on a basketball court at once, both teams together?','¿Cuántos jugadores hay en una cancha de básquetbol a la vez, contando los dos equipos?'),10,W('players','jugadores')],
 [W('How many players are on a baseball team\'s field on defense?','¿Cuántos jugadores defienden en el campo en béisbol?'),9,W('players','jugadores')],
 [W('How many players does an American football team have on the field?','¿Cuántos jugadores tiene en el campo un equipo de fútbol americano?'),11,W('players','jugadores')],
 [W('How many points is a touchdown worth?','¿Cuántos puntos vale un touchdown?'),6,W('points','puntos')],
 [W('How many yards long is an American football field, not counting end zones?','¿Cuántas yardas mide un campo de fútbol americano, sin contar las zonas de anotación?'),100,W('yards','yardas')],
 [W('How many feet is it from a baseball pitcher\'s mound to home plate, about?','¿Cuántos pies hay del montículo del pícher a home, más o menos?'),60,W('feet','pies')],
 [W('How many feet apart are the bases in baseball?','¿Cuántos pies hay entre las bases en béisbol?'),90,W('feet','pies')],
 [W('How many holes are in a standard round of golf?','¿Cuántos hoyos tiene una ronda normal de golf?'),18,W('holes','hoyos')],
 [W('How many pins are in a game of bowling?','¿Cuántos pinos hay en el boliche?'),10,W('pins','pinos')],
 [W('What is a perfect score in bowling?','¿Cuál es la puntuación perfecta en el boliche?'),300,W('points','puntos')],
 [W('How many dimples does a golf ball have, about?','¿Cuántos hoyuelos tiene una pelota de golf, más o menos?'),350,W('dimples','hoyuelos')],
 [W('How many teams play in the NFL?','¿Cuántos equipos juegan en la NFL?'),32,W('teams','equipos')],
 [W('How many teams play in the NBA?','¿Cuántos equipos juegan en la NBA?'),30,W('teams','equipos')],
 [W('How many teams play in Major League Baseball?','¿Cuántos equipos juegan en las Grandes Ligas de béisbol?'),30,W('teams','equipos')],
 [W('How many teams play in Liga MX, Mexico\'s top soccer league?','¿Cuántos equipos juegan en la Liga MX?'),18,W('teams','equipos')],
 [W('How many teams play in the 2026 World Cup?','¿Cuántas selecciones juegan en el Mundial 2026?'),48,W('teams','selecciones')],
 [W('How many World Cups has Germany won (counting West Germany)?','¿Cuántos Mundiales ha ganado Alemania (contando Alemania Occidental)?'),4,W('World Cups','Mundiales')],
 [W('How many World Cups has Argentina won?','¿Cuántos Mundiales ha ganado Argentina?'),3,W('World Cups','Mundiales')],
 [W('How many rings are on the Olympic flag?','¿Cuántos aros tiene la bandera olímpica?'),5,W('rings','aros')],
 [W('How many meters long is an Olympic swimming pool?','¿Cuántos metros mide una alberca olímpica?'),50,W('meters','metros')],
 [W('How many squares are on a Scrabble board?','¿Cuántas casillas tiene un tablero de Scrabble?'),225,W('squares','casillas')],
 [W('How many dots are on a standard six-sided die, all faces together?','¿Cuántos puntos tiene un dado normal, sumando todas las caras?'),21,W('dots','puntos')],
 [W('How many pieces does each player start with in chess?','¿Con cuántas piezas empieza cada jugador en el ajedrez?'),16,W('pieces','piezas')],
 [W('How many checkers does each player start with?','¿Con cuántas fichas empieza cada jugador en las damas?'),12,W('pieces','fichas')],
 [W('How many dominoes are in a standard double-six set?','¿Cuántas fichas tiene un dominó normal (doble seis)?'),28,W('tiles','fichas')],
 [W('How many cards are in a Lotería deck?','¿Cuántas cartas tiene una baraja de Lotería?'),54,W('cards','cartas')],
 [W('How many spaces are on a Monopoly board?','¿Cuántas casillas tiene un tablero de Monopoly?'),40,W('spaces','casillas')],
 [W('How many squares are on a Rubik\'s Cube, all sides together?','¿Cuántos cuadritos tiene un cubo de Rubik, contando todas las caras?'),54,W('squares','cuadritos')],
 [W('How many numbers are on a roulette wheel in an American casino (0 and 00 included)?','¿Cuántos números tiene una ruleta americana (contando 0 y 00)?'),38,W('numbers','números')],
 [W('How many grams of sugar are in a 12-ounce can of Coca-Cola, about?','¿Cuántos gramos de azúcar tiene una lata de Coca-Cola de 355 ml, más o menos?'),39,W('grams','gramos')],
 [W('How many calories are in a medium banana, about?','¿Cuántas calorías tiene un plátano mediano, más o menos?'),105,W('calories','calorías')],
 [W('How many calories are in one large egg, about?','¿Cuántas calorías tiene un huevo grande, más o menos?'),72,W('calories','calorías')],
 [W('How many cups are in one gallon?','¿Cuántas tazas hay en un galón?'),16,W('cups','tazas')],
 [W('How many tablespoons are in one cup?','¿Cuántas cucharadas hay en una taza?'),16,W('tablespoons','cucharadas')],
 [W('How many teaspoons are in one tablespoon?','¿Cuántas cucharaditas hay en una cucharada?'),3,W('teaspoons','cucharaditas')],
 [W('How many slices is a large pizza usually cut into?','¿En cuántas rebanadas se corta normalmente una pizza grande?'),8,W('slices','rebanadas')],
 [W('How many eggs are in a dozen and a half?','¿Cuántos huevos hay en docena y media?'),18,W('eggs','huevos')],
 [W('How many Scoville heat units can a habanero pepper reach, in thousands (about)?','¿Cuántos miles de unidades Scoville puede llegar a tener un chile habanero, más o menos?'),350,W('thousand','mil')],
 [W('How many kernels are on an ear of corn, about?','¿Cuántos granos tiene un elote, más o menos?'),800,W('kernels','granos')],
 [W('How many seeds are on the outside of a strawberry, about?','¿Cuántas semillas tiene una fresa por fuera, más o menos?'),200,W('seeds','semillas')],
 [W('What temperature should chicken be cooked to, in °F?','¿A qué temperatura se debe cocinar el pollo, en °F?'),165,W('°F','°F')],
 [W('How many liters of water should an adult drink a day, about?','¿Cuántos litros de agua debe tomar un adulto al día, más o menos?'),2,W('liters','litros')],
 [W('How many M&M\'s colors are there in a classic bag?','¿Cuántos colores de M&M\'s hay en una bolsa clásica?'),6,W('colors','colores')],
 [W('How many inches are in one foot?','¿Cuántas pulgadas hay en un pie?'),12,W('inches','pulgadas')],
 [W('How many centimeters are in one inch, about? (round to the nearest whole number)','¿Cuántos centímetros hay en una pulgada, redondeado?'),3,W('cm','cm')],
 [W('How many feet are in one yard?','¿Cuántos pies hay en una yarda?'),3,W('feet','pies')],
 [W('How many meters are in one kilometer?','¿Cuántos metros hay en un kilómetro?'),1000,W('meters','metros')],
 [W('How many ounces are in one pound?','¿Cuántas onzas hay en una libra?'),16,W('ounces','onzas')],
 [W('How many pounds are in one kilogram, about? (round to the nearest whole number)','¿Cuántas libras hay en un kilogramo, redondeado?'),2,W('pounds','libras')],
 [W('How many grams are in one kilogram?','¿Cuántos gramos hay en un kilogramo?'),1000,W('grams','gramos')],
 [W('How many milliliters are in a liter?','¿Cuántos mililitros hay en un litro?'),1000,W('ml','ml')],
 [W('How many pennies are in a dollar?','¿Cuántos centavos hay en un dólar?'),100,W('cents','centavos')],
 [W('How many quarters are in ten dollars?','¿Cuántas monedas de 25 centavos hay en diez dólares?'),40,W('quarters','monedas')],
 [W('How many sides does a stop sign have?','¿Cuántos lados tiene una señal de alto?'),8,W('sides','lados')],
 [W('How many sides does a hexagon have?','¿Cuántos lados tiene un hexágono?'),6,W('sides','lados')],
 [W('How many degrees are in a circle?','¿Cuántos grados tiene un círculo?'),360,W('degrees','grados')],
 [W('How many degrees do the angles of a triangle add up to?','¿Cuántos grados suman los ángulos de un triángulo?'),180,W('degrees','grados')],
 [W('How many zeros are in one million?','¿Cuántos ceros tiene un millón?'),6,W('zeros','ceros')],
 [W('How many zeros are in one billion (U.S. billion)?','¿Cuántos ceros tiene mil millones?'),9,W('zeros','ceros')],
 [W('How many keys are on a standard computer keyboard, about?','¿Cuántas teclas tiene un teclado de computadora normal, más o menos?'),104,W('keys','teclas')],
 [W('How many characters could the first tweets have?','¿Cuántos caracteres podían tener los primeros tuits?'),140,W('characters','caracteres')],
 [W('How many strings does a standard guitar have?','¿Cuántas cuerdas tiene una guitarra normal?'),6,W('strings','cuerdas')],
 [W('How many strings does a standard bass guitar have?','¿Cuántas cuerdas tiene un bajo eléctrico normal?'),4,W('strings','cuerdas')],
 [W('How many lines are in a music staff?','¿Cuántas líneas tiene un pentagrama?'),5,W('lines','líneas')],
 [W('How many players are in a string quartet?','¿Cuántos músicos hay en un cuarteto de cuerdas?'),4,W('players','músicos')],
 [W('How many letters are in the English alphabet?','¿Cuántas letras tiene el alfabeto en inglés?'),26,W('letters','letras')],
 [W('How many vowels are there in English and Spanish?','¿Cuántas vocales hay en español y en inglés?'),5,W('vowels','vocales')],
 [W('How many colors are in a rainbow, as usually counted?','¿Cuántos colores tiene el arcoíris, como se cuentan normalmente?'),7,W('colors','colores')],
 [W('How many years are in a decade and a half?','¿Cuántos años hay en una década y media?'),15,W('years','años')],
 [W('How many sheets of paper are in a ream?','¿Cuántas hojas tiene un paquete (resma) de papel?'),500,W('sheets','hojas')],
 [W('How many miles per hour is the speed limit on most U.S. interstates in rural areas, about?','¿Cuál es el límite de velocidad en la mayoría de las autopistas rurales de EE. UU., en millas por hora, más o menos?'),70,W('mph','mph')],
 [W('How many steps lead to the top of El Castillo pyramid at Chichén Itzá, all four sides together?','¿Cuántos escalones tiene la pirámide de El Castillo en Chichén Itzá, sumando los cuatro lados?'),364,W('steps','escalones')],
 [W('How tall is the Pyramid of the Sun at Teotihuacan, in meters (about)?','¿Cuánto mide la Pirámide del Sol en Teotihuacan, en metros (más o menos)?'),65,W('meters','metros')],
 [W('How tall is the Angel of Independence column in Mexico City, in meters (about)?','¿Cuánto mide la columna del Ángel de la Independencia, en metros (más o menos)?'),45,W('meters','metros')],
 [W('How tall is the Empire State Building to its tip, in meters (about)?','¿Cuánto mide el Empire State hasta la punta, en metros (más o menos)?'),443,W('meters','metros')],
 [W('How tall is Big Ben\'s tower in London, in meters (about)?','¿Cuánto mide la torre del Big Ben en Londres, en metros (más o menos)?'),96,W('meters','metros')],
 [W('How long is the Great Wall of China, in kilometers, counting all its parts (about)?','¿Cuánto mide la Gran Muralla China, en kilómetros, contando todas sus partes (más o menos)?'),21000,W('km','km')],
 [W('How many faces are carved into Mount Rushmore?','¿Cuántas caras están talladas en el Monte Rushmore?'),4,W('faces','caras')],
 [W('How many floors does the Burj Khalifa have, about?','¿Cuántos pisos tiene el Burj Khalifa, más o menos?'),163,W('floors','pisos')],
 [W('How many islands make up Hawaii\'s main islands?','¿Cuántas islas principales tiene Hawái?'),8,W('islands','islas')],
 [W('How many Great Lakes are there?','¿Cuántos Grandes Lagos hay?'),5,W('lakes','lagos')],
 [W('How many countries border Mexico?','¿Con cuántos países tiene frontera México?'),3,W('countries','países')],
 [W('How many countries are in the European Union?','¿Cuántos países hay en la Unión Europea?'),27,W('countries','países')],
 [W('How many official languages does Switzerland have?','¿Cuántos idiomas oficiales tiene Suiza?'),4,W('languages','idiomas')],
 [W('How many countries in the world have Spanish as an official language, about?','¿En cuántos países el español es idioma oficial, más o menos?'),21,W('countries','países')],
 [W('About how many people live in Mexico City\'s metro area, in millions?','¿Cuántas personas viven en la zona metropolitana de la Ciudad de México, en millones (más o menos)?'),22,W('million','millones')],
 [W('About how many people live in Texas, in millions?','¿Cuántas personas viven en Texas, en millones (más o menos)?'),31,W('million','millones')],
 [W('About how many people live on Earth, in billions?','¿Cuántas personas viven en la Tierra, en miles de millones (más o menos)?'),8,W('billion','mil millones')],
 [W('About how many people live in China, in millions?','¿Cuántas personas viven en China, en millones (más o menos)?'),1410,W('million','millones')],
 [W('How many U.S. presidents have there been, counting Trump\'s two terms as two presidencies?','¿Cuántas presidencias ha tenido EE. UU., contando los dos mandatos de Trump por separado?'),47,W('presidencies','presidencias')],
 [W('How many senators are in the U.S. Senate?','¿Cuántos senadores hay en el Senado de EE. UU.?'),100,W('senators','senadores')],
 [W('How many years is a U.S. president\'s term?','¿Cuántos años dura el mandato de un presidente de EE. UU.?'),4,W('years','años')],
 [W('How many years is a Mexican president\'s term?','¿Cuántos años dura el mandato de un presidente de México?'),6,W('years','años')],
 [W('How many amendments does the U.S. Constitution have?','¿Cuántas enmiendas tiene la Constitución de EE. UU.?'),27,W('amendments','enmiendas')],
 [W('How many Harry Potter books are in the main series?','¿Cuántos libros tiene la serie principal de Harry Potter?'),7,W('books','libros')],
 [W('How many dwarfs are in Snow White?','¿Cuántos enanos hay en Blancanieves?'),7,W('dwarfs','enanos')],
 [W('How many Dalmatian puppies are in the title of the Disney movie?','¿Cuántos dálmatas hay en el título de la película de Disney?'),101,W('dalmatians','dálmatas')],
 [W('How many ghosts chase Pac-Man in the original game?','¿Cuántos fantasmas persiguen a Pac-Man en el juego original?'),4,W('ghosts','fantasmas')],
 [W('How many original Pokémon were there in the first games?','¿Cuántos Pokémon había en los primeros juegos?'),151,W('Pokémon','Pokémon')],
 [W('How many members were in The Beatles?','¿Cuántos integrantes tenía The Beatles?'),4,W('members','integrantes')],
 [W('How many Ninja Turtles are there?','¿Cuántas Tortugas Ninja hay?'),4,W('turtles','tortugas')],
 [W('How many episodes of Friends were made, about?','¿Cuántos episodios de Friends se hicieron, más o menos?'),236,W('episodes','episodios')],
 [W('How many valves does a standard trumpet have?','¿Cuántos pistones tiene una trompeta normal?'),3,W('valves','pistones')],
 [W('How many musicians are usually in a mariachi band, about?','¿Cuántos músicos tiene normalmente un mariachi, más o menos?'),8,W('musicians','músicos')],
 [W('How many days are in the Day of the Dead celebration, usually (Nov 1 and 2)?','¿Cuántos días dura normalmente la celebración del Día de Muertos (1 y 2 de noviembre)?'),2,W('days','días')],
 [W('How many candles are on a menorah used for Hanukkah?','¿Cuántas velas tiene una menorá de Janucá?'),9,W('candles','velas')],
 [W('How many reindeer pull Santa\'s sleigh, counting Rudolph?','¿Cuántos renos jalan el trineo de Santa, contando a Rudolph?'),9,W('reindeer','renos')],
];
const ART=`<svg viewBox="0 0 120 90" aria-hidden="true"><rect x="8" y="50" width="104" height="8" rx="4" fill="#cfd8dc"/><g fill="#546e7a"><rect x="16" y="44" width="3" height="20"/><rect x="40" y="44" width="3" height="20"/><rect x="64" y="44" width="3" height="20"/><rect x="88" y="44" width="3" height="20"/></g><path d="M74 54V22" stroke="#2f9e44" stroke-width="4"/><path d="M74 22l18 6-18 6z" fill="#2f9e44"/><circle cx="34" cy="54" r="7" fill="#e8590c"/><circle cx="58" cy="54" r="7" fill="#1c7ed6"/><circle cx="96" cy="54" r="7" fill="#ae3ec9"/><text x="60" y="84" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="14" font-weight="700" fill="#2f9e44">≈ 330?</text></svg>`;
const fmtN=n=>{const s=Number(n);return Number.isInteger(s)?s.toLocaleString('en-US'):s.toLocaleString('en-US',{maximumFractionDigits:2})};

function create(ctx,roster,set){
  const P=ctx.P,name=id=>P(id)?P(id).name:'?',on=id=>P(id)&&P(id).connected;
  const rounds=+set.rounds||10,time=+set.time||30;
  const deck=shuffle(BANK).slice(0,rounds);
  const G={phase:'ask',r:0,q:null,guess:{},score:{},seq:0,hold:0,after:null,res:[]};
  roster.forEach(id=>G.score[id]=0);
  function later(ms,fn){G.hold=Date.now()+ms;G.after=fn}
  function next(){if(G.r>=deck.length)return finish();G.q=deck[G.r];G.r++;G.guess={};G.phase='ask';G.seq++;ctx.timer(time);SND.whoosh()}
  function reveal(){
    if(G.phase!=='ask')return;ctx.stop();G.phase='reveal';G.seq++;
    const ans=G.q[1];
    const list=Object.entries(G.guess).map(([id,v])=>({id,v,d:Math.abs(v-ans)})).sort((a,b)=>a.d-b.d);
    // closest 3 distinct distances score 3, 2, 1; a spot-on answer gets +2 extra
    const ds=[...new Set(list.map(x=>x.d))];
    list.forEach(x=>{const k=ds.indexOf(x.d);x.pts=k<3?3-k:0;if(x.d===0)x.pts+=2;G.score[x.id]+=x.pts});
    G.res=list;SND[list.length&&list[0].d===0?'fanfare':'ding']();later(8000,next);
  }
  function finish(){
    G.phase='end';ctx.stop();ctx.draw();ctx.push();
    const best=Math.max(...roster.map(id=>G.score[id]));
    ctx.over({title:'Final scores',rows:roster.slice().sort((a,b)=>G.score[b]-G.score[a]).map(id=>({id,score:'{n} pts',sv:{n:G.score[id]},win:G.score[id]===best}))});
  }
  const unit=()=>G.q[2]?` <small>${esc(L(G.q[2]))}</small>`:'';
  function line(){
    const ans=G.q[1],vals=[ans,...G.res.map(x=>x.v)];let lo=Math.min(...vals),hi=Math.max(...vals);if(hi===lo){hi+=1;lo-=1}
    const pad=(hi-lo)*.08;lo-=pad;hi+=pad;const x=v=>((v-lo)/(hi-lo)*100).toFixed(2);
    return`<div class="bpline"><div class="bpbar"></div><div class="bpans" style="left:${x(ans)}%"><b>${fmtN(ans)}</b></div>
      ${G.res.map((r,i)=>`<div class="bpdot" style="left:${x(r.v)}%;background:${P(r.id)?.color||'#888'};top:${(i%3)*34+70}px" title="${esc(name(r.id))}">${esc(name(r.id)[0])}</div>`).join('')}</div>`;
  }
  return{
    start(){next()},
    tick(){if(G.hold&&Date.now()>=G.hold){G.hold=0;const f=G.after;G.after=null;f&&f();ctx.draw();ctx.push()}},
    render(){
      const head=`<div class="topline"><span class="pill">${t('Question {a} of {b}',{a:G.r,b:deck.length})}</span><span class="sp"></span>${G.phase==='ask'?ctx.clock():''}</div>`;
      const q=`<div class="kq"><b>${esc(G.q[0].en)}</b><small>${esc(G.q[0].es)}</small></div>`;
      const board=`<div class="chips" style="justify-content:center">${roster.map(id=>ctx.chip(P(id),G.phase==='ask'&&G.guess[id]!==undefined?'done':'',` <em>${G.score[id]}</em>`)).join('')}</div>`;
      if(G.phase==='ask')return`${head}<div class="stage">${q}<div class="banner">${t('Type your best guess on your phone. Closest wins!')}</div>${board}</div>`;
      if(G.phase==='end')return`${head}<div class="stage"><h1>${t('Game over!')}</h1></div>`;
      const top=G.res.filter(x=>x.pts>0);
      return`${head}<div class="stage">${q}<div class="bpbig">${fmtN(G.q[1])}${unit()}</div>${line()}
        <div class="chips" style="justify-content:center">${G.res.map(x=>`<span class="pill" style="${x.pts?'':'opacity:.6'}"><b style="color:${P(x.id)?.color}">${esc(name(x.id))}</b>: ${fmtN(x.v)}${x.pts?` · +${x.pts}`:''}${x.d===0?' 🎯':''}</span>`).join('')||`<span class="pill">${t('No guesses this time')}</span>`}</div>${top.length?'':''}${board}</div>`;
    },
    timeout(){reveal();ctx.draw();ctx.push()},
    left(){if(G.phase==='ask'&&roster.filter(on).every(id=>G.guess[id]!==undefined)){reveal();ctx.draw();ctx.push()}},
    msg(p,d){
      if(d.a!=='guess'||G.phase!=='ask'||G.guess[p.id]!==undefined)return;
      const v=Number(String(d.v).replace(/,/g,''));if(!isFinite(v))return;
      G.guess[p.id]=v;SND.tick();if(roster.filter(on).every(id=>G.guess[id]!==undefined))reveal();ctx.draw();ctx.push();
    },
    state(p){
      const me=p.id,base={q:G.q&&G.q[0],unit:G.q&&G.q[2],score:G.score[me],bk:G.seq};
      if(G.phase==='end')return{...base,v:'end',k:'end',timed:false};
      if(G.phase==='ask')return{...base,v:'ask',k:'a'+G.r+(G.guess[me]!==undefined?'d':''),done:G.guess[me]!==undefined,mine:G.guess[me],ans:p.bot?G.q[1]:undefined};
      const r=G.res.find(x=>x.id===me);
      return{...base,v:'reveal',k:'r'+G.r,timed:false,ans:G.q[1],mine:r?r.v:null,pts:r?r.pts:0};
    }
  };
}
const phone={
  render(S,api,el){
    if(S.v==='ask'){
      el.innerHTML=`<h1 class="hmsg">${bi(S.q)}</h1>`+(S.done?`<div class="center"><p class="muted">${t('Your guess:')} <b>${fmtN(S.mine)}</b></p><p class="muted">${t('Waiting for the others…')}</p></div>`
        :`<div class="row2"><input id="bpv" type="text" inputmode="decimal" autocomplete="off" placeholder="${t('Your number')}" style="font-size:26px"><button class="pri" id="bpgo" style="flex:0 0 96px">${t('Send')}</button></div>${S.unit?`<p class="muted" style="margin:0">${t('Answer in')} ${bi(S.unit)}</p>`:''}<p class="muted" id="bperr" style="margin:0;color:var(--bad,#e03131)"></p>`);
      const v=el.querySelector('#bpv');if(v){const go=()=>{const n=Number(v.value.replace(/[, ]/g,''));if(v.value.trim()===''||!isFinite(n)){el.querySelector('#bperr').textContent=t('Type a number, like 1500');return}el.querySelector('#bpgo').disabled=true;v.disabled=true;api.sure({a:'guess',v:n})};
        el.querySelector('#bpgo').onclick=go;v.onkeydown=e=>{if(e.key==='Enter')go()}}
    }else if(S.v==='reveal')el.innerHTML=`<div class="center"><p class="muted">${t('The answer:')}</p><h1 class="hmsg" style="font-size:44px">${fmtN(S.ans)}</h1>${S.mine!=null?`<p class="muted">${t('Your guess:')} <b>${fmtN(S.mine)}</b></p>`:''}<h1 class="hmsg">${S.pts?t('+{n} points!',{n:S.pts}):t('No points this time')}</h1><div class="pill" style="font-size:22px">${t('{n} pts',{n:S.score})}</div></div>`;
    else el.innerHTML=`<div class="center"><h1 class="hmsg">${t('Game over!')}</h1></div>`;
  },
  update(){}
};
// bots guess somewhere near the real answer
function bot(S){if(S.v==='ask'&&!S.done){const a=S.ans||100;const v=a*(0.55+Math.random()*0.9);return{a:'guess',v:a>=100?Math.round(v):Math.round(v*10)/10}}return null}
registerGame({id:'ballpark',name:'Ballpark',tag:'Every answer is a number. Closest guess wins, no trivia expert needed.',players:[2,12],art:ART,bot,
  how:['The TV asks a question with a <b>number</b> for an answer, like "How tall is the Eiffel Tower, in meters?", in English and Spanish.','Everyone types their best guess on their phone.','The TV shows everyone\'s guess on a number line. The 3 closest get <b>3, 2 and 1 points</b>. Spot on? <b>+2 more</b> 🎯.','Most points after the last question wins.'],
  howEs:['La tele hace una pregunta cuya respuesta es un <b>número</b>, como "¿Cuánto mide la Torre Eiffel, en metros?", en inglés y español.','Todos escriben su mejor cálculo en su teléfono.','La tele muestra las respuestas de todos en una recta numérica. Los 3 más cercanos ganan <b>3, 2 y 1 puntos</b>. ¿Exacto? <b>+2 más</b> 🎯.','Gana quien tenga más puntos al final.'],
  settings:[{k:'rounds',label:'Questions',opts:[[6,'6'],[10,'10'],[15,'15']],def:10},{k:'time',label:'Time to answer',opts:[[20,'20 sec'],[30,'30 sec'],[45,'45 sec']],def:30}],
  create,phone});
})();
