"use strict";
/* Topic: school subjects and days of the week. */

TOPICS.push({
  id: "subjects",
  title: "📚 Materie e giorni",

  theory: {
    rules: [
      [9, "Le materie", "In inglese le materie si scrivono con la minuscola. Hanno la maiuscola solo le lingue (English, French...).", "subjword"],
      [10, "'When do you have history?'", "Si risponde con 'on' e il giorno: 'History is on Thursday.'", "subjwhen"],
      [11, "I giorni: maiuscola e 'on'", "'On Monday', 'on Friday': il giorno ha sempre la maiuscola. In italiano e in spagnolo no.", "subjdays"]
    ],
    tables: [{
      title: "Le materie",
      head: ["", "Inglese", "Italiano", "Spagnolo"],
      say: [1],
      rows: [
        ["🔬", "science", "scienze", "ciencias"],
        ["📖", "English", "inglese", "inglés"],
        ["🗼", "French", "francese", "francés"],
        ["💻", "IT", "informatica", "informática"],
        ["🌍", "geography", "geografia", "geografía"],
        ["🏛️", "history", "storia", "historia"],
        ["🎨", "art", "arte", "arte"],
        ["⚽", "PE", "educazione fisica", "educación física"],
        ["🎵", "music", "musica", "música"],
        ["🙏", "RS", "religione", "religión"],
        ["🔢➕", "maths", "matematica", "matemáticas"],
        ["🛠️", "D&T", "tecnologia", "tecnología"]
      ],
      note: "PE = physical education, RS = religious studies, IT = information technology, D&T = design and technology."
    }, {
      title: "I giorni della settimana",
      head: ["Inglese", "Italiano", "Spagnolo"],
      say: [0],
      rows: [
        ["Monday", "lunedì", "lunes"],
        ["Tuesday", "martedì", "martes"],
        ["Wednesday", "mercoledì", "miércoles"],
        ["Thursday", "giovedì", "jueves"],
        ["Friday", "venerdì", "viernes"],
        ["Saturday", "sabato", "sábado"],
        ["Sunday", "domenica", "domingo"]
      ],
      note: "In inglese i giorni hanno sempre la maiuscola e si dice 'on Monday' (il lunedì)."
    }]
  },

  cards: [
  { n:23, emoji:"📅", say:"I have history on Thursday.",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("ho","v"),P("storia","o"),P("il","a","In italiano si dice 'il giovedì', con l'articolo. In inglese si usa 'on' e niente 'the': 'on Thursday'.",0,2),P("giovedì","o","In italiano i giorni si scrivono con la minuscola. In inglese sempre con la maiuscola: 'Thursday'.",0,3)],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("tengo","v"),P("historia","o"),P("el","a","In spagnolo si dice 'el jueves', con l'articolo. In inglese si usa 'on' e niente 'the': 'on Thursday'.",0,2),P("jueves","o","In spagnolo i giorni si scrivono con la minuscola. In inglese sempre con la maiuscola: 'Thursday'.",0,3)],
    en:[P("I","s",subjEn("I","io"),0,1),P("have","v"),P("history","o"),P("on","a","Con i giorni si usa 'on': 'on Thursday'. Mai 'the'.",0,2),P("Thursday","o","I giorni della settimana hanno sempre la maiuscola: 'Thursday', 'Monday'.",0,3)] },
  { n:24, emoji:"🗣️", say:"I have English and maths.",
    it:[P("(io)","s",SUBJ_DROP_IT,1,1),P("ho","v"),P("inglese","o","In italiano 'inglese' si scrive con la minuscola.",0,2),P("e","o"),P("matematica","o","In italiano si dice 'matematica'.",0,3)],
    es:[P("(yo)","s",SUBJ_DROP_ES,1,1),P("tengo","v"),P("inglés","o","In spagnolo 'inglés' si scrive con la minuscola.",0,2),P("y","o"),P("matemáticas","o","In spagnolo si dice 'matemáticas'.",0,3)],
    en:[P("I","s",subjEn("I","io"),0,1),P("have","v"),P("English","o","'English' e 'French' hanno sempre la maiuscola, perché sono lingue (come Spanish, German...). Le altre materie (maths, history...) no.",0,2),P("and","o"),P("maths","o","In inglese britannico si dice 'maths', con la s finale. 'Math' è americano.",0,3)] },
  { n:25, emoji:"❓", say:"When do you have PE?",
    it:[P("Quando","o"),P("(niente)","v","In italiano non serve nessun aiuto: 'hai' basta.",1,1),P("(tu)","s",SUBJ_DROP_IT,1,2),P("hai","v"),P("educazione fisica","o")],
    es:[P("Cuándo","o"),P("(nada)","v","Anche in spagnolo non serve nessun aiuto: 'tienes' basta.",1,1),P("(tú)","s",SUBJ_DROP_ES,1,2),P("tienes","v"),P("educación física","o")],
    en:[P("When","o"),P("do","v","Nelle domande con 'have' si aggiunge 'do': 'When do you have PE?'. In italiano non esiste.",0,1),P("you","s",subjEn("you","tu"),0,2),P("have","v"),P("PE","o")] }
  ],

  modes: {
    subjword: { emoji:"🖼️", title:"Che materia è?", sub:"Dalla figura alla parola",
      q: [
      {"p": "🔬 Che materia è?", "a": "science", "w": ["sciense", "scince"], "why": "'science' = scienze."},
      {"p": "🏛️ Che materia è?", "a": "history", "w": ["hystory", "histori"], "why": "'history' = storia."},
      {"p": "🌍 Che materia è?", "a": "geography", "w": ["geografy", "geogrphy"], "why": "'geography' = geografia. Attenzione alla G-E-O-G-R-A-P-H-Y."},
      {"p": "🎨 Che materia è?", "a": "art", "w": ["arte", "arth"], "why": "'art' = arte."},
      {"p": "🎵 Che materia è?", "a": "music", "w": ["musik", "musics"], "why": "'music' = musica."},
      {"p": "⚽ Che materia è?", "a": "PE", "w": ["EF", "PH"], "why": "'PE' = educazione fisica (physical education)."},
      {"p": "🔢➕ Che materia è?", "a": "maths", "w": ["matematics", "mats"], "why": "'maths' = matematica. In inglese britannico ha la s."},
      {"p": "💻 Che materia è?", "a": "IT", "w": ["IF", "TI"], "why": "'IT' = informatica (information technology)."},
      {"p": "🗼 Che materia è?", "a": "French", "w": ["french", "Frensh"], "why": "'French' = francese. Le lingue hanno la maiuscola."},
      {"p": "📖 Che materia è?", "a": "English", "w": ["english", "Inglish"], "why": "'English' = inglese. Le lingue hanno la maiuscola."}
      ] },
    subjwhen: { emoji:"📅", title:"Quando hai...?", sub:"Domanda, agenda e risposta",
      q: [
      {"p": "👩‍🏫 “When do you have history?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: maths, English\nTuesday: history, PE\nWednesday: art, IT\nThursday: science, music\nFriday: French, geography", "a": "History is on Tuesday.", "w": ["History is on Thursday.", "History is in Tuesday."], "why": "Guarda l'agenda: history è il martedì (Tuesday). Con i giorni si usa 'on' e la maiuscola: 'on Tuesday'.", "say": "When do you have history?"},
      {"p": "👩‍🏫 “When do you have PE?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: science, art\nTuesday: English, music\nWednesday: maths, geography\nThursday: PE, French\nFriday: history, IT", "a": "PE is on Thursday.", "w": ["PE is on Tuesday.", "PE is at Thursday."], "why": "Guarda l'agenda: PE è il giovedì (Thursday). Con i giorni si usa 'on' e la maiuscola: 'on Thursday'.", "say": "When do you have PE?"},
      {"p": "👩‍🏫 “When do you have geography?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: history, music\nTuesday: geography, IT\nWednesday: PE, English\nThursday: maths, art\nFriday: science, French", "a": "Geography is on Tuesday.", "w": ["Geography is on Thursday.", "Geography is on tuesday."], "why": "Guarda l'agenda: geography è il martedì (Tuesday). Con i giorni si usa 'on' e la maiuscola: 'on Tuesday'.", "say": "When do you have geography?"},
      {"p": "👩‍🏫 “When do you have French?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: French, IT\nTuesday: maths, science\nWednesday: history, art\nThursday: English, geography\nFriday: music, PE", "a": "French is on Monday.", "w": ["French is on Thursday.", "French is in Monday."], "why": "Guarda l'agenda: French è il lunedì (Monday). Con i giorni si usa 'on' e la maiuscola: 'on Monday'.", "say": "When do you have French?"},
      {"p": "👩‍🏫 “When do you have music?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: PE, geography\nTuesday: art, French\nWednesday: music, maths\nThursday: IT, history\nFriday: English, science", "a": "Music is on Wednesday.", "w": ["Music is on Friday.", "Music is at Wednesday."], "why": "Guarda l'agenda: music è il mercoledì (Wednesday). Con i giorni si usa 'on' e la maiuscola: 'on Wednesday'.", "say": "When do you have music?"},
      {"p": "👩‍🏫 “When do you have science?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: maths, English\nTuesday: history, PE\nWednesday: art, IT\nThursday: science, music\nFriday: French, geography", "a": "Science is on Thursday.", "w": ["Science is on Tuesday.", "Science is on thursday."], "why": "Guarda l'agenda: science è il giovedì (Thursday). Con i giorni si usa 'on' e la maiuscola: 'on Thursday'.", "say": "When do you have science?"},
      {"p": "👩‍🏫 “When do you have maths?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: science, art\nTuesday: English, music\nWednesday: maths, geography\nThursday: PE, French\nFriday: history, IT", "a": "Maths is on Wednesday.", "w": ["Maths is on Friday.", "Maths is in Wednesday."], "why": "Guarda l'agenda: maths è il mercoledì (Wednesday). Con i giorni si usa 'on' e la maiuscola: 'on Wednesday'.", "say": "When do you have maths?"},
      {"p": "👩‍🏫 “When do you have science?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: history, music\nTuesday: geography, IT\nWednesday: PE, English\nThursday: maths, art\nFriday: science, French", "a": "Science is on Friday.", "w": ["Science is on Wednesday.", "Science is at Friday."], "why": "Guarda l'agenda: science è il venerdì (Friday). Con i giorni si usa 'on' e la maiuscola: 'on Friday'.", "say": "When do you have science?"},
      {"p": "👩‍🏫 “When do you have art?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: French, IT\nTuesday: maths, science\nWednesday: history, art\nThursday: English, geography\nFriday: music, PE", "a": "Art is on Wednesday.", "w": ["Art is on Friday.", "Art is on wednesday."], "why": "Guarda l'agenda: art è il mercoledì (Wednesday). Con i giorni si usa 'on' e la maiuscola: 'on Wednesday'.", "say": "When do you have art?"},
      {"p": "👩‍🏫 “When do you have history?”\nGuarda l'agenda qui sotto.", "agenda": "Monday: PE, geography\nTuesday: art, French\nWednesday: music, maths\nThursday: IT, history\nFriday: English, science", "a": "History is on Thursday.", "w": ["History is on Tuesday.", "History is in Thursday."], "why": "Guarda l'agenda: history è il giovedì (Thursday). Con i giorni si usa 'on' e la maiuscola: 'on Thursday'.", "say": "When do you have history?"}
      ] },
    subjdays: { emoji:"🗓️", title:"I giorni", sub:"Maiuscola, 'on' e ordine",
      q: [
      {"p": "Quale frase è giusta?", "a": "I have PE on Friday.", "w": ["I have PE in Friday.", "I have PE on friday."], "why": "Con i giorni si usa 'on' e la maiuscola: 'on Friday'."},
      {"p": "Quale frase è giusta?", "a": "We have music on Tuesday.", "w": ["We have music at Tuesday.", "We have music on tuesday."], "why": "'On Tuesday': 'on' e la T maiuscola."},
      {"p": "Quale giorno viene dopo Wednesday?", "a": "Thursday", "w": ["Tuesday", "Thirsday"], "why": "Dopo mercoledì (Wednesday) viene giovedì (Thursday). Si scrive con la T maiuscola."},
      {"p": "Quale giorno viene dopo Monday?", "a": "Tuesday", "w": ["Wednesday", "Tusday"], "why": "Dopo lunedì (Monday) viene martedì (Tuesday). Si scrive con la T maiuscola."},
      {"p": "Come si scrive 'sabato'?", "a": "Saturday", "w": ["Saturdey", "saturday"], "why": "'Saturday', con la S maiuscola."},
      {"p": "Come si scrive 'mercoledì'?", "a": "Wednesday", "w": ["Wensday", "Wendsday"], "why": "'Wednesday' si scrive con la W maiuscola: c'è una D che non si pronuncia."},
      {"p": "Quale frase è giusta?", "a": "History is on Monday.", "w": ["History is on monday.", "History is at Monday."], "why": "'On Monday', con la M maiuscola."},
      {"p": "Come si dice 'il giovedì'?", "a": "on Thursday", "w": ["the Thursday", "in Thursday"], "why": "In inglese niente 'the': si dice 'on Thursday'."},
      {"p": "Come si dice 'il lunedì'?", "a": "on Monday", "w": ["the Monday", "at Monday"], "why": "In inglese niente 'the': si dice 'on Monday'."},
      {"p": "Quale frase è giusta?", "a": "I have maths and English on Wednesday.", "w": ["I have Maths and English on Wednesday.", "I have maths and english on Wednesday."], "why": "'English' ha la maiuscola (è una lingua), 'maths' no."}
      ] },
    subjsay: { emoji:"🗣️", title:"Parla", sub:"Rispondi ad alta voce", kind:"say",
      items: [
      {"teacher": "When do you have history?", "model": "History is on Thursday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have maths?", "model": "Maths is on Monday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have PE?", "model": "PE is on Friday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have science?", "model": "Science is on Tuesday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have art?", "model": "Art is on Wednesday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have music?", "model": "Music is on Thursday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have English?", "model": "English is on Monday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have French?", "model": "French is on Friday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have geography?", "model": "Geography is on Tuesday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "When do you have IT?", "model": "IT is on Wednesday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "What do you have on Monday?", "model": "I have maths and English on Monday.", "hint": "Guarda la tua agenda vera."},
      {"teacher": "What do you have on Friday?", "model": "I have PE and art on Friday.", "hint": "Guarda la tua agenda vera."}
      ] }
  }
});
