/* js/progress.js — 진행률 계산, 학습 순서(이전/다음), 이어하기 위치.
 * 진행률 = 완료한 필수 모듈 수 / 전체 필수 모듈 수 (optional 모듈 제외). 전체 모듈 수는 data/courses.js 에서 자동으로 센다. */
(function (A) {
  'use strict';

  var P = {};

  P.contentOf = function (moduleId) { return A.contents[moduleId] || null; };

  P.isReady = function (moduleId) {
    var c = P.contentOf(moduleId);
    return !!(c && !c.draft && c.pages && c.pages.length);
  };

  P.isCompleted = function (moduleId) { return !!A.storage.get().completed[moduleId]; };

  P.setCompleted = function (moduleId, done) {
    var s = A.storage.get();
    if (done) {
      if (!P.isReady(moduleId)) return false; // 콘텐츠가 없는 모듈은 완료 처리 불가
      s.completed[moduleId] = new Date().toISOString();
    } else {
      delete s.completed[moduleId];
    }
    A.storage.save();
    return true;
  };

  P.status = function (moduleId) {
    if (!P.isReady(moduleId)) return 'draft';
    if (P.isCompleted(moduleId)) return 'done';
    return A.storage.get().visited[moduleId] ? 'in-progress' : 'todo';
  };

  function pct(done, total) { return total ? Math.round((done / total) * 100) : 0; }

  P.overall = function () {
    var all = A.allModules().filter(function (x) { return !x.module.optional; });
    var done = all.filter(function (x) { return P.isCompleted(x.module.id); }).length;
    return { done: done, total: all.length, percent: pct(done, all.length) };
  };

  P.course = function (courseId) {
    var c = A.courses.filter(function (x) { return x.id === courseId; })[0];
    if (!c) return { done: 0, total: 0, percent: 0, status: 'todo' };
    var done = c.modules.filter(function (m) { return P.isCompleted(m.id); }).length;
    var total = c.modules.length;
    var anyStarted = c.modules.some(function (m) { return P.status(m.id) !== 'todo' && P.status(m.id) !== 'draft'; });
    var allDraft = c.modules.every(function (m) { return !P.isReady(m.id); });
    var status = done === total ? 'done' : (allDraft ? 'draft' : (anyStarted ? 'in-progress' : 'todo'));
    return { done: done, total: total, percent: pct(done, total), status: status };
  };

  P.totalMinutes = function (courseId) {
    var c = A.courses.filter(function (x) { return x.id === courseId; })[0];
    return c ? c.modules.reduce(function (s, m) { return s + (m.minutes || 0); }, 0) : 0;
  };

  /* 전 모듈의 모든 페이지를 학습 순서대로 펼친 목록 */
  P.flatPages = function () {
    var out = [];
    A.allModules().forEach(function (x) {
      var c = P.contentOf(x.module.id);
      if (!c) return;
      c.pages.forEach(function (p) { out.push({ moduleId: x.module.id, pageId: p.id }); });
    });
    return out;
  };

  function indexOf(moduleId, pageId) {
    var flat = P.flatPages();
    for (var i = 0; i < flat.length; i++) {
      if (flat[i].moduleId === moduleId && flat[i].pageId === pageId) return i;
    }
    return -1;
  }

  /* deep 페이지는 [더 알아보기]에 모으고 이전/다음에서는 건너뛴다 */
  P.isDeep = function (moduleId, pageId) {
    return (A.findModule(moduleId).module.deep || []).indexOf(pageId) >= 0;
  };
  function walk(moduleId, pageId, step) {
    var flat = P.flatPages(); var i = indexOf(moduleId, pageId);
    if (i < 0) return null;
    do { i += step; } while (flat[i] && P.isDeep(flat[i].moduleId, flat[i].pageId));
    return flat[i] || null;
  }

  P.next = function (moduleId, pageId) { return walk(moduleId, pageId, 1); };

  P.prev = function (moduleId, pageId) { return walk(moduleId, pageId, -1); };

  P.firstPage = function (moduleId) {
    var c = P.contentOf(moduleId);
    return c && c.pages.length ? c.pages[0].id : null;
  };

  P.pageExists = function (moduleId, pageId) {
    var c = P.contentOf(moduleId);
    return !!(c && c.pages.some(function (p) { return p.id === pageId; }));
  };

  P.setCurrent = function (moduleId, pageId) {
    var s = A.storage.get();
    s.current = { moduleId: moduleId, pageId: pageId };
    s.visited[moduleId] = true;
    A.storage.save();
  };

  /* 이어하기 위치: 마지막 학습 위치 → 없으면 아직 안 끝낸 첫 모듈 */
  P.resume = function () {
    var s = A.storage.get();
    var home = A.allModules()[0].module.id;
    // 첫 모듈의 첫 쪽만 열어 본 사람은 아직 시작 전으로 본다
    var peeked = s.current && s.current.moduleId === home && s.current.pageId === P.firstPage(home) && !P.isCompleted(home);
    if (s.current && !peeked && P.pageExists(s.current.moduleId, s.current.pageId) && P.isReady(s.current.moduleId)) {
      return { moduleId: s.current.moduleId, pageId: s.current.pageId, started: true };
    }
    var all = A.allModules();
    for (var i = 0; i < all.length; i++) {
      var id = all[i].module.id;
      if (P.isReady(id) && !P.isCompleted(id)) return { moduleId: id, pageId: P.firstPage(id), started: false };
    }
    var first = all[0].module.id;
    return { moduleId: first, pageId: P.firstPage(first), started: false };
  };

  A.progress = P;
})(window.AIYN = window.AIYN || {});
