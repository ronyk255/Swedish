/* ═══════════ Svenska Academy — app engine ═══════════ */
(() => {
  "use strict";
  const M = window.SA_MODEL;
  const LESSONS = window.SA_LESSONS;
  const LEVELS = window.SA_LEVELS;
  const DIALOGUES = window.SA_DIALOGUES;
  const READINGS = window.SA_READINGS;

  // ───────── utils ─────────
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const todayKey = (d = new Date()) => d.toISOString().slice(0, 10);
  const norm = (s) => String(s).toLowerCase().replace(/[.,!?;:"“”'’()–\-]/g, " ").replace(/\s+/g, " ").trim();
  const deacc = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "");
  function judge(given, expected) {
    const g = norm(given); const list = (Array.isArray(expected) ? expected : [expected]).map(norm);
    if (!g) return "no";
    if (list.includes(g)) return "ok";
    if (list.some((e) => deacc(e) === deacc(g))) return "accent";
    return "no";
  }
  const spk = (text, cls = "") => text && text !== "–" ? `<button class="speak ${cls}" data-say="${esc(text)}" aria-label="Play audio" title="Listen">▶</button>` : "";
  const lvlBadge = (l) => `<span class="badge lvl">${esc(l === "L0" ? "START" : l)}</span>`;

  // ───────── store ─────────
  const KEY = "svenska-academy-v1";
  const defaults = () => ({ xp: 0, days: {}, lessons: {}, srs: {}, correct: 0, attempts: 0, theme: "bright", themeV: 2, rate: 1, goal: 60, seen: {} });
  let S;
  try { S = Object.assign(defaults(), JSON.parse(localStorage.getItem(KEY) || "{}")); } catch { S = defaults(); }
  if (S.themeV !== 2) { S.theme = "bright"; S.themeV = 2; } // one-time switch to the new bright look
  if (S.theme === "light") S.theme = "bright";
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };

  function addXP(n, msg) {
    if (!n) return;
    S.xp += n; const k = todayKey(); S.days[k] = (S.days[k] || 0) + n; save(); paintChips();
    if (msg) toast(`+${n} XP · ${msg}`);
  }
  function record(ok) { S.attempts++; if (ok) S.correct++; addXP(ok ? 5 : 1); }
  function streak() {
    let n = 0; const d = new Date();
    if (!S.days[todayKey(d)]) d.setDate(d.getDate() - 1);
    while (S.days[todayKey(d)]) { n++; d.setDate(d.getDate() - 1); }
    return n;
  }
  const LEVEL_XP = [0, 300, 900, 2000, 4000, 7000, 11000];
  const LEVEL_NAMES = ["Nybörjare", "Upptäckare", "Pratare", "Berättare", "Kännare", "Mästare", "Legend"];
  function rank() {
    let i = 0; while (i < LEVEL_XP.length - 1 && S.xp >= LEVEL_XP[i + 1]) i++;
    const next = LEVEL_XP[i + 1] ?? S.xp; const prev = LEVEL_XP[i];
    return { i, name: LEVEL_NAMES[i], pct: next > prev ? Math.min(100, ((S.xp - prev) / (next - prev)) * 100) : 100, next };
  }

  // ───────── audio ─────────
  const audio = new Audio(); let voice = null; let playingBtn = null;
  const pickVoice = () => { try { voice = speechSynthesis.getVoices().find((v) => /^sv/i.test(v.lang)) || null; } catch {} };
  if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
  const srcFor = (t) => { const k = String(t).trim(); return (window.SA_AUDIO || {})[k] || (window.GENERATED_SWEDISH_AUDIO || {})[k] || null; };
  function stopAudio() { audio.pause(); try { speechSynthesis.cancel(); } catch {} if (playingBtn) playingBtn.classList.remove("playing"); playingBtn = null; }
  function say(text, btn) {
    stopAudio();
    if (btn) { playingBtn = btn; btn.classList.add("playing"); }
    return new Promise((resolve) => {
      const done = () => { if (btn) btn.classList.remove("playing"); resolve(); };
      const tts = () => {
        if (!("speechSynthesis" in window)) return done();
        const u = new SpeechSynthesisUtterance(text); u.lang = "sv-SE"; u.rate = 0.9 * S.rate; if (voice) u.voice = voice;
        u.onend = done; u.onerror = done; speechSynthesis.speak(u);
      };
      const src = srcFor(text);
      if (src) {
        audio.src = src; audio.playbackRate = S.rate; audio.onended = done; audio.onerror = () => tts();
        audio.play().catch(() => tts());
      } else tts();
    });
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-say]");
    if (b) { e.preventDefault(); e.stopPropagation(); say(b.dataset.say, b.classList.contains("speak") ? b : null); }
  });

  // ───────── toast ─────────
  let toastT;
  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1800); }

  // ───────── chrome ─────────
  function paintChips() {
    $("#chipStreak").innerHTML = `🔥 <b>${streak()}</b> d`;
    $("#chipXP").innerHTML = `⚡ <b>${S.xp}</b> XP`;
    const due = dueCount(); const el = $("#navDue"); if (el) { el.textContent = due; el.style.display = due ? "" : "none"; }
  }
  function applyTheme() { document.documentElement.dataset.theme = S.theme; $("#themeBtn").textContent = S.theme === "dark" ? "☀" : "☾"; $("#themeBtn").title = S.theme === "dark" ? "Switch to bright theme" : "Switch to dark theme"; }

  // ───────── decks & SRS ─────────
  const allSmall = () => Object.values(M.classes).flat();
  const DECKS = {
    verbs: { name: "Verbs", items: () => M.verbs.map((v) => ({ id: v.id, sv: "att " + v.full, en: v.en, extra: `${v.pres} · ${v.past} · ${v.sup}`, enx: `${v.enF.pres} · ${v.enF.past} · ${v.enF.sup}`, ex: v.ex[0] })) },
    nouns: { name: "Nouns", items: () => M.nouns.map((n) => ({ id: n.id, sv: n.indef, en: n.en, extra: [n.def, n.pl, n.defPl].filter((x) => x !== "–").join(" · "), enx: n.enLine, ex: [n.exSv, n.exEn] })) },
    adjectives: { name: "Adjectives", items: () => M.adjectives.map((a) => ({ id: a.id, sv: a.base, en: a.en, extra: a.formsLine, enx: a.enLine, ex: [a.exSv, a.exEn] })) },
    small: { name: "Small words", items: () => allSmall().map((w) => ({ id: w.id, sv: w.sv, en: w.en, extra: w.cls + (w.note ? " · " + w.note : ""), ex: [w.exSv, w.exEn] })) },
    phrases: { name: "Phrases", items: () => M.phrases.map((p) => ({ id: p.id, sv: p.sv, en: p.en, extra: p.cat })) },
    sentences: { name: "Tense sentences", items: () => M.sentences.filter((s) => s.tense).map((s) => ({ id: s.id, sv: s.sv, en: s.en, extra: M.TENSE_LABEL[s.tense] })) }
  };
  const deckCache = {};
  const deck = (k) => (deckCache[k] ||= DECKS[k].items());
  const allDeckItems = () => Object.keys(DECKS).flatMap((k) => deck(k));
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32];
  function dueCount() { const now = Date.now(); return Object.values(S.srs).filter((c) => c.due <= now).length; }
  function grade(id, g) {
    const c = S.srs[id] || { b: 0, due: 0 };
    if (g === 0) c.b = 0; else if (g === 1) c.b = Math.max(1, c.b); else if (g === 2) c.b = Math.min(6, c.b + 1); else c.b = Math.min(6, c.b + 2);
    const days = g === 0 ? 0.0007 : g === 1 ? 0.5 : INTERVALS[c.b];
    c.due = Date.now() + days * 864e5; S.srs[id] = c; save();
  }

  // ───────── routing ─────────
  const view = () => $("#view");
  const routes = {};
  let navState = {};
  function go(h) { location.hash = h; }
  function route() {
    stopAudio(); clearInterval(window.__blitz); keyHandler = null;
    const raw = location.hash.replace(/^#\/?/, "");
    const [path, qs] = raw.split("?");
    const [name, ...args] = path.split("/").map(decodeURIComponent);
    navState.q = new URLSearchParams(qs || "");
    const r = routes[name] ? name : "home";
    const el = view(); el.innerHTML = ""; el.className = "fadeIn"; void el.offsetWidth;
    routes[r](el, ...args);
    $$(".navLink, .tabbar a").forEach((a) => a.classList.toggle("active", a.dataset.route === r));
    $(".side").classList.remove("open");
    window.scrollTo({ top: 0 });
    document.title = (routeTitles[r] || "Svenska Academy") + " · Svenska Academy";
  }
  const routeTitles = { home: "Home", path: "Learning path", lesson: "Lesson", verbs: "Verb Lab", verb: "Verb", words: "Word Bank", tables: "Practice tables", practice: "Practice Arena", phrases: "Phrasebook", dialogues: "Dialogues", read: "Reading", progress: "Progress" };
  window.addEventListener("hashchange", route);

  // ═════════════ HOME ═════════════
  function nextLesson() { return LESSONS.find((l) => !S.lessons[l.id]) || LESSONS[LESSONS.length - 1]; }
  routes.home = (el) => {
    const r = rank(); const today = S.days[todayKey()] || 0; const goalPct = Math.min(100, Math.round((today / S.goal) * 100));
    const nl = nextLesson(); const due = dueCount(); const done = Object.keys(S.lessons).length;
    const words = M.nouns.length + M.adjectives.length + allSmall().length + M.verbs.length;
    const seed = Math.floor(Date.now() / 864e5);
    const wv = M.verbs[seed % M.verbs.length]; const wn = M.nouns[(seed * 7) % M.nouns.length];
    el.innerHTML = `
      <section class="hero">
        <div class="panel glow">
          <p class="eyebrow">Svenska Academy · lär dig svenska</p>
          <h1>Hej! Learn Swedish <span class="grad">from zero to fluent.</span></h1>
          <p class="lead">An ordered path of ${LESSONS.length} lessons from your first "hej" to C1 style, plus ${M.verbs.length} verbs in every tense, ${words}+ words with audio, and ${M.sentences.length}+ example sentences. Every Swedish line can be played aloud.</p>
          <div class="row" style="margin-top:16px">
            <a class="btn primary" href="#/lesson/${nl.id}">▶ ${S.lessons[nl.id] ? "Review" : "Continue"}: ${esc(nl.title)}</a>
            <a class="btn" href="#/practice/flash">🧠 Review ${due ? `<span class="badge">${due} due</span>` : "cards"}</a>
            <a class="btn ghost" href="#/path">🗺 Full path</a>
          </div>
          <a class="ttPromo" href="#/tables/tenses"><span class="ti">📋</span><span><b>New: Practice tables</b><small>${M.verbs.length * 4} tense sentences, ${M.nouns.length} nouns, ${M.adjectives.length} adjectives, ${allSmall().length} small words and ${M.phrases.length} phrases. Swedish on top, English underneath, audio on every cell.</small></span><span class="go">→</span></a>
        </div>
        <div class="panel ringWrap">
          <div class="ring" style="--p:${goalPct}"><div><b>${today}</b><small>/ ${S.goal} XP TODAY</small></div></div>
          <div><b>${esc(r.name)}</b> <span class="muted mono" style="font-size:.8rem">· rank ${r.i + 1}</span></div>
          <div class="progressBar" style="width:180px;margin:0"><i style="width:${r.pct}%"></i></div>
          <small class="muted mono">${S.xp} / ${r.next} XP to next rank</small>
        </div>
      </section>
      <section class="section stats">
        <div class="stat"><span>Streak</span><b>🔥 ${streak()}</b></div>
        <div class="stat"><span>Lessons done</span><b>${done}<small class="muted">/${LESSONS.length}</small></b></div>
        <div class="stat"><span>Cards learning</span><b>${Object.keys(S.srs).length}</b></div>
        <div class="stat"><span>Accuracy</span><b>${S.attempts ? Math.round((S.correct / S.attempts) * 100) : 0}%</b></div>
      </section>
      <section class="section">
        <div class="sectionHead"><div><p class="eyebrow">Your route</p><h2>Level map</h2></div><a class="btn small" href="#/path">Open path →</a></div>
        <div class="grid g3">${LEVELS.map((L) => { const ls = LESSONS.filter((l) => l.level === L.id); const d = ls.filter((l) => S.lessons[l.id]).length; return `
          <a class="tile" href="#/path?level=${L.id}"><div class="row"><b style="font-size:1.5rem">${esc(L.name)}</b><span class="badge">${esc(L.tag)}</span><span class="spacer"></span><span class="mono muted">${d}/${ls.length}</span></div>
          <p>${esc(L.desc)}</p><div class="progressBar" style="margin:4px 0 0"><i style="width:${(d / ls.length) * 100}%"></i></div></a>`; }).join("")}</div>
      </section>
      <section class="section">
        <div class="sectionHead"><div><p class="eyebrow">Tools</p><h2>Train every skill</h2></div></div>
        <div class="grid g4">
          ${[["#/tables/tenses", "📋", "Practice tables", `${M.verbs.length * 4} tense sentences with English under each, plus audio`], ["#/tables/nouns", "📦", "Noun tables", `${M.nouns.length} nouns in all 4 forms, English below`],
             ["#/verbs", "⚡", "Verb Lab", `${M.verbs.length} verbs, 8 tenses each, time-machine slider`], ["#/practice/flash", "🧠", "Smart flashcards", "Spaced repetition that remembers what you forget"],
             ["#/practice/tense", "⏳", "Tense trainer", "Fill the right past / present / perfect form"], ["#/practice/builder", "🧩", "Sentence builder", "Master V2 word order by dragging tiles"],
             ["#/practice/dictation", "🎧", "Dictation", "Hear a sentence, type it, get word-level feedback"], ["#/practice/speak", "🎙", "Speaking coach", "Speech recognition scores your pronunciation"],
             ["#/words", "📚", "Word Bank", `${words}+ words in every word class`], ["#/phrases", "💬", "Phrasebook", `${M.phrases.length} real-life phrases + idioms`],
             ["#/dialogues", "🎭", "Dialogues", "Role-play conversations from A1 to B2"], ["#/read", "📖", "Reading room", "Graded texts with comprehension checks"],
             ["#/practice/blitz", "⏱", "60-second blitz", "Rapid-fire vocabulary for bonus XP"], ["#/progress", "📊", "Progress", "Heatmap, SRS boxes, settings"]]
            .map(([h, i, t, d]) => `<a class="tile" href="${h}"><span class="ti">${i}</span><h3>${t}</h3><p>${d}</p></a>`).join("")}
        </div>
      </section>
      <section class="section grid g2">
        <div class="panel"><p class="eyebrow">Verb of the day</p>
          <div class="wod"><div class="row"><span class="big">att ${esc(wv.full)}</span>${spk("att " + wv.full)}</div><span class="muted">${esc(wv.en)} · ${esc(M.GROUP_NAMES[wv.g])}</span>
          <div class="mono muted" style="font-size:.85rem">${esc(wv.pres)} · ${esc(wv.past)} · har ${esc(wv.sup)}</div><div class="enSub">${esc(wv.enF.pres)} · ${esc(wv.enF.past)} · ${esc(wv.enF.sup)}</div>
          <div class="list" style="margin-top:8px">${wv.ex.map(([sv, en], t) => sentRow(sv, en, M.TENSES[t])).join("")}</div>
          <a class="btn small" style="justify-self:start;margin-top:6px" href="#/verb/${encodeURIComponent(wv.key)}">Open in Verb Lab →</a></div></div>
        <div class="panel"><p class="eyebrow">Word of the day</p>
          <div class="wod"><div class="row"><span class="badge ${wn.gender}">${esc(wn.gender)}</span><span class="big">${esc(wn.word)}</span>${spk(wn.indef)}</div><span class="muted">${esc(wn.en)} · ${esc(wn.topic)}</span>
          <div class="mono muted" style="font-size:.85rem">${esc(wn.formsLine)}</div><div class="enSub">${esc(wn.enLine)}</div>
          <div class="list" style="margin-top:8px">${sentRow(wn.exSv, wn.exEn)}</div>
          <p class="muted" style="margin-top:12px;font-size:.9rem">Want your older tools (alphabet grid, intro builder, PDF map, question bank)? They're still in the <a href="classic.html">classic hub</a>.</p></div></div>
      </section>`;
  };

  function sentRow(sv, en, tense, hide) {
    return `<div class="sent ${hide ? "hideEn" : ""}">${tense ? `<span class="tenseTag t-${tense}">${tense}</span>` : `<span></span>`}<div><div class="sv">${esc(sv)}</div><div class="en">${esc(en)}</div></div>${spk(sv)}</div>`;
  }

  // ═════════════ PATH ═════════════
  routes.path = (el) => {
    const nl = nextLesson(); const focus = navState.q.get("level");
    let n = 0;
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Curriculum</p><h1>Learning path</h1><p class="muted">Work top to bottom. Each lesson has rules, tables, audio examples and a self-check. Everything is unlocked, so jump wherever you like.</p></div>
      <a class="btn primary" href="#/lesson/${nl.id}">▶ Next: ${esc(nl.title)}</a></div>
      <div class="levels">${LEVELS.map((L) => { const ls = LESSONS.filter((l) => l.level === L.id); const d = ls.filter((l) => S.lessons[l.id]).length; return `
        <section class="panel levelBlock" id="lvl-${L.id}">
          <div class="levelHead"><div class="lv grad">${esc(L.name)}</div><div class="eyebrow" style="margin-top:6px">${esc(L.tag)}</div><p class="muted" style="font-size:.9rem">${esc(L.desc)}</p>
          <div class="bar"><i style="width:${(d / ls.length) * 100}%"></i></div><small class="mono muted">${d}/${ls.length} complete</small></div>
          <div class="lessonList">${ls.map((l) => { n++; const st = S.lessons[l.id] ? "done" : l.id === nl.id ? "next" : ""; return `
            <a class="lessonCard ${st}" href="#/lesson/${l.id}"><span class="num">${st === "done" ? "✓" : String(n).padStart(2, "0")}</span><div><b>${esc(l.title)}</b><small>${esc(l.sub)}</small></div></a>`; }).join("")}</div>
        </section>`; }).join("")}</div>`;
    if (focus) setTimeout(() => $("#lvl-" + focus)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  };

  // ═════════════ LESSON ═════════════
  const TOOL_LINKS = {
    alphabet: ["classic.html#alphabet", "🔤 Alphabet grid (classic)"], listen: ["#/practice/dictation", "🎧 Dictation"], phrases: ["#/phrases", "💬 Phrasebook"],
    numbers: ["#/words/Numbers", "🔢 Numbers"], gender: ["#/practice/gender", "⚖ en/ett drill"], verbs: ["#/verbs", "⚡ Verb Lab"], conj: ["#/practice/conj", "🔁 Conjugation drill"],
    builder: ["#/practice/builder", "🧩 Sentence builder"], agree: ["#/practice/agree", "🎨 Adjective agreement"], flash: ["#/practice/flash", "🧠 Flashcards"],
    tense: ["#/practice/tense", "⏳ Tense trainer"], read: ["#/read", "📖 Reading room"]
  };
  const NO_AUDIO_COL = /english|meaning|literal|rule|group|nuance|type|^time$|person|sound|tense|^form$|spelling|parts|structure/i;
  routes.lesson = (el, id) => {
    const i = LESSONS.findIndex((l) => l.id === id); const l = LESSONS[i < 0 ? 0 : i];
    const prev = LESSONS[i - 1], next = LESSONS[i + 1]; const done = !!S.lessons[l.id];
    const speakCols = l.table ? l.table.cols.map((c) => !NO_AUDIO_COL.test(c)) : [];
    const tableEn = (window.SA_TABLE_EN || {})[l.id] || [];
    const tools = (l.tools || []).map((t) => { const [k, arg] = t.split(":"); if (k === "words") return [`#/words/${encodeURIComponent(arg)}`, `📚 Word Bank: ${arg}`]; return TOOL_LINKS[k]; }).filter(Boolean);
    el.innerHTML = `
      <div class="panel glow lessonHero">
        <div><p class="eyebrow">Lesson ${i + 1} of ${LESSONS.length} · ${l.level === "L0" ? "Start" : l.level}</p><h1>${esc(l.title)}</h1><p class="muted" style="font-size:1.05rem;margin-top:6px">${esc(l.sub)}</p></div>
        <div class="row">${done ? `<span class="badge done">✓ completed</span>` : ""}<button class="btn ${done ? "" : "primary"}" id="markDone">${done ? "Mark as not done" : "✓ Mark complete"}</button></div>
      </div>
      <section class="section panel"><p style="font-size:1.08rem">${esc(l.intro)}</p></section>
      <section class="section"><div class="sectionHead"><div><p class="eyebrow">Rules</p><h2>How it works</h2></div></div><ol class="rules">${l.rules.map((r) => `<li><div>${r}</div></li>`).join("")}</ol></section>
      ${l.table ? `<section class="section"><div class="sectionHead"><div><p class="eyebrow">Reference</p><h2>Table</h2></div><span class="muted" style="font-size:.85rem">Tap a Swedish cell to hear it</span></div>
        <div class="tableWrap"><table class="data"><thead><tr>${l.table.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>
        ${l.table.rows.map((r, ri) => `<tr${tableEn[ri] ? ` class="hasEn"` : ""}>${r.map((c, ci) => speakCols[ci] && c !== "–" ? `<td class="say" data-say="${esc(c.replace(/^'|'$/g, ""))}">${esc(c)}</td>` : `<td>${esc(c)}</td>`).join("")}</tr>${tableEn[ri] ? `<tr class="enRow"><td colspan="${r.length}"><span class="enTag">EN</span>${esc(tableEn[ri])}</td></tr>` : ""}`).join("")}</tbody></table></div></section>` : ""}
      <section class="section"><div class="sectionHead"><div><p class="eyebrow">In context</p><h2>Examples</h2></div><button class="btn small" id="hideEn">🙈 Hide English</button></div>
        <div class="list" id="exList">${l.examples.map(([sv, en]) => sentRow(sv, en)).join("")}</div></section>
      <section class="section callouts">
        <div class="callout tip"><h4>💡 Pro tip</h4><p>${esc(l.tip)}</p></div>
        <div class="callout warn"><h4>⚠ Common mistake</h4><p>${esc(l.mistake)}</p></div>
      </section>
      <section class="section"><div class="sectionHead"><div><p class="eyebrow">Self-check</p><h2>Quick quiz</h2></div><span class="mono muted" id="qScore"></span></div>
        <div class="grid" id="quiz">${l.quiz.map((q, qi) => `<div class="q" data-qi="${qi}"><b>${qi + 1}. ${esc(q[0])}</b><div class="opts">${q[1].map((o, oi) => `<button class="opt" data-oi="${oi}">${esc(o)}</button>`).join("")}</div><div class="explain" hidden>${esc(q[3])}</div></div>`).join("")}</div></section>
      ${tools.length ? `<section class="section panel"><p class="eyebrow">Practise this lesson</p><div class="row">${tools.map(([h, t]) => `<a class="btn" href="${h}">${t}</a>`).join("")}</div></section>` : ""}
      <section class="section row">${prev ? `<a class="btn" href="#/lesson/${prev.id}">← ${esc(prev.title)}</a>` : ""}<span class="spacer"></span>${next ? `<a class="btn primary" href="#/lesson/${next.id}">${esc(next.title)} →</a>` : ""}</section>`;
    S.lastLesson = l.id; save();
    $("#markDone").onclick = () => { if (S.lessons[l.id]) delete S.lessons[l.id]; else { S.lessons[l.id] = Date.now(); addXP(40, "lesson complete"); } save(); route(); };
    $("#hideEn").onclick = (e) => { const on = !$("#exList .sent").classList.contains("hideEn"); $$("#exList .sent").forEach((s) => s.classList.toggle("hideEn", on)); e.target.textContent = on ? "👁 Show English" : "🙈 Hide English"; };
    $("#exList").addEventListener("click", (e) => { const en = e.target.closest(".en"); if (en) en.closest(".sent").classList.remove("hideEn"); });
    let answered = 0, right = 0;
    $("#quiz").addEventListener("click", (e) => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return;
      const box = b.closest(".q"); const q = l.quiz[+box.dataset.qi]; const ok = +b.dataset.oi === q[2];
      $$(".opt", box).forEach((o) => { o.disabled = true; if (+o.dataset.oi === q[2]) o.classList.add("right"); });
      if (!ok) b.classList.add("wrong"); $(".explain", box).hidden = false;
      answered++; if (ok) right++; record(ok);
      $("#qScore").textContent = `${right}/${answered}`;
      if (answered === l.quiz.length && right >= Math.ceil(l.quiz.length * 0.66) && !S.lessons[l.id]) {
        S.lessons[l.id] = Date.now(); save(); addXP(40, "lesson mastered!");
        $("#markDone").textContent = "Mark as not done"; $("#markDone").classList.remove("primary");
      }
    });
  };

  // ═════════════ VERB LAB ═════════════
  const vf = { q: "", g: "all", l: "all" };
  routes.verbs = (el) => {
    const groups = ["all", "1", "2a", "2b", "3", "4", "dep", "mod"]; const lv = ["all", "A1", "A2", "B1", "B2"];
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Verb Lab</p><h1>${M.verbs.length} verbs · <span class="grad">every tense</span></h1>
        <p class="muted">Each verb has its four principal forms, eight auto-conjugated tenses, an imperative, and real example sentences in present, past, perfect and future, all with audio.</p></div>
        <div class="row"><a class="btn primary" href="#/practice/tense">⏳ Tense trainer</a><a class="btn" href="#/practice/conj">🔁 Conjugation drill</a></div></div>
      <div class="panel" style="margin-bottom:14px"><div class="grid g4" style="grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">
        ${[["Group 1", "-ar · -ade · -at", "prata – pratar – pratade – pratat"], ["Group 2a", "-er · -de · -t", "stänga – stänger – stängde – stängt"], ["Group 2b", "-er · -te · -t", "köpa – köper – köpte – köpt"], ["Group 3", "-r · -dde · -tt", "bo – bor – bodde – bott"], ["Group 4", "vowel change", "skriva – skriver – skrev – skrivit"]]
          .map(([a, b, c]) => `<div data-say="${esc(c)}" style="cursor:pointer"><b>${a}</b> <span class="mono muted" style="font-size:.75rem">${b}</span><div class="muted" style="font-size:.85rem">${c}</div></div>`).join("")}</div></div>
      <div class="filters"><input class="input" id="vq" placeholder="Search verb or meaning…" value="${esc(vf.q)}">
        <div class="seg" id="vg">${groups.map((g) => `<button data-v="${g}" class="${vf.g === g ? "on" : ""}">${g === "all" ? "All groups" : g === "dep" ? "s-verbs" : g === "mod" ? "modal" : "Gr " + g}</button>`).join("")}</div>
        <div class="seg" id="vl">${lv.map((g) => `<button data-v="${g}" class="${vf.l === g ? "on" : ""}">${g === "all" ? "All levels" : g}</button>`).join("")}</div></div>
      <div class="grid g4" id="vgrid"></div>`;
    const paint = () => {
      const q = norm(vf.q);
      const list = M.verbs.filter((v) => (vf.g === "all" || v.g === vf.g) && (vf.l === "all" || v.lvl === vf.l) && (!q || norm(v.full + " " + v.en + " " + v.pres + " " + v.past + " " + v.sup).includes(q)));
      $("#vgrid").innerHTML = list.map((v) => `<a class="vcard" href="#/verb/${encodeURIComponent(v.key)}"><div class="row"><span class="inf">att ${esc(v.full)}</span><span class="spacer"></span>${spk("att " + v.full, "sm")}</div>
        <span class="muted">${esc(v.en)}</span><span class="forms">${esc(v.pres)} · ${esc(v.past)} · ${esc(v.sup)}</span><div class="row"><span class="badge g">${esc(v.g)}</span>${lvlBadge(v.lvl)}${S.seen[v.id] ? `<span class="badge done">seen</span>` : ""}</div></a>`).join("") || `<p class="muted">No verbs match.</p>`;
    };
    $("#vq").oninput = (e) => { vf.q = e.target.value; paint(); };
    $("#vg").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; vf.g = b.dataset.v; $$("#vg button").forEach((x) => x.classList.toggle("on", x === b)); paint(); };
    $("#vl").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; vf.l = b.dataset.v; $$("#vl button").forEach((x) => x.classList.toggle("on", x === b)); paint(); };
    paint();
  };

  routes.verb = (el, key) => {
    const i = M.verbs.findIndex((v) => v.key === key); const v = M.verbs[i < 0 ? 0 : i];
    const prev = M.verbs[(i - 1 + M.verbs.length) % M.verbs.length], next = M.verbs[(i + 1) % M.verbs.length];
    if (!S.seen[v.id]) { S.seen[v.id] = 1; save(); }
    const order = [1, 2, 0, 3]; // past, perfect, present, future
    const names = ["Past", "Perfect", "Present", "Future"];
    el.innerHTML = `
      <div class="row" style="margin-bottom:12px"><a class="btn small ghost" href="#/verbs">← Verb Lab</a><span class="spacer"></span><a class="btn small" href="#/verb/${encodeURIComponent(prev.key)}">← ${esc(prev.full)}</a><a class="btn small" href="#/verb/${encodeURIComponent(next.key)}">${esc(next.full)} →</a></div>
      <div class="panel glow"><div class="row"><div><p class="eyebrow">${esc(M.GROUP_NAMES[v.g])} · ${esc(v.lvl)}</p><div class="row"><h1>att ${esc(v.full)}</h1>${spk("att " + v.full)}</div><p class="muted" style="font-size:1.1rem;margin-top:6px">to ${esc(v.en)}</p></div><span class="spacer"></span>
        <a class="btn primary" href="#/practice/conj/${encodeURIComponent(v.key)}">🔁 Drill this verb</a></div>
        <div class="formsBig" style="margin-top:16px">${[["Infinitiv", "att " + v.full, v.enF.inf], ["Presens", v.pres, v.enF.pres], ["Preteritum", v.past, v.enF.past], ["Supinum", "har " + v.sup, v.enF.sup]].map(([a, b, c]) => `<div><span>${a}</span><b class="row" style="gap:8px">${esc(b)} ${spk(b, "sm")}</b><small class="enSub">${esc(c)}</small></div>`).join("")}</div>
        <div class="row" style="margin-top:12px">${spk(v.formsLine)}<span class="muted">Play all four forms</span></div></div>
      <section class="section grid g2">
        <div class="panel"><div class="sectionHead"><div><p class="eyebrow">Conjugation</p><h2>All tenses</h2></div><div class="seg" id="subj">${["jag", "du", "han", "hon", "vi", "ni", "de"].map((s, k) => `<button data-s="${s}" class="${k ? "" : "on"}">${s}</button>`).join("")}</div></div>
          <div class="timeline" id="tl"></div></div>
        <div class="panel machine"><p class="eyebrow">Tense time machine</p><h2>Slide through time</h2><p class="muted">Move from past to future and watch the verb change.</p>
          <input type="range" min="0" max="3" step="1" value="2" id="tm"><div class="row mono muted" style="justify-content:space-between;font-size:.72rem">${names.map((n) => `<span>${n.toUpperCase()}</span>`).join("")}</div>
          <div class="machineOut" id="tmOut"></div></div>
      </section>
      <section class="section"><div class="sectionHead"><div><p class="eyebrow">Real sentences</p><h2>Examples in four tenses</h2></div><button class="btn small" id="vHide">🙈 Hide English</button></div>
        <div class="list" id="vEx">${v.ex.map(([sv, en], t) => sentRow(sv, en, M.TENSES[t])).join("")}</div></section>`;
    const paintTL = (s) => { const en = M.conjugateEn(v, s); $("#tl").innerHTML = M.conjugate(v, s).map(([lab, , form], k) => `<div class="tl"><span class="lab">${lab}</span><span class="form">${esc(form)}<small class="enSub">${esc(en[k])}</small></span>${spk(form, "sm")}</div>`).join(""); };
    paintTL("jag");
    $("#subj").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; $$("#subj button").forEach((x) => x.classList.toggle("on", x === b)); paintTL(b.dataset.s); };
    const paintTM = () => { const t = order[+$("#tm").value]; const [sv, en] = v.ex[t]; $("#tmOut").innerHTML = `<span class="tenseTag t-${M.TENSES[t]}" style="justify-self:start">${M.TENSE_LABEL[M.TENSES[t]]}</span><div class="row"><span class="sv">${esc(sv)}</span>${spk(sv)}</div><span class="muted">${esc(en)}</span>`; };
    $("#tm").oninput = () => { paintTM(); const t = order[+$("#tm").value]; say(v.ex[t][0]); }; paintTM();
    $("#vHide").onclick = (e) => { const on = !$("#vEx .sent").classList.contains("hideEn"); $$("#vEx .sent").forEach((s) => s.classList.toggle("hideEn", on)); e.target.textContent = on ? "👁 Show English" : "🙈 Hide English"; };
    $("#vEx").addEventListener("click", (e) => { const en = e.target.closest(".en"); if (en) en.closest(".sent").classList.remove("hideEn"); });
  };

  // ═════════════ WORD BANK ═════════════
  const WORD_TABS = ["Nouns", "Adjectives", ...Object.keys(M.classes)];
  const wf = { q: "", topic: "All", lvl: "all", limit: 60 };
  routes.words = (el, tab = "Nouns") => {
    if (!WORD_TABS.includes(tab)) tab = "Nouns";
    if (navState.q.get("q")) wf.q = navState.q.get("q");
    const topics = ["All", ...new Set(M.nouns.map((n) => n.topic))];
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Word Bank</p><h1>Every type of word</h1><p class="muted">Nouns with all four forms (colour-coded <span class="badge en">en</span> / <span class="badge ett">ett</span>), adjectives with comparison, and every small word class. Each has an example sentence with audio.</p></div>
        <div class="row"><a class="btn primary" href="#/practice/flash">🧠 Practise with flashcards</a></div></div>
      <div class="seg" id="wtabs" style="margin-bottom:12px">${WORD_TABS.map((t) => `<button data-t="${esc(t)}" class="${t === tab ? "on" : ""}">${esc(t)} <span class="muted mono" style="font-size:.7rem">${t === "Nouns" ? M.nouns.length : t === "Adjectives" ? M.adjectives.length : M.classes[t].length}</span></button>`).join("")}<button data-t="__verbs">Verbs → Lab</button></div>
      <div class="filters"><input class="input" id="wq" placeholder="Search Swedish or English…" value="${esc(wf.q)}">
        ${tab === "Nouns" ? `<select class="input" id="wtopic" style="max-width:220px">${topics.map((t) => `<option ${t === wf.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
        <div class="seg" id="wl">${["all", "A1", "A2", "B1", "B2", "C1"].map((g) => `<button data-v="${g}" class="${wf.lvl === g ? "on" : ""}">${g === "all" ? "All" : g}</button>`).join("")}</div>
        <span class="mono muted" id="wcount"></span></div>
      <div class="grid g3" id="wgrid"></div><div class="pager"><button class="btn" id="wmore" hidden>Show more</button></div>`;
    const paint = () => {
      const q = norm(wf.q);
      let list; let card;
      if (tab === "Nouns") {
        list = M.nouns.filter((n) => (wf.topic === "All" || n.topic === wf.topic) && (wf.lvl === "all" || n.lvl === wf.lvl) && (!q || norm(n.formsLine + " " + n.en).includes(q)));
        card = (n) => `<div class="wcard ${n.gender}"><div class="w"><span class="badge ${n.gender}">${esc(n.gender)}</span>${esc(n.word)}<span class="spacer"></span>${spk(n.formsLine, "sm")}</div><span class="muted">${esc(n.en)}</span>
          <span class="forms">${esc([n.def, n.pl, n.defPl].join(" · "))}</span><span class="enSub">${esc(n.enLine)}</span><div class="ex" data-say="${esc(n.exSv)}">${esc(n.exSv)}<i>${esc(n.exEn)}</i></div><div class="row">${lvlBadge(n.lvl)}<span class="badge">${esc(n.topic)}</span></div></div>`;
      } else if (tab === "Adjectives") {
        list = M.adjectives.filter((a) => (wf.lvl === "all" || a.lvl === wf.lvl) && (!q || norm(a.formsLine + " " + a.en).includes(q)));
        card = (a) => `<div class="wcard"><div class="w">${esc(a.base)}<span class="spacer"></span>${spk(a.formsLine, "sm")}</div><span class="muted">${esc(a.en)}</span>
          <span class="forms">ett: ${esc(a.ett)} · pl/def: ${esc(a.plRaw)}</span><span class="forms">${a.cmp !== "–" ? `→ ${esc(a.cmp)} → ${esc(a.sup)}` : "no comparison"}</span><span class="enSub">${esc(a.enLine)}</span>
          <div class="ex" data-say="${esc(a.exSv)}">${esc(a.exSv)}<i>${esc(a.exEn)}</i></div><div class="row">${lvlBadge(a.lvl)}</div></div>`;
      } else {
        list = M.classes[tab].filter((w) => (wf.lvl === "all" || w.lvl === wf.lvl) && (!q || norm(w.sv + " " + w.en).includes(q)));
        card = (w) => `<div class="wcard"><div class="w">${esc(w.sv)}<span class="spacer"></span>${spk(w.sv.replace(/ \/ /g, ", "), "sm")}</div><span class="muted">${esc(w.en)}</span>
          <div class="ex" data-say="${esc(w.exSv)}">${esc(w.exSv)}<i>${esc(w.exEn)}</i></div><div class="row">${lvlBadge(w.lvl)}${w.note ? `<span class="badge">${esc(w.note)}</span>` : ""}</div></div>`;
      }
      $("#wcount").textContent = `${list.length} words`;
      $("#wgrid").innerHTML = list.slice(0, wf.limit).map(card).join("") || `<p class="muted">Nothing found.</p>`;
      $("#wmore").hidden = list.length <= wf.limit;
    };
    $("#wtabs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.t === "__verbs") return go("#/verbs"); wf.limit = 60; go("#/words/" + encodeURIComponent(b.dataset.t)); };
    $("#wq").oninput = (e) => { wf.q = e.target.value; wf.limit = 60; paint(); };
    if ($("#wtopic")) $("#wtopic").onchange = (e) => { wf.topic = e.target.value; paint(); };
    $("#wl").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; wf.lvl = b.dataset.v; $$("#wl button").forEach((x) => x.classList.toggle("on", x === b)); paint(); };
    $("#wmore").onclick = () => { wf.limit += 60; paint(); };
    paint();
  };

  // ═════════════ PRACTICE TABLES ═════════════
  // Long tables of Swedish with the English directly underneath every cell, plus audio for every cell, row and column.
  const TT = { q: "", g: "all", l: "all", mode: "both", limit: 40, subj: "jag", topic: "All", cls: "All", cat: "All" };
  const TT_TABS = [
    ["tenses", "⏳", "Tense sentences", "Every verb in a present, past, perfect and future sentence"],
    ["forms", "⚡", "Verb forms", "Conjugation table: I talk, I talked, I have talked…"],
    ["nouns", "📦", "Nouns", "a car · the car · cars · the cars"],
    ["adjectives", "🎨", "Adjectives", "big · bigger · the biggest"],
    ["small", "🔗", "Small words", "Pronouns, prepositions, adverbs, question words…"],
    ["phrases", "💬", "Phrases", "Real-life sentences by situation"]
  ];
  const ttCell = (sv, en, label, cls, ci) => {
    if (!sv || sv === "–") return `<td data-label="${esc(label)}" class="${cls}"><span class="dim">–</span></td>`;
    const say = sv.replace(/\s*\(def\. sg: [^)]*\)/, "").replace(/\((a)\)/, "$1");
    return `<td data-label="${esc(label)}" data-ci="${ci}" class="${cls}"><div class="c"><span class="csv" data-say="${esc(say)}">${esc(sv)}</span>${spk(say, "sm")}<span class="cen">${esc(en || "")}</span></div></td>`;
  };
  function ttData(tab) {
    const q = norm(TT.q); const lvl = (x) => TT.l === "all" || x === TT.l;
    if (tab === "tenses" || tab === "forms") {
      const list = M.verbs.filter((v) => (TT.g === "all" || v.g === TT.g) && lvl(v.lvl) && (!q || norm(v.full + " " + v.en + " " + v.pres + " " + v.past + " " + v.sup + " " + v.ex.map((e) => e.join(" ")).join(" ")).includes(q)));
      const head = (v) => ({ sv: "att " + v.full, en: v.enF.inf, sub: tab === "tenses" ? `${v.pres} · ${v.past} · har ${v.sup}` : M.GROUP_NAMES[v.g], href: "#/verb/" + encodeURIComponent(v.key), badge: v.lvl });
      if (tab === "tenses") return { cols: [["Present · nu", "present"], ["Past · då", "past"], ["Perfect · har", "perfect"], ["Future · ska", "future"]], rows: list.map((v) => ({ head: head(v), cells: v.ex.map(([sv, en]) => [sv, en]) })) };
      const pickK = [0, 1, 2, 3, 4, 6, 7];
      return { cols: [["Presens", "present"], ["Preteritum", "past"], ["Perfekt", "perfect"], ["Pluskvamperfekt", "past"], ["Futurum", "future"], ["Konditionalis", "future"], ["Imperativ", "present"]],
        rows: list.map((v) => { const sw = M.conjugate(v, TT.subj), en = M.conjugateEn(v, TT.subj); return { head: head(v), cells: pickK.map((k) => [sw[k][2], en[k]]) }; }) };
    }
    if (tab === "nouns") {
      const list = M.nouns.filter((n) => (TT.topic === "All" || n.topic === TT.topic) && lvl(n.lvl) && (!q || norm(n.formsLine + " " + n.en + " " + n.exSv).includes(q)));
      return { cols: [["Indefinite", ""], ["Definite", ""], ["Plural", ""], ["Def. plural", ""], ["Example sentence", "ex"]],
        rows: list.map((n) => ({ head: { sv: n.word, en: n.en, sub: n.topic, gender: n.gender, badge: n.lvl }, cells: [[n.indef, n.enForms[0]], [n.def, n.enForms[1]], [n.pl, n.enForms[2]], [n.defPl, n.enForms[3]], [n.exSv, n.exEn]] })) };
    }
    if (tab === "adjectives") {
      const list = M.adjectives.filter((a) => lvl(a.lvl) && (!q || norm(a.formsLine + " " + a.en + " " + a.exSv).includes(q)));
      return { cols: [["en-word", ""], ["ett-word", ""], ["plural / the …", ""], ["Comparative", ""], ["Superlative", ""], ["Example sentence", "ex"]],
        rows: list.map((a) => ({ head: { sv: a.base, en: a.en, badge: a.lvl }, cells: [[a.base, a.enForms.base], [a.ett, a.enForms.ett], [a.plRaw, a.enForms.pl], [a.cmp, a.enForms.cmp], [a.sup === "–" ? "–" : a.sup, a.enForms.sup], [a.exSv, a.exEn]] })) };
    }
    if (tab === "small") {
      const list = allSmall().filter((w) => (TT.cls === "All" || w.cls === TT.cls) && lvl(w.lvl) && (!q || norm(w.sv + " " + w.en + " " + w.exSv).includes(q)));
      return { cols: [["Word", ""], ["Example sentence", "ex"]], rows: list.map((w) => ({ head: { sv: w.sv, en: w.en, sub: w.cls + (w.note ? " · " + w.note : ""), badge: w.lvl, plain: true }, cells: [[w.sv.replace(/ \/ /g, ", "), w.en], [w.exSv, w.exEn]] })) };
    }
    const list = M.phrases.filter((p) => (TT.cat === "All" || p.cat === TT.cat) && (!q || norm(p.sv + " " + p.en).includes(q)));
    return { cols: [["Phrase", "ex"]], rows: list.map((p) => ({ head: { sv: p.cat, plain: true, small: true }, cells: [[p.sv, p.en]] })) };
  }
  routes.tables = (el, tab = "tenses") => {
    if (!TT_TABS.some((t) => t[0] === tab)) tab = "tenses";
    const isVerb = tab === "tenses" || tab === "forms";
    const levels = ["all", "A1", "A2", "B1", "B2", ...(isVerb ? [] : ["C1"])];
    const practise = { tenses: ["#/practice/tense", "⏳ Tense trainer"], forms: ["#/practice/conj", "🔁 Conjugation drill"], nouns: ["#/practice/gender", "⚖ en / ett drill"], adjectives: ["#/practice/agree", "🎨 Agreement drill"], small: ["#/practice/flash?deck=small", "🧠 Flashcards"], phrases: ["#/practice/flash?deck=phrases", "🧠 Flashcards"] }[tab];
    const counts = { tenses: M.verbs.length * 4 + " sentences", forms: M.verbs.length + " verbs", nouns: M.nouns.length + " nouns", adjectives: M.adjectives.length + " adjectives", small: allSmall().length + " words", phrases: M.phrases.length + " phrases" };
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Practice tables · Swedish + English + audio</p><h1>Learn from <span class="grad">big tables</span></h1>
        <p class="muted">Every Swedish cell has its English translation directly below it and a ▶ button. Use <b>Hide English</b> or <b>Hide Swedish</b> to test yourself, then tap a blurred cell to check.</p></div>
        <a class="btn primary" href="${practise[0]}">${practise[1]}</a></div>
      <div class="ttTabs" id="ttTabs">${TT_TABS.map(([k, i, t, d]) => `<a class="ttTab ${k === tab ? "on" : ""}" href="#/tables/${k}"><span class="ti">${i}</span><b>${t}</b><small>${esc(counts[k])}</small></a>`).join("")}</div>
      <div class="panel ttBar">
        <div class="filters" style="margin:0"><input class="input" id="ttq" placeholder="Search Swedish or English…" value="${esc(TT.q)}">
          ${isVerb ? `<div class="seg" id="ttg">${["all", "1", "2a", "2b", "3", "4", "dep", "mod"].map((g) => `<button data-v="${g}" class="${TT.g === g ? "on" : ""}">${g === "all" ? "All groups" : g === "dep" ? "s-verbs" : g === "mod" ? "modal" : "Gr " + g}</button>`).join("")}</div>` : ""}
          ${tab === "forms" ? `<div class="seg" id="ttsubj">${["jag", "du", "han", "hon", "vi", "ni", "de"].map((s) => `<button data-v="${s}" class="${TT.subj === s ? "on" : ""}">${s}</button>`).join("")}</div>` : ""}
          ${tab === "nouns" ? `<select class="input" id="tttopic" style="max-width:220px">${["All", ...new Set(M.nouns.map((n) => n.topic))].map((t) => `<option ${t === TT.topic ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
          ${tab === "small" ? `<select class="input" id="ttcls" style="max-width:220px">${["All", ...Object.keys(M.classes)].map((t) => `<option ${t === TT.cls ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
          ${tab === "phrases" ? `<select class="input" id="ttcat" style="max-width:240px">${["All", ...Object.keys(window.SA_PHRASES)].map((t) => `<option ${t === TT.cat ? "selected" : ""}>${esc(t)}</option>`).join("")}</select>` : ""}
          ${tab !== "phrases" ? `<div class="seg" id="ttl">${levels.map((g) => `<button data-v="${g}" class="${TT.l === g ? "on" : ""}">${g === "all" ? "All levels" : g}</button>`).join("")}</div>` : ""}</div>
        <div class="row" style="margin-top:12px">
          <div class="seg" id="ttmode">${[["both", "👁 Swedish + English"], ["hide-en", "🙈 Hide English"], ["hide-sv", "🇸🇪 Hide Swedish"]].map(([k, t]) => `<button data-v="${k}" class="${TT.mode === k ? "on" : ""}">${t}</button>`).join("")}</div>
          <span class="spacer"></span><span class="mono muted" id="ttcount"></span></div>
        <div class="row" style="margin-top:10px"><button class="btn small primary" id="ttPlayAll">▶ Play all on page</button><span class="muted" style="font-size:.85rem">Play one column:</span><span id="ttColBtns" class="row" style="gap:6px"></span><button class="btn small ghost" id="ttStop">■ Stop</button></div>
      </div>
      <div class="tableWrap tt section"><table class="ptable" id="ttable"></table></div>
      <div class="pager"><button class="btn" id="ttmore" hidden>Show 40 more</button> <button class="btn ghost" id="ttall" hidden>Show all</button></div>`;
    let data;
    const paint = () => {
      data = ttData(tab);
      const shown = data.rows.slice(0, TT.limit);
      const hasHead = true;
      $("#ttcount").textContent = `${data.rows.length} rows · showing ${Math.min(TT.limit, data.rows.length)}`;
      $("#ttColBtns").innerHTML = data.cols.map(([c, t], ci) => `<button class="btn small colBtn ${t ? "tc-" + t : ""}" data-ci="${ci}">▶ ${esc(c.split(" · ")[0])}</button>`).join("");
      const t = $("#ttable"); t.className = "ptable " + (TT.mode === "both" ? "" : TT.mode);
      t.innerHTML = `<thead><tr><th class="num">#</th>${hasHead ? `<th>${tab === "phrases" ? "Situation" : "Word"}</th>` : ""}${data.cols.map(([c, tc]) => `<th class="${tc ? "th-" + tc : ""}">${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${shown.map((r, ri) => `<tr data-r="${ri}"><td class="num">${ri + 1}</td>${hasHead ? `<td class="head" data-label="${tab === "phrases" ? "Situation" : "Word"}">${r.head.plain || r.head.small
          ? `<div class="hw">${r.head.small ? `<span class="badge">${esc(r.head.sv)}</span>` : `<b>${esc(r.head.sv)}</b>`}${r.head.badge ? lvlBadge(r.head.badge) : ""}</div>${r.head.sub ? `<small class="muted">${esc(r.head.sub)}</small>` : ""}`
          : `<div class="hw">${r.head.gender && r.head.gender !== "–" ? `<span class="badge ${r.head.gender}">${esc(r.head.gender)}</span>` : ""}${r.head.href ? `<a href="${r.head.href}"><b>${esc(r.head.sv)}</b></a>` : `<b>${esc(r.head.sv)}</b>`}${r.head.badge ? lvlBadge(r.head.badge) : ""}</div><span class="cen">${esc(r.head.en)}</span>${r.head.sub ? `<small class="mono muted">${esc(r.head.sub)}</small>` : ""}`}
          <button class="btn small ghost rowPlay" data-row="${ri}" title="Play this row">▶ row</button></td>` : ""}${r.cells.map(([sv, en], ci) => ttCell(sv, en, data.cols[ci][0], data.cols[ci][1] === "ex" ? "exCell" : "", ci)).join("")}</tr>`).join("")}</tbody>`;
      if (!shown.length) t.innerHTML = `<tbody><tr><td class="muted" style="padding:20px">Nothing matches. Clear the search or filters.</td></tr></tbody>`;
      $("#ttmore").hidden = $("#ttall").hidden = data.rows.length <= TT.limit;
    };
    const cellsOf = (sel) => $$(sel).filter((c) => c.querySelector(".csv"));
    const playCells = (cells) => playSequence(cells.map((c) => c.querySelector(".csv").dataset.say), cells);
    $("#ttable").addEventListener("click", (e) => {
      const rp = e.target.closest(".rowPlay"); if (rp) { e.preventDefault(); return playCells(cellsOf(`#ttable tr[data-r="${rp.dataset.row}"] td`)); }
      const c = e.target.closest(".c");
      if (c && TT.mode !== "both" && !c.classList.contains("peek") && !e.target.closest(".speak")) { e.stopPropagation(); e.preventDefault(); c.classList.add("peek"); if (TT.mode === "hide-sv") say(c.querySelector(".csv").dataset.say); }
    });
    $("#ttColBtns").onclick = (e) => { const b = e.target.closest("[data-ci]"); if (b) playCells(cellsOf(`#ttable tbody td[data-ci="${b.dataset.ci}"]`)); };
    $("#ttPlayAll").onclick = () => playCells(cellsOf("#ttable tbody td[data-ci]"));
    $("#ttStop").onclick = () => { playSequence.t = null; stopAudio(); $$("#ttable td.active").forEach((x) => x.classList.remove("active")); };
    $("#ttq").oninput = (e) => { TT.q = e.target.value; TT.limit = 40; paint(); };
    const seg = (id, key, reset = true) => { const s = $(id); if (!s) return; s.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; TT[key] = b.dataset.v; if (reset) TT.limit = 40; $$(id + " button").forEach((x) => x.classList.toggle("on", x === b)); paint(); }; };
    seg("#ttg", "g"); seg("#ttl", "l"); seg("#ttsubj", "subj", false); seg("#ttmode", "mode", false);
    [["#tttopic", "topic"], ["#ttcls", "cls"], ["#ttcat", "cat"]].forEach(([id, k]) => { if ($(id)) $(id).onchange = (e) => { TT[k] = e.target.value; TT.limit = 40; paint(); }; });
    $("#ttmore").onclick = () => { TT.limit += 40; paint(); };
    $("#ttall").onclick = () => { TT.limit = 100000; paint(); };
    paint();
  };

  // ═════════════ PHRASEBOOK ═════════════
  routes.phrases = (el) => {
    const cats = Object.keys(window.SA_PHRASES); let cat = navState.q.get("cat") || cats[0]; let q = navState.q.get("q") || "";
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Phrasebook</p><h1>${M.phrases.length} phrases for real life</h1><p class="muted">Situations you meet in Sweden, from fika to the doctor to idioms. Tap ▶ or play a whole category.</p></div>
        <div class="row"><button class="btn primary" id="playAll">▶ Play category</button><button class="btn" id="pHide">🙈 Hide English</button></div></div>
      <div class="filters"><input class="input" id="pq" placeholder="Search all phrases…" value="${esc(q)}"></div>
      <div class="seg" id="pcats" style="margin-bottom:14px">${cats.map((c) => `<button data-c="${esc(c)}" class="${c === cat ? "on" : ""}">${esc(c)}</button>`).join("")}</div>
      <div class="list" id="plist"></div>`;
    let hide = false;
    const current = () => q ? M.phrases.filter((p) => norm(p.sv + " " + p.en).includes(norm(q))) : M.phrases.filter((p) => p.cat === cat);
    const paint = () => { $("#plist").innerHTML = current().map((p) => sentRow(p.sv, p.en, null, hide).replace("<span></span>", q ? `<span class="badge">${esc(p.cat)}</span>` : "<span></span>")).join(""); };
    $("#pcats").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; q = ""; $("#pq").value = ""; $$("#pcats button").forEach((x) => x.classList.toggle("on", x === b)); paint(); };
    $("#pq").oninput = (e) => { q = e.target.value; paint(); };
    $("#pHide").onclick = (e) => { hide = !hide; e.target.textContent = hide ? "👁 Show English" : "🙈 Hide English"; paint(); };
    $("#plist").addEventListener("click", (e) => { const en = e.target.closest(".en"); if (en) en.closest(".sent").classList.remove("hideEn"); });
    $("#playAll").onclick = () => playSequence(current().map((p) => p.sv), $$("#plist .sent"));
    paint();
  };
  async function playSequence(texts, rows) {
    const token = (playSequence.t = Symbol());
    for (let i = 0; i < texts.length; i++) {
      if (playSequence.t !== token || !document.body.contains(rows[0] || document.body)) return;
      rows.forEach((r, k) => r.classList.toggle("active", k === i)); rows[i]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
      await say(texts[i], rows[i]?.querySelector(".speak")); await new Promise((r) => setTimeout(r, 450));
    }
    rows.forEach((r) => r.classList.remove("active"));
  }

  // ═════════════ DIALOGUES ═════════════
  routes.dialogues = (el, idx) => {
    if (idx === undefined) {
      el.innerHTML = `<div class="sectionHead"><div><p class="eyebrow">Dialogues</p><h1>Role-play conversations</h1><p class="muted">Listen, then switch on role-play: your lines are hidden and you say them aloud before revealing.</p></div></div>
        <div class="grid g3">${DIALOGUES.map((d, i) => `<a class="tile" href="#/dialogues/${i}"><div class="row">${lvlBadge(d.level)}<span class="spacer"></span><span class="mono muted">${d.lines.length} lines</span></div><h3>${esc(d.title)}</h3><p>${esc(d.en)}</p></a>`).join("")}</div>`;
      return;
    }
    const d = DIALOGUES[+idx] || DIALOGUES[0];
    el.innerHTML = `<div class="row" style="margin-bottom:12px"><a class="btn small ghost" href="#/dialogues">← All dialogues</a></div>
      <div class="panel glow"><p class="eyebrow">${esc(d.level)} dialogue</p><h1>${esc(d.title)}</h1><p class="muted">${esc(d.en)}</p>
      <div class="row" style="margin-top:12px"><button class="btn primary" id="dPlay">▶ Play conversation</button><button class="btn" id="dRole">🎭 Role-play: hide my lines</button><button class="btn" id="dEn">🙈 Hide English</button></div></div>
      <div class="list section" id="dl">${d.lines.map((l) => `<div class="line ${l[0] === "Du" ? "me" : ""}"><span class="who">${esc(l[0])}</span><div><div class="sv">${esc(l[1])}</div><div class="en muted" style="font-size:.9rem">${esc(l[2])}</div></div>${spk(l[1])}</div>`).join("")}</div>`;
    $("#dPlay").onclick = () => playSequence(d.lines.map((l) => l[1]), $$("#dl .line"));
    $("#dRole").onclick = (e) => { const on = e.target.classList.toggle("ok"); $$("#dl .line.me").forEach((r) => r.classList.toggle("hidden", on)); toast(on ? "Say your lines aloud, then tap them to reveal" : "Role-play off"); };
    $("#dEn").onclick = (e) => { const on = e.target.classList.toggle("ok"); $$("#dl .en").forEach((x) => (x.style.visibility = on ? "hidden" : "")); };
    $("#dl").addEventListener("click", (e) => { const r = e.target.closest(".line.hidden"); if (r && !e.target.closest(".speak")) { r.classList.remove("hidden"); addXP(2); } });
  };

  // ═════════════ READING ═════════════
  routes.read = (el, idx) => {
    if (idx === undefined) {
      el.innerHTML = `<div class="sectionHead"><div><p class="eyebrow">Reading room</p><h1>Graded texts A1 → B2</h1><p class="muted">Read, tap any sentence for its translation, listen, then answer the comprehension questions.</p></div></div>
        <div class="grid g3">${READINGS.map((r, i) => `<a class="tile" href="#/read/${i}"><div class="row">${lvlBadge(r.level)}<span class="spacer"></span><span class="mono muted">${r.text.length} sentences</span></div><h3>${esc(r.title)}</h3><p>${esc(r.text[0][1])}</p></a>`).join("")}
        <a class="tile" href="#/dialogues"><span class="ti">🎭</span><h3>Dialogues</h3><p>Conversation practice with role-play.</p></a></div>`;
      return;
    }
    const r = READINGS[+idx] || READINGS[0]; const qen = (window.SA_READING_EN || [])[READINGS.indexOf(r)] || [];
    el.innerHTML = `<div class="row" style="margin-bottom:12px"><a class="btn small ghost" href="#/read">← All texts</a></div>
      <div class="panel glow"><p class="eyebrow">${esc(r.level)} reading</p><h1>${esc(r.title)}</h1>
      <div class="row" style="margin-top:12px"><button class="btn primary" id="rPlay">▶ Read aloud</button><button class="btn" id="rAll">🙈 Hide English</button></div></div>
      <div class="list section" id="rl">${r.text.map(([sv, en]) => `<div class="sent"><span></span><div><div class="sv">${esc(sv)}</div><div class="en">${esc(en)}</div></div>${spk(sv)}</div>`).join("")}</div>
      <section class="section"><div class="sectionHead"><div><p class="eyebrow">Comprehension</p><h2>Frågor · Questions</h2></div><span class="mono muted" id="rScore"></span></div>
      <div class="grid">${r.questions.map((q, qi) => { const e = qen[qi] || ["", []]; return `<div class="q" data-qi="${qi}"><b>${esc(q[0])}</b> ${spk(q[0], "sm")}${e[0] ? `<div class="enSub">${esc(e[0])}</div>` : ""}<div class="opts">${q[1].map((o, oi) => `<button class="opt" data-oi="${oi}">${esc(o)}${e[1][oi] ? `<small class="optEn">${esc(e[1][oi])}</small>` : ""}</button>`).join("")}</div></div>`; }).join("")}</div></section>`;
    $("#rPlay").onclick = () => playSequence(r.text.map((t) => t[0]), $$("#rl .sent"));
    $("#rAll").onclick = (e) => { const on = !$("#rl .sent").classList.contains("hideEn"); $$("#rl .sent").forEach((s) => s.classList.toggle("hideEn", on)); e.target.textContent = on ? "👁 Show English" : "🙈 Hide English"; };
    $("#rl").addEventListener("click", (e) => { const s = e.target.closest(".sent"); if (s && !e.target.closest(".speak")) s.classList.toggle("hideEn"); });
    let a = 0, ok = 0;
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".opt"); if (!b || b.disabled) return; const box = b.closest(".q"); const q = r.questions[+box.dataset.qi]; const right = +b.dataset.oi === q[2];
      $$(".opt", box).forEach((o) => { o.disabled = true; if (+o.dataset.oi === q[2]) o.classList.add("right"); }); if (!right) b.classList.add("wrong");
      a++; if (right) ok++; record(right); $("#rScore").textContent = `${ok}/${a}`;
    });
  };

  // ═════════════ PRACTICE ARENA ═════════════
  const MODES = [
    ["flash", "🧠", "Smart flashcards", "Spaced repetition (Leitner). Cards you miss come back sooner."],
    ["quiz", "🎯", "Multiple choice", "Swedish → English, English → Swedish or listening mode."],
    ["tense", "⏳", "Tense trainer", "Type the missing verb form in real sentences."],
    ["conj", "🔁", "Conjugation drill", "Present, past, supine and imperative of any verb."],
    ["builder", "🧩", "Sentence builder", "Put the words in the right order (V2!)."],
    ["dictation", "🎧", "Dictation", "Hear a sentence and type it exactly."],
    ["listen", "👂", "Listening quiz", "Hear Swedish, choose the right meaning."],
    ["gender", "⚖", "en or ett?", "Build instinct for noun gender."],
    ["agree", "🎨", "Adjective agreement", "stor / stort / stora / den stora…"],
    ["speak", "🎙", "Speaking coach", "Say the sentence; speech recognition checks you."],
    ["blitz", "⏱", "60-second blitz", "As many right answers as you can in a minute."]
  ];
  routes.practice = (el, mode, arg) => {
    const m = MODES.find((x) => x[0] === mode);
    if (!m) {
      el.innerHTML = `<div class="sectionHead"><div><p class="eyebrow">Practice Arena</p><h1>Interactive training</h1><p class="muted">Every correct answer earns XP and builds your streak. ${dueCount()} cards are due for review.</p></div></div>
        <div class="grid g3">${MODES.map(([k, i, t, d]) => `<a class="tile" href="#/practice/${k}"><span class="ti">${i}</span><h3>${t}</h3><p>${d}</p></a>`).join("")}</div>`;
      return;
    }
    el.innerHTML = `<div class="row" style="margin-bottom:10px"><a class="btn small ghost" href="#/practice">← Arena</a><span class="spacer"></span><span class="mono muted" id="pStat"></span></div>
      <div class="stage"><p class="eyebrow">${m[1]} ${m[2]}</p><div id="pBody"></div></div>`;
    PRACTICE[mode]($("#pBody"), arg);
  };
  const deckPicker = (cur, extra = "") => `<div class="row" style="margin-bottom:12px"><div class="seg" id="deckSeg">${Object.entries(DECKS).map(([k, d]) => `<button data-d="${k}" class="${k === cur ? "on" : ""}">${d.name}</button>`).join("")}</div>${extra}</div>`;
  const accentBar = (id) => `<div class="accents" data-for="${id}">${["å", "ä", "ö", "Å", "Ä", "Ö"].map((c) => `<button type="button" tabindex="-1">${c}</button>`).join("")}</div>`;
  document.addEventListener("mousedown", (e) => {
    const b = e.target.closest(".accents button"); if (!b) return; e.preventDefault();
    const inp = document.getElementById(b.parentElement.dataset.for); if (!inp) return;
    const s = inp.selectionStart ?? inp.value.length; inp.value = inp.value.slice(0, s) + b.textContent + inp.value.slice(inp.selectionEnd ?? s);
    inp.focus(); inp.setSelectionRange(s + 1, s + 1);
  });
  function tokenDiff(expected, given) {
    const E = norm(expected).split(" "), G = norm(given).split(" ");
    let gi = 0; let hits = 0;
    const html = expected.split(/\s+/).map((w, i) => {
      const k = G.indexOf(E[i], gi);
      if (k >= 0 && k - gi <= 2) { gi = k + 1; hits++; return `<span class="okw">${esc(w)}</span>`; }
      return `<span class="miss">${esc(w)}</span>`;
    }).join(" ");
    return { html, score: E.length ? hits / E.length : 0 };
  }
  const setStat = (t) => { const s = $("#pStat"); if (s) s.textContent = t; };

  const PRACTICE = {};

  // — Flashcards (SRS)
  PRACTICE.flash = (body) => {
    let dk = navState.q.get("deck") || "all"; let reverse = false;
    const start = () => {
      const pool = dk === "all" ? allDeckItems() : deck(dk); const now = Date.now();
      const due = pool.filter((c) => S.srs[c.id] && S.srs[c.id].due <= now).sort((a, b) => S.srs[a.id].due - S.srs[b.id].due);
      const fresh = shuffle(pool.filter((c) => !S.srs[c.id])).slice(0, 12);
      const queue = [...due.slice(0, 20), ...fresh].slice(0, 20);
      let i = 0, reviewed = 0;
      body.innerHTML = `${deckPicker(dk, `<button class="btn small" id="allDeck">All decks</button><button class="btn small" id="rev">${reverse ? "EN → SV" : "SV → EN"}</button>`)}
        <div class="progressBar"><i id="fbar"></i></div><div id="fcard"></div>`;
      $("#deckSeg").onclick = (e) => { const b = e.target.closest("button"); if (b) { dk = b.dataset.d; start(); } };
      $("#allDeck").onclick = () => { dk = "all"; start(); };
      $("#rev").onclick = () => { reverse = !reverse; start(); };
      const show = () => {
        setStat(`${i}/${queue.length} · ${due.length} due in deck`);
        $("#fbar").style.width = (i / Math.max(1, queue.length)) * 100 + "%";
        if (i >= queue.length) { $("#fcard").innerHTML = `<div class="panel result"><div class="score grad">${reviewed}</div><p>cards reviewed. ${queue.length ? "Nice work. Come back tomorrow for the next batch." : "Nothing due in this deck right now. Pick another deck!"}</p><div class="row" style="justify-content:center"><button class="btn primary" id="again">Another round</button><a class="btn" href="#/practice">Arena</a></div></div>`; $("#again").onclick = start; return; }
        const c = queue[i]; const box = S.srs[c.id]?.b ?? "new";
        const front = reverse ? c.en : c.sv, back = reverse ? c.sv : c.en;
        $("#fcard").innerHTML = `<div class="flash" id="fl"><div class="flashInner">
            <div class="face"><div><span class="hint">${reverse ? "Say it in Swedish" : "What does it mean?"} · box ${box}</span><div class="big" style="margin:14px 0">${esc(front)}</div>${reverse ? "" : spk(c.sv)}<div class="hint" style="margin-top:16px">tap to flip · space</div></div></div>
            <div class="face back"><div><div class="big">${esc(back)}</div><div class="row" style="justify-content:center;margin:10px 0">${spk(c.sv)}<span class="mono muted">${esc(c.extra || "")}</span></div>${c.enx ? `<div class="muted" style="font-size:.85rem;margin:-4px 0 10px">${esc(c.enx)}</div>` : ""}
              ${c.ex && c.ex[0] ? `<div class="muted" data-say="${esc(c.ex[0])}" style="cursor:pointer">${esc(c.ex[0])}<br><small>${esc(c.ex[1])}</small></div>` : ""}</div></div></div></div>
          <div class="srsBtns" id="srs" style="visibility:hidden">${[["Again", "bad", 0], ["Hard", "", 1], ["Good", "ok", 2], ["Easy", "primary", 3]].map(([t, k, g]) => `<button class="btn ${k}" data-g="${g}">${t}<small class="mono" style="opacity:.7">${g + 1}</small></button>`).join("")}</div>`;
        if (!reverse) say(c.sv);
        const flip = () => { $("#fl").classList.add("flipped"); $("#srs").style.visibility = "visible"; if (reverse) say(c.sv); };
        $("#fl").onclick = (e) => { if (!e.target.closest("[data-say]")) flip(); };
        $("#srs").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; grade(c.id, +b.dataset.g); reviewed++; addXP(2); i++; paintChips(); show(); };
        keyHandler = (e) => { if (e.key === " ") { e.preventDefault(); flip(); } if ($("#srs").style.visibility === "visible" && "1234".includes(e.key)) $(`#srs [data-g="${+e.key - 1}"]`).click(); };
      };
      show();
    };
    start();
  };
  let keyHandler = null;
  document.addEventListener("keydown", (e) => { if (e.target.matches("input, textarea, select")) return; if (keyHandler && location.hash.includes("practice")) keyHandler(e); });

  // — Multiple choice (also listening + blitz)
  function mcq(body, { dk = "verbs", dir = "sv", n = 10, timer = 0, title } = {}) {
    let score = 0, i = 0, total = n; let endAt = 0;
    const run = () => {
      score = 0; i = 0;
      const pool = dk === "all" ? allDeckItems() : deck(dk);
      const qs = shuffle(pool).slice(0, timer ? 200 : n);
      body.innerHTML = `${timer ? "" : deckPicker(dk, `<div class="seg" id="dirSeg">${[["sv", "SV → EN"], ["en", "EN → SV"], ["listen", "👂 Listen"]].map(([k, t]) => `<button data-k="${k}" class="${k === dir ? "on" : ""}">${t}</button>`).join("")}</div>`)}
        <div class="progressBar"><i id="mbar"></i></div><div class="panel" id="mq"></div>`;
      if (!timer) {
        $("#deckSeg").onclick = (e) => { const b = e.target.closest("button"); if (b) { dk = b.dataset.d; run(); } };
        $("#dirSeg").onclick = (e) => { const b = e.target.closest("button"); if (b) { dir = b.dataset.k; run(); } };
      } else { endAt = Date.now() + timer * 1000; clearInterval(window.__blitz); window.__blitz = setInterval(() => { const left = Math.max(0, Math.ceil((endAt - Date.now()) / 1000)); setStat(`⏱ ${left}s · score ${score}`); $("#mbar") && ($("#mbar").style.width = ((timer - left) / timer) * 100 + "%"); if (!left) { clearInterval(window.__blitz); finish(); } }, 250); }
      const finish = () => {
        const best = (S.blitzBest || 0); if (timer && score > best) { S.blitzBest = score; save(); }
        $("#mq").innerHTML = `<div class="result"><div class="score grad">${score}${timer ? "" : "/" + total}</div><p>${timer ? `Best: ${Math.max(best, score)}` : score >= total * 0.8 ? "Utmärkt! Excellent!" : "Keep going: repetition is everything."}</p><div class="row" style="justify-content:center"><button class="btn primary" id="again">Play again</button><a class="btn" href="#/practice">Arena</a></div></div>`;
        if (timer && score) addXP(score * 2, "blitz bonus");
        $("#again").onclick = run;
      };
      const ask = () => {
        if (!$("#mq")) return;
        if (!timer) { setStat(`${i}/${total} · score ${score}`); const mb = $("#mbar"); if (mb) mb.style.width = (i / total) * 100 + "%"; }
        if ((!timer && i >= total) || i >= qs.length) return finish();
        const c = qs[i]; const wrong = shuffle(pool.filter((x) => x.id !== c.id && x.en !== c.en && x.sv !== c.sv)).slice(0, 3);
        const opts = shuffle([c, ...wrong]);
        const showSv = dir === "sv"; const listen = dir === "listen";
        $("#mq").innerHTML = `<p class="muted">${listen ? "Listen and choose the meaning" : showSv ? "Choose the English meaning" : "Choose the Swedish"}</p>
          <div class="row"><div class="bigPrompt">${listen ? "🔊 ···" : esc(showSv ? c.sv : c.en)}</div>${showSv || listen ? spk(c.sv) : ""}</div>
          <div class="opts" style="display:grid;gap:8px;margin-top:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">${opts.map((o, k) => `<button class="opt" data-id="${o.id}"><span class="mono muted">${k + 1}</span> ${esc(showSv || listen ? o.en : o.sv)}</button>`).join("")}</div><div class="feedback" id="fb"></div>`;
        if (showSv || listen) say(c.sv);
        const answer = (b) => {
          if (!b || b.disabled) return; const ok = b.dataset.id === c.id;
          $$("#mq .opt").forEach((o) => { o.disabled = true; if (o.dataset.id === c.id) o.classList.add("right"); });
          if (!ok) b.classList.add("wrong"); if (ok) score++; record(ok);
          $("#fb").className = "feedback " + (ok ? "ok" : "no"); $("#fb").innerHTML = ok ? "✓ Rätt!" : `✗ ${esc(c.sv)} = ${esc(c.en)}`;
          if (!showSv && !listen) say(c.sv);
          i++; setTimeout(ask, ok ? (timer ? 350 : 900) : 1900);
        };
        $("#mq").onclick = (e) => answer(e.target.closest(".opt"));
        keyHandler = (e) => { if ("1234".includes(e.key)) answer($$("#mq .opt")[+e.key - 1]); };
      };
      ask();
    };
    run();
  }
  PRACTICE.quiz = (body) => mcq(body, { dk: navState.q.get("deck") || "verbs", dir: "sv" });
  PRACTICE.listen = (body) => mcq(body, { dk: "sentences", dir: "listen" });
  PRACTICE.blitz = (body) => {
    body.innerHTML = `<div class="panel result"><div class="score">⏱ 60s</div><p>Mixed vocabulary, Swedish → English. Two XP per right answer. Personal best: <b>${S.blitzBest || 0}</b></p><button class="btn primary" id="go">Start</button></div>`;
    $("#go").onclick = () => mcq(body, { dk: "all", dir: "sv", timer: 60 });
  };

  // — Typing helper used by tense/conj/dictation
  function typingRound(body, { prompt, expected, accept = [], reveal, after }) {
    body.innerHTML = `<div class="panel"><div id="tp">${prompt}</div>
      <form id="tf" autocomplete="off" style="margin-top:14px"><input class="input" id="ti" autocapitalize="off" spellcheck="false" placeholder="Type your answer…">${accentBar("ti")}
      <div class="row" style="margin-top:12px"><button class="btn primary">Check ↵</button><button type="button" class="btn" id="hint">Hint</button><button type="button" class="btn ghost" id="skip">Skip</button></div></form>
      <div class="feedback" id="fb"></div><div id="rv"></div></div>`;
    const inp = $("#ti"); inp.focus(); let tries = 0, hints = 0;
    const next = () => after();
    $("#tf").onsubmit = (e) => {
      e.preventDefault();
      if (inp.classList.contains("right") || inp.dataset.done) return next();
      const r = judge(inp.value, [expected, ...accept]); tries++;
      if (r === "no" && tries < 2) { inp.classList.add("wrong"); $("#fb").className = "feedback no"; $("#fb").textContent = "Not quite. Try once more."; return; }
      const ok = r !== "no"; record(ok);
      inp.classList.remove("wrong"); inp.classList.add(ok ? "right" : "wrong"); inp.dataset.done = 1;
      $("#fb").className = "feedback " + (ok ? "ok" : "no");
      $("#fb").innerHTML = ok ? (r === "accent" ? `✓ Almost perfect. Watch the letters: <b>${esc(expected)}</b>` : "✓ Rätt!") : `✗ Correct answer: <b>${esc(expected)}</b>`;
      $("#rv").innerHTML = reveal ? `<div style="margin-top:10px">${reveal}</div><p class="muted mono" style="font-size:.8rem;margin-top:8px">Press Enter for next</p>` : "";
    };
    $("#hint").onclick = () => { hints++; inp.value = expected.slice(0, Math.min(expected.length, hints * 2)); inp.focus(); };
    $("#skip").onclick = next;
  }

  // — Tense trainer
  PRACTICE.tense = (body) => {
    let want = "all"; let n = 0, ok0 = S.correct;
    const target = (v, t) => [v.pres, v.past, v.sup, v.inf][t];
    const round = () => {
      let v, t, sv, en, idx = -1, words;
      for (let guard = 0; guard < 200; guard++) {
        v = pick(M.verbs); t = want === "all" ? Math.floor(Math.random() * 4) : M.TENSES.indexOf(want);
        [sv, en] = v.ex[t]; words = sv.split(" ");
        const tg = target(v, t).toLowerCase(); idx = words.findIndex((w) => norm(w) === tg);
        if (idx >= 0) break;
      }
      const ans = target(v, t); const punct = words[idx].match(/[.,!?]+$/)?.[0] || "";
      const shown = words.map((w, k) => (k === idx ? `<span class="blank">?</span>${punct}` : esc(w))).join(" ");
      const tenseName = ["present (presens)", "past (preteritum)", "perfect: supine form", "future: infinitive after ska / kommer att"][t];
      n++; setStat(`round ${n} · session +${S.correct - ok0} correct`);
      body.innerHTML = `<div class="seg" id="tsel" style="margin-bottom:12px">${["all", ...M.TENSES].map((k) => `<button data-k="${k}" class="${k === want ? "on" : ""}">${k === "all" ? "Mixed" : k}</button>`).join("")}</div><div id="tr"></div>`;
      $("#tsel").onclick = (e) => { const b = e.target.closest("button"); if (b) { want = b.dataset.k; round(); } };
      typingRound($("#tr"), {
        prompt: `<span class="tenseTag t-${M.TENSES[t]}">${tenseName}</span><div class="bigPrompt" style="margin-top:10px">${shown}</div><p class="muted">${esc(en)}</p><p class="mono" style="font-size:.85rem">verb: <b>att ${esc(v.full)}</b> (${esc(v.en)})</p>`,
        expected: ans, reveal: `${sentRow(sv, en, M.TENSES[t])}<p class="mono muted" style="margin-top:6px">${esc(v.formsLine)}</p>`,
        after: round
      });
      const f = $("#tf"); const orig = f.onsubmit; f.onsubmit = (e) => { orig(e); if ($("#ti").dataset.done) say(sv); };
    };
    round();
  };

  // — Conjugation drill
  PRACTICE.conj = (body, key) => {
    const only = key ? M.verbs.find((v) => v.key === key) : null;
    const forms = [["present", "Presens (jag …)", (v) => v.pres], ["past", "Preteritum (jag …)", (v) => v.past], ["supine", "Supinum (jag har …)", (v) => v.sup], ["imperative", "Imperativ (…!)", (v) => v.imp]];
    let lvl = "all", n = 0;
    const round = () => {
      const pool = M.verbs.filter((v) => (lvl === "all" || v.lvl === lvl) && v.g !== "mod");
      const v = only || pick(pool); const f = pick(forms.filter((x) => x[2](v) !== "–"));
      n++; setStat(only ? `att ${only.full} · round ${n}` : `round ${n}`);
      body.innerHTML = `${only ? `<p class="muted">Drilling one verb. <a href="#/practice/conj">Switch to all verbs</a></p>` : `<div class="seg" id="lsel" style="margin-bottom:12px">${["all", "A1", "A2", "B1", "B2"].map((k) => `<button data-k="${k}" class="${k === lvl ? "on" : ""}">${k === "all" ? "All levels" : k}</button>`).join("")}</div>`}<div id="cr"></div>`;
      if ($("#lsel")) $("#lsel").onclick = (e) => { const b = e.target.closest("button"); if (b) { lvl = b.dataset.k; round(); } };
      const ans = f[2](v);
      typingRound($("#cr"), {
        prompt: `<p class="muted">${esc(M.GROUP_NAMES[v.g])}</p><div class="row"><div class="bigPrompt">att ${esc(v.full)}</div>${spk("att " + v.full)}</div><p class="muted">${esc(v.enF.inf)} · ${esc(v.en)}</p><p class="eyebrow" style="margin-top:12px">→ ${f[1]} <span class="muted" style="text-transform:none;letter-spacing:0">(English: ${esc({ present: v.enF.pres, past: v.enF.past, supine: v.enF.sup, imperative: v.enF.imp }[f[0]])})</span></p>`,
        expected: ans, accept: f[0] === "past" && v.inf === "säga" ? ["sade"] : f[0] === "past" && v.inf === "lägga" ? ["la"] : [],
        reveal: (() => { const en = M.conjugateEn(v); return `<div class="timeline">${M.conjugate(v).slice(0, 4).map(([l, , form], k) => `<div class="tl"><span class="lab">${l}</span><span class="form">${esc(form)}<small class="enSub">${esc(en[k])}</small></span>${spk(form, "sm")}</div>`).join("")}</div>`; })(),
        after: round
      });
    };
    round();
  };

  // — Sentence pools
  const shortSentences = (max) => M.sentences.filter((s) => { const w = s.sv.split(" ").length; return w >= 3 && w <= max && !/[–()]/.test(s.sv); });
  const vocabLower = new Set(M.sentences.flatMap((s) => s.sv.split(/\s+/).slice(1).map((w) => w.replace(/[.,!?]/g, ""))).filter((w) => w && w === w.toLowerCase()));

  // — Sentence builder
  PRACTICE.builder = (body) => {
    let pool = shortSentences(8); let n = 0, right = 0;
    const round = () => {
      const s = pick(pool); const end = s.sv.match(/[.!?]$/)?.[0] || "";
      const words = s.sv.replace(/[.!?]$/, "").split(" ");
      const first = words[0]; const lower = first.toLowerCase();
      const tilesW = words.map((w, k) => (k === 0 && vocabLower.has(lower) ? lower : w));
      let order = shuffle(tilesW.map((w, k) => ({ w, k }))); if (order.every((o, k) => o.k === k) && order.length > 1) order.reverse();
      const built = [];
      n++; setStat(`${right}/${n - 1} correct`);
      body.innerHTML = `<div class="panel"><p class="muted">Build the Swedish sentence:</p><div class="bigPrompt">${esc(s.en)}</div>
        <div class="tiles" id="ans" style="margin-top:14px"></div><p class="mono muted" style="font-size:.72rem;margin:8px 0">WORD POOL · tap to add, tap again to remove</p><div class="tiles pool" id="pool"></div>
        <div class="row" style="margin-top:14px"><button class="btn primary" id="chk">Check</button><button class="btn" id="clr">Clear</button><button class="btn ghost" id="skp">Skip</button><span class="spacer"></span>${spk(s.sv)}</div><div class="feedback" id="fb"></div></div>`;
      const paint = () => {
        $("#ans").innerHTML = built.map((o, k) => `<span class="wtile" data-a="${k}">${esc(o.w)}</span>`).join("") + (built.length ? `<span class="muted" style="align-self:center">${end}</span>` : "");
        $("#pool").innerHTML = order.map((o, k) => (built.includes(o) ? "" : `<span class="wtile" data-p="${k}">${esc(o.w)}</span>`)).join("");
      };
      $("#pool").onclick = (e) => { const t = e.target.closest("[data-p]"); if (t) { built.push(order[+t.dataset.p]); paint(); } };
      $("#ans").onclick = (e) => { const t = e.target.closest("[data-a]"); if (t) { built.splice(+t.dataset.a, 1); paint(); } };
      $("#clr").onclick = () => { built.length = 0; paint(); };
      $("#skp").onclick = round;
      $("#chk").onclick = () => {
        if ($("#chk").dataset.done) return round();
        const guess = built.map((o) => o.w).join(" "); const ok = norm(guess) === norm(tilesW.join(" "));
        record(ok); if (ok) right++;
        $("#fb").className = "feedback " + (ok ? "ok" : "no");
        $("#fb").innerHTML = ok ? "✓ Perfekt ordföljd!" : `✗ ${esc(s.sv)}`;
        say(s.sv); $("#chk").textContent = "Next →"; $("#chk").dataset.done = 1;
      };
      paint();
    };
    round();
  };

  // — Dictation
  PRACTICE.dictation = (body) => {
    let max = 6; let n = 0;
    const round = () => {
      const s = pick(shortSentences(max)); n++;
      body.innerHTML = `<div class="seg" id="len" style="margin-bottom:12px">${[[6, "Short"], [9, "Medium"], [14, "Long"]].map(([k, t]) => `<button data-k="${k}" class="${k === max ? "on" : ""}">${t}</button>`).join("")}</div>
        <div class="panel"><div class="row"><button class="mic" id="play" title="Play" style="width:70px;height:70px;font-size:1.5rem">▶</button><div><b>Listen and type what you hear</b><p class="muted" style="margin:0">Play as often as you like. Slow down in Progress → settings.</p></div></div>
        <form id="df" autocomplete="off" style="margin-top:16px"><input class="input" id="di" spellcheck="false" placeholder="Skriv här…">${accentBar("di")}
        <div class="row" style="margin-top:12px"><button class="btn primary">Check ↵</button><button type="button" class="btn ghost" id="dskip">Show answer</button></div></form><div id="dres" style="margin-top:12px"></div></div>`;
      $("#len").onclick = (e) => { const b = e.target.closest("button"); if (b) { max = +b.dataset.k; round(); } };
      const play = () => say(s.sv, $("#play")); play(); $("#play").onclick = play; $("#di").focus();
      const show = (given) => {
        const d = tokenDiff(s.sv, given); const ok = d.score >= 0.999;
        if (given !== null) record(ok);
        $("#dres").innerHTML = `<div class="diff bigPrompt" style="font-size:1.2rem">${d.html}</div><p class="muted">${esc(s.en)}</p><p class="feedback ${ok ? "ok" : "no"}">${given === null ? "" : ok ? "✓ Perfect dictation!" : `${Math.round(d.score * 100)}% of words correct. Yellow words were missing or misspelled.`}</p><p class="mono muted" style="font-size:.8rem">Press Enter for the next sentence</p>`;
        $("#di").dataset.done = 1;
      };
      $("#df").onsubmit = (e) => { e.preventDefault(); if ($("#di").dataset.done) return round(); show($("#di").value); };
      $("#dskip").onclick = () => show(null);
      setStat(`sentence ${n}`);
    };
    round();
  };

  // — Gender
  PRACTICE.gender = (body) => {
    const pool = M.nouns.filter((n) => n.gender === "en" || n.gender === "ett"); let streakG = 0, best = S.genderBest || 0, n = 0, ok = 0;
    const round = () => {
      const w = pick(pool); n++; setStat(`${ok}/${n - 1} · streak ${streakG} · best ${best}`);
      body.innerHTML = `<div class="panel result"><p class="muted">${esc(w.en)}</p><div class="score" style="font-size:3rem">${esc(w.word)}</div>
        <div class="genderBtns"><button class="btn en" data-g="en">en</button><button class="btn ett" data-g="ett">ett</button></div><div class="feedback" id="fb"></div></div>`;
      const ans = (g) => {
        if (!g || $(".genderBtns").dataset.done) return; $(".genderBtns").dataset.done = 1;
        const right = g === w.gender; record(right); if (right) { ok++; streakG++; if (streakG > best) { best = streakG; S.genderBest = best; save(); } } else streakG = 0;
        $("#fb").className = "feedback " + (right ? "ok" : "no");
        $("#fb").innerHTML = `${right ? "✓" : "✗"} <b>${esc(w.indef)}</b> → ${esc(w.def)} · ${esc(w.pl)}<div class="enSub" style="font-weight:400">${esc(w.enLine)}</div>`;
        say(w.indef); setTimeout(round, right ? 1100 : 2200);
      };
      if (!$(".genderBtns")) return;
      $(".genderBtns").onclick = (e) => ans(e.target.closest("button")?.dataset.g);
      keyHandler = (e) => { if (e.key === "1" || e.key === "ArrowLeft") ans("en"); if (e.key === "2" || e.key === "ArrowRight") ans("ett"); };
    };
    round();
  };

  // — Adjective agreement
  PRACTICE.agree = (body) => {
    const ADJ = ["stor", "liten", "ny", "gammal", "fin", "ful", "billig", "dyr", "varm", "kall", "ren", "smutsig", "vacker", "röd", "blå", "gul", "grön", "vit", "svart", "grå", "brun", "lång", "kort", "tung", "mysig", "tråkig", "bra", "dålig", "snygg"]
      .map((b) => M.adjectives.find((a) => a.base === b)).filter(Boolean);
    const NOUNS = M.nouns.filter((n) => ["Home", "Clothes & shopping", "City & transport", "Food & drink"].includes(n.topic) && (n.gender === "en" || n.gender === "ett") && n.pl !== "–");
    let n = 0;
    const variants = (s) => { const m = s.match(/^(\S+?)\((\w+)\)$/); return m ? [m[1], m[1] + m[2]] : [s]; };
    const round = () => {
      const a = pick(ADJ), w = pick(NOUNS); const kind = pick(["indef", "indef", "plural", "def", "defpl"]);
      let before, after, ans;
      if (kind === "indef") { before = w.gender; after = w.word; ans = w.gender === "en" ? [a.base] : [a.ett]; }
      else if (kind === "plural") { before = "två"; after = w.pl; ans = variants(a.pl); }
      else if (kind === "def") { before = w.gender === "en" ? "den" : "det"; after = w.def; ans = a.base === "liten" ? ["lilla"] : variants(a.pl); }
      else { before = "de"; after = w.defPl; ans = variants(a.pl); }
      n++; setStat(`round ${n}`);
      const aEn = a.enForms.base, nSg = w.enForms[1].replace(/^the /, ""), nPl = w.enForms[2];
      const enPhrase = { indef: `${/^[aeiou]/i.test(aEn) ? "an" : "a"} ${aEn} ${nSg}`, plural: `two ${aEn} ${nPl}`, def: `the ${aEn} ${nSg}`, defpl: `the ${aEn} ${nPl}` }[kind];
      typingRound(body, {
        prompt: `<p class="muted">Adjective: <b>${esc(a.base)}</b> (${esc(a.en)}) · noun: <span class="badge ${w.gender}">${w.gender}</span> ${esc(w.word)} (${esc(w.en)})</p><div class="bigPrompt">${esc(before)} <span class="blank">?</span> ${esc(after)}</div>
          <p class="enSub">= ${esc(enPhrase)}</p><p class="mono muted" style="font-size:.8rem">${{ indef: "indefinite singular", plural: "indefinite plural", def: "definite singular (den/det … -a)", defpl: "definite plural" }[kind]}</p>`,
        expected: ans[ans.length - 1], accept: ans,
        reveal: `<div class="row">${spk(`${before} ${ans[ans.length - 1]} ${after}`)}<b>${esc(before)} ${esc(ans[ans.length - 1])} ${esc(after)}</b><span class="muted">= ${esc(enPhrase)}</span><span class="mono muted">${esc(a.formsLine)}</span></div>`,
        after: round
      });
    };
    round();
  };

  // — Speaking coach
  PRACTICE.speak = (body) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition; let max = 7;
    const round = () => {
      const s = pick(shortSentences(max));
      body.innerHTML = `<div class="seg" id="len" style="margin-bottom:12px">${[[7, "Short"], [11, "Medium"], [16, "Long"]].map(([k, t]) => `<button data-k="${k}" class="${k === max ? "on" : ""}">${t}</button>`).join("")}</div>
        <div class="panel result"><p class="muted">${esc(s.en)}</p><div class="row" style="justify-content:center"><div class="bigPrompt">${esc(s.sv)}</div>${spk(s.sv)}</div>
        <div style="margin:20px 0"><button class="mic" id="mic">🎙</button></div><p class="muted" id="sStatus">${SR ? "Tap the mic and read the sentence aloud" : "Speech recognition isn't supported in this browser (try Chrome or Edge). Listen, repeat aloud, then rate yourself."}</p>
        <div id="sRes" class="diff" style="font-size:1.15rem;margin-top:10px"></div>
        <div class="row" style="justify-content:center;margin-top:14px">${SR ? "" : `<button class="btn ok" id="selfOk">I said it well</button>`}<button class="btn" id="nextS">Next sentence →</button></div></div>`;
      $("#len").onclick = (e) => { const b = e.target.closest("button"); if (b) { max = +b.dataset.k; round(); } };
      $("#nextS").onclick = round;
      if ($("#selfOk")) $("#selfOk").onclick = () => { addXP(3, "spoken"); round(); };
      if (!SR) return;
      $("#mic").onclick = () => {
        const rec = new SR(); rec.lang = "sv-SE"; rec.interimResults = false; rec.maxAlternatives = 3;
        $("#mic").classList.add("rec"); $("#sStatus").textContent = "Listening… speak now";
        rec.onresult = (e) => {
          const alts = [...e.results[0]].map((r) => r.transcript);
          const best = alts.map((t) => ({ t, d: tokenDiff(s.sv, t) })).sort((a, b) => b.d.score - a.d.score)[0];
          const pct = Math.round(best.d.score * 100); record(pct >= 80);
          $("#sStatus").innerHTML = `I heard: <i>"${esc(best.t)}"</i> → <b class="${pct >= 80 ? "grad" : ""}">${pct}%</b> ${pct >= 80 ? "Bra jobbat! 🎉" : "Try again: listen to the model first."}`;
          $("#sRes").innerHTML = best.d.html;
        };
        rec.onerror = (e) => { $("#sStatus").textContent = "Mic error: " + e.error + ". Allow microphone access and try again."; };
        rec.onend = () => $("#mic").classList.remove("rec");
        rec.start();
      };
    };
    round();
  };

  // ═════════════ PROGRESS ═════════════
  routes.progress = (el) => {
    const boxes = [0, 0, 0, 0, 0, 0, 0]; Object.values(S.srs).forEach((c) => boxes[Math.min(6, c.b)]++);
    const maxB = Math.max(1, ...boxes);
    const days = []; const d = new Date(); d.setDate(d.getDate() - 125 - d.getDay());
    for (let k = 0; k < 126; k++) { const key = todayKey(d); const v = S.days[key] || 0; days.push(`<i class="${v >= S.goal ? "l3" : v >= S.goal / 2 ? "l2" : v ? "l1" : ""}" title="${key}: ${v} XP"></i>`); d.setDate(d.getDate() + 1); }
    el.innerHTML = `
      <div class="sectionHead"><div><p class="eyebrow">Progress</p><h1>Your Swedish journey</h1></div></div>
      <section class="stats"><div class="stat"><span>Total XP</span><b>${S.xp}</b></div><div class="stat"><span>Rank</span><b style="font-size:1.3rem">${esc(rank().name)}</b></div>
        <div class="stat"><span>Answers</span><b>${S.correct}<small class="muted">/${S.attempts}</small></b></div><div class="stat"><span>Verbs explored</span><b>${Object.keys(S.seen).length}<small class="muted">/${M.verbs.length}</small></b></div></section>
      <section class="section grid g2">
        <div class="panel"><p class="eyebrow">Activity · last 18 weeks</p><div class="heat" style="grid-template-rows:repeat(7,1fr);grid-auto-flow:column">${days.join("")}</div>
          <p class="muted" style="margin-top:10px;font-size:.85rem">Brightest squares = daily goal reached. Current streak: 🔥 ${streak()} days.</p></div>
        <div class="panel"><p class="eyebrow">Memory boxes (spaced repetition)</p><div class="boxes" style="grid-template-columns:repeat(7,1fr)">${boxes.map((b, k) => `<div><span class="mono">${b}</span><i style="height:${(b / maxB) * 120}px"></i><span>${k === 0 ? "learning" : "box " + k}</span></div>`).join("")}</div>
          <p class="muted" style="margin-top:10px;font-size:.85rem">Cards move right each time you know them. Box 6 = reviewed monthly.</p></div>
      </section>
      <section class="section panel"><p class="eyebrow">Curriculum</p><div class="grid g3">${LEVELS.map((L) => { const ls = LESSONS.filter((l) => l.level === L.id); const dn = ls.filter((l) => S.lessons[l.id]).length; return `<div><b>${esc(L.name)}</b> <span class="muted">${esc(L.tag)}</span><div class="progressBar" style="margin:6px 0"><i style="width:${(dn / ls.length) * 100}%"></i></div><small class="mono muted">${dn}/${ls.length} lessons</small></div>`; }).join("")}</div></section>
      <section class="section panel"><p class="eyebrow">Settings</p><div class="grid g3">
        <label>Audio speed<div class="seg" id="rate">${[[0.75, "Slow"], [1, "Normal"], [1.15, "Fast"]].map(([v, t]) => `<button data-v="${v}" class="${S.rate === v ? "on" : ""}">${t}</button>`).join("")}</div></label>
        <label>Daily goal<div class="seg" id="goal">${[30, 60, 100, 150].map((v) => `<button data-v="${v}" class="${S.goal === v ? "on" : ""}">${v} XP</button>`).join("")}</div></label>
        <label>Theme<div class="seg" id="theme">${[["bright", "☀ Bright"], ["dark", "☾ Dark"]].map(([v, t]) => `<button data-v="${v}" class="${S.theme === v ? "on" : ""}">${t}</button>`).join("")}</div></label></div>
        <div class="row" style="margin-top:16px"><button class="btn" id="exp">⬇ Export progress</button><label class="btn">⬆ Import<input type="file" id="imp" accept="application/json" hidden></label><button class="btn bad" id="reset">Reset everything</button></div>
        <p class="muted" style="font-size:.85rem;margin-top:8px">Progress is saved in this browser. Export it to move between phone and computer.</p></section>`;
    $("#rate").onclick = (e) => { const b = e.target.closest("button"); if (b) { S.rate = +b.dataset.v; save(); route(); say("Hej! Så här låter det."); } };
    $("#goal").onclick = (e) => { const b = e.target.closest("button"); if (b) { S.goal = +b.dataset.v; save(); route(); } };
    $("#theme").onclick = (e) => { const b = e.target.closest("button"); if (b) { S.theme = b.dataset.v; save(); applyTheme(); route(); } };
    $("#exp").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = `svenska-progress-${todayKey()}.json`; a.click(); };
    $("#imp").onchange = async (e) => { try { const data = JSON.parse(await e.target.files[0].text()); S = Object.assign(defaults(), data); save(); applyTheme(); paintChips(); toast("Progress imported"); route(); } catch { toast("That file couldn't be read"); } };
    $("#reset").onclick = () => { if (confirm("Reset all Academy progress? This cannot be undone.")) { S = defaults(); save(); applyTheme(); paintChips(); route(); } };
  };

  // ═════════════ GLOBAL SEARCH ═════════════
  const INDEX = [
    ...LESSONS.map((l) => ({ t: "Lesson", sv: l.title, en: l.sub, href: "#/lesson/" + l.id })),
    ...M.verbs.map((v) => ({ t: "Verb", sv: "att " + v.full, en: v.en + " · " + v.pres + " " + v.past + " " + v.sup, href: "#/verb/" + encodeURIComponent(v.key), say: "att " + v.full })),
    ...M.nouns.map((n) => ({ t: n.gender === "en" || n.gender === "ett" ? n.gender : "noun", sv: n.indef, en: n.en + " · " + n.def + " " + n.pl, href: "#/words/Nouns?q=" + encodeURIComponent(n.word), say: n.indef })),
    ...M.adjectives.map((a) => ({ t: "Adj", sv: a.base, en: a.en, href: "#/words/Adjectives?q=" + encodeURIComponent(a.base), say: a.base })),
    ...allSmall().map((w) => ({ t: w.cls.split(" ")[0], sv: w.sv, en: w.en, href: "#/words/" + encodeURIComponent(w.cls) + "?q=" + encodeURIComponent(w.sv.split(" ")[0]), say: w.sv })),
    ...M.phrases.map((p) => ({ t: "Phrase", sv: p.sv, en: p.en, href: "#/phrases?q=" + encodeURIComponent(p.sv), say: p.sv }))
  ];
  function setupSearch() {
    const inp = $("#q"), out = $("#qr"); let results = [], focus = 0;
    const paint = () => { out.innerHTML = results.map((r, k) => `<div class="sr ${k === focus ? "focus" : ""}" data-k="${k}"><span class="badge">${esc(r.t)}</span><div><b>${esc(r.sv)}</b> <small>${esc(r.en)}</small></div>${r.say ? spk(r.say, "sm") : "<span></span>"}</div>`).join(""); };
    inp.oninput = () => {
      const q = norm(inp.value); if (q.length < 2) { results = []; return paint(); }
      const scored = []; for (const r of INDEX) { const a = norm(r.sv), b = norm(r.en); const s = a === q ? 0 : a.startsWith(q) || a.replace(/^(en|ett|att) /, "").startsWith(q) ? 1 : a.includes(q) ? 2 : b.startsWith(q) ? 3 : b.includes(q) ? 4 : -1; if (s >= 0) scored.push([s, r]); }
      results = scored.sort((x, y) => x[0] - y[0]).slice(0, 14).map((x) => x[1]); focus = 0; paint();
    };
    const open = (r) => { if (!r) return; inp.value = ""; results = []; paint(); inp.blur(); go(r.href); };
    out.addEventListener("click", (e) => { if (e.target.closest(".speak")) return; const k = e.target.closest(".sr")?.dataset.k; if (k !== undefined) open(results[+k]); });
    inp.onkeydown = (e) => {
      if (e.key === "ArrowDown") { focus = Math.min(results.length - 1, focus + 1); paint(); e.preventDefault(); }
      else if (e.key === "ArrowUp") { focus = Math.max(0, focus - 1); paint(); e.preventDefault(); }
      else if (e.key === "Enter") open(results[focus]);
      else if (e.key === "Escape") { results = []; paint(); inp.blur(); }
    };
    document.addEventListener("click", (e) => { if (!e.target.closest(".search")) { results = []; paint(); } });
    document.addEventListener("keydown", (e) => { if (e.key === "/" && !e.target.matches("input, textarea")) { e.preventDefault(); inp.focus(); } });
  }

  // ═════════════ BOOT ═════════════
  applyTheme(); paintChips(); setupSearch();
  $("#themeBtn").onclick = () => { S.theme = S.theme === "dark" ? "bright" : "dark"; save(); applyTheme(); };
  $("#menuBtn").onclick = () => $(".side").classList.toggle("open");
  route();
})();
