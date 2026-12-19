/* Svenska Academy — curriculum (ordered from absolute beginner to advanced)
   Each lesson: id, level, title, sub, intro, rules[], table{cols,rows}, examples[[sv,en]], tip, mistake, quiz[[q, options[], correctIndex, explanation]], tools[] */
window.SA_LEVELS = [
  { id: "L0", name: "Start", tag: "Foundations", desc: "Sounds, greetings, numbers. Zero knowledge needed." },
  { id: "A1", name: "A1", tag: "Beginner", desc: "Build simple sentences in the present tense." },
  { id: "A2", name: "A2", tag: "Elementary", desc: "Past, perfect and future. Talk about your life." },
  { id: "B1", name: "B1", tag: "Intermediate", desc: "Complex sentences, opinions, the passive." },
  { id: "B2", name: "B2", tag: "Upper-intermediate", desc: "Nuance, particles, formal and informal style." },
  { id: "C1", name: "C1", tag: "Advanced", desc: "Word formation, precision and fluent style." }
];

window.SA_LESSONS = [
  // ═════════════ LEVEL 0 ═════════════
  { id: "alphabet", level: "L0", title: "Alphabet & vowels", sub: "29 letters, 9 vowels, long vs short",
    intro: "Swedish has 29 letters: A–Z plus Å, Ä, Ö, which come at the end. Spelling is quite regular, so once you know the sounds, you can read almost any word aloud.",
    rules: [
      "There are 9 vowels: <b>a, o, u, å</b> (hard vowels) and <b>e, i, y, ä, ö</b> (soft vowels). The hard/soft split matters for k, g and sk.",
      "Every stressed vowel is either <b>long</b> or <b>short</b>. A vowel followed by one consonant is usually long (tak = roof). A vowel followed by a double consonant is short (tack = thanks).",
      "Swedish <b>u</b> is a tight, rounded sound with no English equivalent: hus, du, ful.",
      "<b>y</b> is like saying 'ee' with rounded lips: ny, by, syster.",
      "<b>å</b> ≈ the 'o' in 'more'. <b>ä</b> ≈ the 'e' in 'bed'. <b>ö</b> ≈ the 'i' in 'bird', with rounded lips."
    ],
    table: { cols: ["Long vowel","Short vowel","Meaning"], rows: [
      ["tak","tack","roof / thanks"],["mat","matt","food / dull"],["vit","vitt","white (en / ett)"],["ful","full","ugly / full"],["glas","glass","glass / ice cream"],["byta","bytta","to change / tub"],["väg","vägg","road / wall"],["köp","kopp","purchase / cup"]
    ]},
    examples: [["Å, Ä, Ö","The three extra letters"],["sju","seven"],["hus","house"],["ny","new"],["gå","walk"],["äta","eat"],["öl","beer"]],
    tip: "Listen and repeat each long/short pair five times. Exaggerate the long vowels; Swedes really do hold them.",
    mistake: "Pronouncing Swedish 'u' like English 'oo'. It is much more closed and rounded: think of whistling.",
    quiz: [["Which word has a SHORT vowel?",["tak","tack","mat"],1,"A double consonant (ck) after the vowel makes it short."],["How many letters does the Swedish alphabet have?",["26","28","29"],2,"A–Z plus Å, Ä, Ö."],["Which letters come last in the alphabet?",["Å Ä Ö","Ä Ö Å","Ö Å Ä"],0,"The order is …X, Y, Z, Å, Ä, Ö."]],
    tools: ["alphabet","listen"] },

  { id: "sounds", level: "L0", title: "Tricky sounds: sj, tj, k, g", sub: "The sounds that make Swedish sound Swedish",
    intro: "A few letter combinations make sounds that English doesn't have. Learn the patterns once and reading becomes easy.",
    rules: [
      "<b>sj, skj, stj, sk + soft vowel</b> = the 'sj-sound' (a breathy 'hw' or 'sh'): sju, skjorta, stjärna, sked, skön.",
      "<b>tj, kj, k + soft vowel</b> = the 'tj-sound' (like a soft 'sh'): tjugo, kjol, kök, kyrka, kär.",
      "<b>g + soft vowel</b> = 'j' (like English 'y'): ge, gift, göra, gäst. Before hard vowels g is hard: gata, god, gul.",
      "<b>j, dj, gj, hj, lj</b> all sound like English 'y': ja, djur, gjorde, hjälp, ljus.",
      "<b>rs</b> merges into a 'sh' sound in most of Sweden: kors, Lars, först. <b>rt, rd, rn, rl</b> also blend: kort, bord, barn.",
      "Swedish is a tonal language! Many two-syllable words use 'accent 2' (a sing-song melody): anden (the duck) vs anden (the spirit)."
    ],
    table: { cols: ["Spelling","Sound","Examples"], rows: [
      ["sj / skj / stj","sj-sound","sju, skjorta, stjärna"],["sk + e i y ä ö","sj-sound","sked, skina, sky, skära, skön"],["sk + a o u å","sk (hard)","skam, sko, skuld, skåp"],["tj / kj","tj-sound","tjugo, tjej, kjol"],["k + e i y ä ö","tj-sound","kör, kille, kyss, kärlek"],["g + e i y ä ö","j","ge, gilla, gymnasium, gärna, göra"],["dj / gj / hj / lj","j","djur, gjort, hjärta, ljus"],["rs / rt / rd / rn","retroflex","först, kort, bord, barn"]
    ]},
    examples: [["Sju sjösjuka sjömän.","Seven seasick sailors. (classic tongue-twister)"],["Tjugo kyckling.","Twenty chickens."],["Hjälp! Jag gjorde det.","Help! I did it."],["Kör försiktigt.","Drive carefully."]],
    tip: "Practise 'sju' (seven) versus 'tjugo' (twenty). If you can tell those apart, you've got the two hardest sounds.",
    mistake: "Reading 'k' as hard before e/i/y/ä/ö. Kök is 'tjök', not 'kök'. Exceptions exist (kille is 'tjille', but kex is 'kex')!",
    quiz: [["How does 'g' sound in 'göra'?",["hard g","like English y","like sh"],1,"g before soft vowels (e, i, y, ä, ö) sounds like j."],["Which word starts with the sj-sound?",["skola","skjorta","skåp"],1,"skj always gives the sj-sound; sk + o/å stays hard."],["'Kyrka' starts with…",["a hard k","the tj-sound","a j-sound"],1,"k + y = tj-sound."]],
    tools: ["listen"] },

  { id: "greetings", level: "L0", title: "Greetings & introducing yourself", sub: "Your first real conversations",
    intro: "Swedes are informal: everyone uses 'du' (you), even with bosses and doctors. 'Hej' works almost everywhere, from shops to emails.",
    rules: [
      "<b>Hej</b> = hi (all situations). <b>Hej hej</b> = cheerful hi or bye. <b>Tjena</b> = casual 'hey'.",
      "<b>Hej då</b> = bye. <b>Vi ses</b> = see you. <b>Ha det bra</b> = take care.",
      "Introduce yourself: <b>Jag heter …</b> (I'm called…), <b>Jag kommer från …</b> (I come from…), <b>Jag bor i …</b> (I live in…).",
      "Tack (thanks) is everywhere: <b>tack för maten</b> after meals, <b>tack för senast</b> when you next meet someone you visited.",
      "<b>Varsågod</b> = here you are / you're welcome / please go ahead."
    ],
    table: { cols: ["Question","Answer","English"], rows: [
      ["Vad heter du?","Jag heter Rony.","What's your name? – I'm Rony."],["Varifrån kommer du?","Jag kommer från Indien.","Where are you from? – From India."],["Var bor du?","Jag bor i Stockholm.","Where do you live? – In Stockholm."],["Hur mår du?","Jag mår bra, tack.","How are you? – Fine, thanks."],["Vad jobbar du med?","Jag är ingenjör.","What do you do? – I'm an engineer."],["Vilka språk talar du?","Jag talar engelska och lite svenska.","Which languages do you speak? – English and a little Swedish."]
    ]},
    examples: [["Hej! Jag heter Rony. Jag kommer från Indien.","Hi! I'm Rony. I come from India."],["Nu bor jag i Stockholm.","Now I live in Stockholm."],["Trevligt att träffas!","Nice to meet you!"],["Tack för hjälpen!","Thanks for the help!"]],
    tip: "Record yourself saying a 4-sentence introduction. Use the Intro builder on the classic page to generate yours.",
    mistake: "Saying 'Jag är Rony'. It's not wrong, but 'Jag heter Rony' is far more natural.",
    quiz: [["How do you say 'What's your name?'",["Vem är du?","Vad heter du?","Hur mår du?"],1,"Heta = to be called."],["'Varsågod' can mean…",["Goodbye","Here you are / you're welcome","Sorry"],1,"Used when giving something or inviting someone to go ahead."],["A casual 'bye' is…",["Hej då","God morgon","Tack"],0,"Hej då = goodbye."]],
    tools: ["phrases"] },

  { id: "numbers", level: "L0", title: "Numbers, time & dates", sub: "0–1 000 000, clock times, dates",
    intro: "Numbers are needed from day one: prices, phone numbers, bus times. Swedish numbers are logical once you know 1–20 and the tens.",
    rules: [
      "1 = <b>en</b> (en-words) or <b>ett</b> (ett-words and counting): en bok, ett hus, 'ett, två, tre…'.",
      "Tens: tjugo, trettio, fyrtio, femtio, sextio, sjuttio, åttio, nittio. Then just add the unit: tjugotre (23), fyrtiofem (45).",
      "Hundreds and thousands: hundra, tvåhundra, tusen. 1 999 = (ett)tusen niohundranittionio.",
      "Time: <b>Klockan är tre</b> (3:00). <b>kvart över tre</b> (3:15). <b>halv fyra</b> (3:30: 'half to four'!). <b>kvart i fyra</b> (3:45).",
      "Dates use ordinals: <b>den femte maj</b> (5 May). Months and days are written in lowercase."
    ],
    table: { cols: ["Time","Swedish","Literal"], rows: [
      ["08:00","Klockan är åtta.","The clock is eight."],["08:05","fem över åtta","five over eight"],["08:15","kvart över åtta","quarter over eight"],["08:25","fem i halv nio","five to half nine"],["08:30","halv nio","half nine"],["08:35","fem över halv nio","five past half nine"],["08:45","kvart i nio","quarter to nine"],["08:55","fem i nio","five to nine"]
    ]},
    examples: [["Hur mycket kostar det? – Fyrtionio kronor.","How much is it? – 49 kronor."],["Mitt nummer är noll sju noll, ett två tre.","My number is 070 123."],["Vad är klockan? – Den är halv tre.","What time is it? – It's half past two."],["Jag föddes den tjugonde juni.","I was born on the twentieth of June."]],
    tip: "'Halv tre' is 2:30, NOT 3:30. Swedes count halfway to the next hour.",
    mistake: "Saying 'en' when counting. Counting is always 'ett, två, tre'.",
    quiz: [["'Halv fem' means…",["5:30","4:30","4:50"],1,"Half (way) to five = 4:30."],["How do you say 45?",["femtiofyra","fyrtiofem","fyrafem"],1,"fyrtio (40) + fem (5)."],["'Kvart i sju' is…",["6:45","7:15","7:45"],0,"Quarter to seven."]],
    tools: ["numbers"] },

  // ═════════════ A1 ═════════════
  { id: "pronouns", level: "A1", title: "Pronouns + vara & ha", sub: "jag, du, han… and the two most important verbs",
    intro: "Swedish verbs don't change for person: jag är, du är, hon är, vi är. That makes the present tense extremely easy. Learn the pronouns and you can start talking.",
    rules: [
      "Subject pronouns: <b>jag, du, han, hon, hen, den, det, vi, ni, de</b> ('de' is pronounced 'dom').",
      "Object pronouns: <b>mig, dig, honom, henne, den, det, oss, er, dem</b> (mig/dig sound like 'mej/dej', dem sounds like 'dom').",
      "<b>vara</b> (to be): är, var, har varit. <b>ha</b> (to have): har, hade, har haft.",
      "<b>Det</b> is used as an 'empty' subject: Det regnar (it's raining). Det är kallt (it's cold). Det finns… (there is…).",
      "<b>Den</b> refers to en-words, <b>det</b> to ett-words: Var är bilen? Den är här. Var är huset? Det är där."
    ],
    table: { cols: ["Person","Subject","Object","vara","ha"], rows: [
      ["I","jag","mig","jag är","jag har"],["you","du","dig","du är","du har"],["he","han","honom","han är","han har"],["she","hon","henne","hon är","hon har"],["we","vi","oss","vi är","vi har"],["you (pl.)","ni","er","ni är","ni har"],["they","de","dem","de är","de har"]
    ]},
    examples: [["Jag är trött.","I'm tired."],["Hon har en katt.","She has a cat."],["Vi är från Indien.","We are from India."],["Har du tid?","Do you have time?"],["Jag ser honom.","I see him."],["De älskar oss.","They love us."]],
    tip: "One verb form for everyone means you can focus on vocabulary, not conjugation tables.",
    mistake: "Using 'jag' as an object: 'Hon ser jag' ✗ → 'Hon ser mig' ✓.",
    quiz: [["'They have a car' =",["De har en bil.","Dem har en bil.","De är en bil."],0,"Subject = de; object = dem."],["Choose: 'Kan du hjälpa ___?' (me)",["jag","mig","min"],1,"Object form = mig."],["'Bilen är ny. ___ är röd.'",["Det","Den","Han"],1,"Bil is an en-word → den."]],
    tools: ["words:Pronouns"] },

  { id: "nouns", level: "A1", title: "En & ett: noun gender", sub: "Indefinite and definite singular",
    intro: "Every Swedish noun is either an en-word (common gender, ~75%) or an ett-word (neuter, ~25%). The definite article is added as an ending: a car = en bil, the car = bilen.",
    rules: [
      "Learn every noun WITH its article: <b>en</b> bok, <b>ett</b> hus. There's no reliable rule, so memorise both together.",
      "Definite singular: en-words add <b>-en</b> (or -n after a vowel): bil → bilen, flicka → flickan.",
      "Ett-words add <b>-et</b> (or -t after a vowel): hus → huset, äpple → äpplet.",
      "Words ending in unstressed -el, -er, -en often drop the e: fågel → fågeln, fönster → fönstret, vatten → vattnet.",
      "Tendencies: people & animals are mostly en (en man, en katt); -ning, -het, -else words are en; -um, -eri words and most -ande nouns are ett."
    ],
    table: { cols: ["Indefinite","Definite","English"], rows: [
      ["en bil","bilen","a car / the car"],["en flicka","flickan","a girl / the girl"],["en nyckel","nyckeln","a key / the key"],["ett hus","huset","a house / the house"],["ett äpple","äpplet","an apple / the apple"],["ett fönster","fönstret","a window / the window"],["ett museum","museet","a museum / the museum"]
    ]},
    examples: [["Jag har en bil. Bilen är röd.","I have a car. The car is red."],["Vi köper ett hus. Huset är gammalt.","We're buying a house. The house is old."],["Var är nyckeln?","Where is the key?"],["Äpplet är grönt.","The apple is green."]],
    tip: "Use the Gender drill in the Practice Arena daily. 10 nouns a day = 300 a month.",
    mistake: "Adding both article and ending: 'en bilen' ✗. Indefinite = en bil, definite = bilen.",
    quiz: [["'the house' =",["en hus","huset","husen"],1,"hus is an ett-word → huset."],["'the girl' =",["flickan","flickaen","en flicka"],0,"Ends in a vowel → just add -n."],["Which is an ett-word?",["bok","äpple","stol"],1,"ett äpple."]],
    tools: ["gender","words:Nouns"] },

  { id: "present", level: "A1", title: "Present tense", sub: "One form for every person",
    intro: "The present tense (presens) covers 'I work', 'I am working' and often 'I will work'. It almost always ends in -r.",
    rules: [
      "Group 1 (infinitive -a): add <b>-r</b> → prata → prat<b>ar</b>.",
      "Group 2 (stem ends in consonant): stem + <b>-er</b> → köpa → köp<b>er</b>, stänga → stäng<b>er</b>. If the stem ends in r, add nothing: köra → kör.",
      "Group 3 (short verbs): add <b>-r</b> → bo → bo<b>r</b>, tro → tro<b>r</b>.",
      "Group 4 (irregular) mostly follows group 2 in the present: skriva → skriver, but note: vara → <b>är</b>, göra → <b>gör</b>, veta → <b>vet</b>, säga → <b>säger</b>.",
      "Modal verbs have no -r ending: kan, vill, ska, måste, bör.",
      "Present is used for the future with a time word: <b>I morgon åker jag till Malmö.</b>"
    ],
    table: { cols: ["Group","Infinitive","Present","Rule"], rows: [
      ["1","prata","pratar","+r"],["1","arbeta","arbetar","+r"],["2a","stänga","stänger","stem + er"],["2b","köpa","köper","stem + er"],["2","höra","hör","stem ends in r: nothing"],["3","bo","bor","+r"],["4","skriva","skriver","stem + er"],["4","vara","är","irregular"]
    ]},
    examples: [["Jag pratar svenska.","I speak Swedish."],["Hon köper mjölk.","She is buying milk."],["Vi bor i Uppsala.","We live in Uppsala."],["De skriver ett mejl.","They are writing an email."],["Barnen sover.","The children are sleeping."]],
    tip: "Open the Verb Lab and filter by group. Say each present form out loud with 'jag'.",
    mistake: "Using 'är' + verb for '-ing': 'Jag är äter' ✗ → 'Jag äter' ✓.",
    quiz: [["'She reads' =",["Hon läsa","Hon läser","Hon läsar"],1,"läsa → stem läs + er."],["Present of 'bo'?",["boer","bor","boar"],1,"Short verb: + r."],["'We are eating' =",["Vi är äter","Vi äter","Vi ätande"],1,"One present form covers both meanings."]],
    tools: ["verbs","conj"] },

  { id: "wordorder", level: "A1", title: "Word order: V2 & questions", sub: "The verb is always in second place",
    intro: "This is the most important grammar rule in Swedish: in a main clause, the conjugated verb is ALWAYS element number 2. If you start with something other than the subject, the subject moves after the verb (inversion).",
    rules: [
      "Normal: <b>Jag</b> (1) <b>äter</b> (2) frukost klockan sju.",
      "Start with time: <b>Klockan sju</b> (1) <b>äter</b> (2) <b>jag</b> frukost. The subject moves after the verb.",
      "Start with place: <b>I Sverige</b> (1) <b>pratar</b> (2) man svenska.",
      "Yes/no questions start with the verb: <b>Pratar</b> du svenska?",
      "Question-word questions: question word (1) + verb (2): <b>Var bor</b> du? <b>Vad gör</b> ni?"
    ],
    table: { cols: ["Position 1","Verb (2)","Subject","Rest"], rows: [
      ["Jag","dricker","–","kaffe varje morgon."],["Varje morgon","dricker","jag","kaffe."],["Kaffe","dricker","jag","varje morgon."],["I går","åkte","vi","till Malmö."],["Nu","bor","hon","i Lund."],["Var","bor","du","?"],["–","Bor","du","i Lund?"]
    ]},
    examples: [["I dag är det måndag.","Today it is Monday."],["På helgen sover jag länge.","At the weekend I sleep in."],["Sedan går vi hem.","Then we go home."],["Varför lär du dig svenska?","Why are you learning Swedish?"],["Har du barn?","Do you have children?"]],
    tip: "The Sentence builder trains V2 automatically. If your sentence starts with a time word, put the verb next!",
    mistake: "'I dag jag jobbar' ✗ → 'I dag jobbar jag' ✓. This is the #1 learner mistake.",
    quiz: [["Correct order?",["I morgon jag ska resa.","I morgon ska jag resa.","I morgon resa jag ska."],1,"Verb (ska) in position 2."],["Make a question: 'du / bor / här'",["Du bor här?","Bor du här?","Här du bor?"],1,"Yes/no questions start with the verb."],["'Ofta ___ vi fisk.'",["äter","vi äter","ätit"],0,"Verb in second place after 'Ofta'."]],
    tools: ["builder"] },

  { id: "negation", level: "A1", title: "Negation & adverb placement", sub: "Where does 'inte' go?",
    intro: "'Inte' (not) goes straight AFTER the conjugated verb in main clauses. Other sentence adverbs work the same way: alltid, aldrig, ofta, också, bara, redan.",
    rules: [
      "Main clause: subject + verb + <b>inte</b>: Jag förstår <b>inte</b>.",
      "With inversion: verb + subject + <b>inte</b>: I dag jobbar jag <b>inte</b>.",
      "With an auxiliary: inte after the first verb: Jag <b>har inte</b> ätit. Jag <b>kan inte</b> komma.",
      "Same slot for: aldrig, alltid, ofta, sällan, också, bara, redan, gärna, kanske (often first), nog, ju, väl.",
      "With pronoun objects, 'inte' may come after the pronoun: Jag ser honom inte / Jag ser inte honom (both OK)."
    ],
    table: { cols: ["Sentence","English"], rows: [
      ["Jag dricker inte kaffe.","I don't drink coffee."],["Hon har aldrig varit här.","She has never been here."],["Vi äter ofta ute.","We often eat out."],["I dag regnar det inte.","Today it isn't raining."],["Jag vill inte gå.","I don't want to go."],["Jag förstår honom inte.","I don't understand him."]
    ]},
    examples: [["Jag är inte trött.","I'm not tired."],["Han röker aldrig.","He never smokes."],["Vi har redan ätit.","We have already eaten."],["Jag talar också engelska.","I also speak English."]],
    tip: "Remember: 'inte' follows the verb like a shadow. Exception: in subordinate clauses it moves BEFORE the verb (see B1 lesson BIFF).",
    mistake: "'Jag inte förstår' ✗ → 'Jag förstår inte' ✓ (in main clauses).",
    quiz: [["'I can't come' =",["Jag inte kan komma.","Jag kan inte komma.","Jag kan komma inte."],1,"inte after the first verb."],["'Today I'm not working' =",["I dag jag jobbar inte.","I dag jobbar jag inte.","I dag inte jobbar jag."],1,"V2 + inte after the subject."],["Where does 'alltid' go? 'Hon ___ kommer ___ i tid.'",["Hon alltid kommer i tid.","Hon kommer alltid i tid.","Alltid hon kommer i tid."],1,"Same slot as inte."]],
    tools: ["builder"] },

  { id: "adjectives", level: "A1", title: "Adjective agreement", sub: "stor / stort / stora",
    intro: "Adjectives agree with the noun: they change for ett-words and plural. Base form for en-words, +t for ett-words, +a for plural.",
    rules: [
      "En-word: <b>en stor bil</b>, bilen är <b>stor</b>.",
      "Ett-word: add <b>-t</b>: ett stor<b>t</b> hus, huset är stor<b>t</b>.",
      "Plural: add <b>-a</b>: stor<b>a</b> bilar, husen är stor<b>a</b>.",
      "Adjectives ending in -d after a vowel → -tt: röd → rött, god → gott. Ending in -t: stays: trött → trött. Ending in stressed vowel → -tt: ny → nytt, blå → blått.",
      "Some never change: bra, kul, gratis, rosa, lila, extra, ända, and -e words like moderne / spännande.",
      "Irregular: liten / litet / små (def. lilla); gammal / gammalt / gamla; annan / annat / andra."
    ],
    table: { cols: ["Base","+ ett","+ plural","English"], rows: [
      ["stor","stort","stora","big"],["röd","rött","röda","red"],["ny","nytt","nya","new"],["trött","trött","trötta","tired"],["gammal","gammalt","gamla","old"],["liten","litet","små","small"],["bra","bra","bra","good"]
    ]},
    examples: [["Jag har en ny jacka.","I have a new jacket."],["Vi bor i ett gammalt hus.","We live in an old house."],["Äpplena är röda.","The apples are red."],["Det är kallt i dag.","It's cold today."]],
    tip: "'Det är …' sentences use the ett-form: Det är roligt! Det är kallt!",
    mistake: "Forgetting -t: 'ett stor hus' ✗ → 'ett stort hus' ✓.",
    quiz: [["'a new house' =",["ett ny hus","ett nytt hus","ett nya hus"],1,"ny → nytt."],["'The children are tired' =",["Barnen är trött.","Barnen är trötta.","Barnen är tröttat."],1,"Plural → +a."],["'It's fun!' =",["Det är rolig!","Det är roligt!","Det är roliga!"],1,"Det är + ett-form."]],
    tools: ["agree","words:Adjectives"] },

  { id: "plurals", level: "A1", title: "Plurals: 5 declensions", sub: "-or, -ar, -er, -n, no ending",
    intro: "Swedish nouns form the plural in five main ways. The ending of the singular gives a strong clue.",
    rules: [
      "<b>1. -or</b>: en-words ending in -a: en flicka → flickor, en klocka → klockor.",
      "<b>2. -ar</b>: many one-syllable en-words and words in -e, -el, -en, -er: en bil → bilar, en pojke → pojkar, en nyckel → nycklar.",
      "<b>3. -er</b>: many loanwords and words with stress on the last syllable: en student → studenter, en färg → färger. Sometimes with vowel change: en hand → händer, en bok → böcker.",
      "<b>4. -n</b>: ett-words ending in a vowel: ett äpple → äpplen, ett möte → möten.",
      "<b>5. no ending</b>: ett-words ending in a consonant: ett hus → hus, ett barn → barn; also en-words in -are, -ande, -er (persons): en lärare → lärare.",
      "Definite plural adds <b>-na</b> (or -en for group 5): flickorna, bilarna, böckerna, äpplena, husen, barnen."
    ],
    table: { cols: ["Singular","Plural","Def. plural","Group"], rows: [
      ["en flicka","flickor","flickorna","1 (-or)"],["en bil","bilar","bilarna","2 (-ar)"],["en dag","dagar","dagarna","2 (-ar)"],["en färg","färger","färgerna","3 (-er)"],["en bok","böcker","böckerna","3 (vowel change)"],["ett äpple","äpplen","äpplena","4 (-n)"],["ett hus","hus","husen","5 (none)"],["en lärare","lärare","lärarna","5 (none)"],["en man","män","männen","irregular"]
    ]},
    examples: [["Jag har två systrar.","I have two sisters."],["Barnen leker med bilarna.","The children are playing with the cars."],["Vi köpte fem äpplen.","We bought five apples."],["Böckerna ligger på bordet.","The books are on the table."]],
    tip: "The Word Bank shows every noun's four forms. Practise saying them as a chain: en bil – bilen – bilar – bilarna.",
    mistake: "Adding -s like English: 'bils' ✗. Swedish never uses -s for plural.",
    quiz: [["Plural of 'en flicka'",["flickar","flickor","flickas"],1,"-a words → -or."],["'the houses' =",["husen","husena","husarna"],0,"Ett-word without ending → def. plural -en."],["Plural of 'ett äpple'",["äpplar","äpplen","äpple"],1,"Ett-word ending in vowel → -n."]],
    tools: ["words:Nouns","flash"] },

  { id: "possessives", level: "A1", title: "Possessives & genitive", sub: "min/mitt/mina, -s genitive",
    intro: "Possessive pronouns agree with the thing owned, just like adjectives. The noun after a possessive is in the indefinite form: min bil (NOT min bilen).",
    rules: [
      "<b>min / mitt / mina</b> (my), <b>din / ditt / dina</b> (your), <b>vår / vårt / våra</b> (our), <b>er / ert / era</b> (your pl.).",
      "<b>hans, hennes, dess, deras</b> never change.",
      "Genitive: add <b>-s</b> with no apostrophe: Annas bil, Sveriges huvudstad, barnens rum.",
      "After a possessive or genitive, the noun takes NO definite ending: min bil, Annas hus.",
      "<b>sin / sitt / sina</b> = his/her/their OWN (refers back to the subject; see B1)."
    ],
    table: { cols: ["en-word","ett-word","plural","English"], rows: [
      ["min bok","mitt hus","mina barn","my"],["din bok","ditt hus","dina barn","your"],["hans bok","hans hus","hans barn","his"],["hennes bok","hennes hus","hennes barn","her"],["vår bok","vårt hus","våra barn","our"],["er bok","ert hus","era barn","your (pl.)"],["deras bok","deras hus","deras barn","their"]
    ]},
    examples: [["Mitt namn är Rony.","My name is Rony."],["Var är dina nycklar?","Where are your keys?"],["Vårt kök är litet.","Our kitchen is small."],["Johans syster bor i Lund.","Johan's sister lives in Lund."]],
    tip: "Think: possessive = same pattern as adjectives (base / +t / +a).",
    mistake: "'min bilen' ✗ → 'min bil' ✓.",
    quiz: [["'my house' =",["min hus","mitt hus","mitt huset"],1,"hus is ett → mitt."],["'our children' =",["vår barn","vårt barn","våra barn"],2,"Plural → våra."],["'Anna's car' =",["Anna's bil","Annas bil","Annas bilen"],1,"-s, no apostrophe, no def. ending."]],
    tools: ["words:Pronouns"] },

  { id: "prepositions", level: "A1", title: "Prepositions of place & time", sub: "i, på, till, från, om, för…sedan",
    intro: "Prepositions rarely translate one-to-one. Learn them in fixed expressions.",
    rules: [
      "<b>i</b> = inside / cities & countries / months: i Sverige, i Stockholm, i köket, i maj.",
      "<b>på</b> = on surfaces / institutions & events / days: på bordet, på jobbet, på bio, på måndag.",
      "<b>till</b> = to: Jag åker till Malmö. <b>från</b> = from.",
      "<b>hos</b> = at someone's place: hos läkaren, hos mormor.",
      "Time: <b>i</b> två år (for two years, duration), <b>för</b> två år <b>sedan</b> (two years ago), <b>om</b> två år (in two years), <b>på</b> två timmar (within two hours).",
      "Days: på måndag (this coming Monday), i måndags (last Monday), på måndagar (on Mondays)."
    ],
    table: { cols: ["Expression","English"], rows: [
      ["i Sverige","in Sweden"],["på jobbet","at work"],["på bio","at the cinema"],["i skolan","at school"],["hos tandläkaren","at the dentist's"],["till affären","to the shop"],["för tre år sedan","three years ago"],["om en vecka","in a week"],["i måndags","last Monday"],["på fredag","on Friday (coming)"]
    ]},
    examples: [["Jag bor i Lund men jobbar i Malmö.","I live in Lund but work in Malmö."],["Vi ses på stationen.","See you at the station."],["Hon flyttade hit för fem år sedan.","She moved here five years ago."],["Jag är hos mormor.","I'm at Grandma's."]],
    tip: "Learn prepositions as chunks: 'på jobbet', 'i skolan', 'på bio'.",
    mistake: "'i jobbet' ✗ → 'på jobbet' ✓.",
    quiz: [["'two years ago' =",["i två år","om två år","för två år sedan"],2,"för … sedan = ago."],["'at work' =",["i jobbet","på jobbet","till jobbet"],1,"på + institution/workplace."],["'last Saturday' =",["på lördag","i lördags","om lördag"],1,"i …s = last …"]],
    tools: ["words:Prepositions"] },

  // ═════════════ A2 ═════════════
  { id: "past", level: "A2", title: "Past tense (preteritum)", sub: "What happened, finished in the past",
    intro: "The preteritum describes completed actions at a specific time in the past: i går, förra veckan, 2019, när jag var liten. Ending depends on verb group.",
    rules: [
      "Group 1: <b>-ade</b>: prata → prat<b>ade</b>, jobba → jobb<b>ade</b>.",
      "Group 2a (stem ends in voiced consonant): <b>-de</b>: stänga → stäng<b>de</b>, ringa → ring<b>de</b>, höra → hör<b>de</b>.",
      "Group 2b (stem ends in voiceless k, p, s, t, x): <b>-te</b>: köpa → köp<b>te</b>, läsa → läs<b>te</b>, åka → åk<b>te</b>.",
      "Group 3 (short verbs): <b>-dde</b>: bo → bo<b>dde</b>, tro → tro<b>dde</b>.",
      "Group 4 (strong): vowel change, no ending: skriva → <b>skrev</b>, dricka → <b>drack</b>, komma → <b>kom</b>, gå → <b>gick</b>, äta → <b>åt</b>. These must be memorised.",
      "Time words that trigger preteritum: i går, i förrgår, i morse, förra veckan, i fjol, i somras, för … sedan, när jag var liten."
    ],
    table: { cols: ["Group","Infinitive","Past","English"], rows: [
      ["1","prata","pratade","talked"],["2a","ringa","ringde","called"],["2b","köpa","köpte","bought"],["3","bo","bodde","lived"],["4","skriva","skrev","wrote"],["4","dricka","drack","drank"],["4","gå","gick","went"],["4","vara","var","was"],["4","ha","hade","had"],["4","göra","gjorde","did"]
    ]},
    examples: [["I går pratade jag med min chef.","Yesterday I talked with my boss."],["Vi köpte en ny soffa förra veckan.","We bought a new sofa last week."],["Hon bodde i Kina när hon var liten.","She lived in China when she was little."],["Jag skrev ett mejl i morse.","I wrote an email this morning."],["De gick på bio i lördags.","They went to the cinema on Saturday."]],
    tip: "Open the Verb Lab → filter group 4. Learn 5 strong verbs per day with the Tense trainer.",
    mistake: "Using the perfect with a past time: 'Jag har köpt den i går' ✗ → 'Jag köpte den i går' ✓.",
    quiz: [["Past of 'köpa'",["köpade","köpte","köpde"],1,"p is voiceless → -te."],["Past of 'skriva'",["skrivade","skrev","skrivit"],1,"Strong verb: vowel change i → e."],["'Yesterday we ate fish' =",["I går vi åt fisk.","I går åt vi fisk.","I går har vi ätit fisk."],1,"Past + V2."]],
    tools: ["verbs","tense","conj"] },

  { id: "perfect", level: "A2", title: "Perfect tense (perfekt)", sub: "har + supine",
    intro: "The perfect connects the past to now: experiences, results, and things with no specific time. Formed with HAR + the supine form.",
    rules: [
      "Form: <b>har + supinum</b>. Group 1: -at (pratat), 2a/2b: -t (stängt, köpt), 3: -tt (bott), 4: -it (skrivit, druckit).",
      "Use for experiences: Jag har varit i Norge. Har du sett filmen?",
      "Use for results now: Jag har tappat nycklarna (= I don't have them now).",
      "Use with: redan, ännu, aldrig, någonsin, hittills, sedan, i (tre) år (that's still going on).",
      "Ongoing situations: Jag har bott här i tre år (and still do). Compare: Jag bodde där i tre år (finished)."
    ],
    table: { cols: ["Group","Infinitive","Supine","Perfect"], rows: [
      ["1","prata","pratat","jag har pratat"],["2a","stänga","stängt","jag har stängt"],["2b","köpa","köpt","jag har köpt"],["3","bo","bott","jag har bott"],["4","skriva","skrivit","jag har skrivit"],["4","äta","ätit","jag har ätit"],["4","vara","varit","jag har varit"],["4","se","sett","jag har sett"]
    ]},
    examples: [["Jag har aldrig sett norrsken.","I have never seen the northern lights."],["Har du ätit?","Have you eaten?"],["Vi har bott i Sverige i två år.","We have lived in Sweden for two years."],["Hon har redan gått hem.","She has already gone home."],["Det har börjat snöa!","It has started snowing!"]],
    tip: "Ask: is there a specific finished time? → preteritum. No time / still relevant now? → perfekt.",
    mistake: "Using the past participle instead of supine: 'Jag har skriven' ✗ → 'Jag har skrivit' ✓.",
    quiz: [["'I have lived here for 3 years (still do)'",["Jag bodde här i tre år.","Jag har bott här i tre år.","Jag bor här för tre år sedan."],1,"Ongoing → perfekt."],["Supine of 'dricka'",["drack","druckit","druckat"],1,"Strong verb supine: -it."],["'Have you ever been to Oslo?'",["Var du någonsin i Oslo?","Har du någonsin varit i Oslo?","Är du någonsin i Oslo?"],1,"Life experience → perfekt."]],
    tools: ["verbs","tense"] },

  { id: "future", level: "A2", title: "Future: ska, kommer att, present", sub: "Three ways to talk about the future",
    intro: "Swedish has no single future tense. Choose based on meaning: intention, prediction or plain timetable.",
    rules: [
      "<b>ska + infinitive</b> = plan / intention / decision: Jag ska börja gymmet. Vi ska flytta.",
      "<b>kommer att + infinitive</b> = prediction (not under anyone's control): Det kommer att regna. Du kommer att gilla det.",
      "<b>present + time word</b> = very common, neutral: I morgon åker jag till Göteborg.",
      "<b>tänker + infinitive</b> = I intend to: Jag tänker sluta röka.",
      "<b>blir</b> often expresses future states: Det blir kallt i morgon. Hon blir glad."
    ],
    table: { cols: ["Meaning","Swedish","English"], rows: [
      ["Plan","Jag ska resa till Italien i sommar.","I'm going to travel to Italy this summer."],["Prediction","Det kommer att bli soligt.","It will be sunny."],["Timetable","Tåget går klockan sju.","The train leaves at seven."],["Present + time","Jag ringer dig i morgon.","I'll call you tomorrow."],["Intention","Jag tänker säga upp mig.","I intend to quit."],["Change of state","Han blir trettio nästa år.","He'll turn thirty next year."]
    ]},
    examples: [["Vad ska du göra i helgen?","What are you doing this weekend?"],["Det kommer att gå bra.","It's going to go well."],["Jag ska lära mig svenska på ett år.","I'm going to learn Swedish in a year."],["Nästa år börjar hon på universitetet.","Next year she starts university."]],
    tip: "'Kommer att' needs 'att'. 'Ska' never takes 'att'.",
    mistake: "'Jag ska att gå' ✗ → 'Jag ska gå' ✓. And 'Det kommer regna' (without att) is spoken but avoid it in writing.",
    quiz: [["Prediction: 'It will rain tomorrow'",["Det ska regna i morgon.","Det kommer att regna i morgon.","Det regnade i morgon."],1,"Prediction → kommer att."],["Plan: 'We are going to move'",["Vi ska flytta.","Vi ska att flytta.","Vi flyttade."],0,"ska + infinitive, no att."],["Which is natural for a timetable?",["Bussen ska gå klockan tre.","Bussen går klockan tre.","Bussen gick klockan tre."],1,"Present for timetables."]],
    tools: ["verbs","tense"] },

  { id: "modals", level: "A2", title: "Modal verbs", sub: "kan, vill, måste, ska, får, bör, brukar",
    intro: "Modal verbs are followed directly by an infinitive WITHOUT 'att'. They are among the most frequent words in Swedish.",
    rules: [
      "<b>kan</b> (can), <b>vill</b> (want), <b>måste</b> (must), <b>ska</b> (shall/will), <b>får</b> (may/allowed), <b>bör</b> (ought to), <b>brukar</b> (usually).",
      "No 'att': Jag vill <b>åka</b> hem. (NOT: vill att åka).",
      "Past forms: kunde, ville, måste, skulle, fick, borde, brukade.",
      "<b>får inte</b> = must not / not allowed: Du får inte röka här. <b>behöver inte</b> = don't have to.",
      "<b>skulle vilja</b> = would like (polite): Jag skulle vilja ha en kaffe."
    ],
    table: { cols: ["Modal","Example","English"], rows: [
      ["kan","Jag kan simma.","I can swim."],["vill","Vi vill köpa ett hus.","We want to buy a house."],["måste","Du måste gå nu.","You must go now."],["får","Får jag sitta här?","May I sit here?"],["får inte","Man får inte parkera här.","You mustn't park here."],["behöver inte","Du behöver inte komma.","You don't have to come."],["bör","Man bör äta frukost.","One ought to eat breakfast."],["brukar","Jag brukar cykla.","I usually cycle."]
    ]},
    examples: [["Kan du hjälpa mig?","Can you help me?"],["Jag skulle vilja boka ett bord.","I would like to book a table."],["Vi måste handla mat.","We have to buy food."],["Hon brukar ringa på söndagar.","She usually calls on Sundays."]],
    tip: "'Brukar' is uniquely Swedish and super useful. Use it whenever you'd say 'usually' in English.",
    mistake: "'Jag måste inte' means 'I don't have to' in modern Swedish, but 'behöver inte' is clearer. 'Får inte' = must not.",
    quiz: [["'I would like a tea'",["Jag vill att ha te.","Jag skulle vilja ha ett te.","Jag ska ha att te."],1,"Polite: skulle vilja + inf."],["'You must not smoke here'",["Du måste inte röka här.","Du får inte röka här.","Du kan röka här."],1,"får inte = not allowed."],["'I usually walk'",["Jag brukar gå.","Jag brukar att gå.","Jag går brukar."],0,"Modal + bare infinitive."]],
    tools: ["verbs"] },

  { id: "reflexive", level: "A2", title: "Reflexive verbs", sub: "lära sig, känna sig, sätta sig",
    intro: "Some verbs need a reflexive pronoun referring back to the subject: Jag lär mig (I'm learning, lit. I teach myself).",
    rules: [
      "Reflexive pronouns: <b>mig, dig, sig, oss, er, sig</b>.",
      "Jag tvättar <b>mig</b>. Du tvättar <b>dig</b>. Han/hon tvättar <b>sig</b>. Vi tvättar <b>oss</b>. Ni tvättar <b>er</b>. De tvättar <b>sig</b>.",
      "Common reflexives: lära sig, känna sig, sätta sig, lägga sig, gifta sig, skynda sig, klä på sig, bestämma sig, vänja sig, intressera sig för.",
      "Imperative uses 'dig/er': Sätt dig! Skynda dig! Lägg er!",
      "With inversion: I dag känner jag mig trött."
    ],
    table: { cols: ["Person","lära sig","känna sig"], rows: [
      ["jag","lär mig","känner mig"],["du","lär dig","känner dig"],["han/hon","lär sig","känner sig"],["vi","lär oss","känner oss"],["ni","lär er","känner er"],["de","lär sig","känner sig"]
    ]},
    examples: [["Jag lär mig svenska.","I'm learning Swedish."],["Hon känner sig trött.","She feels tired."],["Sätt dig, varsågod!","Please sit down!"],["Vi gifte oss 2020.","We got married in 2020."],["Skynda dig!","Hurry up!"]],
    tip: "The Verb Lab conjugates reflexive verbs automatically. Look for the 'sig' tag.",
    mistake: "'Jag lär sig' ✗ → 'Jag lär mig' ✓. Only han/hon/den/det/de use 'sig'.",
    quiz: [["'We are learning'",["Vi lär sig.","Vi lär oss.","Vi lär er."],1,"vi → oss."],["'Sit down!' (to one person)",["Sätt dig!","Sätt sig!","Sitt mig!"],0,"Imperative → dig."],["'They got married'",["De gifte sig.","De gifte dem.","De gifte oss."],0,"de → sig."]],
    tools: ["verbs"] },

  { id: "comparison", level: "A2", title: "Comparing: -are, -ast", sub: "bigger, biggest; more, most",
    intro: "Most adjectives add -are (comparative) and -ast (superlative). Some common ones are irregular.",
    rules: [
      "Regular: snabb → snabb<b>are</b> → snabb<b>ast</b>.",
      "Umlaut: stor → <b>större</b> → <b>störst</b>; lång → längre → längst; ung → yngre → yngst; hög → högre → högst; låg → lägre → lägst.",
      "Irregular: bra → <b>bättre</b> → <b>bäst</b>; dålig → sämre → sämst; gammal → äldre → äldst; liten → mindre → minst; mycket → mer → mest; många → fler → flest.",
      "Long adjectives & -isk/-ande/-ad use <b>mer / mest</b>: mer intressant, mest praktisk.",
      "Than = <b>än</b>: Han är längre än jag. As … as = <b>lika … som</b>: Hon är lika gammal som jag."
    ],
    table: { cols: ["Base","Comparative","Superlative","English"], rows: [
      ["billig","billigare","billigast","cheap"],["varm","varmare","varmast","warm"],["stor","större","störst","big"],["bra","bättre","bäst","good"],["dålig","sämre","sämst","bad"],["gammal","äldre","äldst","old"],["liten","mindre","minst","small"],["intressant","mer intressant","mest intressant","interesting"]
    ]},
    examples: [["Tåget är snabbare än bussen.","The train is faster than the bus."],["Det här är den bästa pizzan i stan.","This is the best pizza in town."],["Min bror är äldre än jag.","My brother is older than me."],["Hon är lika lång som sin mamma.","She is as tall as her mum."]],
    tip: "Superlative + noun uses the definite form: den största staden (the biggest city).",
    mistake: "'mer bättre' ✗ → 'bättre' ✓.",
    quiz: [["'better than' =",["bättre än","mer bra än","godare som"],0,"bra → bättre; than = än."],["Superlative of 'gammal'",["gammalast","äldst","mest gammal"],1,"Irregular."],["'as big as' =",["lika stor som","så stor än","mer stor som"],0,"lika … som."]],
    tools: ["words:Adjectives"] },

  { id: "definiteadj", level: "A2", title: "Definite adjective form", sub: "den stora bilen: double definiteness",
    intro: "When an adjective describes a definite noun, Swedish marks definiteness twice: a front article (den/det/de) + adjective with -a + noun with definite ending.",
    rules: [
      "en-word: <b>den</b> stor<b>a</b> bil<b>en</b>.",
      "ett-word: <b>det</b> stor<b>a</b> hus<b>et</b>.",
      "plural: <b>de</b> stor<b>a</b> bilar<b>na</b> / husen.",
      "After possessives & genitive: adjective -a, NO front article, noun indefinite: min nya bil, Annas stora hus.",
      "Masculine singular can take -e: den gamle mannen (formal/old style). liten → lilla in definite singular: den lilla flickan."
    ],
    table: { cols: ["Indefinite","Definite","English"], rows: [
      ["en röd bil","den röda bilen","the red car"],["ett rött hus","det röda huset","the red house"],["röda bilar","de röda bilarna","the red cars"],["en liten katt","den lilla katten","the little cat"],["min nya jacka","–","my new jacket"],["Sveriges största stad","–","Sweden's biggest city"]
    ]},
    examples: [["Den nya läraren är snäll.","The new teacher is kind."],["Jag gillar det gamla huset.","I like the old house."],["De små barnen sover.","The little children are sleeping."],["Min bästa vän bor i Lund.","My best friend lives in Lund."]],
    tip: "Pattern: DEN/DET/DE + adjective-A + noun-EN/ET/NA.",
    mistake: "Forgetting the front article: 'stora huset' is fine in speech but 'det stora huset' is the standard.",
    quiz: [["'the big house' =",["det stort huset","det stora huset","den stora hus"],1,"det + -a + -et."],["'the little girl' =",["den liten flickan","den lilla flickan","den små flickan"],1,"liten → lilla in def. singular."],["'my new car' =",["min nya bilen","min ny bil","min nya bil"],2,"After possessive: -a, noun indefinite."]],
    tools: ["agree"] },

  { id: "imperative", level: "A2", title: "Imperative & polite requests", sub: "Kom! Vänta! Kan du…?",
    intro: "The imperative is the verb stem. Swedes soften commands with 'gärna', 'tack', or by using questions.",
    rules: [
      "Group 1 & 3: imperative = infinitive: Prata! Vänta! Bo!",
      "Group 2 & 4: imperative = present minus -er: köper → <b>Köp!</b> skriver → <b>Skriv!</b> stänger → <b>Stäng!</b>",
      "Negative: <b>Glöm inte!</b> (Don't forget!), <b>Spring inte!</b>",
      "Polite: <b>Kan du …?</b> <b>Skulle du kunna …?</b> <b>Får jag …?</b> <b>… tack.</b>",
      "Signs often use infinitive: Ej parkering. Stäng dörren."
    ],
    table: { cols: ["Infinitive","Imperative","English"], rows: [
      ["vänta","Vänta!","Wait!"],["komma","Kom!","Come!"],["titta","Titta!","Look!"],["lyssna","Lyssna!","Listen!"],["skriva","Skriv!","Write!"],["stänga","Stäng dörren!","Close the door!"],["sätta sig","Sätt dig!","Sit down!"],["glömma","Glöm inte!","Don't forget!"]
    ]},
    examples: [["Kom hit!","Come here!"],["Vänta lite, tack.","Wait a moment, please."],["Kan du stänga fönstret?","Can you close the window?"],["Skulle du kunna hjälpa mig?","Could you help me?"],["Ta gärna en bulle!","Do have a bun!"]],
    tip: "'Ta gärna…' and 'Sätt dig gärna' are friendly invitations, not commands.",
    mistake: "'Köpa mjölk!' ✗ → 'Köp mjölk!' ✓ (group 2 drops the -a).",
    quiz: [["Imperative of 'skriva'",["Skriva!","Skriv!","Skriver!"],1,"Present skriver − er = skriv."],["Imperative of 'vänta'",["Vänt!","Vänta!","Väntar!"],1,"Group 1 = infinitive."],["Polite request",["Ge mig vatten.","Kan du ge mig lite vatten?","Du ger vatten."],1,"Question = polite."]],
    tools: ["verbs"] },

  // ═════════════ B1 ═════════════
  { id: "subclauses", level: "B1", title: "Subordinate clauses & BIFF", sub: "att, som, när, om, eftersom… where does 'inte' go?",
    intro: "In subordinate clauses there is NO inversion, and sentence adverbs (inte, aldrig, alltid…) come BEFORE the verb. Remember BIFF: 'Bisats: Inte Före Finit verb'.",
    rules: [
      "Main clause: Han kommer <b>inte</b>. → Subordinate: Jag vet att han <b>inte kommer</b>.",
      "Sub-clause order: conjunction + subject + adverb + verb + rest: …eftersom jag <b>aldrig har</b> varit där.",
      "If the sentence STARTS with a subordinate clause, it counts as position 1 → the main verb comes next: <b>När jag kom hem, åt jag.</b>",
      "Common subordinators: att, som, om, när, medan, innan, efter att, eftersom, därför att, fast, fastän, trots att, så att, tills, sedan, om (whether), där, vad, vem, hur.",
      "Indirect questions are subordinate: Jag undrar <b>om han inte</b> kommer. Vet du <b>var hon bor</b>?"
    ],
    table: { cols: ["Main clause","Subordinate clause"], rows: [
      ["Hon är inte hemma.","…att hon inte är hemma."],["Vi har aldrig sett det.","…eftersom vi aldrig har sett det."],["Han röker alltid.","…om han alltid röker."],["I dag jobbar jag inte.","…när jag inte jobbar."],["Kommer du?","Jag undrar om du kommer."],["Var bor hon?","Vet du var hon bor?"]
    ]},
    examples: [["Jag tror att han inte kommer.","I think that he isn't coming."],["Hon stannade hemma eftersom hon inte mådde bra.","She stayed at home because she wasn't feeling well."],["Om det regnar, stannar vi inne.","If it rains, we'll stay in."],["När jag var liten, bodde jag i Kerala.","When I was little, I lived in Kerala."],["Kan du säga var stationen ligger?","Can you tell me where the station is?"]],
    tip: "Practise: take any 'inte' sentence and put 'Jag vet att…' in front. Move 'inte' before the verb.",
    mistake: "'…eftersom jag har inte tid' ✗ → '…eftersom jag inte har tid' ✓.",
    quiz: [["Correct:",["…att jag kan inte komma.","…att jag inte kan komma.","…att inte jag kan komma."],1,"BIFF: inte before the finite verb."],["'When I came home, I ate.'",["När jag kom hem, jag åt.","När jag kom hem, åt jag.","När kom jag hem, åt jag."],1,"Sub-clause = position 1 → verb next."],["'Do you know where she lives?'",["Vet du var bor hon?","Vet du var hon bor?","Vet du hon bor var?"],1,"Indirect question: no inversion."]],
    tools: ["builder"] },

  { id: "pluperfect", level: "B1", title: "Pluperfect & conditional", sub: "hade gjort, skulle göra, om jag hade…",
    intro: "Pluperfect (hade + supine) = 'had done', an action before another past action. Conditional (skulle + infinitive) = 'would do'. Together they build hypothetical sentences.",
    rules: [
      "Pluperfect: <b>hade + supine</b>: När jag kom, hade de redan ätit.",
      "Conditional: <b>skulle + infinitive</b>: Jag skulle köpa ett hus om jag hade pengar.",
      "Unreal present: <b>Om</b> + preteritum, <b>skulle</b> + inf.: Om jag var rik, skulle jag resa jorden runt.",
      "Unreal past: <b>Om</b> + hade + supine, <b>skulle ha</b> + supine (or hade + supine): Om jag hade vetat, skulle jag ha kommit / hade jag kommit.",
      "Wishes: <b>Jag önskar att</b> jag hade mer tid. <b>Tänk om</b> … (What if…)",
      "Polite: Skulle du kunna…? Jag skulle vilja…"
    ],
    table: { cols: ["Tense","Form","Example"], rows: [
      ["Pluperfect","hade + supine","Jag hade ätit."],["Conditional","skulle + inf.","Jag skulle äta."],["Cond. perfect","skulle ha + supine","Jag skulle ha ätit."],["Unreal present","Om + past, skulle + inf.","Om jag hade tid, skulle jag läsa mer."],["Unreal past","Om + hade + sup., hade + sup.","Om jag hade vetat, hade jag kommit."]
    ]},
    examples: [["Tåget hade redan gått när vi kom.","The train had already left when we arrived."],["Jag skulle gärna följa med.","I would gladly come along."],["Om jag var du, skulle jag ringa henne.","If I were you, I would call her."],["Om vi hade åkt tidigare, hade vi hunnit.","If we had left earlier, we would have made it."]],
    tip: "Swedish uses 'Om jag var…' (if I was) where English says 'if I were'.",
    mistake: "'Om jag skulle ha pengar, skulle jag…' is heard but 'Om jag hade pengar, skulle jag…' is better.",
    quiz: [["'I had already eaten.'",["Jag har redan ätit.","Jag hade redan ätit.","Jag skulle redan äta."],1,"hade + supine."],["'If I had time, I would read more.'",["Om jag har tid, läser jag mer.","Om jag hade tid, skulle jag läsa mer.","Om jag skulle tid, hade jag läst."],1,"Unreal present."],["'would have come'",["skulle kommit","skulle ha kommit","hade komma"],1,"skulle ha + supine."]],
    tools: ["verbs","tense"] },

  { id: "passive", level: "B1", title: "The passive: -s, bli, vara", sub: "Huset byggdes 1920",
    intro: "Swedish forms the passive in three ways. The s-passive is the most common in writing; bli + participle is common in speech.",
    rules: [
      "<b>s-passive</b>: add -s to the active form: säljer → säljs (present drops -er/-r + s: sälj<b>s</b>; skrivs), sålde → såldes, har sålts.",
      "Present s-passive: group 1: pratas; group 2: köps, stängs; group 3: tros; group 4: skrivs, ses.",
      "<b>bli + past participle</b>: Han blev påkörd. Huset blev sålt. (Focus on the change/event.)",
      "<b>vara + past participle</b>: Dörren är stängd. Huset är sålt. (Focus on the state.)",
      "The agent: <b>av</b>: Boken skrevs av Selma Lagerlöf.",
      "Deponent verbs look passive but are active: hoppas, finnas, trivas, andas, minnas."
    ],
    table: { cols: ["Active","s-passive","bli-passive"], rows: [
      ["De bygger huset.","Huset byggs.","Huset blir byggt."],["De byggde huset.","Huset byggdes.","Huset blev byggt."],["De har byggt huset.","Huset har byggts.","Huset har blivit byggt."],["Man säljer biljetter här.","Biljetter säljs här.","–"],["Någon stal min cykel.","Min cykel stals.","Min cykel blev stulen."]
    ]},
    examples: [["Svenska talas av tio miljoner människor.","Swedish is spoken by ten million people."],["Vasaskeppet byggdes på 1620-talet.","The Vasa ship was built in the 1620s."],["Butiken stängs klockan sex.","The shop is closed at six."],["Han blev bjuden på festen.","He was invited to the party."],["Det måste göras i dag.","It must be done today."]],
    tip: "After modals use s-passive infinitive: kan göras, måste betalas, ska skickas.",
    mistake: "Confusing 'är stängd' (is closed, state) with 'stängs' (is being closed / closes).",
    quiz: [["'The book was written in 1950.'",["Boken skrev 1950.","Boken skrevs 1950.","Boken har skriva 1950."],1,"Past s-passive."],["'It must be paid today.'",["Det måste betala i dag.","Det måste betalas i dag.","Det måste betalt i dag."],1,"modal + inf + s."],["State: 'The door is locked.'",["Dörren låses.","Dörren är låst.","Dörren låste."],1,"vara + participle = state."]],
    tools: ["verbs"] },

  { id: "particles", level: "B1", title: "Particle verbs", sub: "tycka om, ge upp, hålla med",
    intro: "Particle verbs combine a verb with a stressed particle that changes the meaning, like English phrasal verbs. The particle is STRESSED in speech.",
    rules: [
      "The particle comes right after the verb (or after subject in inversion): Jag <b>tycker om</b> dig. I dag <b>ger</b> jag inte <b>upp</b>.",
      "'inte' goes between verb and particle in main clauses: Jag tycker <b>inte</b> om fisk.",
      "In participles the particle often becomes a prefix: hälsa på → påhälsad; stänga av → avstängd; köra över → överkörd.",
      "Meaning changes: hälsa (greet) → hälsa på (visit); tycka (think) → tycka om (like); gå (walk) → gå ut (go out) / gå av (get off) / gå bort (pass away)."
    ],
    table: { cols: ["Particle verb","English","Example"], rows: [
      ["tycka om","like","Jag tycker om kaffe."],["ge upp","give up","Ge inte upp!"],["hålla med","agree","Jag håller med dig."],["hälsa på","visit","Vi hälsar på mormor."],["stänga av","turn off","Stäng av tv:n."],["sätta på","turn on","Sätt på radion."],["ta med","bring","Ta med en jacka."],["komma ihåg","remember","Kommer du ihåg mig?"],["hitta på","make up","Han hittade på en ursäkt."],["se ut","look (like)","Du ser trött ut."],["säga upp sig","resign","Hon sa upp sig."],["ta hand om","take care of","Ta hand om dig!"]
    ]},
    examples: [["Jag håller inte med.","I don't agree."],["Kom ihåg att låsa dörren!","Remember to lock the door!"],["Vi gick ut och åt i går.","We went out to eat yesterday."],["Han ser ut som sin pappa.","He looks like his dad."]],
    tip: "Particles are stressed. Saying 'tycka OM' correctly also makes you sound more natural.",
    mistake: "'Jag tycker om inte fisk' ✗ → 'Jag tycker inte om fisk' ✓.",
    quiz: [["'I don't like fish'",["Jag tycker om inte fisk.","Jag tycker inte om fisk.","Jag inte tycker om fisk."],1,"inte between verb and particle."],["'hälsa på' means…",["greet","visit","welcome"],1,"Particle changes meaning."],["'Turn off the light!'",["Stäng av ljuset!","Stäng på ljuset!","Sätt av ljuset!"],0,"stänga av = turn off."]],
    tools: ["verbs"] },

  { id: "relative", level: "B1", title: "Relative clauses & sin/hans", sub: "som, vars, där, vilket",
    intro: "Use 'som' for who/which/that. Learn 'sin' vs 'hans', a classic Swedish trap.",
    rules: [
      "<b>som</b> = who / which / that: Mannen <b>som</b> bor här är läkare.",
      "Som can be dropped when it's the object: Boken (som) jag läser är bra.",
      "<b>vars</b> = whose: Kvinnan vars bil blev stulen…",
      "<b>där</b> = where: Staden där jag föddes…",
      "<b>vilket</b> refers to a whole clause: Han kom sent, vilket irriterade alla.",
      "<b>sin/sitt/sina</b> = his/her/their OWN (owner = subject of the same clause). <b>hans/hennes/deras</b> = someone else's: Erik älskar <b>sin</b> fru (his own). Erik älskar <b>hans</b> fru (another man's!)."
    ],
    table: { cols: ["Sentence","Meaning"], rows: [
      ["Jag har en vän som bor i Oslo.","I have a friend who lives in Oslo."],["Filmen (som) vi såg var bra.","The film (that) we saw was good."],["Mannen vars hund skäller…","The man whose dog barks…"],["Huset där jag växte upp…","The house where I grew up…"],["Anna träffade sin bror.","Anna met her (own) brother."],["Anna träffade hennes bror.","Anna met her (someone else's) brother."]
    ]},
    examples: [["Det är läraren som hjälpte mig.","That's the teacher who helped me."],["Han tog sin väska och gick.","He took his bag and left."],["Hon pratade med Lisa och hennes man.","She talked to Lisa and Lisa's husband."],["Det regnade, vilket var tråkigt.","It rained, which was boring."]],
    tip: "'Sin' can never be part of the subject: 'Sin bror är snäll' ✗ → 'Hans bror är snäll' ✓.",
    mistake: "'Han älskar hans fru' sounds like he loves another man's wife!",
    quiz: [["'Peter washes his (own) car.'",["Peter tvättar hans bil.","Peter tvättar sin bil.","Peter tvättar sitt bil."],1,"Own → sin (en-word)."],["'The woman who works here'",["Kvinnan vem jobbar här","Kvinnan som jobbar här","Kvinnan vilket jobbar här"],1,"som = who."],["'…whose car was stolen'",["…som bil stals","…vars bil stals","…vems bil stals"],1,"vars = whose."]],
    tools: ["words:Pronouns"] },

  { id: "connectors", level: "B1", title: "Connecting ideas", sub: "eftersom, därför, trots att, dessutom",
    intro: "Linking words make your Swedish sound mature. Know whether each one is a conjunction (sub-clause order) or an adverb (triggers V2 inversion).",
    rules: [
      "<b>eftersom / därför att</b> (because) start sub-clauses: …eftersom jag inte hade tid.",
      "<b>därför</b> (therefore) is an adverb → inversion: Jag var sjuk, <b>därför stannade jag</b> hemma.",
      "<b>men, och, eller, så, för</b> join main clauses: no effect on word order.",
      "Contrast: <b>men</b>, <b>trots att</b> (sub-clause), <b>ändå</b> (adverb), <b>däremot</b>, <b>å ena sidan … å andra sidan</b>.",
      "Adding: <b>dessutom</b>, <b>också</b>, <b>även</b>, <b>förutom</b>. Sequencing: <b>först, sedan, därefter, till sist</b>."
    ],
    table: { cols: ["Word","Type","Example"], rows: [
      ["eftersom","subordinator","Jag stannar hemma eftersom jag är sjuk."],["därför","adverb (V2)","Jag är sjuk, därför stannar jag hemma."],["trots att","subordinator","Trots att det regnade, gick vi ut."],["ändå","adverb","Det regnade, men vi gick ut ändå."],["dessutom","adverb (V2)","Det är billigt. Dessutom är det gott."],["å andra sidan","adverbial","Å andra sidan är det dyrt."]
    ]},
    examples: [["Först läser jag texten, sedan svarar jag på frågorna.","First I read the text, then I answer the questions."],["Hon är trött, men hon jobbar ändå.","She's tired, but she's working anyway."],["Trots att han är ny, kan han mycket.","Although he's new, he knows a lot."],["Lägenheten är stor. Dessutom ligger den centralt.","The apartment is big. Besides, it's central."]],
    tip: "Write a 5-sentence paragraph about your week using först, sedan, eftersom, men, till sist.",
    mistake: "'Därför jag stannade hemma' ✗ → 'Därför stannade jag hemma' ✓.",
    quiz: [["'Therefore I stayed at home.'",["Därför jag stannade hemma.","Därför stannade jag hemma.","Eftersom stannade jag hemma."],1,"därför = adverb → V2."],["'Even though it was cold…'",["Trots att det var kallt…","Trots det var kallt…","Ändå att det var kallt…"],0,"trots att + clause."],["Which word means 'besides/moreover'?",["däremot","dessutom","därför"],1,"dessutom = moreover."]],
    tools: ["words:Conjunctions"] },

  { id: "indirect", level: "B1", title: "Reported speech", sub: "Han sa att han var trött",
    intro: "Reported speech uses 'att' (statements) or 'om' (yes/no questions) and normally shifts tense back after a past reporting verb.",
    rules: [
      "Statement: 'Jag är trött.' → Han sa <b>att</b> han <b>var</b> trött.",
      "Yes/no question: 'Kommer du?' → Hon frågade <b>om</b> jag <b>kom</b>.",
      "Wh-question: 'Var bor du?' → Han undrade <b>var</b> jag <b>bodde</b>.",
      "Tense shift: är → var, har gjort → hade gjort, ska → skulle, kommer att → skulle.",
      "BIFF applies: Hon sa att hon <b>inte</b> kunde komma."
    ],
    table: { cols: ["Direct","Reported"], rows: [
      ["'Jag bor i Lund.'","Hon sa att hon bodde i Lund."],["'Har du ätit?'","Han frågade om jag hade ätit."],["'Vi ska flytta.'","De sa att de skulle flytta."],["'Varför är du sen?'","Chefen undrade varför jag var sen."],["'Jag kan inte.'","Han sa att han inte kunde."]
    ]},
    examples: [["Läraren sa att provet var lätt.","The teacher said the test was easy."],["Jag frågade om hon ville följa med.","I asked if she wanted to come along."],["Han berättade att han hade fått jobbet.","He said he had got the job."]],
    tip: "Use 'om' (if/whether) only for yes/no questions; otherwise keep the question word.",
    mistake: "'Han frågade om var jag bodde' ✗ → 'Han frågade var jag bodde' ✓.",
    quiz: [["'Are you hungry?' → She asked…",["att jag var hungrig","om jag var hungrig","var jag hungrig"],1,"Yes/no → om."],["'I will come' → He said that he…",["ska komma","skulle komma","kommer komma"],1,"ska → skulle."],["Correct BIFF:",["…att hon kunde inte komma","…att hon inte kunde komma","…att inte hon kunde komma"],1,"inte before finite verb."]],
    tools: ["tense"] },

  // ═════════════ B2 ═════════════
  { id: "participles", level: "B2", title: "Participles", sub: "en stängd dörr, en leende kvinna",
    intro: "Past participles act like adjectives (they agree), present participles end in -ande/-ende and work as adjectives, adverbs or nouns.",
    rules: [
      "Past participle from supine: group 1 -ad/-at/-ade (målad, målat, målade); group 2 -d/-t/-da (stängd, stängt, stängda) or -t/-t/-ta (köpt, köpt, köpta); group 3 -dd/-tt/-dda (sydd, sytt, sydda); group 4 -en/-et/-na (skriven, skrivet, skrivna).",
      "Present participle: stem + <b>-ande</b> (or <b>-ende</b> after a long vowel): leka → lekande, gå → gående, le → leende.",
      "Present participles never change: en leende kvinna, ett leende barn, leende barn.",
      "Often adverbs: Han kom springande (He came running). Nouns: en studerande, de resande."
    ],
    table: { cols: ["Verb","Participle (en / ett / pl.)","Example"], rows: [
      ["måla","målad / målat / målade","ett nymålat hus"],["stänga","stängd / stängt / stängda","Affären är stängd."],["köpa","köpt / köpt / köpta","köpta biljetter"],["skriva","skriven / skrivet / skrivna","ett skrivet prov"],["bjuda","bjuden / bjudet / bjudna","Vi är bjudna."],["spännande","(no change)","en spännande bok"],["gå","gående","en gående person"]
    ]},
    examples: [["Brevet är skrivet på svenska.","The letter is written in Swedish."],["Alla biljetter är sålda.","All tickets are sold."],["Hon kom springande.","She came running."],["Det var en spännande match.","It was an exciting match."]],
    tip: "Participle = adjective → it agrees: en stängd dörr, ett stängt fönster, stängda dörrar.",
    mistake: "'Huset är sålde' ✗ → 'Huset är sålt' ✓ (ett-form).",
    quiz: [["'The window is closed.' (ett fönster)",["Fönstret är stängd.","Fönstret är stängt.","Fönstret är stängda."],1,"ett → -t."],["'written letters'",["skrivna brev","skrivet brev","skriven brev"],0,"Plural → -na."],["Present participle of 'le'",["leande","leende","lede"],1,"Long vowel → -ende."]],
    tools: ["verbs"] },

  { id: "particles2", level: "B2", title: "Modal particles: ju, väl, nog, ändå", sub: "The small words that carry attitude",
    intro: "Native speakers constantly use tiny words to signal attitude, shared knowledge or uncertainty. Mastering them is a huge step towards sounding natural.",
    rules: [
      "<b>ju</b> = 'as we both know': Det är ju fredag! (It's Friday, you know!)",
      "<b>väl</b> = 'I assume / surely': Du kommer väl? (You're coming, right?)",
      "<b>nog</b> = 'probably': Det blir nog bra.",
      "<b>ändå</b> = 'still / anyway / after all': Vi kan ju gå ändå.",
      "<b>visst</b> = 'certainly / isn't it': Visst är det vackert? / Ja visst!",
      "<b>då</b> = softener in questions/commands: Vad gör du då? Kom då!",
      "<b>väl</b> + negation in questions softens: Du är väl inte sjuk? (You're not ill, are you?)"
    ],
    table: { cols: ["Particle","Example","Nuance"], rows: [
      ["ju","Hon är ju läkare.","as you know"],["väl","Det är väl okej?","I assume / right?"],["nog","Han kommer nog snart.","probably"],["ändå","Det gick bra ändå.","after all"],["visst","Visst är hon söt!","isn't she just"],["då","Men gör det då!","well then"],["minsann","Det var minsann inte lätt.","indeed (emphatic)"]
    ]},
    examples: [["Vi har ju redan pratat om det.","We've already talked about it, after all."],["Du har väl ätit?","You've eaten, haven't you?"],["Det regnar nog i morgon.","It'll probably rain tomorrow."],["Visst kan du hjälpa mig?","You can help me, can't you?"]],
    tip: "Listen for 'ju' in Swedish podcasts: you'll hear it every few sentences.",
    mistake: "Overusing 'ju' can sound condescending ('as everyone knows…'). Use it with shared facts.",
    quiz: [["'You're coming, right?'",["Du kommer ju?","Du kommer väl?","Du kommer nog?"],1,"väl = seeking confirmation."],["'It'll probably be fine.'",["Det blir ju bra.","Det blir nog bra.","Det blir väl bra!"],1,"nog = probably."],["Shared knowledge: 'It's Sunday, you know!'",["Det är ju söndag!","Det är nog söndag!","Det är ändå söndag!"],0,"ju = as we both know."]],
    tools: ["words:Adverbs"] },

  { id: "register", level: "B2", title: "Formal vs informal Swedish", sub: "Email, speech, authorities",
    intro: "Swedish is generally informal, but writing to authorities, job applications and reports uses a more formal register with nominalisations and set phrases.",
    rules: [
      "Spoken forms: <b>mej, dej, sej</b> (written mig, dig, sig); <b>dom</b> (de/dem); <b>sa</b> (sade); <b>la</b> (lade); <b>nåt</b> (något).",
      "Formal emails: <b>Hej / Hej [Namn]</b> (still OK!), <b>Med vänliga hälsningar</b> (Kind regards), <b>Vänligen</b> (Please), <b>Bifogar</b> (I attach).",
      "Formal words: erhålla (få), avse (gälla), samt (och), emellertid (men), därmed, således.",
      "Nominalisation: 'Vi beslutade att…' → 'Beslutet togs att…'. 'De har utvecklat…' → 'Utvecklingen av…'.",
      "Polite distance: use passive or 'man' instead of 'du': Blanketten ska skickas in senast… / Man ombeds…"
    ],
    table: { cols: ["Informal","Formal","English"], rows: [
      ["få","erhålla","receive"],["och","samt","and"],["men","emellertid","however"],["om","angående / beträffande","regarding"],["fixa","ordna / åtgärda","arrange / fix"],["kolla","kontrollera","check"],["Hej då!","Med vänliga hälsningar","Kind regards"],["Tack för svaret!","Tack för ert snabba svar.","Thank you for your quick reply."]
    ]},
    examples: [["Jag skriver angående min ansökan.","I am writing regarding my application."],["Vänligen kontakta oss senast den 5 maj.","Please contact us by 5 May at the latest."],["Bifogat finner ni mitt CV.","Please find my CV attached."],["Ärendet har emellertid ännu inte behandlats.","The matter has, however, not yet been processed."]],
    tip: "Read Skatteverket or Försäkringskassan pages: perfect real-world formal Swedish.",
    mistake: "Using 'Bästa hälsningar'. Fine, but 'Med vänliga hälsningar' (MVH) is the safe default.",
    quiz: [["Formal word for 'and' (lists)",["plus","samt","så"],1,"samt = and (formal)."],["Standard email closing",["Puss och kram","Med vänliga hälsningar","Hej då"],1,"MVH."],["Formal 'regarding'",["angående","om att","kolla"],0,"angående / beträffande."]],
    tools: ["phrases"] },

  { id: "idioms", level: "B2", title: "Idioms & culture", sub: "Speak like a Swede",
    intro: "Idioms open the door to Swedish humour and culture. Many involve food, animals and nature.",
    rules: [
      "Learn idioms with context: who says it, when, and the tone.",
      "Many idioms use definite forms and fixed word order. Don't modify them.",
      "Cultural concepts: <b>lagom</b> (just right), <b>fika</b> (coffee break), <b>allemansrätten</b> (right to roam), <b>jantelagen</b> (don't think you're special), <b>mys</b> (cosiness), <b>fredagsmys</b>.",
      "Swedes value understatement: 'Inte så dumt' (not bad at all) is high praise!"
    ],
    table: { cols: ["Idiom","Literal","Meaning"], rows: [
      ["Det är ingen ko på isen.","There's no cow on the ice.","No rush."],["glida in på en räkmacka","slide in on a shrimp sandwich","have it easy"],["ha tummen mitt i handen","have the thumb in the mid hand","be clumsy"],["Det ligger en hund begraven.","A dog is buried there.","Something's fishy."],["lägga rabarber på","put rhubarb on","claim something"],["inte så dumt","not so stupid","pretty good"],["Nu har du skägget i brevlådan.","Now you have the beard in the letterbox.","You're in a fix."]
    ]},
    examples: [["Ta det lugnt, det är ingen ko på isen.","Take it easy, there's no rush."],["Han har glidit in på en räkmacka hela livet.","He's had it easy all his life."],["Det här kaffet är inte så dumt!","This coffee isn't bad at all!"]],
    tip: "The Phrasebook has a whole idiom section with audio.",
    mistake: "Translating English idioms literally, e.g. 'It's raining cats and dogs'. Swedish: Det regnar småspik / Det öser ner.",
    quiz: [["'Det är ingen ko på isen' means…",["There's a problem","There's no rush","It's cold"],1,"No hurry."],["'Inte så dumt!' is…",["an insult","praise","a question"],1,"Swedish understatement."],["'ha tummen mitt i handen' =",["be clumsy","be lucky","be rich"],0,"Clumsy."]],
    tools: ["phrases"] },

  // ═════════════ C1 ═════════════
  { id: "wordformation", level: "C1", title: "Compound words & word formation", sub: "Build thousands of words from roots",
    intro: "Swedish freely combines words into compounds and uses prefixes/suffixes systematically. Recognise the parts and you can understand words you've never seen.",
    rules: [
      "Compounds: the LAST part decides meaning and gender: en sjuk + ett hus → ett sjukhus; ett barn + en vagn → en barnvagn.",
      "Linking -s- or vowel changes: arbet<b>s</b>plats, kyrk<b>o</b>gård, gat<b>u</b>kök, dag<b>s</b>tidning.",
      "Prefixes: <b>o-</b> (not): olycklig; <b>miss-</b>: missförstå; <b>åter-</b>: återvinna; <b>för-</b>: förklara; <b>be-</b>: betala, bestämma.",
      "Suffixes: <b>-het</b> (quality): frihet; <b>-ning</b> (action): träning; <b>-are</b> (person): lärare; <b>-lig</b> (adj.): vänlig; <b>-bar</b> (-able): läsbar; <b>-skap</b>: vänskap; <b>-else</b>: rörelse.",
      "Stress: compounds have the main stress on the first part and accent 2."
    ],
    table: { cols: ["Parts","Compound","English"], rows: [
      ["sjuk + hus","sjukhus","hospital"],["arbete + s + plats","arbetsplats","workplace"],["kyrka + o + gård","kyrkogård","cemetery"],["o + möjlig","omöjlig","impossible"],["åter + vinna","återvinning","recycling"],["vän + skap","vänskap","friendship"],["läsa + bar","läsbar","readable"],["miljö + vänlig","miljövänlig","eco-friendly"]
    ]},
    examples: [["Han är otroligt hjälpsam.","He is incredibly helpful."],["Vi sorterar för återvinning.","We sort for recycling."],["Hon har en tillsvidareanställning.","She has a permanent employment contract."],["Det är en ohållbar situation.","It is an unsustainable situation."]],
    tip: "Break long words into parts from the end: arbets-förmedling (employment-service).",
    mistake: "Writing compounds as two words ('sär skrivning'): 'en röd vin flaska' ✗ → 'en rödvinsflaska' ✓. Split compounds can change meaning!",
    quiz: [["Gender of 'barnvagn' (barn + en vagn)",["en","ett"],0,"Last part decides: en vagn."],["'unhappy' =",["missglad","olycklig","avlycklig"],1,"o- = un-."],["Suffix for '-able'",["-het","-bar","-skap"],1,"läsbar, drickbar."]],
    tools: ["words:Nouns"] },

  { id: "style", level: "C1", title: "Advanced style & precision", sub: "Nominalisation, emphasis, cleft sentences",
    intro: "At advanced level, focus on precision and flow: emphasis structures, sophisticated connectors and varied sentence starts.",
    rules: [
      "Cleft for emphasis: <b>Det är … som …</b>: Det var Anna som ringde (It was Anna who called).",
      "Front the important info (V2 lets you): <b>Det här</b> förstår jag inte. <b>Aldrig</b> har jag sett något liknande.",
      "Varied connectors: <b>följaktligen, därmed, således, i synnerhet, framför allt, med andra ord, sammanfattningsvis</b>.",
      "Hedging: <b>torde</b> (is likely to), <b>förefaller</b> (appears), <b>i viss mån</b> (to some extent).",
      "Agreement nuance: <b>visserligen … men</b> (admittedly … but)."
    ],
    table: { cols: ["Structure","Example","English"], rows: [
      ["Det är … som","Det är språket som är nyckeln.","It's the language that is the key."],["Fronting","Det minns jag tydligt.","That I remember clearly."],["visserligen … men","Visserligen är det dyrt, men det är värt det.","Admittedly it's expensive, but worth it."],["torde","Det torde bli förseningar.","There are likely to be delays."],["sammanfattningsvis","Sammanfattningsvis kan man säga att…","In summary one can say that…"],["i synnerhet","Jag gillar musik, i synnerhet jazz.","I like music, especially jazz."]
    ]},
    examples: [["Det var först i Sverige som jag förstod värdet av fika.","It was only in Sweden that I understood the value of fika."],["Med andra ord måste vi tänka om.","In other words, we have to rethink."],["Förslaget förefaller rimligt men kräver ytterligare utredning.","The proposal seems reasonable but requires further investigation."]],
    tip: "Read DN Debatt or SvD opinion pieces and collect connectors in a notebook.",
    mistake: "Starting every sentence with the subject. Vary position 1 (time, place, object) to sound fluent.",
    quiz: [["Emphasise 'Anna': 'It was Anna who called.'",["Anna var som ringde.","Det var Anna som ringde.","Det ringde Anna som."],1,"Cleft: det är/var … som."],["'Admittedly … but'",["visserligen … men","därför … så","både … och"],0,"Concession."],["Formal 'is likely to'",["torde","brukar","orkar"],0,"torde = likely (formal)."]],
    tools: ["read"] }
];
