/* js/storage.js — LocalStorage 래퍼.
 * 저장 항목: 완료한 모듈, 현재 학습 위치, 퀴즈 결과, 메모, 북마크, 실습 입력, 마지막 접속 정보.
 * LocalStorage를 쓸 수 없는 환경(사생활 보호 모드 등)에서는 메모리에만 저장하고 persistent=false 로 표시합니다. */
(function (A) {
  'use strict';

  var KEY = 'aiyn:v1';
  var state = null;
  var persistent = true;

  function defaults() {
    return {
      version: 1,
      completed: {},   // { m01: '2026-12-02T...' }
      visited: {},     // { m01: true }
      current: null,   // { moduleId, pageId }
      quiz: {},        // { m01: { score, total, best, at } }
      notes: {},       // { m01: '메모 내용' }
      bookmarks: {},   // { 'm01/history': '2026-12-02T...' }
      practice: {},    // { 'p01-idea': { value } }
      lastVisit: null,
      prevVisit: null
    };
  }

  function load() {
    var raw = null;
    try {
      raw = window.localStorage.getItem(KEY);
    } catch (e) {
      persistent = false;
    }
    var base = defaults();
    if (raw) {
      try {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          Object.keys(base).forEach(function (k) {
            if (parsed[k] !== undefined && parsed[k] !== null) base[k] = parsed[k];
          });
        }
      } catch (e) { /* 손상된 데이터는 무시하고 기본값 사용 */ }
    }
    state = base;
    return state;
  }

  function save() {
    if (!persistent) return false;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      persistent = false;
      return false;
    }
  }

  A.storage = {
    init: function () {
      load();
      state.prevVisit = state.lastVisit;
      state.lastVisit = new Date().toISOString();
      save();
      return state;
    },
    get: function () { return state || load(); },
    save: save,
    isPersistent: function () { return persistent; },
    reset: function () {
      state = defaults();
      state.lastVisit = new Date().toISOString();
      if (persistent) {
        try { window.localStorage.removeItem(KEY); } catch (e) { persistent = false; }
      }
      save();
      return state;
    }
  };
})(window.AIYN = window.AIYN || {});
