/* ===================================================================
   games-embedded.js — podaci o igrama ugradjeni direktno u JS
   (izbegava fetch() koji ne radi sa file:// protokolom kad se
   HTML stranica otvara duplim klikom, bez lokalnog servera)
   =================================================================== */

var PODACI_O_IGRAMA = {
  "porodicne": {
    "sr": "Porodične",
    "en": "Family",
    "games": [
      {
        "id": "katan",
        "img": "katan.svg",
        "name": {
          "sr": "Katan",
          "en": "Catan"
        },
        "shortDesc": {
          "sr": "Naselite ostrvo, trgujte sirovinama i gradite put do pobede.",
          "en": "Settle an island, trade resources, and build your way to victory."
        },
        "longDesc": {
          "sr": "Katan je klasična strategija naseljavanja u kojoj igrači prikupljaju drvo, glinu, vunu, žito i rudu kako bi gradili naselja, gradove i puteve. Pregovaranje i trgovina sa ostalim igračima su ključni za uspeh, a svaka partija je drugačija zahvaljujući nasumičnom rasporedu terena.",
          "en": "Catan is a classic settlement strategy game where players gather wood, clay, wool, grain, and ore to build settlements, cities, and roads. Negotiation and trade with other players are key to success, and every game is different thanks to the randomized board layout."
        },
        "players": "3-4",
        "age": "10+",
        "duration": "60-90 min",
        "price": 3490,
        "category": "porodicne"
      },
      {
        "id": "carcasonne",
        "img": "carcassonne.svg",
        "name": {
          "sr": "Karkason",
          "en": "Carcassonne"
        },
        "shortDesc": {
          "sr": "Slažite pejzaž od pločica i osvajajte gradove, puteve i manastire.",
          "en": "Build a landscape from tiles and claim cities, roads, and cloisters."
        },
        "longDesc": {
          "sr": "Karkason je igra postavljanja pločica u kojoj igrači naizmenično dodaju delove pejzaža i postavljaju svoje sledbenike da osvoje gradove, puteve, manastire i polja. Jednostavna pravila i brzi tok partije čine je idealnom za sve generacije.",
          "en": "Carcassonne is a tile-placement game where players take turns adding landscape pieces and placing their followers to claim cities, roads, cloisters, and fields. Simple rules and a fast pace make it ideal for all generations."
        },
        "players": "2-5",
        "age": "8+",
        "duration": "30-45 min",
        "price": 2990,
        "category": "porodicne"
      },
      {
        "id": "dixit",
        "img": "dixit.svg",
        "name": {
          "sr": "Diksit",
          "en": "Dixit"
        },
        "shortDesc": {
          "sr": "Maštovita igra pogađanja kroz snovima slične, ilustrovane karte.",
          "en": "An imaginative guessing game played with dreamlike illustrated cards."
        },
        "longDesc": {
          "sr": "Diksit okuplja igrače oko prelepo ilustrovanih karata. Jedan igrač izmišlja rečenicu ili pojam inspirisan svojom kartom, a ostali pokušavaju da pogode koja je karta u pitanju birajući iz sopstvenih ruku. Igra je laka za učenje, a teška za savladavanje pravog balansa između jasnog i misterioznog.",
          "en": "Dixit gathers players around beautifully illustrated cards. One player invents a phrase or concept inspired by their card, and the others try to guess which card it is by choosing from their own hands. The game is easy to learn but tricky to master in finding the right balance between obvious and mysterious."
        },
        "players": "3-6",
        "age": "8+",
        "duration": "30 min",
        "price": 3290,
        "category": "porodicne"
      }
    ]
  },
  "strateske": {
    "sr": "Strateške",
    "en": "Strategy",
    "games": [
      {
        "id": "terraformiranje-marsa",
        "img": "terraforming-mars.svg",
        "name": {
          "sr": "Teraformiranje Marsa",
          "en": "Terraforming Mars"
        },
        "shortDesc": {
          "sr": "Vodite korporaciju u trci za pretvaranje Marsa u nastanjivu planetu.",
          "en": "Lead a corporation racing to turn Mars into a habitable planet."
        },
        "longDesc": {
          "sr": "U Teraformiranju Marsa igrači predstavljaju velike korporacije koje se utrkuju da povećaju temperaturu, nivo kiseonika i broj okeana na Marsu, sve dok razvijaju sopstvenu infrastrukturu i tehnologiju. Igra kombinuje izgradnju tabli sa upravljanjem resursima i nudi veliku dubinu za ljubitelje strategije.",
          "en": "In Terraforming Mars, players represent megacorporations racing to raise the temperature, oxygen level, and ocean coverage on Mars, all while developing their own infrastructure and technology. The game combines tableau building with resource management and offers great depth for strategy fans."
        },
        "players": "1-5",
        "age": "12+",
        "duration": "120 min",
        "price": 6490,
        "category": "strateske"
      },
      {
        "id": "sedam-cuda",
        "img": "7-wonders.svg",
        "name": {
          "sr": "Sedam Čuda",
          "en": "7 Wonders"
        },
        "shortDesc": {
          "sr": "Razvijte antičku civilizaciju kroz tri doba draftovanjem karata.",
          "en": "Develop an ancient civilization across three eras by drafting cards."
        },
        "longDesc": {
          "sr": "Sedam Čuda je igra draftovanja karata u kojoj svaki igrač vodi jednu od sedam velikih antičkih civilizacija. Tokom tri doba igrači biraju karte koje donose resurse, vojnu moć, naučni napredak ili novac, a partija se završava bodovanjem najuspešnije civilizacije.",
          "en": "7 Wonders is a card-drafting game where each player leads one of seven great ancient civilizations. Across three eras, players pick cards that provide resources, military strength, scientific progress, or money, with the game ending in scoring of the most successful civilization."
        },
        "players": "2-7",
        "age": "10+",
        "duration": "30 min",
        "price": 4290,
        "category": "strateske"
      },
      {
        "id": "ratovi-zvezda",
        "img": "twilight-imperium.svg",
        "name": {
          "sr": "Sumrak Imperije",
          "en": "Twilight Imperium"
        },
        "shortDesc": {
          "sr": "Epska svemirska 4X strategija o osvajanju, diplomatiji i trgovini.",
          "en": "An epic space 4X strategy game of conquest, diplomacy, and trade."
        },
        "longDesc": {
          "sr": "Sumrak Imperije je monumentalna strateška igra u kojoj igrači vode jednu od galaktičkih frakcija u borbi za dominaciju nad poznatim univerzumom. Diplomatija, trgovina, istraživanje tehnologija i vojna osvajanja prepliću se u partijama koje mogu trajati i po nekoliko sati.",
          "en": "Twilight Imperium is a monumental strategy game in which players lead one of several galactic factions in a struggle for dominance over the known universe. Diplomacy, trade, technology research, and military conquest intertwine in games that can last several hours."
        },
        "players": "3-6",
        "age": "14+",
        "duration": "240+ min",
        "price": 8990,
        "category": "strateske"
      }
    ]
  },
  "zabavne": {
    "sr": "Zabavne",
    "en": "Party",
    "games": [
      {
        "id": "kodne-imena",
        "img": "codenames.svg",
        "name": {
          "sr": "Kodna Imena",
          "en": "Codenames"
        },
        "shortDesc": {
          "sr": "Pogađajte tajne reči preko asocijacija koje daju kapetani timova.",
          "en": "Guess secret words through one-word clues given by your team's spymaster."
        },
        "longDesc": {
          "sr": "Kodna Imena je timska igra asocijacija u kojoj kapetan tima pokušava da svojim igračima jednom rečju ukaže na više tajnih reči na tabli, a izbegne reč protivnika i 'ubicu'. Brza, duhovita i savršena za veće grupe i zabavne večeri.",
          "en": "Codenames is a team word-association game where the spymaster tries to point teammates toward several secret words on the board using a single clue, while avoiding the opposing words and the deadly 'assassin'. Fast, witty, and perfect for larger groups and game nights."
        },
        "players": "2-8",
        "age": "10+",
        "duration": "15-30 min",
        "price": 2490,
        "category": "zabavne"
      },
      {
        "id": "alijas",
        "img": "alias.svg",
        "name": {
          "sr": "Alijas",
          "en": "Alias"
        },
        "shortDesc": {
          "sr": "Opisujte pojmove svom timu bez upotrebe zabranjenih reči.",
          "en": "Describe words to your team without using the forbidden terms."
        },
        "longDesc": {
          "sr": "Alijas je klasična igra objašnjavanja pojmova u kojoj jedan igrač opisuje reč svom timu, a tim pokušava da je pogodi u zadatom vremenu. Brzina, kreativnost i poznavanje saigrača ključni su za pobedu, a igra je idealna za porodična okupljanja i druženja.",
          "en": "Alias is a classic word-explaining game where one player describes a word to their team, who try to guess it within a time limit. Speed, creativity, and knowing your teammates are key to winning, making it ideal for family gatherings and get-togethers."
        },
        "players": "4-8",
        "age": "12+",
        "duration": "30-45 min",
        "price": 2190,
        "category": "zabavne"
      },
      {
        "id": "tabu",
        "img": "taboo.svg",
        "name": {
          "sr": "Tabu",
          "en": "Taboo"
        },
        "shortDesc": {
          "sr": "Objasnite pojam svom timu izbegavajući pet zabranjenih reči.",
          "en": "Explain a word to your team while avoiding five forbidden words."
        },
        "longDesc": {
          "sr": "U Tabuu igrač mora svom timu da objasni zadati pojam koristeći sinonime i opise, ali bez upotrebe pet najočiglednijih, zabranjenih reči ispisanih na kartici. Napeta i zabavna igra koja testira brzinu razmišljanja i veštinu izražavanja pod pritiskom.",
          "en": "In Taboo, a player must explain a given word to their team using synonyms and descriptions, but without using the five most obvious forbidden words printed on the card. A tense and fun game that tests quick thinking and the ability to express yourself under pressure."
        },
        "players": "4-10",
        "age": "13+",
        "duration": "20-40 min",
        "price": 2390,
        "category": "zabavne"
      }
    ]
  }
};
