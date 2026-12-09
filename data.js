/* ============================================================
   moamen-english — curriculum data
   كل وحدة كائن مستقل. لإضافة وحدة جديدة: أضف ملف بيانات
   وأضف الكائن إلى قائمة units في نهاية الملف.
   ============================================================ */
window.CURRICULUM = {
  site: {
    student: "مؤمن",
    grade: "الصف الأول الإعدادي",
    subject: "اللغة الإنجليزية",
    credit: "إعداد د. محمد حمدي",
    creditEn: "Prepared by Dr. Mohamed Hamdy"
  },
  units: []
};

/* ------------------------------------------------------------
   UNIT 1 — Lessons 1 & 2
   My Learning Journey · Learning Challenges and Solutions
   (SB pages 28–31, 79–81, 84–85)
   ------------------------------------------------------------ */
CURRICULUM.units.push({
  id: "u1",
  code: "1",
  title: "الوحدة الأولى",
  subtitle: "رحلتي في التعلّم · تحديات التعلّم وحلولها",
  en: "Unit 1 · Lessons 1 & 2",
  lessons: [
    { n: "Lesson 1", en: "My Learning Journey", ar: "رحلتي في التعلّم" },
    { n: "Lesson 2", en: "Learning Challenges and Solutions", ar: "تحديات التعلّم وحلولها" }
  ],
  pages: "SB pages 28–31 · 79–85",

  /* ---------- 1. المفردات ---------- */
  vocabGroups: [
    { id: "key", label: "Key Vocabulary", ar: "المفردات الأساسية" },
    { id: "l1", label: "Lesson 1", ar: "الدرس الأول" },
    { id: "l2", label: "Lesson 2", ar: "الدرس الثاني" }
  ],
  vocab: [
    { id: "v01", g: "key", w: "auditory", form: "(adj)", ar: "سمعي" },
    { id: "v02", g: "key", w: "kinesthetic", form: "(adj)", ar: "حركي" },
    { id: "v03", g: "key", w: "visual", form: "(adj)", ar: "بصري" },
    { id: "v04", g: "key", w: "hands-on activities", form: "(n)", ar: "أنشطة تطبيقية" },
    { id: "v05", g: "key", w: "organize", form: "(d) (v)", ar: "ينظم" },
    { id: "v06", g: "key", w: "review", form: "(v) (n)", ar: "يراجع / مراجعة" },
    { id: "v07", g: "key", w: "mind maps", form: "(n)", ar: "خرائط ذهنية" },
    { id: "v08", g: "key", w: "explanation", form: "(n)", ar: "تفسير / توضيح" },
    { id: "v09", g: "key", w: "techniques", form: "(n)", ar: "تقنيات / أساليب" },
    { id: "v10", g: "key", w: "regularly", form: "(adv)", ar: "بانتظام" },
    { id: "v11", g: "key", w: "improve", form: "(d) (v)", ar: "يحسن" },
    { id: "v12", g: "key", w: "charts", form: "(n)", ar: "مخططات / رسوم بيانية" },

    { id: "v13", g: "l1", w: "expression", form: "(n)", ar: "تعبير" },
    { id: "v14", g: "l1", w: "avoid", form: "(ed) (v)", ar: "يتجنب" },
    { id: "v15", g: "l1", w: "sight", form: "(n)", ar: "حاسة البصر" },
    { id: "v16", g: "l1", w: "neat", form: "(adj)", ar: "منظم / مهندم" },
    { id: "v17", g: "l1", w: "memorize", form: "(d) (v)", ar: "يحفظ / يتذكر (عن ظهر قلب)" },
    { id: "v18", g: "l1", w: "distractions", form: "(n)", ar: "مشتتات" },
    { id: "v19", g: "l1", w: "experiments", form: "(n)", ar: "تجارب (علمية)" },
    { id: "v20", g: "l1", w: "methods = styles", form: "(n)", ar: "طريقة / وسائل" },
    { id: "v21", g: "l1", w: "challenge", form: "(n)", ar: "تحدي" },
    { id: "v22", g: "l1", w: "passion", form: "(n)", ar: "شغف / اهتمام" },
    { id: "v23", g: "l1", w: "organized", form: "(adj)", ar: "منظم / مرتب" },
    { id: "v24", g: "l1", w: "physical", form: "(adj)", ar: "بدني" },
    { id: "v25", g: "l1", w: "suit", form: "(ed) (v)", ar: "يناسب / يلائم" },
    { id: "v26", g: "l1", w: "focus", form: "(ed) (v)", ar: "يركز" },

    { id: "v27", g: "l2", w: "individually", form: "(adv)", ar: "بشكل فردي" },
    { id: "v28", g: "l2", w: "competition", form: "(n)", ar: "مسابقة" },
    { id: "v29", g: "l2", w: "research", form: "(ed) (v), (n)", ar: "يبحث / بحث" },
    { id: "v30", g: "l2", w: "unforgettable", form: "(adj)", ar: "لا يُنسى" },
    { id: "v31", g: "l2", w: "revise", form: "(d) (v)", ar: "يراجع" },
    { id: "v32", g: "l2", w: "enjoyable", form: "(adj)", ar: "ممتع" },
    { id: "v33", g: "l2", w: "experience", form: "(n)", ar: "خبرة سابقة / حياة" },
    { id: "v34", g: "l2", w: "schedule", form: "(n)", ar: "جدول أو برنامج محدد للمواعيد" },
    { id: "v35", g: "l2", w: "folder", form: "(n)", ar: "مجلد / حافظة" }
  ],

  /* Pop Quiz — SB p.79 */
  popQuiz: {
    words: ["charts", "organize", "regularly", "hands-on"],
    items: [
      { id: "p1", before: "Science classes often include", after: "activities to help students learn.", answer: "hands-on" },
      { id: "p2", before: "We should", after: "our time wisely before exams.", answer: "organize" },
      { id: "p3", before: "The teacher used", after: "to show the data.", answer: "charts" }
    ]
  },

  /* ---------- 2. Study these definitions ---------- */
  definitions: [
    { id: "d1", w: "visual", def: "related to sight and seeing", ar: "بصري: مرتبط بالبصر والرؤية" },
    { id: "d2", w: "auditory", def: "related to hearing things", ar: "سمعي: مرتبط بسماع الأشياء" },
    { id: "d3", w: "kinesthetic", def: "related to hands-on activities and physical actions", ar: "حركي: مرتبط بالأنشطة التطبيقية والأفعال البدنية" },
    { id: "d4", w: "organize", def: "to arrange or put things in a particular order or a neat way", ar: "ينظم: يرتب الأشياء بترتيب معين أو بطريقة مرتبة" },
    { id: "d5", w: "mind maps", def: "a visual tool used to organize information", ar: "خرائط ذهنية: أداة بصرية تُستخدم لتنظيم المعلومات" },
    { id: "d6", w: "techniques", def: "special methods or ways of doing something", ar: "تقنيات: أساليب أو طرق خاصة لعمل شيء" },
    { id: "d7", w: "improve", def: "to make something better", ar: "يحسن: يجعل الشيء أفضل" },
    { id: "d8", w: "successful", def: "achieving what you wanted to do / achieving your goals", ar: "ناجح: يحقق ما أراد عمله / يحقق أهدافه" },
    { id: "d9", w: "review", def: "looking at something again to remember it", ar: "مراجعة: النظر إلى الشيء مرة أخرى لتذكّره" },
    { id: "d10", w: "regularly", def: "doing something often at the same time", ar: "بانتظام: عمل الشيء كثيرًا في نفس الوقت" },
    { id: "d11", w: "challenges", def: "difficult tasks or problems that need effort to solve", ar: "تحديات: مهام أو مشكلات صعبة تحتاج إلى جهد لحلها" },
    { id: "d12", w: "charts", def: "diagrams that show information using bars, lines, or pictures", ar: "مخططات: رسوم توضح المعلومات بأعمدة أو خطوط أو صور" },
    { id: "d13", w: "experiments", def: "scientific tests to discover new information", ar: "تجارب: اختبارات علمية لاكتشاف معلومات جديدة" },
    { id: "d14", w: "explanations", def: "statements that make something clear", ar: "تفسيرات: عبارات تجعل الشيء واضحًا" }
  ],

  /* ---------- 3. Collocations ---------- */
  verbs: ["do", "have", "take", "build", "make", "organize", "avoid"],
  collocations: [
    { id: "c1", verb: "do", noun: "experiments", nounAr: "تجارب علمية", ar: "يجري تجارب علمية" },
    { id: "c2", verb: "do", noun: "hands-on activities", nounAr: "أنشطة تطبيقية", ar: "يقوم بعمل أنشطة تطبيقية" },
    { id: "c3", verb: "have", noun: "a goal", nounAr: "هدف", ar: "لديه هدف" },
    { id: "c4", verb: "have", noun: "notes", nounAr: "ملاحظات", ar: "يدون ملاحظات" },
    { id: "c5", verb: "take", noun: "breaks", nounAr: "فترات راحة", ar: "يأخذ فترات راحة" },
    { id: "c6", verb: "build", noun: "models", nounAr: "نماذج", ar: "يصنع / يبتكر نماذج" },
    { id: "c7", verb: "make", noun: "maps", nounAr: "خرائط", ar: "يصنع خرائط" },
    { id: "c8", verb: "make", noun: "charts", nounAr: "رسوم بيانية", ar: "يصنع رسوم بيانية" },
    { id: "c9", verb: "organize", noun: "study space", nounAr: "مكان الدراسة", ar: "ينظم مكان الدراسة" },
    { id: "c10", verb: "avoid", noun: "distractions", nounAr: "المشتتات", ar: "يتجنب المشتتات" }
  ],

  /* ---------- 4. Synonyms & Antonyms ---------- */
  synonyms: [
    { id: "s1", w: "unforgettable", wAr: "لا يُنسى", match: "memorable", matchAr: "يُذكر / لا يُنسى" },
    { id: "s2", w: "distractions", wAr: "مشتتات", match: "interruptions", matchAr: "مقاطعات" },
    { id: "s3", w: "suit", wAr: "يناسب / يلائم", match: "fit / match", matchAr: "يتناسب / يلائم" },
    { id: "s4", w: "memorize", wAr: "يحفظ عن ظهر قلب", match: "remember", matchAr: "يتذكر" },
    { id: "s5", w: "improve", wAr: "يحسن", match: "develop", matchAr: "يطور" }
  ],
  antonyms: [
    { id: "a1", w: "unforgettable", wAr: "لا يُنسى", match: "forgettable", matchAr: "سهل نسيانه" },
    { id: "a2", w: "distractions", wAr: "مشتتات", match: "focus", matchAr: "تركيز" },
    { id: "a3", w: "suit", wAr: "يناسب / يلائم", match: "mismatch", matchAr: "عدم توافق" },
    { id: "a4", w: "memorize", wAr: "يحفظ عن ظهر قلب", match: "forget", matchAr: "ينسى" },
    { id: "a5", w: "improve", wAr: "يحسن", match: "damage", matchAr: "يُحدث ضررًا" }
  ],

  /* ---------- 5. Prefixes & Suffixes ---------- */
  affixes: [
    { id: "x1", base: "forgettable", baseAr: "سهل النسيان", affix: "un-", kind: "prefix", fn: "تعطي عكس المعنى", result: "unforgettable", resultAr: "لا يُنسى" },
    { id: "x2", base: "success", baseAr: "نجاح", affix: "-ful", kind: "suffix", fn: "تحول الاسم لصفة", result: "successful", resultAr: "ناجح" },
    { id: "x3", base: "learn", baseAr: "يتعلم", affix: "-er", kind: "suffix", fn: "تحول الفعل لاسم", result: "learner", resultAr: "متعلم" },
    { id: "x4", base: "enjoy", baseAr: "يستمتع", affix: "-able", kind: "suffix", fn: "تحول الفعل لصفة", result: "enjoyable", resultAr: "ممتع" },
    { id: "x5", base: "distract", baseAr: "يشتت", affix: "-ion", kind: "suffix", fn: "تحول الفعل لاسم", result: "distraction", resultAr: "تشتيت" }
  ],
  affixQuiz: [
    { id: "xq1", q: "forgettable + un- =", options: ["unforgettable", "unforget", "forgettableun"], answer: 0, why: "البادئة un- تُضاف قبل الكلمة فتعطي عكس معناها: forgettable (سهل النسيان) ← unforgettable (لا يُنسى)." },
    { id: "xq2", q: "success + -ful =", options: ["succession", "successful", "successly"], answer: 1, why: "اللاحقة -ful تحوّل الاسم إلى صفة: success (نجاح) ← successful (ناجح)." },
    { id: "xq3", q: "learn + -er =", options: ["learner", "learnful", "learnion"], answer: 0, why: "اللاحقة -er تحوّل الفعل إلى اسم للشخص الذي يفعل الفعل: learn (يتعلم) ← learner (متعلم)." },
    { id: "xq4", q: "enjoy + -able =", options: ["enjoyer", "enjoyment", "enjoyable"], answer: 2, why: "اللاحقة -able تحوّل الفعل إلى صفة: enjoy (يستمتع) ← enjoyable (ممتع)." },
    { id: "xq5", q: "distract + -ion =", options: ["distraction", "distracter", "distractive"], answer: 0, why: "اللاحقة -ion تحوّل الفعل إلى اسم: distract (يشتت) ← distraction (تشتيت)." }
  ],

  /* ---------- 6. Irregular verbs ---------- */
  verbsIrregular: [
    { id: "iv1", present: "understand", past: "understood", pp: "understood", ar: "يفهم" },
    { id: "iv2", present: "draw", past: "drew", pp: "drawn", ar: "يرسم" },
    { id: "iv3", present: "build", past: "built", pp: "built", ar: "يبني" },
    { id: "iv4", present: "choose", past: "chose", pp: "chosen", ar: "يختار" },
    { id: "iv5", present: "become", past: "became", pp: "become", ar: "يصبح" }
  ],

  /* ---------- 7. Expressions & prepositions ---------- */
  expressions: [
    { id: "e1", en: "solve the problems", ar: "حل المشكلات" },
    { id: "e2", en: "away from", ar: "بعيدًا عن" },
    { id: "e3", en: "turn off", ar: "يفصل / يغلق جهازًا" },
    { id: "e4", en: "related to", ar: "مرتبط / متعلق بـ" },
    { id: "e5", en: "revise for ...", ar: "يراجع لـ ..." },
    { id: "e6", en: "at the same times", ar: "في نفس الأوقات" },
    { id: "e7", en: "get enough sleep", ar: "يحصل على قدر كافٍ من النوم" },
    { id: "e8", en: "change over time", ar: "يتطور مع مرور الوقت" },
    { id: "e9", en: "get better", ar: "يتحسن" },
    { id: "e10", en: "out loud", ar: "بصوت عالٍ" },
    { id: "e11", en: "stay focused", ar: "يحافظ على التركيز" },
    { id: "e12", en: "during the learning experience", ar: "أثناء تجربة التعلم" },
    { id: "e13", en: "step by step", ar: "خطوة بخطوة" },
    { id: "e14", en: "get ready for", ar: "يستعد لـ" }
  ],
  prepQuiz: [
    { id: "pq1", parts: ["away", ""], answer: "from", why: "نقول away from أي «بعيدًا عن»: keep the phone away from your desk." },
    { id: "pq2", parts: ["related", ""], answer: "to", why: "related to أي «مرتبط بـ»: This word is related to sight." },
    { id: "pq3", parts: ["revise", "..."], answer: "for", why: "نقول revise for the exam أي «يراجع للامتحان»: I revise for my exam." },
    { id: "pq4", parts: ["get ready", ""], answer: "for", why: "get ready for أي «يستعد لـ»: Get ready for the competition." },
    { id: "pq5", parts: ["", "the learning experience"], answer: "during", why: "during تعني «أثناء»: We take notes during the learning experience." },
    { id: "pq6", parts: ["step", "step"], answer: "by", why: "التعبير step by step أي «خطوة بخطوة»." },
    { id: "pq7", parts: ["turn", ""], answer: "off", why: "turn off أي «يُغلق جهازًا»: Turn off your phone to avoid distractions." }
  ],

  /* ---------- 8. Exercise on Vocabulary (SB p.85) ---------- */
  exercise: [
    {
      id: "ex1", tag: "المفردات الأساسية",
      stem: "Audio recordings help ___ learners revise.",
      options: ["auditory", "kinesthetic", "visual", "active"], answer: 0,
      ar: "التسجيلات الصوتية تساعد المتعلم ___ على المراجعة.",
      why: [
        "صحيح: audio معناها «صوت»، والمتعلم auditory هو الذي يتعلم بالسمع.",
        "خطأ: kinesthetic معناها «حركي»، وهو يتعلم بالحركة واللمس لا بالسمع.",
        "خطأ: visual معناها «بصري»، وهو يتعلم بالنظر والصور.",
        "خطأ: active معناها «نشيط»، وهي ليست نوعًا من أنواع التعلم هنا."
      ]
    },
    {
      id: "ex2", tag: "المفردات الأساسية",
      stem: "I didn't understand the lesson, so I asked the teacher for a/an ___.",
      options: ["journey", "explanation", "experience", "challenge"], answer: 1,
      ar: "لم أفهم الدرس، فطلبت من المعلم ___.",
      why: [
        "خطأ: journey معناها «رحلة»، ولا علاقة لها بفهم الدرس.",
        "صحيح: explanation أي «تفسير / توضيح»؛ عندما لا تفهم تطلب من المعلم توضيحًا.",
        "خطأ: experience معناها «خبرة»، وليست شيئًا تطلبه لفهم الدرس.",
        "خطأ: challenge معناها «تحدٍّ»، وليست توضيحًا."
      ]
    },
    {
      id: "ex3", tag: "المفردات الأساسية",
      stem: "Effective study ___ can improve learning.",
      options: ["problems", "mistakes", "techniques", "memorise"], answer: 2,
      ar: "___ الدراسة الفعّالة يمكن أن تُحسّن التعلّم.",
      why: [
        "خطأ: problems أي «مشكلات»، والمشكلات لا تُحسّن التعلّم.",
        "خطأ: mistakes أي «أخطاء»، والأخطاء لا تُحسّن التعلّم.",
        "صحيح: techniques أي «تقنيات / أساليب»؛ الأساليب الفعّالة في الدراسة تُحسّن التعلّم.",
        "خطأ: memorise فعل أي «يحفظ»، ولا يصح نحويًا في هذا الموضع بعد study."
      ]
    },
    {
      id: "ex4", tag: "التعريفات · Definitions",
      stem: "Things that are related to sight and seeing are called ___.",
      options: ["auditory", "visual", "kinesthetic", "particular"], answer: 1,
      ar: "الأشياء المرتبطة بالبصر والرؤية تُسمى ___.",
      why: [
        "خطأ: auditory مرتبطة بالسمع، لا بالبصر.",
        "صحيح: visual أي «بصري»، وهو التعريف المطبوع: related to sight and seeing.",
        "خطأ: kinesthetic مرتبطة بالحركة والأنشطة التطبيقية.",
        "خطأ: particular معناها «معين / محدد»، ولا علاقة لها بالبصر."
      ]
    },
    {
      id: "ex5", tag: "التعريفات · Definitions",
      stem: "\"___\" means to arrange or put things in a particular order or a neat way.",
      options: ["Organize", "Repair", "Develop", "Improve"], answer: 0,
      ar: "«___» تعني أن ترتب الأشياء بترتيب معين أو بطريقة مرتبة.",
      why: [
        "صحيح: Organize أي «ينظم»، وهذا هو التعريف المطبوع للكلمة.",
        "خطأ: Repair معناها «يُصلح»، وليست الترتيب.",
        "خطأ: Develop معناها «يطور»، وهي مرادف improve وليست organize.",
        "خطأ: Improve معناها «يحسّن»، وليست الترتيب."
      ]
    },
    {
      id: "ex6", tag: "استنتاج المعنى · Guessing the meaning",
      stem: "When you know how you learn best, you can choose the right ___ for yourself.",
      options: ["map", "chart", "method", "note"], answer: 2,
      ar: "عندما تعرف أفضل طريقة تتعلّم بها، يمكنك أن تختار ___ المناسبة لنفسك.",
      why: [
        "خطأ: map أي «خريطة»، وهي أداة وليست طريقة تعلّم.",
        "خطأ: chart أي «مخطط»، وهي أيضًا أداة لعرض المعلومات.",
        "صحيح: method أي «طريقة»، وهي مرادف style في الكتاب: methods = styles.",
        "خطأ: note أي «ملاحظة»، ولا تعني طريقة التعلّم."
      ]
    },
    {
      id: "ex7", tag: "استنتاج المعنى · Guessing the meaning",
      stem: "We need to share opinions and discuss problems to find ___.",
      options: ["difficulties", "challenges", "solutions", "experiments"], answer: 2,
      ar: "نحتاج أن نتبادل الآراء ونناقش المشكلات لإيجاد ___.",
      why: [
        "خطأ: difficulties أي «صعوبات»، وهي المشكلة نفسها لا الحل.",
        "خطأ: challenges أي «تحديات»، وهي المشكلة أيضًا.",
        "صحيح: solutions أي «حلول»؛ نناقش المشكلات لإيجاد حلول، ومنها solve the problems.",
        "خطأ: experiments أي «تجارب»، ولا علاقة لها بحل المشكلات."
      ]
    },
    {
      id: "ex8", tag: "استنتاج المعنى · Guessing the meaning",
      stem: "Kinesthetic is related to hands-on activities. This means it's about ___ actions.",
      options: ["mental", "physical", "audio", "slow"], answer: 1,
      ar: "kinesthetic مرتبطة بالأنشطة التطبيقية، وهذا يعني أنها تتعلق بأفعال ___.",
      why: [
        "خطأ: mental أي «ذهني»، وهو عكس الحركة الجسدية.",
        "صحيح: physical أي «بدني»؛ الأنشطة التطبيقية أفعال بدنية، وهذا نص التعريف في الكتاب.",
        "خطأ: audio أي «صوتي»، وهذا يخص auditory.",
        "خطأ: slow أي «بطيء»، وليست صفة للحركة هنا."
      ]
    }
  ],

  /* ---------- 9. Reading (SB p.84) ---------- */
  reading: [
    {
      id: "r1", label: "Reading", title: "The key is to find your own style",
      text: "The key is to find your own style, as well. Good learners don't just memorise information - they understand it. They ask questions, take notes, and review regularly. When studying becomes difficult, good learners take breaks and try different methods. The most successful students are those who never stop trying to improve their learning techniques.",
      ar: "المفتاح هو أن تجد أسلوبك الخاص أيضًا. المتعلمون الجيدون لا يحفظون المعلومات فقط، بل يفهمونها. يسألون ويأخذون ملاحظات ويراجعون بانتظام. وعندما تصبح الدراسة صعبة، يأخذون فترات راحة ويجربون طرقًا مختلفة. أنجح الطلاب هم الذين لا يتوقفون أبدًا عن محاولة تحسين تقنيات تعلّمهم."
    },
    {
      id: "r2", label: "Lesson 2", title: "Hi, I'm Ahmed, a 12-year-old student",
      text: "I've learned how to study better this year. First, I organize my notes in folders so I can find them easily. I also make a study schedule every week. This helps me focus on one subject at a time. My teacher says good study habits are important for success. For example, I study in a quiet room and turn off my phone to avoid distractions. Sometimes, it is hard to stay focused, but I take short breaks to relax. Learning to learn makes schoolwork easier and more enjoyable.",
      ar: "لقد تعلمت كيف أدرس بشكل أفضل هذا العام. أولًا، أنظم ملاحظاتي في مجلدات حتى أجدها بسهولة. وأيضًا أصنع جدول دراسة كل أسبوع. هذا يساعدني على التركيز في مادة واحدة في المرة. يقول معلمي إن عادات الدراسة الجيدة مهمة للنجاح. مثلًا، أدرس في غرفة هادئة وأغلق هاتفي لتجنب المشتتات. أحيانًا يكون الحفاظ على التركيز صعبًا، لكنني آخذ فترات راحة قصيرة لأسترخي. تعلّم كيف تتعلّم يجعل الدراسة أسهل وأكثر متعة."
    }
  ],
  notes: [
    { id: "n1", a: "memorize", aForm: "(d) (v)", aAr: "يحفظ / يتذكر (عن ظهر قلب)", b: "remember", bForm: "(ed) (v)", bAr: "يتذكر", ex: "Good learners don't just memorise information - they understand it. / I memorized the poem last week. Now, I can remember it easily." },
    { id: "n2", a: "sight", aForm: "(n)", aAr: "حاسة البصر", b: "seeing", bForm: "(v)", bAr: "رؤية / مشاهدة", ex: "My sight isn't very good, so I need glasses. / She was happy about seeing her old friends." },
    { id: "n3", a: "experiment", aForm: "(n)", aAr: "تجربة علمية", b: "experience", bForm: "(n)", bAr: "خبرة / تجربة حياتية", ex: "The students did an experiment to test the effect of light on plants. / My trip to Aswan was a wonderful experience." }
  ],

  /* ---------- 10. Final check ---------- */
  final: [
    { id: "f1", stem: "Which word means «مرتبط بالسمع»؟", options: ["visual", "auditory", "physical", "neat"], answer: 1, why: "auditory = سمعي، related to hearing things." },
    { id: "f2", stem: "\"___\" means to make something better.", options: ["avoid", "improve", "suit", "focus"], answer: 1, why: "improve = يحسّن: to make something better." },
    { id: "f3", stem: "A visual tool used to organize information is ___.", options: ["a chart", "a mind map", "a folder", "a schedule"], answer: 1, why: "mind maps = خرائط ذهنية: a visual tool used to organize information." },
    { id: "f4", stem: "Which collocation is correct?", options: ["do a goal", "have a goal", "take a goal", "build a goal"], answer: 1, why: "نقول have a goal = لديه هدف." },
    { id: "f5", stem: "We ___ breaks when we study for a long time.", options: ["do", "make", "take", "build"], answer: 2, why: "نقول take breaks = يأخذ فترات راحة." },
    { id: "f6", stem: "Choose the synonym of «unforgettable».", options: ["forgettable", "memorable", "mismatch", "damage"], answer: 1, why: "memorable مرادف unforgettable؛ و forgettable هو العكس." },
    { id: "f7", stem: "Choose the antonym of «improve».", options: ["develop", "damage", "remember", "fit"], answer: 1, why: "damage عكس improve؛ أما develop فهو مرادفها." },
    { id: "f8", stem: "The past simple of «draw» is ___.", options: ["drawed", "drew", "drawn", "draw"], answer: 1, why: "draw - drew - drawn." },
    { id: "f9", stem: "In «unforgettable», the prefix un- gives ___.", options: ["the same meaning", "the opposite meaning", "a noun", "a verb"], answer: 1, why: "البادئة un- تعطي عكس المعنى: forgettable ← unforgettable." },
    { id: "f10", stem: "He turned ___ his phone to avoid distractions.", options: ["on", "off", "out", "up"], answer: 1, why: "turn off = يغلق الجهاز، وهذا من تعبيرات الدرس." }
  ]
});
