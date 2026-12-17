/* English for Alice: engine (tabs, games, results, sharing).
   Content comes from js/topics/*.js, loaded before this file. */
"use strict";

/* ---------- Helpers ---------- */
const ROLE = {s:"soggetto", v:"verbo", a:"articolo", p:"possessivo", o:"parola"};
const groupsOf = c => [...new Set([].concat(c.it,c.es,c.en).filter(p=>p.g).map(p=>p.g))];

// The app is built from the topic files: all cards (in the order given by n) and all games.
const CARDS = TOPICS.flatMap(t => t.cards.map(c => ({...c, t:t.id}))).sort((a, b) => a.n - b.n);
const MODES = Object.assign({}, ...TOPICS.map(t => Object.fromEntries(Object.entries(t.modes).map(([k, m]) => [k, {...m, t:t.id}]))));

/* ---------- Storage (stays on this device) ---------- */
// One entry per person on this device: {profiles:[{id,name}], cur:id, data:{id: progress}}.
// Progress per person: stars, done (cards),
// m[game].q[i] = {ok:1|0, d:day}: how the latest first attempt at question i went, and on which day (d is null for old data),
// log[game] = {first, last, n}: score of the first and the latest finished game, {f:right at first attempt, t:total, d:day}.
const KEY = "english-detective-v1", MAXPEOPLE = 4;
const freshData = () => ({stars:0, m:{}, done:{}, log:{}});
const store = {
  all:null,
  get d(){ return this.all.data[this.all.cur]; },
  set d(v){ this.all.data[this.all.cur] = v; },
  load(){
    let o = null;
    try{ o = JSON.parse(localStorage.getItem(KEY)); }catch(e){}
    if(o && Array.isArray(o.profiles) && o.profiles.length && o.data){
      this.all = o;
    } else {
      // First start with profiles: the progress saved so far becomes Alice's. Old "miss" counts had no dates, so they are dropped.
      const old = o && typeof o === "object" ? o : freshData();
      delete old.miss;
      this.all = {v:2, cur:"p1", profiles:[{id:"p1", name:"Alice"}], data:{p1:old}};
    }
    if(!this.all.data[this.all.cur]) this.all.cur = this.all.profiles[0].id;
    this.all.profiles.forEach(p => {
      const d = this.all.data[p.id] = this.all.data[p.id] || freshData();
      d.m = d.m || {}; d.done = d.done || {}; d.log = d.log || {}; d.stars = d.stars || 0;
      // Older saves: a question was just 1 or 0 (no day). A log kept as a list becomes first/last.
      Object.values(d.m).forEach(m => { if(m.q) Object.keys(m.q).forEach(i => { if(typeof m.q[i] !== "object") m.q[i] = {ok:m.q[i] ? 1 : 0, d:null}; }); });
      Object.keys(d.log).forEach(k => { const L = d.log[k]; if(Array.isArray(L)){ const e = x => ({f:x.f, t:x.t, d:x.d}); d.log[k] = L.length ? {first:e(L[0]), last:e(L[L.length-1]), n:L.length} : {}; } });
    });
  },
  save(){ try{ localStorage.setItem(KEY, JSON.stringify(this.all)); }catch(e){} }
};
store.load();
const person = () => store.all.profiles.find(p => p.id === store.all.cur);
const today = () => { const t = new Date(); return t.getFullYear() + "-" + String(t.getMonth()+1).padStart(2,"0") + "-" + String(t.getDate()).padStart(2,"0"); };
const niceDate = iso => new Date(iso + "T12:00:00").toLocaleDateString("it-IT", {day:"numeric", month:"short"});

/* ---------- State ---------- */
const S = {view:"basi", topic:null, card:0, sel:null, found:{}, hint:{}, tapped:{}, sess:null, askReset:false, askDel:false, nameEdit:null, sendText:null, sendNote:""};

