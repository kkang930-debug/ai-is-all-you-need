/* js/sim.js — 다음 토큰 예측 체험과 맥락 쌓임 체험. [data-sim] 요소 안에 그린다. 후보와 확률은 A.sims(data/modules/m02.js)에 있다. */
(function (A) {
  'use strict';

  /* 확률 조정: top은 1등만, 숫자는 온도(클수록 확률이 고르게 퍼짐) */
  function adjust(cands, mode) {
    var w;
    if (mode === 'top') {
      var best = 0;
      cands.forEach(function (c, i) { if (c.p > cands[best].p) best = i; });
      w = cands.map(function (c, i) { return i === best ? 1 : 0; });
    } else {
      w = cands.map(function (c) { return Math.pow(c.p, 1 / Number(mode)); });
    }
    var sum = w.reduce(function (a, b) { return a + b; }, 0);
    return w.map(function (x) { return x / sum; });
  }

  function pick(probs) {
    var r = Math.random();
    for (var i = 0; i < probs.length; i++) { r -= probs[i]; if (r < 0) return i; }
    return probs.length - 1;
  }

  function mountOne(root) {
    var data = A.sims[root.getAttribute('data-sim')];
    var state, tokens, mode = '1', timer = null, busy = null;

    root.className = 'sim';
    root.innerHTML =
      '<div class="sim-top"><label>고르는 방식 <select class="sim-mode">' +
      '<option value="top">항상 1등만</option><option value="1" selected>확률대로</option><option value="2.5">더 다양하게</option></select></label></div>' +
      '<div class="sim-body"><div><h4>지금까지의 글</h4><p class="sim-text" aria-live="polite"></p><p class="sim-msg muted"></p></div>' +
      '<div><h4>다음 토큰 후보와 확률</h4><div class="sim-cands"></div></div></div>' +
      '<div class="sim-btns"><button class="btn btn-primary btn-sm" data-sim-btn="next">다음 토큰 뽑기</button>' +
      '<button class="btn btn-secondary btn-sm" data-sim-btn="auto">자동 재생</button>' +
      '<button class="btn btn-secondary btn-sm" data-sim-btn="reset">처음부터</button></div>';
    function $(s) { return root.querySelector(s); }

    function draw() {
      var text = $('.sim-text'), box = $('.sim-cands'), cands = data.nodes[state];
      text.textContent = '';
      tokens.forEach(function (t, i) {
        var s = document.createElement('span');
        s.className = 'sim-token' + (i < data.start.length ? ' given' : '') + (i === tokens.length - 1 && i >= data.start.length ? ' new' : '');
        s.textContent = t;
        text.appendChild(s);
      });
      box.textContent = '';
      $('[data-sim-btn="next"]').disabled = !cands;
      $('[data-sim-btn="auto"]').disabled = !cands;
      $('[data-sim-btn="auto"]').textContent = timer ? '멈춤' : '자동 재생';
      if (!cands) {
        $('.sim-msg').textContent = '문장이 끝났습니다. [처음부터]를 눌러 다시 뽑으면 다른 문장이 나올 수 있습니다.';
        return;
      }
      $('.sim-msg').textContent = tokens.length === data.start.length ? '버튼을 누르거나 후보를 직접 골라 보세요.' : '방금 고른 토큰까지 포함해 확률을 다시 계산했습니다.';
      adjust(cands, mode).forEach(function (p, i) {
        var b = document.createElement('button'), pct = Math.round(p * 100);
        b.className = 'sim-cand';
        b.setAttribute('data-sim-pick', i);
        b.setAttribute('aria-label', cands[i].t.trim() + ' ' + pct + '퍼센트, 이 토큰 고르기');
        b.innerHTML = '<span></span><i><em style="width:' + pct + '%"></em></i><b>' + pct + '%</b>';
        b.firstChild.textContent = cands[i].t.trim();
        box.appendChild(b);
      });
    }

    function stop() { clearInterval(timer); timer = null; }
    function choose(i) {
      var c = data.nodes[state][i];
      tokens.push(c.t);
      state = c.next;
      if (!data.nodes[state]) stop();
      draw();
    }
    /* 뽑힌 후보를 잠깐 강조한 뒤 글에 붙인다 */
    function step() {
      if (busy || !data.nodes[state]) return;
      if (!root.isConnected) { stop(); return; }
      var i = pick(adjust(data.nodes[state], mode));
      root.querySelectorAll('.sim-cand')[i].classList.add('picked');
      busy = setTimeout(function () { busy = null; choose(i); }, 450);
    }
    function reset() {
      stop(); clearTimeout(busy); busy = null;
      tokens = data.start.slice(); state = 'start'; draw();
    }

    root.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-sim-btn]'), cand = e.target.closest('[data-sim-pick]');
      if (cand && !busy) { stop(); choose(Number(cand.getAttribute('data-sim-pick'))); return; }
      if (!btn) return;
      var act = btn.getAttribute('data-sim-btn');
      if (act === 'next') { stop(); $('[data-sim-btn="auto"]').textContent = '자동 재생'; step(); }
      if (act === 'reset') reset();
      if (act === 'auto') {
        if (timer) { stop(); btn.textContent = '자동 재생'; } else { timer = setInterval(step, 1300); btn.textContent = '멈춤'; step(); }
      }
    });
    $('.sim-mode').addEventListener('change', function (e) { mode = e.target.value; if (!busy) draw(); });
    reset();
  }

  /* 맥락 쌓임 체험: 매 차례마다 앞의 대화 전체를 다시 읽는 모습을 막대로 보여 준다 */
  function mountContext(root) {
    var d = A.sims.context, parts, turns, total, fresh;
    root.className = 'sim ctx';
    root.innerHTML =
      '<h4>한 번 질문할 때마다 AI가 읽는 양</h4><div class="ctx-chart" role="img"></div>' +
      '<p class="ctx-legend"><i class="k-rule"></i>처음에 정한 조건 <i class="k-old"></i>이전 대화 <i class="k-doc"></i>첨부 자료 <i class="k-sum"></i>요약 <i class="k-new"></i>이번 질문</p>' +
      '<div class="ctx-stats"></div><p class="ctx-msg" aria-live="polite"></p>' +
      '<div class="sim-btns"><button class="btn btn-primary btn-sm" data-ctx="ask">질문하기</button>' +
      '<button class="btn btn-secondary btn-sm" data-ctx="doc">긴 자료 첨부</button>' +
      '<button class="btn btn-secondary btn-sm" data-ctx="sum">요약하고 이어 가기</button>' +
      '<button class="btn btn-secondary btn-sm" data-ctx="reset">새 대화</button></div>';
    function $(s) { return root.querySelector(s); }
    function n(x) { return x.toLocaleString('ko-KR'); }
    function size(list) { return list.reduce(function (a, p) { return a + p.n; }, 0); }

    function draw(msg) {
      var last = turns[turns.length - 1], now = size(parts), full = now + d.ask + d.answer > d.limit;
      var chart = $('.ctx-chart');
      chart.innerHTML = turns.map(function (t, i) {
        return '<div class="ctx-col' + (i === turns.length - 1 ? ' last' : '') + '"><b>' + n(size(t)) + '</b><div class="ctx-bar" style="height:calc((100% - 44px) * ' + (size(t) / d.limit) + ')">' +
          t.map(function (p) { return '<i class="k-' + p.k + '" style="flex-grow:' + p.n + '"></i>'; }).join('') + '</div><span>' + (i + 1) + '</span></div>';
      }).join('') || '<p class="muted">[질문하기]를 눌러 대화를 시작하세요.</p>';
      chart.setAttribute('aria-label', last ? turns.length + '번째 질문에서 읽은 양 ' + n(size(last)) + '토큰' : '아직 질문이 없습니다');
      chart.scrollLeft = chart.scrollWidth;
      $('.ctx-stats').innerHTML = [
        ['이번에 읽은 양', last ? n(size(last)) + ' 토큰' : '-'],
        ['지금까지 읽은 합계', n(total) + ' 토큰'],
        ['내가 새로 넣은 양', n(fresh) + ' 토큰'],
        ['처음 조건의 비중', last ? (d.rule / size(last) * 100).toFixed(1) + '%' : '-']
      ].map(function (x) { return '<div><span>' + x[0] + '</span><strong>' + x[1] + '</strong></div>'; }).join('');
      $('[data-ctx="ask"]').disabled = full;
      $('[data-ctx="doc"]').disabled = now + d.doc + d.ask + d.answer > d.limit;
      $('[data-ctx="sum"]').disabled = now <= d.rule + d.summary;
      $('.ctx-msg').textContent = full ? '이 체험의 범위가 거의 찼습니다. 실제 서비스는 앞 대화를 요약하거나, 앞부분을 빼거나, 대화를 멈출 수 있습니다. 요약하거나 새 대화를 시작해 보세요.' : msg;
    }
    function reset() {
      parts = [{ k: 'rule', n: d.rule }]; turns = []; total = 0; fresh = d.rule;
      draw('처음 조건 예: "모든 금액은 부가세를 뺀 값으로 써 줘."');
    }
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ctx]');
      if (!b) return;
      var act = b.getAttribute('data-ctx');
      if (act === 'reset') reset();
      if (act === 'ask') {
        var t = parts.concat([{ k: 'new', n: d.ask }]);
        turns.push(t); total += size(t); fresh += d.ask;
        parts = parts.concat([{ k: 'old', n: d.ask + d.answer }]);
        draw(turns.length === 1 ? '첫 질문입니다. 조건과 질문만 읽었습니다.' : '새 질문은 ' + n(d.ask) + '토큰인데, 앞의 내용까지 ' + n(size(t)) + '토큰을 읽었습니다.');
      }
      if (act === 'doc') {
        parts = parts.concat([{ k: 'doc', n: d.doc }]); fresh += d.doc;
        draw('자료 ' + n(d.doc) + '토큰을 넣었습니다. 다음 질문부터 매번 함께 읽습니다.');
      }
      if (act === 'sum') {
        total += size(parts);
        parts = [{ k: 'rule', n: d.rule }, { k: 'sum', n: d.summary }];
        draw('앞 대화를 ' + n(d.summary) + '토큰으로 줄였습니다. 요약할 때도 전체를 한 번 읽고, 요약에서 빠진 내용은 사라집니다.');
      }
    });
    reset();
  }

  A.sim = {
    adjust: adjust,
    mount: function () { Array.prototype.forEach.call(document.querySelectorAll('[data-sim]:not(.sim)'), function (el) {
      (el.getAttribute('data-sim') === 'context' ? mountContext : mountOne)(el);
    }); }
  };
})(window.AIYN = window.AIYN || {});
