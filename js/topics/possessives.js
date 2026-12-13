"use strict";
/* Topic: possessives ('my', 'your', 'his', 'her'...). Cards, theory table and games. */

TOPICS.push({
  id: "possessives",
  title: "👫 Di chi è? ('my', 'your', 'his', 'her'...)",

  theory: {
    rules: [
      [3, "Niente 'the' (il, la) davanti a 'my', 'your', 'his', 'her'...", "Si dice 'my book', non 'the my book'.", "poss"],
      [4, "'His' = di lui, 'her' = di lei", "Conta chi possiede, non la cosa posseduta.", "hisher"]
    ],
    head: ["Chi possiede", "Inglese", "Italiano", "Spagnolo"],
    bcol: 1,
    hl: [2, 3],
    rows: [
      ["🙋 I", "my", "mio, mia", "mi"],
      ["🫵 you", "your", "tuo, tua", "tu"],
      ["👦 he", "his", "suo, sua", "su"],
      ["👧 she", "her", "suo, sua", "su"],
      ["🐶 it", "its", "suo, sua", "su"],
      ["👫 we", "our", "nostro, nostra", "nuestro, nuestra"],
      ["🫵🫵 you (più persone)", "your", "vostro, vostra", "vuestro, vuestra"],
      ["👥 they", "their", "loro", "su"]
    ],
    note: "Le righe gialle sono il problema: in italiano e in spagnolo 'suo' / 'su' vale per lui e per lei. In inglese si sceglie: 'his' o 'her'."
  },

  // n = position of the card in the Confronta tab
  cards: [
  { n:3, emoji:"🏠",
    it:[P("Questa","o"),P("è","v"),P("la","a",artIt("la sua casa"),0,1),P("sua","p"),P("casa","o")],
    es:[P("Esta","o"),P("es","v"),P("∅","a",artEs("su casa","la sua casa"),1,1),P("su","p"),P("casa","o")],
    en:[P("This","o"),P("is","v"),P("∅","a",artEn("his house","la sua casa"),1,1),P("his","p"),P("house","o")] },
  { n:4, emoji:"👩",
    it:[P("Maria","s"),P("ama","v"),P("sua","p",possIt("sua"),0,1),P("madre","o")],
    es:[P("María","s"),P("quiere","v"),P("a","o"),P("su","p",possIt("su"),0,1),P("madre","o")],
    en:[P("Maria","s"),P("loves","v"),P("her","p","Maria è una femmina, quindi 'her' (di lei). Conta chi possiede, non la cosa posseduta.",0,1),P("mother","o")] },
  { n:5, emoji:"👦",
    it:[P("Marco","s"),P("ama","v"),P("sua","p","Stessa parola di prima: 'sua'. In inglese invece cambia!",0,1),P("madre","o")],
    es:[P("Marco","s"),P("quiere","v"),P("a","o"),P("su","p","Stessa parola di prima: 'su'. In inglese invece cambia!",0,1),P("madre","o")],
    en:[P("Marco","s"),P("loves","v"),P("his","p","Marco è un maschio, quindi 'his' (di lui), anche se 'mother' (madre) è femminile.",0,1),P("mother","o")] },
  { n:6, emoji:"🐕",
    it:[P("Anna","s"),P("ama","v"),P("il","a",artIt("il suo cane"),0,1),P("suo","p",choose("suo"),0,2),P("cane","o")],
    es:[P("Ana","s"),P("quiere","v"),P("a","o"),P("∅","a",artEs("su perro","il suo cane"),1,1),P("su","p",choose("su"),0,2),P("perro","o")],
    en:[P("Anna","s"),P("loves","v"),P("∅","a",artEn("her dog","il suo cane"),1,1),P("her","p","Anna è una femmina, quindi 'her' (di lei).",0,2),P("dog","o")] },
  { n:10, emoji:"🫶",
    it:[P("(tu)","s",SUBJ_DROP_IT,1,1),P("sei","v"),P("il","a",artIt("il mio amico"),0,2),P("mio","p"),P("amico","o")],
    es:[P("(tú)","s",SUBJ_DROP_ES,1,1),P("eres","v"),P("∅","a",artEs("mi amigo","il mio amico"),1,2),P("mi","p"),P("amigo","o")],
    en:[P("You","s",subjEn("you","tu"),0,1),P("are","v"),P("∅","a",artEn("my friend","il mio amico"),1,2),P("my","p"),P("friend","o")] },
  { n:11, emoji:"🎒",
    it:[P("∅","s","In italiano per 'it' non si dice niente: 'è il mio zaino'.",1,1),P("è","v"),P("il","a",artIt("il mio zaino"),0,2),P("mio","p"),P("zaino","o")],
    es:[P("∅","s","Anche in spagnolo per 'it' non si dice niente: 'es mi mochila'.",1,1),P("es","v"),P("∅","a",artEs("mi mochila","il mio zaino"),1,2),P("mi","p"),P("mochila","o")],
    en:[P("It","s","In inglese serve sempre 'it' (in italiano non si dice niente): 'it is my backpack'.",0,1),P("is","v"),P("∅","a",artEn("my backpack","il mio zaino"),1,2),P("my","p"),P("backpack","o")] },
  { n:12, emoji:"👭",
    it:[P("Marco","s"),P("gioca","v"),P("con","o"),P("i","a",artIt("i suoi amici"),0,1),P("suoi","p","In italiano il possessivo cambia con le cose possedute: 'suo', 'suoi'. In inglese 'his' non cambia mai.",0,2),P("amici","o")],
    es:[P("Marco","s"),P("juega","v"),P("con","o"),P("∅","a",artEs("sus amigos","i suoi amici"),1,1),P("sus","p","In spagnolo il possessivo cambia con le cose possedute: 'su', 'sus'. In inglese 'his' non cambia mai.",0,2),P("amigos","o")],
    en:[P("Marco","s"),P("plays","v"),P("with","o"),P("∅","a",artEn("his friends","i suoi amici"),1,1),P("his","p","'His' (di lui) non cambia mai, anche con 'friends' (amici) al plurale.",0,2),P("friends","o")] },
  { n:13, emoji:"📛",
    it:[P("Il","a",artIt("il suo nome"),0,1),P("suo","p",choose("suo"),0,2),P("nome","o"),P("è","v"),P("Tamara","o")],
    es:[P("∅","a",artEs("su nombre","il suo nome"),1,1),P("su","p",choose("su"),0,2),P("nombre","o"),P("es","v"),P("Tamara","o")],
    en:[P("∅","a",artEn("her name","il suo nome"),1,1),P("Her","p","Tamara è una femmina, quindi 'her' (di lei).",0,2),P("name","o"),P("is","v"),P("Tamara","o")] }
  ],

  modes: {
  poss:{ emoji:"🚫", title:"Niente 'the'!", sub:"'my', 'your', 'her'... senza 'the'",
    q:[
      {p:"Quale è giusto?", a:"my book", w:["the my book"], why:"Niente 'the' (il, la) davanti a 'my' (mio): 'my book'."},
      {p:"Quale è giusto?", a:"her dog", w:["the her dog"], why:"Niente 'the' (il, la) davanti a 'her' (suo, di lei): 'her dog'."},
      {p:"Quale è giusto?", a:"our teacher", w:["the our teacher"], why:"In italiano diciamo 'la nostra maestra', in inglese niente 'the': 'our teacher'."},
      {p:"Quale è giusto?", a:"their school", w:["the their school"], why:"Niente 'the' (il, la) davanti a 'their' (loro): 'their school'."},
      {p:"Quale è giusto?", a:"your bag", w:["the your bag"], why:"Niente 'the' (il, la) davanti a 'your' (tuo): 'your bag'."},
      {p:"Quale è giusto?", a:"his bike", w:["the his bike"], why:"Niente 'the' (il, la) davanti a 'his' (suo, di lui): 'his bike'."},
      {p:"Quale è giusto?", a:"my friend", w:["the my friend"], why:"Niente 'the' (il, la) davanti a 'my' (mio): 'my friend'."},
      {p:"Quale è giusto?", a:"his sister", w:["the his sister"], why:"Niente 'the' (il, la) davanti a 'his' (suo, di lui): 'his sister'."},
      {p:"Quale è giusto?", a:"your phone", w:["the your phone"], why:"Niente 'the' (il, la) davanti a 'your' (tuo): 'your phone'."},
      {p:"Quale è giusto?", a:"her room", w:["the her room"], why:"Niente 'the' (il, la) davanti a 'her' (suo, di lei): 'her room'."}
    ]},
  hisher:{ emoji:"👫", title:"'His' o 'her'?", sub:"Conta chi possiede",
    q:[
      {p:"👧 Anna loves ___ dog.", a:"her", w:["his"], why:"Anna è una ragazza, quindi 'her' (di lei). Conta chi possiede, non la cosa posseduta ('dog' = cane)."},
      {p:"👦 Marco loves ___ dog.", a:"his", w:["her"], why:"Marco è un ragazzo, quindi 'his' (di lui)."},
      {p:"👦 Luca is with ___ mother.", a:"his", w:["her"], why:"'Mother' (madre) è femminile, ma il proprietario è Luca, un ragazzo: 'his' (di lui)."},
      {p:"👧 Tamara has ___ keys.", a:"her", w:["his"], why:"Tamara è una ragazza: 'her' (di lei)."},
      {p:"👦 The boy is eating ___ lunch.", a:"his", w:["her"], why:"'The boy' (il ragazzo) è maschio: 'his' (di lui)."},
      {p:"👧 The girl is reading ___ book.", a:"her", w:["his"], why:"'The girl' (la ragazza) è femmina: 'her' (di lei)."},
      {p:"👧 Giulia is with ___ friends.", a:"her", w:["his"], why:"Giulia è una ragazza: 'her' (di lei), anche se 'friends' (amici) è plurale."},
      {p:"👦 Tom plays with ___ ball.", a:"his", w:["her"], why:"Tom è un ragazzo: 'his' (di lui)."},
      {p:"👧 My sister loves ___ cat.", a:"her", w:["his"], why:"'My sister' (mia sorella) è una ragazza: 'her' (di lei)."},
      {p:"👦 My brother is doing ___ homework.", a:"his", w:["her"], why:"'My brother' (mio fratello) è un ragazzo: 'his' (di lui)."}
    ]},
    possblue: { emoji:"💙", title:"Blu o viola?", sub:"his = blu, her = viola", tint:true, hint:true,
      q: [
      {"p": "👦 Marco ama sua madre.", "a": "Marco loves his mother.", "w": ["Marco loves her mother."], "why": "Marco è un maschio: 'his' (blu). Conta chi possiede, non la cosa posseduta.", "who": "m"},
      {"p": "👧 Anna ama il suo cane.", "a": "Anna loves her dog.", "w": ["Anna loves his dog."], "why": "Anna è una femmina: 'her' (viola).", "who": "f"},
      {"p": "👦 Luca porta il suo zaino a scuola.", "a": "Luca brings his backpack to school.", "w": ["Luca brings her backpack to school."], "why": "Luca è un maschio: 'his' (blu).", "who": "m"},
      {"p": "👧 Sara ama le sue amiche.", "a": "Sara loves her friends.", "w": ["Sara loves his friends."], "why": "Sara è una femmina: 'her' (viola).", "who": "f"},
      {"p": "👦 Leo gioca con sua sorella.", "a": "Leo plays with his sister.", "w": ["Leo plays with her sister."], "why": "Leo è un maschio: 'his' (blu). La sorella è una femmina, ma conta chi possiede.", "who": "m"},
      {"p": "👧 Giulia gioca con suo fratello.", "a": "Giulia plays with her brother.", "w": ["Giulia plays with his brother."], "why": "Giulia è una femmina: 'her' (viola), anche se il fratello è un maschio.", "who": "f"},
      {"p": "👦 Paolo ha il suo libro.", "a": "Paolo has his book.", "w": ["Paolo has her book."], "why": "Paolo è un maschio: 'his' (blu).", "who": "m"},
      {"p": "👧 Maria legge il suo libro.", "a": "Maria reads her book.", "w": ["Maria reads his book."], "why": "Maria è una femmina: 'her' (viola).", "who": "f"},
      {"p": "👦 Josh parla del suo cane.", "a": "Josh talks about his dog.", "w": ["Josh talks about her dog."], "why": "Josh è un maschio: 'his' (blu).", "who": "m"},
      {"p": "👧 Tia ama la sua scuola.", "a": "Tia loves her school.", "w": ["Tia loves his school."], "why": "Tia è una femmina: 'her' (viola).", "who": "f"}
      ] },
    possmix: { emoji:"💜", title:"His, her o niente 'the'", sub:"Senza aiuto: ricorda i colori", tint:true,
      q: [
      {"p": "Quale frase è giusta?", "a": "Anna loves her mother.", "w": ["Anna loves his mother.", "Anna loves the her mother."], "why": "Anna è una femmina: 'her' (viola). Niente 'the' davanti a 'her'."},
      {"p": "Quale frase è giusta?", "a": "Marco loves his dog.", "w": ["Marco loves her dog.", "Marco loves the his dog."], "why": "Marco è un maschio: 'his' (blu). Niente 'the' davanti a 'his'."},
      {"p": "Quale frase è giusta?", "a": "Sara has her phone.", "w": ["Sara has his phone.", "Sara has the her phone."], "why": "Sara è una femmina: 'her' (viola). Niente 'the' davanti a 'her'."},
      {"p": "Quale frase è giusta?", "a": "Luca plays with his friends.", "w": ["Luca plays with her friends.", "Luca plays with the his friends."], "why": "Luca è un maschio: 'his' (blu). Niente 'the' davanti a 'his'."},
      {"p": "Quale frase è giusta?", "a": "Maria loves her brother.", "w": ["Maria loves his brother.", "Maria loves the her brother."], "why": "Maria è una femmina: 'her' (viola). Niente 'the' davanti a 'her'."},
      {"p": "Quale frase è giusta?", "a": "Leo helps his sister.", "w": ["Leo helps her sister.", "Leo helps the his sister."], "why": "Leo è un maschio: 'his' (blu). Niente 'the' davanti a 'his'."},
      {"p": "Quale frase è giusta?", "a": "Tia opens her bag.", "w": ["Tia opens his bag.", "Tia opens the her bag."], "why": "Tia è una femmina: 'her' (viola). Niente 'the' davanti a 'her'."},
      {"p": "Quale frase è giusta?", "a": "Josh does his homework.", "w": ["Josh does her homework.", "Josh does the his homework."], "why": "Josh è un maschio: 'his' (blu). Niente 'the' davanti a 'his'."},
      {"p": "Quale frase è giusta?", "a": "Giulia likes her teacher.", "w": ["Giulia likes his teacher.", "Giulia likes the her teacher."], "why": "Giulia è una femmina: 'her' (viola). Niente 'the' davanti a 'her'."},
      {"p": "Quale frase è giusta?", "a": "Paolo keeps his desk clean.", "w": ["Paolo keeps her desk clean.", "Paolo keeps the his desk clean."], "why": "Paolo è un maschio: 'his' (blu). Niente 'the' davanti a 'his'."}
      ] }
  }
});
