/* MODULE 12 (선택) : 캐릭터 웹게임 만들기. 교재의 코드와 화면 속 게임은 같은 GAME 문자열을 쓴다 */
(function (A) {
  'use strict';
  var H = A.h;

  var GAME = `<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>구름토끼 별 받기</title>
<style>
body { margin: 0; padding: 8px; text-align: center; font-family: sans-serif; background: #eef7ff; }
canvas { display: block; margin: 8px auto; width: 100%; max-width: 320px; background: #bfe3ff; border-radius: 16px; }
button { min-height: 48px; min-width: 84px; font-size: 18px; border: 0; border-radius: 12px; background: #ffd166; touch-action: none; }
</style>
</head>
<body>
<div id="info" aria-live="polite">별은 받고 빗방울은 피하세요!</div>
<canvas id="game" width="320" height="360" aria-label="구름토끼 게임 화면"></canvas>
<button id="left" aria-label="왼쪽">◀</button>
<button id="start">시작</button>
<button id="right" aria-label="오른쪽">▶</button>
<script>
// 1. 바꿔 보기 쉬운 값
var PLAY_TIME = 30, MOVE_SPEED = 230, FALL_SPEED = 130;

// 2. 게임 상태
var ctx = document.getElementById("game").getContext("2d");
var info = document.getElementById("info");
var player = { x: 160, y: 310 }, items = [], keys = {};
var score = 0, time = 0, wait = 0, last = 0, playing = false;

// 3. 캐릭터 그리기
function circle(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
}
function drawRabbit(x, y) {
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.ellipse(x - 10, y - 30, 7, 20, -0.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 10, y - 30, 7, 20, 0.2, 0, 7); ctx.fill();
  circle(x - 16, y + 6, 14, "#ffffff"); circle(x + 16, y + 6, 14, "#ffffff");
  circle(x, y, 22, "#ffffff");
  circle(x - 8, y - 3, 3, "#333333"); circle(x + 8, y - 3, 3, "#333333");
  circle(x - 14, y + 5, 4, "#ffb3c1"); circle(x + 14, y + 5, 4, "#ffb3c1");
}

// 4. 움직임과 점수 계산
function update(dt) {
  if (keys.left) player.x -= MOVE_SPEED * dt;
  if (keys.right) player.x += MOVE_SPEED * dt;
  player.x = Math.max(30, Math.min(290, player.x));
  wait -= dt;
  if (wait <= 0) {
    items.push({ x: 20 + Math.random() * 280, y: -20, star: Math.random() < 0.7 });
    wait = 0.6;
  }
  items = items.filter(function (it) {
    it.y += FALL_SPEED * dt;
    if (Math.hypot(it.x - player.x, it.y - player.y) < 34) {
      score = Math.max(0, score + (it.star ? 1 : -1));
      return false;
    }
    return it.y < 390;
  });
  time -= dt;
  if (time <= 0) { playing = false; info.textContent = "끝! 모은 별: " + score + "개"; }
}

// 5. 화면 그리기
function draw() {
  ctx.clearRect(0, 0, 320, 360);
  ctx.fillStyle = "#9bd58a"; ctx.fillRect(0, 335, 320, 25);
  ctx.font = "26px sans-serif"; ctx.textAlign = "center";
  items.forEach(function (it) { ctx.fillText(it.star ? "⭐" : "💧", it.x, it.y + 9); });
  drawRabbit(player.x, player.y);
  ctx.fillStyle = "#24405c"; ctx.font = "bold 16px sans-serif";
  ctx.textAlign = "left"; ctx.fillText("별 " + score, 12, 24);
  ctx.textAlign = "right"; ctx.fillText("남은 시간 " + Math.max(0, Math.ceil(time)), 308, 24);
}

// 6. 반복 실행
function loop(now) {
  if (!playing) return;
  var dt = Math.min((now - last) / 1000, 0.05);
  last = now;
  update(dt); draw();
  requestAnimationFrame(loop);
}

// 7. 버튼과 키보드
document.getElementById("start").onclick = function () {
  var wasPlaying = playing;
  items = []; score = 0; time = PLAY_TIME; wait = 0; player.x = 160;
  info.textContent = "별은 받고 빗방울은 피하세요!";
  playing = true; last = performance.now();
  if (!wasPlaying) requestAnimationFrame(loop);
};
["left", "right"].forEach(function (side) {
  var b = document.getElementById(side);
  b.onpointerdown = function () { keys[side] = true; };
  b.onpointerup = b.onpointerleave = b.onpointercancel = function () { keys[side] = false; };
});
function onKey(e, down) {
  if (e.key === "ArrowLeft") { keys.left = down; e.preventDefault(); }
  if (e.key === "ArrowRight") { keys.right = down; e.preventDefault(); }
}
addEventListener("keydown", function (e) { onKey(e, true); });
addEventListener("keyup", function (e) { onKey(e, false); });
addEventListener("blur", function () { keys = {}; });
draw();
</script>
</body>
</html>`;

  function attr(s) { return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }
  var PLAY = '<iframe class="game-frame" title="구름토끼 별 받기 게임" sandbox="allow-scripts" srcdoc="' + attr(GAME) + '"></iframe>';

  A.contents.m12 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      '좋아하는 특징으로 나만의 캐릭터를 만들 수 있다.',
      '게임의 목표, 조작, 점수, 끝나는 조건을 정할 수 있다.',
      'Claude와 HTML 파일 하나로 간단한 게임을 만들 수 있다.',
      '직접 플레이하며 문제를 찾고 하나씩 고칠 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: '캔버스', desc: 'JavaScript로 그림을 그리는 웹페이지 속 도화지입니다.' },
      { term: '게임 루프', desc: '움직이고, 계산하고, 다시 그리는 일을 빠르게 반복하는 구조입니다.' },
      { term: '충돌 판정', desc: '캐릭터와 물건이 닿았는지 계산하는 것입니다.' },
      { term: '게임 상태', desc: '위치, 점수, 남은 시간처럼 게임이 기억하는 값입니다.' }
    ] },
    { id: 'play', type: 'article', title: '먼저 플레이하기', html:
      '<p><strong>시작</strong>을 누르고 별을 받으세요. 빗방울에 닿으면 1점이 줄어듭니다. 화면 버튼이나 키보드 ←, →로 움직입니다.</p>' + PLAY +
      '<p class="muted">키보드가 움직이지 않으면 게임 화면을 한 번 누르세요.</p>' },
    { id: 'safe', type: 'article', title: '아이와 함께할 때', html:
      H.list(['Claude 계정은 만 18세 이상 보호자가 쓰고, 아이는 옆에서 아이디어를 냅니다.', '아이의 이름, 학교, 얼굴 사진, 목소리를 입력하지 않습니다.', '채팅, 광고, 결제, 개인정보 입력 기능은 넣지 않습니다.', '빠르게 번쩍이는 효과는 피합니다.', '공유하기 전에 보호자가 끝까지 플레이합니다.']) +
      H.source([['Claude 나이 확인', 'https://support.claude.com/en/articles/15171100-age-assurance-on-claude']]) },
    { id: 'character', type: 'article', title: '1단계. 캐릭터 만들기', html:
      '<p>좋아하는 캐릭터의 <strong>이름과 모습을 그대로 쓰기보다</strong>, 왜 좋아하는지 적고 새로운 캐릭터로 바꿔 보세요.</p>' +
      H.table(['좋아하는 점', '새 캐릭터 아이디어'], [['귀가 크고 귀엽다', '구름 몸을 가진 토끼'], ['힘이 세다', '아주 작은 돌멩이 공룡'], ['변신한다', '날씨에 따라 색이 바뀌는 우산 요정']]) +
      H.code('초등학생이 좋아할 새로운 게임 캐릭터를 3개 제안해 줘.\n- 좋아하는 특징: [귀여움, 토끼, 구름]\n- 기존 만화, 게임, 영화 캐릭터를 따라 하지 않기\n- 이름, 생김새, 특기, 동그라미와 네모로 그리는 방법을 표로 정리') +
      H.note('warn', '유명 캐릭터를 쓰고 싶다면', '유명 캐릭터의 이름, 그림, 음악은 저작권이나 상표로 보호될 수 있습니다. 인터넷에 공개하려면 이용 허락을 먼저 확인하세요. 조금 바꿨다고 항상 괜찮은 것은 아닙니다.') },
    { id: 'rules', type: 'article', title: '2단계. 게임 규칙 정하기', html:
      H.table(['정할 것', '구름토끼 게임'], [['목표', '별을 많이 받기'], ['조작', '왼쪽, 오른쪽'], ['점수', '별 +1, 빗방울 -1, 0점 아래로는 내려가지 않음'], ['끝', '30초가 지나면 종료']]) +
      H.code('나만의 캐릭터 게임을 만들 거야. 코드를 쓰기 전에 목표, 조작, 점수, 끝나는 조건을 정하도록 한 번에 하나씩 질문해 줘.\n나는 보호자야. 아이와 이야기해서 내가 답할게. 아이에게 읽어 주기 쉬운 말로 물어봐 줘.') +
      '<p>첫 게임은 <strong>규칙 세 가지 이내</strong>로 만드세요. 아이템과 단계는 나중에 추가합니다.</p>' },
    { id: 'build', type: 'article', title: '3단계. Claude로 만들기', html:
      H.code('초등학생용 "구름토끼 별 받기" 게임을 HTML 파일 하나로 만들어 줘.\n- 캐릭터: 구름처럼 하얗고 귀가 긴 토끼. 캔버스 도형으로 직접 그리기\n- 조작: 키보드 ←, →와 터치 버튼\n- 별 +1점, 빗방울 -1점, 0점 아래로 내려가지 않기\n- 30초 뒤 종료하고 다시 시작할 수 있게\n- 외부 그림, 라이브러리, 광고, 데이터 수집 금지\n- 바꿔 볼 만한 숫자는 코드 맨 위에 모으고 쉬운 설명 달기') +
      '<h3>완성 코드</h3><p>메모장에 붙여 넣고 <code>game.html</code>로 저장(UTF-8)한 뒤 브라우저로 여세요. 앞에서 플레이한 게임과 같은 코드입니다.</p>' + H.fold('완성 코드 펼치기', H.code(GAME)) },
    { id: 'remix', type: 'article', title: '4단계. 내 게임으로 바꾸기', html:
      H.table(['바꿀 곳', '달라지는 점'], [['PLAY_TIME = 30', '게임 시간(초)'], ['MOVE_SPEED = 230', '캐릭터 속도'], ['FALL_SPEED = 130', '별과 빗방울 속도'], ['drawRabbit', '캐릭터 모습']]) +
      '<p>한 번에 하나만 바꾸고 바로 플레이하세요.</p>' +
      H.code('지금 게임은 그대로 두고 한 가지만 추가해 줘.\n별을 10개 모으면 토끼 볼이 노란색으로 바뀌게 해 줘.\n바꾼 부분과 시험하는 방법도 알려 줘.') +
      H.code('지금 게임에서 캐릭터 그리는 부분만 바꿔 줘.\n새 캐릭터: [이름, 색, 모양]\n조작, 점수, 시간은 바꾸지 마.') },
    { id: 'cases', type: 'cases', title: '응용 사례', groups: [ { title: '같은 구조로 만들기', items: [
      { tag: '받기', name: '돌멩이 공룡의 과일 모으기', desc: '별과 빗방울을 과일과 돌로 바꿉니다.' },
      { tag: '피하기', name: '우산 요정의 비 피하기', desc: '오래 버틸수록 점수를 얻습니다.' },
      { tag: '학습', name: '숫자 받기', desc: '문제의 답이 적힌 숫자만 받습니다.' }
    ] } ], note: '재미있는지는 실제로 해 볼 사람에게 물어보세요.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>게임 루프</h3><div class="flow"><div>입력 확인</div><span>→</span><div>위치 계산</div><span>→</span><div>충돌·점수</div><span>→</span><div>다시 그리기</div></div><p>게임이 끝날 때까지 반복합니다.</p>' +
      '<h3>만드는 순서</h3><div class="flow"><div>캐릭터</div><span>→</span><div>규칙</div><span>→</span><div>첫 버전</div><span>→</span><div>플레이</div><span>→</span><div>하나 수정</div></div>' },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p12-part', 'p12-game'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '좋아하는 특징을 바탕으로 새로운 캐릭터를 만듭니다.',
      '목표, 조작, 점수, 끝나는 조건을 먼저 정합니다.',
      '게임은 입력, 계산, 그리기를 반복합니다.',
      '한 번에 하나만 바꾸고 바로 플레이합니다.',
      '아이의 개인정보를 넣지 않고 보호자가 함께합니다.'
    ] }
  ] };

  A.quizzes.m12 = [
    { q: '게임 루프가 하는 일은?', options: ['파일을 한 번 저장한다', '움직임을 계산하고 화면을 다시 그리는 일을 반복한다', '인터넷에서 캐릭터를 찾는다', '컴퓨터를 다시 켠다'], answer: 1, explain: '입력과 위치를 계산하고 화면을 반복해서 그려 움직이는 것처럼 보이게 합니다.' },
    { q: '인터넷에 공개할 게임의 캐릭터로 가장 알맞은 선택은?', options: ['유명 캐릭터 그림을 복사한다', '유명 캐릭터의 색만 바꾼다', '직접 만든 새로운 캐릭터를 쓴다', '출처만 적으면 무엇이든 쓴다'], answer: 2, explain: '출처 표시만으로 이용 허락을 받은 것이 되지는 않습니다. 새로 만든 캐릭터가 알맞습니다.' },
    { q: '캐릭터가 별에 닿았는지 확인하는 계산은?', options: ['충돌 판정', '파일 압축', '맞춤법 검사', '화면 밝기'], answer: 0, explain: '두 물체의 거리를 계산해 닿았는지 확인합니다.' },
    { q: '게임을 고칠 때 가장 좋은 방법은?', options: ['모든 값을 한꺼번에 바꾼다', '플레이하지 않고 공개한다', '오류를 무시한다', '하나를 바꾸고 바로 플레이한다'], answer: 3, explain: '하나씩 바꾸면 무엇이 문제를 만들었는지 알기 쉽습니다.' },
    { q: '아이와 게임을 만들 때 입력하지 말아야 할 것은?', options: ['새 캐릭터의 색', '아이의 학교와 얼굴 사진', '게임 시간', '별의 개수'], answer: 1, explain: '아이를 알아볼 수 있는 개인정보와 사진은 입력하지 않습니다.' }
  ];

  A.practices['p12-part'] = {
    type: 'classify', title: '실습 1. 게임 요소 찾기', purpose: '게임 규칙을 요소별로 나눕니다.', method: '각 설명에 맞는 요소를 고르고 [실행하기]를 누르세요.',
    options: [{ value: 'control', label: '조작' }, { value: 'score', label: '점수' }, { value: 'end', label: '끝나는 조건' }],
    items: [
      { text: '← 키를 누르면 왼쪽으로 간다.', answer: 'control', explain: '플레이어가 움직이는 방법입니다.' },
      { text: '별을 받으면 1점을 얻는다.', answer: 'score', explain: '점수가 바뀌는 규칙입니다.' },
      { text: '30초가 지나면 게임이 멈춘다.', answer: 'end', explain: '게임이 끝나는 때입니다.' },
      { text: '빗방울에 닿으면 1점이 줄어든다.', answer: 'score', explain: '점수가 바뀌는 규칙입니다.' }
    ], note: '내 게임에도 세 요소가 있는지 확인해 보세요.'
  };
  A.practices['p12-game'] = {
    type: 'rubric', title: '실습 2. 나만의 게임 요청 쓰기', purpose: '새 캐릭터와 규칙이 있는 요청을 씁니다.', method: '게임 요청을 쓰고 점검한 뒤, 보호자나 담당자가 Claude에서 실행해 보세요.', placeholder: '예) 돌멩이 공룡 캐릭터가 과일을 받는 게임을...', minLength: 50,
    rules: [
      { label: '캐릭터를 설명했나요?', pattern: '캐릭터|토끼|공룡|요정|로봇|고양이|강아지', hint: '새 캐릭터의 모습을 적으세요.' },
      { label: '조작을 적었나요?', pattern: '조작|키보드|터치|버튼|왼쪽|오른쪽|클릭', hint: '어떻게 움직이는지 적으세요.' },
      { label: '점수를 적었나요?', pattern: '점수|점|받으면|모으', hint: '언제 점수를 얻는지 적으세요.' },
      { label: '끝나는 조건을 적었나요?', pattern: '초|끝|종료|목숨|시간', hint: '게임이 언제 끝나는지 적으세요.' }
    ],
    modelAnswer: '작은 돌멩이 공룡 캐릭터가 과일을 받는 게임을 HTML 파일 하나로 만들어 줘. 키보드와 터치 버튼으로 왼쪽, 오른쪽으로 움직이고 과일을 받으면 1점을 얻어. 30초가 지나면 종료하고, 외부 그림과 데이터 수집은 쓰지 마.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
