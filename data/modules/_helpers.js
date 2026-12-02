/* data/modules/_helpers.js — 모듈 콘텐츠에서 함께 쓰는 HTML 조각. 모듈 파일보다 먼저 로드한다. */
(function (A) {
  'use strict';
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  A.h = {
    FACT: '<span class="tag tag-fact">사실</span>',
    ANALOGY: '<span class="tag tag-analogy">비유</span>',
    /* 복사 버튼이 달린 프롬프트·명령어 상자 */
    code: function (text) {
      return '<div class="copy-box"><pre class="code-block">' + esc(text) + '</pre><button class="btn btn-secondary btn-sm" data-action="copy-block">복사</button></div>';
    },
    /* 긴 코드를 접어 두는 상자 */
    fold: function (title, html) { return '<details class="fold"><summary>' + title + '</summary>' + html + '</details>'; },
    note: function (kind, title, html) { return '<div class="callout callout-' + kind + '"><strong>' + title + '</strong> · ' + html + '</div>'; },
    list: function (items) { return '<ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; },
    table: function (head, rows) {
      return '<div class="table-wrap"><table class="table"><thead><tr>' + head.map(function (x) { return '<th>' + x + '</th>'; }).join('') + '</tr></thead><tbody>' +
        rows.map(function (r) { return '<tr>' + r.map(function (x) { return '<td>' + x + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    },
    /* 공식 문서 출처와 확인일 */
    source: function (links) {
      return '<p class="muted source-line">확인일: 2026-12 · 출처: ' + links.map(function (l) {
        return '<a href="' + l[1] + '" target="_blank" rel="noopener noreferrer">' + l[0] + ' ↗</a>';
      }).join(', ') + '</p>';
    }
  };
})(window.AIYN = window.AIYN || {});
