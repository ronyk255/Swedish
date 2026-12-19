/* Svenska Academy — data model (no DOM; also loaded by the Node audio generator) */
(function (root) {
  const W = root;
  const split = (s) => { const i = s.indexOf("|"); return i < 0 ? [s, ""] : [s.slice(0, i), s.slice(i + 1)]; };

  const GROUP_NAMES = { "1": "Group 1 (-ar)", "2a": "Group 2a (-de)", "2b": "Group 2b (-te)", "3": "Group 3 (short)", "4": "Group 4 (strong)", dep: "S-verb (deponent)", mod: "Modal / auxiliary" };
  const TENSES = ["present", "past", "perfect", "future"];
  const TENSE_LABEL = { present: "Presens · now", past: "Preteritum · past", perfect: "Perfekt · has done", future: "Futurum · will" };

  function imperativeOf(v) {
    if (v.impOverride) return v.impOverride;
    if (/s$/.test(v.inf) && v.g === "dep") return "–";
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
      ["Imperativ", "imperative", v.imp === "–" ? "–" : (v.imp.charAt(0).toUpperCase() + v.imp.slice(1) + (v.extra ? " " + v.extra.replace(/\bsig\b/, "dig") : "") + "!")]
    ];
    return rows;
  }

  const nouns = (W.SA_NOUNS_RAW || []).map((r, i) => {
    const [exSv, exEn] = split(r[8]);
    const n = { id: "n" + i, word: r[0], gender: r[1], def: r[2], pl: r[3], defPl: r[4], en: r[5], topic: r[6], lvl: r[7], exSv, exEn };
    n.indef = n.gender === "en" || n.gender === "ett" ? `${n.gender} ${n.word}` : n.word;
    n.formsLine = [n.indef, n.def, n.pl, n.defPl].filter((x) => x && x !== "–").join(", ");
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
    return a;
  });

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
    verbs.forEach((v) => { add("att " + v.full); add(v.formsLine); v.ex.forEach(([sv]) => add(sv)); });
    nouns.forEach((n) => { add(n.indef); add(n.formsLine); add(n.exSv); });
    adjectives.forEach((a) => { add(a.base); add(a.formsLine); add(a.exSv); });
    Object.values(classes).flat().forEach((w) => { add(w.sv); add(w.exSv); });
    phrases.forEach((p) => add(p.sv));
    (W.SA_DIALOGUES || []).forEach((d) => d.lines.forEach((l) => add(l[1])));
    (W.SA_READINGS || []).forEach((r) => r.text.forEach((l) => add(l[0])));
    (W.SA_LESSONS || []).forEach((l) => (l.examples || []).forEach((e) => add(e[0])));
    return [...out];
  }

  W.SA_MODEL = { verbs, nouns, adjectives, classes, phrases, sentences, conjugate, GROUP_NAMES, TENSES, TENSE_LABEL, speakable };
})(typeof window !== "undefined" ? window : globalThis.window || globalThis);
