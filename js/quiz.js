/* js/quiz.js — 퀴즈 로직 (선택, 정답 확인, 점수 계산, 재도전, 결과 저장).
 * 화면 렌더링은 ui.js 가 담당하고 여기서는 상태와 계산만 다룬다. */
(function (A) {
  'use strict';

  var sessions = {}; // moduleId -> { answers:{}, checked:{} }  (새로고침하면 초기화, 결과는 LocalStorage에 보존)

  var Q = {};

  Q.questions = function (moduleId) { return A.quizzes[moduleId] || []; };

  Q.session = function (moduleId) {
    if (!sessions[moduleId]) sessions[moduleId] = { answers: {}, checked: {} };
    return sessions[moduleId];
  };

  Q.select = function (moduleId, qi, optionIdx) {
    var s = Q.session(moduleId);
    if (s.checked[qi]) return false; // 이미 확인한 문제는 변경 불가
    s.answers[qi] = optionIdx;
    return true;
  };

  /* 정답 확인. 선택이 없으면 null */
  Q.check = function (moduleId, qi) {
    var s = Q.session(moduleId);
    var q = Q.questions(moduleId)[qi];
    if (!q || s.answers[qi] === undefined) return null;
    s.checked[qi] = true;
    var result = { correct: s.answers[qi] === q.answer, answer: q.answer, picked: s.answers[qi] };
    if (Q.allChecked(moduleId)) Q.persist(moduleId);
    return result;
  };

  Q.allChecked = function (moduleId) {
    var s = Q.session(moduleId);
    var qs = Q.questions(moduleId);
    return qs.length > 0 && qs.every(function (_, i) { return !!s.checked[i]; });
  };

  Q.score = function (moduleId) {
    var s = Q.session(moduleId);
    var qs = Q.questions(moduleId);
    var correct = 0;
    qs.forEach(function (q, i) { if (s.checked[i] && s.answers[i] === q.answer) correct++; });
    return { correct: correct, total: qs.length, percent: qs.length ? Math.round((correct / qs.length) * 100) : 0 };
  };

  Q.persist = function (moduleId) {
    var sc = Q.score(moduleId);
    var st = A.storage.get();
    var prev = st.quiz[moduleId];
    st.quiz[moduleId] = {
      score: sc.correct,
      total: sc.total,
      best: Math.max(prev && prev.best ? prev.best : 0, sc.correct),
      at: new Date().toISOString()
    };
    A.storage.save();
  };

  Q.retry = function (moduleId) { sessions[moduleId] = { answers: {}, checked: {} }; };

  Q.saved = function (moduleId) { return A.storage.get().quiz[moduleId] || null; };

  A.quiz = Q;
})(window.AIYN = window.AIYN || {});
