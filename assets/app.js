(function () {
  'use strict';
  var C = window.CURRICULUM;
  var ST = window.STORIES || [];
  var DL = window.DIALOGUES || [];
  var IN = window.INTERESTS || [];
  var KEY = 'engli.v1';
  var APPV = '43';
  function ico(name, cls) { return '<svg class="ico' + (cls ? ' ' + cls : '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }
  function markSVG(sz) {
    var r = Math.round(sz * 0.28);
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 180 180" style="display:block;border-radius:' + r + 'px" aria-hidden="true">' +
      '<defs><linearGradient id="htmg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0e1a2f"/><stop offset="1" stop-color="#1b3c63"/></linearGradient></defs>' +
      '<rect width="180" height="180" rx="40" fill="url(#htmg)"/>' +
      '<rect x="44" y="60" width="18" height="66" rx="3" fill="#ffffff"/>' +
      '<rect x="44" y="84" width="74" height="18" rx="3" fill="#ffffff"/>' +
      '<rect x="100" y="60" width="18" height="66" rx="3" fill="#ffffff"/>' +
      '<rect x="97" y="38" width="56" height="17" rx="3" fill="#38bdf8"/>' +
      '<rect x="0.8" y="0.8" width="178.4" height="178.4" rx="39.4" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="1.6"/>' +
      '</svg>';
  }
  var THEME_KEY = 'engli.theme';
  function themePref() { try { return localStorage.getItem(THEME_KEY) || 'auto'; } catch (e) { return 'auto'; } }
  function currentTheme() {
    var p = themePref();
    if (p === 'dark' || p === 'light') return p;
    try { return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light'; } catch (e) { return 'light'; }
  }
  function applyTheme() {
    var th = currentTheme();
    document.documentElement.setAttribute('data-theme', th);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute('content', th === 'dark' ? '#0a1120' : '#f4f7fc');
    return th;
  }
  function setThemePref(v) { try { localStorage.setItem(THEME_KEY, v); } catch (e) { } applyTheme(); }
  function applyFontScale() {
    try { document.documentElement.setAttribute('data-fs', S.settings.fs || 'm'); } catch (e) { }
  }
  function themeIcon() { return ico(currentTheme() === 'dark' ? 'sun' : 'moon'); }
  var app = document.getElementById('app');
  var navEl = document.getElementById('nav');

  /* ---------------- state ---------------- */
  function defaults() {
    return { v: 1, xp: 0, streak: { n: 0, last: '' }, lessons: {}, words: [], settings: { rate: 0.9, voice: '', sound: true, fs: 'm' }, last: null, mistakes: [], placement: null, certs: {}, stories: {}, dialogues: {}, plan: {}, challenge: {} };
  }
  var S = (function () {
    try {
      var r = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (r && r.v === 1) {
        var d = defaults();
        return { v: 1, xp: r.xp || 0, streak: r.streak || d.streak, lessons: r.lessons || {}, words: r.words || [], settings: Object.assign(d.settings, r.settings || {}), name: r.name || '', last: r.last || null, mistakes: r.mistakes || [], placement: r.placement || null, certs: r.certs || {}, stories: r.stories || {}, dialogues: r.dialogues || {}, plan: r.plan || {}, challenge: r.challenge || {} };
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
  function flatLessons(level) {
    var flat = [];
    (level.units || []).forEach(function (u) { u.lessons.forEach(function (l) { flat.push({ lesson: l, unit: u, level: level }); }); });
    return flat;
  }
  function nextAfterInLevel(level, lessonId) {
    var flat = flatLessons(level), at = -1;
    for (var i = 0; i < flat.length; i++) if (flat[i].lesson.id === lessonId) at = i;
    for (var j = at + 1; j < flat.length; j++) if (!isDone(flat[j].lesson.id)) return flat[j];
    for (var k = 0; k < flat.length; k++) if (!isDone(flat[k].lesson.id)) return flat[k];
    return null;
  }
  function nextUpFrom(level, lessonId) {
    if (!level) return nextLesson();
    var n = lessonId ? nextAfterInLevel(level, lessonId) : nextLessonIn(level);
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
    if (S.settings.sound === false) return;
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
    else if (parts[0] === 'dict') renderDict();
    else if (parts[0] === 'placement') startTest('placement', null);
    else if (parts[0] === 'test' && parts[1] === 'level' && parts[2]) startTest('level', parts[2]);
    else if (parts[0] === 'cert' && parts[1]) renderCert(parts[1]);
    else if (parts[0] === 'mistakes') renderMistakes();
    else if (parts[0] === 'stories') renderStories();
    else if (parts[0] === 'story' && parts[1]) renderStory(parts[1]);
    else if (parts[0] === 'dialogues') renderDialogues();
    else if (parts[0] === 'dialogue' && parts[1]) renderDialogue(parts[1]);
    else if (parts[0] === 'plan') renderPlan();
    else if (parts[0] === 'challenge') renderChallenge();
    else if (parts[0] === 'interests') renderInterests();
    else if (parts[0] === 'interest' && parts[1]) renderInterest(parts[1]);
    else if (parts[0] === 'podcast') renderPodcast();
    else if (parts[0] === 'mywords') renderMyWords();
    else if (parts[0] === 'compare') renderCompare(parts[1] || '');
    else if (parts[0] === 'kids') renderKids();
    else if (parts[0] === 'speak') renderSpeak();
    else renderHome();
  }
  window.addEventListener('hashchange', route);

  function navHTML(h) {
    var items = [['/', 'home', 'الرئيسية'], ['/learn', 'grid', 'المستويات'], ['/review', 'cards', 'المراجعة'], ['/progress', 'chart', 'تقدمي']];
    var active = h === '/' ? '/' : '/' + h.split('/')[1];
    return '<div class="nav"><div class="nav-in">' + items.map(function (it) {
      var cls = (it[0] === '/' ? h === '/' : active === it[0]) ? 'active' : '';
      return '<a href="#' + it[0] + '" class="' + cls + '"><span class="i">' + ico(it[1]) + '</span><span>' + it[2] + '</span></a>';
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
        '<div class="bub" style="--p:' + p + '"><i>' + ico('book') + '</i></div>' +
        '<div class="node-t grow"><h3 dir="auto">' + esc(u.title) + '</h3><div class="sub">' + u.lessons.length + ' دروس · ' + (done ? 'خلصت' : p + '%') + '</div></div>' +
        '<div class="go-ic">' + (done ? '' : '‹') + '</div></button>';
    }).join('') + '</div>';
  }
  function renderHome() {
    var nl = nextUp(), a1 = (nl && nl.level) || C.levels[0], st = levelStats(a1);
    var hero;
    if (nl) {
      hero = '<div class="hero"><div class="hero2"><div class="grow"><div class="k">كمّل من حيث وقفت</div><div class="t" dir="auto">' + esc(nl.lesson.title) + '</div><div class="d">' + esc(nl.unit.title) + '</div></div>' +
        '<div class="ring-w">' + ringSVG(st.pct, 78, 7, '#fff') + '<b>' + st.pct + '%</b></div></div>' +
        '<button class="cta" data-act="open-lesson" data-id="' + nl.lesson.id + '">نبدأ ' + ico('play') + '</button></div>';
    } else {
      hero = '<div class="hero"><div class="hero2"><div class="grow"><div class="k">خلّصت المستوى الأول</div><div class="t">A1 كامل</div><div class="d">راجع كلماتك، والمستوى الجاي جاي</div></div>' +
        '<div class="ring-w">' + ringSVG(100, 78, 7, '#fff') + '<b>100%</b></div></div>' +
        '<button class="cta" data-act="go" data-href="/review">راجع كلماتك</button></div>';
    }
    app.innerHTML =
      '<div class="topbar"><div class="topbar-row"><div class="brand"><div class="brand-logo">' + markSVG(34) + '</div><div dir="ltr" style="font-weight:800;letter-spacing:.4px">H.TARRAD</div></div><div class="spacer"></div>' +
      '<button class="icon-btn" data-act="theme-toggle" aria-label="الوضع الليلي أو النهاري">' + themeIcon() + '</button>' +
      '<button class="icon-btn" style="margin-inline-start:6px" data-act="go" data-href="/settings" aria-label="الإعدادات">' + ico('gear') + '</button>' +
      '<div class="pill" style="margin-inline-start:8px">' + ico('flame') + ' ' + (S.streak.n || 0) + '</div><div class="pill" style="margin-inline-start:6px">' + ico('bolt') + ' ' + S.xp + '</div></div>' +
      '<h1 dir="ltr" style="letter-spacing:.5px">H.TARRAD</h1><p>خطوة صغيرة كل يوم، وبعد شهور هتتكلم</p></div>' +
      hero +
      '<div class="section" style="padding-inline:0"><div class="section-head" style="padding-inline:16px"><h2>المستويات</h2><span class="muted">' + C.levels.length + ' مستويات</span></div>' + levelChips(a1.id) + '</div>' +
      '<div class="section"><div class="section-head"><h2>مسارك في ' + esc(a1.code) + '</h2><a href="#/level/' + a1.id + '">التفاصيل</a></div>' + pathHTML(a1.units, a1.id) + '</div>' +
      (!S.placement ? '<div class="section"><button class="card" style="width:100%;text-align:center" data-act="go" data-href="/placement"><div style="font-weight:700;font-size:14px">' + ico('target') + ' اختبار تحديد المستوى</div><div class="muted" style="font-size:12px;margin-top:4px">5 دقايق ونقولك تبدأ من أنهي مستوى</div></button></div>' : '') +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/alphabet"><div style="font-size:24px">' + ico('dict') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">الحروف والأصوات</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/review"><div style="font-size:24px">' + ico('cards') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">كلماتي (' + S.words.length + ')</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/progress"><div style="font-size:24px">' + ico('chart') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">تقدمي</div></button></div></div>' +
      '<div class="section"><button class="card" style="width:100%;text-align:center" data-act="go" data-href="/stories"><div style="font-size:22px">' + ico('book') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">قصص قصيرة</div><div class="muted" style="font-size:11.5px;margin-top:2px">اقرأ على مستواك، ودوس على أي كلمة تترجمها</div></button></div>' +
      '<div class="section"><button class="card" style="width:100%;text-align:center" data-act="go" data-href="/dialogues"><div style="font-size:22px">' + ico('spk') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">محادثات مواقف</div><div class="muted" style="font-size:11.5px;margin-top:2px">مطعم، دكتور، مطار، تليفون — واسمعها</div></button></div>' +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/plan"><div style="font-size:22px">' + ico('cal') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">خطة الـ20 دقيقة</div><div class="muted" style="font-size:11px;margin-top:2px">أربع خطوات صغيرة</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/challenge"><div style="font-size:22px">' + ico('bolt') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">تحدي اليوم</div><div class="muted" style="font-size:11px;margin-top:2px">خمس كلمات في دقيقة</div></button></div></div>' +
      '<div class="section"><button class="card" style="width:100%;text-align:center" data-act="go" data-href="/interests"><div style="font-size:22px">' + ico('play') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">كلمات مجالك</div><div class="muted" style="font-size:11.5px;margin-top:2px">مونتاج، تصوير، وسوشيال ميديا</div></button></div>' +
      '<div class="section"><button class="card" style="width:100%;text-align:center" data-act="go" data-href="/podcast"><div style="font-size:22px">' + ico('head') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">بودكاست اليوم</div><div class="muted" style="font-size:11.5px;margin-top:2px">٣ دقايق سماع — قصة وكلمات</div></button></div>' +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/mywords"><div style="font-size:22px">' + ico('pen') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">كلماتي أنا</div><div class="muted" style="font-size:11px;margin-top:2px">ضيف أي كلمة</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/compare"><div style="font-size:22px">' + ico('users') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">تحدي صاحبك</div><div class="muted" style="font-size:11px;margin-top:2px">لينك للمقارنة</div></button></div></div>' +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/speak"><div style="font-size:22px">' + ico('mic') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">تدريب النطق</div><div class="muted" style="font-size:11px;margin-top:2px">اسمع وسجّل وقارن</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/kids"><div style="font-size:22px">' + ico('star') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">وضع الأطفال</div><div class="muted" style="font-size:11px;margin-top:2px">دروس كبيرة وبسيطة</div></button></div></div>';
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
          '</div><div class="chev">' + (l.ready ? '\u2039' : ico('lock')) + '</div></button>';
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
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="btn btn-indigo grow" data-act="go" data-href="/test/level/' + l.id + '">اختبار المستوى</button>' +
      (S.certs[l.id] ? '<button class="btn btn-ghost grow" data-act="go" data-href="/cert/' + l.id + '">شهادتك ' + ico('award') + '</button>' : '') +
      '</div></div>' +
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
          '<div class="num">' + (done ? '' : (isQuiz ? '' + ico('star') + '' : (i + 1))) + '</div>' +
          '<div class="grow"><h3 dir="auto">' + esc(le.title) + '</h3><div class="sub">' + esc(le.sub || '') + (done && sc ? ' · ' + sc + '%' : '') + '</div></div>' +
          '<div class="chev">‹</div></button>';
      }).join('') + '</div>' +
      (u.tip ? '<div class="section"><div class="card" style="background:#fffbeb;box-shadow:none;border:1px solid #fde68a"><div style="font-size:13.5px;color:#92400e"><b>نصيحة:</b> ' + esc(u.tip) + '</div></div></div>' : '') +
      '</div>';
  }

  function header(title, sub) {
    return '<div class="topbar"><div class="topbar-row"><button class="icon-btn" style="background:rgba(255,255,255,.18);color:#fff;box-shadow:none" data-act="back" aria-label="رجوع"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button><div class="spacer"></div>' +
      '<button class="icon-btn" style="background:rgba(255,255,255,.18);color:#fff;box-shadow:none" data-act="go" data-href="/settings" aria-label="الإعدادات">' + ico('gear') + '</button>' +
      '<div class="pill" style="margin-inline-start:6px">' + ico('flame') + ' ' + (S.streak.n || 0) + '</div><div class="pill" style="margin-inline-start:6px">' + ico('bolt') + ' ' + S.xp + '</div></div>' +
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
      '<button class="icon-btn" data-act="exit">' + ico('x') + '</button>' +
      '<div class="grow"><div class="t truncate" dir="auto">' + esc(f.lesson.title) + '</div><div class="s">' + esc(f.unit.title) + ' · ' + (P.i + 1) + ' من ' + total + '</div></div>' +
      '<div class="pill" style="background:#fff7ed;color:#c2410c">' + ico('bolt') + ' ' + S.xp + '</div></div>' +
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
        if (r && r.ready === false) { toast('جاوب الأول '); return; }
        P.checked = true;
        var rec = P.per[P.i] || (P.per[P.i] = { tries: 0 });
        rec.tries++;
        rec.ok = !!r.ok;
        if (!r.ok) logMistake(step, f.lesson.id, P.i);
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
      h = '<h2>' + esc(step.title || 'كلمات جديدة') + '</h2><div class="lead">دوس على ' + ico('spk') + ' تسمع النطق، وعلى ' + ico('star') + ' تحفظ الكلمة للمراجعة</div>' +
        step.items.map(function (it, i) {
          var saved = S.words.some(function (w) { return w.en === it.en; });
          return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(it.en) + '">' + ico('spk') + '</button>' +
            '<div class="grow"><div class="w en">' + esc(it.en) + '</div><div class="ar">' + esc(it.ar) + '</div>' +
            (it.ex ? '<div class="ex"><span class="en">' + esc(it.ex) + '</span><br><span style="color:#94a3b8">' + esc(it.exAr || '') + '</span></div>' : '') +
            '</div><button class="star ' + (saved ? 'on' : '') + '" data-act="word" data-en="' + esc(it.en) + '" data-ar="' + esc(it.ar) + '" data-ex="' + esc(it.ex || '') + '">' + ico('star') + '</button></div>';
        }).join('');
    } else if (step.t === 'grammar') {
      h = '<h2>' + esc(step.title) + '</h2><div class="rich">' + step.html + '</div>' +
        (step.table ? '<table class="g" style="margin-top:12px"><tr>' + step.table.head.map(function (x) { return '<th>' + esc(x) + '</th>'; }).join('') + '</tr>' +
          step.table.rows.map(function (r) { return '<tr>' + r.map(function (c, ci) { return '<td' + (ci === 0 ? ' class="en"' : '') + '>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>' : '') +
        (step.examples ? '<div style="margin-top:12px">' + step.examples.map(function (e) {
          return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(e.en) + '">' + ico('spk') + '</button><div class="grow"><div class="en" style="font-weight:600;font-size:14.5px">' + esc(e.en) + '</div><div class="ar" style="font-size:12.5px;color:#64748b">' + esc(e.ar) + '</div></div></div>';
        }).join('') + '</div>' : '');
    } else if (step.t === 'dialogue') {
      h = '<h2>' + esc(step.title || 'حوار') + '</h2><div class="lead">اسمع الحوار كله وبعدين اقرأه</div>' +
        '<button class="btn btn-indigo" style="margin-bottom:12px" data-act="say-all" data-lines="' + esc(step.lines.map(function (l) { return l.en; }).join('|')) + '">' + ico('spk') + ' اسمع الحوار كامل</button>' +
        '<div class="dlg">' + step.lines.map(function (l) {
          return '<div class="line"><div class="who">' + esc(l.s) + '</div><div class="grow"><div class="en2 en">' + esc(l.en) + '</div><div class="ar2">' + esc(l.ar) + '</div></div>' +
            '<button class="speak" style="width:32px;height:32px;font-size:15px" data-act="say" data-text="' + esc(l.en) + '">' + ico('spk') + '</button></div>';
        }).join('') + '</div>';
    } else if (step.t === 'choice' || step.t === 'listen') {
      var opts = step.options.map(function (o, i) { return { text: o, i: i }; });
      if (step.shuffle !== false) opts = shuffle(opts);
      P.choice = null;
      h = '<h2>' + (step.t === 'listen' ? 'اسمع واختار' : 'اختار الإجابة الصح') + '</h2>' +
        (step.t === 'listen' ? '<div style="text-align:center;margin:10px 0 4px"><button class="speak" style="width:74px;height:74px;border-radius:24px;font-size:32px" data-act="say" data-text="' + esc(step.audio) + '">' + ico('spk') + '</button><div class="muted" style="margin-top:8px">دوس تسمع تاني</div></div>' : '') +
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
        (step.hint ? '<div class="muted" style="margin-top:6px">' + ico('bulb') + ' ' + esc(step.hint) + '</div>' : '') +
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
    d.innerHTML = '<div>' + (r.ok ? ico('check') : ico('x')) + '</div><div><div>' + (r.ok ? 'صح! برافو' : 'مش دقيق') + '</div>' +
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
    var nl = nextUpFrom(f.level, id);
    app.innerHTML = '<div class="topbar"><div class="topbar-row"><div class="brand"><div class="brand-logo">' + ico('check') + '</div><div>تمام!</div></div><div class="spacer"></div><div class="pill">' + ico('flame') + ' ' + S.streak.n + '</div></div></div>' +
      '<div class="done"><div class="big">' + ico('check') + '</div><h2>خلّصت الدرس</h2><p class="muted">' + esc(lesson.title) + '</p>' +
      '<div class="xp">' + ico('bolt') + ' +' + xp + ' XP</div>' +
      '<div class="stats3"><div><b>' + score + '%</b><span>دقة الإجابات</span></div><div><b>' + (P.per && exIds.filter(function (i) { return P.per[i]; }).length) + '/' + exIds.length + '</b><span>تمارين</span></div><div><b>' + S.streak.n + '</b><span>يوم متواصل</span></div></div>' +
      '<div style="margin-top:22px">' + (nl ? '<button class="btn btn-primary" data-act="open-lesson" data-id="' + nl.lesson.id + '">الدرس الجاي: ' + esc(nl.lesson.title) + '</button>' : '<button class="btn btn-primary" data-act="go" data-href="/learn">خلصت كل دروس ' + esc(f.level.code) + ' </button>') + '</div>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/unit/' + f.unit.id + '">رجوع للوحدة</button></div>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="open-lesson" data-id="' + id + '">أعد الدرس</button></div></div>';
    navEl.innerHTML = navHTML('/');
    window.scrollTo(0, 0);
    burst();
    P = null;
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('[data-act],button,input,textarea,select,a,label,.dsheet,.nav')) return;
    if (window.getSelection && String(window.getSelection()).trim()) return;
    var w = wordAtPoint(e.clientX, e.clientY);
    if (w) dictSheet(w);
  }, true);

  /* ---------------- dictionary (tap any word) ---------------- */
  var DICT = {};
  var CORE = { the:'الـ', a:'أداة تنكير', an:'أداة تنكير', is:'يكون (هو/هي)', are:'يكونون', am:'أكون', was:'كان', were:'كانوا', be:'يكون', been:'كان (تصريف تالت)', to:'إلى / عشان', of:'بتاع / من', in:'في', on:'على', at:'عند', and:'و', or:'أو', but:'لكن', not:'مش', no:'لأ', yes:'أيوه', i:'أنا', you:'إنت', he:'هو', she:'هي', it:'هو/هي (لغير العاقل)', we:'إحنا', they:'هما', my:'بتاعي', your:'بتاعك', his:'بتاعه', her:'بتاعها', our:'بتاعنا', their:'بتاعهم', this:'ده', that:'داك', these:'دول', those:'دولاك', with:'مع', for:'عشان', from:'من', by:'بواسطة', do:'يعمل', does:'يعمل', did:'عمل', have:'عندي', has:'عنده', had:'كان عنده', will:'هـ (مستقبل)', would:'كان هـ', can:'يقدر', could:'كان يقدر', should:'لازم', may:'يمكن', might:'يمكن', must:'لازم', what:'إيه', where:'فين', when:'إمتى', who:'مين', why:'ليه', how:'إزاي', there:'هناك', here:'هنا', very:'جداً', more:'أكتر', most:'الأكتر', some:'شوية', any:'أي', all:'كل', one:'واحد', two:'اتنين', three:'تلاتة', day:'يوم', time:'وقت', people:'ناس', good:'كويس', bad:'وحش', big:'كبير', small:'صغير', new:'جديد', old:'قديم', work:'شغل', home:'البيت', school:'مدرسة', water:'مياه', food:'أكل', english:'إنجليزي', arabic:'عربي', city:'مدينة', book:'كتاب', name:'اسم', friend:'صاحب', family:'عيلة', money:'فلوس', year:'سنة', week:'أسبوع', month:'شهر', today:'النهاردة', tomorrow:'بكرة', yesterday:'امبارح', now:'دلوقتي', always:'دايماً', never:'أبداً', often:'كتير', sometimes:'أحياناً', please:'لو سمحت', sorry:'آسف', thanks:'شكراً', thank:'يشكر', hello:'أهلاً', hi:'أهلاً', bye:'سلام', ok:'تمام', okay:'تمام', welcome:'أهلاً', want:'عايز', need:'محتاج', like:'يحب', love:'يحب جداً', know:'يعرف', think:'يفكر', go:'يروح', come:'يجي', see:'يشوف', say:'يقول', tell:'يقول', give:'يدي', take:'ياخد', make:'يعمل', get:'يجيب', find:'يلاقي', use:'يستخدم', try:'يجرب', help:'يساعد', play:'يلعب', read:'يقرأ', write:'يكتب', speak:'يتكلم', listen:'يسمع', learn:'يتعلم', study:'يذاكر', eat:'ياكل', drink:'يشرب', sleep:'ينام', buy:'يشتري', sell:'يبيع', open:'يفتح', close:'يقفل', start:'يبدأ', finish:'يخلص', wait:'يستنى', stop:'يقف', call:'يكلم', ask:'يسأل', answer:'يجاوب', live:'يعيش', run:'يجري', walk:'يمشي', drive:'يسوق', rain:'تمطر', hot:'حر', cold:'برد', happy:'مبسوط', sad:'زعلان', easy:'سهل', hard:'صعب', long:'طويل', short:'قصير', right:'صح', wrong:'غلط', same:'نفس', different:'مختلف', because:'عشان', if:'لو', than:'من', also:'كمان', too:'كمان / أوي', only:'بس', still:'لسه', already:'بالفعل', yet:'لسه', just:'لسه حالاً', about:'عن', after:'بعد', before:'قبل', between:'بين', under:'تحت', over:'فوق', through:'من خلال', into:'جوه', out:'برا', up:'فوق', down:'تحت', back:'رجوع', next:'الجاي', last:'اللي فات', first:'الأول', second:'التاني', other:'تاني', another:'تاني', every:'كل', each:'كل', both:'الاتنين', few:'شوية', little:'شوية', much:'كتير', many:'كتير', enough:'كفاية', really:'بجد', maybe:'يمكن', probably:'على الأغلب', sure:'متأكد', work2:'' };
  delete CORE.work2;
  function normWord(s) { return String(s || '').toLowerCase().replace(/^[^a-z']+|[^a-z']+$/g, '').replace(/'s$/, ''); }
  (function buildDict() {
    C.levels.forEach(function (l) {
      (l.units || []).forEach(function (u) {
        u.lessons.forEach(function (le) {
          le.steps.forEach(function (st) {
            if (st.t === 'vocab') st.items.forEach(function (it) { var k = normWord(it.en); if (k && !DICT[k]) DICT[k] = { en: it.en, ar: it.ar, ex: it.ex || '' }; });
            if (st.t === 'match') st.pairs.forEach(function (p) { var k = normWord(p[0]); if (k && !DICT[k]) DICT[k] = { en: p[0], ar: p[1], ex: '' }; });
          });
        });
      });
    });
    Object.keys(CORE).forEach(function (k) { if (k && !DICT[k]) DICT[k] = { en: k, ar: CORE[k], ex: '' }; });
  })();
  function wordAtPoint(x, y) {
    var range = null;
    if (document.caretRangeFromPoint) range = document.caretRangeFromPoint(x, y);
    else if (document.caretPositionFromPoint) { var p = document.caretPositionFromPoint(x, y); if (p && p.offsetNode) { range = document.createRange(); range.setStart(p.offsetNode, p.offset); range.collapse(true); } }
    if (!range || !range.startContainer || range.startContainer.nodeType !== 3) return null;
    var txt = range.startContainer.textContent, off = range.startOffset, a = off, b = off;
    while (a > 0 && /[A-Za-z'-]/.test(txt.charAt(a - 1))) a--;
    while (b < txt.length && /[A-Za-z'-]/.test(txt.charAt(b))) b++;
    var w = txt.slice(a, b).replace(/^['-]+|['-]+$/g, '');
    return /^[A-Za-z][A-Za-z'-]{0,30}$/.test(w) ? w : null;
  }
  function closeDict() { var el = document.getElementById('dsheet'); if (el) el.remove(); }
  function dictSheet(word) {
    var k = normWord(word), d = DICT[k];
    closeDict();
    var el = document.createElement('div');
    el.id = 'dsheet'; el.className = 'dsheet';
    el.innerHTML = '<div class="dsheet-in"><div class="ds-head"><div class="ds-w en" dir="ltr">' + esc(word) + '</div>' +
      '<button class="icon-btn" data-act="dict-close">' + ico('x') + '</button></div>' +
      '<div class="ds-ar">' + (d ? esc(d.ar) : 'الكلمة دي مش في القاموس لسه، بس تقدر تسمعها وتحفظها') + '</div>' +
      (d && d.ex ? '<div class="ds-ex en" dir="ltr">' + esc(d.ex) + '</div>' : '') +
      '<div class="row" style="gap:10px;margin-top:14px">' +
      '<button class="btn btn-primary grow" data-act="say" data-text="' + esc(word) + '">' + ico('spk') + ' اسمعها</button>' +
      '<button class="btn btn-ghost grow" data-act="dict-save" data-en="' + esc(d ? d.en : word) + '" data-ar="' + esc(d ? d.ar : '') + '">' + ico('star') + ' احفظها</button>' +
      '</div></div>';
    document.body.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('show'); });
  }
  function renderDict() {
    var keys = Object.keys(DICT).sort();
    app.innerHTML = header('القاموس', 'كل كلمات المنهج · اكتب أي كلمة إنجليزي') +
      '<div class="section"><input id="dictQ" class="dict-q" placeholder="ابحث بالإنجليزي أو بالعربي" autocomplete="off">' +
      '<div class="dict-n muted" id="dictN">' + keys.length + ' كلمة</div><div id="dictList"></div></div>';
    var q = document.getElementById('dictQ');
    function paint() {
      var term = normWord(q.value) || q.value.trim();
      var list = keys.filter(function (k) { return !term || k.indexOf(term) === 0 || DICT[k].ar.indexOf(term) >= 0; }).slice(0, 80);
      document.getElementById('dictN').textContent = list.length ? (list.length + ' كلمة') : 'مفيش نتيجة';
      document.getElementById('dictList').innerHTML = list.map(function (k) {
        return '<button class="dict-row" data-act="dict-open" data-w="' + esc(DICT[k].en) + '"><span class="dr-en en" dir="ltr">' + esc(DICT[k].en) + '</span><span class="dr-ar">' + esc(DICT[k].ar) + '</span></button>';
      }).join('');
    }
    q.addEventListener('input', paint);
    paint();
  }

  /* ---------------- tests: placement, level test, certificate ---------------- */
  var PLACEMENT = [
    { q: 'I ___ from Egypt.', options: ['am', 'is', 'are'], answer: 0 },
    { q: 'She ___ a teacher.', options: ['am', 'is', 'are'], answer: 1 },
    { q: 'This is ___ apple.', options: ['a', 'an', 'the'], answer: 1 },
    { q: 'I ___ football yesterday.', options: ['play', 'played', 'playing'], answer: 1 },
    { q: 'They ___ to the beach last week.', options: ['go', 'went', 'gone'], answer: 1 },
    { q: 'I ___ help you tomorrow.', options: ['will', 'did', 'was'], answer: 0 },
    { q: 'Cairo is ___ than Giza.', options: ['big', 'bigger', 'biggest'], answer: 1 },
    { q: 'Have you ___ been to Turkey?', options: ['ever', 'never', 'yet'], answer: 0 },
    { q: 'If it rains, I ___ stay at home.', options: ['will', 'would', 'did'], answer: 0 },
    { q: 'The letter ___ written yesterday.', options: ['is', 'was', 'were'], answer: 1 },
    { q: 'If I ___ you, I would take the job.', options: ['am', 'was', 'were'], answer: 2 },
    { q: 'She has worked here ___ 2021.', options: ['for', 'since', 'ago'], answer: 1 },
    { q: 'If I ___ more time, I would have finished it.', options: ['had had', 'have had', 'had'], answer: 0 },
    { q: 'She is said ___ very generous.', options: ['to be', 'be', 'being'], answer: 0 },
    { q: 'Not only ___ late, but he also forgot the file.', options: ['he was', 'was he', 'he is'], answer: 1 },
    { q: 'The proposal, ___ was submitted yesterday, needs review.', options: ['which', 'that', 'what'], answer: 0 },
    { q: 'Had I known earlier, I ___ differently.', options: ['would act', 'would have acted', 'acted'], answer: 1 },
    { q: 'He denied ___ the document.', options: ['to sign', 'signing', 'sign'], answer: 1 }
  ];
  var T = null;
  function readyLevel(id) { var l = level(id); return !!(l && l.ready && (l.units || []).length); }
  function levelQuestions(levelId, n) {
    var lv = level(levelId); if (!lv) return [];
    var pool = [];
    (lv.units || []).forEach(function (u) {
      u.lessons.forEach(function (le) {
        le.steps.forEach(function (st) {
          if (st.t === 'choice' || st.t === 'listen') pool.push({ q: st.q, options: st.options.slice(), answer: st.answer, audio: st.audio || '' });
        });
      });
    });
    return shuffle(pool).slice(0, n);
  }
  function startTest(kind, levelId) {
    var qs = kind === 'placement' ? shuffle(PLACEMENT.map(function (q) { return { q: q.q, options: q.options.slice(), answer: q.answer }; })) : levelQuestions(levelId, 10);
    if (!qs.length) { toast('مفيش أسئلة كفاية'); go('/learn'); return; }
    T = { kind: kind, levelId: levelId, i: 0, ok: 0, qs: qs, locked: false };
    drawTest();
  }
  function drawTest() {
    if (T.i >= T.qs.length) return finishTest();
    T.locked = false;
    var q = T.qs[T.i], tot = T.qs.length;
    app.innerHTML = header(T.kind === 'placement' ? 'اختبار تحديد المستوى' : 'اختبار المستوى', 'سؤال ' + (T.i + 1) + ' من ' + tot) +
      '<div class="section"><div class="qbox"><div class="qtext en" dir="auto">' + esc(q.q) + '</div>' +
      (q.audio ? '<div style="text-align:center;margin:4px 0 12px"><button class="speak" style="width:70px;height:70px;border-radius:22px;font-size:30px" data-act="say" data-text="' + esc(q.audio) + '">' + ico('spk') + '</button><div class="muted" style="margin-top:6px">دوس تسمع تاني</div></div>' : '') +
      q.options.map(function (o, i) {
        return '<button class="opt" data-act="t-opt" data-i="' + i + '"><span class="k">' + String.fromCharCode(65 + i) + '</span><span class="' + (/^[\x00-\x7F]+$/.test(o) ? 'en' : '') + '">' + esc(o) + '</span></button>';
      }).join('') + '</div>' +
      '<div style="margin-top:16px"><button class="btn btn-primary" data-act="t-check">تحقق</button></div>' +
      '<div class="bar" style="margin-top:16px"><i style="width:' + Math.round(T.i / tot * 100) + '%"></i></div></div>';
    navEl.innerHTML = '';
  }
  function finishTest() {
    var pct = Math.min(100, Math.round(T.ok / T.qs.length * 100));
    if (T.kind === 'placement') {
      var order = ['c1', 'b2', 'b1', 'a2', 'a1'];
      var lvId = pct >= 89 ? 'c1' : pct >= 78 ? 'b2' : pct >= 61 ? 'b1' : pct >= 39 ? 'a2' : 'a1';
      if (!readyLevel(lvId)) {
        for (var oi = order.indexOf(lvId); oi < order.length; oi++) { if (readyLevel(order[oi])) { lvId = order[oi]; break; } }
      }
      var lvCode = (level(lvId) || { code: 'A1' }).code;
      S.placement = { pct: pct, level: lvId, at: Date.now() }; save();
      app.innerHTML = header('نتيجتك', 'جاوبت ' + T.ok + ' من ' + T.qs.length + ' صح') +
        '<div class="done"><div class="big">' + ico('target') + '</div><h2>' + pct + '%</h2>' +
        '<p class="muted" style="margin-top:6px">مستواك المناسب: <b>' + esc(lvCode) + '</b></p>' +
        '<div style="margin-top:20px"><button class="btn btn-primary" data-act="go" data-href="/level/' + lvId + '">ابدأ من ' + esc(lvCode) + '</button></div>' +
        '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/">من الأول (A1)</button></div></div>';
      navEl.innerHTML = navHTML('/');
      T = null; return;
    }
    var lv = level(T.levelId) || { code: 'A1' };
    var passed = pct >= 70;
    if (passed) { S.certs[T.levelId] = { pct: pct, at: Date.now(), name: (S.certs[T.levelId] || {}).name || '' }; save(); }
    app.innerHTML = header('نتيجة اختبار ' + esc(lv.code), passed ? 'نجحت' : 'لسه محتاج مراجعة') +
      '<div class="done"><div class="big">' + (passed ? ico('award') : ico('book')) + '</div><h2>' + pct + '%</h2>' +
      '<p class="muted">' + T.ok + ' من ' + T.qs.length + ' صح</p>' +
      (passed ? '<div style="margin-top:20px"><button class="btn btn-primary" data-act="go" data-href="/cert/' + T.levelId + '">استلم شهادتك</button></div>' : '<div style="margin-top:20px"><button class="btn btn-primary" data-act="go" data-href="/level/' + T.levelId + '">ارجع للمستوى</button></div>') +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/mistakes">راجع أخطائك</button></div></div>';
    navEl.innerHTML = navHTML('/');
    T = null;
  }
  function currentCertLevel() { var h = location.hash.replace(/^#/, '').split('/'); return h[2] || 'a1'; }
  function renderCert(levelId) {
    var lv = level(levelId) || { code: 'A1' }, c = S.certs[levelId] || { pct: 0, at: Date.now() };
    var name = c.name || S.name || '';
    app.innerHTML = header('شهادة ' + esc(lv.code), 'اكتب اسمك وخلّي الشهادة باسمك') +
      '<div class="section"><input id="certName" class="dict-q" placeholder="اسمك زي ما تحب يظهر" value="' + esc(name) + '">' +
      '<div style="margin-top:12px"><canvas id="certC" width="900" height="1200" style="width:100%;border-radius:18px;box-shadow:0 10px 30px rgba(15,23,42,.12)"></canvas></div>' +
      '<div class="row" style="gap:10px;margin-top:14px"><button class="btn btn-primary grow" data-act="cert-draw">حدّث الشهادة</button>' +
      '<button class="btn btn-ghost grow" data-act="cert-save">احفظ الصورة</button></div>' +
      '<div class="muted" style="margin-top:10px;font-size:12.5px">لو مفيش تحميل، دوس مطوّل على الصورة واختار "حفظ في الصور".</div></div>';
    navEl.innerHTML = navHTML('/progress');
    function draw() {
      var cv = document.getElementById('certC'); if (!cv) return;
      var g = cv.getContext('2d'), W = cv.width, H = cv.height;
      var grad = g.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, '#0f766e'); grad.addColorStop(1, '#1e3a8a');
      g.fillStyle = '#f8fafc'; g.fillRect(0, 0, W, H);
      g.fillStyle = grad; g.fillRect(40, 40, W - 80, H - 80);
      g.fillStyle = '#ffffff';
      g.font = 'bold 64px system-ui, -apple-system, sans-serif'; g.textAlign = 'center';
      g.fillText('شهادة إتمام', W / 2, 230);
      g.font = '34px system-ui, -apple-system, sans-serif';
      g.fillText('Certificate of Completion', W / 2, 290);
      g.font = 'bold 92px system-ui, -apple-system, sans-serif';
      g.fillText(name || 'اسمك هنا', W / 2, 470);
      g.font = '38px system-ui, -apple-system, sans-serif';
      g.fillText('أكمل مستوى ' + lv.code + ' في تطبيق H.TARRAD', W / 2, 560);
      g.font = 'bold 120px system-ui, -apple-system, sans-serif';
      g.fillText(lv.code, W / 2, 730);
      g.font = '34px system-ui, -apple-system, sans-serif';
      g.fillText('النتيجة: ' + (c.pct || 0) + '%', W / 2, 810);
      var cd = new Date(c.at || Date.now());
      var MN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
      g.direction = 'ltr';
      g.fillText(cd.getDate() + ' ' + MN[cd.getMonth()] + ' ' + cd.getFullYear(), W / 2, 880);
      g.direction = 'inherit';
      g.font = '28px system-ui, -apple-system, sans-serif';
      g.fillStyle = 'rgba(255,255,255,.75)';
      g.fillText('H.TARRAD — خطوة صغيرة كل يوم', W / 2, H - 130);
    }
    draw();
    var inp = document.getElementById('certName');
    inp.addEventListener('input', function () { name = inp.value; draw(); });
    app.__certDraw = draw;
  }

  /* ---------------- spaced repetition ---------------- */
  var SRS_STEPS = [1, 3, 7, 14, 30, 60];
  function srsUpdate(en, ok) {
    var w = S.words.find(function (x) { return x.en === en; }); if (!w) return;
    w.box = ok ? Math.min((w.box || 0) + 1, SRS_STEPS.length - 1) : 0;
    w.due = Date.now() + SRS_STEPS[w.box] * 86400000;
    save();
  }
  function dueWords() { var now = Date.now(); return S.words.filter(function (w) { return !w.due || w.due <= now; }); }

  /* ---------------- mistake log ---------------- */
  function logMistake(step, lessonId, idx) {
    var id = lessonId + ':' + idx;
    var correct = step.answers ? step.answers[0] : (step.options ? step.options[step.answer] : '');
    var m = S.mistakes.find(function (x) { return x.id === id; });
    if (m) { m.n = (m.n || 1) + 1; m.at = Date.now(); }
    else { S.mistakes.unshift({ id: id, lessonId: lessonId, i: idx, q: step.q || step.title || '', correct: String(correct || ''), at: Date.now(), n: 1 }); }
    if (S.mistakes.length > 60) S.mistakes.length = 60;
    save();
  }
  /* ---------------- graded stories ---------------- */
  var SP = { id: '', a: {} };
  function renderStories() {
    var order = ['a1', 'a2', 'b1', 'b2', 'c1'];
    app.innerHTML = header('قصص قصيرة', 'اقرأ قصة على مستواك، دوس على أي كلمة تترجمها، واختبر فهمك') +
      '<div class="section">' + order.map(function (lv) {
        var list = ST.filter(function (s) { return s.level === lv; });
        if (!list.length) return '';
        var lvl = level(lv) || { code: lv.toUpperCase() };
        return '<div class="section-head" style="margin-top:16px"><h2>' + esc(lvl.code) + '</h2><span class="muted">' + list.length + ' قصص</span></div>' +
          list.map(function (s) {
            var done = S.stories[s.id];
            return '<button class="card" style="width:100%;text-align:right;margin-bottom:10px" data-act="go" data-href="/story/' + s.id + '">' +
              '<div class="row" style="gap:12px;align-items:center"><div style="font-size:26px">' + s.cover + '</div>' +
              '<div class="grow"><div style="font-weight:700;font-size:14.5px" dir="auto">' + esc(s.title) + '</div>' +
              '<div class="muted" style="font-size:12px;margin-top:2px">' + esc(s.titleAr) + ' · ' + s.min + ' دقايق' + (done ? ' · ' + ico('check') + ' خلصتها' : '') + '</div></div>' +
              '<div class="chev">\u2039</div></div></button>';
          }).join('');
      }).join('') + '</div>';
  }
  function findStory(id) { for (var i = 0; i < ST.length; i++) if (ST[i].id === id) return ST[i]; return null; }
  function renderStory(id) {
    var s = findStory(id); if (!s) return go('/stories');
    SP = { id: id, a: {} };
    var done = S.stories[id];
    app.innerHTML = header(s.title, s.titleAr + ' · ' + s.min + ' دقايق · مستوى ' + String(s.level).toUpperCase()) +
      '<div class="section"><button class="btn btn-indigo" style="width:100%" data-act="say-all" data-lines="' + esc(s.lines.map(function (l) { return l.en; }).join('|')) + '">' + ico('spk') + ' اسمع القصة كاملة</button>' +
      '<div class="dlg" style="margin-top:14px">' + s.lines.map(function (l) {
        return '<div class="line"><div class="grow"><div class="en2 en" dir="ltr">' + esc(l.en) + '</div><div class="ar2">' + esc(l.ar) + '</div></div>' +
          '<button class="speak" style="width:32px;height:32px;font-size:15px" data-act="say" data-text="' + esc(l.en) + '">' + ico('spk') + '</button></div>';
      }).join('') + '</div>' +
      '<div class="muted" style="margin-top:10px;font-size:12.5px">دوس على أي كلمة إنجليزي وهتطلعلك معناها في نفس المكان</div></div>' +
      '<div class="section"><div class="section-head"><h2>اختبر فهمك</h2><span class="muted">' + s.qs.length + ' أسئلة</span></div>' +
      s.qs.map(function (q, qi) {
        return '<div class="qbox" style="margin-bottom:12px"><div class="qtext en" dir="ltr">' + esc(q.q) + '</div>' +
          q.options.map(function (o, oi) {
            return '<button class="opt" data-act="story-pick" data-qi="' + qi + '" data-i="' + oi + '"><span class="k">' + String.fromCharCode(65 + oi) + '</span><span class="en">' + esc(o) + '</span></button>';
          }).join('') + '</div>';
      }).join('') +
      '<button class="btn btn-primary" data-act="story-check" style="width:100%">تحقق من إجاباتي</button>' +
      (done ? '<div class="muted" style="margin-top:10px;font-size:12.5px">خلصت القصة دي قبل كده</div>' : '') +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/stories" style="width:100%">كل القصص</button></div></div>';
  }

  /* ---------------- situation dialogues ---------------- */
  var DP = { id: '', a: {} };
  function renderDialogues() {
    var order = ['a2', 'b1', 'b2'];
    app.innerHTML = header('محادثات مواقف', 'حوارات قصيرة من الحياة اليومية — اسمع، اقرأ، وجرّب بنفسك') +
      '<div class="section">' + order.map(function (lv) {
        var list = DL.filter(function (d) { return d.level === lv; });
        if (!list.length) return '';
        var lvl = level(lv) || { code: lv.toUpperCase() };
        return '<div class="section-head" style="margin-top:16px"><h2>' + esc(lvl.code) + '</h2><span class="muted">' + list.length + ' محادثات</span></div>' +
          list.map(function (d) {
            var done = S.dialogues[d.id];
            return '<button class="card" style="width:100%;text-align:right;margin-bottom:10px" data-act="go" data-href="/dialogue/' + d.id + '">' +
              '<div class="row" style="gap:12px;align-items:center"><div style="font-size:26px">' + d.cover + '</div>' +
              '<div class="grow"><div style="font-weight:700;font-size:14.5px" dir="auto">' + esc(d.title) + '</div>' +
              '<div class="muted" style="font-size:12px;margin-top:2px">' + esc(d.titleAr) + ' · ' + d.min + ' دقايق' + (done ? ' · ' + ico('check') + ' خلصتها' : '') + '</div></div>' +
              '<div class="chev">\u2039</div></div></button>';
          }).join('');
      }).join('') + '</div>';
  }
  function findDialogue(id) { for (var i = 0; i < DL.length; i++) if (DL[i].id === id) return DL[i]; return null; }
  function renderDialogue(id) {
    var d = findDialogue(id); if (!d) return go('/dialogues');
    DP = { id: id, a: {} };
    var done = S.dialogues[id];
    app.innerHTML = header(d.title, d.titleAr + ' · ' + d.min + ' دقايق · مستوى ' + String(d.level).toUpperCase()) +
      '<div class="section"><div class="muted" style="font-size:13px;margin-bottom:10px">' + esc(d.intro) + '</div>' +
      '<button class="btn btn-indigo" style="width:100%" data-act="say-all" data-lines="' + esc(d.lines.map(function (l) { return l[1]; }).join('|')) + '">' + ico('spk') + ' اسمع الحوار كامل</button>' +
      '<div class="dlg" style="margin-top:14px">' + d.lines.map(function (l) {
        return '<div class="line"><div class="who">' + esc(l[0]) + '</div><div class="grow"><div class="en2 en" dir="ltr">' + esc(l[1]) + '</div><div class="ar2">' + esc(l[2]) + '</div></div>' +
          '<button class="speak" style="width:32px;height:32px;font-size:15px" data-act="say" data-text="' + esc(l[1]) + '">' + ico('spk') + '</button></div>';
      }).join('') + '</div></div>' +
      '<div class="section"><div class="section-head"><h2>جمل تفيدك</h2><span class="muted">' + d.phrases.length + '</span></div>' +
      d.phrases.map(function (ph) {
        return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(ph[0]) + '">' + ico('spk') + '</button><div class="grow"><div class="en">' + esc(ph[0]) + '</div><div class="ar">' + esc(ph[1]) + '</div></div></div>';
      }).join('') + '</div>' +
      '<div class="section"><div class="section-head"><h2>اختبر فهمك</h2><span class="muted">' + d.qs.length + ' أسئلة</span></div>' +
      d.qs.map(function (q, qi) {
        return '<div class="qbox" style="margin-bottom:12px"><div class="qtext en" dir="ltr">' + esc(q.q) + '</div>' +
          q.options.map(function (o, oi) {
            return '<button class="opt" data-act="dlg-pick" data-qi="' + qi + '" data-i="' + oi + '"><span class="k">' + String.fromCharCode(65 + oi) + '</span><span class="en">' + esc(o) + '</span></button>';
          }).join('') + '</div>';
      }).join('') +
      '<button class="btn btn-primary" data-act="dlg-check" style="width:100%">تحقق من إجاباتي</button>' +
      (done ? '<div class="muted" style="margin-top:10px;font-size:12.5px">خلصت المحادثة دي قبل كده</div>' : '') +
      '<div style="margin-top:10px"><button class="btn btn-ghost" data-act="go" data-href="/dialogues" style="width:100%">كل المحادثات</button></div></div>';
  }

  /* ---------------- daily plan + daily challenge ---------------- */
  function currentLevelId() {
    var ready = C.levels.filter(function (l) { return l.ready && (l.units || []).length; });
    if (S.last && S.last.lessonId) { var f = findLesson(S.last.lessonId); if (f && f.level && f.level.ready) return f.level.id; }
    for (var i = 0; i < ready.length; i++) if (nextLessonIn(ready[i])) return ready[i].id;
    return ready.length ? ready[0].id : 'a1';
  }
  function dayOfYear() { var n = new Date(); return Math.floor((n - new Date(n.getFullYear(), 0, 0)) / 86400000); }
  function planState() { var k = todayStr(); if (!S.plan[k]) S.plan[k] = { done: {} }; return S.plan[k]; }
  function planItems() {
    var lvId = currentLevelId(), lv = level(lvId) || { code: 'A1' };
    var next = nextLessonIn(lv) || nextLesson();
    var sts = ST.filter(function (x) { return x.level === lvId; });
    var dgs = DL.filter(function (x) { return x.level === lvId; });
    if (!dgs.length) dgs = DL.filter(function (x) { return x.level === 'a2'; });
    var doy = dayOfYear();
    var st = sts.length ? sts[doy % sts.length] : null;
    var dg = dgs.length ? dgs[doy % dgs.length] : null;
    var items = [];
    items.push({ min: 5, icon: 'cards', title: 'راجع كلماتك', sub: dueWords().length + ' كلمة مستنية المراجعة', href: '/review' });
    if (next) items.push({ min: 8, icon: 'book', title: 'درس جديد', sub: next.lesson.title, lessonId: next.lesson.id });
    if (doy % 2 === 0 && st) items.push({ min: 4, icon: 'book', title: 'قصة قصيرة', sub: st.title, href: '/story/' + st.id });
    else if (dg) items.push({ min: 4, icon: 'spk', title: 'محادثة موقف', sub: dg.title, href: '/dialogue/' + dg.id });
    items.push({ min: 3, icon: 'bolt', title: 'تحدي اليوم', sub: '5 أسئلة سريعة', href: '/challenge' });
    return items;
  }
  function renderPlan() {
    var items = planItems(), st = planState();
    var doneCount = items.filter(function (_, i) { return st.done[i]; }).length;
    var total = items.reduce(function (a, b) { return a + b.min; }, 0);
    var pct = Math.round(doneCount / items.length * 100);
    app.innerHTML = header('خطة الـ20 دقيقة', 'أربع خطوات صغيرة كل يوم — مش محتاج أكتر') +
      '<div class="section"><div class="card"><div class="row" style="align-items:center"><div class="grow"><div style="font-weight:700;font-size:14px">النهاردة: ' + doneCount + ' من ' + items.length + '</div>' +
      '<div class="muted" style="font-size:12px;margin-top:2px">حوالي ' + total + ' دقيقة</div></div><div class="ring-w">' + ringSVG(pct, 58, 6, '#0f766e') + '<b>' + pct + '%</b></div></div>' +
      '<div class="bar" style="margin-top:10px"><i style="width:' + pct + '%"></i></div></div></div>' +
      '<div class="section">' + items.map(function (it, i) {
        var done = !!st.done[i];
        return '<div class="card" style="margin-bottom:10px"><div class="row" style="gap:12px;align-items:center">' +
          '<div style="font-size:22px">' + ico(it.icon) + '</div>' +
          '<div class="grow"><div style="font-weight:700;font-size:14px">' + esc(it.title) + '</div>' +
          '<div class="muted" style="font-size:12px;margin-top:2px" dir="auto">' + esc(it.sub) + ' · ' + it.min + ' دقايق</div></div>' +
          '<div style="display:flex;flex-direction:column;gap:6px">' +
          '<button class="btn btn-primary" style="padding:8px 12px;font-size:12.5px" data-act="' + (it.lessonId ? 'plan-open-lesson' : 'go') + '"' +
          (it.lessonId ? ' data-id="' + it.lessonId + '"' : ' data-href="' + it.href + '"') + '>ابدأ</button>' +
          '<button class="btn btn-ghost" style="padding:6px 12px;font-size:11.5px" data-act="plan-done" data-i="' + i + '">' + (done ? ico('check') + ' تم' : 'علّم كتم') + '</button></div>' +
          '</div></div>';
      }).join('') +
      '<div class="muted" style="font-size:12px;margin-top:6px">دوس على "تم" بعد ما تخلص الخطوة، وهتلاقي الخطة اتحدثت بكرة الصبح.</div></div>';
  }
  var CH = { qs: [], a: {} };
  function buildChallenge() {
    var lv = level(currentLevelId()); if (!lv) return [];
    var pool = [];
    lv.units.forEach(function (u) { u.lessons.forEach(function (le) { le.steps.forEach(function (st) {
      if (st.t !== 'vocab') return;
      st.items.forEach(function (it) {
        var others = shuffle(st.items.filter(function (x) { return x.en !== it.en; })).slice(0, 3).map(function (x) { return x.ar; });
        if (others.length < 3) return;
        var opts = shuffle([it.ar].concat(others));
        pool.push({ q: it.en, options: opts, answer: opts.indexOf(it.ar) });
      });
    }); }); });
    return shuffle(pool).slice(0, 5);
  }
  function challengeDoneToday() { return !!(S.challenge[todayStr()] && S.challenge[todayStr()].at); }
  function challengeStreak() {
    var n = 0, d = new Date();
    for (var i = 0; i < 400; i++) {
      var k = todayStr(d);
      if (S.challenge[k] && S.challenge[k].at) { n++; d = new Date(d.getTime() - 86400000); } else break;
    }
    return n;
  }
  function renderChallenge() {
    CH = { qs: buildChallenge(), a: {} };
    var today = S.challenge[todayStr()];
    app.innerHTML = header('تحدي اليوم', 'خمس كلمات في دقيقة — يثبت اللي اتعلمته') +
      '<div class="section"><div class="card"><div class="row" style="align-items:center"><div class="grow"><div style="font-weight:700;font-size:14px">' + ico('flame') + ' ' + challengeStreak() + ' يوم متواصل</div>' +
      '<div class="muted" style="font-size:12px;margin-top:2px">' + (challengeDoneToday() ? 'خلصت تحدي النهاردة' : 'لسه مخلصتش تحدي النهاردة') + '</div></div>' +
      (today ? '<div class="pill" style="background:#ecfdf5;color:#047857">' + (today.score || 0) + '/5</div>' : '') + '</div></div></div>' +
      '<div class="section">' + CH.qs.map(function (q, qi) {
        return '<div class="qbox" style="margin-bottom:12px"><div class="qtext en" dir="ltr">' + esc(q.q) + '</div><div class="muted" style="margin-bottom:6px">إيه معناها؟</div>' +
          q.options.map(function (o, oi) {
            return '<button class="opt" data-act="ch-pick" data-qi="' + qi + '" data-i="' + oi + '"><span class="k">' + String.fromCharCode(65 + oi) + '</span><span>' + esc(o) + '</span></button>';
          }).join('') + '</div>';
      }).join('') +
      '<button class="btn btn-primary" style="width:100%" data-act="ch-check">تحقق من إجاباتي</button>' +
      '<div style="margin-top:10px"><button class="btn btn-ghost" style="width:100%" data-act="go" data-href="/plan">خطة الـ20 دقيقة</button></div></div>';
  }

  /* ---------------- interest / field vocabulary ---------------- */
  function findInterest(id) { for (var i = 0; i < IN.length; i++) if (IN[i].id === id) return IN[i]; return null; }
  function renderInterests() {
    app.innerHTML = header('كلمات مجالك', 'مصطلحات الشغل الحقيقية — مونتاج، تصوير، وسوشيال ميديا') +
      '<div class="section">' + IN.map(function (t) {
        return '<button class="card" style="width:100%;text-align:right;margin-bottom:10px" data-act="go" data-href="/interest/' + t.id + '">' +
          '<div class="row" style="gap:12px;align-items:center"><div style="font-size:26px">' + t.cover + '</div>' +
          '<div class="grow"><div style="font-weight:700;font-size:14.5px">' + esc(t.title) + '</div>' +
          '<div class="muted" style="font-size:12px;margin-top:2px" dir="ltr">' + esc(t.titleAr) + ' · ' + t.terms.length + ' كلمة</div></div>' +
          '<div class="chev">\u2039</div></div></button>';
      }).join('') + '</div>';
  }
  function renderInterest(id) {
    var t = findInterest(id); if (!t) return go('/interests');
    app.innerHTML = header(t.title, t.titleAr + ' · ' + t.terms.length + ' كلمة · مستوى ' + String(t.level).toUpperCase()) +
      '<div class="section"><div class="muted" style="font-size:13px;margin-bottom:10px">' + esc(t.intro) + '</div>' +
      t.terms.map(function (x) {
        var saved = S.words.some(function (w) { return w.en === x[0]; });
        return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(x[0]) + '">' + ico('spk') + '</button>' +
          '<div class="grow"><div class="w en">' + esc(x[0]) + '</div><div class="ar">' + esc(x[1]) + '</div>' +
          '<div class="ex"><span class="en">' + esc(x[2]) + '</span><br><span style="color:#94a3b8">' + esc(x[3]) + '</span></div></div>' +
          '<button class="star ' + (saved ? 'on' : '') + '" data-act="word" data-en="' + esc(x[0]) + '" data-ar="' + esc(x[1]) + '" data-ex="' + esc(x[2]) + '">' + ico('star') + '</button></div>';
      }).join('') +
      '<div class="section-head" style="margin-top:18px"><h2>جمل جاهزة</h2></div>' +
      t.phrases.map(function (ph) {
        return '<div class="vocab"><button class="speak" data-act="say" data-text="' + esc(ph[0]) + '">' + ico('spk') + '</button><div class="grow"><div class="en">' + esc(ph[0]) + '</div><div class="ar">' + esc(ph[1]) + '</div></div></div>';
      }).join('') +
      '<div class="muted" style="font-size:12px;margin-top:10px">دوس ' + ico('star') + ' تحفظ الكلمة في كلماتي، وهتلاقيها في المراجعة.</div></div>';
  }

  /* ---------------- daily podcast (device speech) ---------------- */
  var PC = { lines: [], i: -1, playing: false };
  function podcastScript() {
    var lvId = currentLevelId();
    var sts = ST.filter(function (x) { return x.level === lvId; });
    if (!sts.length) sts = ST.filter(function (x) { return x.level === 'a1'; });
    var st = sts.length ? sts[dayOfYear() % sts.length] : null;
    var lv = level(lvId) || { units: [] };
    var words = [];
    (lv.units || []).forEach(function (u) { u.lessons.forEach(function (le) { le.steps.forEach(function (x) {
      if (x.t === 'vocab' && words.length < 8) words.push(x.items[0]);
    }); }); });
    var segs = [];
    if (st) {
      segs.push({ en: 'Today we listen to a short story: ' + st.title + '.', ar: 'النهاردة هنسمع قصة قصيرة: ' + st.titleAr });
      st.lines.forEach(function (l) { segs.push({ en: l.en, ar: l.ar }); });
    }
    if (words.length) {
      segs.push({ en: 'Now, some useful words.', ar: 'دلوقتي، شوية كلمات مفيدة.' });
      words.forEach(function (w) { segs.push({ en: w.en + '. ' + w.ex, ar: w.ar + ' — ' + (w.exAr || '') }); });
    }
    segs.push({ en: 'That is all for today. See you tomorrow.', ar: 'ده كل حاجة النهاردة. أشوفك بكرة.' });
    return segs;
  }
  function renderPodcast() {
    PC.lines = podcastScript();
    var cur = PC.i;
    app.innerHTML = header('بودكاست اليوم', 'دقيقتين لثلاثة سماع كل يوم — صوت من موبايلك') +
      '<div class="section"><div class="card"><div class="row" style="gap:10px">' +
      '<button class="btn btn-primary grow" data-act="pc-play" data-i="' + (cur >= 0 ? cur : 0) + '">' + (PC.playing ? 'شغال…' : ico('play') + ' شغّل') + '</button>' +
      '<button class="btn btn-ghost grow" data-act="pc-stop"> وقف</button></div>' +
      '<div class="muted" style="font-size:12px;margin-top:8px">الصوت بيتولد من موبايلك (مش ملف محمّل)، فمحتاج نت في أول مرة بس عشان تحميل الأصوات.</div></div></div>' +
      '<div class="section">' + PC.lines.map(function (l, i) {
        var on = i === cur && PC.playing;
        return '<div class="line" style="border-radius:14px;padding:10px 12px;margin-bottom:8px;' + (on ? 'background:#ecfdf5;border:1px solid #a7f3d0' : 'background:#fff;border:1px solid #eef2f7') + '">' +
          '<div class="grow"><div class="en2 en" dir="ltr" style="font-weight:600">' + esc(l.en) + '</div>' +
          '<div class="ar2">' + esc(l.ar) + '</div></div>' +
          '<button class="speak" style="width:32px;height:32px;font-size:15px" data-act="say" data-text="' + esc(l.en) + '">' + ico('spk') + '</button></div>';
      }).join('') + '</div>';
  }
  function pcStop() {
    PC.playing = false; PC.i = -1;
    try { speechSynthesis.cancel(); } catch (e) { }
    renderPodcast();
  }
  function pcPlay(i) {
    if (!window.speechSynthesis) { toast('النطق مش مدعوم على المتصفح ده'); return; }
    if (i >= PC.lines.length) { PC.playing = false; PC.i = -1; renderPodcast(); return; }
    PC.i = i; PC.playing = true; renderPodcast();
    var u = new SpeechSynthesisUtterance(String(PC.lines[i].en));
    u.lang = 'en-US'; u.rate = S.settings.rate || 0.9;
    var v = pickVoice(); if (v) u.voice = v;
    u.onend = function () { if (!PC.playing) return; pcPlay(PC.i + 1); };
    u.onerror = function () { PC.playing = false; renderPodcast(); };
    try { speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { PC.playing = false; renderPodcast(); }
  }

  /* ---------------- my own words + friend challenge ---------------- */
  function renderMyWords() {
    app.innerHTML = header('كلماتي أنا', 'أي كلمة تقابلك في شغلك — ضيفها هنا وهتدخل المراجعة') +
      '<div class="section"><input id="mwEn" class="dict-q" placeholder="الكلمة بالإنجليزي" dir="ltr" style="margin-bottom:10px">' +
      '<input id="mwAr" class="dict-q" placeholder="معناها بالعربي" style="margin-bottom:10px">' +
      '<button class="btn btn-primary" style="width:100%" data-act="mw-add">أضف الكلمة</button></div>' +
      '<div class="section"><div class="section-head"><h2>كلماتي (' + S.words.length + ')</h2><a href="#/review">راجعها</a></div>' +
      (S.words.length ? S.words.map(function (w, i) {
        return '<div class="mrow"><div class="grow"><div class="en" style="font-weight:600">' + esc(w.en) + '</div>' +
          '<div class="muted" style="font-size:12.5px">' + esc(w.ar || '') + '</div></div>' +
          '<button class="speak" data-act="say" data-text="' + esc(w.en) + '">' + ico('spk') + '</button>' +
          '<button class="speak" data-act="mw-del" data-i="' + i + '">' + ico('trash') + '</button></div>';
      }).join('') : '<div class="empty"><div class="i">' + ico('pen') + '</div><h3>لسه مفيش كلمات</h3><p style="margin-top:6px">ضيف أول كلمة من فوق.</p></div>') + '</div>';
  }
  function cmpEncode(o) { try { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); } catch (e) { return ''; } }
  function cmpDecode(p) { try { var q = String(p).replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(decodeURIComponent(escape(atob(q)))); } catch (e) { return null; } }
  function myStats() {
    var doneLessons = 0;
    Object.keys(S.lessons || {}).forEach(function (k) { if (S.lessons[k] && S.lessons[k].done) doneLessons++; });
    var name = '';
    Object.keys(S.certs || {}).forEach(function (k) { if (S.certs[k] && S.certs[k].name) name = S.certs[k].name; });
    return { n: name, x: S.xp || 0, s: S.streak.n || 0, d: doneLessons, w: (S.words || []).length };
  }
  function compareLink() { return location.origin + location.pathname + '#/compare/' + cmpEncode(myStats()); }
  function renderCompare(payload) {
    var me = myStats(), other = payload ? cmpDecode(payload) : null;
    var rows = other ? [
      ['النقط (XP)', other.x, me.x],
      ['أيام متواصلة', other.s, me.s],
      ['دروس خلصتها', other.d, me.d],
      ['كلمات محفوظة', other.w || 0, me.w]
    ] : null;
    app.innerHTML = header('تحدي صاحبك', 'ابعت اللينك لصاحبك — كل واحد يشوف التاني من غير حساب') +
      (other ? '<div class="section"><div class="card"><div style="font-weight:700;font-size:14px">' + esc(other.n || 'صاحبك') + ' ضدك</div>' +
        '<div class="muted" style="font-size:12px;margin-top:2px">النتايج اللي في اللينك — بتتحدث لما يبعتلك لينك جديد</div></div>' +
        '<div class="section-head" style="margin-top:14px"><h2>المقارنة</h2></div>' +
        rows.map(function (r) {
          var him = Number(r[1]) || 0, mine = Number(r[2]) || 0;
          var win = mine > him ? 'أنا كسبت' : (mine < him ? 'هو كسب' : 'تعادل');
          return '<div class="mrow"><div class="grow"><div style="font-weight:600;font-size:13.5px">' + esc(r[0]) + '</div>' +
            '<div class="muted" style="font-size:12.5px">هو ' + him + ' · أنا ' + mine + ' · ' + win + '</div></div></div>';
        }).join('') + '</div>' : '') +
      '<div class="section"><div class="card"><div style="font-weight:700;font-size:14px">رقمي أنا</div>' +
      '<div class="muted" style="font-size:12.5px;margin-top:4px">' + me.x + ' نقطة · ' + me.s + ' يوم متواصل · ' + me.d + ' درس · ' + me.w + ' كلمة</div></div>' +
      '<button class="btn btn-primary" style="width:100%;margin-top:12px" data-act="cmp-share">انسخ لينك التحدي</button>' +
      '<div class="muted" style="font-size:12px;margin-top:10px">اللينك فيه أرقامك بس، مفيش اسم ولا إيميل ولا أي حاجة تانية. لو مش عايز تشاركها، متبعتوش.</div></div>';
  }

  /* ---------------- kids mode + pronunciation practice ---------------- */
  function renderKids() {
    var lv = level('a1');
    var units = (lv && lv.units) || [];
    app.innerHTML = '<div class="topbar"><div class="topbar-row"><div class="brand"><div class="brand-logo">' + ico('star') + '</div><div>هيا نتعلم</div></div><div class="spacer"></div>' +
      '<button class="icon-btn" style="background:rgba(255,255,255,.18);color:#fff;box-shadow:none" data-act="go" data-href="/">' + ico('x') + '</button></div>' +
      '<h1>إنجليزي للأطفال</h1><p>دروس كبيرة وواضحة، وكلمات بصور</p></div>' +
      '<div class="section">' + units.map(function (u, ui) {
        var kidIcons = ['star', 'book', 'dict', 'play', 'home', 'pen', 'sun', 'spk'][ui % 8];
        return '<div class="card" style="margin-bottom:12px"><div class="row" style="gap:12px;align-items:center"><div style="font-size:34px">' + ico(kidIcons) + '</div>' +
          '<div class="grow"><div style="font-weight:800;font-size:17px">' + esc(u.title) + '</div>' +
          '<div class="muted" style="font-size:13px;margin-top:2px">' + unitDone(u) + ' من ' + u.lessons.length + ' دروس</div></div></div>' +
          '<div style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-top:12px">' +
          u.lessons.map(function (le) {
            var done = isDone(le.id);
            return '<button class="btn ' + (done ? 'btn-ghost' : 'btn-primary') + '" style="padding:14px 10px;font-size:14px" data-act="open-lesson" data-id="' + le.id + '">' +
              (done ? ico('star') + ' ' : ico('play') + ' ') + esc(le.title) + '</button>';
          }).join('') + '</div></div>';
      }).join('') + '</div>';
  }
  var PR = { i: 0, rec: null, chunks: [], url: '', state: 'idle' };
  function speakLines() {
    var out = [], lv = level(currentLevelId()) || level('a1');
    if (!lv) return ['I am learning English.'];
    lv.units.forEach(function (u) { u.lessons.forEach(function (le) { le.steps.forEach(function (x) {
      if (x.t === 'vocab' && out.length < 8) out.push({ en: x.items[0].ex, ar: x.items[0].exAr || x.items[0].ar });
    }); }); });
    return out.length ? out : [{ en: 'I am learning English.', ar: 'أنا بتعلم إنجليزي.' }];
  }
  function renderSpeak() {
    var lines = speakLines();
    if (PR.i >= lines.length) PR.i = 0;
    var cur = lines[PR.i];
    app.innerHTML = header('تدريب النطق', 'اسمع الجملة، سجّل صوتك، وقارن — من غير تصحيح آلي') +
      '<div class="section"><div class="card"><div class="en" dir="ltr" style="font-size:18px;font-weight:700;line-height:1.5">' + esc(cur.en) + '</div>' +
      '<div class="muted" style="margin-top:6px;font-size:13px">' + esc(cur.ar) + '</div>' +
      '<div class="row" style="gap:10px;margin-top:14px">' +
      '<button class="btn btn-indigo grow" data-act="say" data-text="' + esc(cur.en) + '">' + ico('spk') + ' اسمع الموديل</button>' +
      (PR.state === 'rec' ? '<button class="btn btn-primary grow" data-act="pr-stop">' + ico('x') + ' وقف التسجيل</button>' : '<button class="btn btn-primary grow" data-act="pr-rec">' + ico('mic') + ' سجّل صوتك</button>') +
      '</div>' +
      (PR.url ? '<div style="margin-top:12px"><div class="muted" style="font-size:12px;margin-bottom:6px">صوتك:</div><audio controls src="' + PR.url + '" style="width:100%"></audio></div>' : '') +
      '<div class="row" style="gap:10px;margin-top:12px">' +
      '<button class="btn btn-ghost grow" data-act="pr-next">الجملة اللي بعدها</button>' +
      '<span class="muted" style="font-size:12px">' + (PR.i + 1) + ' من ' + lines.length + '</span></div></div>' +
      '<div class="muted" style="font-size:12px;margin-top:12px">مفيش تقييم آلي هنا: سفاري على الآيفون مش بيسمح بتصحيح النطق من غير خدمة مدفوعة. اللي بيفيد فعلاً إنك تسمع الموديل وتسجل وتقارن بإذنك.</div></div>';
  }
  function prRecord() {
    if (!navigator.mediaDevices || !window.MediaRecorder) { toast('التسجيل مش مدعوم على المتصفح ده'); return; }
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      try {
        var mr = new MediaRecorder(stream);
        PR.chunks = []; PR.rec = mr; PR.state = 'rec'; renderSpeak();
        mr.ondataavailable = function (e) { if (e.data && e.data.size) PR.chunks.push(e.data); };
        mr.onstop = function () {
          try {
            var type = (PR.chunks[0] && PR.chunks[0].type) || 'audio/mp4';
            var blob = new Blob(PR.chunks, { type: type });
            if (PR.url) URL.revokeObjectURL(PR.url);
            PR.url = URL.createObjectURL(blob);
          } catch (e) { }
          stream.getTracks().forEach(function (t) { t.stop(); });
          PR.state = 'done'; renderSpeak();
        };
        mr.start();
      } catch (e) { toast('مش قادر أبدأ التسجيل'); PR.state = 'idle'; renderSpeak(); }
    }).catch(function () { toast('لازم تسمح للميكروفون الأول'); PR.state = 'idle'; renderSpeak(); });
  }

  function renderMistakes() {
    var f = null;
    app.innerHTML = header('أخطائي', S.mistakes.length + ' غلطة محفوظة · راجعها قبل ما تتكرر') +
      (S.mistakes.length ? '<div class="section">' + S.mistakes.map(function (m) {
        var les = findLesson(m.lessonId);
        return '<div class="mrow"><div class="grow"><div class="mq">' + esc(m.q) + '</div>' +
          '<div class="ma en" dir="ltr">' + esc(m.correct) + '</div>' +
          '<div class="muted" style="font-size:11.5px">' + esc(les ? les.lesson.title : '') + ' · غلطتها ' + (m.n || 1) + ' مرة</div></div>' +
          '<button class="speak" data-act="say" data-text="' + esc(m.correct) + '">' + ico('spk') + '</button></div>';
      }).join('') + '<div style="margin-top:14px"><button class="btn btn-ghost" data-act="mistakes-clear">امسح السجل</button></div></div>'
        : '<div class="empty"><div class="i">' + ico('check') + '</div><h3>مفيش أخطاء محفوظة</h3><p style="margin-top:6px">كل غلطة في التمارين بتتحفظ هنا لوحدها عشان تراجعها.</p></div>');
  }

  /* ---------------- review ---------------- */
  var R = { i: 0, flip: false };
  function renderReview() {
    if (!S.words.length) {
      app.innerHTML = header('المراجعة', 'الكلمات اللي حفظتها بالنجمة') +
        '<div class="empty"><div class="i">' + ico('cards') + '</div><h3>لسه مفيش كلمات محفوظة</h3><p style="margin-top:6px">في أي درس، دوس على ' + ico('star') + ' جنب الكلمة عشان تتحفظ هنا وتراجعها بعدين.</p>' +
        '<div style="margin-top:16px"><button class="btn btn-primary" data-act="go" data-href="/learn">روح للدروس</button></div></div>';
      return;
    }
    var due = dueWords();
    var order = due.length ? due.concat(S.words.filter(function (x) { return due.indexOf(x) < 0; })) : S.words.slice();
    var w = order[R.i % order.length];
    app.innerHTML = header('المراجعة', S.words.length + ' كلمة محفوظة · ' + (due.length ? due.length + ' مستحق للمراجعة دلوقتي' : 'كله متظبط النهاردة')) +
      '<div class="section"><div class="flash ' + (R.flip ? 'flipped' : '') + '" data-act="flip"><div class="flash-in">' +
      '<div class="face front"><div class="big-en en">' + esc(w.en) + '</div><button class="speak" data-act="say" data-text="' + esc(w.en) + '">' + ico('spk') + '</button><div class="muted">دوس تقلب</div></div>' +
      '<div class="face back"><div class="big-ar">' + esc(w.ar) + '</div>' + (w.ex ? '<div class="en" style="font-size:13px;opacity:.85;direction:ltr">' + esc(w.ex) + '</div>' : '') + '</div>' +
      '</div></div>' +
      '<div class="row" style="margin-top:14px;gap:10px"><button class="btn btn-line grow" data-act="srs-again" data-en="' + esc(w.en) + '">مش عارف </button>' +
      '<button class="btn btn-primary grow" data-act="srs-know" data-en="' + esc(w.en) + '">' + ico('check') + ' عرفتها</button></div>' +
      '<div class="row" style="margin-top:10px;gap:10px"><button class="btn btn-ghost grow" data-act="rev-prev">↷ السابقة</button>' +
      '<button class="btn btn-ghost grow" data-act="rev-next">التالية ↶</button></div>' +
      '<div class="muted" style="text-align:center;margin-top:10px">' + (R.i + 1) + ' من ' + order.length + '</div>' +
      '<div style="margin-top:18px"><button class="btn btn-indigo" data-act="quiz-words">اختبرني في الكلمات ' + ico('bolt') + '</button></div>' +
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
      '<div class="section"><div class="card"><div class="row"><div class="grow"><div class="muted">إجمالي النقط</div><div style="font-size:26px;font-weight:800;color:#0f766e">' + S.xp + ' XP</div></div><div style="text-align:center"><div class="muted">أيام متواصلة</div><div style="font-size:26px;font-weight:800;color:#c2410c">' + ico('flame') + ' ' + S.streak.n + '</div></div></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>المستوى A1</h2><span class="muted">' + s.done + '/' + s.total + '</span></div><div class="card">' +
      (a1.units || []).map(function (u) {
        return '<div style="margin-bottom:12px"><div class="row" style="margin-bottom:5px"><div class="grow" style="font-size:13.5px;font-weight:600">' + esc(u.title) + '</div><div class="muted" style="font-size:12px">' + unitDone(u) + '/' + u.lessons.length + '</div></div><div class="bar"><i style="width:' + unitPct(u) + '%"></i></div></div>';
      }).join('') + '</div></div>' +
      '<div class="section"><div class="section-head"><h2>إحصائيات</h2></div><div class="card">' +
      '<div class="stat-line"><span>دروس مكتملة</span><b>' + s.done + '</b></div>' +
      '<div class="stat-line"><span>كلمات محفوظة</span><b>' + S.words.length + '</b></div>' +
      '<div class="stat-line"><span>آخر درس</span><b>' + (S.last ? esc((findLesson(S.last.lessonId) || { lesson: { title: 'اختبار كلمات' } }).lesson.title) : '—') + '</b></div>' +
      '</div></div>' +
      '<div class="section"><div class="row" style="gap:10px">' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/mistakes"><div style="font-size:24px">' + ico('pen') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">أخطائي (' + S.mistakes.length + ')</div></button>' +
      '<button class="card grow" style="text-align:center" data-act="go" data-href="/dict"><div style="font-size:24px">' + ico('dict') + '</div><div style="font-weight:700;font-size:13px;margin-top:4px">القاموس</div></button></div></div>' +
      '<div class="section"><button class="btn btn-ghost" data-act="go" data-href="/settings">الإعدادات</button></div>';
  }

  /* ---------------- settings ---------------- */
  function renderSettings() {
    var rates = [['0.7', 'بطيء'], ['0.9', 'عادي'], ['1.1', 'سريع']];
    var themes = [['auto', 'تلقائي'], ['light', 'نهاري'], ['dark', 'ليلي']];
    var sizes = [['s', 'صغير'], ['m', 'عادي'], ['l', 'كبير']];
    var lastUp = '';
    try { lastUp = localStorage.getItem('engli.updated') || ''; } catch (e) { }
    app.innerHTML = header('الإعدادات', 'المظهر والصوت والتخزين') +
      '<div class="section"><div class="section-head"><h2>المظهر</h2></div><div class="chips">' +
      themes.map(function (x) { return '<button class="chip-tab ' + (themePref() === x[0] ? 'on' : '') + '" data-act="theme-set" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' +
      '<div class="muted" style="margin-top:8px;font-size:12.5px">الوضع الحالي: ' + (currentTheme() === 'dark' ? 'ليلي' : 'نهاري') + ' · "تلقائي" بيتبع وضع الموبايل.</div></div>' +
      '<div class="section"><div class="section-head"><h2>حجم خط المحتوى</h2></div><div class="chips">' +
      sizes.map(function (x) { return '<button class="chip-tab ' + ((S.settings.fs || 'm') === x[0] ? 'on' : '') + '" data-act="fs" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="section"><div class="section-head"><h2>الصوت</h2></div><div class="card">' +
      '<div class="set-row"><div><div class="lb">النطق</div><div class="hint">لو قافله مفيش صوت خالص</div></div>' +
      '<button class="chip-tab ' + (S.settings.sound === false ? '' : 'on') + '" data-act="sound" data-v="' + (S.settings.sound === false ? '1' : '0') + '">' + (S.settings.sound === false ? 'مقفول' : 'شغال') + '</button></div>' +
      '<div class="set-row"><div><div class="lb">سرعة القراءة</div></div><div class="chips">' +
      rates.map(function (r) { return '<button class="chip-tab ' + (String(S.settings.rate) === r[0] ? 'on' : '') + '" data-act="rate" data-v="' + r[0] + '">' + r[1] + '</button>'; }).join('') + '</div></div>' +
      '<div class="set-row"><div><div class="lb">صوت النطق</div><div class="hint">الأصوات المتاحة: ' + voices.length + '</div></div></div>' +
      '<select id="voiceSel" style="width:100%;padding:12px;border-radius:12px;border:1.5px solid var(--line);font-size:14px;direction:ltr">' +
      '<option value="">تلقائي (أفضل صوت متاح)</option>' + voices.map(function (v) { return '<option value="' + esc(v.name) + '"' + (S.settings.voice === v.name ? ' selected' : '') + '>' + esc(v.name + ' — ' + v.lang) + '</option>'; }).join('') + '</select>' +
      '<div style="margin-top:10px"><button class="btn btn-line" data-act="say" data-text="Hello, how are you today?">' + ico('spk') + ' جرّب الصوت</button></div>' +
      '<div class="muted" style="margin-top:8px;font-size:12px">لو مفيش غير صوت واحد، نزّل أصوات من إعدادات الآيفون ← إمكانية الوصول ← المحتوى المنطوق.</div></div></div>' +
      '<div class="section"><div class="section-head"><h2>الاسم على الشهادة</h2></div><div class="card">' +
      '<input id="setName" class="dict-q" placeholder="اسمك زي ما تحب يظهر" value="' + esc(S.name || '') + '">' +
      '<div style="margin-top:10px"><button class="btn btn-line" data-act="name-save">احفظ الاسم</button></div></div></div>' +
      '<div class="section"><div class="section-head"><h2>بدون نت</h2></div><div class="card">' +
      '<div id="offLine" style="font-size:13.5px;line-height:1.9">' + offlineText() + '</div>' +
      '<div id="cacheInfo" class="muted" style="margin-top:8px;font-size:12.5px">بنتحقق من التخزين…</div>' +
      '<div style="margin-top:10px"><button class="btn btn-primary" data-act="sw-update">حدّث التطبيق</button></div>' +
      '<div class="muted" style="margin-top:6px;font-size:11.5px">دوسه وانت على نت، وهو ينزّل أي نسخة جديدة ويجدّد الكاش.</div></div></div>' +
      '<div class="section"><div class="section-head"><h2>عن التطبيق</h2></div><div class="card">' +
      '<div class="set-row"><div class="lb">الإصدار</div><div class="muted" dir="ltr">v' + APPV + '</div></div>' +
      '<div class="set-row"><div class="lb">آخر تحديث</div><div class="muted">' + (lastUp ? esc(lastUp) : '—') + '</div></div>' +
      '<div class="set-row"><div><div class="lb">تثبيت على الشاشة</div><div class="hint">مشاركة ← إضافة إلى الشاشة الرئيسية</div></div></div>' +
      '</div></div>' +
      '<div class="section"><button class="btn btn-ghost" style="color:#b91c1c" data-act="reset">امسح كل التقدم</button></div>' +
      '<div class="section" style="text-align:center"><div class="muted" style="font-size:12px" dir="ltr">H.TARRAD · v1.0</div></div>';
    var sel = document.getElementById('voiceSel');
    if (sel) sel.onchange = function () { S.settings.voice = sel.value; save(); toast('تم'); };
    fillCacheInfo();
  }
  function fillCacheInfo() {
    if (!(window.caches && caches.keys)) return;
    caches.keys().then(function (ks) {
      return Promise.all(ks.map(function (k) { return caches.open(k).then(function (c) { return c.keys(); }).then(function (r) { return { k: k, n: r.length }; }); }));
    }).then(function (list) {
      var el = document.getElementById('cacheInfo');
      if (!el) return;
      if (!list.length) { el.textContent = 'مفيش نسخة محفوظة لسه. افتح التطبيق وانت على نت مرة واحدة.'; return; }
      el.textContent = 'محفوظ على الجهاز: ' + list.map(function (x) { return x.k + ' (' + x.n + ' ملف)'; }).join(' · ');
    }).catch(function () { });
  }

  /* ---------------- alphabet ---------------- */
  function renderAlphabet() {
    app.innerHTML = header('الحروف والأصوات', 'اضغط على أي حرف تسمع نطقه') +
      '<div class="section">' + C.alphabet.map(function (a) {
        return '<div class="letter"><div class="l">' + esc(a.l) + '</div><div class="grow"><div class="n">' + esc(a.name) + '</div><div class="s">' + esc(a.ex) + ' — ' + esc(a.exAr) + '</div></div>' +
          '<button class="speak" data-act="say" data-text="' + esc(a.ex) + '">' + ico('spk') + '</button></div>';
      }).join('') + '</div>';
  }

  /* ---------------- global click handling ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.dataset.act;
    if (act === 'go') { e.preventDefault(); go(t.dataset.href); return; }
    if (act === 'soon') { toast('المستوى ده جاي قريب '); return; }
    if (act === 'back') { history.length > 1 ? history.back() : go('/'); return; }
    if (act === 'exit') { if (P && P.custom) { P = null; go('/review'); } else { P = null; go('/'); } return; }
    if (act === 'open-lesson') { go('/lesson/' + t.dataset.id); return; }
    if (act === 'say') { e.stopPropagation(); speak(t.dataset.text, t); return; }
    if (act === 'say-all') { speak(t.dataset.lines.split('|').join('. '), t); return; }
    if (act === 'word') {
      var en = t.dataset.en, ar = t.dataset.ar, ex = t.dataset.ex;
      var i = S.words.findIndex(function (w) { return w.en === en; });
      if (i >= 0) { S.words.splice(i, 1); t.classList.remove('on'); toast('اتشالت من المراجعة'); }
      else { S.words.push({ en: en, ar: ar, ex: ex, at: Date.now(), box: 0, due: Date.now() }); t.classList.add('on'); toast('اتحفظت للمراجعة '); }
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
    if (act === 't-opt') {
      if (T && T.locked) return;
      var tb = t.closest('.qbox'); if (!tb) return;
      tb.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel'); return;
    }
    if (act === 't-check') {
      if (!T || T.locked) return;
      var sel = document.querySelector('.qbox .opt.sel');
      if (!sel) { toast('اختار إجابة الأول '); return; }
      var q = T.qs[T.i];
      var right = Number(sel.dataset.i) === q.answer;
      sel.classList.add(right ? 'ok' : 'bad');
      if (!right) { var good = document.querySelector('.qbox .opt[data-i="' + q.answer + '"]'); if (good) good.classList.add('ok'); }
      T.locked = true;
      if (right) T.ok++;
      setTimeout(function () { T.i++; drawTest(); }, 650);
      return;
    }
    if (act === 'cert-draw') { if (app.__certDraw) app.__certDraw(); var cn = document.getElementById('certName'); if (cn && S.certs[currentCertLevel()]) { S.certs[currentCertLevel()].name = cn.value; save(); } return; }
    if (act === 'cert-save') {
      var cv = document.getElementById('certC'); if (!cv) return;
      var a = document.createElement('a'); a.href = cv.toDataURL('image/png'); a.download = 'certificate-' + currentCertLevel() + '.png';
      document.body.appendChild(a); a.click(); a.remove(); toast('اتحفظت في التنزيلات');
      return;
    }
    if (act === 'pr-rec') { prRecord(); return; }
    if (act === 'pr-stop') { try { if (PR.rec && PR.rec.state !== 'inactive') PR.rec.stop(); } catch (e) { } return; }
    if (act === 'pr-next') { PR.i++; PR.url = ''; PR.state = 'idle'; renderSpeak(); return; }
    if (act === 'mw-add') {
      var en = (document.getElementById('mwEn') || {}).value || '';
      var ar = (document.getElementById('mwAr') || {}).value || '';
      en = en.trim(); ar = ar.trim();
      if (!en) { toast('اكتب الكلمة الأول'); return; }
      if (S.words.some(function (w) { return w.en.toLowerCase() === en.toLowerCase(); })) { toast('الكلمة موجودة عندك'); return; }
      S.words.push({ en: en, ar: ar, ex: '', at: Date.now(), box: 0, due: Date.now() });
      save(); toast('اتضافت '); renderMyWords(); return;
    }
    if (act === 'mw-del') {
      S.words.splice(Number(t.dataset.i), 1); save(); renderMyWords(); return;
    }
    if (act === 'cmp-share') {
      var link = compareLink();
      var off = (typeof navigator.onLine === 'boolean' && !navigator.onLine);
      var okMsg = off ? 'اللينك اتنسخ  بس محتاج نت عشان تبعته' : 'اتنسخ اللينك  ابعته لصاحبك';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(link); toast(okMsg); }
        else { window.prompt('انسخ اللينك ده وابعته:', link); }
      } catch (e) { window.prompt('انسخ اللينك ده وابعته:', link); }
      return;
    }
    if (act === 'pc-play') { pcPlay(Number(t.dataset.i) || 0); return; }
    if (act === 'pc-stop') { pcStop(); return; }
    if (act === 'plan-done') {
      var stt = planState(), pidx = Number(t.dataset.i);
      stt.done[pidx] = !stt.done[pidx];
      var pitems = planItems();
      var pall = pitems.every(function (_, i) { return stt.done[i]; });
      var firstAll = pall && !stt.awarded;
      if (firstAll) { stt.awarded = true; S.xp += 20; }
      save(); renderPlan();
      toast(firstAll ? 'خطة النهاردة خلصت  +20 XP' : 'اتعلمت ');
      return;
    }
    if (act === 'plan-open-lesson') { go('/lesson/' + t.dataset.id); return; }
    if (act === 'ch-pick') {
      var cb = t.closest('.qbox'); if (!cb) return;
      cb.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel'); CH.a[t.dataset.qi] = Number(t.dataset.i); return;
    }
    if (act === 'ch-check') {
      if (!CH.qs.length) return;
      if (Object.keys(CH.a).length < CH.qs.length) { toast('جاوب الخمسة الأول '); return; }
      var cright = 0;
      CH.qs.forEach(function (q, qi) {
        var chosen = CH.a[qi], box = document.querySelectorAll('.qbox')[qi];
        if (!box) return;
        box.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          var i = Number(b.dataset.i);
          if (i === q.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });
        if (chosen === q.answer) cright++;
      });
      var k = todayStr(), first = !challengeDoneToday();
      S.challenge[k] = { score: Math.max(cright, (S.challenge[k] && S.challenge[k].score) || 0), at: Date.now() };
      if (first) S.xp += 10;
      save();
      toast(cright + ' من 5 صح' + (first ? '  +10 XP' : ''));
      return;
    }
    if (act === 'dlg-pick') {
      var dqb = t.closest('.qbox'); if (!dqb) return;
      dqb.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel'); DP.a[t.dataset.qi] = Number(t.dataset.i); return;
    }
    if (act === 'dlg-check') {
      var dd = findDialogue(DP.id); if (!dd) return;
      if (Object.keys(DP.a).length < dd.qs.length) { toast('جاوب كل الأسئلة الأول '); return; }
      var dright = 0;
      dd.qs.forEach(function (q, qi) {
        var chosen = DP.a[qi], box = document.querySelectorAll('.qbox')[qi];
        if (!box) return;
        box.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          var i = Number(b.dataset.i);
          if (i === q.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });
        if (chosen === q.answer) dright++;
      });
      var dall = dright === dd.qs.length;
      if (dall && !S.dialogues[DP.id]) { S.dialogues[DP.id] = { done: true, at: Date.now() }; S.xp += 15; save(); }
      toast(dright + ' من ' + dd.qs.length + ' صح' + (dall ? '  +15 XP' : ''));
      return;
    }
    if (act === 'story-pick') {
      var qb = t.closest('.qbox'); if (!qb) return;
      qb.querySelectorAll('.opt').forEach(function (b) { b.classList.remove('sel'); });
      t.classList.add('sel'); SP.a[t.dataset.qi] = Number(t.dataset.i); return;
    }
    if (act === 'story-check') {
      var s = findStory(SP.id); if (!s) return;
      var asked = Object.keys(SP.a);
      if (asked.length < s.qs.length) { toast('جاوب كل الأسئلة الأول '); return; }
      var right = 0;
      s.qs.forEach(function (q, qi) {
        var chosen = SP.a[qi];
        var boxes = document.querySelectorAll('.qbox');
        var box = boxes[qi]; if (!box) return;
        box.querySelectorAll('.opt').forEach(function (b) {
          b.disabled = true;
          var i = Number(b.dataset.i);
          if (i === q.answer) b.classList.add('correct');
          else if (i === chosen) b.classList.add('wrong');
        });
        if (chosen === q.answer) right++;
      });
      var all = right === s.qs.length;
      if (all && !S.stories[SP.id]) { S.stories[SP.id] = { done: true, at: Date.now() }; S.xp += 15; save(); }
      toast(right + ' من ' + s.qs.length + ' صح' + (all ? '  +15 XP' : ''));
      return;
    }
    if (act === 'dict-close') { closeDict(); return; }
    if (act === 'dict-open') { dictSheet(t.dataset.w); return; }
    if (act === 'dict-save') {
      var den = t.dataset.en, dar = t.dataset.ar;
      var di = S.words.findIndex(function (w) { return w.en === den; });
      if (di < 0) { S.words.push({ en: den, ar: dar, ex: '', at: Date.now(), box: 0, due: Date.now() }); save(); toast('اتحفظت في كلماتي '); }
      else toast('محفوظة عندك أصلاً');
      return;
    }
    if (act === 'srs-know' || act === 'srs-again') { srsUpdate(t.dataset.en, act === 'srs-know'); R.flip = false; R.i = 0; renderReview(); return; }
    if (act === 'mistakes-clear') { S.mistakes = []; save(); renderMistakes(); return; }
    if (act === 'theme-set') { setThemePref(t.dataset.v); renderSettings(); return; }
    if (act === 'fs') { S.settings.fs = t.dataset.v; save(); applyFontScale(); renderSettings(); return; }
    if (act === 'sound') { S.settings.sound = t.dataset.v === '1'; save(); renderSettings(); return; }
    if (act === 'name-save') { var ni = document.getElementById('setName'); S.name = ((ni && ni.value) || '').trim(); save(); toast('اتحفظ الاسم '); return; }
    if (act === 'sw-update') {
      if (!('serviceWorker' in navigator)) { toast('التحديث مش مدعوم هنا'); return; }
      navigator.serviceWorker.getRegistration().then(function (r) { return r ? r.update() : null; }).then(function () {
        toast('بنجدد التطبيق…'); setTimeout(function () { location.reload(); }, 1400);
      }).catch(function () { toast('محتاج نت عشان يحدّث'); });
      return;
    }
    if (act === 'theme-toggle') { setThemePref(currentTheme() === 'dark' ? 'light' : 'dark'); route(); return; }
    if (act === 'rate') { S.settings.rate = parseFloat(t.dataset.v); save(); renderSettings(); return; }
    if (act === 'reset') {
      if (confirm('متأكد؟ هتمسح كل التقدم والكلمات المحفوظة.')) { localStorage.removeItem(KEY); S = defaults(); save(); go('/'); toast('اتمسح'); }
      return;
    }
  });


  function burst() {
    var b = document.createElement('div'); b.className = 'burst';
    var emo = ['star', 'spark', 'check', 'bolt', 'award'];
    for (var i = 0; i < 18; i++) {
      var sp = document.createElement('span');
      sp.innerHTML = ico(emo[i % emo.length]);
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
    d.innerHTML = '<div class="logo">' + markSVG(88) + '</div><h1 dir="ltr" style="letter-spacing:.6px">H.TARRAD</h1>' +
      '<p class="welcome-en" dir="ltr">Welcome to H.TARRAD</p>' +
      '<p>\u0645\u0646 \u0623\u0648\u0644 \u062d\u0631\u0641 \u0644\u062d\u062f \u0645\u0627 \u062a\u062a\u0643\u0644\u0645. \u0628\u0627\u0644\u0639\u0631\u0628\u064a\u060c \u0648\u0639\u0644\u0649 \u0645\u0648\u0628\u0627\u064a\u0644\u0643.</p>' +
      '<ul><li><b>' + ico('head') + '</b><div>\u0643\u0644 \u0643\u0644\u0645\u0629 \u0628\u0636\u063a\u0637\u0629 \u0648\u0627\u062d\u062f\u0629 \u062a\u0633\u0645\u0639 \u0646\u0637\u0642\u0647\u0627</div></li>' +
      '<li><b>' + ico('grid') + '</b><div>\u0642\u0648\u0627\u0639\u062f \u0628\u0627\u0644\u0639\u0631\u0628\u064a \u0648\u062a\u062f\u0631\u064a\u0628\u0627\u062a \u0642\u0635\u064a\u0631\u0629</div></li>' +
      '<li><b>' + ico('flame') + '</b><div>\u062a\u0642\u062f\u0645\u0643 \u0628\u064a\u062a\u062d\u0641\u0638\u060c \u0648\u064a\u0648\u0645\u0643 \u0627\u0644\u0645\u062a\u0648\u0627\u0635\u0644 \u0628\u064a\u0632\u064a\u062f</div></li></ul>' +
      '<button class="btn" id="obBtn">\u064a\u0644\u0627 \u0646\u0628\u062f\u0623</button>';
    document.body.appendChild(d);
    document.getElementById('obBtn').onclick = function () { try { localStorage.setItem('engli.onboarded', '1'); } catch (e) { } d.remove(); };
  }

  /* ---------------- offline ---------------- */
  function swState() {
    if (!('serviceWorker' in navigator)) return 'none';
    if (navigator.serviceWorker.controller) return 'ready';
    try { if (localStorage.getItem('engli.offline') === '1') return 'ready'; } catch (e) { }
    return 'pending';
  }
  function offlineText() {
    var s = swState();
    if (s === 'none') return 'المتصفح ده مش بيدعم التشغيل بدون نت. كل حاجة بتشتغل وانت متصل، وتقدمك محفوظ برضه.';
    if (s === 'ready') return '<b>جاهز </b> الدروس والقصص والحوارات والاختبارات كلها محفوظة على جهازك، وبتشتغل من غير نت.<br><b>الصوت</b> بيطلع من صوت الجهاز نفسه، فمحتاج أصوات إنجليزي متحملة على الآيفون (إعدادات ← إمكانية الوصول ← المحتوى المنطوق ← الأصوات).<br><b>ملاحظة:</b> لو مسحت بيانات المواقع من سفاري، التطبيق بيرجع يحتاج نت مرة واحدة عشان ينزّل نفسه تاني.';
    return 'لسه بيتجهّز… سيب التطبيق مفتوح ثانية واحدة وانت على النت، وبعدها هيشتغل بدون نت خالص.';
  }
  function tellOffline(tries) {
    if (document.querySelector('.sheet-wrap')) {
      if ((tries || 0) < 20) setTimeout(function () { tellOffline((tries || 0) + 1); }, 3000);
      return;
    }
    toast('التطبيق بقى يشتغل بدون نت ');
  }
  function initOffline() {
    if (!('serviceWorker' in navigator)) return;
    var first = false;
    try { first = localStorage.getItem('engli.offline') !== '1'; } catch (e) { }
    navigator.serviceWorker.register('sw.js').then(function () {
      return navigator.serviceWorker.ready;
    }).then(function () {
      try { localStorage.setItem('engli.offline', '1'); } catch (e) { }
      var el = document.getElementById('offLine');
      if (el) el.innerHTML = offlineText();
      fillCacheInfo();
      if (first) tellOffline(0);
    }).catch(function () { });
  }

  /* ---------------- boot ---------------- */
  route();
  try { if (!localStorage.getItem('engli.onboarded')) onboarding(); } catch (e) { }
  applyTheme();
  applyFontScale();
  try { var pv = localStorage.getItem('engli.updatedVer') || ''; if (pv !== APPV) { localStorage.setItem('engli.updatedVer', APPV); localStorage.setItem('engli.updated', new Date().toLocaleDateString('ar-EG') + ' · ' + new Date().toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })); } } catch (e) { }
  try {
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var onMQ = function () { if (themePref() === 'auto') applyTheme(); };
      if (mq.addEventListener) mq.addEventListener('change', onMQ); else if (mq.addListener) mq.addListener(onMQ);
    }
  } catch (e) { }
  window.addEventListener('load', initOffline);
  window.addEventListener('online', function () { initOffline(); });
})();