const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const shuffle = a => { a = a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

/* ---------- Audio: the device voice, on demand (nothing is recorded or sent) ---------- */
const canSay = "speechSynthesis" in window && typeof SpeechSynthesisUtterance !== "undefined";
// Picks the best English voice the device has: British first, then natural-sounding ones, never novelty voices.
function bestVoice(){
  const vs = speechSynthesis.getVoices().filter(v => /^en/i.test(v.lang));
  const score = v => (/^en[-_]GB/i.test(v.lang) ? 100 : /^en[-_](AU|IE|NZ|ZA|IN)/i.test(v.lang) ? 40 : /^en[-_]US/i.test(v.lang) ? 30 : 10)
    + (/premium|enhanced|siri|neural|natural/i.test(v.name) ? 60 : 0)
    + (/google/i.test(v.name) ? 20 : 0)
    + (/daniel|serena|kate|oliver|martha|stephanie/i.test(v.name) ? 30 : 0)
    - (/compact|espeak|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|ralph|kathy/i.test(v.name) ? 200 : 0);
  return vs.sort((a, b) => score(b) - score(a))[0];
}
function note(msg){
  let el = document.getElementById("toast");
  if(!el){ el = document.createElement("div"); el.id = "toast"; document.body.appendChild(el); }
  el.textContent = msg; el.style.display = "block";
  clearTimeout(note.t); note.t = setTimeout(() => { el.style.display = "none"; }, 6000);
}
function speak(text){
  if(!canSay) return;
  const all = speechSynthesis.getVoices();
  const v = bestVoice();
  // Voices are loaded and none is English: do not read English with an Italian voice.
  if(all.length && !v){ note("Questo dispositivo non ha una voce inglese. Si installa dalle impostazioni del telefono (sintesi vocale)."); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-GB"; u.rate = 0.9;
  if(v){ u.voice = v; u.lang = v.lang; }
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const sayBtn = text => canSay ? `<button class="say" data-act="say" data-t="${esc(text)}" aria-label="Ascolta">🔊</button>` : "";
const plain = t => String(t).replace(/<[^>]*>/g, "");
// his = blue, her = purple, everywhere they are shown in the colour games
const tintHisHer = h => h.replace(/\b(his)\b/gi, '<span class="hm">$1</span>').replace(/\b(her)\b/gi, '<span class="hf">$1</span>');

/* ---------- Topic picker ---------- */
// Indexes (in CARDS) of the cards of the chosen topic.
const cardsIn = () => CARDS.map((c, i) => i).filter(i => CARDS[i].t === S.topic);

// The topic chooser is a bar of its own above the tabs: it decides what the tabs below show.
function renderTopics(){
  const el = document.getElementById("topics");
  el.className = S.view === "adult" ? "res" : "";
  if(S.view === "adult"){
    // The results cover every topic, so the topic drop-down gives way to a plain "back" bar.
    el.innerHTML = `<div class="tlabel">Risultati</div><div class="rbar"><b>Tutti gli argomenti</b><button data-act="results">← Indietro</button></div>`;
    return;
  }
  // A drop-down scales to any number of topics: it shows only the chosen one until it is opened.
  el.innerHTML = `<label class="tlabel" for="topicSel">Argomento</label><select id="topicSel">` +
    `<option value="" ${S.topic?"":"selected"}>Scegli un argomento…</option>` +
    TOPICS.map(tp => `<option value="${tp.id}" ${S.topic===tp.id?"selected":""}>${tp.title}</option>`).join("") + `</select>`;
}

/* ---------- Views ---------- */
function renderNav(){
  const t = [["basi","📘 Basi"],["learn","🔍 Confronta"],["play","🎮 Gioca"]];
  // Tabs belong to the chosen topic: hidden on the start screen and on the results page.
  document.getElementById("nav").innerHTML = !S.topic || S.view === "adult" ? "" : t.map(([k,l]) =>
    `<button data-act="tab" data-v="${k}" class="${S.view===k?"on":""}">${l}</button>`).join("");
}

function rowHTML(lang, flag, parts, extra = ""){
  const sel = S.sel, found = S.found[S.card] || [], hint = S.hint[S.card];
  return `<div class="row ${lang}"><span class="flag">${flag}</span><div class="parts">` +
    parts.map((p,i) => {
      const isFound = p.g && found.includes(p.g);
      // English words are always tappable. Italian and Spanish words open only after their difference is found.
      const live = lang === "en" || isFound;
      const cls = ["part","r-"+p.r, p.gap?"gap":"", sel&&sel.l===lang&&sel.i===i?"sel":"",
                   isFound ? "found":"", lang==="en" && p.g && hint ? "hint":""].join(" ");
      return `<button class="${cls}" data-act="part" data-l="${lang}" data-i="${i}" ${live?"":"disabled"}>${esc(p.t)}</button>`;
    }).join("") + `</div>${extra}</div>`;
}

function learnHTML(){
  const c = CARDS[S.card], gs = groupsOf(c), found = S.found[S.card] || [];
  const tappedAll = (S.tapped[S.card] || []).length === c.en.length;
  let counter;
  if(gs.length === 0){
    // Trick card: the reveal comes only at the end, after every English word was tapped (or the hint was used)
    counter = (tappedAll || S.hint[S.card])
      ? `<div class="trick">🕵️ <b>Carta trabocchetto!</b> Qui non c'era nessuna differenza: in italiano, spagnolo e inglese il verbo si usa allo stesso modo. Quindi in inglese non togliere 'is' (è)!</div>`
      : `<div class="counter">🔎 Differenze trovate: <b>0 / ?</b></div>`;
  } else {
    counter = `<div class="counter">🔎 Differenze trovate: <b>${found.length} / ${gs.length}</b>${found.length===gs.length?" 🎉 Trovate tutte!":""}</div>`;
  }
  let why = `<small>Tocca le parole inglesi una per una.</small>`, none = false;
  if(S.sel){
    const p = c[S.sel.l][S.sel.i];
    if(p.g){
      why = `<b>⚡ Differenza!</b> ${p.gap ? "<i>(qui manca)</i> " : ""}<br>${esc(p.w)}`;
    } else {
      why = `<b>✅ Nessuna differenza.</b><br>Questa parola (${ROLE[p.r]}) funziona allo stesso modo nelle tre lingue.`;
      none = true;
    }
  }
  return `
    <div class="box">
      <div class="howto">🕵️ <b>Come si gioca:</b> tocca le parole della frase inglese 🇬🇧. Se c'è una differenza rispetto all'italiano 🇮🇹 e allo spagnolo 🇪🇸, la trovi e viene contata. Poi puoi toccare anche le parole italiane e spagnole segnate ✓ per leggere la spiegazione.</div>
      <div class="big-emoji">${c.emoji}</div>
      ${rowHTML("it","🇮🇹",c.it)}
      ${rowHTML("es","🇪🇸",c.es)}
      ${rowHTML("en","🇬🇧",c.en, sayBtn(c.say || c.en.filter(p => !p.gap).map(p => p.t).join(" ").replace(/ '/g, "'")))}
      <div class="legend">
        <span style="background:#e3eeff;border-color:var(--s)">soggetto</span>
        <span style="background:#dcf5e8;border-color:var(--v)">verbo</span>
        <span style="background:#fdeed8;border-color:var(--a)">articolo</span>
        <span style="background:#f0e4fc;border-color:var(--p)">possessivo</span>
      </div>
      ${counter}
      <div class="why ${none?"none":""}">${why}</div>
      <div class="btns">
        <button class="btn ghost" data-act="prev" ${cardsIn().indexOf(S.card)===0?"disabled":""}>← Indietro</button>
        <button class="btn ghost small" data-act="hint" style="align-self:center">💡 Aiuto</button>
        <button class="btn" data-act="next" ${cardsIn().indexOf(S.card)===cardsIn().length-1?"disabled":""}>Avanti →</button>
      </div>
      <div class="muted" style="text-align:center;margin-top:8px">Carta ${cardsIn().indexOf(S.card)+1} di ${cardsIn().length}</div>
    </div>`;
}

function ruleBox(n, title, body, k){
  return `<div class="rulebox"><span class="dot"></span><div><b>${title}</b><br>${body}</div><button class="btn small" data-act="goplay" data-k="${k}">Gioca</button></div>`;
}

function theoryTable(t){
  const rows = t.rows.map((r, ri) => {
    const cls = t.hl ? ` class="${t.hl.includes(ri) ? "hl" : ""}"` : "";
    return `<tr${cls}>` + r.map((c, ci) =>
      (ci === t.vcol ? `<td class="v">${c}` : ci === t.bcol ? `<td><b>${c}</b>` : `<td>${c}`) + ((t.say || []).includes(ci) ? sayBtn(plain(c)) : "") + `</td>`).join("") + `</tr>`;
  }).join("");
  return `<table><tr>${t.head.map(x => `<th>${x}</th>`).join("")}</tr>${rows}</table>`;
}

function basiHTML(){
  return TOPICS.filter(tp => tp.id === S.topic).map((tp, i) => `
    <details ${i === 0 ? "open" : ""}>
      <summary>${tp.title}</summary>
      ${tp.theory.rules.map(r => ruleBox(...r)).join("")}
      ${(tp.theory.tables || [tp.theory]).map(tb => (tb.title ? `<h5>${tb.title}</h5>` : "") + theoryTable(tb) + (tb.note ? `<p class="muted">${tb.note}</p>` : "")).join("")}
    </details>`).join("");
}

// "Say it aloud": the teacher speaks, she answers out loud, then checks a possible answer. No score.
function sayHTML(){
  const s = S.sess, m = MODES[s.k], it = s.list[s.i];
  if(!it) return `<div class="box" style="text-align:center"><div class="big-emoji">🗣️</div><h2>Fatto!</h2><p>Hai risposto a tutte le domande dell'insegnante.</p>
    <div class="btns" style="justify-content:center"><button class="btn ghost" data-act="menu">Menu</button><button class="btn" data-act="mode" data-k="${s.k}">Ancora</button></div></div>`;
  return `<div class="box">
    <div class="muted">${m.emoji} ${m.title} · ${s.i + 1} di ${s.list.length}</div>
    <div class="bar"><i style="width:${Math.round(100 * s.i / s.list.length)}%"></i></div>
    <div class="teacher">👩‍🏫 <b>L'insegnante dice:</b><div class="prompt">“${esc(it.teacher)}” ${sayBtn(it.say || it.teacher)}</div>${it.hint ? `<p class="muted" style="text-align:center">${esc(it.hint)}</p>` : ""}</div>
    ${s.shown
      ? `<div class="fb good"><b>Una risposta possibile:</b><div class="model">${esc(it.model)} ${sayBtn(it.sayModel || it.model)}</div></div>
         <div class="btns" style="justify-content:flex-end"><button class="btn" data-act="saynext">Avanti →</button></div>`
      : `<p class="muted" style="text-align:center">Rispondi ad alta voce, poi tocca il bottone.</p>
         <div class="btns" style="justify-content:center"><button class="btn" data-act="sayshow">Ho risposto: mostra la risposta</button></div>`}
    <div class="btns"><button class="btn ghost" data-act="menu">Esci</button><span></span></div>
  </div>`;
}

function playHTML(){
  const s = S.sess;
  if(!s){
    return `
      <div class="stars">⭐ Stelle: ${store.d.stars}</div>
      <div class="menu">` +
      Object.entries(MODES).filter(([k,m]) => m.t === S.topic).map(([k,m]) =>
        `<button class="mode" data-act="mode" data-k="${k}"><span class="e">${m.emoji}</span><b>${m.title}</b><span>${m.sub}</span></button>`).join("") +
      `</div>`;
  }
  if(s.kind === "say") return sayHTML();
  if(!s.cur){
    const pct = Math.round(100 * s.first / s.total);
    return `
      <div class="box" style="text-align:center">
        <div class="big-emoji">🎉</div>
        <h2>Bravissima!</h2>
        <p>Risposte giuste al primo tentativo:<br><b style="font-size:28px">${s.first} su ${s.total} (${pct}%)</b></p>
        <p class="muted">Hai guadagnato ⭐ ${s.stars}: una stella per ogni risposta giusta al primo tentativo.</p>
        <div class="btns" style="justify-content:center">
          <button class="btn ghost" data-act="menu">Menu</button>
          <button class="btn" data-act="mode" data-k="${s.k}">Ancora</button>
        </div>
      </div>`;
  }
  const q = s.cur.q;
  const opts = s.opts.map(o => {
    let cls = "opt";
    if(s.picked !== null){
      if(o === q.a) cls += " good";
      else if(o === s.picked) cls += " bad";
    }
    // Colours on his/her appear only after answering, so they teach the rule without giving the answer away
    const label = MODES[s.k].tint && s.picked !== null ? tintHisHer(esc(o)) : esc(o);
    return `<button class="${cls}" data-act="pick" data-o="${esc(o)}" ${s.picked!==null?"disabled":""}>${label}</button>`;
  }).join("");
  let fb = "";
  if(s.picked !== null){
    const ok = s.picked === q.a;
    fb = `<div class="fb ${ok?"good":"bad"}"><b>${ok?"Giusto! 🎉":"Quasi! La risposta giusta è: "+(MODES[s.k].tint ? tintHisHer(esc(q.a)) : esc(q.a))}</b> ${sayBtn(q.a)}<br>${esc(q.why)}</div>
          <div class="btns" style="justify-content:flex-end"><button class="btn" data-act="nextq">Avanti →</button></div>`;
  }
  return `
    <div class="box">
      <div class="muted">${MODES[s.k].emoji} ${MODES[s.k].title} · Domanda ${Math.min(s.done + 1, s.total)} di ${s.total}</div>
      <div class="bar"><i style="width:${Math.round(100*s.done/s.total)}%"></i></div>
      ${MODES[s.k].hint && q.who && s.cur.tries > 0 ? `<div class="who ${q.who}">${q.who === "m" ? "👦 un maschio → his (blu)" : "👧 una femmina → her (viola)"}</div>` : ""}
      ${q.agenda ? `<div class="agenda"><div class="muted">📅 Agenda di esempio</div>${esc(q.agenda).split("\n").map(l => l.replace(/^([A-Za-z]+):/, "<b>$1:</b>")).join("<br>")}</div>` : ""}
      <div class="prompt">${esc(q.p).replace(/\n/g, "<br>")} ${q.say ? sayBtn(q.say) : ""}</div>
      <div class="opts">${opts}</div>
      ${fb}
      <div class="btns"><button class="btn ghost" data-act="menu">Esci</button><span></span></div>
    </div>`;
}

// Results are grouped by topic and belong to the person chosen at the top.
// Per game: the score of the first finished game and of the latest one (right at first attempt, and the day).
// Games played before the days were kept have no log: for those, the current "x su 10" is shown as latest, without a day.
const fmt = e => e.f + " su " + e.t + (e.d ? " · " + niceDate(e.d) : "");
const scoreOf = k => {
  const L = store.d.log[k] || {}, m = store.d.m[k];
  if(L.last) return {first: L.n > 1 ? fmt(L.first) : "-", last: fmt(L.last)};
  if(m && m.q){ const v = Object.values(m.q); return {first:"-", last: v.filter(x => x.ok).length + " su " + MODES[k].q.length}; }
  return {first:"-", last:"-"};
};
const modesOf = tp => Object.entries(MODES).filter(([k, m]) => m.t === tp.id && m.kind !== "say");
// "To review": the questions whose latest first attempt was wrong. They leave the list when answered right at first attempt.
function missedIn(tp){
  const out = [];
  modesOf(tp).forEach(([k]) => {
    const m = store.d.m[k];
    if(m && m.q) Object.entries(m.q).forEach(([i, x]) => { if(!x.ok) out.push({k, i:+i, d:x.d}); });
  });
  return out.sort((a, b) => (b.d || "").localeCompare(a.d || "")).slice(0, 10);   // most recent first
}
const missedNote = x => x.d ? "sbagliata il " + niceDate(x.d) : "sbagliata";

function resultsHTML(){
  const d = store.d;
  const rows = TOPICS.map(tp => {
    return `<tr class="grp"><td colspan="3">${tp.title}</td></tr>` +
      modesOf(tp).map(([k,m]) => {
        const sc = scoreOf(k);
        return `<tr><td>${m.emoji} ${m.title}</td><td>${sc.first}</td><td>${sc.last}</td></tr>`;
      }).join("");
  }).join("");
  const missedItem = x => {
    const m = MODES[x.k], q = m && m.q[x.i];
    if(!q) return "";
    const lead = q.p.startsWith("Quale") ? "" : esc(q.p) + " → ";
    return `<li>${m.emoji} ${lead}<b>${esc(q.a)}</b> <span class="muted">(${missedNote(x)})</span><br><small>${esc(q.why)}</small></li>`;
  };
  const missed = TOPICS.map(tp => {
    const list = missedIn(tp).map(missedItem).join("");
    return list ? `<h5>${tp.title}</h5><ol>${list}</ol>` : "";
  }).join("");
  return `
    <div class="box">
      <h3 style="margin-top:0">📊 Risultati di ${esc(person().name)}</h3>
      <div class="stars" style="text-align:left">⭐ Stelle: <b>${d.stars}</b></div>
      <table style="margin-top:8px"><tr><th>Gioco</th><th>Prima volta</th><th>Ultima volta</th></tr>${rows}</table>
      <p class="muted">Punteggi al primo tentativo: la prima partita finita e l'ultima, per vedere se si migliora.</p>
      <h4>Da ripassare</h4>
      <p class="muted">Domande sbagliate al primo tentativo l'ultima volta. Spariscono quando le azzecchi al primo tentativo.</p>
      ${missed || "<p class='muted'>Nessun errore da ripassare, per ora! 🎉</p>"}
      <div class="btns" style="justify-content:flex-start;flex-wrap:wrap">
        <button class="btn" data-act="send">📤 Manda i risultati</button>
      </div>
      ${S.sendText ? sendPanel() : ""}
      <div class="btns" style="justify-content:flex-start;flex-wrap:wrap">
        <button class="btn ghost small" data-act="rename">✏️ Cambia nome</button>
        <button class="btn ghost small" data-act="reset">${S.askReset?"Tocca ancora per cancellare tutto":"Azzera i dati di " + esc(person().name)}</button>
        ${store.all.profiles.length > 1 ? `<button class="btn ghost small" data-act="delperson">${S.askDel?"Tocca ancora per eliminare il profilo":"Elimina il profilo"}</button>` : ""}
      </div>
      <p class="muted">I dati restano solo su questo dispositivo. Se cancelli i dati del browser, spariscono.</p>
    </div>`;
}

/* ---------- People (who is playing) ---------- */
function renderWho(){
  const el = document.getElementById("who");
  const ps = store.all.profiles;
  if(S.nameEdit){
    // Adding or renaming: a small inline form (the browser's own pop-up boxes are not used).
    const add = S.nameEdit === "add";
    el.innerHTML = `<label class="tlabel" for="nameIn">${add ? "Come ti chiami?" : "Nuovo nome"}</label>
      <div class="nameform"><input id="nameIn" maxlength="20" autocomplete="off" value="${add ? "" : esc(person().name)}">
      <button class="chip on" data-act="namesave">OK</button><button class="chip" data-act="namecancel">Annulla</button></div>`;
    const i = document.getElementById("nameIn"); if(i){ i.focus(); i.select(); }
    return;
  }
  el.innerHTML = `<span class="tlabel">Chi gioca?</span><div class="chips">` +
    ps.map(p => `<button class="chip ${p.id === store.all.cur ? "on" : ""}" data-act="who" data-id="${esc(p.id)}">${esc(p.name)}</button>`).join("") +
    (ps.length < MAXPEOPLE ? `<button class="chip add" data-act="addperson">+ Aggiungi</button>` : "") + `</div>`;
}
const cleanName = t => String(t || "").replace(/\s+/g, " ").trim().slice(0, 20);
const nameTaken = (n, except) => store.all.profiles.some(p => p.id !== except && p.name.toLowerCase() === n.toLowerCase());
function switchTo(id){
  store.all.cur = id; store.save();
  S.sess = null; S.sendText = null; S.askReset = false; S.askDel = false;
}
function saveName(){
  const inp = document.getElementById("nameIn");
  const n = cleanName(inp && inp.value);
  if(!n){ note("Scrivi un nome."); return; }
  if(S.nameEdit === "add"){
    if(nameTaken(n)){ note("C'è già un profilo con questo nome."); return; }
    const id = "p" + Date.now();
    store.all.profiles.push({id, name:n}); store.all.data[id] = freshData();
    switchTo(id);
  } else {
    if(nameTaken(n, person().id)){ note("C'è già un profilo con questo nome."); return; }
    person().name = n; store.save();
  }
  S.nameEdit = null;
}
function deletePerson(){
  const id = store.all.cur;
  store.all.profiles = store.all.profiles.filter(p => p.id !== id);
  delete store.all.data[id];
  switchTo(store.all.profiles[0].id);
}

function render(){
  renderWho();
  renderTopics();
  renderNav();
  const el = document.getElementById("app");
  document.getElementById("resBtn").className = S.view === "adult" ? "on" : "";
  if(S.view === "adult"){ el.innerHTML = resultsHTML(); return; }
  if(!S.topic){ el.innerHTML = `<div class="start"><div class="big-emoji">🔍</div><p>Scegli un argomento qui sopra per cominciare.</p></div>`; return; }
  el.innerHTML = S.view==="learn" ? learnHTML() : S.view==="basi" ? basiHTML() : S.view==="play" ? playHTML() : resultsHTML();
}

/* ---------- Detective logic ---------- */
function tapPart(l, i){
  const c = CARDS[S.card], p = c[l][i];
  const f = S.found[S.card] = S.found[S.card] || [];
  // Italian and Spanish words can be read only after their difference was found in the English sentence
  if(l !== "en" && !(p.g && f.includes(p.g))) return;
  S.sel = {l, i};
  if(l === "en"){
    const t = S.tapped[S.card] = S.tapped[S.card] || [];
    if(!t.includes(i)) t.push(i);
    if(p.g && !f.includes(p.g)) f.push(p.g);
  }
  const gs = groupsOf(c);
  const complete = gs.length ? f.length === gs.length : (S.tapped[S.card] || []).length === c.en.length;
  if(complete && !store.d.done[S.card]){
    store.d.done[S.card] = true; store.d.stars++; store.save();
  }
}

/* ---------- Game logic ---------- */
function startMode(k){
  if(MODES[k].kind === "say"){ S.sess = {k, kind:"say", list:shuffle(MODES[k].items), i:0, shown:false}; render(); return; }
  const qs = shuffle(MODES[k].q.map((q,i) => ({k, i, q, tries:0})));
  S.sess = {k, queue:qs, done:0, total:qs.length, stars:0, first:0, cur:null, opts:[], picked:null, logged:false};
  nextQ();
}
function nextQ(){
  const s = S.sess;
  s.cur = s.queue.shift() || null;
  if(s.cur){ s.opts = shuffle([s.cur.q.a, ...s.cur.q.w]); s.picked = null; }
  else if(!s.logged){
    // The game is finished: keep its score as the "latest", and as the "first" if it is the first one.
    s.logged = true;
    const L = store.d.log[s.k] = store.d.log[s.k] || {}, e = {f:s.first, t:s.total, d:today()};
    if(!L.first) L.first = e;
    L.last = e; L.n = (L.n || 0) + 1;
    store.save();
  }
  render();
}
function pick(o){
  const s = S.sess, c = s.cur, ok = o === c.q.a, d = store.d;
  s.picked = o;
  const m = d.m[s.k] = d.m[s.k] || {a:0,c:0};
  m.a++;
  // Per question: did the latest first attempt go right? (1 = yes, 0 = no). Basis of "x su 10" in the results.
  // Saved at once (not at the end of the game), so "to review" is always up to date.
  if(c.tries === 0){ (m.q = m.q || {})[c.i] = {ok: ok ? 1 : 0, d: today()}; }
  if(ok){
    m.c++;
    if(c.tries === 0){ s.stars++; s.first++; d.stars++; }
    s.done++;
  } else {
    c.tries++;
    s.queue.push(c); // comes back at the end; stars are never taken away
  }
  store.save();
  render();
}

function summaryText(){
  const d = store.d;
  const lines = ["English for Alice: risultati di " + person().name + ", " + new Date().toLocaleDateString("it-IT"), "", "⭐ Stelle: " + d.stars];
  TOPICS.forEach(tp => {
    lines.push("", tp.title);
    modesOf(tp).forEach(([k,m]) => {
      const sc = scoreOf(k);
      lines.push(m.emoji + " " + m.title + ": " + (sc.last === "-" ? "-" : (sc.first !== "-" ? "prima " + sc.first + ", ultima " + sc.last : "ultima " + sc.last)));
    });
  });
  const parts = TOPICS.map(tp => [tp, missedIn(tp)]).filter(([tp, l]) => l.length);
  lines.push("", "Da ripassare:");
  if(!parts.length) lines.push("- nessun errore");
  parts.forEach(([tp, list]) => {
    lines.push(tp.title);
    list.forEach(x => {
      const m = MODES[x.k], q = m && m.q[x.i];
      if(q) lines.push("- " + m.emoji + " " + (q.p.startsWith("Quale") ? "" : q.p + " → ") + q.a + " (" + missedNote(x) + ")");
    });
  });
  return lines.join("\n");
}

function sendPanel(){
  return `<p class="muted">${esc(S.sendNote)}</p>
    <textarea id="sendbox" rows="10">${esc(S.sendText)}</textarea>
    <div class="btns" style="justify-content:flex-start;flex-wrap:wrap">
      <button class="btn small" data-act="copy">📋 Copia</button>
      <button class="btn small" data-act="wa">💬 Apri WhatsApp</button>
    </div>`;
}

// Opens WhatsApp with the text ready. On phones it opens the app directly (no web page with a long link).
function openWhatsApp(){
  const t = encodeURIComponent(S.sendText);
  const web = "https://wa.me/?text=" + t;
  const mobile = /Android|iPhone|iPad|iPod/i.test((navigator && navigator.userAgent) || "");
  if(mobile){
    window.location.href = "whatsapp://send?text=" + t;
    // If the app does not open (not installed), fall back to the web version after a moment
    setTimeout(() => { if(!document.hidden) window.location.href = web; }, 1800);
  } else {
    window.open(web, "_blank", "noopener");
  }
}

function sendResults(){
  S.sendText = summaryText();
  S.sendNote = "Copia il testo oppure aprilo direttamente in WhatsApp.";
  render();
}

function copyResults(){
  let done = false;
  const ta = document.getElementById("sendbox");
  if(ta){
    try{ ta.focus(); ta.select(); ta.setSelectionRange(0, 99999); done = document.execCommand("copy"); }catch(err){}
  }
  if(done){
    S.sendNote = "✅ Testo copiato! Incollalo in un messaggio.";
  } else {
    try{ if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(S.sendText); done = true; } }catch(err){}
    S.sendNote = done ? "✅ Testo copiato! Incollalo in un messaggio."
                      : "Non riesco a copiare da sola: tocca il testo, seleziona tutto e copia.";
  }
}

/* ---------- Events ---------- */
document.addEventListener("change", e => {
  if(e.target.id !== "topicSel") return;
  S.topic = e.target.value || null; S.card = S.topic ? cardsIn()[0] : 0; S.sel = null; S.sess = null;
  if(S.view === "adult") S.view = S.back || "learn";   // choosing a topic leaves the results page
  render();
});

document.addEventListener("keydown", e => {
  if(e.target.id !== "nameIn") return;
  if(e.key === "Enter"){ e.preventDefault(); saveName(); render(); }
  else if(e.key === "Escape"){ S.nameEdit = null; render(); }
});

document.addEventListener("click", e => {
  const t = e.target.closest("[data-act]");
  if(!t) return;
  const a = t.dataset.act;
  if(a==="results"){ if(S.view === "adult") S.view = S.back || "learn"; else { S.back = S.view; S.view = "adult"; } S.sel = null; S.askReset = false; S.sendText = null; }
  else if(a==="tab"){ S.view = t.dataset.v; S.sel = null; S.askReset = false; S.sendText = null; }
  else if(a==="part"){ tapPart(t.dataset.l, +t.dataset.i); }
  else if(a==="hint"){ S.hint[S.card] = true; }
  else if(a==="prev"){ const L = cardsIn(); S.card = L[L.indexOf(S.card)-1]; S.sel = null; }
  else if(a==="next"){ const L = cardsIn(); S.card = L[L.indexOf(S.card)+1]; S.sel = null; }
  else if(a==="mode"){ startMode(t.dataset.k); return; }
  else if(a==="goplay"){ S.view = "play"; startMode(t.dataset.k); return; }
  else if(a==="say"){ speak(t.dataset.t); return; }
  else if(a==="sayshow"){ S.sess.shown = true; }
  else if(a==="saynext"){ S.sess.i++; S.sess.shown = false; }
  else if(a==="menu"){ S.sess = null; }
  else if(a==="pick"){ pick(t.dataset.o); return; }
  else if(a==="nextq"){ nextQ(); return; }
  else if(a==="send"){ sendResults(); return; }
  else if(a==="copy"){ copyResults(); }
  else if(a==="wa"){ openWhatsApp(); return; }
  else if(a==="reset"){
    if(S.askReset){ store.d = freshData(); store.save(); S.askReset = false; }
    else S.askReset = true;
  }
  else if(a==="who"){ if(t.dataset.id !== store.all.cur) switchTo(t.dataset.id); }
  else if(a==="addperson"){ S.nameEdit = "add"; }
  else if(a==="rename"){ S.nameEdit = "rename"; }
  else if(a==="namesave"){ saveName(); }
  else if(a==="namecancel"){ S.nameEdit = null; }
  else if(a==="delperson"){
    if(S.askDel){ deletePerson(); S.askDel = false; }
    else S.askDel = true;
  }
  render();
});

render();
