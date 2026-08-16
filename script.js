/******************************************************************************
------------------------------------
!LES OPPGAVETEKSTEN NØYE!
------------------------------------

1.

Bruk en vanlig 'for-løkke' til å iterere gjennom `people`-arrayet og utfør følgende:

- Hvis objektets `name`-verdi er "Otto", skal ingen av endringene nedenfor gjøres 
  på det objektet (hint: bruk `continue`-nøkkelordet).

- Lag en ny nøkkel på hvert person-objekt i arrayet kalt "city" og sett verdien
  til en random by fra `cities`-arrayen.

- Lag en ny nøkkel på hvert person-objekt kalt "title" og sett den til "Mr." for
  menn og "Ms." for kvinner.
	
- Øk alderen med 2.

- Legg til "coding" i begynnelsen av hobby-arrayet i hvert objekt.

**PS**: Bruk kun én løkke for å gjøre alle de ovennevnte stegene.

Bruk `console.log(people)` etter løkken for å sjekke at endringene er riktige.

Bruk løkken din til å regne ut den kombinerte alderen til alle person-objektene 
og lagre det i variabelen `combinedAge`.

Deretter, etter løkken, bruk den kombinerte alderen til å regne ut gjennomsnittsalderen
for alle, og lagre det i variabelen `averageAge`.

Gjør beregningene ETTER at du legger til to år på alderen, og husk, hopp over Otto!

******************************************************************************/

const cities = ["New York", "London", "Paris", "Berlin", "Copenhagen", "Rome"];

const people = [
  {
    name: "Thomas",
    male: true,
    age: 23,
    hobbies: ["cycling", "football", "pool"],
  },
  {
    name: "Susan",
    male: false,
    age: 26,
    hobbies: ["jogging", "travelling", "dancing"],
  },
  {
    name: "Monica",
    male: false,
    age: 21,
    hobbies: ["skateboarding", "guitar", "concerts"],
  },
  {
    name: "Avery",
    male: true,
    age: 28,
    hobbies: ["writing", "games", "memes"],
  },
  {
    name: "Phillip",
    male: true,
    age: 24,
    hobbies: ["boxing", "wrestling", "mma"],
  },
  {
    name: "Otto",
    male: true,
    age: 36,
    hobbies: ["movies", "cinema", "music"],
  },
  {
    name: "Annabelle",
    male: false,
    age: 30,
    hobbies: ["makeup", "fashion", "shopping"],
  },
  {
    name: "Cathy",
    male: false,
    age: 18,
    hobbies: ["design", "drawing", "css"],
  },
];
let combinedAge = 0;

// Skriv koden for oppgave 1 her

// variabel med verdi 0 som skal hjelpe med å plukke ut "Otto" senere.
let antallMed = 0;

// For løkke som går igjennom people arrayen og hopper over "Otto"(Otto forblir uendret)

// PS Her har jeg laget en for(let person of people)-løkke fordi jeg har antatt at det er det dere er ute etter. Oppgaven ber likevel om en "vanlig" for-løkke. Som burde vært "for(let i = 0(starter på 0); i < people.length(går hele arrayet) i++(øker med 1 pr runde)); {if(sjekker etter...) people[i.name ==="Otto"]{continue(hopper over "Otto")}}" Jeg nevner dette fordi jeg er usikker på hva dere nøyaktig ber meg om å gjøre her.

// Lage en funksjon som henter ut en tilfeldig by i cities arrayen. Her og er jeg litt usikker om jeg skal lage funksjonen inni for-loopen, siden det ville vært mer ryddig å lage funksjonen utenfor og bare kalle den i loopen.

// Arrow funksjon som heter tilfeldigBy(med parameter "nyArr"), bruker metodene Math.floor og Math.random for å "regne ut" en tilfeldig verdi, som den bruker til å plukke ut og kalle den verdien i Cities Arrayen.

const tilfeldigBy = (nyArr) => nyArr[Math.floor(Math.random() * nyArr.length)];

//  En Console.log for å sjekke funksjonen console.log(tilfeldigBy(cities));

