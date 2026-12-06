(function () {
  'use strict';
  var C = window.CURRICULUM;
  var KEY = 'engli.v1';
  var app = document.getElementById('app');
  var navEl = document.getElementById('nav');

  /* ---------------- state ---------------- */
  function defaults() {
    return { v: 1, xp: 0, streak: { n: 0, last: '' }, lessons: {}, words: [], settings: { rate: 0.9, voice: '' }, last: null };
  }
  var S = (function () {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (r && r.v === 1) {
        var d = defaults();
        return { v: 1, xp: r.xp || 0, streak: r.streak || d.streak, lessons: r.lessons || {}, words: r.words || [], settings: Object.assign(d.settings, r.settings || {}), last: r.last || null };
      }
    } catch (e) { }
    return defaults();
  })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); }
  function todayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* ---------------- curriculum lookups ---------------- */
  function level(id) { return (C.levels || []).find(function (l) { return l.id === id; }); }
  function findUnit(id) { for (var i = 0; i < C.levels.length; i++) { var l = C.levels[i]; var u = (l.units || []).find(function (x) { return x.id === id; }); if (u) return { unit: u, level: l }; } return null; }
  function findLesson(id) { for (var i = 0; i < C.levels.length; i++) { var l = C.levels[i]; for (var j = 0; j < (l.units || []).length; j++) { var u = l.units[j]; for (var k = 0; k < u.lessons.length; k++) { if (u.lessons[k].id === id) return { lesson: u.lessons[k], unit: u, level: l, ui: j, li: k }; } } } return null; }
  function isDone(id) { return !!(S.lessons[id] && S.lessons[id].done); }
  function unitDone(u) { return u.lessons.filter(function (l) { return isDone(l.id); }).length; }
  function unitPct(u) { return Math.round(unitDone(u) / u.lessons.length * 100); }
  function levelStats(l) {
    var total = 0, done = 0;
    (l.units || []).forEach(function (u) { u.lessons.forEach(function (x) { total++; if (isDone(x.id)) done++; }); });
    return { total: total, done: done, pct: total ? Math.round(done / total * 100) : 0 };
  }
  function nextLesson() {
    for (var i = 0; i < C.levels.length; i++) {
      var l = C.levels[i]; if (!l.ready) continue;
      for (var j = 0; j < (l.units || []).length; j++) {
        var u = l.units[j];
        for (var k = 0; k < u.lessons.length; k++) if (!isDone(u.lessons[k].id)) return { lesson: u.lessons[k], unit: u, level: l };
      }
    }
    return null;
  }
  function nextLessonIn(level) {
    if (!level) return null;
    for (var j = 0; j < (level.units || []).length; j++) {
      var u = level.units[j];
      for (var k = 0; k < u.lessons.length; k++) if (!isDone(u.lessons[k].id)) return { lesson: u.lessons[k], unit: u, level: level };
    }
    return null;
  }
  function nextInLevelsFrom(idx) {
    for (var i = idx; i < C.levels.length; i++) {
      var l = C.levels[i]; if (!l.ready) continue;
      var n = nextLessonIn(l); if (n) return n;
    }
    return null;
  }
  function nextUpFrom(level) {
    if (!level) return nextLesson();
    var n = nextLessonIn(level);
    if (n) return n;
    return nextInLevelsFrom(C.levels.indexOf(level) + 1);
  }
  function nextUp() {
    var lv = null;
    if (S.last && S.last.lessonId) { var f = findLesson(S.last.lessonId); lv = f && f.level; }
    return nextUpFrom(lv) || nextLesson();
  }

  /* ---------------- speech ---------------- */
  var voices = [];
  function loadVoices() {
    try { voices = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(function (v) { return /^en/i.test(v.lang); }); } catch (e) { voices = []; }
  }
  loadVoices();
  if (window.speechSynthesis) speechSynthesis.onvoiceschanged = loadVoices;
  function pickVoice() {
    if (S.settings.voice) { var v0 = voices.find(function (v) { return v.name === S.settings.voice; }); if (v0) return v0; }
    var pref = ['Samantha', 'Google US English', 'Karen', 'Daniel', 'Moira', 'Alex', 'Microsoft Aria', 'Google UK English Female'];
    for (var i = 0; i < pref.length; i++) { var v = voices.find(function (x) { return x.name === pref[i]; }); if (v) return v; }
    return voices.find(function (v) { return /en[-_]US/i.test(v.lang); }) || voices[0] || null;
  }
  function speak(text, btn) {
    if (!window.speechSynthesis) { toast('النطق مش مدعوم على المتصفح ده'); return; }
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = 'en-US'; u.rate = S.settings.rate || 0.9;
      var v = pickVoice(); if (v) { u.voice = v; u.lang = v.lang; }
      if (btn) {
        btn.classList.add('on');
        var off = function () { btn.classList.remove('on'); };
        u.onend = off; u.onerror = off;
        setTimeout(off, 6000);
      }
      speechSynthesis.speak(u);
    } catch (e) { }
  }

  /* ---------------- toast ---------------- */
  var toastT;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(function () { t.classList.remove('show'); }, 1900);
  }

  /* ---------------- router ---------------- */
  function go(h) { if (location.hash === h) route(); else location.hash = h; }
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var parts = h.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    if (parts[0] === 'lesson' && parts[1]) { renderPlayerShell(parts[1]); return; }
    navEl.innerHTML = navHTML(h);
    if (parts[0] === 'level' && parts[1]) renderLevel(parts[1]);
    else if (parts[0] === 'learn') renderLearn();
    else if (parts[0] === 'unit' && parts[1]) renderUnit(parts[1]);
    else if (parts[0] === 'review') renderReview();
    else if (parts[0] === 'progress') renderProgress();
    else if (parts[0] === 'settings') renderSettings();
    else if (parts[0] === 'alphabet') renderAlphabet();
    else renderHome();
  }
  window.addEventListener('hashchange', route);

  function navHTML(h) {
    var items = [['/', '🏠', 'الرئيسية'], ['/learn', '📚', 'المستويات'], ['/review', '🔁', 'المراجعة'], ['/progress', '📈', 'تقدمي']];
    var active = h === '/' ? '/' : '/' + h.split('/')[1];
    return '<div class="nav"><div class="nav-in">' + items.map(function (it) {
      var cls = (it[0] === '/' ? h === '/' : active === it[0]) ? 'active' : '';
      return '<a href="#' + it[0] + '" class="' + cls + '"><span class="i">' + it[1] + '</span><span>' + it[2] + '</span></a>';
    }).join('') + '</div></div>';
  }

  /* ---------------- home ---------------- */
  function greeting() {
    var h = new Date().getHours();
    if (h < 12) return 'صباح الخير';
    if (h < 18) return 'مساء الخير';
    return 'مساء الخير';
  }
  function ringSVG(pct, size, stroke, color) {
    var r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 ' + size + ' ' + size + '" style="transform:rotate(-90deg)">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + (c * (1 - pct / 100)).toFixed(1) + '"/></svg>';
  }
  function levelChips(activeId) {
    return '<div class="lv-chips">' + C.levels.map(function (l) {
      var s = levelStats(l);
      return '<button class="lv-chip ' + (l.id === activeId ? 'on' : '') + ' ' + (l.ready ? '' : 'soon') + '" data-act="' + (l.ready ? 'go' : 'soon') + '" data-href="/level/' + l.id + '">' +
        '<div class="c">' + esc(l.code) + '</div><div class="n">' + esc(l.title.split('—')[0].trim()) + '</div>' +
        (l.ready ? '<div class="pb"><i style="width:' + s.pct + '%"></i></div>' : '<div class="n" style="margin-top:5px">قريباً</div>') + '</button>';
    }).join('') + '</div>';
  }
  function pathHTML(units, levelId) {
    return '<div class="path">' + units.map(function (u, i) {
      var p = unitPct(u), done = p === 100;
      return '<button class="node ' + (done ? 'done' : '') + '" data-act="go" data-href="/unit/' + u.id + '">' +
        '<div class="bub" style="--p:' + p + '"><i>' + (u.icon || '📘') + '</i></div>' +
        '<div class="node-t grow"><h3 dir="auto">' + esc(u.title) + '</h3><div class="sub">' + u.lessons.length + ' دروس · ' + (done ? 'خلصت' : p + '%') + '</div></div>' +
        '<div class="go-ic">' + (done ? '✓' : '‹') + '</div></button>';
    }).join('') + '</div>';
  }
  function renderHome() {
    var nl = nextUp(), a1 = (nl && nl.level) || C.levels[0], st = levelStats(a1);
    var hero;
    if (nl) {
      hero = '<div class="hero"><div class="hero2"><div class="grow"><div class="k">كمّل من حيث وقفت</div><div class="t" dir="auto">' + esc(nl.lesson.title) + '</div><div class="d">' + esc(nl.unit.title) + '</div></div>' +
        '<div class="ring-w">' + ringSVG(st.pct, 78, 7, '#fff') + '<b>' + st.pct + '%</b></div></div>' +
        '<button class="cta" data-act="open-lesson" data-id="' + nl.lesson.id + '">نبدأ ▶</button></div>';
    } else {
      hero = '<div class="hero"><div class="hero2"><div class="grow"><div class="k">خلّصت المستوى الأول</div><div class="t">A1 كامل ✅</div><div class="d">راجع كلماتك، والمستوى الجاي جاي</div></div>' +
        '<div class="ring-w">' + ringSVG(100, 78, 7, '#fff') + '<b>100%</b></div></div>' +
        '<button class="cta" data-act="go" data-href="/review">راجع كلماتك</button></div>';
    }
    app.innerHTML =
      '<div class="topbar"><div class="topbar-row"><div class="brand"><div class="brand-logo">🔤</div><div>إنجليزي</div></div><div class="spacer"></div>' +
      '<div class="pill">🔥 ' + (S.streak.n || 0) + '</div><div class="pill" style="margin-inline-start:6px">⚡ ' + S.xp + '</div></div>' +
      '<h1>إنجليزي من الصفر</h1><p>خطوة صغيرة كل يوم، وبعد شهور هتتكلم</p></div>' +
      hero +
      '<div class="section" style="padding-inline:0"><div class="section-head" style="padding-inline:16px"><h2>المستويات</h2><span class="muted">' + C.levels.length + ' مستويات</span></div>' + levelChips(a1.id) + '</div>' +
      '<div class="section"><div class="section-head"><h2>مسارك في ' + esc(a1.code) + '</h2><a href="#/level/' + a1.id + '">التفاصيل</a></div>' + pathHTML(a1.units, a1.id) + '</div>' +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/alphabet"><div style="font-size:24px">🔡</div><div style="font-weight:700;font-size:13px;margin-top:4px">الحروف والأصوات</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/review"><div style="font-size:24px">🗂️</div><div style="font-weight:700;font-size:13px;margin-top:4px">كلماتي (' + S.words.length + ')</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/progress"><div style="font-size:24px">📈</div><div style="font-weight:700;font-size:13px;margin-top:4px">تقدمي</div></button></div></div>';
  }


  function renderLearn() {
    app.innerHTML = header('المستويات', 'من الصفر لحد المتقدم — كل مستوى مبني على اللي قبله') +
      '<div class="screen"><div class="section">' + C.levels.map(function (l, i) {
        var st = levelStats(l);
        var badge = l.ready ? 'l' + Math.min(i, 4) : 'lx';
        return '<button class="level-card ' + (l.ready ? '' : 'locked') + '" data-act="' + (l.ready ? 'go' : 'soon') + '" data-href="/level/' + l.id + '">' +
          '<div class="badge ' + badge + '">' + esc(l.code) + '</div>' +
          '<div class="grow"><h3>' + esc(l.title) + '</h3><div class="sub">' + esc(l.desc) + '</div>' +
          (l.ready ? '<div class="bar" style="margin-top:8px"><i style="width:' + st.pct + '%"></i></div><div class="mini">' + st.done + ' من ' + st.total + ' دروس</div>' : '<div class="mini" style="color:#94a3b8">قيد الإعداد</div>') +
          '</div><div class="chev">' + (l.ready ? '\u2039' : '\u{1F512}') + '</div></button>';
      }).join('') + '</div></div>';
  }

  /* ---------------- level ---------------- */
  function renderLevel(id) {
    var l = level(id); if (!l) return go('/');
    var s = levelStats(l);
    app.innerHTML = header(l.code + ' — ' + l.title, l.desc) +
      '<div class="screen">' +
      '<div class="section"><div class="card"><div class="row"><div class="grow"><div class="muted" style="font-size:12.5px">تقدمك في المستوى</div><div style="font-weight:800;font-size:20px;margin-top:2px;color:#0f766e">' + s.pct + '%</div></div>' +
      '<div style="text-align:center"><div class="muted" style="font-size:12.5px">خلصت</div><div style="font-weight:800;font-size:20px;margin-top:2px">' + s.done + '/' + s.total + '</div></div></div>' +
      '<div class="bar" style="margin-top:10px"><i style="width:' + s.pct + '%"></i></div></div></div>' +
      '<div class="section">' + pathHTML(l.units || [], l.id) + '</div>' +
      (l.tip ? '' : '') + '</div>';
  }

  /* ---------------- unit ---------------- */
  function renderUnit(id) {
    var f = findUnit(id); if (!f) return go('/');
    var u = f.unit, l = f.level;
    app.innerHTML = header(u.title, l.code + ' · ' + unitDone(u) + ' من ' + u.lessons.length + ' دروس مكتملة') +
      '<div class="screen"><div class="section">' + u.lessons.map(function (le, i) {
        var done = isDone(le.id), isQuiz = !!le.quiz;
        var sc = S.lessons[le.id] && S.lessons[le.id].score;
        return '<button class="lesson-row ' + (done ? 'done' : '') + ' ' + (isQuiz ? 'quiz' : '') + '" data-act="open-lesson" data-id="' + le.id + '">' +
          '<div class="num">' + (done ? '✓' : (isQuiz ? '★' : (i + 1))) + '</div>' +
          '<div class="grow"><h3 dir="auto">' + esc(le.title) + '</h3><div class="sub">' + esc(le.sub || '') + (done && sc ? ' · ' + sc + '%' : '') + '</div></div>' +
          '<div class="chev">‹</div></button>';
      }).join('') + '</div>' +
      (u.tip ? '<div class="section"><div class="card" style="background:#fffbeb;box-shadow:none;border:1px solid #fde68a"><div style="font-size:13.5px;color:#92400e"><b>نصيحة:</b> ' + esc(u.tip) + '</div></div></div>' : '') +
      '</div>';
  }

  function header(title, sub) {
    return '<div class="topbar"><div class="topbar-row"><button class="icon-btn" style="background:rgba(255,255,255,.18);color:#fff;box-shadow:none" data-act="back" aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><div class="spacer"></div>' +
      '<div class="pill">🔥 ' + (S.streak.n || 0) + '</div><div class="pill" style="margin-inline-start:6px">⚡ ' + S.xp + '</div></div>' +
      '<h1 style="margin-top:10px">' + esc(title) + '</h1><p>' + esc(sub || '') + '</p></div>';
  }

  /* ---------------- lesson player ---------------- */
  var P = null;
  function renderPlayerShell(id) {
    var f = findLesson(id); if (!f) return go('/');
    P = { f: f, i: 0, per: {}, started: Date.now() };
    navEl.innerHTML = '';
    drawStep();
  }
  function drawStep() {
    var f = P.f, step = f.lesson.steps[P.i], total = f.lesson.steps.length;
    var pct = Math.round(P.i / total * 100);
    app.innerHTML =
      '<div class="player"><div class="pbar-wrap"><div class="pbar-top">' +
      '<button class="icon-btn" data-act="exit">✕</button>' +
      '<div class="grow"><div class="t truncate" dir="auto">' + esc(f.lesson.title) + '</div><div class="s">' + esc(f.unit.title) + ' · ' + (P.i + 1) + ' من ' + total + '</div></div>' +
      '<div class="pill" style="background:#fff7ed;color:#c2410c">⚡ ' + S.xp + '</div></div>' +
      '<div class="bar"><i style="width:' + pct + '%"></i></div></div>' +
      '<div class="pscroll" id="pscroll"><div class="step" id="step"></div></div>' +
      '<div class="pfoot"><div class="inner"><button class="btn btn-primary" id="nextBtn">' + (isEx(step) ? 'تحقق' : 'التالي') + '</button></div></div></div>';
    var box = document.getElementById('step');
    var sc = document.getElementById('pscroll');
    if (sc) sc.scrollTop = 0;
    P.checked = false;
    P.check = null;
    var isExercise = buildStep(step, box);
    var btn = document.getElementById('nextBtn');
    if (isExercise) { btn.disabled = true; P.needAnswer = true; }
    btn.onclick = function () {
      if (isExercise && !P.checked) {
        var r = P.check ? P.check() : { ok: false };
        if (r && r.ready === false) { toast('جاوب الأول 🙂'); return; }
        P.checked = true;
        var rec = P.per[P.i] || (P.per[P.i] = { tries: 0 });
        rec.tries++;
        rec.ok = !!r.ok;
        markFeedback(box, r, step);
        btn.disabled = false;
        btn.textContent = P.i === total - 1 ? 'إنهاء الدرس' : 'التالي';
        return;
      }
      if (P.i === total - 1) return finishLesson();
      P.i++; drawStep();
    };
  }
  function isEx(step) { return ['choice', 'listen', 'type', 'order', 'match'].indexOf(step.t) >= 0; }

  function buildStep(step, box) {
    var h = '';
    if (step.t === 'note') {
      h = '<h2>' + esc(step.title) + '</h2>' + (step.lead ? '<div class="lead">' + esc(step.lead) + '</div>' : '') + '<div class="rich">' + step.html + '</div>';
    } else if (step.t === 'vocab') {
      h = '<h2>' + esc(step.title || 'كلمات جديدة') + '</h2><div class="lead">دوس على 🔊 تسمع النطق، وعلى ★ تحفظ الكلمة للمراجعة</div>' +
        step.items.map(function (it, i) {
          var saved = S.words.some(function (w) { return w.en === it.en; });
          return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(it.en) + '">🔊</button>' +
            '<div class="grow"><div class="w en">' + esc(it.en) + '</div><div class="ar">' + esc(it.ar) + '</div>' +
            (it.ex ? '<div class="ex"><span class="en">' + esc(it.ex) + '</span><br><span style="color:#94a3b8">' + esc(it.exAr || '') + '</span></div>' : '') +
            '</div><button class="star ' + (saved ? 'on' : '') + '" data-act="word" data-en="' + esc(it.en) + '" data-ar="' + esc(it.ar) + '" data-ex="' + esc(it.ex || '') + '">★</button></div>';
        }).join('');
    } else if (step.t === 'grammar') {
      h = '<h2>' + esc(step.title) + '</h2><div class="rich">' + step.html + '</div>' +
        (step.table ? '<table class="g" style="margin-top:12px"><tr>' + step.table.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' +
          step.table.rows.map(function (r) { return '<tr>' + r.map(function (c, ci) { return '<td' + (ci === 0 ? ' class="en"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' : '') +
        (step.examples ? '<div style="margin-top:12px">' + step.examples.map(function (e) {
          return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(e.en) + '">🔊</button><div class="grow"><div class="en" style="font-weight:600;font-size:14.5px">' + esc(e.en) + '</div><div class="ar" style="font-size:12.5px;color:#64748b">' + esc(e.ar) + '</div></div></div>';
        }).join('') + '</div>' : '');
    } else if (step.t === 'dialogue') {
      h = '<h2>' + esc(step.title || 'حوار') + '</h2><div class="lead">اسمع الحوار كله وبعدين اقرأه</div>' +
        '<button class="btn btn-indigo" style="margin-bottom:12px" data-act="say-all" data-lines="' + esc(step.lines.map(function (l) { return l.en; }).join('|')) + '">🔊 اسمع الحوار كامل</button>' +
        '<div class="dlg">' + step.lines.map(function (l) {
          return '<div class="line"><div class="who">' + esc(l.s) + '</div><div class="grow"><div class="en2 en">' + esc(l.en) + '</div><div class="ar2">' + esc(l.ar) + '</div></div>' +
            '<button class="speak" style="width:32px;height:32px;font-size:15px" data-act="say" data-text="' + esc(l.en) + '">🔊</button></div>';
        }).join('') + '</div>';
    } else if (step.t === 'choice' || step.t === 'listen') {
      var opts = step.options.map(function (o, i) { return { text: o, i: i }; });
      if (step.shuffle !== false) opts = shuffle(opts);
      P.choice = null;
      h = '<h2>' + (step.t === 'listen' ? 'اسمع واختار' : 'اختار الإجابة الصح') + '</h2>' +
        (step.t === 'listen' ? '<div style="text-align:center;margin:10px 0 4px"><button class="speak" style="width:74px;height:74px;border-radius:24px;font-size:32px" data-act="say" data-text="' + esc(step.audio) + '">🔊</button><div class="muted" style="margin-top:8px">دوس تسمع تاني</div></div>' : '') +
        '<div class="qbox"><div class="qtext ' + (step.t === 'choice' && /[a-zA-Z]/.test(step.q) && !/[\u0600-\u06FF]/.test(step.q) ? 'en' : '') + '">' + esc(step.q) + '</div>' +
        (step.qar ? '<div class="muted" style="margin-bottom:4px">' + esc(step.qar) + '</div>' : '') +
        opts.map(function (o) {
          return '<button class="opt" data-act="pick" data-i="' + o.i + '"><span class="k">' + String.fromCharCode(65 + o.i) + '</span><span class="' + (/^[\x00-\x7F]+$/.test(o.text) ? 'en' : '') + '">' + esc(o.text) + '</span></button>';
        }).join('') + '</div>';
      P.check = function () {
        if (P.choice === null) return { ready: false };
        var ok = P.choice === step.answer;
        box.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          var i = +b.dataset.i;
          if (i === step.answer) b.classList.add('correct');
          else if (i === P.choice) b.classList.add('wrong');
        });
        return { ok: ok, why: step.explain || (ok ? '' : 'الإجابة الصح: ' + step.options[step.answer]) };
      };
    } else if (step.t === 'type') {
      var answers = step.answers || [step.answer];
      h = '<h2>اكتب بالإنجليزي</h2><div class="qbox"><div class="qtext">' + esc(step.q) + '</div>' +
        (step.qar ? '<div class="muted">' + esc(step.qar) + '</div>' : '') +
        (step.hint ? '<div class="muted" style="margin-top:6px">💡 ' + esc(step.hint) + '</div>' : '') +
        '<input class="type-in" id="typeIn" autocomplete="off" autocorrect="off" autocapitalize="none" spellcheck="false" placeholder="type here…"></div>';
      P.check = function () {
        var inp = box.querySelector('#typeIn');
        var val = (inp.value || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]$/, '');
        var ok = answers.some(function (a) { return a.trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.!?]$/, '') === val; });
        inp.style.borderColor = ok ? '#86efac' : '#fca5a5';
        inp.style.background = ok ? '#dcfce7' : '#fee2e2';
        inp.disabled = true;
        return { ok: ok, why: ok ? '' : 'الإجابة الصح: ' + answers[0] };
      };
      setTimeout(function () { var i = box.querySelector('#typeIn'); if (i) { i.focus(); i.oninput = function () { document.getElementById('nextBtn').disabled = !i.value.trim(); }; } }, 60);
    } else if (step.t === 'order') {
      var words = shuffle(step.words);
      P.order = [];
      h = '<h2>رتّب الكلمات</h2><div class="qbox"><div class="qtext">' + esc(step.q) + '</div>' +
        (step.qar ? '<div class="muted">' + esc(step.qar) + '</div>' : '') +
        '<div class="order-pool" id="orderOut" style="background:#eef2ff;border-style:solid;border-color:#c7d2fe"></div>' +
        '<div class="order-pool" id="orderPool">' + words.map(function (w, i) { return '<button class="chip" data-act="word-add" data-w="' + esc(w) + '">' + esc(w) + '</button>'; }).join('') + '</div></div>';
      P.check = function () {
        var got = P.order.join(' ').trim().toLowerCase().replace(/[.!?]$/, '');
        var want = step.answer.trim().toLowerCase().replace(/[.!?]$/, '');
        return { ok: got === want, why: got === want ? '' : 'الجملة الصح: ' + step.answer };
      };
    } else if (step.t === 'match') {
      var left = shuffle(step.pairs.map(function (p, i) { return { t: p[0], i: i }; }));
      var right = shuffle(step.pairs.map(function (p, i) { return { t: p[1], i: i }; }));
      P.match = { sel: null, left: left, right: right, done: 0, total: step.pairs.length };
      h = '<h2>وصّل الكلمة بمعناها</h2><div class="lead">دوس على كلمة إنجليزي وبعدها معناها بالعربي</div>' +
        '<div class="match-grid" id="matchGrid">' +
        left.map(function (o) { return '<button class="mchip en" data-act="m-left" data-i="' + o.i + '">' + esc(o.t) + '</button>'; }).join('') +
        right.map(function (o) { return '<button class="mchip" data-act="m-right" data-i="' + o.i + '">' + esc(o.t) + '</button>'; }).join('') + '</div>';
      P.check = function () { return { ok: P.match.done === P.match.total, why: '' }; };
      setTimeout(function () { document.getElementById('nextBtn').disabled = true; }, 0);
    } else {
      h = '<h2>' + esc(step.title || '') + '</h2><div class="rich">' + (step.html || '') + '</div>';
    }
    box.innerHTML = h;
    return isEx(step);
  }

  function markFeedback(box, r, step) {
    var old = box.querySelector('.fb'); if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'fb ' + (r.ok ? 'ok' : 'no');
    d.innerHTML = '<div>' + (r.ok ? '✅' : '❌') + '</div><div><div>' + (r.ok ? 'صح! برافو' : 'مش دقيق') + '</div>' +
      (r.why ? '<div class="why">' + esc(r.why) + '</div>' : '') + '</div>';
    box.appendChild(d);
  }

  function finishLesson() {
    var id = P.f.lesson.id, lesson = P.f.lesson;
    var exIds = [];
    lesson.steps.forEach(function (s, i) { if (isEx(s)) exIds.push(i); });
    var okCount = exIds.filter(function (i) { return P.per[i] && P.per[i].ok && P.per[i].tries === 1; }).length;
    var score = exIds.length ? Math.round(okCount / exIds.length * 100) : 100;
    var prev = S.lessons[id];
    var first = !prev || !prev.done;
    var xp = 20 + Math.round(score / 5);
    S.xp += xp;
    S.lessons[id] = { done: true, score: Math.max(score, (prev && prev.score) || 0), at: Date.now() };
    // streak
    var t = todayStr();
    var y = todayStr(new Date(Date.now() - 86400000));
    if (S.streak.last !== t) { S.streak.n = (S.streak.last === y ? (S.streak.n || 0) + 1 : 1); S.streak.last = t; }
    S.last = { lessonId: id };
    save();
    var f = P.f;
    var nl = nextUpFrom(f.level);
    app.innerHTML = '<div class="topbar"><div class="topbar-row"><div class="brand"><div class="brand-logo">🎉</div><div>تمام!</div></div><div class="spacer"></div><div class="pill">🔥 ' + S.streak.n + '</div></div></div>' +
      '<div class="done"><div class="big">🎉</div><h2>خلّصت الدرس</h2><p class="muted">' + esc(lesson.title) + '</p>' +
      '<div class="xp">⚡ +' + xp + ' XP</div>' +
      '<div class="stats3"><div><b>' + score + '%</b><span>دقة الإجابات</span></div><div><b>' + (P.per && exIds.filter(function (i) { return P.per[i]; }).length) + '/' + exIds.length + '</b><span>تمارين</span></div><div><b>' + S.streak.n + '</b><span>يوم متواصل</span></div></div>' +
      '<div style="margin-top:22px">' + (nl ? '<button class="btn btn-primary" data-act="open-lesson" data-id="' + nl.lesson.id + '">الدرس الجاي: ' + esc(nl.lesson.title) + '</button>' : '<button class="btn btn-primary" data-act="go" data-href="/learn">خلصت كل دروس ' + esc(f.level.code) + ' ✅</button>') + '</div>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/unit/' + f.unit.id + '">رجوع للوحدة</button></div>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="open-lesson" data-id="' + id + '">أعد الدرس</button></div></div>';
    navEl.innerHTML = navHTML('/');
    window.scrollTo(0, 0);
    burst();
    P = null;
  }

  /* ---------------- review ---------------- */
  var R = { i: 0, flip: false };
  function renderReview() {
    if (!S.words.length) {
      app.innerHTML = header('المراجعة', 'الكلمات اللي حفظتها بالنجمة') +
        '<div class="empty"><div class="i">🗂️</div><h3>لسه مفيش كلمات محفوظة</h3><p style="margin-top:6px">في أي درس، دوس على ★ جنب الكلمة عشان تتحفظ هنا وتراجعها بعدين.</p>' +
        '<div style="margin-top:16px"><button class="btn btn-primary" data-act="go" data-href="/learn">روح للدروس</button></div></div>';
      return;
    }
    var w = S.words[R.i % S.words.length];
    app.innerHTML = header('المراجعة', S.words.length + ' كلمة محفوظة · دوس على البطاقة تقلبها') +
      '<div class="section"><div class="flash ' + (R.flip ? 'flipped' : '') + '" data-act="flip"><div class="flash-in">' +
      '<div class="face front"><div class="big-en en">' + esc(w.en) + '</div><button class="speak" data-act="say" data-text="' + esc(w.en) + '">🔊</button><div class="muted">دوس تقلب</div></div>' +
      '<div class="face back"><div class="big-ar">' + esc(w.ar) + '</div>' + (w.ex ? '<div class="en" style="font-size:13px;opacity:.85;direction:ltr">' + esc(w.ex) + '</div>' : '') + '</div>' +
      '</div></div>' +
      '<div class="row" style="margin-top:16px;gap:10px"><button class="btn btn-line grow" data-act="rev-prev">↷ السابقة</button>' +
      '<button class="btn btn-primary grow" data-act="rev-next">التالية ↶</button></div>' +
      '<div class="muted" style="text-align:center;margin-top:10px">' + (R.i + 1) + ' من ' + S.words.length + '</div>' +
      '<div style="margin-top:18px"><button class="btn btn-indigo" data-act="quiz-words">اختبرني في الكلمات ⚡</button></div>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/progress">شوف تقدمي</button></div></div>';
  }

  function quizWords() {
    if (S.words.length < 4) { toast('محتاج 4 كلمات على الأقل'); return; }
    var qs = shuffle(S.words).slice(0, 8).map(function (w) {
      var others = shuffle(S.words.filter(function (x) { return x.ar !== w.ar; })).slice(0, 3).map(function (x) { return x.ar; });
      var opts = shuffle([w.ar].concat(others));
      return { t: 'choice', q: w.en, options: opts, answer: opts.indexOf(w.ar), explain: w.en + ' = ' + w.ar };
    });
    P = { f: { lesson: { id: 'quiz-words', title: 'اختبار الكلمات', steps: qs }, unit: { id: '', title: 'مراجعة' }, level: { code: 'A1' } }, i: 0, per: {}, started: Date.now(), custom: true };
    navEl.innerHTML = '';
    drawStep();
  }

  /* ---------------- progress ---------------- */
  function renderProgress() {
    var a1 = C.levels[0], s = levelStats(a1);
    app.innerHTML = header('تقدمي', 'كل حاجة بتتسجل على الجهاز') +
      '<div class="section"><div class="card"><div class="row"><div class="grow"><div class="muted">إجمالي النقط</div><div style="font-size:26px;font-weight:800;color:#0f766e">' + S.xp + ' XP</div></div><div style="text-align:center"><div class="muted">أيام متواصلة</div><div style="font-size:26px;font-weight:800;color:#c2410c">🔥 ' + S.streak.n + '</div></div></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>المستوى A1</h2><span class="muted">' + s.done + '/' + s.total + '</span></div><div class="card">' +
      (a1.units || []).map(function (u) {
        return '<div style="margin-bottom:12px"><div class="row" style="margin-bottom:5px"><div class="grow" style="font-size:13.5px;font-weight:600">' + esc(u.title) + '</div><div class="muted" style="font-size:12px">' + unitDone(u) + '/' + u.lessons.length + '</div></div><div class="bar"><i style="width:' + unitPct(u) + '%"></i></div></div>';
      }).join('') + '</div></div>' +
      '<div class="section"><div class="section-head"><h2>إحصائيات</h2></div><div class="card">' +
      '<div class="stat-line"><span>دروس مكتملة</span><b>' + s.done + '</b></div>' +
      '<div class="stat-line"><span>كلمات محفوظة</span><b>' + S.words.length + '</b></div>' +
      '<div class="stat-line"><span>آخر درس</span><b>' + (S.last ? esc((findLesson(S.last.lessonId) || { lesson: { title: 'اختبار كلمات' } }).lesson.title) : '—') + '</b></div>' +
      '</div></div>' +
      '<div class="section"><button class="btn btn-ghost" data-act="go" data-href="/settings">الإعدادات</button></div>';
  }

  /* ---------------- settings ---------------- */
  function renderSettings() {
    var rates = [['0.7', 'بطيء'], ['0.9', 'عادي'], ['1.1', 'سريع']];
    app.innerHTML = header('الإعدادات', 'النطق والتقدم') +
      '<div class="section"><div class="section-head"><h2>سرعة النطق</h2></div><div class="chips">' +
      rates.map(function (r) { return '<button class="chip-tab ' + (String(S.settings.rate) === r[0] ? 'on' : '') + '" data-act="rate" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div>' +
      '<div style="margin-top:10px"><button class="btn btn-line" data-act="say" data-text="Hello, how are you today?">🔊 جرّب الصوت</button></div></div>' +
      '<div class="section"><div class="section-head"><h2>صوت النطق</h2></div><div class="card"><select id="voiceSel" style="width:100%;padding:12px;border-radius:12px;border:1.5px solid #e6ebf3;font-size:14px;direction:ltr">' +
      '<option value="">تلقائي (أفضل صوت متاح)</option>' + voices.map(function (v) { return '<option value="' + esc(v.name) + '"' + (S.settings.voice === v.name ? ' selected' : '') + '>' + esc(v.name + ' — ' + v.lang) + '</option>'; }).join('') + '</select>' +
      '<div class="muted" style="margin-top:8px">الأصوات المتاحة: ' + voices.length + '. لو مفيش غير واحد، نزّل أصوات من إعدادات الآيفون ← إمكانية الوصول ← المحتوى المنطوق.</div></div></div>' +
      '<div class="section"><div class="section-head"><h2>التطبيق</h2></div><div class="card"><div style="font-size:13.5px;line-height:1.9">' +
      '<b>تثبيت على الشاشة:</b> من سفاري دوس على زرار المشاركة ⬆️ ← «إضافة إلى الشاشة الرئيسية».<br>' +
      '<b>بياناتك:</b> كل تقدمك محفوظ على الجهاز نفسه (مش على سيرفر).</div></div></div>' +
      '<div class="section"><button class="btn btn-ghost" style="color:#b91c1c" data-act="reset">امسح كل التقدم</button></div>' +
      '<div class="section" style="text-align:center"><div class="muted" style="font-size:12px">إنجليزي · نسخة 1.0 · A1</div></div>';
    var sel = document.getElementById('voiceSel');
    if (sel) sel.onchange = function () { S.settings.voice = sel.value; save(); toast('تم'); };
  }

  /* ---------------- alphabet ---------------- */
  function renderAlphabet() {
    app.innerHTML = header('الحروف والأصوات', 'اضغط على أي حرف تسمع نطقه') +
      '<div class="section">' + C.alphabet.map(function (a) {
        return '<div class="letter"><div class="l">' + esc(a.l) + '</div><div class="grow"><div class="n">' + esc(a.name) + '</div><div class="s">' + esc(a.ex) + ' — ' + esc(a.exAr) + '</div></div>' +
          '<button class="speak" data-act="say" data-text="' + esc(a.ex) + '">🔊</button></div>';
      }).join('') + '</div>';
  }

  /* ---------------- global click handling ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.dataset.act;
    if (act === 'go') { e.preventDefault(); go(t.dataset.href); return; }
    if (act === 'soon') { toast('المستوى ده جاي قريب 🚀'); return; }
    if (act === 'back') { history.length > 1 ? history.back() : go('/'); return; }
    if (act === 'exit') { if (P && P.custom) { P = null; go('/review'); } else { P = null; go('/'); } return; }
    if (act === 'open-lesson') { go('/lesson/' + t.dataset.id); return; }
    if (act === 'say') { e.stopPropagation(); speak(t.dataset.text, t); return; }
    if (act === 'say-all') { speak(t.dataset.lines.split('|').join('. '), t); return; }
    if (act === 'word') {
      var en = t.dataset.en, ar = t.dataset.ar, ex = t.dataset.ex;
      var i = S.words.findIndex(function (w) { return w.en === en; });
      if (i >= 0) { S.words.splice(i, 1); t.classList.remove('on'); toast('اتشالت من المراجعة'); }
      else { S.words.push({ en: en, ar: ar, ex: ex, at: Date.now() }); t.classList.add('on'); toast('اتحفظت للمراجعة ⭐'); }
      save(); return;
    }
    if (act === 'pick') {
      if (P && P.checked) return;
      var box = t.closest('#step');
      box.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel');
      P.choice = +t.dataset.i;
      var nb = document.getElementById('nextBtn'); if (nb) nb.disabled = false;
      return;
    }
    if (act === 'word-add') {
      var w = t.dataset.w;
      P.order.push(w);
      t.classList.add('used');
      var out = document.getElementById('orderOut');
      var b2 = document.createElement('button');
      b2.className = 'chip'; b2.textContent = w; b2.dataset.act = 'word-del'; b2.dataset.w = w;
      out.appendChild(b2);
      document.getElementById('nextBtn').disabled = false;
      return;
    }
    if (act === 'word-del') {
      var wd = t.dataset.w;
      var k = P.order.indexOf(wd); if (k >= 0) P.order.splice(k, 1);
      t.remove();
      var pool = document.getElementById('orderPool');
      var btn = Array.prototype.find.call(pool.children, function (c) { return c.dataset.w === wd && c.classList.contains('used'); });
      if (btn) btn.classList.remove('used');
      document.getElementById('nextBtn').disabled = P.order.length === 0;
      return;
    }
    if (act === 'm-left') {
      if (t.classList.contains('ok')) return;
      document.querySelectorAll('[data-act="m-left"]').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel');
      P.match.sel = { side: 'left', i: +t.dataset.i, el: t };
      return;
    }
    if (act === 'm-right') {
      if (t.classList.contains('ok') || !P.match.sel) return;
      var sel = P.match.sel;
      if (sel.i === +t.dataset.i) {
        sel.el.classList.remove('sel'); sel.el.classList.add('ok'); t.classList.add('ok');
        P.match.done++; P.match.sel = null;
        speak(t.textContent.trim());
        if (P.match.done === P.match.total) {
          document.getElementById('nextBtn').disabled = false;
          var bx = document.getElementById('step');
          markFeedback(bx, { ok: true, why: '' }, {});
        }
      } else {
        t.classList.add('no'); var s2 = sel.el; s2.classList.remove('sel');
        setTimeout(function () { t.classList.remove('no'); s2.classList.remove('sel'); }, 420);
        P.match.sel = null;
        if (!P.per[P.i]) P.per[P.i] = { tries: 1 };
      }
      return;
    }
    if (act === 'flip') { R.flip = !R.flip; renderReview(); return; }
    if (act === 'rev-next') { R.i = (R.i + 1) % S.words.length; R.flip = false; renderReview(); return; }
    if (act === 'rev-prev') { R.i = (R.i - 1 + S.words.length) % S.words.length; R.flip = false; renderReview(); return; }
    if (act === 'quiz-words') { quizWords(); return; }
    if (act === 'rate') { S.settings.rate = parseFloat(t.dataset.v); save(); renderSettings(); return; }
    if (act === 'reset') {
      if (confirm('متأكد؟ هتمسح كل التقدم والكلمات المحفوظة.')) { localStorage.removeItem(KEY); S = defaults(); save(); go('/'); toast('اتمسح'); }
      return;
    }
  });


  function burst() {
    var b = document.createElement('div'); b.className = 'burst';
    var emo = ['\u{1F389}', '\u2b50', '\u2728', '\u{1F38A}', '\u{1F4AB}'];
    for (var i = 0; i < 18; i++) {
      var sp = document.createElement('span');
      sp.textContent = emo[i % emo.length];
      sp.style.left = (10 + Math.random() * 80) + '%';
      sp.style.top = '58%';
      sp.style.setProperty('--dx', (Math.random() * 240 - 120) + 'px');
      sp.style.setProperty('--dy', (-120 - Math.random() * 200) + 'px');
      sp.style.animationDelay = (Math.random() * 0.25) + 's';
      b.appendChild(sp);
    }
    document.body.appendChild(b);
    setTimeout(function () { b.remove(); }, 1600);
  }
  function onboarding() {
    var d = document.createElement('div');
    d.className = 'sheet-wrap';
    d.innerHTML = '<div class="logo">\u{1F524}</div><h1>\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0645\u0646 \u0627\u0644\u0635\u0641\u0631</h1>' +
      '<p>\u0645\u0646 \u0623\u0648\u0644 \u062d\u0631\u0641 \u0644\u062d\u062f \u0645\u0627 \u062a\u062a\u0643\u0644\u0645. \u0628\u0627\u0644\u0639\u0631\u0628\u064a\u060c \u0648\u0639\u0644\u0649 \u0645\u0648\u0628\u0627\u064a\u0644\u0643.</p>' +
      '<ul><li><b>\u{1F3A7}</b><div>\u0643\u0644 \u0643\u0644\u0645\u0629 \u0628\u0636\u063a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629 \u062a\u0633\u0645\u0639 \u0646\u0637\u0642\u0647\u0627</div></li>' +
      '<li><b>\u{1F9E9}</b><div>\u0642\u0648\u0627\u0639\u062f \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0648\u062a\u062f\u0631\u064a\u0628\u0627\u062a \u0642\u0635\u064a\u0631\u0629</div></li>' +
      '<li><b>\u{1F525}</b><div>\u062a\u0642\u062f\u0645\u0643 \u0628\u064a\u062a\u062d\u0641\u0638\u060c \u0648\u064a\u0648\u0645\u0643 \u0627\u0644\u0645\u062a\u0648\u0627\u0635\u0644 \u0628\u064a\u0632\u064a\u062f</div></li></ul>' +
      '<button class="btn" id="obBtn">\u064a\u0644\u0627 \u0646\u0628\u062f\u0623</button>';
    document.body.appendChild(d);
    document.getElementById('obBtn').onclick = function () { try { localStorage.setItem('engli.onboarded', '1'); } catch (e) { } d.remove(); };
  }

  /* ---------------- boot ---------------- */
  route();
  try { if (!localStorage.getItem('engli.onboarded')) onboarding(); } catch (e) { }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { }); });
  }
})();
