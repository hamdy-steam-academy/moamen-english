/* =========================================================
   مؤمن · إنجليزي أولى إعدادي — الوحدة 1
   تطبيق تفاعلي بدون أي مكتبات خارجية
   ========================================================= */
(function () {
  "use strict";

  var CFG = window.CURRICULUM;
  var SITE = CFG.site;
  var U = CFG.units[0];
  var KEY = "moamen-eng:" + U.id + ":v1";
  var TOTAL_VOCAB = U.vocab.length;

  /* عزل اتجاه الأرقام: يمنع انقلاب "0 / 35" إلى "35 / 0" داخل نص عربي */
  function FR(a, b) { return "\u2066" + a + " / " + b + "\u2069"; }

  /* ---------------- state ---------------- */
  function defaults() {
    return {
      name: "مؤمن",
      vocab: {},
      pop: {},
      defs: { best: 0 },
      colloc: {},
      syn: { best: 0 },
      ant: { best: 0 },
      affix: {},
      verbs: { mastered: {} },
      prep: {},
      exercise: { answers: {}, done: false },
      final: { score: 0, done: false, stars: 0, time: 0 },
      review: { wrong: {}, mastered: {}, runs: 0 },
      started: false
    };
  }
  var S = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return defaults();
      var d = JSON.parse(raw);
      var base = defaults();
      Object.keys(d || {}).forEach(function (k) { base[k] = d[k]; });
      return base;
    } catch (e) { return defaults(); }
  })();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {}
  }

  /* ---------------- tiny helpers ---------------- */
  function h(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function shuffle(a) {
    var arr = a.slice();
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function count(obj) { return Object.keys(obj || {}).filter(function (k) { return obj[k]; }).length; }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var toastEl = null, toastT = null;
  function toast(msg) {
    if (!toastEl) toastEl = document.getElementById("toast");
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove("show"); }, 3200);
  }
  var ICON = {
    sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
    slow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/></svg>',
    stop: '<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
    play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7"/></svg>',
    ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/></svg>',
    no: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.9 6.3.7-4.7 4.4 1.3 6.4L12 17.2 6.4 20.4l1.3-6.4L3 9.6l6.3-.7z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="m6 13 6 6 6-6"/></svg>',
    print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9V3h12v6"/><rect x="4" y="9" width="16" height="8" rx="2"/><path d="M8 17h8v4H8z"/></svg>'
  };

  /* ---------------- speech ---------------- */
  var VOICE = null, voicesReady = false;
  function pickVoice() {
    if (!("speechSynthesis" in window)) return;
    var vs = window.speechSynthesis.getVoices() || [];
    if (!vs.length) return;
    var en = vs.filter(function (v) { return /^en[-_]/i.test(v.lang); });
    var pref = ["Google US English", "Samantha", "Microsoft Aria", "Microsoft Zira", "Microsoft Jenny", "Daniel", "Google UK English Female", "Google UK English Male"];
    for (var i = 0; i < pref.length; i++) {
      var found = en.filter(function (v) { return v.name.indexOf(pref[i]) === 0 || v.name.indexOf(pref[i]) > -1; })[0];
      if (found) { VOICE = found; break; }
    }
    if (!VOICE) VOICE = en.filter(function (v) { return /en-US/i.test(v.lang); })[0] || en[0] || null;
    voicesReady = true;
  }
  if ("speechSynthesis" in window) {
    pickVoice();
    window.speechSynthesis.onvoiceschanged = pickVoice;
    setTimeout(pickVoice, 400);
    setTimeout(pickVoice, 1400);
  }
  function speak(text, rate) {
    if (!("speechSynthesis" in window)) { toast("الصوت غير مدعوم على هذا المتصفح — استخدم كروم."); return; }
    if (!VOICE) pickVoice();
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = "en-US";
      if (VOICE) u.voice = VOICE;
      u.rate = rate || 0.92;
      u.pitch = 1;
      window.speechSynthesis.speak(u);
    } catch (e) { toast("مش قادر أشغل الصوت هنا."); }
  }

  /* ---------------- recorder ---------------- */
  var media = { rec: null, chunks: [], stream: null, btn: null };
  function canRecord() {
    return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
  }
  function stopRec() {
    if (media.rec && media.rec.state !== "inactive") { try { media.rec.stop(); } catch (e) {} }
  }
  function recordWord(word, btn) {
    if (!canRecord()) {
      toast("تسجيل الصوت مش متاح على المتصفح ده. اسمع الكلمة بصوت عالي وكرّرها 3 مرات.");
      return;
    }
    if (media.rec && media.rec.state === "recording") { stopRec(); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      media.stream = stream;
      media.chunks = [];
      var rec = new MediaRecorder(stream);
      media.rec = rec;
      rec.ondataavailable = function (e) { if (e.data && e.data.size) media.chunks.push(e.data); };
      rec.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        btn.classList.remove("on");
        btn.innerHTML = ICON.mic + "<span>سجّل</span>";
        var blob = new Blob(media.chunks, { type: "audio/webm" });
        var url = URL.createObjectURL(blob);
        var host = btn.closest(".word");
        var old = host && host.querySelector(".myvoice");
        if (old) { old.remove(); }
        if (host) {
          var box = h('<div class="myvoice" style="margin-top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap">' +
            '<span class="hint" style="font-size:.78rem">صوتك:</span>' +
            '<audio controls src="' + url + '" style="height:34px;max-width:100%"></audio>' +
            '<span class="hint" style="font-size:.78rem">اسمعها وقارنها بالنطق الصحيح 🔊</span></div>');
          host.appendChild(box);
        }
        toast("سجّلت " + word + " — اسمعها وقارنها بالنطق الصحيح.");
      };
      rec.start();
      btn.classList.add("on");
      btn.innerHTML = ICON.stop + "<span>إيقاف</span>";
    }).catch(function () {
      toast("الميكروفون مش مسموح. اسمح للموقع بالميكروفون ثم حاول تاني.");
    });
  }

  /* ---------------- shared UI ---------------- */
  function secShell(id, num, en, ar, sub, bodyHTML) {
    var s = h('<section class="sec" id="sec-' + id + '">' +
      '<div class="sec-card">' +
      '<div class="sec-head">' +
      '<div class="sec-num">' + num + "</div>" +
      '<div class="sec-titles"><div class="eyebrow">' + en + "</div><h2>" + ar + "</h2>" +
      '<div class="sec-sub">' + sub + "</div></div>" +
      '<div class="sec-badge" id="badge-' + id + '">—</div>' +
      "</div>" +
      '<div class="sec-body">' + (bodyHTML || "") + "</div>" +
      "</div></section>");
    return s;
  }
  function starsHTML(n, total) {
    total = total || 3;
    var out = "";
    for (var i = 0; i < total; i++) out += '<span class="' + (i < n ? "" : "off") + '">★</span>';
    return out;
  }
  function fb(kind, html) {
    return '<div class="fb ' + kind + '">' + (kind === "ok" ? ICON.ok : kind === "no" ? ICON.no : ICON.info) + "<div>" + html + "</div></div>";
  }

  /* ---------------- progress model ---------------- */
  var SECTIONS = [
    { id: "vocab", ar: "المفردات", en: "Vocabulary", num: "01", render: renderVocab },
    { id: "defs", ar: "التعريفات", en: "Definitions", num: "02", render: renderDefs },
    { id: "colloc", ar: "المتلازمات اللفظية", en: "Collocations", num: "03", render: renderColloc },
    { id: "syn", ar: "المترادفات والأضداد", en: "Synonyms & Antonyms", num: "04", render: renderSyn },
    { id: "affix", ar: "السوابق واللواحق", en: "Prefixes & Suffixes", num: "05", render: renderAffix },
    { id: "verbs", ar: "الأفعال الشاذة", en: "Irregular Verbs", num: "06", render: renderVerbs },
    { id: "expr", ar: "التعبيرات وحروف الجر", en: "Expressions & Prepositions", num: "07", render: renderExpr },
    { id: "reading", ar: "القراءة", en: "Reading", num: "08", render: renderReading },
    { id: "exercise", ar: "تمارين المفردات", en: "Exercise on Vocabulary", num: "09", render: renderExercise },
    { id: "final", ar: "الاختبار والشهادة", en: "Final Check", num: "10", render: renderFinal },
    { id: "review", ar: "مراجعة الكلمات", en: "Smart Review", num: "11", render: renderReview },
    { id: "progress", ar: "لوحة التقدم", en: "My Progress", num: "12", render: renderProgress }
  ];

  function prog(id) {
    var p = 0, label = "";
    if (id === "vocab") { var n = count(S.vocab); p = n / TOTAL_VOCAB; label = FR(n, TOTAL_VOCAB); }
    else if (id === "defs") { p = S.defs.best / U.definitions.length; label = FR(S.defs.best, U.definitions.length); }
    else if (id === "colloc") { var c = count(S.colloc); p = c / U.collocations.length; label = FR(c, U.collocations.length); }
    else if (id === "syn") { var s = S.syn.best + S.ant.best; p = s / (U.synonyms.length * 2); label = FR(s, U.synonyms.length * 2); }
    else if (id === "affix") { var a = count(S.affix); p = a / U.affixQuiz.length; label = FR(a, U.affixQuiz.length); }
    else if (id === "verbs") { var v = count(S.verbs.mastered); p = v / U.verbsIrregular.length; label = FR(v, U.verbsIrregular.length); }
    else if (id === "expr") { var q = count(S.prep); p = q / U.prepQuiz.length; label = FR(q, U.prepQuiz.length); }
    else if (id === "reading") { p = 1; label = "اقرأ"; }
    else if (id === "exercise") { var e = Object.keys(S.exercise.answers || {}).length; p = e / U.exercise.length; label = FR(e, U.exercise.length); }
    else if (id === "final") { p = S.final.done ? 1 : 0; label = S.final.done ? FR(S.final.score, U.final.length) : "—"; }
    else if (id === "review") { var rv = count(S.review && S.review.mastered); p = rv / TOTAL_VOCAB; label = FR(rv, TOTAL_VOCAB); }
    else if (id === "progress") { p = 1; label = "—"; }
    if (p > 1) p = 1;
    return { p: p, label: label, done: p >= 1 };
  }

  function overall() {
    var sum = 0, wsum = 0;
    SECTIONS.forEach(function (s) {
      var w = (s.id === "reading" || s.id === "progress") ? 0 : 1;
      sum += prog(s.id).p * w; wsum += w;
    });
    return wsum ? sum / wsum : 0;
  }

  function updateProgress() {
    var pct = Math.round(overall() * 100);
    var bar = document.getElementById("progBar");
    var txt = document.getElementById("progTxt");
    if (bar) bar.style.width = pct + "%";
    if (txt) txt.textContent = pct + "%";
    var ring = document.getElementById("ringFg");
    if (ring) {
      var C = 2 * Math.PI * 44;
      ring.setAttribute("stroke-dasharray", C);
      ring.setAttribute("stroke-dashoffset", C * (1 - pct / 100));
    }
    var ringTxt = document.getElementById("ringTxt");
    if (ringTxt) ringTxt.textContent = pct + "%";
    SECTIONS.forEach(function (s) {
      var b = document.getElementById("badge-" + s.id);
      var pr = prog(s.id);
      if (b) {
        b.textContent = pr.label;
        b.className = "sec-badge" + (pr.done ? " done" : "");
      }
      var link = document.querySelector('.nav a[href="#sec-' + s.id + '"]');
      if (link) link.classList.toggle("done", pr.done);
    });
  }

  /* ---------------- hero ---------------- */
  function renderHero() {
    var el = h(
      '<section class="hero" id="top">' +
      '<div class="hero-in">' +
      '<div class="hero-tag"><span class="pip"></span>Unit 1 · Lessons 1 &amp; 2</div>' +
      "<h1>إنجليزي أولى إعدادي<br><span class=\"hl\">رحلتي في التعلّم · تحديات التعلّم وحلولها</span></h1>" +
      '<p class="lead">كل حاجة في الدرسين في مكان واحد: كلمات ومعانيها، تعريفات، متلازمات، مرادفات وأضداد، سوابق ولواحق، أفعال شاذة، تعبيرات، وتمارين بشرح عربي لكل إجابة. اسمع الكلمات، العب، وذاكر لحد ما توصل للشهادة.</p>' +
      '<div class="hero-lessons">' +
      '<div class="lchip"><b>LESSON 1</b><span>My Learning Journey</span></div>' +
      '<div class="lchip"><b>LESSON 2</b><span>Learning Challenges and Solutions</span></div>' +
      '<div class="lchip"><b>SB PAGES</b><span>28–31 · 79–85</span></div>' +
      "</div>" +
      '<div class="hero-cta">' +
      '<a class="btn btn-primary" href="#sec-vocab">' + ICON.play + " ابدأ من المفردات</a>" +
      '<a class="btn btn-on-dark" href="#sec-final">الاختبار والشهادة</a>' +
      "</div>" +
      "</div>" +
      '<div class="hero-side">' +
      '<div class="unit-tile"><span class="big">1</span><span class="cap">Unit One</span></div>' +
      '<div class="ring-wrap"><svg viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="ring-bg" cx="50" cy="50" r="44"></circle>' +
      '<circle class="ring-fg" id="ringFg" cx="50" cy="50" r="44" stroke-dasharray="276" stroke-dashoffset="276"></circle>' +
      "</svg><div class=\"ring-txt\" id=\"ringTxt\">0%</div></div>" +
      "</div>" +
      "</section>"
    );
    return el;
  }

  /* ---------------- 01 vocabulary ---------------- */
  function renderVocab() {
    var body =
      '<p class="hint">كل كلمة في الدرسين بمعناها المطبوع في الكتاب. اضغط <b>🔊 اسمع</b> لتسمع النطق، و<b>🐢 ببطء</b> لتسمعها أبطأ، و<b>🎤 سجّل</b> لتسجّل صوتك وتقارنه. علّم الكلمة لما تحفظها.</p>' +
      '<div class="vfilters" id="vFilters"></div>' +
      '<div class="word-grid" id="vGrid"></div>' +
      '<div class="divider"></div>' +
      '<div class="sec-sub" style="margin-bottom:10px"><b style="color:var(--ink)">Pop Quiz</b> · من الكتاب صفحة 79 — أكمل الجمل بالكلمات في الصندوق.</div>' +
      '<div id="popHost"></div>';
    var s = secShell("vocab", "01", "Key Vocabulary", "المفردات", "35 كلمة من الدرسين، بالنطق والمعنى العربي", body);
    var filters = $(".vfilters", s);
    var grid = $("#vGrid", s);
    var current = "all";

    var groups = [{ id: "all", ar: "الكل", n: U.vocab.length }].concat(
      U.vocabGroups.map(function (g) {
        return { id: g.id, ar: g.ar, n: U.vocab.filter(function (w) { return w.g === g.id; }).length };
      })
    );
    groups.forEach(function (g) {
      var b = h('<button class="vfilter' + (g.id === "all" ? " on" : "") + '" data-g="' + g.id + '">' + g.ar + '<span class="c">' + g.n + "</span></button>");
      b.addEventListener("click", function () {
        current = g.id;
        $$(".vfilter", filters).forEach(function (x) { x.classList.toggle("on", x === b); });
        paint();
      });
      filters.appendChild(b);
    });

    function paint() {
      grid.innerHTML = "";
      U.vocab.filter(function (w) { return current === "all" || w.g === current; }).forEach(function (w) {
        var card = h(
          '<article class="word' + (S.vocab[w.id] ? " mastered" : "") + '">' +
          '<div class="word-check">' + ICON.check + "</div>" +
          '<div class="word-top"><div><div class="word-en">' + esc(w.w) + '</div><div class="word-pos">' + esc(w.form) + "</div></div></div>" +
          '<div class="word-ar">' + esc(w.ar) + "</div>" +
          '<div class="word-btns">' +
          '<button class="wbtn" data-a="say">' + ICON.sound + " اسمع</button>" +
          '<button class="wbtn" data-a="slow">' + ICON.slow + " ببطء</button>" +
          '<button class="wbtn" data-a="rec">' + ICON.mic + " سجّل</button>" +
          '<button class="wbtn' + (S.vocab[w.id] ? " mastered" : "") + '" data-a="know">' + ICON.check + (S.vocab[w.id] ? " متقنة" : " حفظتها") + "</button>" +
          "</div></article>"
        );
        $$(".wbtn", card).forEach(function (b) {
          b.addEventListener("click", function () {
            var a = b.getAttribute("data-a");
            if (a === "say") speak(w.w, 0.95);
            else if (a === "slow") speak(w.w, 0.62);
            else if (a === "rec") recordWord(w.w, b);
            else if (a === "know") {
              S.vocab[w.id] = !S.vocab[w.id];
              if (!S.vocab[w.id]) delete S.vocab[w.id];
              save();
              card.classList.toggle("mastered", !!S.vocab[w.id]);
              b.classList.toggle("mastered", !!S.vocab[w.id]);
              b.innerHTML = ICON.check + (S.vocab[w.id] ? " متقنة" : " حفظتها");
              if (S.vocab[w.id]) toast("تمام! " + w.w + " = " + w.ar);
              updateProgress();
            }
          });
        });
        grid.appendChild(card);
      });
    }
    paint();

    /* pop quiz */
    var pop = $("#popHost", s);
    var box = h('<div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px" id="popWords"></div>');
    U.popQuiz.words.forEach(function (w) {
      box.appendChild(h('<span class="pill b en" style="font-size:.85rem;padding:6px 12px">' + esc(w) + "</span>"));
    });
    pop.appendChild(box);
    U.popQuiz.items.forEach(function (it, i) {
      var row = h(
        '<div class="qcard" style="margin-bottom:10px;padding:14px" data-id="' + it.id + '">' +
        '<div class="qhead"><span class="qnum">' + (i + 1) + "</span>" +
        '<span class="qstem" style="font-size:.98rem">' + esc(it.before) + ' <span class="popblank" style="display:inline-block;min-width:110px;border-bottom:2px dashed #B9C6DE;text-align:center;color:var(--muted)">؟</span> ' + esc(it.after) + "</span></div>" +
        '<div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(130px,1fr))"></div>' +
        "</div>"
      );
      var opts = $(".opts", row);
      shuffle(U.popQuiz.words).forEach(function (w) {
        var b = h('<button class="opt" style="padding:9px 12px"><span class="ltr">·</span>' + esc(w) + "</button>");
        b.addEventListener("click", function () {
          var blank = $(".popblank", row);
          if (w === it.answer) {
            blank.textContent = w;
            blank.style.borderBottom = "2px solid var(--good)";
            blank.style.color = "#06694C";
            $$(".opt", opts).forEach(function (x) { x.disabled = true; x.classList.add("faded"); });
            b.classList.remove("faded"); b.classList.add("right");
            S.pop[it.id] = true; save(); updateProgress();
          } else {
            b.classList.add("wrong");
            setTimeout(function () { b.classList.remove("wrong"); }, 700);
            toast("مش هي — جرّب كلمة تانية. الإجابة الصحيحة هتظهر بعد المحاولة.");
          }
        });
        opts.appendChild(b);
      });
      pop.appendChild(row);
    });
    return s;
  }

  /* ---------------- matching engine ---------------- */
  function makeMatch(host, items, opt) {
    opt = opt || {};
    var leftItems = shuffle(items);
    var rightItems = shuffle(items);
    var selLeft = null, matched = 0, mistakes = 0, locked = false;

    host.innerHTML =
      '<div class="match-status">' +
      '<span class="mstat">اتقابلوا: <span dir="ltr"><b class="mm">0</b> / <b>' + items.length + "</b></span></span>" +
      '<div class="mbar"><i></i></div>' +
      '<span class="mstat" style="color:var(--bad)">أخطاء: <b class="mk">0</b></span>' +
      "</div>" +
      '<div class="match-cols">' +
      '<div class="match-col"><h4>' + (opt.leftTitle || "Word") + '</h4><div class="col-l"></div></div>' +
      '<div class="match-col"><h4>' + (opt.rightTitle || "Match") + '</h4><div class="col-r"></div></div>' +
      "</div>" +
      '<div class="match-out"></div>';

    var colL = $(".col-l", host), colR = $(".col-r", host);
    var out = $(".match-out", host);
    var bar = $(".mbar i", host);

    leftItems.forEach(function (it) {
      var b = h('<button class="mi" data-id="' + it.id + '"><span class="k">' + esc(it.left) + "</span>" +
        (it.leftSub ? '<span class="ar">' + esc(it.leftSub) + "</span>" : "") + "</button>");
      b.addEventListener("click", function () {
        if (locked || b.classList.contains("ok")) return;
        $$(".mi", colL).forEach(function (x) { x.classList.remove("sel"); });
        b.classList.add("sel");
        selLeft = it;
      });
      colL.appendChild(b);
    });
    rightItems.forEach(function (it) {
      var b = h('<button class="mi" data-id="' + it.id + '">' + esc(it.right) + "</button>");
      b.addEventListener("click", function () {
        if (locked || b.classList.contains("ok")) return;
        if (!selLeft) { toast("اختار كلمة من الشمال الأول."); return; }
        if (selLeft.id === it.id) {
          b.classList.add("ok");
          var l = $('.mi[data-id="' + it.id + '"]', colL);
          if (l) { l.classList.add("ok"); l.classList.remove("sel"); }
          matched++; selLeft = null;
          $(".mm", host).textContent = matched;
          bar.style.width = (matched / items.length * 100) + "%";
          if (matched === items.length) {
            locked = true;
            if (opt.onComplete) opt.onComplete(mistakes);
          }
        } else {
          mistakes++;
          $(".mk", host).textContent = mistakes;
          b.classList.add("bad");
          var l2 = $('.mi.sel', colL);
          if (l2) l2.classList.add("bad");
          setTimeout(function () {
            b.classList.remove("bad");
            $$(".mi", colL).forEach(function (x) { x.classList.remove("bad"); });
          }, 520);
        }
      });
      colR.appendChild(b);
    });

    host.appendChild(h('<div class="btn-row" style="margin-top:14px"><button class="btn btn-ghost btn-sm" data-reset>أعد المحاولة من جديد</button></div>'));
    $("[data-reset]", host).addEventListener("click", function () {
      makeMatch(host, items, opt);
    });
    return { matched: function () { return matched; } };
  }

  /* ---------------- 02 definitions ---------------- */
  function renderDefs() {
    var body =
      '<p class="hint">طابق كل كلمة بتعريفها الإنجليزي كما في الكتاب. اضغط الكلمة أولًا، ثم التعريف الصحيح.</p>' +
      '<div id="defHost" class="match-wrap"></div>';
    var s = secShell("defs", "02", "Study these definitions", "التعريفات", "14 تعريفًا من الكتاب — لعبة مطابقة", body);
    var items = U.definitions.map(function (d) {
      return { id: d.id, left: d.w, right: d.def, ar: d.ar };
    });
    makeMatch($("#defHost", s), items, {
      leftTitle: "Word",
      rightTitle: "Definition",
      onComplete: function (mistakes) {
        if (U.definitions.length > S.defs.best) { S.defs.best = U.definitions.length; save(); }
        updateProgress();
        var host = $("#defHost", s);
        var r = h('<div class="result pop"><div class="stars">' + starsHTML(mistakes === 0 ? 3 : mistakes <= 3 ? 2 : 1) + "</div>" +
          "<h3>" + (mistakes === 0 ? "مطابقة كاملة بدون ولا خطأ!" : "خلصت المطابقة كلها") + "</h3>" +
          "<p>أخطاء: " + mistakes + " — " + (mistakes === 0 ? "ماشاء الله، التعريفات راسخة." : "راجع التعريفات اللي غلطت فيها ثم أعد المحاولة.") + "</p></div>");
        host.appendChild(r);
      }
    });
    return s;
  }

  /* ---------------- 03 collocations ---------------- */
  function renderColloc() {
    var body =
      '<p class="hint">اختار الفعل الصح من الصندوق لكل كلمة. الفعل الصحيح يظهر معاك بالعربي فورًا.</p>' +
      '<div class="verb-bank" id="verbBank"></div>' +
      '<div class="colloc-grid" id="collocGrid"></div>';
    var s = secShell("colloc", "03", "Collocations", "المتلازمات اللفظية", "do · have · take · build · make · organize · avoid — 10 متلازمات", body);
    var bank = $("#verbBank", s), grid = $("#collocGrid", s);
    var sel = null;

    U.verbs.forEach(function (v) {
      var b = h('<button class="verb" data-v="' + v + '">' + v + "</button>");
      b.addEventListener("click", function () {
        sel = v;
        $$(".verb", bank).forEach(function (x) { x.classList.toggle("sel", x === b); });
      });
      bank.appendChild(b);
    });

    U.collocations.forEach(function (c) {
      var done = !!S.colloc[c.id];
      var card = h(
        '<div class="cc' + (done ? " ok" : "") + '" data-id="' + c.id + '">' +
        '<div><div class="slot"><span class="blank">' + (done ? esc(c.verb) : "؟") + "</span><span>" + esc(c.noun) + "</span></div>" +
        '<div class="ar' + (done ? "" : " ar-hide") + '">' + (done ? esc(c.ar) + " · " + esc(c.nounAr) : "اختار الفعل") + "</div></div>" +
        (done ? '<span class="pill g">تم</span>' : "") +
        "</div>"
      );
      card.addEventListener("click", function () {
        if (S.colloc[c.id]) return;
        if (!sel) { toast("اختار فعل من الصندوق الأول (do / have / take ...)."); return; }
        if (sel === c.verb) {
          S.colloc[c.id] = true; save(); updateProgress();
          card.classList.add("ok");
          $(".blank", card).textContent = c.verb;
          var ar = $(".ar", card);
          ar.classList.remove("ar-hide");
          ar.textContent = c.ar + " · " + c.nounAr;
          card.appendChild(h('<span class="pill g">تم</span>'));
          if (count(S.colloc) === U.collocations.length) {
            toast("خلصت كل المتلازمات! " + FR(U.collocations.length, U.collocations.length));
          }
        } else {
          card.classList.add("bad");
          setTimeout(function () { card.classList.remove("bad"); }, 560);
          toast('مش "' + sel + '" — فكّر: إحنا بنعمل إيه مع "' + c.noun + '"؟');
        }
      });
      grid.appendChild(card);
    });
    return s;
  }

  /* ---------------- 04 synonyms & antonyms ---------------- */
  function renderSyn() {
    var body =
      '<p class="hint">مرادفات (نفس المعنى) وأضداد (عكس المعنى) من جدول الكتاب. اختار التبويب وابدأ المطابقة.</p>' +
      '<div class="tabs" id="synTabs">' +
      '<button class="tab on" data-t="syn">المترادفات · Synonyms</button>' +
      '<button class="tab" data-t="ant">الأضداد · Antonyms</button>' +
      "</div>" +
      '<div id="synHost" class="match-wrap"></div>' +
      '<div class="divider"></div>' +
      '<div id="synTable"></div>';
    var s = secShell("syn", "04", "Synonyms and Antonyms", "المترادفات والأضداد", "5 كلمات × مرادف + ضد", body);
    var host = $("#synHost", s), table = $("#synTable", s);

    function tableFor(kind) {
      var rows = kind === "syn" ? U.synonyms : U.antonyms;
      var head = kind === "syn" ? "المرادف · Synonym" : "الضد · Antonym";
      var html = '<div style="overflow:auto"><table style="width:100%;border-collapse:collapse;font-size:.88rem">' +
        '<thead><tr style="text-align:start;color:var(--muted);font-size:.76rem">' +
        '<th style="text-align:start;padding:8px 10px;border-bottom:1px solid var(--line)">Word · الكلمة</th>' +
        '<th style="text-align:start;padding:8px 10px;border-bottom:1px solid var(--line)">' + head + "</th></tr></thead><tbody>";
      rows.forEach(function (r) {
        html += '<tr><td style="padding:9px 10px;border-bottom:1px solid var(--line-2)"><span class="en" style="font-weight:800">' + esc(r.w) +
          '</span> <span style="color:#0B7A5A;font-size:.82rem">' + esc(r.wAr) + "</span></td>" +
          '<td style="padding:9px 10px;border-bottom:1px solid var(--line-2)"><span class="en" style="font-weight:800;color:var(--brand-2)">' + esc(r.match) +
          '</span> <span style="color:#0B7A5A;font-size:.82rem">' + esc(r.matchAr) + "</span></td></tr>";
      });
      html += "</tbody></table></div>";
      return html;
    }

    function build(kind) {
      var rows = kind === "syn" ? U.synonyms : U.antonyms;
      var items = rows.map(function (r) {
        return { id: r.id, left: r.w, leftSub: r.wAr, right: r.match + " — " + r.matchAr };
      });
      table.innerHTML = tableFor(kind);
      makeMatch(host, items, {
        leftTitle: "Word · الكلمة",
        rightTitle: kind === "syn" ? "Synonym · المرادف" : "Antonym · الضد",
        onComplete: function (mistakes) {
          if (kind === "syn") { if (rows.length > S.syn.best) S.syn.best = rows.length; }
          else { if (rows.length > S.ant.best) S.ant.best = rows.length; }
          save(); updateProgress();
          host.appendChild(h('<div class="result pop"><div class="stars">' + starsHTML(mistakes === 0 ? 3 : mistakes <= 2 ? 2 : 1) + "</div>" +
            "<h3>خلصت " + (kind === "syn" ? "المترادفات" : "الأضداد") + "</h3><p>أخطاء: " + mistakes + "</p></div>"));
        }
      });
    }
    build("syn");
    $$("#synTabs .tab", s).forEach(function (b) {
      b.addEventListener("click", function () {
        $$("#synTabs .tab", s).forEach(function (x) { x.classList.toggle("on", x === b); });
        build(b.getAttribute("data-t"));
      });
    });
    return s;
  }

  /* ---------------- 05 prefixes & suffixes ---------------- */
  function renderAffix() {
    var body =
      '<p class="hint">البادئة (prefix) بتيجي قبل الكلمة، واللاحقة (suffix) بعدها، وكل واحدة ليها وظيفة. بعد الجدول في تدريب صغير.</p>' +
      '<div class="affix-grid" id="affixGrid"></div>' +
      '<div class="divider"></div>' +
      '<div class="sec-sub" style="margin-bottom:6px"><b style="color:var(--ink)">تدريب:</b> كوّن الكلمة الصح من البادئة أو اللاحقة.</div>' +
      '<div id="affixQuiz" class="mcq"></div>';
    var s = secShell("affix", "05", "Prefixes & Suffixes", "السوابق واللواحق", "5 قواعد — الوظيفة + أمثلة", body);

    var grid = $("#affixGrid", s);
    U.affixes.forEach(function (a) {
      grid.appendChild(h(
        '<div class="affix">' +
        '<div class="row1"><span class="kind">' + (a.kind === "prefix" ? "Prefix · بادئة" : "Suffix · لاحقة") + "</span></div>" +
        '<div class="row1"><span class="base">' + esc(a.base) + '</span><span class="plus">+</span>' +
        '<span class="aff' + (a.kind === "suffix" ? " sfx" : "") + '">' + esc(a.affix) + "</span>" +
        '<span class="eq">=</span><span class="res">' + esc(a.result) + "</span></div>" +
        '<div class="fn"><b>الوظيفة:</b> ' + esc(a.fn) + "</div>" +
        '<div class="ars">' + esc(a.baseAr) + " ← " + esc(a.resultAr) + "</div>" +
        "</div>"
      ));
    });

    var host = $("#affixQuiz", s);
    U.affixQuiz.forEach(function (q, i) {
      var card = h('<div class="qcard" style="margin-bottom:12px"><div class="qhead"><span class="qnum">' + (i + 1) + "</span>" +
        '<span class="qstem">' + esc(q.q) + "</span></div><div class=\"opts\" style=\"grid-template-columns:repeat(auto-fit,minmax(140px,1fr))\"></div><div class=\"qfb\"></div></div>");
      var opts = $(".opts", card), qfb = $(".qfb", card);
      q.options.forEach(function (o, oi) {
        var b = h('<button class="opt"><span class="ltr">' + "abcdef"[oi] + "</span>" + esc(o) + "</button>");
        b.addEventListener("click", function () {
          if (card.dataset.locked) return;
          card.dataset.locked = "1";
          $$(".opt", opts).forEach(function (x) { x.disabled = true; });
          if (oi === q.answer) {
            b.classList.add("right");
            qfb.innerHTML = fb("ok", "صح! " + esc(q.why));
            S.affix[q.id] = true; save(); updateProgress();
          } else {
            b.classList.add("wrong");
            $$(".opt", opts)[q.answer].classList.add("right");
            qfb.innerHTML = fb("no", "الإجابة الصحيحة: <b class=\"en\">" + esc(q.options[q.answer]) + "</b> — " + esc(q.why));
          }
        });
        opts.appendChild(b);
      });
      host.appendChild(card);
    });
    return s;
  }

  /* ---------------- 06 irregular verbs drill ---------------- */
  function renderVerbs() {
    var body =
      '<p class="hint">اكتب التصريفين: الماضي (Past) والتصريف الثالث (P.P.). اللي تغلط فيه يترجع آخر التدريب تاني، لحد ما تخلص الخمسة كلهم صح.</p>' +
      '<div class="drill" id="drill"></div>';
    var s = secShell("verbs", "06", "Conjugation of Irregular Verbs", "الأفعال الشاذة", "5 أفعال — تدريب لحد الإتقان", body);
    var drill = $("#drill", s);

    var queue = [], current = null, index = 0, streak = 0, totalDone = 0, wrongQueue = [];

    function start() {
      queue = U.verbsIrregular.slice();
      wrongQueue = [];
      index = 0;
      streak = 0;
      next();
    }
    function next() {
      if (index >= queue.length) {
        if (wrongQueue.length) {
          queue = shuffle(wrongQueue);
          wrongQueue = [];
          index = 0;
          current = queue[0];
          paint(true);
          return;
        }
        finish();
        return;
      }
      current = queue[index];
      paint(false);
    }
    function dots() {
      return U.verbsIrregular.map(function (v) {
        var cls = S.verbs.mastered[v.id] ? "dotb ok" : (current && current.id === v.id ? "dotb now" : "dotb");
        return '<span class="' + cls + '"></span>';
      }).join("");
    }
    function paint(retry) {
      drill.innerHTML =
        '<div class="drill-top">' +
        '<div class="dots">' + dots() + "</div>" +
        '<span class="pill b">السؤال <b class="en" style="margin:0 3px">' + (index + 1) + "</b> من <b class=\"en\" style=\"margin:0 3px\">" + queue.length + "</b></span>" +
        "</div>" +
        (retry ? fb("info", "دي الأفعال اللي غلطت فيها — جربها تاني.") : "") +
        '<div class="verb-card"><div class="pres en">' + esc(current.present) + '</div><div class="ar">' + esc(current.ar) + "</div></div>" +
        '<div class="drill-form">' +
        '<div class="field"><label>Past <span class="l-ar">الماضي</span></label><input class="inp" id="inPast" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="..."></div>' +
        '<div class="field"><label>P.P. <span class="l-ar">التصريف الثالث</span></label><input class="inp" id="inPP" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="..."></div>' +
        "</div>" +
        '<div class="drill-actions"><button class="btn btn-primary" id="drillCheck">تحقّق</button>' +
        '<button class="btn btn-ghost btn-sm" id="drillSay">' + ICON.sound + " اسمع الفعل</button></div>" +
        '<div id="drillFb"></div>';

      var inP = $("#inPast", drill), inPP = $("#inPP", drill), fbHost = $("#drillFb", drill);
      inP.focus();
      $("#drillSay", drill).addEventListener("click", function () {
        speak(current.present + ", " + current.past + ", " + current.pp, 0.82);
      });
      function check() {
        if (drill.dataset.locked) return;
        var a = (inP.value || "").trim().toLowerCase();
        var b = (inPP.value || "").trim().toLowerCase();
        if (!a && !b) { toast("اكتب التصريفين الأول."); return; }
        var okP = a === current.past, okPP = b === current.pp;
        inP.classList.toggle("ok", okP); inP.classList.toggle("bad", !okP);
        inPP.classList.toggle("ok", okPP); inPP.classList.toggle("bad", !okPP);
        if (okP && okPP) {
          drill.dataset.locked = "1";
          S.verbs.mastered[current.id] = true; save(); updateProgress();
          streak++;
          fbHost.innerHTML = fb("ok", "صح! <b class=\"en\">" + current.present + " – " + current.past + " – " + current.pp + "</b> (" + esc(current.ar) + ")" +
            (streak >= 3 ? " · " + streak + " صح على التوالي 🔥" : ""));
          speak(current.present + ", " + current.past + ", " + current.pp, 0.85);
          setTimeout(function () { drill.dataset.locked = ""; index++; next(); }, 1100);
        } else {
          drill.dataset.locked = "1";
          if (!S.verbs.mastered[current.id] && wrongQueue.indexOf(current) === -1) wrongQueue.push(current);
          fbHost.innerHTML = fb("no", "الصح: <b class=\"en\">" + current.present + " – " + current.past + " – " + current.pp + "</b> — " + esc(current.ar) +
            "<br><span style=\"font-weight:600\">هيترجع لك في آخر التدريب.</span>");
          speak(current.past + ", " + current.pp, 0.8);
          setTimeout(function () { drill.dataset.locked = ""; index++; next(); }, 1900);
        }
      }
      $("#drillCheck", drill).addEventListener("click", check);
      [inP, inPP].forEach(function (inp) {
        inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(); } });
      });
    }
    function finish() {
      var n = count(S.verbs.mastered);
      drill.innerHTML = '<div class="result pop"><div class="stars">' + starsHTML(3) + "</div>" +
        "<h3>خلّصت الأفعال الخمسة صح!</h3>" +
        "<p>اتقنت <b class=\"en\">" + n + "</b> من <b class=\"en\">" + U.verbsIrregular.length + "</b> فعل. جرّب تاني بكرة عشان تثبت.</p>" +
        '<div class="btn-row" style="justify-content:center;margin-top:14px"><button class="btn btn-primary" id="drillAgain">تدريب جديد</button></div></div>';
      $("#drillAgain", drill).addEventListener("click", start);
      updateProgress();
    }
    start();
    return s;
  }

  /* ---------------- 07 expressions & prepositions ---------------- */
  function renderExpr() {
    var body =
      '<p class="hint">تعبيرات الدرس وحروف الجر المهمة. اسمع كل تعبير، ثم اختبر نفسك في حروف الجر.</p>' +
      '<div class="expr-grid" id="exprGrid"></div>' +
      '<div class="divider"></div>' +
      '<div class="sec-sub" style="margin-bottom:6px"><b style="color:var(--ink)">تدريب حروف الجر:</b> اختار حرف الجر الصح.</div>' +
      '<div id="prepQuiz" class="mcq"></div>';
    var s = secShell("expr", "07", "Important Expressions & Prepositions", "التعبيرات وحروف الجر", "14 تعبيرًا + تدريب على حروف الجر", body);

    var grid = $("#exprGrid", s);
    U.expressions.forEach(function (x) {
      var row = h('<div class="expr"><div class="l"><div class="e">' + esc(x.en) + '</div><div class="a">' + esc(x.ar) + "</div></div>" +
        '<button class="wbtn" aria-label="اسمع">' + ICON.sound + "</button></div>");
      $(".wbtn", row).addEventListener("click", function () { speak(x.en, 0.92); });
      grid.appendChild(row);
    });

    var host = $("#prepQuiz", s);
    var POOL = ["from", "to", "for", "during", "by", "off", "on", "at"];
    U.prepQuiz.forEach(function (q, i) {
      var stem = '<span class="en">' + esc(q.parts[0]) + '</span> <span style="display:inline-block;min-width:80px;border-bottom:2px dashed #B9C6DE;text-align:center">؟</span> <span class="en">' + esc(q.parts[1]) + "</span>";
      var card = h('<div class="qcard" style="margin-bottom:12px"><div class="qhead"><span class="qnum">' + (i + 1) + '</span><span class="qstem">' + stem + "</span></div>" +
        '<div class="opts" style="grid-template-columns:repeat(auto-fit,minmax(100px,1fr))"></div><div class="qfb"></div></div>');
      var opts = $(".opts", card), qfb = $(".qfb", card);
      var list = shuffle(POOL.filter(function (p) { return p !== q.answer; }).slice(0, 3).concat([q.answer]));
      list.forEach(function (p) {
        var b = h('<button class="opt" style="justify-content:center" data-p="' + esc(p) + '"><span class="ltr">·</span>' + esc(p) + "</button>");
        b.addEventListener("click", function () {
          if (card.dataset.locked) return;
          card.dataset.locked = "1";
          $$(".opt", opts).forEach(function (x) { x.disabled = true; });
          if (p === q.answer) {
            b.classList.add("right");
            qfb.innerHTML = fb("ok", "صح! " + esc(q.why));
            S.prep[q.id] = true; save(); updateProgress();
          } else {
            b.classList.add("wrong");
            $$(".opt", opts).forEach(function (x) { if (x.getAttribute("data-p") === q.answer) x.classList.add("right"); });
            qfb.innerHTML = fb("no", "الصح <b class=\"en\">" + esc(q.answer) + "</b> — " + esc(q.why));
          }
        });
        opts.appendChild(b);
      });
      host.appendChild(card);
    });
    return s;
  }

  /* ---------------- 08 reading ---------------- */
  function renderReading() {
    var body = '<p class="hint">نصّا الدرس كما في الكتاب. اضغط <b>🔊 اسمع النص</b> وهيقرأه لك، وتحت كل نص الترجمة العربية.</p>';
    var s = secShell("reading", "08", "Reading", "القراءة", "نصوص صفحة 84 + كلمات متشابهة", body);
    var host = $(".sec-body", s);

    U.reading.forEach(function (r) {
      var p = h('<div class="passage"><div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start;flex-wrap:wrap">' +
        '<div class="ptitle">' + esc(r.title) + "</div>" +
        '<div class="btn-row"><button class="wbtn" data-a="say">' + ICON.sound + " اسمع النص</button>" +
        '<button class="wbtn" data-a="slow">' + ICON.slow + " ببطء</button></div></div>" +
        '<div class="ptext">' + esc(r.text) + "</div>" +
        '<div class="ptrans">' + esc(r.ar) + "</div></div>");
      $('[data-a="say"]', p).addEventListener("click", function () { speak(r.text, 0.9); });
      $('[data-a="slow"]', p).addEventListener("click", function () { speak(r.text, 0.7); });
      host.appendChild(p);
    });

    var noteTitle = h('<div class="sec-sub" style="margin:20px 0 4px"><b style="color:var(--ink)">كلمات متشابهة</b> · فرّق بينها كما في الكتاب</div>');
    host.appendChild(noteTitle);
    U.notes.forEach(function (n) {
      var el = h('<div class="pair-note"><div class="pn-top">' +
        '<span>' + esc(n.a) + ' <span style="color:var(--muted);font-weight:700">' + esc(n.aForm) + "</span></span>" +
        '<span style="color:#0B7A5A;font-family:var(--ff-ar);font-size:.82rem;font-weight:700">' + esc(n.aAr) + "</span>" +
        '<span class="vs">مقابل</span>' +
        '<span>' + esc(n.b) + ' <span style="color:var(--muted);font-weight:700">' + esc(n.bForm) + "</span></span>" +
        '<span style="color:#0B7A5A;font-family:var(--ff-ar);font-size:.82rem;font-weight:700">' + esc(n.bAr) + "</span>" +
        '<button class="wbtn" style="margin-inline-start:auto" data-say>' + ICON.sound + "</button></div>" +
        '<div class="ex">' + n.ex.split(" / ").map(function (x) { return "<span>" + esc(x) + "</span>"; }).join("") + "</div></div>");
      $("[data-say]", el).addEventListener("click", function () { speak(n.ex.replace(/ \/ /g, ". "), 0.88); });
      host.appendChild(el);
    });
    return s;
  }

  /* ---------------- 09 exercise on vocabulary ---------------- */
  function renderExercise() {
    var body = '<p class="hint">التمارين الثمانية من صفحة 85. اختار الإجابة وهتعرف فورًا ليه صح أو غلط — بالعربي.</p>' +
      '<div class="match-status" style="margin-top:14px"><span class="mstat">السؤال <b class="en exi">1</b> من <b class="en">' + U.exercise.length + "</b></span>" +
      '<div class="mbar"><i style="width:0"></i></div><span class="mstat" style="color:var(--good)">صح: <b class="en exok">0</b></span></div>' +
      '<div id="exHost"></div>';
    var s = secShell("exercise", "09", "Exercise on Vocabulary", "تمارين المفردات", "8 أسئلة اختيار من متعدد + شرح عربي لكل اختيار", body);
    var host = $("#exHost", s);
    var idx = 0;
    var order = U.exercise;

    function refreshMeta() {
      var done = Object.keys(S.exercise.answers || {}).length;
      var ok = 0;
      Object.keys(S.exercise.answers || {}).forEach(function (k) {
        var q = order.filter(function (x) { return x.id === k; })[0];
        if (q && S.exercise.answers[k] === q.answer) ok++;
      });
      $(".exok", s).textContent = ok;
      $(".exi", s).textContent = Math.min(done + 1, order.length);
      $(".mbar i", s).style.width = (done / order.length * 100) + "%";
      updateProgress();
    }

    function paint() {
      host.innerHTML = "";
      var q = order[idx];
      var card = h('<div class="qcard anim"><div class="qhead"><span class="qnum">' + (idx + 1) + '</span>' +
        '<span class="qtag">' + esc(q.tag) + "</span></div>" +
        '<div class="qstem">' + esc(q.stem) + "</div>" +
        '<div class="qar">' + esc(q.ar) + "</div>" +
        '<div class="opts"></div><div class="qfb"></div></div>');
      var opts = $(".opts", card), qfb = $(".qfb", card);
      q.options.forEach(function (o, oi) {
        var b = h('<button class="opt"><span class="ltr">' + "abcd"[oi] + "</span><span>" + esc(o) + "</span></button>");
        b.addEventListener("click", function () {
          if (card.dataset.locked) return;
          card.dataset.locked = "1";
          $$(".opt", opts).forEach(function (x) { x.disabled = true; });
          S.exercise.answers[q.id] = oi;
          if (oi === q.answer) {
            b.classList.add("right");
            qfb.innerHTML = fb("ok", "<b>إجابة صحيحة.</b> " + esc(q.why[q.answer]));
          } else {
            b.classList.add("wrong");
            $$(".opt", opts)[q.answer].classList.add("right");
            qfb.innerHTML = fb("no", "<b>الإجابة الصحيحة: " + "abcd"[q.answer] + ". " + esc(q.options[q.answer]) + "</b><br>" +
              esc(q.why[oi]) + "<br><span style=\"color:#06694C\">وليه الصح: " + esc(q.why[q.answer]) + "</span>");
          }
          save();
          var nextBtn = h('<div class="btn-row" style="margin-top:14px"><button class="btn btn-primary">' +
            (idx + 1 < order.length ? "السؤال التالي " : "شوف النتيجة ") + ICON.arrow + "</button></div>");
          $("button", nextBtn).addEventListener("click", function () {
            if (idx + 1 < order.length) { idx++; paint(); refreshMeta(); }
            else { summary(); }
          });
          card.appendChild(nextBtn);
          refreshMeta();
        });
        opts.appendChild(b);
      });
      host.appendChild(card);
    }

    function summary() {
      var ok = 0;
      Object.keys(S.exercise.answers).forEach(function (k) {
        var q = order.filter(function (x) { return x.id === k; })[0];
        if (q && S.exercise.answers[k] === q.answer) ok++;
      });
      S.exercise.done = true; save();
      var wrong = order.filter(function (q) { return S.exercise.answers[q.id] !== q.answer; });
      var stars = ok === order.length ? 3 : ok >= 6 ? 2 : ok >= 4 ? 1 : 0;
      host.innerHTML = "";
      host.appendChild(h('<div class="result pop"><div class="stars">' + starsHTML(stars) + "</div>" +
        "<h3>نتيجتك: " + ok + " من " + order.length + "</h3>" +
        "<p>" + (ok === order.length ? "كل الإجابات صح! جاهز للاختبار النهائي." : "راجع الأسئلة اللي غلطت فيها تحت، وبعدها جرّب الاختبار النهائي.") + "</p></div>"));
      if (wrong.length) {
        var rev = h('<div style="margin-top:14px"><div class="sec-sub" style="margin-bottom:8px"><b style="color:var(--ink)">راجع دول:</b></div></div>');
        wrong.forEach(function (q) {
          rev.appendChild(h('<div class="qcard" style="margin-bottom:10px;padding:14px">' +
            '<div class="qstem" style="font-size:.98rem">' + esc(q.stem) + "</div>" +
            '<div class="fb ok" style="margin-top:8px">' + ICON.ok + "<div><b class=\"en\">" + esc(q.options[q.answer]) + "</b> — " + esc(q.why[q.answer]) + "</div></div></div>"));
        });
        host.appendChild(rev);
      }
      var again = h('<div class="btn-row" style="margin-top:16px"><button class="btn btn-light">أعد التمارين من الأول</button></div>');
      $("button", again).addEventListener("click", function () {
        S.exercise = { answers: {}, done: false }; idx = 0; save(); paint(); refreshMeta();
      });
      host.appendChild(again);
      refreshMeta();
    }

    var firstUnanswered = order.findIndex(function (q) { return S.exercise.answers[q.id] === undefined; });
    if (firstUnanswered === -1) { idx = order.length - 1; summary(); }
    else { idx = firstUnanswered; paint(); }
    refreshMeta();
    return s;
  }

  /* ---------------- 10 final check + certificate ---------------- */
  function renderFinal() {
    var body =
      '<p class="hint">10 أسئلة على كل حاجة في الوحدة. جاوب كل الأسئلة ثم اضغط <b>صحّح الاختبار</b>. لو جبت 7 من 10 أو أكتر، الشهادة بتتفتح باسمك.</p>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:10px 0 14px">' +
      '<span class="pill y" style="font-size:.82rem">الوقت: <b class="en" id="finalClock" style="margin:0 4px">10:00</b></span>' +
      '<span class="pill b" style="font-size:.82rem">أفضل نتيجة: <b class="en" style="margin:0 4px">' + FR((S.final && S.final.score) || 0, U.final.length) + "</b></span>" +
      '<button class="btn btn-light btn-sm" id="wsPrint2" style="margin-inline-start:auto">' + ICON.print + " ورقة عمل</button>" +
      "</div>" +
      '<div id="finalHost" class="mcq"></div>' +
      '<div class="btn-row" style="margin-top:16px"><button class="btn btn-primary" id="finalSubmit">' + ICON.check + " صحّح الاختبار</button>" +
      '<button class="btn btn-ghost btn-sm" id="finalReset">ابدأ الاختبار من جديد</button></div>' +
      '<div id="finalOut"></div>' +
      '<div class="divider"></div>' +
      '<div class="sec-sub" style="margin-bottom:8px"><b style="color:var(--ink)">الشهادة</b> · بتتفتح بعد ما تنجح في الاختبار</div>' +
      '<div id="certHost" class="cert-wrap"></div>';
    var s = secShell("final", "10", "Final Check", "الاختبار النهائي والشهادة", "نجوم + شهادة باسمك", body);

    var host = $("#finalHost", s), out = $("#finalOut", s);
    var picked = {};

    var CLOCK = 600, left = CLOCK, tickId = null;
    function fmt(t) { var m = Math.floor(t / 60), sec = t % 60; return (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec; }
    function startClock() {
      clearInterval(tickId);
      left = CLOCK;
      var el = $("#finalClock", s);
      if (el) el.textContent = fmt(left);
      tickId = setInterval(function () {
        left--;
        var e2 = $("#finalClock", s);
        if (e2) e2.textContent = fmt(Math.max(left, 0));
        if (left <= 0) { clearInterval(tickId); toast("خلص الوقت! بنصحح اللي جاوبته."); submit(); }
      }, 1000);
    }
    $("#wsPrint2", s).addEventListener("click", printWorksheet);

    function build() {
      host.innerHTML = "";
      picked = {};
      startClock();
      U.final.forEach(function (q, i) {
        var card = h('<div class="qcard" style="margin-bottom:12px"><div class="qhead"><span class="qnum">' + (i + 1) + "</span>" +
          '<span class="qtag">اختيار من متعدد</span></div><div class="qstem" style="font-size:1.02rem">' + esc(q.stem) + "</div>" +
          '<div class="opts" style="margin-top:10px"></div><div class="qfb"></div></div>');
        var opts = $(".opts", card);
        q.options.forEach(function (o, oi) {
          var b = h('<button class="opt"><span class="ltr">' + "abcd"[oi] + "</span><span>" + esc(o) + "</span></button>");
          b.addEventListener("click", function () {
            if (card.dataset.locked) return;
            $$(".opt", opts).forEach(function (x) { x.classList.remove("sel"); x.style.borderColor = ""; });
            b.style.borderColor = "var(--brand)";
            b.style.background = "var(--brand-soft)";
            picked[q.id] = oi;
          });
          opts.appendChild(b);
        });
        host.appendChild(card);
      });
      out.innerHTML = "";
      paintCert();
    }

    function submit() {
      var answered = Object.keys(picked).length;
      if (answered < U.final.length) {
        toast("لسه فاضل " + (U.final.length - answered) + " سؤال. جاوبهم كلهم الأول.");
        return;
      }
      var score = 0;
      U.final.forEach(function (q) {
        var card = host.children[U.final.indexOf(q)];
        card.dataset.locked = "1";
        var opts = $$(".opt", card);
        opts.forEach(function (x) { x.disabled = true; x.style.borderColor = ""; x.style.background = ""; });
        opts[q.answer].classList.add("right");
        if (picked[q.id] === q.answer) score++;
        else {
          opts[picked[q.id]].classList.add("wrong");
          $(".qfb", card).innerHTML = fb("no", "الصح: <b class=\"en\">" + esc(q.options[q.answer]) + "</b> — " + esc(q.why));
        }
      });
      clearInterval(tickId);
      var stars = score >= 9 ? 3 : score >= 7 ? 2 : score >= 5 ? 1 : 0;
      S.final = { score: score, done: true, stars: stars, time: CLOCK - Math.max(left, 0) }; save(); updateProgress();
      out.innerHTML = "";
      out.appendChild(h('<div class="result pop"><div class="stars">' + starsHTML(stars) + "</div>" +
        "<h3>" + score + " من " + U.final.length + "</h3>" +
        "<p>" + (score >= 7 ? "مبروك! الشهادة اتفتحت تحت 👇" : "محتاج 7 من 10 عشان الشهادة. راجع الأسئلة اللي غلطت فيها وجرب تاني.") + "</p></div>"));
      if (out.scrollIntoView) out.scrollIntoView({ behavior: "smooth", block: "center" });
      paintCert();
    }

    $("#finalSubmit", s).addEventListener("click", submit);
    $("#finalReset", s).addEventListener("click", build);

    /* ---- certificate ---- */
    function paintCert() {
      var certHost = $("#certHost", s);
      var unlocked = S.final.done && S.final.score >= 7;
      var stars = S.final.stars || 0;
      var today = new Date();
      var dateAr = today.toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
      var name = (S.name || "مؤمن").trim();

      certHost.innerHTML =
        '<div class="cert' + (unlocked ? "" : " locked") + '" id="theCert">' +
        '<div class="cert-in">' +
        '<div class="cert-eyebrow">Certificate of Achievement</div>' +
        "<h3>شهادة إتمام</h3>" +
        '<div class="sub">اللغة الإنجليزية · ' + esc(SITE.grade) + " · الوحدة الأولى (الدرسان 1 و2)</div>" +
        '<div class="name">' + esc(name) + "</div>" +
        '<div class="line"></div>' +
        '<div class="desc">أتمّ دراسة مفردات وتعبيرات وقواعد الوحدة الأولى بنجاح، واجتاز الاختبار النهائي.</div>' +
        '<div class="stars-big">' + starsHTML(stars) + "</div>" +
        '<div class="metrics">' +
        '<div class="metric"><b class="en">' + FR(S.final.score || 0, U.final.length) + "</b><span>الاختبار النهائي</span></div>" +
        '<div class="metric"><b class="en">' + FR(count(S.vocab), TOTAL_VOCAB) + "</b><span>كلمات أتقنها</span></div>" +
        '<div class="metric"><b class="en">' + Math.round(overall() * 100) + "%</b><span>إنجاز الوحدة</span></div>" +
        "</div>" +
        '<div class="sign">' +
        '<div class="who"><b>' + esc(SITE.credit) + "</b><span>" + esc(dateAr) + "</span></div>" +
        '<div class="seal">STEAM<br>ACADEMY</div>' +
        "</div></div></div>" +
        (unlocked
          ? '<div class="btn-row" style="margin-top:14px">' +
            '<button class="btn btn-primary" id="certPng">' + ICON.down + " حمّل الشهادة صورة</button>" +
            '<button class="btn btn-light" id="certPrint">' + ICON.print + " اطبع / PDF</button>" +
            '<label class="btn btn-ghost" style="cursor:text">الاسم: <input id="certName" value="' + esc(name) + '" style="border:0;background:transparent;font-family:inherit;font-weight:800;font-size:.9rem;width:110px;color:inherit;outline:none"></label>' +
            "</div>"
          : '<div class="lockmsg">' + ICON.lock + "<div>الشهادة مقفولة لحد ما تنجح في الاختبار النهائي بـ 7 من 10 على الأقل. الإجابة الصح بتظهر بعد التصحيح.</div></div>");

      if (unlocked) {
        $("#certName", certHost).addEventListener("input", function (e) {
          S.name = e.target.value || "مؤمن"; save();
          $("#theCert .name", certHost).textContent = S.name;
        });
        $("#certPng", certHost).addEventListener("click", function () { downloadCert(); });
        $("#certPrint", certHost).addEventListener("click", function () { window.print(); });
      }
    }

    function downloadCert() {
      if (document.fonts && document.fonts.ready) { document.fonts.ready.then(drawCert); }
      else { drawCert(); }
    }
    function drawCert() {
      var W = 1600, H = 1130;
      var c = document.createElement("canvas");
      c.width = W; c.height = H;
      var g = c.getContext("2d");
      g.direction = "rtl";
      // background
      var grd = g.createLinearGradient(0, 0, W, H);
      grd.addColorStop(0, "#FFFDF7"); grd.addColorStop(1, "#FFF6E4");
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.strokeStyle = "#D9C68C"; g.lineWidth = 10; g.strokeRect(40, 40, W - 80, H - 80);
      g.lineWidth = 2; g.strokeRect(64, 64, W - 128, H - 128);
      g.textAlign = "center";
      // header
      g.fillStyle = "#9A7A2E"; g.font = "700 22px Manrope, Arial";
      g.fillText("CERTIFICATE OF ACHIEVEMENT", W / 2, 170);
      g.fillStyle = "#2A2318"; g.font = "800 52px Cairo, Arial";
      g.fillText("شهادة إتمام", W / 2, 250);
      g.fillStyle = "#8A7B57"; g.font = "600 26px Cairo, Arial";
      g.fillText("اللغة الإنجليزية · " + SITE.grade + " · الوحدة الأولى (الدرسان 1 و2)", W / 2, 300);
      // name
      g.fillStyle = "#1B2A5A"; g.font = "900 76px Cairo, Arial";
      g.fillText(S.name || "مؤمن", W / 2, 420);
      g.fillStyle = "#D9C68C"; g.fillRect(W / 2 - 180, 452, 360, 3);
      // body
      g.fillStyle = "#5A4F38"; g.font = "600 28px Cairo, Arial";
      wrap(g, "أتمّ دراسة مفردات وتعبيرات وقواعد الوحدة الأولى بنجاح،", W / 2, 520, 1000);
      wrap(g, "واجتاز الاختبار النهائي.", W / 2, 566, 1000);
      // stars
      var st = S.final.stars || 0;
      g.font = "400 64px Arial";
      for (var i = 0; i < 3; i++) {
        g.fillStyle = i < st ? "#F5B224" : "#E7DCC0";
        g.fillText("★", W / 2 + (1 - i) * 86, 660);
      }
      // metrics
      g.fillStyle = "#1B2A5A"; g.font = "800 34px Manrope, Arial";
      g.fillText((S.final.score || 0) + " / " + U.final.length, W / 2 + 380, 760);
      g.fillText(count(S.vocab) + " / " + TOTAL_VOCAB, W / 2, 760);
      g.fillText(Math.round(overall() * 100) + "%", W / 2 - 380, 760);
      g.fillStyle = "#8A7B57"; g.font = "600 22px Cairo, Arial";
      g.fillText("الاختبار النهائي", W / 2 + 380, 800);
      g.fillText("كلمات أتقنها", W / 2, 800);
      g.fillText("إنجاز الوحدة", W / 2 - 380, 800);
      // signature
      g.textAlign = "start";
      g.fillStyle = "#2A2318"; g.font = "800 34px Cairo, Arial";
      g.fillText(SITE.credit, 170, 960);
      g.fillStyle = "#8A7B57"; g.font = "600 22px Cairo, Arial";
      g.fillText(new Date().toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" }), 170, 1000);
      // seal
      g.beginPath(); g.arc(W - 210, 960, 70, 0, Math.PI * 2);
      g.fillStyle = "#FBEEC9"; g.fill(); g.strokeStyle = "#D9C68C"; g.lineWidth = 4; g.stroke();
      g.textAlign = "center"; g.fillStyle = "#8A5A00"; g.font = "800 20px Manrope, Arial";
      g.fillText("STEAM", W - 210, 955); g.fillText("ACADEMY", W - 210, 980);

      var a = document.createElement("a");
      a.download = "certificate-unit1.png";
      a.href = c.toDataURL("image/png");
      a.click();
      toast("الشهادة اتحملت كصورة.");
    }
    function wrap(g, text, x, y, maxW) {
      var words = text.split(" ");
      var line = "", lines = [];
      words.forEach(function (w) {
        var t = line ? line + " " + w : w;
        if (g.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
      });
      if (line) lines.push(line);
      lines.forEach(function (l, i) { g.fillText(l, x, y + i * 44); });
    }

    if (S.final.done) {
      // show previous result without re-locking
      build();
      out.appendChild(h('<div class="result"><div class="stars">' + starsHTML(S.final.stars || 0) + "</div>" +
        "<h3>آخر نتيجة: " + S.final.score + " من " + U.final.length + "</h3><p>تقدر تعيد الاختبار في أي وقت.</p></div>"));
    } else {
      build();
    }
    return s;
  }

  /* ---------------- 11 smart review (words that come back) ---------------- */
  function renderReview() {
    var body =
      '<p class="hint">هنا الكلمة اللي تغلط فيها بترجع لك تاني في نفس التدريب لحد ما تختار معناها الصح. ولما تخلص، الكلمات اللي غلطت فيها بتفضل متسجلة وتبدأ بيها المرة الجاية.</p>' +
      '<div id="revStats" style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0"></div>' +
      '<div class="btn-row" style="margin-bottom:14px">' +
      '<button class="btn btn-primary btn-sm" id="revAll">ابدأ تدريب على كل الكلمات</button>' +
      '<button class="btn btn-light btn-sm" id="revWeak">الكلمات اللي بغلط فيها</button>' +
      "</div>" +
      '<div id="revHost"></div>';
    var s = secShell("review", "11", "Smart Review", "مراجعة الكلمات", "التكرار لحد الإتقان — الكلمة الغلط ترجع تاني", body);
    var host = $("#revHost", s), stats = $("#revStats", s);
    var queue = [], retry = [], current = null, right = 0, wrong = 0;

    function paintStats() {
      var w = S.review.wrong || {};
      var ids = Object.keys(w).sort(function (a, b) { return w[b] - w[a]; });
      stats.innerHTML =
        '<span class="pill b">اتقنت <b class="en" style="margin:0 3px">' + count(S.review.mastered) + "</b> من <b class=\"en\" style=\"margin:0 3px\">" + TOTAL_VOCAB + "</b></span>" +
        '<span class="pill y">كلمات بغلط فيها <b class="en" style="margin:0 3px">' + ids.length + "</b></span>";
      if (ids.length) {
        var box = h('<div style="margin-bottom:14px"><div class="sec-sub" style="margin-bottom:6px"><b style="color:var(--ink)">أكثر كلمات بتغلط فيها:</b></div><div style="display:flex;gap:6px;flex-wrap:wrap"></div></div>');
        var row = box.querySelector("div:last-child");
        ids.slice(0, 8).forEach(function (id) {
          var v = U.vocab.filter(function (x) { return x.id === id; })[0];
          if (v) row.appendChild(h('<span class="pill r en" style="direction:ltr">' + esc(v.w) + " ×" + w[id] + "</span>"));
        });
        host.appendChild(box);
      }
    }

    function start(onlyWeak) {
      var pool = U.vocab;
      if (onlyWeak) {
        var ids = Object.keys(S.review.wrong || {});
        pool = U.vocab.filter(function (w) { return ids.indexOf(w.id) > -1; });
        if (!pool.length) { toast("لسه مفيش كلمات مسجّلة كغلط. العب التمارين الأول وهتتسجل لوحدها."); return; }
      }
      queue = shuffle(pool);
      retry = []; right = 0; wrong = 0;
      S.review.runs = (S.review.runs || 0) + 1; save();
      next();
    }

    function next() {
      if (!queue.length) {
        if (retry.length) {
          queue = shuffle(retry); retry = [];
          host.innerHTML = "";
          host.appendChild(h(fb("info", "دور تاني على الكلمات اللي غلطت فيها — عددها <b class=\"en\">" + queue.length + "</b>.")));
          paintCard();
          return;
        }
        finish(); return;
      }
      paintCard();
    }

    function paintCard() {
      var old = $("#revCard", host);
      if (old) old.remove();
      current = queue.shift();
      var others = U.vocab.filter(function (w) { return w.id !== current.id; });
      var opts = shuffle([current].concat(shuffle(others).slice(0, 3)));
      var card = h('<div class="qcard" id="revCard"><div class="qhead"><span class="qnum">' + (right + 1) + "</span>" +
        '<span class="qtag">اختار المعنى الصح</span>' +
        '<span style="margin-inline-start:auto;display:flex;gap:10px;align-items:center">' +
        '<span class="pill g">صح <b class="en" style="margin:0 3px">' + right + "</b></span>" +
        '<span class="pill r">غلط <b class="en" style="margin:0 3px">' + wrong + "</b></span></span></div>" +
        '<div style="display:flex;align-items:center;gap:12px;justify-content:center;padding:10px 0 16px">' +
        '<span class="en" style="font-size:1.8rem;font-weight:800;letter-spacing:-.5px">' + esc(current.w) + "</span>" +
        '<button class="wbtn" id="revSay">' + ICON.sound + "</button></div>" +
        '<div class="opts"></div><div class="qfb"></div></div>');
      var optsEl = $(".opts", card), qfb = $(".qfb", card);
      $("#revSay", card).addEventListener("click", function () { speak(current.w, 0.95); });
      opts.forEach(function (o) {
        var b = h('<button class="opt" style="direction:rtl;font-family:var(--ff-ar);font-weight:700">' + esc(o.ar) + "</button>");
        b.addEventListener("click", function () {
          if (card.dataset.locked) return;
          card.dataset.locked = "1";
          $$(".opt", optsEl).forEach(function (x) { x.disabled = true; });
          if (o.id === current.id) {
            b.classList.add("right");
            right++;
            S.review.mastered[current.id] = true;
            if (S.review.wrong[current.id]) delete S.review.wrong[current.id];
            qfb.innerHTML = fb("ok", "صح! <b class=\"en\">" + esc(current.w) + "</b> = " + esc(current.ar));
            save(); updateProgress(); paintStats();
            setTimeout(next, 620);
          } else {
            b.classList.add("wrong");
            wrong++;
            S.review.wrong[current.id] = (S.review.wrong[current.id] || 0) + 1;
            retry.push(current);
            qfb.innerHTML = fb("no", "المعنى الصح: <b>" + esc(current.ar) + "</b> — الكلمة دي هترجع لك تاني في نفس التدريب.");
            save(); paintStats();
            setTimeout(next, 1300);
          }
        });
        optsEl.appendChild(b);
      });
      host.appendChild(card);
    }

    function finish() {
      var stars = wrong === 0 ? 3 : wrong <= 4 ? 2 : 1;
      var left = count(S.review.mastered);
      host.innerHTML = "";
      host.appendChild(h('<div class="result pop"><div class="stars">' + starsHTML(stars) + "</div>" +
        "<h3>خلصت كل الكلمات</h3>" +
        "<p>أخطاء في التدريب: <b class=\"en\">" + wrong + "</b> · اتقنت <b class=\"en\">" + left + "</b> من <b class=\"en\">" + TOTAL_VOCAB + "</b> كلمة.</p></div>"));
      var again = h('<div class="btn-row" style="justify-content:center;margin-top:14px"><button class="btn btn-primary">تدريب جديد</button></div>');
      $("button", again).addEventListener("click", function () { start(false); });
      host.appendChild(again);
      paintStats();
      updateProgress();
    }

    $("#revAll", s).addEventListener("click", function () { start(false); });
    $("#revWeak", s).addEventListener("click", function () { start(true); });
    paintStats();
    return s;
  }

  /* ---------------- 12 progress dashboard ---------------- */
  function renderProgress() {
    var body =
      '<p class="hint">صورة كاملة لمستواك: كل قسم وكم خلّصت منه، وأضعف نقطة تحتاج مراجعة، وورقة عمل تتطبع وتحلّها بالقلم.</p>' +
      '<div id="dash" style="display:grid;grid-template-columns:1fr;gap:10px;margin-top:16px"></div>' +
      '<div id="weakBox" style="margin-top:16px"></div>' +
      '<div class="btn-row" style="margin-top:16px">' +
      '<button class="btn btn-primary" id="wsPrint">' + ICON.print + " اطبع ورقة عمل</button>" +
      '<button class="btn btn-light" id="wsCert">شوف الشهادة</button>' +
      "</div>";
    var s = secShell("progress", "12", "My Progress", "لوحة التقدم", "كل رقم في مكانه — من غير تخمين", body);
    var dash = $("#dash", s), weak = $("#weakBox", s);

    function paint() {
      dash.innerHTML = "";
      var rows = SECTIONS.filter(function (x) { return x.id !== "progress"; }).map(function (x) {
        var pr = prog(x.id);
        return { id: x.id, ar: x.ar, p: pr.p, label: pr.label };
      });
      rows.forEach(function (r) {
        var pct = Math.round(r.p * 100);
        dash.appendChild(h('<div style="border:1px solid var(--line);border-radius:14px;padding:12px 14px;background:#fff;display:flex;align-items:center;gap:12px;flex-wrap:wrap">' +
          '<a href="#sec-' + r.id + '" style="font-weight:800;text-decoration:none;color:var(--ink);min-width:130px">' + r.ar + "</a>" +
          '<div class="mbar" style="flex:1 1 140px"><i style="width:' + pct + '%"></i></div>' +
          '<span class="en" style="font-weight:800;font-size:.86rem;color:' + (pct >= 100 ? "var(--good)" : "var(--ink-2)") + '">' + r.label + "</span>" +
          "</div>"));
      });
      var worst = rows.filter(function (r) { return r.id !== "reading"; }).sort(function (a, b) { return a.p - b.p; })[0];
      weak.innerHTML = worst && worst.p < 1
        ? '<div class="note">' + ICON.info + "<div>أضعف نقطة عندك دلوقتي: <b>" + worst.ar + "</b> (" + worst.label + "). <a href=\"#sec-" + worst.id + "\" style=\"font-weight:800\">روح راجعها</a>.</div></div>"
        : '<div class="note">' + ICON.ok + "<div>كل الأقسام مكتملة. شغل ممتاز — أعد الاختبار النهائي عشان تكسر رقمك.</div></div>";
      var f = S.final || {};
      dash.appendChild(h('<div class="result" style="margin-top:6px"><div class="stars">' + starsHTML(f.stars || 0) + "</div>" +
        "<h3>الاختبار النهائي: " + (f.score || 0) + " من " + U.final.length + "</h3>" +
        "<p>" + (f.time ? "وقتك: " + Math.floor(f.time / 60) + " د " + (f.time % 60) + " ث" : "لسه ما خلصتش الاختبار") + " · إنجاز الوحدة " + Math.round(overall() * 100) + "%</p></div>"));
    }
    paint();

    $("#wsPrint", s).addEventListener("click", printWorksheet);
    $("#wsCert", s).addEventListener("click", function () {
      var t = document.getElementById("sec-final");
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return s;
  }

  /* ---------------- printable worksheet ---------------- */
  function printWorksheet() {
    var gaps = shuffle(U.vocab).slice(0, 10);
    var defs = shuffle(U.definitions).slice(0, 6);
    var qs = U.exercise.slice(0, 4);
    var letters = ["a", "b", "c", "d", "e", "f"];
    var html =
      "<!doctype html><html lang='ar' dir='rtl'><head><meta charset='utf-8'><title>ورقة عمل — الوحدة 1</title>" +
      "<style>body{font-family:'Segoe UI',Tahoma,Arial,sans-serif;color:#111;padding:26px;max-width:820px;margin:auto}" +
      "h1{font-size:20px;margin:0 0 2px}h2{font-size:15px;margin:22px 0 8px;border-bottom:1px solid #999;padding-bottom:4px}" +
      ".meta{color:#555;font-size:12px;margin-bottom:16px}.en{direction:ltr;unicode-bidi:isolate;text-align:left}" +
      "ol{padding-inline-start:20px;line-height:2.1}li{margin-bottom:4px}.line{display:inline-block;border-bottom:1px solid #333;min-width:150px}" +
      "table{width:100%;border-collapse:collapse;font-size:13px}td,th{border:1px solid #888;padding:6px 8px;text-align:start}" +
      ".foot{margin-top:26px;font-size:11px;color:#555;border-top:1px solid #bbb;padding-top:8px}</style></head><body>" +
      "<h1>ورقة عمل — اللغة الإنجليزية · الصف الأول الإعدادي</h1>" +
      "<div class='meta'>الوحدة الأولى · الدرسان 1 و2 — الاسم: ______________________ التاريخ: ____________</div>" +
      "<h2>أ) اكتب الكلمة الإنجليزية أمام معناها</h2><ol>" +
      gaps.map(function (g) { return "<li>" + esc(g.ar) + " <span class='line'></span> <span style='color:#888;font-size:11px'>" + esc(g.form) + "</span></li>"; }).join("") +
      "</ol><h2>ب) اكتب حرف التعريف الصحيح أمام كل كلمة</h2>" +
      "<div class='en' style='font-size:12px;color:#444;margin-bottom:6px'>" +
      defs.map(function (d, i) { return "(" + letters[i] + ") " + esc(d.def); }).join(" &nbsp; ") + "</div><ol>" +
      defs.map(function (d) { return "<li class='en'>" + esc(d.w) + " &nbsp; <span class='line' style='min-width:40px'></span></li>"; }).join("") +
      "</ol><h2>ج) أكمل جدول الأفعال الشاذة</h2><table><tr><th>Present</th><th>Past</th><th>P.P.</th><th>المعنى</th></tr>" +
      U.verbsIrregular.map(function (v) { return "<tr><td class='en'>" + esc(v.present) + "</td><td></td><td></td><td>" + esc(v.ar) + "</td></tr>"; }).join("") +
      "</table><h2>د) اختار الإجابة الصحيحة</h2><ol>" +
      qs.map(function (q) {
        return "<li class='en' style='line-height:1.7'>" + esc(q.stem) + "<br><span style='font-size:12px'>" +
          q.options.map(function (o, i) { return "(" + "abcd"[i] + ") " + esc(o); }).join(" &nbsp;&nbsp; ") + "</span></li>";
      }).join("") +
      "</ol><div class='foot'>إعداد د. محمد حمدي · Unit 1 — Lessons 1 &amp; 2</div></body></html>";
    var w = window.open("", "_blank");
    if (!w) { toast("المتصفح منع فتح نافذة الطباعة. اسمح بالنوافذ المنبثقة وجرب تاني."); return; }
    w.document.open(); w.document.write(html); w.document.close();
    setTimeout(function () { try { w.focus(); w.print(); } catch (e) {} }, 350);
  }

  /* ---------------- boot ---------------- */
  function boot() {
    var main = document.getElementById("main");
    main.appendChild(renderHero());
    SECTIONS.forEach(function (sec) {
      var el = sec.render();
      main.appendChild(el);
    });

    /* nav */
    var nav = document.getElementById("nav");
    SECTIONS.forEach(function (sec) {
      nav.appendChild(h('<a href="#sec-' + sec.id + '">' + sec.ar + '<span class="tick">✓</span></a>'));
    });
    $$("#nav a").forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        var t = document.querySelector(a.getAttribute("href"));
        if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    /* active section highlight */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            $$("#nav a").forEach(function (a) {
              a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id);
            });
          }
        });
      }, { rootMargin: "-140px 0px -60% 0px", threshold: 0 });
      SECTIONS.forEach(function (sec) {
        var el = document.getElementById("sec-" + sec.id);
        if (el) io.observe(el);
      });
    }

    /* reset */
    var rb = document.getElementById("resetBtn");
    if (rb) rb.addEventListener("click", function () {
      if (!confirm("متأكد؟ كل النتايج والإجابات هتتمسح وتبدأ من الأول.")) return;
      try { localStorage.removeItem(KEY); } catch (e) {}
      location.reload();
    });

    updateProgress();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