for (let person of people) {
  if (person.name === "Otto") continue;
  person.city = tilfeldigBy(cities);
  // Her har jeg laget en ny key som heter city som returnere verdien til tilfeldigBy funksjonen, da med (cities) som parameter.
  // For å sjekke om noen er male eller female, trengs det en boolean, men siden person.male allerede er en boolean fra før, trengs det ikke å lage noen sjekk fra scratch. istedet lager jeg bare to nye key "Mr." og "Mrs." og putter det inn i en if-else statement.
  if (person.male) {
    person.title = "Mr.";
  } else {
    person.title = "Ms.";
  }
  // Legger til 2 år
  person.age += 2;
  // Legge til strengen "Coding" i begynnelsen av hver Hobbies array. For å legge noe til i en array må vi bruke .unshift() metoden.
  person.hobbies.unshift("coding");
  // Regne ut kombinert alder. CombinedAge variabelen ligger klar ovenfor og er satt til tallet 0. For å oppdatere denne alderen trenger jeg bare å lage en ny variabel og legge til + person.age i verdien. Dette kan jeg enten gjøre ved å skrive combinedAge =(er nå) combinedAge + person.age. Eller bruke en compund assignment operator som er...
  combinedAge += person.age;
  antallMed += 1;
}

console.log(people);

console.log(combinedAge);
// Dette skal være 184 når vi tar med de to ekstra årene.

// Regne ut gjennomsnittsalderen(uten Otto).

let averageAge = 0;

// Combined age(også uten "Otto")

averageAge = combinedAge / antallMed;

console.log(averageAge);

/******************************************************************************
2.

Lag følgende funksjon:

Funksjonen skal ta inn ett tall som parameter.

Funksjonen skal returnere et array med tilfeldige tall mellom 1 og 6.
Lengden på arrayet bestemmes av tallet som funksjonen mottar som parameter
(tenk på det som antall terninger vi kaster).

Eksempler: 
diceRoller(4) skal returnere noe som: [4, 1, 2, 6]
diceRoller(6) skal returnere noe som: [5, 5, 6, 2, 3, 4]

Legg til en andre parameter i funksjonen som bestemmer hvor mange sider terningen skal ha.
diceRoller(5, 20) skal returnere et array med 5 tilfeldige tall fra 1-20.

******************************************************************************/

// Skriv koden for oppgave 2 her
// Parameteret lengde blir definert under consol.log og i blir brukt som makslengde(hvor lenge vi kjører loopen) i for-loopen
// Jeg har puttet inn verdien 6 på sider, som en standard verdi på terning, som kan endres til f.eks en d20 når en definerer det i parameteret. Så lenge sider får en standardverdi på 6 er den ikke undefined, som ville gitt en NaN når jeg consol.log-et de to første diceRoller-funksjonene.
function diceRoller(lengde, sider = 6) {
  const result = [];
  for (let i = 0; i < lengde; i++) {
    const rand = Math.floor(Math.random() * sider) + 1;
    result.push(rand);
  }
  return result;
}

console.log(diceRoller(4));
console.log(diceRoller(6));
console.log(diceRoller(5, 20));

/******************************************************************************
3.

Lag følgende funksjon:

Funksjonen skal ta inn ett array av strings som parameter.

Inne i funksjonen, gjør følgende:

Skriv en løkke som itererer gjennom stringene i arrayet, og gjør følgende:
- Fjern mellomrom fra starten og slutten av hvert ord.
- Gjør alle ordene om til små bokstaver.

Bruk en "for...of"-løkke.

Etter løkken, bruk en metode for å sette sammen arrayet til en enkelt string 
med et enkelt mellomrom mellom ordene (" "), og returner den resulterende stringen.

Eksempel:
[" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"]
skal returnere:
"this text needs to be cleaned up"

******************************************************************************/

// Skriv koden for oppgave 3 her

const textArr = [" thIS", "teXt  ", " nEeds ", "to", "BE", "cleANED   ", " Up"];

// Hvordan funker for-loop
// Her har jeg laget en funksjon med parameteret(fixArr) som skal bli brukt inni loopen. Deretter en variabel (let i = o) forteller at vi skal starte på den første indeksen(="String-verdi") i arrayen.
// P.s Jeg har valgt å gjøre det slik fordi jeg mener på at vi ikke har gått igjennom .entries() metoden i forelesningene.

