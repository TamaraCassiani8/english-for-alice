"use strict";
/* Topic: class rules (imperatives). */

const IMP_EN = "Qui il soggetto non c'è, ed è giusto: è un imperativo (un ordine). Negli altri casi in inglese il soggetto serve sempre.";
const IMP_IT = "Imperativo (un ordine): il soggetto non c'è.";

TOPICS.push({
  id: "rules",
  title: "📏 Regole della classe",

  theory: {
    rules: [
      [12, "Le regole non hanno il soggetto", "Sono ordini: in inglese si usa il verbo da solo (imperativo). Si dice 'Raise your hand', non 'You raise your hand'.", "ruleblank"],
      [13, "Per dire di no: 'Don't' + verbo", "'Don't be afraid' = letteralmente 'non essere impaurito'. In italiano si dice 'non avere paura', ma in inglese si usa 'be' (essere), non 'have' (avere).", "rulerule"]
    ],
    tables: [{
      title: "Le 12 regole",
      head: ["Regola", "In italiano"],
      say: [0],
      rows: [
        ["Respect your teachers and your classmates.", "Rispetta i tuoi insegnanti e i tuoi compagni di classe."],
        ["Raise your hand before speaking.", "Alza la tua mano prima di parlare."],
        ["Listen carefully when somebody is talking.", "Ascolta attentamente quando qualcuno sta parlando."],
        ["Bring all your materials to school.", "Porta tutti i tuoi materiali a scuola."],
        ["Do your homework on time.", "Fai i tuoi compiti in orario."],
        ["Be kind and helpful.", "Sii gentile e d'aiuto."],
        ["Keep your classroom and desk clean.", "Tieni la tua classe e il tuo banco puliti."],
        ["Arrive on time.", "Arriva in orario."],
        ["Try your best and never give up.", "Prova il tuo meglio e non arrenderti mai."],
        ["Make an effort to speak English during English class.", "Fai uno sforzo per parlare inglese durante la lezione di inglese."],
        ["Always use polite words.", "Usa sempre parole educate."],
        ["Don't be afraid if you make mistakes: they are welcome!", "Non avere paura se fai errori: sono benvenuti!"]
      ],
      note: "Tutte iniziano con il verbo: Respect, Raise, Listen, Bring, Do, Be, Keep, Arrive, Try, Make, Use, Don't be."
    }]
  },

  cards: [
  { n:26, emoji:"✋",
    it:[P("Alza","v",IMP_IT,0,1),P("la","a","In italiano si dice 'la mano', con l'articolo. In inglese si usa 'your' (tuo): mai 'the'.",0,2),P("mano","o")],
    es:[P("Levanta","v",IMP_IT,0,1),P("la","a","In spagnolo si dice 'la mano', con l'articolo. In inglese si usa 'your' (tuo): mai 'the'.",0,2),P("mano","o")],
    en:[P("Raise","v",IMP_EN,0,1),P("your","p","Niente 'the' (la): in inglese si dice 'your hand', cioè 'la tua mano'.",0,2),P("hand","o")] },
  { n:27, emoji:"🤫",
    it:[P("Ascolta","v",IMP_IT,0,1),P("con attenzione","o","In italiano si dice 'con attenzione' (con + nome). In inglese basta una parola con -ly: 'carefully'.",0,2)],
    es:[P("Escucha","v",IMP_IT,0,1),P("con atención","o","In spagnolo si dice 'con atención' (con + nome). In inglese basta una parola con -ly: 'carefully'.",0,2)],
    en:[P("Listen","v",IMP_EN,0,1),P("carefully","o","Una sola parola con -ly (come?): 'carefully' = attentamente.",0,2)] },
  { n:28, emoji:"⏰",
    it:[P("Arriva","v",IMP_IT,0,1),P("in orario","o","In italiano si dice 'in orario'. In inglese 'on time'. Attenzione: 'in time' vuol dire un'altra cosa (in tempo).",0,2)],
    es:[P("Llega","v",IMP_IT,0,1),P("a tiempo","o","In spagnolo si dice 'a tiempo'. In inglese 'on time'.",0,2)],
    en:[P("Arrive","v",IMP_EN,0,1),P("on","o","Si dice 'on time' (in orario), non 'in time'.",0,2),P("time","o")] },
  { n:29, emoji:"🤝",
    it:[P("Sii","v",IMP_IT,0,1),P("gentile","o"),P("e","o"),P("d'aiuto","o")],
    es:[P("Sé","v",IMP_IT,0,1),P("amable","o"),P("y","o"),P("servicial","o")],
    en:[P("Be","v","Qui il soggetto non c'è (è un ordine), ma il verbo sì: 'to be' all'imperativo è 'Be', non 'Are' né 'Is'. 'Be kind' = sii gentile.",0,1),P("kind","o"),P("and","o"),P("helpful","o")] },
  { n:30, emoji:"💪",
    it:[P("Non","o","Per dire di no a un ordine: in inglese si usa 'Don't' + verbo.",0,1),P("avere","v","In italiano si dice 'avere paura': verbo 'avere'.",0,2),P("paura","o")],
    es:[P("No","o","Per dire di no a un ordine: in inglese si usa 'Don't' + verbo.",0,1),P("tengas","v","In spagnolo si dice 'tener miedo': verbo 'tener' (avere).",0,2),P("miedo","o")],
    en:[P("Don't","o","Per dire di no a un ordine: 'Don't' + verbo. Qui il soggetto non c'è.",0,1),P("be","v","Con 'afraid' (paura) si usa 'to be' (essere), non 'to have' (avere). 'Be' perché è un ordine.",0,2),P("afraid","o")] }
  ],

  modes: {
    ruleblank: { emoji:"🧩", title:"Completa la regola", sub:"Manca una parola",
      q: [
      {"p": "Raise your hand ___ speaking.", "a": "before", "w": ["after", "for"], "why": "'Before' = prima: 'prima di parlare'."},
      {"p": "Respect your teachers and your ___.", "a": "classmates", "w": ["classroom", "class"], "why": "'Classmates' = compagni di classe."},
      {"p": "Listen ___ when somebody is talking.", "a": "carefully", "w": ["careful", "care"], "why": "'Carefully' = con attenzione. Si aggiunge -ly al verbo 'listen'."},
      {"p": "Bring all your ___ to school.", "a": "materials", "w": ["material", "matherials"], "why": "'Materials' = i materiali (libri, quaderni, astuccio)."},
      {"p": "Do your homework ___ time.", "a": "on", "w": ["in", "at"], "why": "'On time' = in orario."},
      {"p": "Be kind and ___.", "a": "helpful", "w": ["help", "helping"], "why": "'Helpful' = d'aiuto, utile."},
      {"p": "Keep your classroom and desk ___.", "a": "clean", "w": ["cleaning", "cleans"], "why": "'Clean' = pulito. 'Keep ... clean' = tieni pulito."},
      {"p": "Arrive on ___.", "a": "time", "w": ["hour", "times"], "why": "'On time' = in orario."},
      {"p": "Try your best and ___ give up.", "a": "never", "w": ["not", "no"], "why": "'Never give up' = non arrenderti mai."},
      {"p": "Always use ___ words.", "a": "polite", "w": ["politely", "politeness"], "why": "'Polite words' = parole educate, cortesi ('please', 'thank you')."}
      ] },
    rulerule: { emoji:"✅", title:"Qual è la regola giusta?", sub:"Senza soggetto, 'your' e 'Don't'",
      q: [
      {"p": "Quale frase è giusta?", "a": "Raise your hand before speaking.", "w": ["You raise hand before speaking.", "Raise the your hand before speaking."], "why": "È un ordine: il soggetto non c'è ('Raise', non 'You raise'). E niente 'the' davanti a 'your'."},
      {"p": "Quale frase è giusta?", "a": "Do your homework on time.", "w": ["Do the your homework on time.", "You do homework in time."], "why": "Niente 'the' davanti a 'your', e il soggetto non c'è. Si dice 'on time'."},
      {"p": "Quale frase è giusta?", "a": "Be kind and helpful.", "w": ["Are kind and helpful.", "Be a kind and helpful."], "why": "L'ordine di 'to be' è 'Be'. Niente 'a' davanti a 'kind'."},
      {"p": "Quale frase è giusta?", "a": "Don't be afraid.", "w": ["Don't afraid.", "Don't have afraid."], "why": "'Don't' + verbo. Con 'afraid' si usa 'to be': 'be afraid'."},
      {"p": "Quale frase è giusta?", "a": "Keep your classroom clean.", "w": ["Keep the your classroom clean.", "You keep classroom clean."], "why": "Niente 'the' davanti a 'your', e il soggetto non c'è."},
      {"p": "Quale frase è giusta?", "a": "Always use polite words.", "w": ["You always use polite words.", "Always use the polite words."], "why": "È un ordine: niente 'You'. E niente 'the' davanti a 'polite words'."},
      {"p": "Quale frase è giusta?", "a": "Bring all your materials to school.", "w": ["Bring all the your materials to school.", "Brings all your materials to school."], "why": "Niente 'the' davanti a 'your', e l'ordine non ha la -s: 'Bring'."},
      {"p": "Quale frase è giusta?", "a": "Arrive on time.", "w": ["You arrive on time.", "Arrive in time."], "why": "È un ordine: niente 'You'. 'On time' = in orario ('in time' è un'altra cosa)."},
      {"p": "Quale frase è giusta?", "a": "Respect your teachers.", "w": ["Respect the your teachers.", "Respects your teachers."], "why": "Niente 'the' davanti a 'your', e l'ordine non ha la -s: 'Respect'."},
      {"p": "Quale frase è giusta?", "a": "Don't be afraid if you make mistakes.", "w": ["Don't be afraid if you making mistakes.", "Don't be afraid if you does mistakes."], "why": "Con 'you' si dice 'make' (non 'making', non 'does')."}
      ] },
    rulesay: { emoji:"🗣️", title:"Parla", sub:"Dì le regole ad alta voce", kind:"say",
      items: [
      {"teacher": "Tell me a rule about being on time.", "model": "Arrive on time. · Do your homework on time.", "hint": "Scegline una.", "sayModel": "Arrive on time. Or: Do your homework on time."},
      {"teacher": "Tell me a rule about speaking.", "model": "Raise your hand before speaking.", "hint": "Puoi dirne anche un'altra."},
      {"teacher": "Tell me a rule about listening.", "model": "Listen carefully when somebody is talking."},
      {"teacher": "Tell me a rule about homework.", "model": "Do your homework on time."},
      {"teacher": "Tell me a rule about school things.", "model": "Bring all your materials to school."},
      {"teacher": "Tell me a rule about being kind.", "model": "Be kind and helpful. · Always use polite words.", "hint": "Scegline una.", "sayModel": "Be kind and helpful. Or: Always use polite words."},
      {"teacher": "Tell me a rule about cleaning.", "model": "Keep your classroom and desk clean."},
      {"teacher": "Tell me a rule about respect.", "model": "Respect your teachers and your classmates."},
      {"teacher": "Tell me a rule about mistakes.", "model": "Don't be afraid if you make mistakes: they are welcome!"},
      {"teacher": "What can you do if something is difficult?", "model": "Try your best and never give up."},
      {"teacher": "Tell me a rule about English class.", "model": "Make an effort to speak English during English class."},
      {"teacher": "Tell me three rules of your choice.", "model": "Raise your hand before speaking. Be kind and helpful. Do your homework on time.", "hint": "Scegli tu le regole che preferisci."}
      ] }
  }
});
