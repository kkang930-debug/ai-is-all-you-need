/* js/app.js — 앱 시작, 라우팅 연결, 클릭/입력 이벤트 처리(이벤트 위임). */
(function (A) {
  'use strict';

  var UI = A.ui, P = A.progress, S = A.storage;
  var currentRoute = null;
  var memoTimer = null;

  // 같은 화면을 다시 그릴 때는 스크롤 위치를 유지한다
  function rerender() {
    var y = window.scrollY;
    UI.render(currentRoute, true);
    A.sim.mount();
    window.scrollTo(0, y);
  }

  /* ───────── 클릭 ───────── */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('[data-action]');
    if (!el) return;
    var action = el.getAttribute('data-action');
    var mid = el.getAttribute('data-module');

    switch (action) {
      case 'toggle-sidebar': {
        var sb = document.getElementById('sidebar');
        if (!sb) return;
        var open = sb.classList.toggle('open');
        el.setAttribute('aria-expanded', String(open));
        break;
      }
      case 'complete-toggle': {
        var done = P.isCompleted(mid);
        if (P.setCompleted(mid, !done)) {
          UI.toast(done ? '학습 완료를 취소했어요.' : '학습을 완료했어요! 🎉');
          rerender();
        }
        break;
      }
      case 'toggle-bookmark': {
        var key = mid + '/' + el.getAttribute('data-page');
        var bms = S.get().bookmarks;
        if (bms[key]) { delete bms[key]; UI.toast('북마크를 해제했어요.'); }
        else { bms[key] = new Date().toISOString(); UI.toast('북마크에 추가했어요.'); }
        S.save();
        if (currentRoute.name === 'learn') {
          var on = !!bms[key];
          el.classList.toggle('on', on);
          el.textContent = on ? '★' : '☆';
          el.setAttribute('aria-pressed', String(on));
          UI.refreshSidebar(mid, el.getAttribute('data-page')); // 사이드바의 ★ 표시 갱신
        } else {
          rerender();
        }
        break;
      }
      case 'quiz-check': {
        var qi = Number(el.getAttribute('data-q'));
        var res = A.quiz.check(mid, qi);
        if (res === null) { UI.toast('먼저 보기를 선택해 주세요.'); return; }
        UI.refreshQuiz(mid);
        UI.updateHeader(currentRoute);
        break;
      }
      case 'quiz-retry':
        A.quiz.retry(mid);
        UI.refreshQuiz(mid);
        break;
      case 'practice-run': UI.practiceRun(el.getAttribute('data-practice')); break;
      case 'practice-model': UI.practiceModel(el.getAttribute('data-practice')); break;
      case 'practice-reset': UI.practiceReset(el.getAttribute('data-practice')); break;
      case 'reset-all':
        if (window.confirm('모든 학습 기록(완료 상태, 퀴즈 결과, 메모, 북마크, 실습 입력)을 삭제합니다.\n정말 초기화할까요?')) {
          S.reset();
          A.allModules().forEach(function (x) { A.quiz.retry(x.module.id); });
          UI.toast('학습 데이터를 초기화했어요.');
          rerender();
        }
        break;
      case 'copy-block': {
        var pre = el.parentNode.querySelector('pre');
        copyText(pre.textContent).then(function (ok) { UI.toast(ok ? '복사했어요.' : '복사에 실패했어요. 직접 선택해서 복사해 주세요.'); });
        break;
      }
      case 'copy-prompt': {
        var text = A.promptExamples[Number(el.getAttribute('data-index'))].prompt;
        copyText(text).then(function (ok) { UI.toast(ok ? '프롬프트를 복사했어요.' : '복사에 실패했어요. 직접 선택해서 복사해 주세요.'); });
        break;
      }
      case 'download-material': {
        var m = A.practiceMaterials[Number(el.getAttribute('data-index'))];
        var blob = new Blob(['﻿' + m.content], { type: m.mime });
        var url = URL.createObjectURL(blob);
        var a = document.createElement('a');
        a.href = url; a.download = m.filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
        break;
      }
    }
  });

  /* ───────── 입력 / 선택 ───────── */
  document.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('[data-action="quiz-select"]')) {
      A.quiz.select(t.getAttribute('data-module'), Number(t.getAttribute('data-q')), Number(t.value));
      // 선택 강조만 갱신 (전체 재렌더 없이)
      var group = t.closest('.q-card');
      if (group) {
        Array.prototype.forEach.call(group.querySelectorAll('.q-opt'), function (l) { l.classList.remove('picked'); });
        t.closest('.q-opt').classList.add('picked');
      }
    } else if (t.matches('[data-practice-input]')) {
      UI.practiceSave(t.getAttribute('data-practice-input'));
    }
  });

  document.addEventListener('input', function (e) {
    var t = e.target;
    if (t.matches('[data-memo]')) {
      var mid = t.getAttribute('data-memo');
      S.get().notes[mid] = t.value;
      var status = document.getElementById('memo-status');
      if (status) status.textContent = '저장 중…';
      clearTimeout(memoTimer);
      memoTimer = setTimeout(function () {
        S.save();
        if (status) status.textContent = S.isPersistent() ? '자동 저장됨' : '이 브라우저에서는 저장할 수 없어요(새로고침하면 사라짐)';
      }, 400);
    } else if (t.matches('textarea[data-practice-input]')) {
      UI.practiceSave(t.getAttribute('data-practice-input'));
    } else if (t.id === 'gloss-search') {
      UI.refreshGlossary(t.value);
    }
  });

  /* ───────── 유틸 ───────── */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
    ta.remove();
    return ok;
  }

  /* ───────── 시작 ───────── */
  function boot() {
    S.init();
    A.router.start(function (route) {
      currentRoute = route;
      UI.render(route);
      A.sim.mount();
      // #/courses#c02 같은 과정 앵커 지원
      var anchor = (window.location.hash.split('#')[2] || '');
      if (anchor) {
        var target = document.getElementById(anchor);
        if (target) target.scrollIntoView();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.AIYN = window.AIYN || {});
