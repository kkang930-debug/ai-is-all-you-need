/* js/router.js — 해시 기반 라우터 (서버 없이 file:// 에서도 동작)
 * #/                      대시보드
 * #/courses               교육 과정
 * #/learn/<모듈>/<페이지>   학습 화면
 * #/results               학습 결과
 * #/resources/<탭>         참고 자료 (glossary | prompts | links | materials | conversation) */
(function (A) {
  'use strict';

  var handler = null;

  function parse() {
    // '#/courses#c02' 처럼 뒤에 붙은 두 번째 '#'(섹션 앵커)는 라우트 해석에서 제외
    var hash = (window.location.hash || '').replace(/^#\/?/, '').split('#')[0];
    var parts = hash.split('/').filter(Boolean).map(decodeURIComponent);
    var name = parts[0] || 'dashboard';
    if (name === 'learn') return { name: 'learn', moduleId: parts[1] || null, pageId: parts[2] || null };
    if (name === 'resources') return { name: 'resources', tab: parts[1] || 'glossary' };
    if (name === 'courses' || name === 'results') return { name: name };
    return { name: 'dashboard' };
  }

  A.router = {
    parse: parse,
    start: function (fn) {
      handler = fn;
      window.addEventListener('hashchange', function () { handler(parse()); });
      handler(parse());
    },
    href: function (name, a, b) {
      if (name === 'learn') return '#/learn/' + encodeURIComponent(a) + (b ? '/' + encodeURIComponent(b) : '');
      if (name === 'resources') return '#/resources/' + (a || 'glossary');
      if (name === 'dashboard') return '#/';
      return '#/' + name;
    },
    go: function (name, a, b) { window.location.hash = A.router.href(name, a, b); }
  };
})(window.AIYN = window.AIYN || {});
