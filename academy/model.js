/* Svenska Academy — data model (no DOM; also loaded by the Node audio generator) */
(function (root) {
  const W = root;
  const split = (s) => { const i = s.indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; };

  const GROUP_NAMES = { "1": "Group 1 (-ar)", "2a": "Group 2a (-de)", "2b": "Group 2b (-te)", "3": "Group 3 (short)", "4": "Group 4 (strong)", dep: "S-verb (deponent)", mod: "Modal / auxiliary" };
  const TENSES = ["present", "past", "perfect", "future"];
  const TENSE_LABEL = { present: "Presens · now", past: "Preteritum · past", perfect: "Perfekt · has done", future: "Futurum · will" };

  function imperativeOf(v) {
    if (v.impOverride) return v.impOverride;
    if ((/s$/.test(v.inf) && v.g === "dep") || v.g === "mod") return "–";
    if (v.pres.endsWith("ar") || !v.inf.endsWith("a")) return v.inf;
    if (v.pres.endsWith("er")) return v.pres.slice(0, -2).replace(/mm$/, "m");
    return v.inf.slice(0, -1);
  }

  const verbs = (W.SA_VERBS_RAW || []).map((r, i) => {
    const v = { id: "v" + i, inf: r[0], extra: r[1], en: r[2], g: r[3], pres: r[4], past: r[5], sup: r[6], lvl: r[7],
      ex: [r[8], r[9], r[10], r[11]].map(split), impOverride: r[12] };
    v.full = v.inf + (v.extra ? " " + v.extra : "");
    v.key = v.full.replace(/\s+/g, "-");
    v.imp = imperativeOf(v);
    v.refl = /\bsig\b/.test(v.extra);
    v.formsLine = `att ${v.full} – ${v.pres} – ${v.past} – ${v.sup}`.replace(/\bsig\b/g, "sig");
    return v;
  });

  const SUBJ_REFL = { jag: "mig", du: "dig", han: "sig", hon: "sig", vi: "oss", ni: "er", de: "sig" };
  function withExtra(v, subj) { return v.extra ? " " + v.extra.replace(/\bsig\b/, SUBJ_REFL[subj] || "sig") : ""; }
  function conjugate(v, subj = "jag") {
    const x = withExtra(v, subj);
    const noFuture = v.g === "mod" && ["måste", "böra", "skola", "brukar"].includes(v.inf);
    const rows = [
      ["Presens", "present", `${subj} ${v.pres}${x}`],
      ["Preteritum", "past", `${subj} ${v.past}${x}`],
      ["Perfekt", "perfect", `${subj} har ${v.sup}${x}`],
      ["Pluskvamperfekt", "pluperfect", `${subj} hade ${v.sup}${x}`],
      ["Futurum (ska)", "future", noFuture ? "–" : `${subj} ska ${v.inf}${x}`],
      ["Futurum (kommer att)", "future2", noFuture ? "–" : `${subj} kommer att ${v.inf}${x}`],
      ["Konditionalis", "conditional", v.g === "mod" && v.inf !== "kunna" && v.inf !== "vilja" ? "–" : `${subj} skulle ${v.inf}${x}`],
      ["Imperativ", "imperative", v.imp === "–" || v.g === "mod" ? "–" : (v.imp.charAt(0).toUpperCase() + v.imp.slice(1) + (v.extra ? " " + v.extra.replace(/\bsig\b/, "dig") : "") + "!")]
    ];
    return rows;
  }

  // ───────── English engine: translates every generated Swedish form ─────────
  const firstSense = (s) => String(s).split(";")[0].split(",")[0].replace(/\([^)]*\)/g, "").replace(/\s+/g, " ").trim();
  const EN_IRR = {
    be: ["was", "been"], have: ["had", "had"], do: ["did", "done"], go: ["went", "gone"], come: ["came", "come"], see: ["saw", "seen"], say: ["said", "said"],
    take: ["took", "taken"], give: ["gave", "given"], get: ["got", "got"], eat: ["ate", "eaten"], drink: ["drank", "drunk"], write: ["wrote", "written"],
    sleep: ["slept", "slept"], run: ["ran", "run"], sit: ["sat", "sat"], stand: ["stood", "stood"], lay: ["laid", "laid"], set: ["set", "set"], put: ["put", "put"],
    choose: ["chose", "chosen"], sell: ["sold", "sold"], know: ["knew", "known"], understand: ["understood", "understood"], fly: ["flew", "flown"],
    freeze: ["froze", "frozen"], sing: ["sang", "sung"], draw: ["drew", "drawn"], wear: ["wore", "worn"], break: ["broke", "broken"], hit: ["hit", "hit"],
    beat: ["beat", "beaten"], win: ["won", "won"], hold: ["held", "held"], keep: ["kept", "kept"], fall: ["fell", "fallen"], shoot: ["shot", "shot"],
    bite: ["bit", "bitten"], shine: ["shone", "shone"], rise: ["rose", "risen"], cut: ["cut", "cut"], stick: ["stuck", "stuck"], sink: ["sank", "sunk"],
    steal: ["stole", "stolen"], find: ["found", "found"], meet: ["met", "met"], feel: ["felt", "felt"], buy: ["bought", "bought"], read: ["read", "read"],
    think: ["thought", "thought"], wake: ["woke", "woken"], sew: ["sewed", "sewn"], become: ["became", "become"], make: ["made", "made"], leave: ["left", "left"],
    forget: ["forgot", "forgotten"], hear: ["heard", "heard"], drive: ["drove", "driven"], build: ["built", "built"], hang: ["hung", "hung"], light: ["lit", "lit"],
    hide: ["hid", "hidden"], begin: ["began", "begun"], swim: ["swam", "swum"], send: ["sent", "sent"], pay: ["paid", "paid"], tell: ["told", "told"],
    show: ["showed", "shown"], spend: ["spent", "spent"], teach: ["taught", "taught"], bring: ["brought", "brought"], throw: ["threw", "thrown"], let: ["let", "let"],
    cost: ["cost", "cost"], lose: ["lost", "lost"], speak: ["spoke", "spoken"], ride: ["rode", "ridden"], ring: ["rang", "rung"], grow: ["grew", "grown"],
    lie: ["lay", "lain"], catch: ["caught", "caught"], fight: ["fought", "fought"], mean: ["meant", "meant"], lend: ["lent", "lent"], feed: ["fed", "fed"],
    shut: ["shut", "shut"], quit: ["quit", "quit"], forgive: ["forgave", "forgiven"], bend: ["bent", "bent"], deal: ["dealt", "dealt"], hurt: ["hurt", "hurt"],
    swear: ["swore", "sworn"], tear: ["tore", "torn"], blow: ["blew", "blown"], dig: ["dug", "dug"], hang_: ["hung", "hung"], stride: ["strode", "stridden"],
    slide: ["slid", "slid"], spread: ["spread", "spread"], shake: ["shook", "shaken"], bear: ["bore", "borne"], strike: ["struck", "struck"], creep: ["crept", "crept"]
  };
  // Swedish infinitive → clear English base (when the first gloss is not the best one to conjugate)
  const EN_VERB = {
    titta: "look", laga: "cook", städa: "clean", träna: "exercise", promenera: "go for a walk", leta: "look for", spela: "play", handla: "shop",
    flytta: "move", stanna: "stay", tala: "speak", klara: "manage", ändra: "change", hoppa: "jump", ringa: "call", känna: "know", leva: "live",
    "lära sig": "learn", ställa: "put", följa: "follow", fylla: "fill", tända: "light", svänga: "turn", bränna: "burn", "visa sig": "turn out",
    åka: "go", tycka: "think", "tycka om": "like", leka: "play", söka: "apply", möta: "meet", släcka: "turn off", bo: "live", tro: "believe", må: "feel",
    "klä på sig": "get dressed", bli: "become", göra: "do", gå: "go", få: "get", ligga: "lie", ljuga: { base: "lie", past: "lied", pp: "lied" },
    lägga: "lay", "lägga sig": "go to bed", sätta: "put", "sätta sig": "sit down", veta: "know", heta: "be called", frysa: "be cold", dra: "pull",
    bära: "carry", slå: "hit", hinna: "have time", hålla: "hold", bjuda: "invite", skjuta: "shoot", stiga: "rise", låta: "sound", fara: "travel",
    sticka: "leave", slippa: "get out of", kliva: "step", skrika: "scream", binda: "tie", finna: "find", finnas: "exist", trivas: "feel at home",
    träffas: "meet up", synas: "be visible", kännas: "feel", "känna sig": "feel", "gifta sig": "get married", "skynda sig": "hurry",
    "bestämma sig": "decide", "intressera sig": "be interested", "koncentrera sig": "concentrate", "vänja sig": "get used to", "hälsa på": "visit",
    "stänga av": "turn off", "sätta på": "turn on", "ta med": "bring", "gå ut": "go out", "hitta på": "make up", "tycka till": "give an opinion",
    orka: "have the energy", våga: "dare", diska: "do the dishes", bada: "go swimming", samla: "collect", jobba: "work", plugga: "study",
    "tycka synd om": "feel sorry for", "ta hand om": "take care of", "komma ihåg": "remember", "ge upp": "give up", "hålla med": "agree", "bero på": "depend on",
    "tänka på": "think about", vakna: "wake up", cykla: "cycle", börja: "start", sluta: "stop", boka: "book", skicka: "send", fira: "celebrate",
    räcka: "be enough", passa: "fit", hämta: "pick up", tappa: "drop", "glömma bort": "forget", "simma ut": "swim out",
    mejla: "email", öva: "practise", förstå: "understand", njuta: "enjoy", skina: "shine", dö: "die", gråta: "cry", skära: "cut", sjunka: "sink", stjäla: "steal"
  };
  // Modals: [present (I/you), present 3rd person, past, past participle phrase, infinitive]
  const EN_MODAL = {
    kunna: { pres: "can", pres3: "can", past: "could", pp: "been able to", inf: "to be able to", fut: "be able to", cond: "could" },
    vilja: { pres: "want to", pres3: "wants to", past: "wanted to", pp: "wanted to", inf: "to want to", fut: "want to", cond: "would like to" },
    måste: { pres: "have to", pres3: "has to", past: "had to", pp: "had to", inf: "to have to", imp: "–" },
    böra: { pres: "ought to", pres3: "ought to", past: "should", pp: "had reason to", inf: "to ought to" },
    skola: { pres: "shall", pres3: "shall", past: "was going to", pp: "been supposed to", inf: "to be going to" },
    brukar: { pres: "usually …", pres3: "usually …", past: "used to …", pp: "usually …", inf: "to usually do" }
  };
  const EN_SUBJ = { jag: "I", du: "you", han: "he", hon: "she", vi: "we", ni: "you (all)", de: "they" };
  const vowel = (c) => /[aeiou]/.test(c);
  function en3(w) {
    if (w === "be") return "is"; if (w === "have") return "has"; if (w === "do") return "does"; if (w === "go") return "goes";
    if (/(s|x|z|ch|sh|o)$/.test(w)) return w + "es";
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + "ies";
    return w + "s";
  }
  const DOUBLE = new Set(["travel", "cancel", "admit", "prefer", "regret", "refer", "occur", "permit", "control", "label", "model", "signal", "level", "quarrel"]);
  function enRegPast(w) {
    if (/e$/.test(w)) return w + "d";
    if (/[^aeiou]y$/.test(w)) return w.slice(0, -1) + "ied";
    if (DOUBLE.has(w) || /^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)) return w + w.slice(-1) + "ed";
    return w + "ed";
  }
  const enPast = (w) => (EN_IRR[w] ? EN_IRR[w][0] : enRegPast(w));
  const enPP = (w) => (EN_IRR[w] ? EN_IRR[w][1] : enRegPast(w));
  function enVerbBase(v) {
    const o = EN_VERB[v.full] ?? EN_VERB[v.inf];
    if (o && typeof o === "object") return o;
    const base = o || firstSense(v.en).replace(/^to /, "");
    const [w, ...rest] = base.split(" ");
    return { base, w, rest: rest.join(" ") };
  }
  function enVerbParts(v) {
    const b = enVerbBase(v);
    if (b.past) { const [w, ...rest] = b.base.split(" "); return { w, rest: rest.join(" "), past: b.past, pp: b.pp }; }
    return { w: b.w, rest: b.rest, past: enPast(b.w), pp: enPP(b.w) };
  }
  // English forms for the four principal parts + imperative
  function enForms(v) {
    const mo = v.g === "mod" ? EN_MODAL[v.inf] : null;
    if (mo) return { inf: mo.inf, pres: mo.pres3 === mo.pres ? mo.pres : `${mo.pres} / ${mo.pres3}`, past: mo.past, sup: "has " + mo.pp, imp: "–" };
    const p = enVerbParts(v); const r = p.rest ? " " + p.rest : "";
    const pres = p.w === "be" ? "am / is / are" + r : `${p.w}${r} / ${en3(p.w)}${r}`;
    const past = p.w === "be" ? "was / were" + r : p.past + r;
    return { inf: `to ${p.w}${r}`, pres, past, sup: `has ${p.pp}${r}`, imp: v.imp === "–" ? "–" : cap(p.w + r) + "!" };
  }
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  // English line for each row of conjugate(): same order
  function conjugateEn(v, subj = "jag") {
    const S = EN_SUBJ[subj] || subj; const third = subj === "han" || subj === "hon"; const isI = subj === "jag";
    const BE = isI ? "am" : third ? "is" : "are"; const HAVE = third ? "has" : "have";
    const sw = conjugate(v, subj);
    const mo = v.g === "mod" ? EN_MODAL[v.inf] : null;
    let rows;
    if (mo) {
      rows = [`${S} ${third ? mo.pres3 : mo.pres}`, `${S} ${mo.past}`, `${S} ${HAVE} ${mo.pp}`, `${S} had ${mo.pp}`,
        mo.fut ? `${S} ${BE} going to ${mo.fut}` : "–", mo.fut ? `${S} will ${mo.fut}` : "–", mo.cond ? `${S} ${mo.cond}` : "–", "–"];
    } else {
      const p = enVerbParts(v); const r = p.rest ? " " + p.rest : "";
      const pres = p.w === "be" ? BE : third ? en3(p.w) : p.w;
      const past = p.w === "be" ? (isI || third ? "was" : "were") : p.past;
      rows = [`${S} ${pres}${r}`, `${S} ${past}${r}`, `${S} ${HAVE} ${p.pp}${r}`, `${S} had ${p.pp}${r}`,
        `${S} ${BE} going to ${p.w}${r}`, `${S} will ${p.w}${r}`, `${S} would ${p.w}${r}`, cap(p.w + r) + "!"];
    }
    return rows.map((e, k) => (sw[k][2] === "–" ? "–" : e));
  }

  // Nouns: a car · the car · cars · the cars
  const EN_PL = { man: "men", woman: "women", child: "children", person: "people", tooth: "teeth", foot: "feet", mouse: "mice", knife: "knives", wife: "wives",
    life: "lives", leaf: "leaves", shelf: "shelves", fish: "fish", sheep: "sheep", elk: "elk", moose: "moose", potato: "potatoes", tomato: "tomatoes",
    hero: "heroes", news: "news", series: "series", krona: "kronor", deer: "deer", scarf: "scarves", half: "halves", wolf: "wolves", thief: "thieves",
    "northern lights": "northern lights", glasses: "glasses", clothes: "clothes", trousers: "trousers", money: "money", berry: "berries", photo: "photos", piano: "pianos" };
  const EN_NOUN = { glas: "glass", nota: "bill", hållplats: "stop", förkylning: "cold", pris: "price", ben: "leg", mening: "sentence", land: "country",
    helg: "weekend", fika: "fika", krona: "krona", mormor: "grandmother", farfar: "grandfather", norrsken: "northern lights", människa: "person",
    tunnelbana: "metro", spis: "cooker", kompis: "mate", elev: "pupil", tröja: "sweater", mössa: "woolly hat", semester: "holiday", sång: "song",
    klocka: "clock", intresse: "interest", stuga: "cottage", resa: "trip", väg: "road", stad: "city", chef: "boss", utbildning: "education",
    möjlighet: "opportunity", förutsättning: "prerequisite", tid: "time", väder: "weather" };
  function enPlural(s) {
    if (EN_PL[s]) return EN_PL[s];
    const parts = s.split(" "); const last = parts.pop();
    let pl = EN_PL[last] || (/(s|x|z|ch|sh)$/.test(last) ? last + "es" : /[^aeiou]y$/.test(last) ? last.slice(0, -1) + "ies" : last + "s");
    return [...parts, pl].join(" ");
  }
  const article = (s) => (/^(uni|use|eu|one)/i.test(s) ? "a" : /^hour/i.test(s) || vowel(s.charAt(0).toLowerCase()) ? "an" : "a");
  const EN_NOUN_FULL = {
    väder: ["weather", "the weather", "kinds of weather", "the kinds of weather"], arbete: ["a piece of work", "the work", "pieces of work", "the pieces of work"],
    norrsken: ["northern lights", "the northern lights", "northern lights", "the northern lights"], vatten: ["water", "the water", "waters", "the waters"],
    bröd: ["a loaf of bread", "the bread", "loaves of bread", "the loaves of bread"], läxa: ["a homework task", "the homework task", "homework tasks", "the homework tasks"],
    hyra: ["a rent", "the rent", "rents", "the rents"], hår: ["hair", "the hair", "hairs", "the hairs"], glasögon: ["glasses", "the glasses", "glasses", "the glasses"], information: ["information", "the information", "–", "–"]
  };
  EN_PL.stomach = "stomachs";
  function nounEn(n) {
    if (EN_NOUN_FULL[n.word]) return EN_NOUN_FULL[n.word];
    if (n.enOverride) return n.enOverride;
    const base = EN_NOUN[n.word] || firstSense(n.en);
    const proper = /^[A-Z]/.test(base);
    if (n.gender === "–") return [base, "the " + base, base, "the " + base]; // plural-only words
    if (n.pl === "–") return proper ? [base, base, "–", "–"] : [base, "the " + base, "–", "–"]; // uncountable
    if (proper) return [base, base, enPlural(base), enPlural(base)];
    const pl = enPlural(base);
    return [`${article(base)} ${base}`, `the ${base}`, pl, `the ${pl}`];
  }

  // Adjectives: big · bigger · biggest
  const EN_CMP = { good: ["better", "best"], bad: ["worse", "worst"], far: ["further", "furthest"], "far away": ["further away", "furthest away"],
    little: ["smaller", "smallest"], fun: ["more fun", "most fun"], well: ["better", "best"], many: ["more", "most"], much: ["more", "most"] };
  const EN_ADJ = { "långt borta": "far away", god: "good", frisk: "healthy", lätt: "easy", ledsen: "sad", söt: "sweet", sur: "sour", ljus: "light", hög: "high",
    ledig: "free", rätt: "right", sjuk: "sick", lång: "long", tjock: "thick", smal: "narrow", fel: "wrong", annan: "other", hel: "whole", mätt: "full" };
  function syllables(w) { const m = w.replace(/e$/, "").match(/[aeiouy]+/g); return m ? m.length : 1; }
  function enCompare(w, sv) {
    if (EN_CMP[w]) return EN_CMP[w];
    if (/^mer /.test(sv) || / /.test(w)) return ["more " + w, "most " + w];
    const s = syllables(w);
    if (/[^aeiou]y$/.test(w) && s <= 2) return [w.slice(0, -1) + "ier", w.slice(0, -1) + "iest"];
    if (s === 1 || (s === 2 && (/ow$/.test(w) || (/[^aeiou]le$/.test(w) && w.length <= 6)))) {
      if (/e$/.test(w)) return [w + "r", w + "st"];
      if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(w)) return [w + w.slice(-1) + "er", w + w.slice(-1) + "est"];
      return [w + "er", w + "est"];
    }
    return ["more " + w, "most " + w];
  }
  function adjEn(a) {
    const w = EN_ADJ[a.base] || firstSense(a.en);
    const [c, s] = a.cmp === "–" ? ["–", "–"] : enCompare(w, a.cmp);
    return { base: w, ett: w + " (ett-word)", pl: w + " (plural / the …)", cmp: c, sup: s === "–" ? "–" : "the " + s };
  }

  const nouns = (W.SA_NOUNS_RAW || []).map((r, i) => {
    const [exSv, exEn] = split(r[8]);
    const n = { id: "n" + i, word: r[0], gender: r[1], def: r[2], pl: r[3], defPl: r[4], en: r[5], topic: r[6], lvl: r[7], exSv, exEn };
    n.indef = n.gender === "en" || n.gender === "ett" ? `${n.gender} ${n.word}` : n.word;
    n.formsLine = [n.indef, n.def, n.pl, n.defPl].filter((x) => x && x !== "–").join(", ");
    n.enForms = nounEn(n);
    n.enLine = n.enForms.filter((x) => x !== "–").join(" · ");
    return n;
  });

  const adjectives = (W.SA_ADJ_RAW || []).map((r, i) => {
    const [exSv, exEn] = split(r[7]);
    const plRaw = r[2];
    let pl = plRaw, def = plRaw;
    const m = plRaw.match(/^(\S+)\s*\(def\. sg: (\S+)\)/);
    if (m) { pl = m[1]; def = m[2]; }
    const a = { id: "a" + i, en: r[5], base: r[0], ett: r[1], pl, def, cmp: r[3], sup: r[4], lvl: r[6], exSv, exEn, plRaw };
    a.formsLine = [a.base, a.ett, a.pl.replace(/\((a)\)/, "$1")].filter((x) => x && x !== "–").join(", ");
    a.enForms = adjEn(a);
    a.enLine = [a.enForms.base, a.enForms.cmp, a.enForms.sup].filter((x) => x !== "–").join(" · ");
    return a;
  });

  verbs.forEach((v) => { v.enF = enForms(v); });

  const classes = {};
  Object.entries(W.SA_WORD_CLASSES || {}).forEach(([cls, rows]) => {
    classes[cls] = rows.map((r, i) => {
      const [exSv, exEn] = split(r[3]);
      return { id: cls.slice(0, 3).toLowerCase() + i, sv: r[0], en: r[1], lvl: r[2], exSv, exEn, note: r[4] || "", cls };
    });
  });

  const phrases = [];
  Object.entries(W.SA_PHRASES || {}).forEach(([cat, rows]) => rows.forEach((r, i) => phrases.push({ id: "p" + phrases.length, sv: r[0], en: r[1], cat })));

  // A flat list of example sentences tagged by tense — used across trainers.
  const sentences = [];
  verbs.forEach((v) => v.ex.forEach(([sv, en], t) => sentences.push({ id: `${v.id}s${t}`, sv, en, tense: TENSES[t], verb: v })));
  nouns.forEach((n) => sentences.push({ id: n.id + "s", sv: n.exSv, en: n.exEn, tense: null }));
  adjectives.forEach((a) => sentences.push({ id: a.id + "s", sv: a.exSv, en: a.exEn, tense: null }));
  Object.values(classes).flat().forEach((w) => sentences.push({ id: w.id + "s", sv: w.exSv, en: w.exEn, tense: null }));

  function speakable() {
    const out = new Set();
    const add = (s) => { if (s && s !== "–" && /[a-zåäö]/i.test(s)) out.add(s.trim()); };
    verbs.forEach((v) => { add("att " + v.full); add(v.formsLine); v.ex.forEach(([sv]) => add(sv)); conjugate(v, "jag").forEach((r) => add(r[2])); });
    nouns.forEach((n) => { add(n.indef); add(n.formsLine); add(n.exSv); [n.def, n.pl, n.defPl].forEach(add); });
    adjectives.forEach((a) => { add(a.base); add(a.formsLine); add(a.exSv); [a.ett, a.pl.replace(/\((a)\)/, "$1"), a.cmp, a.sup].forEach(add); });
    (W.SA_READINGS || []).forEach((r) => r.questions.forEach((q) => add(q[0])));
    Object.values(classes).flat().forEach((w) => { add(w.sv); add(w.exSv); });
    phrases.forEach((p) => add(p.sv));
    (W.SA_DIALOGUES || []).forEach((d) => d.lines.forEach((l) => add(l[1])));
    (W.SA_READINGS || []).forEach((r) => r.text.forEach((l) => add(l[0])));
    (W.SA_LESSONS || []).forEach((l) => (l.examples || []).forEach((e) => add(e[0])));
    return [...out];
  }

  W.SA_MODEL = { verbs, nouns, adjectives, classes, phrases, sentences, conjugate, conjugateEn, enForms, GROUP_NAMES, TENSES, TENSE_LABEL, speakable };
})(typeof window !== "undefined" ? window : globalThis.window || globalThis);
