"use strict";
/* Topic: countries and nationalities ("I'm Spanish" / "I'm from Spain"). */

TOPICS.push({
  id: "nationalities",
  title: "🌍 Paesi e nazionalità",

  theory: {
    rules: [
      [7, "'I'm Spanish' o 'I'm from Spain'", "Sono due modi di dire la stessa cosa. 'Spanish' è la nazionalità, 'Spain' è il paese. Dopo 'from' va il paese. La domanda è 'Where are you from?' o 'Where do you come from?'.", "natflip"],
      [8, "Nazionalità: maiuscola, e vale per tutti", "Si scrive 'Italian' con la I maiuscola, e vale per ragazzi e ragazze.", "natword"]
    ],
    tables: [{
      title: "I paesi e le nazionalità",
      head: ["Paese", "Nazionalità", "In italiano"],
      say: [0, 1],
      rows: [
        ["Canada", "Canadian", "Canada"],
        ["the USA", "American", "Stati Uniti"],
        ["Mexico", "Mexican", "Messico"],
        ["Brazil", "Brazilian", "Brasile"],
        ["Chile", "Chilean", "Cile"],
        ["Argentina", "Argentinian", "Argentina"],
        ["Scotland", "Scottish", "Scozia"],
        ["Ireland", "Irish", "Irlanda"],
        ["Wales", "Welsh", "Galles"],
        ["the United Kingdom", "British", "Regno Unito"],
        ["France", "French", "Francia"],
        ["Germany", "German", "Germania"],
        ["Italy", "Italian", "Italia"],
        ["Greece", "Greek", "Grecia"],
        ["Romania", "Romanian", "Romania"],
        ["China", "Chinese", "Cina"],
        ["Egypt", "Egyptian", "Egitto"],
        ["Libya", "Libyan", "Libia"],
        ["Algeria", "Algerian", "Algeria"],
        ["Russia", "Russian", "Russia"],
        ["Australia", "Australian", "Australia"],
        ["India", "Indian", "India"],
        ["Spain", "Spanish", "Spagna"],
        ["Morocco", "Moroccan", "Marocco"],
        ["Albania", "Albanian", "Albania"]
      ],
      note: "Attenzione: 'the' c'è con 'the USA' e 'the UK' (e con pochi altri paesi). Con quasi tutti si dice senza: 'I'm from Italy'."
    }]
  },

  cards: [
  { n:19, emoji:"🙋", say:"I'm Spanish.",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("sono","v"),P("spagnola","o","In italiano la nazionalità cambia per maschio e femmina (spagnolo, spagnola) e si scrive con la minuscola.",0,2)],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("soy","v"),P("española","o","Anche in spagnolo la nazionalità cambia per maschio e femmina (español, española) e si scrive con la minuscola.",0,2)],
    en:[P("I","s",subjEn("I","io"),0,1),P("am","v"),P("Spanish","o","In inglese la nazionalità non cambia mai per maschio e femmina e si scrive con la maiuscola: 'Spanish'.",0,2)] },
  { n:20, emoji:"🌍", say:"I'm from Spain.",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("vengo","v","In italiano si dice 'vengo dalla Spagna' (verbo 'venire'). In inglese di solito si dice 'I am from' (verbo 'to be'). Si può dire anche 'I come from', ma 'I am from' è più comune.",0,2),P("dalla","a","In italiano c'è l'articolo davanti al paese: 'dalla Spagna'.",0,3),P("Spagna","o")],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("soy","v"),P("de","o"),P("España","o")],
    en:[P("I","s",subjEn("I","io"),0,1),P("am","v","Di solito si dice 'I am from' (sono di), con 'to be'. Anche 'I come from' (vengo da) è corretto: 'Where do you come from?' è una domanda comune.",0,2),P("from","o"),P("(niente)","a","In inglese di solito non c'è l'articolo davanti al paese: 'from Spain'.",1,3),P("Spain","o")] },
  { n:21, emoji:"🗺️", say:"She's from the UK.",
    it:[P("(lei)","s",SUBJ_DROP_IT,1,1),P("è","v"),P("del","a","In italiano l'articolo c'è con molti paesi ('del Regno Unito', 'dalla Spagna'). In inglese quasi mai.",0,2),P("Regno Unito","o")],
    es:[P("(ella)","s",SUBJ_DROP_ES,1,1),P("es","v"),P("del","a","In spagnolo c'è l'articolo con 'el Reino Unido'. In inglese si dice 'the UK'.",0,2),P("Reino Unido","o")],
    en:[P("She","s",subjEn("she","lei"),0,1),P("is","v"),P("from","o"),P("the","a","'The' si usa con 'the UK' e 'the USA' (e con pochi altri paesi). Con quasi tutti no: 'from Italy'.",0,2),P("UK","o")] },
  { n:22, emoji:"👦", say:"My friend is Libyan.",
    it:[P("Il","a",artIt("il mio amico"),0,1),P("mio","p"),P("amico","o"),P("è","v"),P("libico","o","In italiano la nazionalità cambia (libico, libica) e si scrive con la minuscola.",0,2)],
    es:[P("Mi","p"),P("amigo","o"),P("es","v"),P("libio","o","In spagnolo la nazionalità cambia (libio, libia) e si scrive con la minuscola.",0,2)],
    en:[P("(niente)","a",artEn("my friend","il mio amico"),1,1),P("My","p"),P("friend","o"),P("is","v"),P("Libyan","o","'Libyan' si scrive con la Y (Libya). La maiuscola c'è sempre, e non cambia per maschio e femmina.",0,2)] }
  ],

  modes: {
    natword: { emoji:"🏷️", title:"Quale nazionalità?", sub:"Dal paese alla nazionalità",
      q: [
      {"p": "Spain: I'm ...", "a": "Spanish", "w": ["Spainish", "spanish"], "why": "La nazionalità di 'Spain' (Spagna) è 'Spanish', con la S maiuscola."},
      {"p": "Libya: I'm ...", "a": "Libyan", "w": ["Libian", "libyan"], "why": "'Libyan' si scrive con la L maiuscola e con la Y: Libya → Libyan."},
      {"p": "Italy: I'm ...", "a": "Italian", "w": ["italian", "Italish"], "why": "'Italian' si scrive con la I maiuscola, per ragazzi e ragazze."},
      {"p": "Scotland: I'm ...", "a": "Scottish", "w": ["Scottian", "Scotish"], "why": "La nazionalità di 'Scotland' (Scozia) è 'Scottish', con la S maiuscola e due T."},
      {"p": "China: I'm ...", "a": "Chinese", "w": ["Chinian", "chinese"], "why": "Con 'China' (Cina) si dice 'Chinese', con la C maiuscola."},
      {"p": "Mexico: I'm ...", "a": "Mexican", "w": ["Mexicean", "Mexicano"], "why": "'Mexican' (messicano) si scrive con la M maiuscola. Non cambia per maschio e femmina."},
      {"p": "Greece: I'm ...", "a": "Greek", "w": ["Greekish", "Greece"], "why": "La nazionalità di 'Greece' (Grecia) è 'Greek', con la G maiuscola."},
      {"p": "Argentina: I'm ...", "a": "Argentinian", "w": ["Argentinan", "argentinian"], "why": "'Argentinian' (argentino), con la A maiuscola."},
      {"p": "Wales: I'm ...", "a": "Welsh", "w": ["Walish", "Walesian"], "why": "La nazionalità di 'Wales' (Galles) è 'Welsh', con la W maiuscola."},
      {"p": "the UK: I'm ...", "a": "British", "w": ["UKish", "Britain"], "why": "'British' (con la B maiuscola) è la nazionalità. 'Britain' è il paese, non la nazionalità."}
      ] },
    natflip: { emoji:"🔁", title:"Dillo al contrario", sub:"'I'm Spanish' ⇄ 'I'm from Spain'",
      q: [
      {"p": "Dillo al contrario. L'insegnante dice: “I'm Spanish.”", "a": "I'm from Spain.", "w": ["I'm Spain.", "I'm from Spanish."], "why": "'Spanish' = spagnolo, 'Spain' = Spagna. Dopo 'from' va il paese.", "say": "I'm Spanish."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm from Italy.”", "a": "I'm Italian.", "w": ["I'm Italy.", "I'm from Italian."], "why": "Senza 'from' si usa la nazionalità: 'I'm Italian'.", "say": "I'm from Italy."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm French.”", "a": "I'm from France.", "w": ["I'm from French.", "I'm France."], "why": "Dopo 'from' va il paese: 'from France'.", "say": "I'm French."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm from Greece.”", "a": "I'm Greek.", "w": ["I'm Greece.", "I'm from Greek."], "why": "Senza 'from' si usa la nazionalità: 'I'm Greek'.", "say": "I'm from Greece."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm Mexican.”", "a": "I'm from Mexico.", "w": ["I'm from Mexican.", "I'm Mexico."], "why": "Dopo 'from' va il paese: 'from Mexico'.", "say": "I'm Mexican."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm from the USA.”", "a": "I'm American.", "w": ["I'm the USA.", "I'm from American."], "why": "Senza 'from' si usa la nazionalità: 'I'm American'.", "say": "I'm from the USA."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm Scottish.”", "a": "I'm from Scotland.", "w": ["I'm from Scottish.", "I'm Scotland."], "why": "Dopo 'from' va il paese: 'from Scotland'.", "say": "I'm Scottish."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm from China.”", "a": "I'm Chinese.", "w": ["I'm China.", "I'm from Chinese."], "why": "Senza 'from' si usa la nazionalità: 'I'm Chinese'.", "say": "I'm from China."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm British.”", "a": "I'm from the UK.", "w": ["I'm from British.", "I'm from UK."], "why": "Dopo 'from' va il paese. Con 'the UK' serve 'the'.", "say": "I'm British."},
      {"p": "Dillo al contrario. L'insegnante dice: “I'm from Egypt.”", "a": "I'm Egyptian.", "w": ["I'm Egypt.", "I'm from Egyptian."], "why": "Senza 'from' si usa la nazionalità: 'I'm Egyptian'.", "say": "I'm from Egypt."}
      ] },
    natsay: { emoji:"🗣️", title:"Parla", sub:"Rispondi ad alta voce", kind:"say",
      items: [
      {"teacher": "I'm Spanish.", "model": "I'm from Spain.", "hint": "Dillo al contrario."},
      {"teacher": "I'm from Italy.", "model": "I'm Italian.", "hint": "Dillo al contrario."},
      {"teacher": "Where are you from?", "model": "I'm from Italy. · I'm Italian.", "hint": "Rispondi per te: va bene sia con il paese sia con la nazionalità.", "sayModel": "I'm from Italy. Or: I'm Italian."},
      {"teacher": "What nationality are you?", "model": "I'm Italian.", "hint": "Rispondi per te."},
      {"teacher": "Where do you come from?", "model": "I'm from Italy.", "hint": "Rispondi per te: è la stessa domanda di 'Where are you from?'."},
      {"teacher": "I'm Scottish.", "model": "I'm from Scotland.", "hint": "Dillo al contrario."},
      {"teacher": "I'm from Greece.", "model": "I'm Greek.", "hint": "Dillo al contrario."},
      {"teacher": "I'm Mexican.", "model": "I'm from Mexico.", "hint": "Dillo al contrario."},
      {"teacher": "I'm from the USA.", "model": "I'm American.", "hint": "Dillo al contrario."},
      {"teacher": "I'm Chinese.", "model": "I'm from China.", "hint": "Dillo al contrario."},
      {"teacher": "I'm from the UK.", "model": "I'm British.", "hint": "Dillo al contrario."},
      {"teacher": "I'm Egyptian.", "model": "I'm from Egypt.", "hint": "Dillo al contrario."},
      {"teacher": "I'm from Libya.", "model": "I'm Libyan.", "hint": "Dillo al contrario."}
      ] }
  }
});
