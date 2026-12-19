// Loads the academy data files in a sandbox and prints every Swedish string that should have audio.
// Usage: node academy/tools/dump_speakable.js [out.json] [--check]
const vm = require("vm"), fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "..");
const ctx = { window: {} }; ctx.globalThis = ctx.window; vm.createContext(ctx);
for (const f of ["data_verbs.js", "data_nouns.js", "data_words.js", "data_phrases.js", "data_more.js", "data_english.js", "data_course.js", "model.js"]) {
  vm.runInContext(fs.readFileSync(path.join(dir, f), "utf8"), ctx, { filename: f });
}
const M = ctx.window.SA_MODEL;
const list = M.speakable();
if (process.argv.includes("--check")) {
  console.log("verbs", M.verbs.length, "nouns", M.nouns.length, "adjectives", M.adjectives.length);
  console.log("classes", Object.entries(M.classes).map(([k, v]) => k + ":" + v.length).join(", "));
  console.log("phrases", M.phrases.length, "sentences", M.sentences.length, "lessons", ctx.window.SA_LESSONS.length, "speakable", list.length);
  const bad = M.verbs.filter((v) => v.ex.some((e) => !e[1])); if (bad.length) console.log("MISSING TRANSLATION", bad.map((v) => v.inf));
  ctx.window.SA_LESSONS.forEach((l) => l.quiz.forEach((q) => { if (q[2] >= q[1].length) console.log("BAD QUIZ", l.id, q[0]); }));
  console.log(M.conjugate(M.verbs.find((v) => v.full === "sätta sig")).map((r) => r[2]).join(" | "));
  console.log(M.verbs.map((v) => v.full + "→" + v.imp).join(", "));
}
const out = process.argv[2] && !process.argv[2].startsWith("--") ? process.argv[2] : null;
if (out) fs.writeFileSync(out, JSON.stringify(list), "utf8");