// For-loopen. word variabelen henter ut ett og ett string fra den gjenbruksbare parameteret.
// Jeg har valgt å kallle variabelen word, siden den i dette tilfellet henter ett og ett string(ord)(Selv om den kunne ha hetet noe annet)
// Etterpå har jeg gått igjennom indeksen og kjørt metoden .trim og .toLowercase på stringen. deretter har jeg kjørt samme funksjon på neste indeks helt til ferdig ved å legge på i++(uten denne hadde den ikke kommet så langt).

// Etter for-loopen har jeg lagt på en array metode som heter .join(), med " " som argument, sammen med return for ellers hadde det blitt consol.log-et undefined.

function fixedText(fixArr) {
  let i = 0;
  for (let word of fixArr) {
    fixArr[i] = word.trim().toLowerCase();
    i++;
  }
  return fixArr.join(" ");
}

console.log(fixedText(textArr));

/******************************************************************************
4.

Fullfør funksjonen nedenfor for å oppnå følgende:

Returner stringen som mottas i første parameter med følgende endringer:

Hver bokstav i stringen som matcher `charA` (andre parameteret) skal erstattes 
med `charB` (tredje parameteret), og VICE VERSA - det vil si at bokstaver som 
matcher `charA` skal byttes med `charB`, og bokstaver som matcher `charB` skal 
byttes med `charA`.

Eksempler:

doubleSwap("this is a string", "i", "s")
skal returnere "thsi si a itrsng"

doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a")
skal returnere "maybe another approach is necessary"

doubleSwap("what is the point of this?", "o", "t")
skal returnere "whao is ohe ptino tf ohis?"

******************************************************************************/

function doubleSwap(string, charA, charB) {
  //   // Skriv koden for oppgave 4 her
  // Lager en ny variabel som heter resultat som foreløpig har en verdi på en tom string ""
  let resultat = "";
  //   // Lage en for-loop som går igjennom hver bokstav.
  //   // indeks, starter på 0; skal fortsette helt til indeks er mindre enn lengden på string; og skal øke med 1 for hver gang.
  for (let i = 0; i < string.length; i++) {
    let bokstaven = string[i];
    // string[i] skal hente ut hver og en av bokstavene. if/else sjekker som plukker ut de aktuelle bokstavene i parameteret charA og charB, og til slutt en else, som bare legger til alle andre bokstaver. Viktig med += i if else sjekken, ellers ville den ikke lagt til alle nye strings som kommer fra resultat.
    if (bokstaven === charA) {
      resultat += charB;
    } else if (bokstaven === charB) {
      resultat += charA;
    } else {
      resultat += bokstaven;
    }
  }
  return resultat;
}

console.log(doubleSwap("this is a string", "i", "s"));

console.log(doubleSwap("m#ybe #nother #ppro#ch is necess#ry", "#", "a"));

console.log(doubleSwap("what is the point of this?", "o", "t"));

/******************************************************************************
5.

EKSTRA UTFORDRING:

(Løsning av denne oppgaven er ikke obligatorisk, kun for de som vil ha en ekstra utfordring)

Lag en funksjon kalt `helloChecker` som tar inn en string som parameter.

Skriv kode som sjekker alle ordene i stringen for å finne ut om noen av dem
matcher ordet for "hei" på noen av disse språkene:

- hello (engelsk)
- ciao (italiensk)
- salut (fransk)
- hallo (tysk)
- hola (spansk)
- czesc (polsk)

Hvis noen av ordene i stringen matcher et av disse, skal funksjonen returnere:
"HELLO oppdaget på (navn på språket)."

Hvis ingen av ordene i strengen matcher, skal funksjonen returnere:
"Ingen HELLO oppdaget."

PS: Sørg for at funksjonen er case-insensitive; både "Hello" og "hello" skal oppdages.

Jeg har lagt til noen testvariabler for å sjekke funksjonen din.

******************************************************************************/

const greetings = [
  "Hello, how are you today?",
  "Diciamo ciao prima di andare!",
  "Salut, ça va bien?",
  "Kannst du mich hören? Hallo!",
  "Hva er regex?",
  "Nos saludamos con un alegre hola.",
  "Ona pomachała i powiedziała cześć z uśmiechem.",
  "Good afternoon gentlemen!",
];

// Skriv koden for oppgave 5 her
