/* js/practice.js — 실습 로직 (입력 저장, 실행, 채점/점검, 초기화).
 * classify: 선택 채점 / rubric: 정규식 기반 간이 점검(AI 채점 아님) */
(function (A) {
  'use strict';

  var R = {};

  R.get = function (id) { return A.practices[id] || null; };

  /* 입력값 저장·복원 (새로고침 후에도 유지) */
  R.loadValue = function (id) {
    var p = A.storage.get().practice[id];
    return p ? p.value : null;
  };
  R.saveValue = function (id, value) {
    A.storage.get().practice[id] = { value: value };
    A.storage.save();
  };
  R.clearValue = function (id) {
    delete A.storage.get().practice[id];
    A.storage.save();
  };

  /* classify: selections = { index: 'legacy' | 'gen' } */
  R.runClassify = function (def, selections) {
    var correct = 0;
    var details = def.items.map(function (it, i) {
      var chosen = selections ? selections[i] : undefined;
      var ok = chosen === it.answer;
      if (ok) correct++;
      return { ok: ok, chosen: chosen || null, answer: it.answer, explain: it.explain };
    });
    var answered = def.items.filter(function (_, i) { return selections && selections[i]; }).length;
    return { correct: correct, total: def.items.length, answered: answered, details: details };
  };

  /* rubric */
  R.runRubric = function (def, text) {
    var value = (text || '').trim();
    if (value.length < (def.minLength || 0)) {
      return { tooShort: true, need: def.minLength, length: value.length };
    }
    var rules = def.rules.map(function (r) {
      var ok = false;
      try { ok = new RegExp(r.pattern, 'i').test(value); } catch (e) { ok = false; }
      return { label: r.label, ok: ok, hint: r.hint };
    });
    var passed = rules.filter(function (r) { return r.ok; }).length;
    return { tooShort: false, rules: rules, passed: passed, total: rules.length };
  };

  A.practice = R;
})(window.AIYN = window.AIYN || {});
