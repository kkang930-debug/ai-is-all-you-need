/* js/ui.js — 화면 렌더링(HTML 생성). 데이터는 data/*.js, 상태는 storage/progress 에서만 읽는다. */
(function (A) {
  'use strict';

  var P = A.progress;
  var R = A.router;
  var UI = {};

  var STATUS_LABEL = { done: '완료', 'in-progress': '학습 중', todo: '시작 전', draft: '작성 예정' };
  var CIRCLED = ['①', '②', '③', '④'];

  /* ───────── helpers ───────── */
  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  UI.esc = esc;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  UI.$ = $; UI.$all = $all;

  function badge(status) { return '<span class="badge badge-' + status + '">' + STATUS_LABEL[status] + '</span>'; }

  function bar(percent) {
    return '<div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + percent + '"><span style="width:' + percent + '%"></span></div>';
  }

  function fmtDate(iso) {
    if (!iso) return '-';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '-';
    return d.toLocaleString('ko-KR', { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  UI.toast = function (msg) {
    var old = $('.toast'); if (old) old.remove();
    var t = document.createElement('div');
    t.className = 'toast'; t.setAttribute('role', 'status'); t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 2200);
  };

  function moduleCtaHref(moduleId) {
    var first = P.firstPage(moduleId);
    return R.href('learn', moduleId, first);
  }

  function moduleCta(m) {
    var st = P.status(m.id);
    if (st === 'draft') return { label: '개요 보기', cls: 'btn-secondary' };
    if (st === 'done') return { label: '다시 보기', cls: 'btn-secondary' };
    if (st === 'in-progress') return { label: '이어하기', cls: 'btn-primary' };
    return { label: '학습 시작', cls: 'btn-primary' };
  }

  /* ───────── header ───────── */
  UI.updateHeader = function (route) {
    var o = P.overall();
    var hp = $('#header-progress');
    if (hp) hp.innerHTML = '<span>진행률 ' + o.percent + '%</span><div class="bar" style="width:90px"><span style="width:' + o.percent + '%"></span></div>';
    var map = { dashboard: 'dashboard', courses: 'courses', learn: 'courses', results: 'results', resources: 'resources' };
    $all('.nav-link').forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('data-nav') === map[route.name]);
    });
  };

  /* ───────── dashboard ───────── */
  UI.dashboard = function () {
    var o = P.overall();
    var resume = P.resume();
    var rm = A.findModule(resume.moduleId);
    var s = A.storage.get();
    var resumeLabel = resume.started ? '이어하기 · ' + rm.module.title : '학습 시작하기';
    var html = '';
    if (!A.storage.isPersistent()) {
      html += '<div class="notice">이 브라우저에서는 학습 기록을 저장할 수 없어 새로고침하면 진행 상황이 사라집니다. (사생활 보호 모드 등)</div>';
    }
    html += '<section class="hero"><div class="hero-in"><div>' +
      '<p class="hero-club">AI를 제대로 쓰고 싶은 사람들을 위한 안내서</p>' +
      '<h1>AI Is All You Need</h1>' +
      '<p class="slogan">AI를 이해하고, 업무에 써먹어 보자!</p>' +
      '<p class="intro">AI가 처음이어도 괜찮습니다. AI가 무엇인지 알아보고, Claude를 직접 써 보고, 내 일에 적용하는 데까지 차근차근 배워 봅시다.</p>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="' + R.href('learn', resume.moduleId, resume.pageId) + '">' + esc(resumeLabel) + '</a>' +
      (resume.started ? '<a class="btn btn-secondary" href="' + R.href('learn', A.allModules()[0].module.id, P.firstPage(A.allModules()[0].module.id)) + '">처음부터 시작하기</a>' : '') +
      '<a class="btn btn-secondary" href="' + R.href('courses') + '">전체 과정 보기</a></div></div>' +
      '<div class="hq" aria-hidden="true">' +
        '<div class="hq-card hq-bad"><span class="hq-label">대충 물으면</span><p>요약해 줘</p></div>' +
        '<div class="hq-card hq-good"><span class="hq-label">제대로 물으면</span><p>회의 메모를 3줄로 요약해 줘.<br>- 결정된 것부터<br>- 담당자와 마감일 표시<br>- 모르는 건 [확인 필요]<span class="caret"></span></p></div>' +
      '</div></div>' +
      '<div class="hero-status"><span class="hero-progress">전체 진행률: 필수 모듈 ' + o.done + ' / ' + o.total + ' 완료 (' + o.percent + '%)</span>' + bar(o.percent) +
      (s.prevVisit ? '<span class="hero-note">마지막 접속: ' + esc(fmtDate(s.prevVisit)) + '</span>' : '') + '</div></section>';

    html += '<section class="section"><h2>이렇게 공부해요</h2><ol class="how">' +
      [['읽기', '짧은 설명을 한 쪽씩 읽습니다.'], ['해보기', '눌러 보고 써 보며 익힙니다.'], ['퀴즈', '틀려도 해설을 보고 다시 풀면 됩니다.']]
        .map(function (x) { return '<li><strong>' + x[0] + '</strong><span>' + x[1] + '</span></li>'; }).join('') + '</ol></section>';

    html += '<section class="section"><div class="section-head"><div><h2>교육 과정</h2><p>필수 과정을 순서대로 학습하는 것을 추천합니다. 선택 과정은 전체 진행률에 포함되지 않습니다.</p></div></div><div class="grid course-grid">';
    A.courses.forEach(function (c) {
      var cp = P.course(c.id);
      html += '<a class="card card-link" href="' + R.href('courses') + '#' + c.id + '">' +
        '<div class="course-no">COURSE ' + c.no + '</div><h3 style="margin:4px 0">' + esc(c.title) + '</h3>' +
        '<p class="muted course-sub">' + esc(c.subtitle) + '</p>' +
        '<div style="margin:12px 0 8px">' + badge(cp.status) + ' <span class="muted"> · 모듈 ' + c.modules.length + '개 · 약 ' + P.totalMinutes(c.id) + '분</span></div>' +
        '<div class="progress-row">' + bar(cp.percent) + '<span class="pct">' + cp.percent + '%</span></div>' +
        '<p class="muted" style="margin-top:6px">' + cp.done + ' / ' + cp.total + ' 모듈 완료</p></a>';
    });
    html += '</div></section>';

    html += '<section class="section"><div class="section-head"><div><h2>교육 목표</h2></div></div><div class="card"><ul class="check-list">' +
      ['AI와 생성형 AI의 기본 개념 이해', 'LLM의 작동 원리와 AI의 한계 이해', 'Claude의 주요 기능과 활용 방법 습득', '효과적인 프롬프트 작성 능력 습득', '실제 업무에 AI를 적용하는 경험']
        .map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ul></div></section>';
    return html;
  };

  /* ───────── courses ───────── */
  UI.courses = function () {
    var html = '<h1 class="page-title">교육 과정</h1><p class="page-sub">과정별 모듈 목록과 학습 상태입니다. 예상 소요 시간은 읽기·실습·퀴즈를 합친 대략의 값입니다.</p>';
    A.courses.forEach(function (c) {
      var cp = P.course(c.id);
      html += '<section class="section" id="' + c.id + '"><div class="section-head"><div><div class="course-no">COURSE ' + c.no + '</div><h2>' + esc(c.title) + '</h2><p>' + esc(c.subtitle) + '</p></div>' +
        '<div style="min-width:200px"><div class="progress-row">' + bar(cp.percent) + '<span class="pct">' + cp.percent + '%</span></div></div></div>';
      c.modules.forEach(function (m) {
        var st = P.status(m.id); var cta = moduleCta(m);
        html += '<div class="card module-item"><div class="module-main">' +
          '<div class="module-meta"><strong>MODULE ' + String(m.no).padStart(2, '0') + '</strong>' + badge(st) + (m.optional ? '<span class="badge badge-todo">선택</span>' : '') + '<span>약 ' + m.minutes + '분 · 기본 ' + (P.contentOf(m.id).pages.length - (m.deep || []).length) + '쪽</span></div>' +
          '<h3>' + esc(m.title) + '</h3><p class="muted">' + esc(m.summary) + '</p>' +
          '</div>' +
          '<a class="btn ' + cta.cls + '" href="' + moduleCtaHref(m.id) + '">' + cta.label + '</a></div>';
      });
      html += '</section>';
    });
    return html;
  };

  /* ───────── learn ───────── */
  function sidebar(moduleId, pageId) {
    var html = '';
    A.courses.forEach(function (c) {
      html += '<div class="toc-course"><div class="toc-course-title">COURSE ' + c.no + ' · ' + esc(c.title) + '</div>';
      c.modules.forEach(function (m) {
        var st = P.status(m.id);
        var active = m.id === moduleId;
        html += '<div class="toc-module ' + st + (active ? ' active' : '') + '">' +
          '<a href="' + moduleCtaHref(m.id) + '"><span class="toc-dot">' + (st === 'done' ? '✓' : '') + '</span><span>M' + String(m.no).padStart(2, '0') + ' ' + esc(m.title) + '</span></a>';
        if (active) {
          html += '<div class="toc-pages">';
          var pages = P.contentOf(m.id).pages, deepShown = false;
          pages.filter(function (p) { return !P.isDeep(m.id, p.id); }).concat(pages.filter(function (p) { return P.isDeep(m.id, p.id); })).forEach(function (p) {
            if (!deepShown && P.isDeep(m.id, p.id)) { deepShown = true; html += '<div class="toc-deep">더 알아보기</div>'; }
            var bm = A.storage.get().bookmarks[m.id + '/' + p.id] ? ' ★' : '';
            html += '<a href="' + R.href('learn', m.id, p.id) + '" class="' + (p.id === pageId ? 'current' : '') + '"' + (p.id === pageId ? ' aria-current="page"' : '') + '>' + esc(p.title) + '<span>' + bm + '</span></a>';
          });
          html += '</div>';
        }
        html += '</div>';
      });
      html += '</div>';
    });
    return html;
  }

  function deepLinks(m) {
    var pages = P.contentOf(m.id).pages.filter(function (p) { return P.isDeep(m.id, p.id); });
    if (!pages.length) return '';
    return '<div class="deep-links"><h3>더 알아보기</h3><p class="muted">읽지 않아도 다음 모듈로 넘어갈 수 있습니다.</p><ul>' + pages.map(function (p) {
      return '<li><a href="' + R.href('learn', m.id, p.id) + '">' + esc(p.title) + '</a></li>';
    }).join('') + '</ul></div>';
  }

  function renderPageBody(m, page) {
    switch (page.type) {
      case 'goals':
        return (m.gist ? '<p class="gist">' + esc(m.gist) + '</p>' : '') + '<div class="card"><ul class="check-list">' + page.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
      case 'concepts':
        return '<div class="grid grid-2">' + page.cards.map(function (c) {
          return '<div class="card concept-card"><h3>' + esc(c.term) + '</h3><p>' + esc(c.desc) + '</p></div>';
        }).join('') + '</div>';
      case 'article':
      case 'visual':
        return '<div class="prose">' + page.html + '</div>';
      case 'cases':
        return page.groups.map(function (g) {
          return '<div class="case-group"><h3>' + esc(g.title) + '</h3><div class="grid grid-2">' + g.items.map(function (it) {
            return '<div class="card"><span class="tag ' + (it.kind === 'gen' ? 'tag-analogy' : 'tag-fact') + '">' + esc(it.tag || (it.kind === 'gen' ? '생성형 AI' : '기존 AI')) + '</span><h3 style="margin:6px 0 4px;font-size:1rem">' + esc(it.name) + '</h3><p class="muted">' + esc(it.desc) + '</p></div>';
          }).join('') + '</div></div>';
        }).join('') + (page.note ? '<div class="callout callout-warn" style="margin-top:24px"><strong>꼭 기억하세요</strong> · ' + esc(page.note) + '</div>' : '');
      case 'practice':
        return page.practiceIds.map(function (id) { return practiceBlock(id); }).join('');
      case 'quiz':
        return '<div id="quiz-root">' + quizHtml(m.id) + '</div>';
      case 'summary':
        return '<div class="card"><ul class="check-list">' + page.points.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
          deepLinks(m) +
          '<div class="callout callout-ok" style="margin-top:24px">모든 단계를 마쳤다면 아래 <strong>학습 완료</strong> 버튼으로 이 모듈을 완료 처리하세요. 진행률이 자동으로 계산됩니다.</div>';
      case 'outline':
        return '<div class="notice">이 모듈의 상세 콘텐츠는 아직 작성되지 않았습니다. 아래는 예정된 학습 주제입니다. 콘텐츠가 완성되기 전에는 학습 완료 처리를 할 수 없습니다.</div>' +
          '<div class="card"><p class="muted" style="margin-bottom:12px">' + esc(m.summary) + '</p><ul class="topic-list">' + m.topics.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
      default:
        return '';
    }
  }

  UI.learn = function (moduleId, pageId) {
    var found = A.findModule(moduleId);
    var content = P.contentOf(moduleId);
    if (!found || !content) return null;
    var m = found.module; var c = found.course;
    var pages = content.pages;
    var idx = 0;
    for (var i = 0; i < pages.length; i++) { if (pages[i].id === pageId) idx = i; }
    var page = pages[idx];
    var core = pages.filter(function (p) { return !P.isDeep(moduleId, p.id); });
    var stepText = P.isDeep(moduleId, page.id) ? '더 알아보기' : (core.indexOf(page) + 1) + ' / ' + core.length;
    var prev = P.prev(moduleId, page.id);
    var next = P.next(moduleId, page.id);
    var st = P.status(moduleId);
    var bmKey = moduleId + '/' + page.id;
    var bm = !!A.storage.get().bookmarks[bmKey];
    var noteVal = A.storage.get().notes[moduleId] || '';

    function navTarget(t) {
      if (!t) return null;
      var tm = A.findModule(t.moduleId).module;
      var tp = P.contentOf(t.moduleId).pages.filter(function (p) { return p.id === t.pageId; })[0];
      return { href: R.href('learn', t.moduleId, t.pageId), label: t.moduleId === moduleId ? tp.title : 'M' + String(tm.no).padStart(2, '0') + ' ' + tm.title };
    }
    var pt = navTarget(prev); var nt = navTarget(next);

    var completeBtn;
    if (!P.isReady(moduleId)) {
      completeBtn = '<button class="btn btn-secondary" disabled>콘텐츠 작성 예정</button>';
    } else if (st === 'done') {
      completeBtn = '<button class="btn btn-secondary" data-action="complete-toggle" data-module="' + moduleId + '">✓ 학습 완료됨 (취소)</button>';
    } else {
      completeBtn = '<button class="btn btn-success" data-action="complete-toggle" data-module="' + moduleId + '">학습 완료</button>';
    }

    return '<div class="learn-layout">' +
      '<div><button class="sidebar-toggle" data-action="toggle-sidebar" aria-expanded="false" aria-controls="sidebar"><span>☰ 교육 목차 · ' + esc(m.title) + '</span><span aria-hidden="true">▾</span></button>' +
      '<nav class="sidebar" id="sidebar" aria-label="교육 목차">' + sidebar(moduleId, page.id) + '</nav></div>' +
      '<main class="learn-main"><article class="learn-article">' +
      '<div class="crumbs"><a href="' + R.href('courses') + '">교육 과정</a><span>›</span><span>' + esc(c.title) + '</span><span>›</span><span>MODULE ' + String(m.no).padStart(2, '0') + '</span></div>' +
      '<div class="learn-head"><div><div class="step-label">' + stepText + ' · ' + esc(m.title) + '</div><h1 class="page-title">' + esc(page.title) + '</h1></div>' +
      '<button class="bookmark-btn' + (bm ? ' on' : '') + '" data-action="toggle-bookmark" data-module="' + moduleId + '" data-page="' + page.id + '" aria-pressed="' + bm + '" aria-label="북마크" title="북마크">' + (bm ? '★' : '☆') + '</button></div>' +
      renderPageBody(m, page) +
      '<details class="memo"' + (noteVal ? ' open' : '') + '><summary>학습 메모 (이 모듈)</summary><div class="memo-body"><textarea class="field" style="font-family:inherit" rows="4" data-memo="' + moduleId + '" placeholder="배운 점이나 질문을 자유롭게 적어 두세요. 자동으로 저장됩니다.">' + esc(noteVal) + '</textarea><div class="memo-status" id="memo-status" aria-live="polite"></div></div></details>' +
      '<div class="learn-nav">' +
      (pt ? '<a class="btn btn-secondary prev" href="' + pt.href + '"><span><small>← 이전</small>' + esc(pt.label) + '</span></a>' : '<span></span>') +
      '<div class="complete">' + completeBtn + '</div>' +
      (nt ? '<a class="btn btn-primary next" href="' + nt.href + '"><span><small>다음 →</small>' + esc(nt.label) + '</span></a>' : '<span></span>') +
      '</div></article></main></div>';
  };

  /* ───────── quiz ───────── */
  function quizHtml(moduleId) {
    var qs = A.quiz.questions(moduleId);
    if (!qs.length) return '<div class="empty">이 모듈의 퀴즈는 아직 준비되지 않았습니다.</div>';
    var sess = A.quiz.session(moduleId);
    var html = '<p class="muted" style="margin-bottom:16px">보기를 고른 뒤 <strong>정답 확인</strong>을 누르세요. 모든 문제를 확인하면 점수가 계산됩니다.</p>';
    qs.forEach(function (q, qi) {
      var checked = !!sess.checked[qi];
      html += '<fieldset class="q-card" data-q="' + qi + '"><legend>Q' + (qi + 1) + '. ' + esc(q.q) + '</legend>';
      q.options.forEach(function (opt, oi) {
        var cls = 'q-opt';
        if (checked && oi === q.answer) cls += ' correct';
        else if (checked && sess.answers[qi] === oi) cls += ' wrong';
        else if (sess.answers[qi] === oi) cls += ' picked';
        html += '<label class="' + cls + '"><input type="radio" name="q' + qi + '" value="' + oi + '" data-action="quiz-select" data-module="' + moduleId + '" data-q="' + qi + '"' +
          (sess.answers[qi] === oi ? ' checked' : '') + (checked ? ' disabled' : '') + '><span>' + CIRCLED[oi] + ' ' + esc(opt) + '</span></label>';
      });
      if (checked) {
        var ok = sess.answers[qi] === q.answer;
        html += '<div class="q-feedback ' + (ok ? 'ok' : 'ng') + '"><strong>' + (ok ? '정답입니다!' : '오답입니다. 정답은 ' + CIRCLED[q.answer] + ' 입니다.') + '</strong> ' + esc(q.explain) + '</div>';
      } else {
        html += '<div style="margin-top:12px"><button class="btn btn-secondary btn-sm" data-action="quiz-check" data-module="' + moduleId + '" data-q="' + qi + '">정답 확인</button></div>';
      }
      html += '</fieldset>';
    });
    if (A.quiz.allChecked(moduleId)) {
      var sc = A.quiz.score(moduleId);
      var saved = A.quiz.saved(moduleId);
      html += '<div class="card score-panel"><div class="muted">내 점수</div><div class="big">' + sc.correct + ' / ' + sc.total + '</div><p class="muted">정답률 ' + sc.percent + '%' + (saved ? ' · 최고 ' + saved.best + '점' : '') + '</p>' +
        '<div style="margin-top:12px"><button class="btn btn-primary" data-action="quiz-retry" data-module="' + moduleId + '">다시 도전</button></div></div>';
    } else if (A.quiz.saved(moduleId)) {
      var sv = A.quiz.saved(moduleId);
      html += '<p class="muted" style="margin-top:16px">지난 결과: ' + sv.score + ' / ' + sv.total + ' (최고 ' + sv.best + '점)</p>';
    }
    return html;
  }
  UI.refreshQuiz = function (moduleId) {
    var root = $('#quiz-root');
    if (root) root.innerHTML = quizHtml(moduleId);
  };

  /* ───────── practice ───────── */
  function practiceBlock(id) {
    var def = A.practice.get(id);
    if (!def) return '';
    var saved = A.practice.loadValue(id);
    var html = '<section class="practice" id="pr-' + id + '"><span class="practice-label">PRACTICE</span><h3>' + esc(def.title) + '</h3>' +
      '<dl><div><dt>실습 목적</dt><dd>' + esc(def.purpose) + '</dd></div><div><dt>실습 방법</dt><dd>' + esc(def.method) + '</dd></div></dl>';
    if (def.type === 'classify') {
      html += '<div>' + def.items.map(function (it, i) {
        var sel = saved && saved[i] ? saved[i] : '';
        return '<div class="classify-row" data-row="' + i + '"><div>' + (i + 1) + '. ' + esc(it.text) + '</div>' +
          '<select class="select" data-practice-input="' + id + '" data-index="' + i + '" aria-label="' + esc(it.text) + '"><option value="">선택하세요</option>' +
          def.options.map(function (o) { return '<option value="' + o.value + '"' + (sel === o.value ? ' selected' : '') + '>' + esc(o.label) + '</option>'; }).join('') +
          '</select><div class="classify-fb" hidden></div></div>';
      }).join('') + '</div>';
    } else {
      html += '<label class="visually-hidden" for="in-' + id + '">입력 영역</label><textarea class="field" id="in-' + id + '" data-practice-input="' + id + '" placeholder="' + esc(def.placeholder || '') + '">' + esc(saved || '') + '</textarea>';
    }
    html += '<div class="practice-actions">' +
      '<button class="btn btn-primary" data-action="practice-run" data-practice="' + id + '">실행하기</button>' +
      '<button class="btn btn-secondary" data-action="practice-model" data-practice="' + id + '">모범 답안 보기</button>' +
      '<button class="btn btn-ghost" data-action="practice-reset" data-practice="' + id + '">다시 실행</button></div>' +
      '<div class="result-box" id="pr-result-' + id + '" aria-live="polite"></div>' +
      '<div id="pr-model-' + id + '"></div>' +
      (def.note ? '<p class="muted" style="margin-top:12px;font-size:.8rem">※ ' + esc(def.note) + '</p>' : '') + '</section>';
    return html;
  }

  function readClassify(id) {
    var out = {};
    $all('[data-practice-input="' + id + '"]').forEach(function (el) { if (el.value) out[el.getAttribute('data-index')] = el.value; });
    return out;
  }

  UI.practiceRun = function (id) {
    var def = A.practice.get(id); if (!def) return;
    var box = $('#pr-result-' + id);
    if (def.type === 'classify') {
      var sel = readClassify(id);
      var res = A.practice.runClassify(def, sel);
      if (res.answered === 0) { box.innerHTML = '<div class="result-score">먼저 하나 이상 선택해 주세요.</div>'; return; }
      var labelOf = {}; def.options.forEach(function (o) { labelOf[o.value] = o.label; });
      $all('.classify-row', $('#pr-' + id)).forEach(function (row, i) {
        var d = res.details[i];
        row.classList.remove('ok', 'ng');
        var fb = $('.classify-fb', row);
        if (!d.chosen) { fb.hidden = true; return; }
        row.classList.add(d.ok ? 'ok' : 'ng');
        fb.hidden = false;
        fb.textContent = (d.ok ? '정답 · ' : '오답 (정답: ' + labelOf[d.answer] + ') · ') + d.explain;
      });
      box.innerHTML = '<div class="result-score">' + res.correct + ' / ' + res.total + ' 정답</div>' +
        (res.answered < res.total ? '<p>아직 선택하지 않은 항목이 ' + (res.total - res.answered) + '개 있습니다.</p>' : (res.correct === res.total ? '<p>모두 맞혔어요! 🎉</p>' : '<p>틀린 항목의 해설을 확인하고 [다시 실행]으로 재도전해 보세요.</p>'));
    } else {
      var ta = $('#in-' + id);
      var r = A.practice.runRubric(def, ta.value);
      if (r.tooShort) { box.innerHTML = '<div class="result-score">조금 더 자세히 적어 주세요</div><p>' + r.need + '자 이상 입력해야 점검할 수 있어요. (현재 ' + r.length + '자)</p>'; return; }
      box.innerHTML = '<div class="result-score">체크 항목 ' + r.passed + ' / ' + r.total + ' 충족</div><ul class="rule-list">' +
        r.rules.map(function (x) {
          return '<li><span class="' + (x.ok ? 'ok' : 'ng') + '">' + (x.ok ? '✓' : '✗') + '</span><span>' + esc(x.label) + (x.ok ? '' : ' <small class="muted">— ' + esc(x.hint) + '</small>') + '</span></li>';
        }).join('') + '</ul>';
    }
  };

  UI.practiceModel = function (id) {
    var def = A.practice.get(id); var host = $('#pr-model-' + id);
    if (!def || !host) return;
    if (host.innerHTML) { host.innerHTML = ''; return; } // 토글
    if (def.type === 'classify') {
      var labelOf = {}; def.options.forEach(function (o) { labelOf[o.value] = o.label; });
      host.innerHTML = '<div class="model-answer"><h4>모범 답안</h4>' + def.items.map(function (it, i) {
        return esc((i + 1) + '. ' + it.text + ' → ' + labelOf[it.answer] + '\n   ' + it.explain);
      }).join('\n') + '</div>';
    } else {
      host.innerHTML = '<div class="model-answer"><h4>모범 답안 예시</h4>' + esc(def.modelAnswer) + '</div>';
    }
  };

  UI.practiceReset = function (id) {
    var def = A.practice.get(id); if (!def) return;
    A.practice.clearValue(id);
    $all('[data-practice-input="' + id + '"]').forEach(function (el) { el.value = ''; });
    $all('.classify-row', $('#pr-' + id)).forEach(function (row) {
      row.classList.remove('ok', 'ng');
      var fb = $('.classify-fb', row); if (fb) fb.hidden = true;
    });
    $('#pr-result-' + id).innerHTML = '';
    $('#pr-model-' + id).innerHTML = '';
  };

  UI.practiceSave = function (id) {
    var def = A.practice.get(id); if (!def) return;
    if (def.type === 'classify') A.practice.saveValue(id, readClassify(id));
    else A.practice.saveValue(id, $('#in-' + id).value);
  };

  /* ───────── results ───────── */
  UI.results = function () {
    var o = P.overall(); var s = A.storage.get(); var resume = P.resume(); var rm = A.findModule(resume.moduleId);
    var html = '<h1 class="page-title">학습 결과</h1><p class="page-sub">내 학습 현황을 한눈에 확인하세요.</p>';
    html += '<section class="section"><div class="card" style="display:flex;gap:32px;align-items:center;flex-wrap:wrap">' +
      '<div class="ring" style="--pct:' + o.percent + '"><span>' + o.percent + '%</span></div>' +
      '<div style="flex:1;min-width:220px"><h3>전체 진행률</h3><p class="muted">' + o.done + ' / ' + o.total + ' 모듈 완료</p>' +
      '<div style="margin-top:12px"><a class="btn btn-primary" href="' + R.href('learn', resume.moduleId, resume.pageId) + '">' + (resume.started ? '이어하기 · ' + esc(rm.module.title) : '학습 시작하기') + '</a></div></div></div></section>';

    html += '<section class="section"><div class="section-head"><h2>과정별 진행률</h2></div><div class="grid grid-3">';
    A.courses.forEach(function (c) {
      var cp = P.course(c.id);
      html += '<div class="card"><div class="course-no">COURSE ' + c.no + '</div><h3>' + esc(c.title) + '</h3><div style="margin:10px 0">' + badge(cp.status) + '</div>' +
        '<div class="progress-row">' + bar(cp.percent) + '<span class="pct">' + cp.percent + '%</span></div><p class="muted" style="margin-top:6px">' + cp.done + ' / ' + cp.total + ' 모듈</p></div>';
    });
    html += '</div></section>';

    html += '<section class="section"><div class="section-head"><h2>모듈별 현황</h2></div><div class="table-wrap"><table class="table result-table"><thead><tr><th>모듈</th><th>상태</th><th>퀴즈 점수</th><th>완료 일시</th></tr></thead><tbody>';
    A.allModules().forEach(function (x) {
      var m = x.module; var q = s.quiz[m.id];
      html += '<tr><td><a href="' + moduleCtaHref(m.id) + '" style="color:var(--accent-ink);font-weight:700">M' + String(m.no).padStart(2, '0') + ' ' + esc(m.title) + '</a></td><td>' + badge(P.status(m.id)) + '</td>' +
        '<td>' + (q ? q.score + ' / ' + q.total + ' <span class="muted">(최고 ' + q.best + ')</span>' : '<span class="muted">-</span>') + '</td><td>' + (s.completed[m.id] ? esc(fmtDate(s.completed[m.id])) : '<span class="muted">-</span>') + '</td></tr>';
    });
    html += '</tbody></table></div></section>';

    var bmKeys = Object.keys(s.bookmarks);
    html += '<section class="section"><div class="section-head"><h2>북마크</h2></div>';
    if (!bmKeys.length) {
      html += '<div class="card empty">북마크한 페이지가 없습니다. 학습 화면의 ☆ 버튼으로 추가해 보세요.</div>';
    } else {
      html += '<div class="card"><ul class="link-list">' + bmKeys.map(function (k) {
        var parts = k.split('/'); var f = A.findModule(parts[0]); var c = P.contentOf(parts[0]);
        var pg = c && c.pages.filter(function (p) { return p.id === parts[1]; })[0];
        if (!f || !pg) return '';
        return '<li style="display:flex;justify-content:space-between;gap:12px;align-items:center"><a href="' + R.href('learn', parts[0], parts[1]) + '">M' + String(f.module.no).padStart(2, '0') + ' · ' + esc(pg.title) + '</a>' +
          '<button class="btn btn-ghost btn-sm" data-action="toggle-bookmark" data-module="' + parts[0] + '" data-page="' + parts[1] + '">삭제</button></li>';
      }).join('') + '</ul></div>';
    }
    html += '</section>';

    var noted = Object.keys(s.notes).filter(function (k) { return s.notes[k] && s.notes[k].trim(); });
    html += '<section class="section"><div class="section-head"><h2>내 학습 메모</h2></div>';
    if (!noted.length) html += '<div class="card empty">작성한 메모가 없습니다.</div>';
    else html += noted.map(function (k) {
      var f = A.findModule(k);
      return '<div class="card" style="margin-bottom:12px"><strong>M' + String(f.module.no).padStart(2, '0') + ' ' + esc(f.module.title) + '</strong><p class="muted" style="white-space:pre-wrap;margin-top:6px">' + esc(s.notes[k]) + '</p></div>';
    }).join('');
    html += '</section>';

    html += '<section class="section"><div class="card" style="border-color:#efc4bb"><h3>학습 데이터 초기화</h3><p class="muted" style="margin:6px 0 14px">완료 상태, 퀴즈 결과, 메모, 북마크, 실습 입력이 모두 삭제됩니다. 되돌릴 수 없습니다.</p>' +
      '<button class="btn btn-danger" data-action="reset-all">전체 학습 초기화</button></div></section>';
    return html;
  };

  /* ───────── resources ───────── */
  function glossaryList(q) {
    var term = (q || '').trim().toLowerCase();
    var list = A.glossary.filter(function (g) {
      return !term || g.term.toLowerCase().indexOf(term) >= 0 || g.en.toLowerCase().indexOf(term) >= 0 || g.def.toLowerCase().indexOf(term) >= 0;
    });
    if (!list.length) return '<div class="card empty">검색 결과가 없습니다.</div>';
    return '<div class="card"><dl>' + list.map(function (g) {
      return '<div class="gloss-item" style="padding:10px 0;border-bottom:1px solid var(--border)"><dt>' + esc(g.term) + '<small>' + esc(g.en) + '</small></dt><dd>' + esc(g.def) + '</dd></div>';
    }).join('') + '</dl></div>';
  }
  UI.refreshGlossary = function (q) { var el = $('#gloss-list'); if (el) el.innerHTML = glossaryList(q); };

  UI.resources = function (tab) {
    var tabs = [['glossary', 'AI 용어 사전'], ['prompts', '프롬프트 예제'], ['links', '공식 문서 링크'], ['materials', '실습 자료'], ['conversation', '실제 질문 모음']];
    if (!tabs.some(function (t) { return t[0] === tab; })) tab = 'glossary';
    var html = '<h1 class="page-title">참고 자료</h1><p class="page-sub">학습하면서 언제든 찾아볼 수 있는 자료 모음입니다.</p><div class="section"><div class="tabs" role="tablist">' +
      tabs.map(function (t) { return '<a class="tab' + (t[0] === tab ? ' active' : '') + '" role="tab" aria-selected="' + (t[0] === tab) + '" href="' + R.href('resources', t[0]) + '">' + t[1] + '</a>'; }).join('') + '</div>';
    if (tab === 'glossary') {
      html += '<input class="field search" id="gloss-search" type="search" placeholder="용어 검색 (예: 토큰, LLM)" aria-label="용어 검색"><div id="gloss-list">' + glossaryList('') + '</div>';
    } else if (tab === 'prompts') {
      html += '<div class="callout callout-danger" style="margin-bottom:16px"><strong>보안 주의</strong> · 대괄호 [ ] 자리에 회사 기밀, 고객 개인정보, 비밀번호 등을 그대로 넣지 마세요. 필요하면 가명 처리하거나 일반화해서 입력하세요.</div><div class="grid grid-2">' +
        A.promptExamples.map(function (p, i) {
          return '<div class="card"><h3>' + esc(p.title) + '</h3><pre class="code-block" style="margin:10px 0">' + esc(p.prompt) + '</pre><button class="btn btn-secondary btn-sm" data-action="copy-prompt" data-index="' + i + '">복사</button></div>';
        }).join('') + '</div>';
    } else if (tab === 'links') {
      html += '<div class="card"><ul class="link-list">' + A.officialLinks.map(function (l) {
        return '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener noreferrer">' + esc(l.title) + ' ↗</a><div class="muted">' + esc(l.desc) + '</div></li>';
      }).join('') + '</ul><p class="muted" style="margin-top:16px;font-size:.8rem">기능과 요금제는 자주 바뀝니다. 실제 사용 가능 여부는 항상 공식 문서에서 확인하세요.</p></div>';
    } else if (tab === 'conversation') {
      var cc = A.conversationCase;
      html += '<h2>' + esc(cc.title) + '</h2><p class="muted" style="margin:8px 0 16px">' + esc(cc.intro) + '</p>' +
        '<div class="callout callout-danger" style="margin-bottom:16px"><strong>보안 주의</strong> · AI와 나눈 대화를 공유하기 전에 개인정보, 회사 기밀, 비밀번호가 없는지 확인하세요.</div>' +
        '<section class="card talk-step talk-process"><h3>이 사이트를 만든 순서</h3><div class="flow" style="margin:12px 0">' +
        cc.process.map(function (p) { return '<div><strong>' + esc(p.tool) + '</strong><br>' + esc(p.work) + '</div>'; }).join('<span>→</span>') + '</div>' +
        '<ul class="check-list">' + cc.process.map(function (p) { return '<li><span><strong>' + esc(p.tool) + '</strong> · ' + esc(p.tip) + '</span></li>'; }).join('') + '</ul>' +
        '<div class="callout callout-warn" style="margin-top:16px">' + esc(cc.processNote) + '</div></section>' +
        '<div class="gist">맞춤법이 틀려도, 말투가 편해도 통합니다. 무엇을, 왜, 어디까지인지만 담으세요.</div>' +
        cc.groups.map(function (g, i) {
          return '<section class="card talk-step"><h3>' + (i + 1) + '. ' + esc(g.title) + '</h3><p class="muted">' + esc(g.point) + '</p>' +
            g.items.map(function (x) {
              return '<div class="ask"><blockquote>' + esc(x.user) + '</blockquote><p>' + esc(x.note) + '</p>' +
                (x.better ? '<p class="ask-better"><strong>이렇게 말하면 더 정확해요</strong> ' + esc(x.better) + '</p>' : '') + '</div>';
            }).join('') + '</section>';
        }).join('');
    } else {
      html += '<div class="grid grid-2">' + A.practiceMaterials.map(function (m, i) {
        return '<div class="card"><h3>' + esc(m.title) + '</h3><p class="muted" style="margin:6px 0 12px">' + esc(m.desc) + '</p><button class="btn btn-secondary btn-sm" data-action="download-material" data-index="' + i + '">' + esc(m.filename) + ' 다운로드</button></div>';
      }).join('') + '</div>';
    }
    return html + '</div>';
  };

  /* 첫 화면 '제대로 물으면' 카드: 한 글자씩 타이핑. 움직임 줄이기 설정이면 그대로 둔다 */
  function typeHero() {
    var p = $('.hq-good p');
    if (!p || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    var text = '회의 메모를 3줄로 요약해 줘.\n- 결정된 것부터\n- 담당자와 마감일 표시\n- 모르는 건 [확인 필요]';
    var i = 0, started = 0;
    p.style.minHeight = p.offsetHeight + 'px';
    function draw() { p.innerHTML = esc(text.slice(0, i)).replace(/\n/g, '<br>') + '<span class="caret"></span>'; }
    function step() {
      if (!p.isConnected) return;
      i++; draw();
      if (i < text.length) { setTimeout(step, text.charAt(i - 1) === '\n' ? 320 : 70); return; }
      p.classList.remove('typing');
      setTimeout(cycle, Math.max(1000, 10000 - (Date.now() - started)));  /* 10초마다 다시 */
    }
    function cycle() {
      if (!p.isConnected) return;
      i = 0; started = Date.now();
      p.classList.add('typing');
      draw();
      setTimeout(step, 700);
    }
    cycle();
  }

  /* ───────── main render ───────── */
  UI.refreshSidebar = function (moduleId, pageId) {
    var sb = $('#sidebar');
    if (sb) sb.innerHTML = sidebar(moduleId, pageId);
  };

  UI.render = function (route, keepScroll) {
    var app = $('#app'); var html = null; var title = 'AI Is All You Need';
    var wide = false;
    switch (route.name) {
      case 'dashboard': html = UI.dashboard(); break;
      case 'courses': html = UI.courses(); title = '교육 과정 · ' + title; break;
      case 'results': html = UI.results(); title = '학습 결과 · ' + title; break;
      case 'resources': html = UI.resources(route.tab); title = '참고 자료 · ' + title; break;
      case 'learn':
        var mid = route.moduleId;
        if (!mid || !A.findModule(mid)) { html = null; break; }
        var pid = route.pageId && P.pageExists(mid, route.pageId) ? route.pageId : P.firstPage(mid);
        P.setCurrent(mid, pid);
        html = UI.learn(mid, pid);
        wide = true;
        title = A.findModule(mid).module.title + ' · ' + title;
        break;
    }
    if (html === null) {
      html = '<div class="container"><div class="card empty"><h2>페이지를 찾을 수 없습니다</h2><p style="margin:8px 0 16px">주소가 잘못되었거나 없는 모듈입니다.</p><a class="btn btn-primary" href="#/">대시보드로 이동</a></div></div>';
      wide = true;
    }
    app.innerHTML = wide ? html : '<div class="container">' + html + '</div>';
    document.title = title;
    UI.updateHeader(route);
    if (!keepScroll) window.scrollTo(0, 0);
    if (route.name === 'dashboard') typeHero();
  };

  A.ui = UI;
})(window.AIYN = window.AIYN || {});
