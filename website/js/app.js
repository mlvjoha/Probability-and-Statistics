/* StatPrep application: state, router and views */
(function () {
  'use strict';
  var KEY = 'statprep.v1';
  var view = document.getElementById('view');
  var CH = STAT.chapters.slice().sort(function (a, b) { return a.num - b.num; });

  /* ---------------- State ---------------- */
  function blank() { return { completed: {}, visited: {}, quiz: {}, practice: {}, gen: { c: 0, t: 0 }, mock: [], mockIP: null, cards: {}, topic: {}, cat: {}, last: null, course: {}, papers: [], paperIP: null }; }
  var S = blank();
  try { var raw = localStorage.getItem(KEY); if (raw) { var o = JSON.parse(raw); for (var k in S) if (o[k] !== undefined) S[k] = o[k]; } } catch (e) { }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  function recordTopic(topic, ok, cat) {
    if (topic) { var t = S.topic[topic] || (S.topic[topic] = { c: 0, t: 0 }); t.t++; if (ok) t.c++; }
    if (cat) { var c = S.cat[cat] || (S.cat[cat] = { c: 0, t: 0 }); c.t++; if (ok) c.c++; }
  }

  /* ---------------- Utilities ---------------- */
  function esc(s) { return String(s === undefined || s === null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tex(t, display) { if (window.katex) { try { return katex.renderToString(t, { displayMode: !!display, throwOnError: false }); } catch (e) { } } return '<code>' + esc(t) + '</code>'; }
  function math(el) { if (window.renderMathInElement) { try { renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option', 'input'] }); } catch (e) { } } }
  function toast(msg) { var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast.h); toast.h = setTimeout(function () { t.classList.remove('show'); }, 2400); }
  function pct(c, t) { return t ? Math.round(c / t * 100) : 0; }
  function fmtDate(d) { var x = new Date(d); return x.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) + ' ' + x.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }); }
  function topicName(id) { var t = STAT.topics[id]; return t ? t.name + (t.optional ? ' (optional in slides)' : '') : id; }
  function optBadge(o, small) { if (!o) return ''; var used = o.used && o.used.length; return '<span class="opt-badge' + (o.partial ? ' partial' : '') + (used ? ' used' : '') + (small ? ' sm' : '') + '" title="Marked (Optional) in the lecture slides: ' + esc(o.slides) + '">' + (o.partial ? 'Partly optional' : 'Optional') + (used && !small ? ' · in course work' : '') + '</span>'; }
  function optCallout(o) {
    if (!o) return '';
    var used = o.used && o.used.length;
    return '<div class="callout opt-callout' + (used ? ' used' : '') + '"><div class="callout-title">' + (o.partial ? 'Partly optional' : 'Optional section') + ' — slides ' + esc(o.slides) + '</div>' + (o.note ? '<p>' + esc(o.note) + '</p>' : '') + (o.partial ? '' : '<p>Your lecturer marked this section <b>(Optional)</b> in the slides.</p>') + (used ? '<p><b>Do not skip it:</b> your course work asks about this material:</p><ul>' + o.used.map(function (u) { return '<li>' + esc(u) + '</li>'; }).join('') + '</ul>' : '<p>None of your quizzes or assignments asks about it. If time is short, study it last, and ask your lecturer whether it can be on the final exam.</p>') + '</div>';
  }
  function chOf(id) { return STAT.chapter(String(id).split('.')[0]); }
  function chLabel(ch) { return ch.label || (ch.num === 0 ? 'Intro' : 'Ch ' + ch.num); }
  function topicLink(id) { var t = STAT.topics[id]; if (!t) return esc(id); return '<a href="#/chapter/' + t.chapter + '/' + t.section + '">' + esc(t.name) + '</a> <span class="muted small">(' + chLabel(chOf(id)) + ')</span>' + optBadge(t.optional, true); }
  function confirmBox(msg, okText, cb) {
    var d = document.createElement('div'); d.className = 'modal-wrap';
    d.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><p>' + msg + '</p><div class="row end"><button class="btn ghost" data-x>Cancel</button><button class="btn" data-ok>' + esc(okText) + '</button></div></div>';
    document.body.appendChild(d); d.querySelector('[data-ok]').focus();
    d.addEventListener('click', function (e) { if (e.target === d || e.target.hasAttribute('data-x')) d.remove(); if (e.target.hasAttribute('data-ok')) { d.remove(); cb(); } });
  }

  /* ---------------- Icons (inline SVG, lucide-style strokes) ---------------- */
  var IC = {
    home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/>',
    book: '<path d="M4 19.5V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2z"/><path d="M4 19.5A2 2 0 0 0 6 21.5h14"/>',
    pencil: '<path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
    quiz: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.7.3-1 .9-1 1.7"/><circle cx="12" cy="17" r=".6"/>',
    sigma: '<path d="M18 7V4H6l6 8-6 8h12v-3"/>',
    cards: '<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    flag: '<path d="M4 22V4"/><path d="M4 4h13l-2 4 2 4H4"/>',
    left: '<path d="m15 18-6-6 6-6"/>', right: '<path d="m9 18 6-6-6-6"/>',
    shuffle: '<path d="M16 3h5v5"/><path d="M4 20 21 3"/><path d="M21 16v5h-5"/><path d="M15 15l6 6"/><path d="M4 4l5 5"/>',
    bulb: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
    play: '<path d="M6 4l14 8-14 8z"/>',
    alert: '<path d="M12 3 2 21h20z"/><path d="M12 9v5M12 17.5v.5"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6"/><path d="M8 13h8M8 17h5"/>'
  };
  function icon(n, cls) { return '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (IC[n] || '') + '</svg>'; }

  /* ---------------- Navigation shell ---------------- */
  var NAV = [['dashboard', 'Dashboard', 'home'], ['chapters', 'Course Chapters', 'book'], ['practice', 'Practice & Exercises', 'pencil'], ['quizzes', 'Quizzes', 'quiz'], ['coursework', 'Course Work', 'file'], ['formulas', 'Formula Sheet', 'sigma'], ['flashcards', 'Flashcards', 'cards'], ['mock', 'Mock Examination', 'clock'], ['progress', 'My Progress', 'chart']];
  function buildNav() {
    document.getElementById('nav').innerHTML = NAV.map(function (n) { return '<a href="#/' + (n[0] === 'dashboard' ? '' : n[0]) + '" data-nav="' + n[0] + '">' + icon(n[2]) + '<span>' + n[1] + '</span></a>'; }).join('');
    document.getElementById('menuBtn').innerHTML = icon('menu');
    themeButtons();
  }
  function setActive(name) { document.querySelectorAll('#nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === name); }); var n = NAV.filter(function (x) { return x[0] === name; })[0]; document.getElementById('topTitle').textContent = n ? n[1] : 'StatPrep'; }
  function isDark() { var t = document.documentElement.getAttribute('data-theme'); if (t) return t === 'dark'; return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches; }
  function themeButtons() { var d = isDark(); document.getElementById('themeToggle').innerHTML = icon(d ? 'sun' : 'moon') + '<span>' + (d ? 'Light mode' : 'Dark mode') + '</span>'; document.getElementById('themeToggleTop').innerHTML = icon(d ? 'sun' : 'moon'); }
  function toggleTheme() { var t = isDark() ? 'light' : 'dark'; document.documentElement.setAttribute('data-theme', t); try { localStorage.setItem('statprep.theme', t); } catch (e) { } themeButtons(); }
  document.getElementById('themeToggle').onclick = toggleTheme; document.getElementById('themeToggleTop').onclick = toggleTheme;
  function openMenu(o) { document.body.classList.toggle('menu-open', o); document.getElementById('scrim').hidden = !o; }
  document.getElementById('menuBtn').onclick = function () { openMenu(true); };
  document.getElementById('scrim').onclick = function () { openMenu(false); };

  /* ---------------- Progress metrics ---------------- */
  function bestQuiz(id) { var a = S.quiz[id] || []; return a.length ? Math.max.apply(null, a.map(function (x) { return x.pct; })) : null; }
  function totalExercises() { return CH.reduce(function (s, c) { return s + (c.exercises || []).length; }, 0); }
  function solvedExercises() { return Object.keys(S.practice).filter(function (k) { return S.practice[k].correct; }).length; }
  function totalCards() { return CH.reduce(function (s, c) { return s + (c.flashcards || []).length; }, 0); }
  function learnedCards() { return Object.keys(S.cards).filter(function (k) { return S.cards[k] === 'learned'; }).length; }
  function quizAvg() { var b = CH.map(function (c) { return bestQuiz(c.id); }).filter(function (v) { return v !== null; }); return b.length ? Math.round(M.mean(b)) : null; }
  function mockBest() { return S.mock.length ? Math.max.apply(null, S.mock.map(function (m) { return m.pct; })) : null; }
  function overall() {
    var c = Object.keys(S.completed).length / CH.length, q = CH.reduce(function (s, ch) { return s + (bestQuiz(ch.id) || 0); }, 0) / (CH.length * 100);
    var p = solvedExercises() / Math.max(1, totalExercises()), f = learnedCards() / Math.max(1, totalCards()), m = (mockBest() || 0) / 100;
    var w = cwTotals(), cw = w.d / Math.max(1, w.t);
    return Math.round((0.35 * c + 0.15 * q + 0.15 * p + 0.15 * cw + 0.1 * f + 0.1 * m) * 100);
  }
  function ring(v, size, label) { var r = 42, c = 2 * Math.PI * r; return '<div class="ring" style="width:' + size + 'px;height:' + size + 'px"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="' + r + '" class="ring-bg"/><circle cx="50" cy="50" r="' + r + '" class="ring-fg" stroke-dasharray="' + c + '" stroke-dashoffset="' + (c * (1 - v / 100)) + '"/></svg><div class="ring-txt"><b>' + v + '%</b>' + (label ? '<span>' + label + '</span>' : '') + '</div></div>'; }
  function bar(v, cls) { return '<div class="pbar ' + (cls || '') + '"><div style="width:' + Math.max(0, Math.min(100, v)) + '%"></div></div>'; }
  function chStatus(id) { return S.completed[id] ? 'done' : S.visited[id] ? 'progress' : 'new'; }

  /* ---------------- Recommendations ---------------- */
  function recommendations() {
    var recs = [];
    var weak = Object.keys(S.topic).map(function (k) { return { id: k, c: S.topic[k].c, t: S.topic[k].t, acc: S.topic[k].c / S.topic[k].t }; }).filter(function (x) { return x.t >= 2 && x.acc < 0.6 && STAT.topics[x.id]; }).sort(function (a, b) { return a.acc - b.acc; });
    weak.slice(0, 4).forEach(function (w) { var t = STAT.topics[w.id]; recs.push({ k: 'weak', html: '<b>Revise:</b> ' + topicLink(w.id) + ' — ' + w.c + '/' + w.t + ' correct (' + Math.round(w.acc * 100) + '%). Re-read the section, then <a href="#/practice?ch=' + t.chapter + '&topic=' + w.id + '">practise this topic</a>.' }); });
    var calc = S.cat.calc, con = S.cat.concept;
    if (calc && calc.t >= 4 && calc.c / calc.t < 0.6) recs.push({ k: 'calc', html: '<b>Calculation accuracy is ' + pct(calc.c, calc.t) + '%.</b> Use the <a href="#/practice">generated calculation problems</a> and write every step (z rounding, n − 1, df) — most lost marks are arithmetic.' });
    if (con && con.t >= 4 && con.c / con.t < 0.6) recs.push({ k: 'concept', html: '<b>Conceptual accuracy is ' + pct(con.c, con.t) + '%.</b> Review the <a href="#/flashcards">flashcards</a> and chapter summaries for definitions.' });
    CH.forEach(function (c) { var b = bestQuiz(c.id); if (b !== null && b >= 85 && recs.length < 7) recs.push({ k: 'adv', html: '<b>Strong in ' + chLabel(c) + ' (' + b + '%).</b> Move on to <a href="#/practice?ch=' + c.id + '&level=4">exam-level problems</a> for ' + esc(c.short) + '.' }); });
    var next = CH.filter(function (c) { return !S.completed[c.id]; })[0];
    if (next) recs.push({ k: 'next', html: '<b>Next chapter:</b> <a href="#/chapter/' + next.id + '">' + chLabel(next) + ' — ' + esc(next.title) + '</a>' + (S.visited[next.id] ? ' (in progress)' : '') + '.' });
    CH.forEach(function (c) { if (S.completed[c.id] && bestQuiz(c.id) === null && recs.length < 8) recs.push({ k: 'quiz', html: 'You completed ' + chLabel(c) + ' but have not taken its <a href="#/quiz/' + c.id + '">quiz</a> yet.' }); });
    COURSE.sets.forEach(function (s) { var st = setStats(s); if (recs.length < 9 && st.tr && st.d < st.t && s.chapters.every(function (c) { return S.completed[c]; })) recs.push({ k: 'cw', html: '<b>Finish ' + esc(s.title) + ':</b> ' + st.d + '/' + st.t + ' parts done. <a href="#/coursework/' + s.id + '">Continue</a>.' }); });
    var firstCw = COURSE.sets.filter(function (s) { return !setStats(s).tr && s.chapters.every(function (c) { return S.completed[c]; }); })[0];
    if (firstCw && recs.length < 9) recs.push({ k: 'cw', html: '<b>Your lecturer’s ' + esc(firstCw.title) + '</b> covers chapters you have finished. <a href="#/coursework/' + firstCw.id + '">Work through it with solutions</a>.' });
    if (!S.mock.length && Object.keys(S.completed).length >= Math.ceil(CH.length / 2)) recs.push({ k: 'mock', html: '<b>Ready for a mock exam:</b> you have completed half of the chapters. <a href="#/mock">Take a 90-minute quick-answer mock</a>.' });
    if (!S.papers.length && Object.keys(S.completed).length >= CH.length - 2) recs.push({ k: 'mock', html: '<b>Rehearse the real exam:</b> sit a <a href="#/paper">2-hour written practice paper</a> with a simple calculator and full written steps.' });
    if (!recs.length) recs.push({ k: 'start', html: 'Start with <a href="#/chapter/ch0">the course introduction</a>, then work through the chapters in order. After each chapter, take its quiz.' });
    return recs;
  }

  /* ---------------- Views ---------------- */
  var V = {};

  V.dashboard = function () {
    var done = Object.keys(S.completed).length, prog = CH.filter(function (c) { return S.visited[c.id] && !S.completed[c.id]; }).length, qa = quizAvg(), mb = mockBest(), ov = overall();
    var last = S.last ? STAT.chapter(S.last) : null;
    var h = '<section class="hero"><div><p class="eyebrow">Probability &amp; Statistics · MATH1004E</p><h1>Welcome back! Let’s get you exam-ready.</h1><p class="lead">A complete learning platform built from your lecture slides (Bowerman, <em>Essentials of Business Statistics</em>): ' + CH.length + ' chapters taught step by step, your lecturer’s quizzes and assignments with full solutions, interactive visualizations, unlimited calculation practice, flashcards, a formula sheet, quick-answer mock exams and 2-hour written practice papers.</p><div class="row">' +
      (last ? '<a class="btn" href="#/chapter/' + last.id + '">' + icon('play') + 'Continue ' + chLabel(last) + '</a>' : '<a class="btn" href="#/chapter/ch0">' + icon('play') + 'Start learning</a>') + '<a class="btn ghost" href="#/mock">' + icon('clock') + 'Mock exam</a></div></div><div class="hero-ring">' + ring(ov, 150, 'overall') + '</div></section>';
    if (S.mockIP) h += '<div class="banner warn">' + icon('clock') + '<div><b>You have a mock exam in progress.</b> The timer keeps running.</div><a class="btn sm" href="#/mock">Resume exam</a></div>';
    h += '<div class="kpis">' + kpi('book', 'Chapters', done + ' / ' + CH.length, 'completed') + kpi('pencil', 'In progress', prog, 'chapters being studied') + kpi('quiz', 'Quiz average', qa === null ? '—' : qa + '%', 'best score per chapter') + kpi('clock', 'Mock exams', S.mock.length ? mb + '%' : '—', S.mock.length ? 'best of ' + S.mock.length : 'none taken yet') + '</div>';
    h += '<div class="grid-2"><section class="card"><h3>' + icon('target') + 'Your study plan</h3><ul class="recs">' + recommendations().map(function (r) { return '<li class="rec-' + r.k + '">' + r.html + '</li>'; }).join('') + '</ul><a class="link-more" href="#/progress">Full progress report →</a></section>' +
      '<section class="card"><h3>' + icon('chart') + 'Learning progress</h3>' + progRow('Chapters completed', pct(done, CH.length)) + progRow('Practice exercises solved', pct(solvedExercises(), totalExercises()), solvedExercises() + '/' + totalExercises()) + progRow('Course work (quizzes &amp; assignments)', pct(cwTotals().d, cwTotals().t), cwTotals().d + '/' + cwTotals().t + ' parts') + progRow('Flashcards learned', pct(learnedCards(), totalCards()), learnedCards() + '/' + totalCards()) + progRow('Quiz average', qa || 0) + progRow('Best mock exam', mb || 0) + '</section></div>';
    h += examCard();
    h += '<h2 class="sec-title">Course chapters</h2><div class="ch-grid">' + CH.map(chCard).join('') + '</div>';
    h += '<section class="card note"><h3>' + icon('alert') + 'About your materials</h3><p>Built from your uploaded materials: the slide decks (Course Introduction, Chapters 1–8, and Chapters 13 &amp; 14 — the Chapter 14 deck is identical to Chapter 13 apart from its numbering), 6 unit quizzes, 4 assignments with their 2 Excel data sets, the probability practice sheet and the final-exam notice. <b>Gaps found:</b> the course topic list mentions <em>Hypothesis Testing</em> (textbook Ch 9), but no slides for it were uploaded and no quiz or assignment asks about it. The essentials are covered in Chapter 13/14 (testing the slope). Counting rules (permutations, choosing without replacement) are used in the assignments but not taught in the slides, so a short section was added to Chapter 4. The exam notice gives the rules (closed book, 2 hours, full steps) but not the number of questions or the mark split, so the written papers are a <em>practice format</em>. Some slide figures were images; where their exact numbers could not be read, examples are marked as illustrative.</p></section>';
    return h;
  };
  function kpi(ic, label, val, sub) { return '<div class="kpi">' + icon(ic) + '<div><span>' + label + '</span><b>' + val + '</b><small>' + sub + '</small></div></div>'; }
  function progRow(label, v, extra) { return '<div class="prog-row"><div><span>' + label + '</span><b>' + (extra || v + '%') + '</b></div>' + bar(v) + '</div>'; }
  function chCard(c) {
    var st = chStatus(c.id), b = bestQuiz(c.id);
    return '<a class="ch-card st-' + st + '" href="#/chapter/' + c.id + '"><div class="ch-num">' + (c.num === 0 ? '0' : c.num) + '</div><div class="ch-body"><h4>' + esc(c.title) + '</h4><p>' + esc(c.blurb) + '</p><div class="ch-meta"><span class="pill ' + st + '">' + (st === 'done' ? icon('check') + 'Completed' : st === 'progress' ? 'In progress' : 'Not started') + '</span><span>' + c.est + ' min</span><span>' + (c.quiz || []).length + ' quiz Qs</span>' + (function () { var n = c.sections.filter(function (s) { return s.optional && !s.optional.partial; }).length; return n ? '<span class="opt-badge sm">' + n + ' optional section' + (n > 1 ? 's' : '') + '</span>' : ''; })() + (b !== null ? '<span>Quiz best ' + b + '%</span>' : '') + '</div></div></a>';
  }

  V.chapters = function () {
    return '<header class="page-head"><h1>Course Chapters</h1><p>Each chapter teaches the theory step by step with visualizations, formulas, worked examples, common mistakes and a summary — followed by its quiz.</p></header><div class="ch-grid wide">' + CH.map(chCard).join('') + '</div>';
  };

  V.chapter = function (id, sec) {
    var c = STAT.chapter(id); if (!c) return notFound();
    S.visited[id] = S.visited[id] || Date.now(); S.last = id; save();
    var idx = CH.indexOf(c), prev = CH[idx - 1], next = CH[idx + 1];
    var toc = [['intro', 'Introduction']].concat(c.sections.map(function (s) { return [s.id, s.title, s.optional]; })).concat([['formulas', 'Formulas'], ['examples', 'Worked examples'], ['mistakes', 'Common mistakes'], ['summary', 'Summary']]);
    var h = '<header class="ch-head"><div class="crumbs"><a href="#/chapters">Chapters</a> / ' + chLabel(c) + '</div><h1><span class="ch-tag">' + chLabel(c) + '</span>' + esc(c.title) + '</h1><p class="muted small">Source: ' + esc(c.source) + ' · about ' + c.est + ' min</p><div class="row">' +
      '<a class="btn sm" href="#/quiz/' + c.id + '">' + icon('quiz') + 'Chapter quiz</a><a class="btn sm ghost" href="#/practice?ch=' + c.id + '">' + icon('pencil') + 'Practice</a><a class="btn sm ghost" href="#/flashcards?ch=' + c.id + '">' + icon('cards') + 'Flashcards</a></div></header>';
    h += '<div class="ch-layout"><nav class="toc" aria-label="On this page"><div class="toc-title">On this page</div>' + toc.map(function (t) { return '<a href="#" data-jump="' + t[0] + '">' + esc(t[1]) + optBadge(t[2], true) + '</a>'; }).join('') + '</nav><article class="ch-content">';
    var I = c.intro;
    h += '<section id="intro" class="block"><h2>Chapter introduction</h2><div class="intro-grid"><div class="card flat"><h4>What this chapter is about</h4><p>' + I.about + '</p></div><div class="card flat"><h4>Why it matters</h4><p>' + I.why + '</p></div><div class="card flat"><h4>You will learn to</h4><ul>' + I.learn.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div><div class="card flat"><h4>Where it is used</h4><ul>' + I.real.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><h4>Before you start</h4><ul>' + I.prereq.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div></div></section>';
    c.sections.forEach(function (s) { h += '<section id="' + s.id + '" class="block theory' + (s.optional && !s.optional.partial ? ' is-optional' : '') + '"><h2>' + esc(s.title) + optBadge(s.optional) + '</h2>' + optCallout(s.optional) + s.html + '</section>'; });
    h += '<section id="formulas" class="block"><h2>Formulas &amp; notation</h2><div class="f-grid">' + c.formulas.map(formulaCard).join('') + '</div></section>';
    h += '<section id="examples" class="block"><h2>Worked examples</h2>' + c.examples.map(function (e, i) { return exampleCard(e, c.id + '-ex' + i); }).join('') + '</section>';
    h += '<section id="mistakes" class="block"><h2>Common mistakes and how to avoid them</h2><div class="mistakes">' + c.mistakes.map(function (m) { return '<div class="mistake"><div class="m-bad">' + icon('x') + '<span>' + m.m + '</span></div><div class="m-good">' + icon('check') + '<span>' + m.fix + '</span></div></div>'; }).join('') + '</div></section>';
    var Sm = c.summary;
    h += '<section id="summary" class="block"><h2>Chapter summary</h2><div class="sum-grid"><div class="card flat"><h4>Key concepts</h4><ul>' + Sm.concepts.map(li).join('') + '</ul></div><div class="card flat"><h4>Important definitions</h4><dl>' + Sm.definitions.map(function (d) { return '<dt>' + d[0] + '</dt><dd>' + d[1] + '</dd>'; }).join('') + '</dl></div><div class="card flat"><h4>Essential formulas</h4>' + Sm.formulas.map(function (f) { return '<div class="sum-f">' + tex(f, true) + '</div>'; }).join('') + '</div><div class="card flat"><h4>Remember</h4><ul>' + Sm.remember.map(li).join('') + '</ul><h4>Exam tips</h4><ul>' + Sm.tips.map(li).join('') + '</ul></div></div></section>';
    var done = !!S.completed[id];
    h += '<section class="complete-box ' + (done ? 'done' : '') + '"><div><h3>' + (done ? 'Chapter completed ✓' : 'Finished studying this chapter?') + '</h3><p>' + (done ? 'Completed on ' + fmtDate(S.completed[id]) + '. Keep it fresh with the quiz and flashcards.' : 'Mark it as completed to track your progress, then test yourself with the chapter quiz.') + '</p></div><div class="row"><button class="btn ' + (done ? 'ghost' : '') + '" data-complete>' + (done ? 'Mark as not completed' : icon('check') + 'Mark Chapter as Completed') + '</button><a class="btn ghost" href="#/quiz/' + id + '">Take the quiz</a></div></section>';
    h += '<div class="pager">' + (prev ? '<a class="btn ghost" href="#/chapter/' + prev.id + '">' + icon('left') + chLabel(prev) + ': ' + esc(prev.short) + '</a>' : '<span></span>') + (next ? '<a class="btn ghost" href="#/chapter/' + next.id + '">' + chLabel(next) + ': ' + esc(next.short) + icon('right') + '</a>' : '') + '</div></article></div>';
    view.innerHTML = h;
    // figures and tables
    view.querySelectorAll('[data-chart]').forEach(function (el) { var fn = c.charts && c.charts[el.getAttribute('data-chart')]; if (fn) { try { el.insertAdjacentHTML('afterbegin', fn()); } catch (e) { el.insertAdjacentHTML('afterbegin', '<p class="bad">Chart error: ' + esc(e.message) + '</p>'); } } });
    view.querySelectorAll('[data-table]').forEach(function (el) { var fn = c.tables && c.tables[el.getAttribute('data-table')]; if (fn) el.innerHTML = fn(); });
    WIDGETS.mount(view);
    bindExamples(view);
    bindCopy(view);
    view.querySelector('[data-complete]').onclick = function () { if (S.completed[id]) delete S.completed[id]; else { S.completed[id] = Date.now(); toast('Chapter marked as completed — nice work!'); } save(); route(); };
    view.querySelectorAll('[data-jump]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); var t = document.getElementById(a.getAttribute('data-jump')); if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }; });
    // highlight toc on scroll
    var secs = toc.map(function (t) { return document.getElementById(t[0]); });
    window.onscroll = function () { var y = window.scrollY + 120, cur = toc[0][0]; secs.forEach(function (s, i) { if (s && s.offsetTop <= y) cur = toc[i][0]; }); view.querySelectorAll('.toc a').forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-jump') === cur); }); };
    math(view);
    if (sec) setTimeout(function () { var t = document.getElementById(sec); if (t) t.scrollIntoView({ block: 'start' }); }, 30);
    return null;
  };
  function li(x) { return '<li>' + x + '</li>'; }
  function formulaCard(f, showCh) {
    return '<div class="f-card" data-fid="' + f.id + '"><div class="f-top"><h4>' + esc(f.name) + '</h4>' + (showCh ? '<span class="pill">' + showCh + '</span>' : '') + '<button class="icon-btn sm" data-copy="' + esc(f.tex) + '" title="Copy LaTeX" aria-label="Copy LaTeX">' + icon('copy') + '</button></div><div class="f-tex">' + tex(f.tex, true) + '</div>' +
      '<table class="sym">' + f.symbols.map(function (s) { return '<tr><td>' + esc(s[0]) + '</td><td>' + esc(s[1]) + '</td></tr>'; }).join('') + '</table><p><b>When to use:</b> ' + f.when + '</p><p class="f-ex"><b>Example:</b> ' + f.example + '</p></div>';
  }
  function bindCopy(root) { root.querySelectorAll('[data-copy]').forEach(function (b) { b.onclick = function () { var t = b.getAttribute('data-copy'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('LaTeX copied to clipboard'); }, function () { window.prompt('Copy the LaTeX:', t); }); }; }); }
  function exampleCard(e, key) {
    return '<div class="ex-card" data-ex="' + key + '"><div class="ex-head"><span class="pill">Example</span><h4>' + esc(e.title) + '</h4></div><div class="ex-grid"><div><h5>Problem</h5><p>' + e.problem + '</p></div><div><h5>Given</h5><ul>' + e.given.map(li).join('') + '</ul></div></div>' +
      '<h5>Formula</h5><div class="ex-f">' + tex(e.formula, true) + '</div><h5>Step-by-step solution</h5><ol class="ex-steps">' + e.steps.map(function (s, i) { return '<li' + (i > 0 ? ' class="hidden-step"' : '') + '>' + s + '</li>'; }).join('') + '</ol>' +
      '<div class="row"><button class="btn sm" data-next>Show next step</button><button class="btn sm ghost" data-all>Show full solution</button></div><div class="ex-ans" hidden><div class="answer">' + icon('check') + '<span><b>Answer:</b> ' + e.answer + '</span></div><p class="why"><b>Why this method is correct:</b> ' + e.why + '</p></div></div>';
  }
  function bindExamples(root) {
    root.querySelectorAll('.ex-card').forEach(function (card) {
      var steps = card.querySelectorAll('.ex-steps li'), ans = card.querySelector('.ex-ans'), nxt = card.querySelector('[data-next]');
      function update() { var hidden = card.querySelectorAll('.ex-steps li.hidden-step').length; if (!hidden) { ans.hidden = false; nxt.hidden = true; card.querySelector('[data-all]').hidden = true; } }
      nxt.onclick = function () { var h = card.querySelector('.ex-steps li.hidden-step'); if (h) h.classList.remove('hidden-step'); update(); };
      card.querySelector('[data-all]').onclick = function () { steps.forEach(function (s) { s.classList.remove('hidden-step'); }); update(); };
    });
  }

  /* ---------- Question rendering shared by quiz & mock ---------- */
  function qType(q) { return q.cat === 'chart' || q.chart ? 'Chart interpretation' : q.t === 'num' ? 'Numerical calculation' : q.t === 'tf' ? 'True / False' : q.t === 'fill' ? 'Fill in the blank' : 'Multiple choice'; }
  function qCat(q) { return q.t === 'num' ? 'calc' : 'concept'; }
  function renderQ(q, ans, opts) {
    opts = opts || {};
    var h = '<div class="q-meta"><span class="pill">' + qType(q) + '</span><span class="muted small">' + esc(topicName(q.topic)) + '</span></div><div class="q-text">' + q.q + '</div>';
    if (q.chart) { try { h += '<div class="figure q-fig">' + q.chart() + '</div>'; } catch (e) { } }
    var dis = opts.locked ? ' disabled' : '';
    if (q.t === 'mcq') h += '<div class="opts">' + q.o.map(function (o, i) { return '<label class="opt' + (opts.reveal ? (i === q.a ? ' right' : ans === i ? ' wrong' : '') : '') + '"><input type="radio" name="opt" value="' + i + '"' + (ans === i ? ' checked' : '') + dis + '><span class="opt-l">' + String.fromCharCode(65 + i) + '</span><span>' + o + '</span></label>'; }).join('') + '</div>';
    else if (q.t === 'tf') h += '<div class="opts tf">' + [true, false].map(function (v) { return '<label class="opt' + (opts.reveal ? (v === q.a ? ' right' : ans === v ? ' wrong' : '') : '') + '"><input type="radio" name="opt" value="' + v + '"' + (ans === v ? ' checked' : '') + dis + '><span>' + (v ? 'True' : 'False') + '</span></label>'; }).join('') + '</div>';
    else h += '<div class="num-in"><input type="text" inputmode="decimal" autocomplete="off" class="ans-in" placeholder="' + (q.t === 'num' ? 'Your answer (e.g. 0.2304, 3/8 or 42)' : 'Type your answer') + '" value="' + esc(ans === undefined || ans === null ? '' : ans) + '"' + dis + ' aria-label="answer"></div>';
    return h;
  }
  function readAns(root, q) {
    if (q.t === 'mcq') { var c = root.querySelector('input[name=opt]:checked'); return c ? +c.value : null; }
    if (q.t === 'tf') { var t = root.querySelector('input[name=opt]:checked'); return t ? t.value === 'true' : null; }
    var v = root.querySelector('.ans-in'); return v && v.value.trim() !== '' ? v.value.trim() : null;
  }
  function isCorrect(q, a) {
    if (a === null || a === undefined) return false;
    if (q.t === 'mcq' || q.t === 'tf') return a === q.a;
    if (q.t === 'num') return M.close(M.parseNum(a), q.a, q.tol);
    var norm = function (s) { return String(s).toLowerCase().replace(/[^a-z0-9.\-]/g, ''); };
    return q.a.some(function (x) { return norm(x) === norm(a) || (!isNaN(parseFloat(x)) && M.close(M.parseNum(a), parseFloat(x), 0.0001)); });
  }
  function correctText(q) { if (q.t === 'mcq') return String.fromCharCode(65 + q.a) + '. ' + q.o[q.a]; if (q.t === 'tf') return q.a ? 'True' : 'False'; if (q.t === 'num') return String(q.a); return q.a[0]; }
  function feedback(q, a) {
    var ok = isCorrect(q, a);
    var why = '';
    if (q.t === 'mcq' && q.why) why = '<ul class="why-list">' + q.o.map(function (o, i) { return q.why[i] ? '<li><b>' + String.fromCharCode(65 + i) + ':</b> ' + q.why[i] + '</li>' : ''; }).join('') + '</ul>';
    return '<div class="fb ' + (ok ? 'ok' : 'no') + '"><div class="fb-h">' + icon(ok ? 'check' : 'x') + (ok ? 'Correct!' : (a === null ? 'Not answered.' : 'Not quite.') + ' Correct answer: <b>' + esc(correctText(q)) + '</b>') + '</div><div class="fb-exp"><b>Explanation:</b> ' + q.exp + '</div>' + why + (q.t === 'mcq' && !q.why ? '<p class="small muted">Why the others are wrong is covered in the explanation above; re-read the linked section if unsure: ' + topicLink(q.topic) + '</p>' : '') + '</div>';
  }

  /* ---------------- Quizzes ---------------- */
  V.quizzes = function () {
    return '<header class="page-head"><h1>Quizzes</h1><p>One quiz per chapter with multiple-choice, true/false, numerical, fill-in, formula and chart-interpretation questions. Each answer is explained.</p></header><div class="quiz-list">' + CH.map(function (c) {
      var a = S.quiz[c.id] || [], b = bestQuiz(c.id);
      return '<div class="card quiz-item"><div><span class="ch-tag">' + chLabel(c) + '</span><h4>' + esc(c.title) + '</h4><p class="muted small">' + c.quiz.length + ' questions · ' + a.length + ' attempt' + (a.length === 1 ? '' : 's') + (a.length ? ' · last ' + a[a.length - 1].pct + '%' : '') + '</p>' + (b !== null ? bar(b, b >= 70 ? 'good' : b >= 50 ? 'mid' : 'low') : '') + '</div><a class="btn sm" href="#/quiz/' + c.id + '">' + (a.length ? 'Retake' : 'Start') + '</a></div>';
    }).join('') + '</div>';
  };
  var QZ = null;
  V.quiz = function (id) {
    var c = STAT.chapter(id); if (!c) return notFound();
    QZ = { ch: c, qs: M.shuffle(c.quiz), i: 0, ans: [], checked: [] };
    drawQuiz(); return null;
  };
  function drawQuiz() {
    var z = QZ, q = z.qs[z.i], n = z.qs.length, chk = z.checked[z.i];
    var h = '<header class="page-head slim"><div class="crumbs"><a href="#/quizzes">Quizzes</a> / ' + chLabel(z.ch) + '</div><h1>' + esc(z.ch.title) + ' — Quiz</h1>' + bar((z.i + (chk ? 1 : 0)) / n * 100) + '<p class="muted small">Question ' + (z.i + 1) + ' of ' + n + ' · ' + z.checked.filter(function (x, i) { return x && isCorrect(z.qs[i], z.ans[i]); }).length + ' correct so far</p></header>';
    h += '<div class="card q-card" id="qbox">' + renderQ(q, z.ans[z.i], { locked: chk, reveal: chk }) + '<div class="fb-slot">' + (chk ? feedback(q, z.ans[z.i]) : '') + '</div><div class="row end">' + (chk ? '<button class="btn" data-next>' + (z.i < n - 1 ? 'Next question' : 'See results') + icon('right') + '</button>' : '<button class="btn ghost" data-skip>Skip</button><button class="btn" data-check>Check answer</button>') + '</div></div>';
    view.innerHTML = h; math(view);
    var box = view.querySelector('#qbox');
    var inp = box.querySelector('.ans-in'); if (inp && !chk) { inp.focus(); inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); }
    function check() { var a = readAns(box, q); if (a === null && !confirmSkip) { toast('Select or type an answer first (or press Skip).'); return; } z.ans[z.i] = a; z.checked[z.i] = true; var ok = isCorrect(q, a); recordTopic(q.topic, ok, qCat(q)); save(); drawQuiz(); }
    var confirmSkip = false;
    if (!chk) { box.querySelector('[data-check]').onclick = check; box.querySelector('[data-skip]').onclick = function () { confirmSkip = true; z.ans[z.i] = null; check(); }; }
    else box.querySelector('[data-next]').onclick = function () { if (z.i < n - 1) { z.i++; drawQuiz(); window.scrollTo(0, 0); } else finishQuiz(); };
  }
  function finishQuiz() {
    var z = QZ, n = z.qs.length, correct = 0, wrongQs = [], wrongTopics = {};
    z.qs.forEach(function (q, i) { if (isCorrect(q, z.ans[i])) correct++; else { wrongQs.push(i); wrongTopics[q.topic] = (wrongTopics[q.topic] || 0) + 1; } });
    var p = pct(correct, n);
    (S.quiz[z.ch.id] = S.quiz[z.ch.id] || []).push({ score: correct, total: n, pct: p, date: Date.now(), wrong: Object.keys(wrongTopics) }); save();
    var msg = p >= 85 ? 'Excellent — exam-ready on this chapter!' : p >= 70 ? 'Good work. Review the questions below to close the gaps.' : p >= 50 ? 'Getting there. Revisit the recommended sections, then retake the quiz.' : 'This chapter needs more study. Re-read the theory and worked examples first.';
    var h = '<header class="page-head slim"><div class="crumbs"><a href="#/quizzes">Quizzes</a> / ' + chLabel(z.ch) + '</div><h1>Quiz results</h1></header><div class="result-hero card">' + ring(p, 130, correct + '/' + n) + '<div><h2>' + msg + '</h2><div class="kpis mini">' + kpi('check', 'Correct', correct, 'questions') + kpi('x', 'Incorrect', n - correct, 'questions') + kpi('target', 'Score', p + '%', 'of ' + n) + '</div></div></div>';
    if (wrongQs.length) {
      h += '<section class="card"><h3>Recommended topics to study again</h3><ul class="recs">' + Object.keys(wrongTopics).map(function (t) { return '<li>' + topicLink(t) + ' — ' + wrongTopics[t] + ' mistake' + (wrongTopics[t] > 1 ? 's' : '') + '. <a href="#/practice?ch=' + z.ch.id + '&topic=' + t + '">Practise →</a></li>'; }).join('') + '</ul></section>';
      h += '<section><h3 class="sec-title">Questions requiring revision</h3>' + wrongQs.map(function (i) { var q = z.qs[i]; return '<div class="card q-card review">' + renderQ(q, z.ans[i], { locked: true, reveal: true }) + '<p class="small">Your answer: <b>' + esc(z.ans[i] === null || z.ans[i] === undefined ? '(no answer)' : (q.t === 'mcq' ? String.fromCharCode(65 + z.ans[i]) : q.t === 'tf' ? (z.ans[i] ? 'True' : 'False') : z.ans[i])) + '</b></p>' + feedback(q, z.ans[i]) + '</div>'; }).join('') + '</section>';
    } else h += '<section class="card"><p>Perfect score — every question correct. Try the <a href="#/practice?ch=' + z.ch.id + '&level=4">exam-level practice</a> for this chapter.</p></section>';
    h += '<div class="row"><a class="btn" href="#/quiz/' + z.ch.id + '" data-retake>' + icon('refresh') + 'Retake quiz</a><a class="btn ghost" href="#/chapter/' + z.ch.id + '">Back to chapter</a><a class="btn ghost" href="#/quizzes">All quizzes</a></div>';
    view.innerHTML = h; math(view); window.scrollTo(0, 0);
    view.querySelector('[data-retake]').onclick = function (e) { e.preventDefault(); V.quiz(z.ch.id); };
  }

  /* ---------------- Practice ---------------- */
  var LEVELS = { 1: 'Beginner', 2: 'Intermediate', 3: 'Advanced', 4: 'Exam-level' };
  V.practice = function (params) {
    var chId = params.ch || 'all', lvl = params.level || 'all', topic = params.topic || 'all';
    var chs = chId === 'all' ? CH : [STAT.chapter(chId)].filter(Boolean);
    var items = [];
    chs.forEach(function (c) { (c.exercises || []).forEach(function (e) { if ((lvl === 'all' || String(e.level) === String(lvl)) && (topic === 'all' || e.topic === topic)) items.push({ c: c, e: e }); }); });
    var topics = chId === 'all' ? [] : (STAT.chapter(chId) || { topics: [] }).topics;
    var solved = items.filter(function (x) { return S.practice[x.e.id] && S.practice[x.e.id].correct; }).length;
    var h = '<header class="page-head"><h1>Practice &amp; Exercises</h1><p>Solve first, then check. Use hints when stuck — they guide without giving the answer. Every exercise has a full step-by-step solution.</p></header>';
    h += '<div class="filters card"><label class="fld"><span>Chapter</span><select data-f="ch"><option value="all">All chapters</option>' + CH.map(function (c) { return '<option value="' + c.id + '"' + (c.id === chId ? ' selected' : '') + '>' + chLabel(c) + ' — ' + esc(c.short) + '</option>'; }).join('') + '</select></label>' +
      '<label class="fld"><span>Topic</span><select data-f="topic"' + (topics.length ? '' : ' disabled') + '><option value="all">All topics</option>' + topics.map(function (t) { return '<option value="' + t.id + '"' + (t.id === topic ? ' selected' : '') + '>' + esc(topicName(t.id)) + '</option>'; }).join('') + '</select></label>' +
      '<div class="fld"><span>Difficulty</span><div class="chips">' + ['all', 1, 2, 3, 4].map(function (l) { return '<button class="chip' + (String(l) === String(lvl) ? ' on' : '') + '" data-lvl="' + l + '">' + (l === 'all' ? 'All' : LEVELS[l]) + '</button>'; }).join('') + '</div></div></div>';
    h += '<section class="card gen-box"><div class="gen-head"><div><h3>' + icon('refresh') + 'Unlimited calculation practice</h3><p class="muted small">Fresh numbers every time, auto-checked with a full worked solution. Uses the chapter/topic filter above. Score so far: ' + S.gen.c + '/' + S.gen.t + '</p></div><button class="btn" data-gen>New problem</button></div><div class="gen-slot"></div></section>';
    h += '<p class="muted small">' + items.length + ' exercises · ' + solved + ' solved</p><div class="ex-list">' + (items.length ? items.map(function (x) { return exerciseCard(x.c, x.e); }).join('') : '<div class="card"><p>No exercises match these filters.</p></div>') + '</div>';
    view.innerHTML = h; math(view);
    function go(p) { var q = Object.assign({ ch: chId, level: lvl, topic: topic }, p); var s = []; ['ch', 'topic', 'level'].forEach(function (k) { if (q[k] && q[k] !== 'all') s.push(k + '=' + encodeURIComponent(q[k])); }); location.hash = '#/practice' + (s.length ? '?' + s.join('&') : ''); }
    view.querySelector('[data-f=ch]').onchange = function () { go({ ch: this.value, topic: 'all' }); };
    view.querySelector('[data-f=topic]').onchange = function () { go({ topic: this.value }); };
    view.querySelectorAll('[data-lvl]').forEach(function (b) { b.onclick = function () { go({ level: b.getAttribute('data-lvl') }); }; });
    view.querySelectorAll('.ex-item').forEach(bindExercise);
    var gslot = view.querySelector('.gen-slot');
    view.querySelector('[data-gen]').onclick = function () {
      var pool = GEN.forTopic(topic !== 'all' ? topic : chId !== 'all' ? chId : null);
      if (!pool.length) pool = GEN.forTopic(chId !== 'all' ? chId : null);
      if (!pool.length) { gslot.innerHTML = '<p class="muted">No calculation generator for this selection (this chapter is mainly conceptual). Choose another chapter or "All".</p>'; return; }
      var q = GEN.make(M.pick(pool), Math.random);
      gslot.innerHTML = '<div class="q-card">' + renderQ(q) + '<div class="fb-slot"></div><div class="row end"><button class="btn sm" data-gcheck>Check</button></div></div>'; math(gslot);
      var inp = gslot.querySelector('.ans-in'); inp.focus();
      function chk() { var a = readAns(gslot, q); if (a === null) { toast('Type an answer first.'); return; } var ok = isCorrect(q, a); S.gen.t++; if (ok) S.gen.c++; recordTopic(q.topic, ok, 'calc'); save(); gslot.querySelector('.fb-slot').innerHTML = feedback(q, a); gslot.querySelector('[data-gcheck]').remove(); inp.disabled = true; math(gslot); }
      gslot.querySelector('[data-gcheck]').onclick = chk; inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') chk(); });
    };
    return null;
  };
  function exerciseCard(c, e) {
    var st = S.practice[e.id];
    return '<div class="card ex-item' + (st && st.correct ? ' solved' : '') + '" data-id="' + e.id + '" data-ch="' + c.id + '"><div class="ex-top"><span class="lvl l' + e.level + '">' + LEVELS[e.level] + '</span><span class="ch-tag">' + chLabel(c) + '</span><span class="muted small">' + esc(topicName(e.topic)) + '</span>' + (st && st.correct ? '<span class="pill done">' + icon('check') + 'Solved</span>' : '') + '</div><div class="q-text">' + e.q + '</div>' +
      '<div class="row"><input type="text" inputmode="decimal" class="ans-in" placeholder="Answer' + (e.unit ? ' (' + e.unit + ')' : '') + '" aria-label="answer"><button class="btn sm" data-sub>Submit</button><button class="btn sm ghost" data-hint>' + icon('bulb') + 'Show hint</button><button class="btn sm ghost" data-sol>Show solution</button></div><div class="hint" hidden>' + icon('bulb') + '<span>' + e.hint + '</span></div><div class="fb-slot"></div><div class="sol" hidden><h5>Step-by-step solution</h5><div>' + e.sol + '</div><p class="answer">' + icon('check') + '<span>Correct answer: <b>' + e.a + (e.unit ? ' ' + e.unit : '') + '</b></span></p></div></div>';
  }
  function bindExercise(card) {
    var id = card.getAttribute('data-id'), c = STAT.chapter(card.getAttribute('data-ch')), e = c.exercises.filter(function (x) { return x.id === id; })[0], inp = card.querySelector('.ans-in');
    function sub() { var v = inp.value.trim(); if (!v) { toast('Type your answer first.'); return; } var ok = M.close(M.parseNum(v), e.a, e.tol); var st = S.practice[id] || (S.practice[id] = { correct: false, attempts: 0 }); st.attempts++; if (ok) st.correct = true; recordTopic(e.topic, ok, 'calc'); save(); card.querySelector('.fb-slot').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><div class="fb-h">' + icon(ok ? 'check' : 'x') + (ok ? 'Correct! Well done.' : 'Not correct yet (' + esc(v) + '). Try again, use the hint, or open the solution.') + '</div></div>'; if (ok) { card.classList.add('solved'); card.querySelector('.sol').hidden = false; math(card); } }
    card.querySelector('[data-sub]').onclick = sub; inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') sub(); });
    card.querySelector('[data-hint]').onclick = function () { card.querySelector('.hint').hidden = false; };
    card.querySelector('[data-sol]').onclick = function () { card.querySelector('.sol').hidden = false; math(card); };
  }

  /* ---------------- Formula sheet ---------------- */
  V.formulas = function (params) {
    var tab = params.tab || 'formulas';
    var h = '<header class="page-head"><h1>Formula Sheet</h1><p>Every formula from the course, organized by chapter. Search by name or symbol, filter by chapter, copy the LaTeX. Statistical tables are under the second tab.</p></header><div class="tabs"><a class="tab' + (tab === 'formulas' ? ' on' : '') + '" href="#/formulas">Formulas</a><a class="tab' + (tab === 'tables' ? ' on' : '') + '" href="#/formulas?tab=tables">z and t tables</a></div>';
    if (tab === 'tables') { view.innerHTML = h + tablesHTML(); math(view); return null; }
    h += '<div class="filters card"><label class="fld grow"><span>Search</span><div class="search">' + icon('search') + '<input type="search" data-q placeholder="e.g. variance, binomial, interval, z" aria-label="search formulas"></div></label><div class="fld"><span>Chapter</span><div class="chips" data-chips><button class="chip on" data-c="all">All</button>' + CH.filter(function (c) { return c.formulas.length; }).map(function (c) { return '<button class="chip" data-c="' + c.id + '">' + chLabel(c) + '</button>'; }).join('') + '</div></div></div><div class="f-sheet"></div>';
    view.innerHTML = h;
    var q = '', cf = 'all', box = view.querySelector('.f-sheet');
    function draw() {
      var out = '';
      CH.forEach(function (c) {
        if (cf !== 'all' && c.id !== cf) return;
        var fs = c.formulas.filter(function (f) { var s = (f.name + ' ' + f.tex + ' ' + f.when + ' ' + f.symbols.map(function (x) { return x.join(' '); }).join(' ')).toLowerCase(); return !q || q.split(/\s+/).every(function (w) { return s.indexOf(w) >= 0; }); });
        if (fs.length) out += '<h2 class="sec-title">' + chLabel(c) + ' — ' + esc(c.title) + '</h2><div class="f-grid">' + fs.map(function (f) { return formulaCard(f); }).join('') + '</div>';
      });
      box.innerHTML = out || '<div class="card"><p>No formulas match “' + esc(q) + '”.</p></div>'; bindCopy(box); math(box);
    }
    view.querySelector('[data-q]').addEventListener('input', function () { q = this.value.toLowerCase().trim(); draw(); });
    view.querySelectorAll('[data-c]').forEach(function (b) { b.onclick = function () { cf = b.getAttribute('data-c'); view.querySelectorAll('[data-c]').forEach(function (x) { x.classList.toggle('on', x === b); }); draw(); }; });
    draw(); return null;
  };
  function tablesHTML() {
    var cols = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    function ztab(neg) { var rows = []; for (var r = 0; r <= 34; r++) { var base = r / 10; rows.push(['<b>' + (neg ? '−' : '') + base.toFixed(1) + '</b>'].concat(cols.map(function (c) { var z = neg ? -(base + c / 100) : base + c / 100; return M.phi(M.round(z, 2)).toFixed(4); }))); } if (neg) rows.reverse(); return Charts.table(['z'].concat(cols.map(function (c) { return '.0' + c; })), rows, { cls: 'ztable' }); }
    var tdf = Object.keys(M.tRows).map(function (k) { return k; });
    return '<section class="card"><h3>Cumulative standard normal table: P(z ≤ z₀)</h3><p class="small muted">Row = z to one decimal, column = second decimal. Values are the area to the LEFT of z (same layout as the course table).</p><div class="two-tables"><div>' + ztab(true) + '</div><div>' + ztab(false) + '</div></div></section>' +
      '<section class="card"><h3>t distribution critical values t<sub>α</sub> (right-tail area α)</h3><p class="small muted">Example: n = 15 → df = 14, 95% two-sided → α = 0.025 → 2.145. The ∞ row gives the z points.</p>' + Charts.table(['df', 't.100', 't.050', 't.025', 't.010', 't.005'], tdf.map(function (k) { return ['<b>' + (k === 'Infinity' ? '∞' : k) + '</b>'].concat(M.tRows[k].map(function (v) { return v.toFixed(3); })); }), { cls: 'ttable' }) + '</section>';
  }

  /* ---------------- Flashcards ---------------- */
  var FC = null;
  V.flashcards = function (params) {
    var chId = params.ch || 'all', mode = params.mode || 'all';
    var cards = [];
    CH.forEach(function (c) { if (chId !== 'all' && c.id !== chId) return; (c.flashcards || []).forEach(function (f, i) { var id = c.id + '-' + i, st = S.cards[id]; if (mode === 'all' || (mode === 'difficult' && st === 'difficult') || (mode === 'unlearned' && st !== 'learned')) cards.push({ id: id, c: c, f: f[0], b: f[1] }); }); });
    FC = { cards: cards, i: 0, flip: false, ch: chId, mode: mode };
    var all = CH.reduce(function (s, c) { return s + (chId === 'all' || c.id === chId ? (c.flashcards || []).length : 0); }, 0);
    var learned = 0, diff = 0; Object.keys(S.cards).forEach(function (k) { if (chId === 'all' || k.indexOf(chId + '-') === 0) { if (S.cards[k] === 'learned') learned++; if (S.cards[k] === 'difficult') diff++; } });
    var h = '<header class="page-head"><h1>Flashcards</h1><p>Active recall: read the front, answer in your head, flip to check. Mark cards as learned or difficult. Keyboard: Space = flip, ← → = navigate.</p></header>';
    h += '<div class="filters card"><label class="fld"><span>Chapter</span><select data-f="ch"><option value="all">All chapters</option>' + CH.map(function (c) { return '<option value="' + c.id + '"' + (c.id === chId ? ' selected' : '') + '>' + chLabel(c) + ' — ' + esc(c.short) + '</option>'; }).join('') + '</select></label><div class="fld"><span>Show</span><div class="chips">' + [['all', 'All cards'], ['unlearned', 'Not learned'], ['difficult', 'Difficult']].map(function (m) { return '<button class="chip' + (m[0] === mode ? ' on' : '') + '" data-m="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div></div><div class="fc-stats"><span><b>' + learned + '</b>/' + all + ' learned</span><span><b>' + diff + '</b> difficult</span></div></div><div class="fc-area"></div>';
    view.innerHTML = h;
    function go(p) { var q = Object.assign({ ch: chId, mode: mode }, p), s = []; if (q.ch !== 'all') s.push('ch=' + q.ch); if (q.mode !== 'all') s.push('mode=' + q.mode); location.hash = '#/flashcards' + (s.length ? '?' + s.join('&') : ''); }
    view.querySelector('[data-f=ch]').onchange = function () { go({ ch: this.value }); };
    view.querySelectorAll('[data-m]').forEach(function (b) { b.onclick = function () { go({ mode: b.getAttribute('data-m') }); }; });
    drawCard(); return null;
  };
  function drawCard() {
    var area = view.querySelector('.fc-area'); if (!area) return;
    if (!FC.cards.length) { area.innerHTML = '<div class="card"><p>No cards here. ' + (FC.mode !== 'all' ? 'Switch to "All cards".' : '') + '</p></div>'; return; }
    var k = FC.cards[FC.i], st = S.cards[k.id];
    area.innerHTML = '<div class="fc-count">Card ' + (FC.i + 1) + ' / ' + FC.cards.length + ' · <span class="ch-tag">' + chLabel(k.c) + '</span>' + (st ? ' <span class="pill ' + (st === 'learned' ? 'done' : 'warn') + '">' + st + '</span>' : '') + '</div>' +
      '<div class="flashcard' + (FC.flip ? ' flipped' : '') + '" tabindex="0" role="button" aria-label="Flashcard, press to flip"><div class="fc-inner"><div class="fc-face fc-front"><span class="fc-lab">Question</span><div>' + esc(k.f) + '</div><small>Click or press Space to flip</small></div><div class="fc-face fc-back"><span class="fc-lab">Answer</span><div>' + esc(k.b) + '</div></div></div></div>' +
      '<div class="fc-controls"><button class="btn ghost" data-a="prev" aria-label="Previous">' + icon('left') + 'Previous</button><button class="btn ghost" data-a="shuffle">' + icon('shuffle') + 'Shuffle</button><button class="btn warn-btn" data-a="difficult">' + icon('flag') + (st === 'difficult' ? 'Unmark difficult' : 'Mark difficult') + '</button><button class="btn good-btn" data-a="learned">' + icon('check') + (st === 'learned' ? 'Unmark learned' : 'Mark learned') + '</button><button class="btn ghost" data-a="next" aria-label="Next">Next' + icon('right') + '</button></div>';
    var card = area.querySelector('.flashcard');
    card.onclick = function () { FC.flip = !FC.flip; card.classList.toggle('flipped', FC.flip); };
    area.querySelectorAll('[data-a]').forEach(function (b) { b.onclick = function () { fcAct(b.getAttribute('data-a')); }; });
  }
  function fcAct(a) {
    var k = FC.cards[FC.i]; if (!k && a !== 'shuffle') return;
    if (a === 'next') { FC.i = (FC.i + 1) % FC.cards.length; FC.flip = false; }
    if (a === 'prev') { FC.i = (FC.i - 1 + FC.cards.length) % FC.cards.length; FC.flip = false; }
    if (a === 'shuffle') { FC.cards = M.shuffle(FC.cards); FC.i = 0; FC.flip = false; toast('Cards shuffled'); }
    if (a === 'learned' || a === 'difficult') { if (S.cards[k.id] === a) delete S.cards[k.id]; else S.cards[k.id] = a; save(); if (a === 'learned' && S.cards[k.id]) { FC.i = (FC.i + 1) % FC.cards.length; FC.flip = false; } }
    drawCard();
  }
  document.addEventListener('keydown', function (e) {
    if (!FC || !document.querySelector('.flashcard') || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === ' ') { e.preventDefault(); FC.flip = !FC.flip; document.querySelector('.flashcard').classList.toggle('flipped', FC.flip); }
    if (e.key === 'ArrowRight') fcAct('next'); if (e.key === 'ArrowLeft') fcAct('prev');
  });

  /* ---------------- Mock examination ---------------- */
  var VERSIONS = [{ id: 'A', seed: 1101, name: 'Mock Exam A' }, { id: 'B', seed: 2202, name: 'Mock Exam B' }, { id: 'C', seed: 3303, name: 'Mock Exam C' }];
  var DURATION = 90 * 60 * 1000, NCONCEPT = 12, NCALC = 18;
  function buildExam(seed) {
    var r = M.rng(seed), concept = [];
    var pool = MOCKBANK.concat([].concat.apply([], CH.filter(function (c) { return c.num > 0; }).map(function (c) { return c.quiz.filter(function (q) { return q.t !== 'num'; }); })));
    var perCh = {};
    M.shuffle(pool, r).forEach(function (q) { var c = q.topic.split('.')[0]; if (concept.length < NCONCEPT && (perCh[c] || 0) < 2) { concept.push(q); perCh[c] = (perCh[c] || 0) + 1; } });
    var groups = {}; GEN.list.forEach(function (g, i) { var c = g.topic.split('.')[0]; (groups[c] = groups[c] || []).push(i); });
    var calcIdx = [];
    Object.keys(groups).forEach(function (c) { calcIdx.push(M.pick(groups[c], r)); });
    var rest = M.shuffle(GEN.list.map(function (g, i) { return i; }).filter(function (i) { return calcIdx.indexOf(i) < 0; }), r);
    while (calcIdx.length < NCALC && rest.length) calcIdx.push(rest.shift());
    var calc = calcIdx.map(function (i) { return GEN.make(i, r); });
    var all = concept.concat(calc);
    all.sort(function (a, b) { var ca = chOf(a.topic), cb = chOf(b.topic); return (ca ? ca.num : 0) - (cb ? cb.num : 0) || (a.t === 'num') - (b.t === 'num'); });
    return all;
  }
  var EX = null, timerH = null;
  V.mock = function () {
    if (S.mockIP) { resumeExam(); return null; }
    var h = '<header class="page-head"><h1>Mock Examination</h1><p>Two ways to rehearse: a <b>2-hour written paper</b> in the real exam format (long multi-part questions, full written steps), and a <b>90-minute quick-answer mock</b> for fast, auto-marked practice across all chapters.</p></header>';
    h += '<section class="card paper-promo">' + icon('file') + '<div><h3>Written practice paper — 2 hours (real exam format)</h3><p class="small">Built from your lecturer’s quiz and assignment questions plus extra regression questions. Closed book, simple calculator, write full steps on paper. Numerical answers are marked automatically. You mark the written parts yourself against the model answers.</p></div><a class="btn" href="#/paper">Open written papers</a></section>';
    h += '<div class="grid-2"><section class="card"><h3>' + icon('clock') + 'Quick-answer mock — rules</h3><ul><li><b>Duration:</b> 90 minutes with a visible countdown. The exam is submitted automatically when time runs out.</li><li><b>' + (NCONCEPT + NCALC) + ' questions</b>, 1 mark each: ' + NCONCEPT + ' conceptual (multiple choice, true/false, fill-in, chart interpretation) and ' + NCALC + ' numerical calculations across Chapters 2–13.</li><li>One question at a time; move with Previous/Next or the question panel; mark questions for review; change answers any time.</li><li>No answers are shown during the exam. Detailed solutions appear after you submit.</li><li>Have a calculator ready. z and t tables are provided inside the exam (as in a typical closed-book exam with tables).</li></ul><p class="small muted">This is a <b>practice format</b> designed from your course materials — the official exam format is not stated in the slides.</p></section>' +
      '<section class="card"><h3>Choose an exam</h3><div class="ver-list">' + VERSIONS.map(function (v) { var att = S.mock.filter(function (m) { return m.version === v.id; }); return '<div class="ver"><div><b>' + v.name + '</b><span class="muted small">' + (att.length ? 'Best ' + Math.max.apply(null, att.map(function (m) { return m.pct; })) + '% · ' + att.length + ' attempt(s)' : 'Not attempted') + '</span></div><button class="btn sm" data-start="' + v.id + '">Start</button></div>'; }).join('') + '<div class="ver"><div><b>Random exam</b><span class="muted small">New question selection and fresh numbers every time</span></div><button class="btn sm ghost" data-start="R">Generate</button></div></div></section></div>';
    if (S.mock.length) h += '<section class="card"><h3>Previous attempts</h3>' + Charts.table(['Date', 'Exam', 'Score', '%', 'Time used'], S.mock.slice().reverse().map(function (m, i) { return [fmtDate(m.date), m.name, m.score + '/' + m.total, m.pct + '%', Math.round(m.used / 60000) + ' min']; })) + '</section>';
    view.innerHTML = h;
    view.querySelectorAll('[data-start]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-start'); var v = VERSIONS.filter(function (x) { return x.id === id; })[0] || { id: 'R', seed: Math.floor(Math.random() * 1e9), name: 'Random exam' }; confirmBox('Start <b>' + v.name + '</b>? The 90-minute timer starts immediately.', 'Start exam', function () { S.mockIP = { version: v.id, seed: v.seed, name: v.name, start: Date.now(), end: Date.now() + DURATION, ans: {}, marked: {}, cur: 0 }; save(); resumeExam(); }); }; });
    return null;
  };
  function resumeExam() { var ip = S.mockIP; EX = { ip: ip, qs: buildExam(ip.seed) }; if (Date.now() >= ip.end) { submitExam(true); return; } drawExam(); startTimer(); }
  function startTimer() { clearInterval(timerH); timerH = setInterval(function () { if (!S.mockIP) { clearInterval(timerH); return; } var left = S.mockIP.end - Date.now(); var t = document.getElementById('exTimer'); if (t) { t.textContent = fmtLeft(left); t.classList.toggle('low', left < 5 * 60000); } if (left <= 0) { clearInterval(timerH); submitExam(true); } }, 1000); }
  function fmtLeft(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000), m = Math.floor(s / 60); return String(m).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function storeAns(q, i, a) { if (a === null) delete EX.ip.ans[i]; else EX.ip.ans[i] = a; save(); }
  function drawExam() {
    if (location.hash.indexOf('#/mock') !== 0) return;
    var ip = EX.ip, qs = EX.qs, i = ip.cur, q = qs[i], n = qs.length, answered = Object.keys(ip.ans).length;
    var h = '<div class="exam-bar"><div><b>' + esc(ip.name) + '</b><span class="muted small"> · practice format</span></div><div class="exam-prog">' + answered + '/' + n + ' answered' + bar(answered / n * 100) + '</div><div class="timer" id="exTimer">' + fmtLeft(ip.end - Date.now()) + '</div></div>';
    h += '<div class="exam-layout"><div class="card q-card" id="qbox"><div class="q-num">Question ' + (i + 1) + ' of ' + n + (ip.marked[i] ? ' <span class="pill warn">' + icon('flag') + 'Marked for review</span>' : '') + '</div>' + renderQ(q, ip.ans[i]) + '<div class="row between exam-btns"><button class="btn ghost" data-prev' + (i === 0 ? ' disabled' : '') + '>' + icon('left') + 'Previous</button><button class="btn ghost" data-mark>' + icon('flag') + (ip.marked[i] ? 'Unmark' : 'Mark for review') + '</button><button class="btn ghost" data-clear>Clear answer</button>' + (i < n - 1 ? '<button class="btn" data-nextq>Next' + icon('right') + '</button>' : '<button class="btn" data-submit>Submit exam</button>') + '</div></div>' +
      '<aside class="card q-nav"><h4>Questions</h4><div class="q-grid">' + qs.map(function (x, k) { var cls = (k === i ? ' cur' : '') + (ip.ans[k] !== undefined ? ' ans' : '') + (ip.marked[k] ? ' mk' : ''); return '<button class="qn' + cls + '" data-go="' + k + '" aria-label="Question ' + (k + 1) + '">' + (k + 1) + '</button>'; }).join('') + '</div><div class="legend small"><span><i class="qn ans"></i>answered</span><span><i class="qn mk"></i>marked</span><span><i class="qn"></i>unanswered</span></div><button class="btn w100" data-submit>Submit exam</button><details class="tables-pop"><summary>Statistical tables</summary>' + tablesHTML() + '</details></aside></div>';
    view.innerHTML = h; math(view);
    var box = view.querySelector('#qbox');
    function grab() { var a = readAns(box, q); storeAns(q, i, a); }
    box.querySelectorAll('input[name=opt]').forEach(function (r) { r.addEventListener('change', grab); });
    var inp = box.querySelector('.ans-in'); if (inp) inp.addEventListener('input', grab);
    function goTo(k) { grab(); ip.cur = k; save(); drawExam(); window.scrollTo(0, 0); }
    var p = box.querySelector('[data-prev]'); if (p) p.onclick = function () { if (i > 0) goTo(i - 1); };
    var nx = box.querySelector('[data-nextq]'); if (nx) nx.onclick = function () { goTo(i + 1); };
    box.querySelector('[data-mark]').onclick = function () { grab(); if (ip.marked[i]) delete ip.marked[i]; else ip.marked[i] = 1; save(); drawExam(); };
    box.querySelector('[data-clear]').onclick = function () { delete ip.ans[i]; save(); drawExam(); };
    view.querySelectorAll('[data-go]').forEach(function (b) { b.onclick = function () { goTo(+b.getAttribute('data-go')); }; });
    view.querySelectorAll('[data-submit]').forEach(function (b) { b.onclick = function () { grab(); var un = n - Object.keys(ip.ans).length, mk = Object.keys(ip.marked).length; confirmBox('Submit the exam now?' + (un ? '<br><b>' + un + '</b> question(s) are unanswered.' : '') + (mk ? '<br><b>' + mk + '</b> question(s) are marked for review.' : ''), 'Submit exam', function () { submitExam(false); }); }; });
  }
  function submitExam(auto) {
    clearInterval(timerH);
    var ip = S.mockIP; if (!ip) return; var qs = EX && EX.ip === ip ? EX.qs : buildExam(ip.seed);
    var res = { version: ip.version, name: ip.name, date: Date.now(), total: qs.length, score: 0, used: Math.min(DURATION, Date.now() - ip.start), byCh: {}, byType: {}, auto: auto };
    var details = qs.map(function (q, i) { var a = ip.ans[i] === undefined ? null : ip.ans[i], ok = isCorrect(q, a); if (ok) res.score++; var c = q.topic.split('.')[0]; var bc = res.byCh[c] || (res.byCh[c] = { c: 0, t: 0 }); bc.t++; if (ok) bc.c++; var ty = qType(q), bt = res.byType[ty] || (res.byType[ty] = { c: 0, t: 0 }); bt.t++; if (ok) bt.c++; recordTopic(q.topic, ok, qCat(q)); return { q: q, a: a, ok: ok }; });
    res.pct = pct(res.score, res.total);
    var wt = {}; details.forEach(function (d) { if (!d.ok) wt[d.q.topic] = (wt[d.q.topic] || 0) + 1; }); res.weak = Object.keys(wt);
    S.mock.push(res); S.mockIP = null; save();
    EX = { result: res, details: details, wt: wt };
    if (location.hash !== '#/mock/result') location.hash = '#/mock/result'; else drawResult();
    if (auto) toast('Time is up — your exam was submitted automatically.');
  }
  function drawResult() {
    if (!EX || !EX.result) { location.hash = '#/mock'; return; }
    var r = EX.result, d = EX.details, wt = EX.wt;
    var chKeys = Object.keys(r.byCh).sort(function (a, b) { return STAT.chapter(a).num - STAT.chapter(b).num; });
    var weakCh = chKeys.filter(function (k) { return r.byCh[k].c / r.byCh[k].t < 0.6; });
    var h = '<header class="page-head slim"><div class="crumbs"><a href="#/mock">Mock Examination</a> / Results</div><h1>' + esc(r.name) + ' — Results</h1>' + (r.auto ? '<p class="bad">Submitted automatically when the timer reached zero.</p>' : '') + '</header>';
    var unanswered = d.filter(function (x) { return x.a === null; }).length;
    h += '<div class="result-hero card">' + ring(r.pct, 140, r.score + '/' + r.total) + '<div><h2>' + (r.pct >= 85 ? 'Outstanding — you are exam-ready.' : r.pct >= 70 ? 'Solid performance. Polish the weak topics below.' : r.pct >= 50 ? 'A pass-level performance. Follow the revision plan to improve.' : 'You need more preparation. Follow the revision plan below.') + '</h2><div class="kpis mini">' + kpi('check', 'Correct', r.score, 'marks') + kpi('x', 'Incorrect', r.total - r.score - unanswered, 'answered wrong') + kpi('flag', 'Unanswered', unanswered, 'questions') + kpi('clock', 'Time used', Math.round(r.used / 60000) + ' min', 'of 90') + '</div></div></div>';
    h += '<div class="grid-2"><section class="card"><h3>Performance by chapter</h3>' + Charts.bar({ w: 440, h: 300, labels: chKeys.map(function (k) { return chLabel(STAT.chapter(k)).replace('Ch ', ''); }), values: chKeys.map(function (k) { return pct(r.byCh[k].c, r.byCh[k].t); }), ymax: 110, xLabel: 'Chapter', yLabel: '% correct', valFmt: function (v) { return v + '%'; }, colors: chKeys.map(function (k) { var p = r.byCh[k].c / r.byCh[k].t; return p >= 0.7 ? 'var(--good)' : p >= 0.5 ? 'var(--c4)' : 'var(--bad)'; }) }) + '</section>' +
      '<section class="card"><h3>Performance by question type</h3>' + Object.keys(r.byType).map(function (t) { var b = r.byType[t]; return progRow(t, pct(b.c, b.t), b.c + '/' + b.t + ' (' + pct(b.c, b.t) + '%)'); }).join('') + '</section></div>';
    h += '<section class="card"><h3>' + icon('target') + 'Weak topics &amp; revision plan</h3>';
    if (!Object.keys(wt).length) h += '<p>No weak topics — every question was correct. Keep your skills sharp with a random mock exam.</p>';
    else {
      h += '<ol class="plan">';
      weakCh.forEach(function (k) { var c = STAT.chapter(k), tps = Object.keys(wt).filter(function (t) { return t.split('.')[0] === k; }); h += '<li><b>' + chLabel(c) + ' — ' + esc(c.title) + '</b> (' + pct(r.byCh[k].c, r.byCh[k].t) + '%): re-read ' + tps.map(topicLink).join(', ') + '; then take the <a href="#/quiz/' + k + '">chapter quiz</a> and do <a href="#/practice?ch=' + k + '">practice exercises</a>.</li>'; });
      var other = Object.keys(wt).filter(function (t) { return weakCh.indexOf(t.split('.')[0]) < 0; });
      if (other.length) h += '<li>Also review: ' + other.map(topicLink).join(', ') + '.</li>';
      var calc = r.byType['Numerical calculation']; if (calc && calc.c / calc.t < 0.6) h += '<li><b>Calculation accuracy ' + pct(calc.c, calc.t) + '%:</b> do 10 <a href="#/practice">generated calculation problems</a> per day; write every intermediate value and check rounding (z to 2 decimals, n − 1, df).</li>';
      h += '<li>Review the <a href="#/formulas">formula sheet</a> and difficult <a href="#/flashcards?mode=difficult">flashcards</a>, then take another mock exam in 2–3 days.</li></ol>';
    }
    h += '</section><section><h3 class="sec-title">Detailed solutions</h3><div class="sol-filter chips"><button class="chip on" data-sf="all">All (' + d.length + ')</button><button class="chip" data-sf="wrong">Incorrect / unanswered (' + (d.length - r.score) + ')</button></div><div class="sol-list">' + d.map(function (x, i) { return '<details class="card sol-item ' + (x.ok ? 'ok' : 'no') + '"' + (x.ok ? '' : ' open') + '><summary><span class="qn ' + (x.ok ? 'ans' : 'bad') + '">' + (i + 1) + '</span>' + icon(x.ok ? 'check' : 'x') + '<span class="sum-t">' + esc(topicName(x.q.topic)) + ' · ' + qType(x.q) + '</span></summary>' + renderQ(x.q, x.a, { locked: true, reveal: true }) + (x.q.t === 'num' || x.q.t === 'fill' ? '<p class="small">Your answer: <b>' + esc(x.a === null ? '(none)' : x.a) + '</b></p>' : '') + feedback(x.q, x.a) + '</details>'; }).join('') + '</div></section>';
    h += '<div class="row"><a class="btn" href="#/mock">Back to mock exams</a><a class="btn ghost" href="#/progress">My progress</a></div>';
    view.innerHTML = h; math(view); window.scrollTo(0, 0);
    view.querySelectorAll('[data-sf]').forEach(function (b) { b.onclick = function () { var w = b.getAttribute('data-sf') === 'wrong'; view.querySelectorAll('[data-sf]').forEach(function (x) { x.classList.toggle('on', x === b); }); view.querySelectorAll('.sol-item').forEach(function (s) { s.hidden = w && s.classList.contains('ok'); }); }; });
  }

  /* ---------------- Progress ---------------- */
  V.progress = function () {
    var done = Object.keys(S.completed).length;
    var h = '<header class="page-head"><h1>My Progress</h1><p>All progress is saved in this browser (localStorage) — no account needed.</p></header>';
    h += '<div class="result-hero card">' + ring(overall(), 140, 'overall') + '<div><h2>Overall learning completion</h2><p class="small muted">Weighted: chapters 35%, quiz best scores 15%, practice solved 15%, course work 15%, flashcards learned 10%, best mock 10%.</p><div class="kpis mini">' + kpi('book', 'Chapters', done + '/' + CH.length, 'completed') + kpi('file', 'Course work', cwTotals().d + '/' + cwTotals().t, 'parts done') + kpi('pencil', 'Practice', solvedExercises() + '/' + totalExercises(), 'exercises solved') + kpi('refresh', 'Generated', S.gen.c + '/' + S.gen.t, 'correct') + kpi('cards', 'Flashcards', learnedCards() + '/' + totalCards(), 'learned') + '</div></div></div>';
    h += '<section class="card"><h3>Chapter completion</h3><div class="ch-prog">' + CH.map(function (c) { var b = bestQuiz(c.id), st = chStatus(c.id); var ex = (c.exercises || []), sv = ex.filter(function (e) { return S.practice[e.id] && S.practice[e.id].correct; }).length; return '<div class="chp-row"><a href="#/chapter/' + c.id + '" class="chp-name"><span class="dot ' + st + '"></span>' + chLabel(c) + ' · ' + esc(c.short) + '</a><span class="pill ' + st + '">' + (st === 'done' ? 'Completed' : st === 'progress' ? 'In progress' : 'Not started') + '</span><span class="small">Quiz: ' + (b === null ? '—' : b + '%') + '</span><span class="small">Practice: ' + sv + '/' + ex.length + '</span></div>'; }).join('') + '</div></section>';
    var qb = CH.map(function (c) { return bestQuiz(c.id) || 0; });
    h += '<div class="grid-2"><section class="card"><h3>Best quiz score per chapter</h3>' + Charts.bar({ w: 440, h: 300, labels: CH.map(function (c) { return c.num === 0 ? 'Intro' : String(c.num); }), values: qb, ymax: 110, yLabel: '%', xLabel: 'Chapter', valFmt: function (v) { return v ? v + '%' : ''; } }) + '</section><section class="card"><h3>Mock exam scores</h3>' + (S.mock.length >= 2 ? Charts.line({ xs: S.mock.map(function (m, i) { return i + 1; }), ys: S.mock.map(function (m) { return m.pct; }), ymin: 0, ymax: 100, xLabel: 'Attempt', yLabel: '%', xTicks: S.mock.map(function (m, i) { return i + 1; }) }) : S.mock.length ? '<p>One attempt: <b>' + S.mock[0].pct + '%</b> (' + esc(S.mock[0].name) + '). Take another to see your trend.</p>' : '<p class="muted">No mock exams yet. <a href="#/mock">Take one</a> when you have studied most chapters.</p>') + '</section></div>';
    var tp = Object.keys(S.topic).filter(function (k) { return STAT.topics[k]; }).map(function (k) { return { id: k, c: S.topic[k].c, t: S.topic[k].t }; }).sort(function (a, b) { return a.c / a.t - b.c / b.t; });
    h += '<section class="card"><h3>Topic accuracy (weakest first)</h3>' + (tp.length ? '<div class="topic-list">' + tp.map(function (x) { var p = pct(x.c, x.t); return '<div class="topic-row"><div>' + topicLink(x.id) + '</div><div class="tr-bar">' + bar(p, p >= 70 ? 'good' : p >= 50 ? 'mid' : 'low') + '</div><span class="small">' + x.c + '/' + x.t + ' · ' + p + '%</span></div>'; }).join('') + '</div>' : '<p class="muted">Answer quiz, practice or mock questions to see topic-level statistics.</p>') + '</section>';
    var cs = S.cat; h += '<section class="card"><h3>Question-type performance</h3>' + progRow('Numerical calculations', cs.calc ? pct(cs.calc.c, cs.calc.t) : 0, cs.calc ? cs.calc.c + '/' + cs.calc.t + ' (' + pct(cs.calc.c, cs.calc.t) + '%)' : '—') + progRow('Conceptual questions', cs.concept ? pct(cs.concept.c, cs.concept.t) : 0, cs.concept ? cs.concept.c + '/' + cs.concept.t + ' (' + pct(cs.concept.c, cs.concept.t) + '%)' : '—') + '</section>';
    h += '<section class="card"><h3>' + icon('target') + 'Personalized revision recommendations</h3><ul class="recs">' + recommendations().map(function (r) { return '<li class="rec-' + r.k + '">' + r.html + '</li>'; }).join('') + '</ul></section>';
    h += '<section class="card danger"><h3>Reset progress</h3><p class="small">Deletes all completions, quiz/mock history, practice and flashcard status stored in this browser.</p><button class="btn ghost" data-reset>Reset all progress</button></section>';
    view.innerHTML = h; math(view);
    view.querySelector('[data-reset]').onclick = function () { confirmBox('Delete <b>all</b> saved progress? This cannot be undone.', 'Delete progress', function () { S = blank(); save(); toast('Progress reset'); route(); }); };
    return null;
  };

  /* ---------------- Course work (lecturer's quizzes, assignments, practice sheet) ---------------- */
  var KIND = { quiz: 'Unit quiz', assignment: 'Assignment', practice: 'Practice sheet', extra: 'Extra exam-style' };
  function partDone(p) { var s = S.course[p.key]; return !!s && (s.s === 'ok' || s.s === 'self-ok'); }
  function setStats(set) { var t = 0, d = 0, tr = 0; set.questions.forEach(function (q) { q.parts.forEach(function (p) { t++; if (partDone(p)) d++; if (S.course[p.key] && S.course[p.key].s) tr++; }); }); return { t: t, d: d, tr: tr }; }
  function cwTotals() { var t = 0, d = 0; COURSE.sets.forEach(function (s) { var st = setStats(s); t += st.t; d += st.d; }); return { t: t, d: d }; }
  function fieldOk(v, f) { if (v === undefined || v === null || String(v).trim() === '') return false; v = String(v).replace(/−/g, '-'); var x = M.parseNum(v); if (M.close(x, f.a, f.tol)) return true; return /%\s*$/.test(v) && M.close(x * 100, f.a, f.tol); }
  function partLabel(p) { return /^[a-z]$/.test(p.id) ? '(' + p.id + ')' : '(' + p.id + ')'; }
  function ctxHTML(q) {
    var h = q.ctx ? '<div class="cw-ctx">' + q.ctx + '</div>' : '';
    if (q.ctxTable) h += Charts.table(q.ctxTable[0], q.ctxTable[1], { cls: 'compact' });
    if (q.ctxAfter) h += '<p class="cw-ctx">' + q.ctxAfter + '</p>';
    return h;
  }
  function solHTML(p) {
    var h = '';
    if (p.sol) h += '<h5>Step-by-step solution</h5><ol class="steps">' + p.sol.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>';
    if (p.type === 'written' || p.type === 'mcq') h += '<h5>' + (p.type === 'written' ? 'Model answer' : 'Answer and explanation') + '</h5><div class="cw-model">' + p.ans + '</div>';
    if (p.chart) { try { h += '<div class="figure">' + p.chart() + '</div>'; } catch (e) { } }
    if (p.type === 'num') h += '<p class="answer">' + icon('check') + '<span>Answer: <b>' + p.ans + '</b></span></p>';
    return h;
  }
  /* mode: 'study' (check + solutions), 'exam' (inputs only), 'review' (read-only + marks) */
  function partHTML(p, mode, saved) {
    saved = saved || {};
    var lock = mode === 'review' ? ' disabled' : '', h = '<div class="cw-part" data-key="' + p.key + '"><div class="cw-q"><span class="cw-lbl">' + partLabel(p) + '</span><div>' + p.q + '</div></div>';
    if (p.type === 'num') h += '<div class="cw-fields">' + p.fields.map(function (f, i) { var v = saved.v ? saved.v[i] : '', cls = mode === 'review' ? (fieldOk(v, f) ? ' ok' : ' bad') : ''; return '<label class="cw-field"><span>' + esc(f.l) + '</span><input type="text" inputmode="decimal" autocomplete="off" class="ans-in' + cls + '" data-f="' + i + '" value="' + esc(v === undefined || v === null ? '' : v) + '"' + lock + '>' + (mode === 'review' && !fieldOk(v, f) ? '<small>correct: ' + f.a + '</small>' : '') + '</label>'; }).join('') + '</div>';
    else if (p.type === 'mcq') h += '<div class="opts cw-opts">' + p.o.map(function (o, i) { var cls = mode === 'review' ? (i === p.a ? ' right' : saved.c === i ? ' wrong' : '') : ''; return '<label class="opt' + cls + '"><input type="radio" name="o-' + p.key + '" value="' + i + '"' + (saved.c === i ? ' checked' : '') + lock + '><span class="opt-l">' + String.fromCharCode(65 + i) + '</span><span>' + o + '</span></label>'; }).join('') + '</div>';
    else h += '<textarea class="cw-notes" rows="3" placeholder="' + (mode === 'exam' ? 'Optional: key points of your written answer (your full working goes on paper)' : 'Write your answer here first, then compare with the model answer') + '"' + lock + '>' + esc(saved.n || '') + '</textarea>';
    if (mode === 'study') {
      h += '<div class="row cw-btns">' + (p.type === 'written' ? '<button class="btn sm" data-model>Show model answer</button>' : '<button class="btn sm" data-check>Check</button><button class="btn sm ghost" data-show>Show solution</button>') + '<span class="cw-status"></span></div><div class="fb-slot"></div>';
      h += '<div class="sol" hidden>' + solHTML(p) + (p.type === 'written' ? '<div class="self-mark"><span>How did you do?</span><button class="btn sm ok" data-self="ok">' + icon('check') + 'I had it right</button><button class="btn sm ghost" data-self="bad">' + icon('x') + 'I missed something</button></div>' : '') + '</div>';
    }
    if (mode === 'review') h += '<details class="sol-d"' + (p.type === 'written' ? ' open' : '') + '><summary>Solution</summary><div class="sol">' + solHTML(p) + '</div></details>';
    return h + '</div>';
  }
  function statusPill(p) { var s = S.course[p.key]; if (!s || !s.s) return ''; return s.s === 'ok' ? '<span class="pill done">' + icon('check') + 'Correct</span>' : s.s === 'self-ok' ? '<span class="pill done">' + icon('check') + 'Self-marked correct</span>' : s.s === 'self-bad' ? '<span class="pill warn">Review again</span>' : '<span class="pill warn">Not yet correct</span>'; }
  function readPart(el, p) {
    if (p.type === 'num') return { v: Array.prototype.map.call(el.querySelectorAll('.cw-fields input'), function (i) { return i.value.trim(); }) };
    if (p.type === 'mcq') { var c = el.querySelector('input[type=radio]:checked'); return { c: c ? +c.value : null }; }
    return { n: el.querySelector('.cw-notes').value };
  }
  function gradePart(p, a) {
    if (p.type === 'num') return p.fields.every(function (f, i) { return fieldOk(a.v && a.v[i], f); });
    if (p.type === 'mcq') return a.c === p.a;
    return null;
  }
  function findPart(key) { var out = null; COURSE.all.forEach(function (q) { q.parts.forEach(function (p) { if (p.key === key) out = { q: q, p: p }; }); }); return out; }
  function bindStudyPart(el) {
    var fp = findPart(el.getAttribute('data-key')), p = fp.p, st = el.querySelector('.cw-status'), sol = el.querySelector('.sol');
    function remember() { var a = readPart(el, p), s = S.course[p.key] || (S.course[p.key] = {}); if (a.v) s.v = a.v; if (a.c !== undefined) s.c = a.c; if (a.n !== undefined) s.n = a.n; save(); }
    st.innerHTML = statusPill(p);
    el.querySelectorAll('input,textarea').forEach(function (i) { i.addEventListener('change', remember); if (i.tagName === 'TEXTAREA') i.addEventListener('input', remember); if (i.classList.contains('ans-in')) i.addEventListener('keydown', function (e) { if (e.key === 'Enter') check(); }); });
    function check() {
      var a = readPart(el, p);
      if ((p.type === 'num' && a.v.every(function (x) { return x === ''; })) || (p.type === 'mcq' && a.c === null)) { toast('Enter an answer first.'); return; }
      var ok = gradePart(p, a), s = S.course[p.key] || (S.course[p.key] = {});
      if (p.type === 'num') el.querySelectorAll('.cw-fields input').forEach(function (inp, i) { inp.classList.toggle('ok', fieldOk(a.v[i], p.fields[i])); inp.classList.toggle('bad', !fieldOk(a.v[i], p.fields[i])); });
      if (p.type === 'mcq') el.querySelectorAll('.opt').forEach(function (o, i) { o.classList.toggle('right', ok && i === p.a); o.classList.toggle('wrong', !ok && i === a.c); });
      if (s.s !== 'ok') { s.s = ok ? 'ok' : 'bad'; s.tries = (s.tries || 0) + 1; recordTopic(p.topic, ok, p.type === 'num' ? 'calc' : 'concept'); }
      if (a.v) s.v = a.v; if (a.c !== undefined) s.c = a.c; save();
      el.querySelector('.fb-slot').innerHTML = '<div class="fb ' + (ok ? 'ok' : 'no') + '"><div class="fb-h">' + icon(ok ? 'check' : 'x') + (ok ? 'Correct!' : p.type === 'num' ? 'Not all values are correct yet — fields marked red need another look. Try again or open the solution.' : 'Not this one. Open the solution for the reasoning.') + '</div></div>';
      st.innerHTML = statusPill(p); if (ok) { sol.hidden = false; math(sol); } refreshHead();
    }
    var b = el.querySelector('[data-check]'); if (b) b.onclick = check;
    var sh = el.querySelector('[data-show]'); if (sh) sh.onclick = function () { sol.hidden = !sol.hidden; if (!sol.hidden) math(sol); };
    var md = el.querySelector('[data-model]'); if (md) md.onclick = function () { remember(); sol.hidden = false; math(sol); };
    el.querySelectorAll('[data-self]').forEach(function (x) { x.onclick = function () { var s = S.course[p.key] || (S.course[p.key] = {}), ok = x.getAttribute('data-self') === 'ok'; if (!s.s || s.s.indexOf('self') === 0) { if (!s.s) recordTopic(p.topic, ok, 'concept'); s.s = ok ? 'self-ok' : 'self-bad'; } save(); st.innerHTML = statusPill(p); refreshHead(); toast(ok ? 'Marked as correct' : 'Marked for review — re-read the model answer'); }; });
  }
  var CWSET = null;
  function refreshHead() { if (!CWSET) return; var st = setStats(CWSET), el = view.querySelector('.cw-progress'); if (el) el.innerHTML = progRow('Parts completed', pct(st.d, st.t), st.d + '/' + st.t); }
  V.coursework = function () {
    var tot = cwTotals();
    var h = '<header class="page-head"><h1>Course Work</h1><p>Your lecturer’s actual unit quizzes, assignments and practice sheet, with every question answerable here. Numerical parts are checked automatically; for written parts you compare with a model answer and mark yourself. Every part has a full step-by-step solution.</p></header>';
    h += examCard(true);
    h += '<section class="card"><h3>' + icon('chart') + 'Course work progress</h3>' + progRow('All parts completed', pct(tot.d, tot.t), tot.d + '/' + tot.t) + '</section>';
    ['quiz', 'assignment', 'practice', 'extra'].forEach(function (k) {
      var list = COURSE.sets.filter(function (s) { return s.kind === k; }); if (!list.length) return;
      h += '<h2 class="sec-title">' + (k === 'quiz' ? 'Unit quizzes' : k === 'assignment' ? 'Assignments' : k === 'practice' ? 'Practice sheet' : 'Extra exam-style questions') + '</h2><div class="cw-grid">' + list.map(function (s) {
        var st = setStats(s), p = pct(st.d, st.t);
        return '<a class="card cw-card" href="#/coursework/' + s.id + '"><div class="ex-top"><span class="pill' + (p === 100 ? ' done' : st.tr ? ' progress' : '') + '">' + KIND[s.kind] + '</span>' + s.chapters.map(function (c) { var ch = STAT.chapter(c); return ch ? '<span class="ch-tag">' + chLabel(ch) + '</span>' : ''; }).join('') + '</div><h3>' + esc(s.title) + '</h3><p class="small muted">' + esc(s.intro) + '</p><p class="small muted">' + s.questions.length + ' question' + (s.questions.length > 1 ? 's' : '') + ' · ' + st.t + ' parts' + (s.due ? ' · due ' + esc(s.due) : '') + '</p>' + bar(p) + '<span class="small">' + st.d + '/' + st.t + ' parts done</span></a>';
      }).join('') + '</div>';
    });
    return h;
  };
  V.cwset = function (id) {
    var s = COURSE.byId[id]; if (!s) return notFound(); CWSET = s;
    var h = '<header class="page-head slim"><div class="crumbs"><a href="#/coursework">Course Work</a> / ' + esc(KIND[s.kind]) + '</div><h1>' + esc(s.title) + '</h1><p class="muted small">Source: ' + esc(s.file) + (s.data ? ' · data: ' + esc(s.data) : '') + (s.due ? ' · due ' + esc(s.due) : '') + '</p><p>' + esc(s.intro) + '</p><div class="row">' + s.chapters.map(function (c) { var ch = STAT.chapter(c); return ch ? '<a class="btn sm ghost" href="#/chapter/' + ch.id + '">' + icon('book') + 'Review ' + chLabel(ch) + '</a>' : ''; }).join('') + '</div><div class="cw-progress"></div></header>';
    h += s.questions.map(function (q) { return '<section class="card cw-qcard" id="' + q.id + '"><h3>' + esc(q.title) + '</h3>' + ctxHTML(q) + q.parts.map(function (p) { return partHTML(p, 'study', S.course[p.key]); }).join('') + '</section>'; }).join('');
    var i = COURSE.sets.indexOf(s), prev = COURSE.sets[i - 1], next = COURSE.sets[i + 1];
    h += '<div class="pager">' + (prev ? '<a class="btn ghost" href="#/coursework/' + prev.id + '">' + icon('left') + esc(prev.title) + '</a>' : '<span></span>') + (next ? '<a class="btn ghost" href="#/coursework/' + next.id + '">' + esc(next.title) + icon('right') + '</a>' : '') + '</div>';
    view.innerHTML = h; refreshHead(); math(view);
    view.querySelectorAll('.cw-part').forEach(bindStudyPart);
    return null;
  };
  function examCard(compact) {
    var E = COURSE.exam;
    return '<section class="card exam-card"><h3>' + icon('alert') + 'Final exam — official rules</h3><p class="small muted">From “' + esc(E.source) + '”.</p><div class="rule-grid">' + E.rules.map(function (r) { return '<div><b>' + esc(r[0]) + '</b><span>' + esc(r[1]) + '</span></div>'; }).join('') + '</div>' + (compact ? '' : '<h4>How to prepare for this format</h4><ul>' + E.tips.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>') + '<div class="row"><a class="btn sm" href="#/paper">' + icon('file') + '2-hour written practice paper</a><a class="btn sm ghost" href="#/coursework">' + icon('pencil') + 'Quizzes &amp; assignments</a></div></section>';
  }

  /* ---------------- Written practice papers (2 hours) ---------------- */
  var PAPERS = [{ id: 'P1', seed: 7101, name: 'Written Paper 1' }, { id: 'P2', seed: 7202, name: 'Written Paper 2' }, { id: 'P3', seed: 7303, name: 'Written Paper 3' }];
  var PDUR = 120 * 60 * 1000, paperH = null;
  function paperQs(seed) { return COURSE.buildPaper(seed); }
  function paperParts(qs) { return [].concat.apply([], qs.map(function (q) { return q.parts; })); }
  V.paper = function () {
    if (S.paperIP) { drawPaper(); return null; }
    var h = '<header class="page-head"><div class="crumbs"><a href="#/mock">Mock Examination</a> / Written papers</div><h1>Written Practice Papers</h1><p>Rehearse the real exam: <b>2 hours</b>, closed book, simple calculator, <b>full written steps</b>. Each paper has 8 long multi-part questions (data, descriptive statistics, probability, distributions, sampling and confidence intervals, regression), taken from your lecturer’s quizzes and assignments plus extra regression questions.</p></header>';
    h += '<div class="grid-2"><section class="card"><h3>' + icon('clock') + 'How it works</h3><ol class="steps"><li>Put your phone away. Use paper, a black pen and a simple calculator.</li><li>Write full working for every part on paper, as in the exam. Type your <b>final numbers</b> in the boxes so they can be marked automatically.</li><li>The timer runs for 2 hours and the paper is submitted automatically when it ends. Your answers are saved if you close the page.</li><li>After submitting, compare your written parts with the model answers and mark them yourself.</li></ol><p class="small muted">Practice format: the exam notice gives the rules, but not the number of questions or the marks, so this paper is not an official sample.</p></section>';
    h += '<section class="card"><h3>Choose a paper</h3><div class="ver-list">' + PAPERS.map(function (v) { var att = S.papers.filter(function (m) { return m.version === v.id; }); return '<div class="ver"><div><b>' + v.name + '</b><span class="muted small">' + (att.length ? 'Last: ' + att[att.length - 1].pct + '% · ' + att.length + ' attempt(s)' : 'Not attempted') + '</span></div><button class="btn sm" data-pstart="' + v.id + '">Start</button></div>'; }).join('') + '<div class="ver"><div><b>Random paper</b><span class="muted small">A new selection of questions every time</span></div><button class="btn sm ghost" data-pstart="R">Generate</button></div></div></section></div>';
    if (S.papers.length) h += '<section class="card"><h3>Previous papers</h3>' + Charts.table(['Date', 'Paper', 'Auto-marked', 'Self-marked', 'Total', 'Review'], S.papers.map(function (m, i) { return [fmtDate(m.date), esc(m.name), m.auto.c + '/' + m.auto.t, m.self.c + '/' + m.self.t, m.pct + '%', '<a href="#/paper/result/' + i + '">Open</a>']; }).reverse()) + '</section>';
    view.innerHTML = h;
    view.querySelectorAll('[data-pstart]').forEach(function (b) { b.onclick = function () { var id = b.getAttribute('data-pstart'); var v = PAPERS.filter(function (x) { return x.id === id; })[0] || { id: 'R', seed: Math.floor(Math.random() * 1e9), name: 'Random paper' }; confirmBox('Start <b>' + v.name + '</b>? The <b>2-hour</b> timer starts immediately. Have paper, pen and a simple calculator ready.', 'Start paper', function () { S.paperIP = { version: v.id, seed: v.seed, name: v.name, start: Date.now(), end: Date.now() + PDUR, ans: {} }; save(); drawPaper(); }); }; });
    return null;
  };
  function drawPaper() {
    var ip = S.paperIP; if (!ip) return;
    if (Date.now() >= ip.end) { submitPaper(true); return; }
    var qs = paperQs(ip.seed), n = paperParts(qs).length;
    var h = '<div class="exam-bar"><div><b>' + esc(ip.name) + '</b><span class="muted small"> · 2-hour written paper · practice format</span></div><div class="exam-prog" id="pProg"></div><div class="timer" id="pTimer">' + fmtLeftH(ip.end - Date.now()) + '</div></div>';
    h += '<section class="card paper-instr"><b>Instructions.</b> Answer all questions. Show full working on paper; marks are given for steps as well as results. Enter final numerical answers in the boxes (4 decimals for probabilities). Tables: <a href="#/formulas?tab=tables" target="_blank" rel="noopener">z and t tables</a> (opens a new tab).</section>';
    h += qs.map(function (q, k) { return '<section class="card cw-qcard"><h3>Question ' + (k + 1) + '. ' + esc(q.title.replace(/^[^.]*\.\s*/, '')) + '</h3>' + ctxHTML(q) + q.parts.map(function (p) { return partHTML(p, 'exam', ip.ans[p.key]); }).join('') + '</section>'; }).join('');
    h += '<div class="row end"><button class="btn" data-psubmit>' + icon('check') + 'Submit paper</button></div>';
    view.innerHTML = h; math(view);
    function prog() { var a = Object.keys(ip.ans).filter(function (k) { var x = ip.ans[k]; return (x.v && x.v.some(function (y) { return y !== ''; })) || (x.c !== undefined && x.c !== null) || (x.n && x.n.trim()); }).length; var el = document.getElementById('pProg'); if (el) el.innerHTML = a + '/' + n + ' parts answered' + bar(a / n * 100); }
    prog();
    view.querySelectorAll('.cw-part').forEach(function (el) {
      var p = findPart(el.getAttribute('data-key')).p;
      function store() { ip.ans[p.key] = readPart(el, p); save(); prog(); }
      el.querySelectorAll('input,textarea').forEach(function (i) { i.addEventListener('input', store); i.addEventListener('change', store); });
    });
    view.querySelector('[data-psubmit]').onclick = function () { var left = n - Object.keys(ip.ans).length; confirmBox('Submit your paper now?' + (left > 0 ? ' Some parts have no entry yet.' : '') + ' You cannot change answers afterwards.', 'Submit', function () { submitPaper(false); }); };
    clearInterval(paperH); paperH = setInterval(function () { if (!S.paperIP) { clearInterval(paperH); return; } var left = S.paperIP.end - Date.now(), t = document.getElementById('pTimer'); if (t) { t.textContent = fmtLeftH(left); t.classList.toggle('low', left < 10 * 60000); } if (left <= 0) { clearInterval(paperH); submitPaper(true); } }, 1000);
  }
  function fmtLeftH(ms) { ms = Math.max(0, ms); var s = Math.floor(ms / 1000), hh = Math.floor(s / 3600), mm = Math.floor(s % 3600 / 60); return hh + ':' + String(mm).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
  function submitPaper(auto) {
    var ip = S.paperIP; if (!ip) return; clearInterval(paperH);
    var r = { version: ip.version, name: ip.name, seed: ip.seed, date: Date.now(), used: Math.min(PDUR, Date.now() - ip.start), ans: ip.ans, selfMarks: {}, autoSubmit: auto };
    var qs = paperQs(ip.seed); paperParts(qs).forEach(function (p) { if (p.type !== 'written') recordTopic(p.topic, gradePart(p, ip.ans[p.key] || {}), p.type === 'num' ? 'calc' : 'concept'); });
    computePaper(r); S.papers.push(r); S.paperIP = null; save();
    location.hash = '#/paper/result/' + (S.papers.length - 1);
  }
  function computePaper(r) {
    var qs = paperQs(r.seed), auto = { c: 0, t: 0 }, self = { c: 0, t: 0 };
    paperParts(qs).forEach(function (p) { if (p.type === 'written') { self.t++; if (r.selfMarks[p.key] === 'ok') self.c++; } else { auto.t++; if (gradePart(p, r.ans[p.key] || {})) auto.c++; } });
    r.auto = auto; r.self = self; r.pct = pct(auto.c + self.c, auto.t + self.t);
  }
  V.paperResult = function (idx) {
    var r = S.papers[+idx]; if (!r) return notFound();
    var qs = paperQs(r.seed);
    var h = '<header class="page-head slim"><div class="crumbs"><a href="#/mock">Mock Examination</a> / <a href="#/paper">Written papers</a> / Results</div><h1>' + esc(r.name) + ' — Results</h1>' + (r.autoSubmit ? '<p class="bad">Submitted automatically when the 2 hours ran out.</p>' : '') + '<p class="muted small">' + fmtDate(r.date) + ' · time used ' + Math.round(r.used / 60000) + ' min</p></header>';
    h += '<div class="result-hero card"><div class="p-ring"></div><div><h2>Score so far</h2><p class="small">Numerical and multiple-choice parts are marked automatically. Mark each written part yourself: open its model answer below and click ✓ or ✗. Be strict: in the exam, missing steps lose marks.</p><div class="kpis mini" id="pK"></div></div></div>';
    var byG = {};
    qs.forEach(function (q, k) {
      h += '<section class="card cw-qcard"><h3>Question ' + (k + 1) + '. ' + esc(q.title.replace(/^[^.]*\.\s*/, '')) + ' <span class="muted small">(' + esc(COURSE.byId[q.set].title) + ')</span></h3>' + ctxHTML(q) + q.parts.map(function (p) { var hp = partHTML(p, 'review', r.ans[p.key]); if (p.type === 'written') hp = hp.replace('</details></div>', '</details><div class="self-mark"><span>Your mark:</span><button class="btn sm' + (r.selfMarks[p.key] === 'ok' ? '' : ' ghost') + '" data-pm="ok" data-k="' + p.key + '">' + icon('check') + 'Correct</button><button class="btn sm' + (r.selfMarks[p.key] === 'bad' ? '' : ' ghost') + '" data-pm="bad" data-k="' + p.key + '">' + icon('x') + 'Not correct</button></div></div>'); return hp; }).join('') + '</section>';
    });
    h += '<section class="card"><h3>' + icon('target') + 'Revision plan</h3><div class="p-plan"></div></section><div class="row"><a class="btn" href="#/paper">Back to written papers</a><a class="btn ghost" href="#/coursework">Course work</a></div>';
    view.innerHTML = h; math(view);
    function update() {
      computePaper(r); save();
      view.querySelector('.p-ring').innerHTML = ring(r.pct, 130, (r.auto.c + r.self.c) + '/' + (r.auto.t + r.self.t));
      view.querySelector('#pK').innerHTML = kpi('check', 'Auto-marked', r.auto.c + '/' + r.auto.t, 'numerical & choice parts') + kpi('pencil', 'Self-marked', r.self.c + '/' + r.self.t, Object.keys(r.selfMarks).length + ' of ' + r.self.t + ' marked') + kpi('target', 'Score', r.pct + '%', 'all parts');
      var wt = {}; paperParts(qs).forEach(function (p) { var bad = p.type === 'written' ? r.selfMarks[p.key] === 'bad' : !gradePart(p, r.ans[p.key] || {}); if (bad) wt[p.topic] = (wt[p.topic] || 0) + 1; });
      var keys = Object.keys(wt).sort(function (a, b) { return wt[b] - wt[a]; });
      view.querySelector('.p-plan').innerHTML = keys.length ? '<ul class="recs">' + keys.map(function (k) { var t = STAT.topics[k]; return '<li class="rec-weak"><b>' + wt[k] + ' part(s) lost:</b> ' + topicLink(k) + (t ? ' — <a href="#/practice?ch=' + t.chapter + '&topic=' + k + '">practise</a>' : '') + '</li>'; }).join('') + '</ul>' : '<p>No weak topics so far. Mark the written parts to complete the picture, then try another paper.</p>';
    }
    update();
    view.querySelectorAll('[data-pm]').forEach(function (b) { b.onclick = function () { var k = b.getAttribute('data-k'), v = b.getAttribute('data-pm'); var fp = findPart(k); if (!r.selfMarks[k] && fp) recordTopic(fp.p.topic, v === 'ok', 'concept'); r.selfMarks[k] = v; var box = b.parentNode; box.querySelectorAll('[data-pm]').forEach(function (x) { x.classList.toggle('ghost', x !== b); }); update(); }; });
    return null;
  };
  function notFound() { return '<div class="card"><h2>Page not found</h2><p><a href="#/">Go to the dashboard</a></p></div>'; }

  /* ---------------- Router ---------------- */
  function parse() {
    var hsh = location.hash.replace(/^#\/?/, ''), qi = hsh.indexOf('?'), path = qi >= 0 ? hsh.slice(0, qi) : hsh, qs = qi >= 0 ? hsh.slice(qi + 1) : '', params = {};
    qs.split('&').forEach(function (p) { if (!p) return; var kv = p.split('='); params[decodeURIComponent(kv[0])] = decodeURIComponent(kv[1] || ''); });
    return { parts: path.split('/').filter(Boolean), params: params };
  }
  function route() {
    var r = parse(), p = r.parts, name = p[0] || 'dashboard', out;
    window.onscroll = null; openMenu(false);
    if (name !== 'mock') clearInterval(timerH); if (name !== 'paper') clearInterval(paperH); if (name !== 'coursework') CWSET = null;
    if (name === 'chapter') { setActive('chapters'); out = V.chapter(p[1], p[2]); }
    else if (name === 'quiz') { setActive('quizzes'); out = V.quiz(p[1]); }
    else if (name === 'mock' && p[1] === 'result') { setActive('mock'); drawResult(); out = null; }
    else if (name === 'coursework' && p[1]) { setActive('coursework'); out = V.cwset(p[1]); }
    else if (name === 'paper') { setActive('mock'); out = p[1] === 'result' ? V.paperResult(p[2]) : V.paper(); }
    else if (V[name]) { setActive(name); out = V[name](r.params); }
    else { setActive(''); out = notFound(); }
    if (typeof out === 'string') { view.innerHTML = out; math(view); }
    if (!(name === 'chapter' && p[2])) window.scrollTo(0, 0);
    document.title = (document.getElementById('topTitle').textContent || 'StatPrep') + ' · StatPrep';
  }
  window.addEventListener('hashchange', route);
  buildNav(); route();
  window.addEventListener('load', function () { math(view); });
})();
