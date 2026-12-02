/* MODULE 09 : Claude와 함께 결과물 만들기 */
(function (A) {
  'use strict';
  var H = A.h;
  var CALC = '<!DOCTYPE html>\n<html lang="ko">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>비용 나누기</title>\n<style>\nbody { font-family: sans-serif; max-width: 420px; margin: 40px auto; padding: 0 16px; }\nlabel { display: block; margin: 12px 0; }\ninput, button { width: 100%; box-sizing: border-box; padding: 12px; font-size: 16px; }\n</style>\n</head>\n<body>\n<h1>비용 나누기</h1>\n<label>총금액(원) <input id="total" type="number" min="0" step="1"></label>\n<label>사람 수 <input id="people" type="number" min="1" step="1"></label>\n<button id="run">계산</button>\n<p id="result" aria-live="polite"></p>\n<script>\ndocument.getElementById("run").addEventListener("click", function () {\n  var t = document.getElementById("total").value;\n  var p = document.getElementById("people").value;\n  var total = Number(t), people = Number(p);\n  var out = document.getElementById("result");\n  if (t === "" || p === "" || !Number.isInteger(total) || !Number.isInteger(people) || total < 0 || people < 1) {\n    out.textContent = "금액은 0 이상, 사람 수는 1 이상의 정수로 입력하세요.";\n    return;\n  }\n  var each = Math.ceil(total / people / 10) * 10;\n  var left = each * people - total;\n  out.textContent = "1인당 " + each.toLocaleString("ko-KR") + "원, 더 걷는 금액 " + left.toLocaleString("ko-KR") + "원";\n});\n</' + 'script>\n</body>\n</html>';

  A.contents.m09 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      '만들 도구의 사용자, 입력, 결과, 예외를 정할 수 있다.', 'Claude와 간단한 HTML 업무 도구를 만들 수 있다.',
      '오류를 설명하고 작은 단위로 수정할 수 있다.', '공유 전에 기능과 개인정보를 점검할 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: 'HTML', desc: '웹페이지의 내용과 구조를 나타내는 언어입니다.' },
      { term: 'CSS', desc: '색, 크기, 배치 같은 모양을 정하는 언어입니다.' },
      { term: 'JavaScript', desc: '버튼을 누르면 계산하는 것처럼 웹페이지의 동작을 만드는 언어입니다.' },
      { term: '요구사항', desc: '결과물이 해야 할 일과 지켜야 할 조건입니다.' },
      { term: '예외 상황', desc: '빈칸, 0, 아주 큰 수처럼 일반적이지 않은 입력입니다.' }
    ] },
    { id: 'plan', type: 'article', title: '만들기 전에 정하기', html:
      H.table(['질문', '비용 나누기 예시'], [['누가 쓰나?', '점심 비용을 나누는 팀원'], ['무엇을 입력하나?', '총금액, 사람 수'], ['무엇이 나오나?', '1인당 금액, 더 걷는 금액'], ['예외는?', '빈칸, 0명, 음수, 소수'], ['저장하나?', '저장하지 않음']]) +
      H.code('간단한 업무 도구를 만들고 싶어. 코드를 쓰기 전에 사용자, 입력, 결과, 예외 상황을 확인하는 질문을 최대 5개 해 줘.') },
    { id: 'html', type: 'article', title: '업무용 계산기 만들기', html:
      H.code('점심 비용 나누기 도구를 HTML 파일 하나로 만들어 줘.\n- 입력: 총금액, 사람 수\n- 1인당 금액은 10원 단위로 올림하고 더 걷는 금액 표시\n- 빈칸, 0명, 음수, 소수는 안내 문구 표시\n- 외부 라이브러리와 서버 사용 금지, 데이터 저장 금지\n- 휴대전화에서도 쓰기 쉽게') +
      '<h3>완성 예시</h3><p>메모장에 붙여 넣고 <code>calculator.html</code>로 저장한 뒤 브라우저로 여세요. 저장할 때 인코딩은 UTF-8로 합니다.</p>' + H.code(CALC) },
    { id: 'chart', type: 'article', title: '데이터 시각화', html:
      H.table(['보여 줄 것', '어울리는 그래프'], [['항목별 크기 비교', '막대그래프'], ['시간에 따른 변화', '선그래프'], ['정확한 값', '표']]) +
      H.code('샘플 CSV의 지역별 매출을 막대그래프로 보여 주는 HTML 파일을 만들어 줘.\n- 큰 값부터 정렬하고 축은 0에서 시작\n- 막대마다 값과 단위 표시\n- 색만으로 구분하지 않기\n- 외부 라이브러리 없이 작성\n- 그래프 아래에 전체 합계 표시') +
      '<p>결과가 서울 691,000원, 대구 377,000원, 부산 214,000원인지 확인하세요.</p>' },
    { id: 'tool', type: 'article', title: '웹 기반 업무 도구', html:
      '<p>처음에는 한 화면, 한 가지 기능으로 만듭니다.</p>' +
      H.list(['회의 준비 체크리스트', '단위 변환기', '가상 데이터로 만드는 일정표', '공지 문구의 글자 수 확인기']) +
      H.code('회의 준비 체크리스트를 HTML 파일 하나로 만들어 줘.\n- 항목 추가, 완료 표시, 삭제\n- 새로고침하면 사라져도 됨\n- 사용자가 입력한 글을 HTML로 실행하지 말고 글자로만 표시\n- 키보드로도 사용할 수 있게') +
      H.note('warn', '파일이 편리해도', '여러 사람이 실제 개인정보를 저장하는 도구에는 로그인, 권한, 백업, 보안 검토가 필요합니다. 담당 부서와 함께 만드세요.') },
    { id: 'improve', type: 'article', title: '코드 수정과 개선', html:
      H.table(['아쉬운 말', '도움이 되는 말'], [['안 돼', '사람 수에 0을 넣고 계산을 누르면 Infinity가 나와'], ['예쁘게 해 줘', '휴대전화에서 버튼 높이를 44px 이상으로 해 줘'], ['다 고쳐 줘', '빈칸 안내만 고치고 계산 방식은 그대로 둬']]) +
      H.code('다음 문제만 고쳐 줘.\n- 한 일: [순서]\n- 기대한 결과: [내용]\n- 실제 결과: [내용과 오류 메시지]\n먼저 원인을 설명하고, 바꾼 부분과 다시 시험할 방법을 알려 줘.') +
      '<p>잘 동작하는 버전은 복사해 둔 뒤 다음 수정을 시작합니다.</p>' },
    { id: 'verify', type: 'article', title: '결과물 검증', html:
      H.table(['시험 입력', '기대 결과'], [['30,000원, 3명', '1인당 10,000원, 더 걷는 금액 0원'], ['10,000원, 3명', '1인당 3,340원, 더 걷는 금액 20원'], ['10,000원, 0명', '안내 문구'], ['빈칸', '안내 문구'], ['-1,000원, 2명', '안내 문구']]) +
      '<h3>공유 전 체크</h3>' +
      H.list(['모든 버튼을 눌렀나요?', '휴대전화 크기에서도 보이나요?', '개발자 도구의 콘솔에 오류가 없나요?', '개인정보, 비밀번호, 내부 주소가 코드에 없나요?', '외부 사이트로 데이터를 보내지 않나요?', '다른 사람이 설명 없이 써 봤나요?']) },
    { id: 'cases', type: 'cases', title: '실제 사례', groups: [ { title: '작은 결과물부터', items: [
      { tag: '계산', name: '비용 나누기', desc: '정답을 쉽게 계산할 수 있어 첫 작품으로 좋습니다.' },
      { tag: '시각화', name: '샘플 매출 그래프', desc: '이미 확인한 합계와 비교할 수 있습니다.' },
      { tag: '사이트', name: '이 교육 사이트', desc: '서버 없이 HTML, CSS, JavaScript로 만들고 자동 테스트로 확인합니다.' }
    ] } ], note: '보기 좋은 화면과 정확한 기능은 따로 확인해야 합니다.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>만드는 순서</h3><div class="flow"><div>요구사항</div><span>→</span><div>첫 버전</div><span>→</span><div>시험</div><span>→</span><div>하나 수정</div><span>→</span><div>공유 점검</div></div>' +
      '<h3>웹페이지의 세 가지 역할</h3><div class="flow"><div>HTML<br>구조</div><span>+</span><div>CSS<br>모양</div><span>+</span><div>JavaScript<br>동작</div></div>' },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p09-test', 'p09-tool'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '사용자, 입력, 결과, 예외를 먼저 정합니다.', '한 화면, 한 가지 기능으로 시작합니다.', '문제는 한 일, 기대 결과, 실제 결과로 설명합니다.', '정답을 아는 값과 예외 입력으로 시험합니다.', '공유 전에 개인정보와 외부 전송을 확인합니다.'
    ] }
  ] };

  A.quizzes.m09 = [
    { q: '업무 도구를 만들기 전에 먼저 정할 것은?', options: ['애니메이션 개수', '사용자, 입력, 결과', '가장 긴 코드', '글꼴 10개'], answer: 1, explain: '누가 무엇을 넣고 어떤 결과를 얻는지가 기본 요구사항입니다.' },
    { q: 'JavaScript의 역할로 알맞은 것은?', options: ['버튼을 눌렀을 때 계산하는 동작', '종이 인쇄만 담당', '인터넷 속도 측정만 담당', '컴퓨터 전원 관리'], answer: 0, explain: '이 예제에서 JavaScript는 입력을 읽고 계산한 결과를 표시합니다.' },
    { q: '가장 도움이 되는 오류 설명은?', options: ['이상해', '안 돼', '빨리 고쳐', '사람 수에 0을 넣고 계산을 누르면 Infinity가 나와'], answer: 3, explain: '무엇을 했고 어떤 결과가 나왔는지 알면 원인을 찾기 쉽습니다.' },
    { q: '10,000원을 3명이 나누고 10원 단위로 올림하면 1인당 얼마인가요?', options: ['3,330원', '3,300원', '3,340원', '4,000원'], answer: 2, explain: '3,333.33...원을 10원 단위로 올리면 3,340원입니다.' },
    { q: '만든 HTML 파일을 공유하기 전에 확인할 것은?', options: ['파일 이름 길이만', '개인정보와 내부 주소가 코드에 있는지', '바탕화면 색상', '코드 줄 수가 많은지'], answer: 1, explain: '화면에 보이지 않아도 코드 안의 정보는 다른 사람이 볼 수 있습니다.' }
  ];

  A.practices['p09-test'] = {
    type: 'classify', title: '실습 1. 시험 결과 예상하기', purpose: '정상 입력과 예외 입력을 구분합니다.', method: '비용 나누기 도구의 기대 결과를 고르세요.',
    options: [{ value: 'calc', label: '계산 결과 표시' }, { value: 'guide', label: '안내 문구 표시' }],
    items: [
      { text: '30,000원, 3명', answer: 'calc', explain: '정상 입력입니다.' },
      { text: '10,000원, 0명', answer: 'guide', explain: '0명으로 나눌 수 없습니다.' },
      { text: '총금액 빈칸, 2명', answer: 'guide', explain: '금액이 필요합니다.' },
      { text: '0원, 2명', answer: 'calc', explain: '금액은 0 이상이므로 1인당 0원입니다.' },
      { text: '10,000원, 2.5명', answer: 'guide', explain: '사람 수는 정수여야 합니다.' }
    ], note: '요구사항이 달라지면 기대 결과도 달라집니다.'
  };
  A.practices['p09-tool'] = {
    type: 'rubric', title: '실습 2. 나만의 업무 도구 요청', purpose: '만들고 시험할 수 있는 요구사항을 씁니다.', method: '만들고 싶은 작은 도구를 쓰고, 점검한 프롬프트를 Claude에서 실행하세요.', placeholder: '예) 회의 준비 체크리스트를 만들어 줘...', minLength: 50,
    rules: [
      { label: '입력이나 사용자를 적었나요?', pattern: '입력|사용자|쓰는 사람|팀원|직원', hint: '누가 무엇을 넣는지 적으세요.' },
      { label: '결과나 기능을 적었나요?', pattern: '결과|표시|계산|추가|목록|그래프|변환', hint: '화면에 무엇이 나오는지 적으세요.' },
      { label: '예외나 조건을 적었나요?', pattern: '빈칸|0|음수|안내|금지|없이|말고|않', hint: '잘못된 입력과 금지 사항을 적으세요.' }
    ],
    modelAnswer: '팀원이 쓰는 회의 준비 체크리스트를 HTML 파일 하나로 만들어 줘. 할 일을 입력하면 목록에 추가하고 완료 표시를 할 수 있게 해 줘. 빈칸이면 안내 문구를 보여 주고, 외부 라이브러리와 데이터 저장 없이 만들어 줘.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
