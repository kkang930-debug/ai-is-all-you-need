/* MODULE 08 : 데이터 분석과 자동화. 코드 예제는 sample-sales.csv 로 실행해 확인한다 */
(function (A) {
  'use strict';
  var H = A.h;

  A.contents.m08 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      '표의 구조를 설명하고 엑셀 함수와 SQL을 요청할 수 있다.', '데이터를 지우지 않고 정제 규칙을 만들 수 있다.',
      'Python 코드를 작은 자료로 시험할 수 있다.', '승인, 기록, 중단 방법이 있는 자동화를 설계할 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: '함수', desc: '입력값을 받아 정해진 계산 결과를 돌려주는 기능입니다.' },
      { term: 'SQL', desc: '데이터베이스에 저장된 데이터를 조회하고 다루는 언어입니다.' },
      { term: '데이터 정제', desc: '형식, 빈값, 중복 등을 분석할 수 있게 정리하는 일입니다.' },
      { term: '디버깅', desc: '오류의 원인을 찾아 고치는 과정입니다.' },
      { term: '로그', desc: '언제 무엇을 처리했고 성공했는지 남긴 기록입니다.' }
    ] },
    { id: 'excel', type: 'article', title: '엑셀 함수 작성', html:
      '<p>열의 위치, 예시 행, 원하는 결과를 알려 주면 정확한 함수를 받기 쉽습니다.</p>' +
      H.code('엑셀 함수를 만들어 줘.\n- A열 날짜, B열 지역, F열 매출, 데이터는 2~9행\n- 2026년 1월 서울 매출 합계\n- 각 인수를 설명하고 확인할 정답 계산도 보여 줘') +
      '<h3>예시 결과</h3>' +
      H.code('=SUMIFS(F2:F9,B2:B9,"서울",A2:A9,">="&DATE(2026,1,1),A2:A9,"<"&DATE(2026,2,1))') +
      '<p>샘플 자료의 결과는 180,000 + 110,000 = <strong>290,000원</strong>입니다. A열이 텍스트가 아닌 날짜인지 확인하세요.</p>' },
    { id: 'sql', type: 'article', title: 'SQL 쿼리 생성', html:
      H.code('다음 표에서 지역별 매출을 구하는 조회용 SQL을 써 줘.\n- 표: sales(date, region, product, quantity, unit_price)\n- 데이터베이스: [종류와 버전]\n- SELECT만 사용하고 데이터를 바꾸지 마\n- 매출이 큰 순서로 정렬') +
      H.code('SELECT region, SUM(quantity * unit_price) AS revenue\nFROM sales\nGROUP BY region\nORDER BY revenue DESC;') +
      H.note('danger', '운영 데이터베이스', 'AI가 만든 SQL을 운영 환경에 바로 실행하지 마세요. 읽기 전용 계정이나 시험용 데이터에서 확인하고, UPDATE와 DELETE는 담당자의 검토가 필요합니다.') },
    { id: 'clean', type: 'article', title: '데이터 정제', html:
      H.table(['문제', '규칙 예시'], [['서울, 서울시', '같은 지역인지 확인한 뒤 "서울"로 통일'], ['2026/1/5, 26-01-05', 'YYYY-MM-DD로 통일'], ['빈 수량', '0으로 채우지 말고 확인 필요'], ['똑같은 행', '실제 중복인지 확인하고 후보만 표시']]) +
      H.code('첨부한 데이터를 바로 고치지 말고 문제 목록을 먼저 만들어 줘.\n열: 행 번호 | 현재 값 | 문제 | 제안 값 | 확인 필요 여부\n내가 승인하면 원본은 두고 새 파일에 반영해 줘.') },
    { id: 'python', type: 'article', title: 'Python 코드 생성', html:
      '<p>참고자료의 <code>sample-sales.csv</code>와 같은 폴더에서 실행하는 코드입니다. 추가 설치가 필요 없습니다.</p>' +
      H.code('import csv\nfrom collections import defaultdict\n\ntotals = defaultdict(int)\nwith open("sample-sales.csv", encoding="utf-8-sig", newline="") as f:\n    for row in csv.DictReader(f):\n        totals[row["region"]] += int(row["quantity"]) * int(row["unit_price"])\n\nfor region, revenue in sorted(totals.items(), key=lambda x: -x[1]):\n    print(f"{region}: {revenue:,}원")\nprint(f"합계: {sum(totals.values()):,}원")') +
      '<h3>예상 결과</h3>' + H.code('서울: 691,000원\n대구: 377,000원\n부산: 214,000원\n합계: 1,282,000원') +
      H.code('Python 코드를 만들어 줘.\n- 입력 파일은 읽기만 하고 결과는 새 파일에 저장\n- 같은 이름의 결과 파일이 있으면 덮어쓰지 말고 멈추기\n- 잘못된 값이 있는 행 번호 출력\n- 초보자도 이해하게 단계별 설명') },
    { id: 'debug', type: 'article', title: '코드 분석과 디버깅', html:
      H.code('아래 코드가 무엇을 하는지 먼저 설명해 줘. 그다음 오류의 원인을 찾고 가장 작은 수정만 제안해 줘.\n\n[기대한 결과]\n[실제 결과와 오류 메시지]\n[비밀번호와 개인정보를 지운 코드]') +
      H.list(['고치기 전에 같은 오류가 다시 나는지 확인합니다.', '한 번에 하나만 바꿉니다.', '정상값, 빈값, 잘못된 값으로 시험합니다.', '이해하지 못한 코드는 중요한 자료에 실행하지 않습니다.']) },
    { id: 'automation', type: 'article', title: '업무 자동화 설계', html:
      H.table(['설계 질문', '주간 매출 보고 예시'], [['언제 시작하나?', '매주 월요일 오전 9시'], ['입력은?', '읽기 전용 CSV'], ['무엇을 하나?', '집계와 보고서 초안 작성'], ['누가 승인하나?', '담당자가 합계 확인'], ['실패하면?', '중단하고 담당자에게 알림'], ['기록은?', '시각, 행 수, 합계, 오류']]) +
      H.code('[업무]의 자동화 설계안을 만들어 줘. 코드는 아직 쓰지 마.\n시작 조건, 입력, 처리, 출력, 승인 단계, 실패 시 행동, 로그, 중단 방법을 표로 정리해 줘.') },
    { id: 'cautions', type: 'article', title: '자동화 시 주의사항', html:
      H.list(['비밀번호와 API 키를 코드나 프롬프트에 직접 적지 않습니다.', '필요한 최소 권한만 줍니다.', '시험 환경에서 확인한 뒤 적용합니다.', '메일 발송, 삭제, 결제에는 승인 단계를 둡니다.', '같은 작업이 두 번 실행돼도 문제가 없는지 봅니다.', '담당자와 중단 방법을 정해 둡니다.']) +
      '<p>메일과 웹 자료 수집은 선택 과정 <a href="#/learn/m11/goals">MODULE 11</a>에서 더 자세히 다룹니다.</p>' },
    { id: 'cases', type: 'cases', title: '실제 사례', groups: [ { title: '도구 고르기', items: [
      { tag: '엑셀', name: '작은 표의 합계', desc: '담당자가 수식을 직접 확인할 수 있습니다.' },
      { tag: 'SQL', name: '데이터베이스 조회', desc: '읽기 전용 권한으로 필요한 열만 가져옵니다.' },
      { tag: 'Python', name: '여러 CSV 합치기', desc: '같은 규칙을 여러 파일에 반복합니다.' },
      { tag: '수동', name: '한 번뿐인 작은 작업', desc: '자동화를 만드는 시간이 더 길면 직접 하는 편이 낫습니다.' }
    ] } ], note: '자동화보다 먼저 업무 단계를 줄일 수 있는지 보세요.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>안전한 자동화</h3><div class="flow"><div>입력 점검</div><span>→</span><div>처리</div><span>→</span><div>합계 검산</div><span>→</span><div>사람 승인</div><span>→</span><div>실행·기록</div></div>' +
      '<h3>오류가 생기면</h3><div class="flow"><div>중단</div><span>→</span><div>기록</div><span>→</span><div>알림</div><span>→</span><div>원인 확인</div></div>' },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p08-tool', 'p08-design'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '표 구조와 예시를 주고 함수나 SQL을 요청합니다.', '원본은 두고 새 파일에 결과를 만듭니다.', '코드는 작은 자료와 알고 있는 정답으로 시험합니다.', '자동화에는 승인, 로그, 실패 처리, 중단 방법이 필요합니다.'
    ] }
  ] };

  A.quizzes.m08 = [
    { q: 'AI가 데이터를 지우는 코드(DELETE)를 만들었습니다. 알맞은 행동은?', options: ['실제 자료에 바로 실행한다', '담당자와 검토하고 시험 환경에서 먼저 확인한다', '두 번 실행한다', '조건을 지우고 실행한다'], answer: 1, explain: '삭제는 되돌리기 어려우므로 검토, 백업, 시험이 필요합니다.' },
    { q: '빈 수량을 정제하는 방법으로 알맞은 것은?', options: ['모두 0으로 바꾼다', '평균으로 바로 채운다', '아무 말 없이 삭제한다', '의미를 확인하고 처리 규칙을 정한다'], answer: 3, explain: '빈값은 0, 누락, 해당 없음 등 뜻이 다를 수 있습니다.' },
    { q: '코드를 처음 시험할 때 가장 좋은 자료는?', options: ['정답을 아는 작은 가상 데이터', '유일한 원본', '전체 고객 정보', '비밀번호가 있는 파일'], answer: 0, explain: '정답과 비교할 수 있고 문제가 생겨도 피해가 작습니다.' },
    { q: '자동화 로그에 남기기 알맞은 것은?', options: ['비밀번호', '고객 카드번호', '실행 시각, 처리 건수, 오류', '인증번호'], answer: 2, explain: '민감 정보 없이 무슨 일이 있었는지 확인할 기록이 필요합니다.' },
    { q: '자동화보다 직접 처리하는 편이 나을 수 있는 경우는?', options: ['매일 수백 번 반복하는 작업', '한 번뿐인 3분짜리 작업', '규칙이 같은 파일 500개', '매주 같은 집계'], answer: 1, explain: '만들고 검증하는 시간이 직접 처리하는 시간보다 길 수 있습니다.' }
  ];

  A.practices['p08-tool'] = {
    type: 'classify', title: '실습 1. 어울리는 도구 고르기', purpose: '상황에 맞는 처리 방법을 고릅니다.', method: '가장 어울리는 방법을 고르고 [실행하기]를 누르세요.',
    options: [{ value: 'excel', label: '엑셀 함수' }, { value: 'sql', label: 'SQL' }, { value: 'python', label: 'Python' }, { value: 'manual', label: '직접 처리' }],
    items: [
      { text: '엑셀 표 하나에서 지역별 합계 구하기', answer: 'excel', explain: 'SUMIFS로 계산하고 바로 확인할 수 있습니다.' },
      { text: '사내 DB에서 허용된 주문 데이터 조회하기', answer: 'sql', explain: '읽기 전용 SELECT가 어울립니다.' },
      { text: '매주 CSV 100개를 같은 규칙으로 합치기', answer: 'python', explain: '여러 파일에 반복되는 규칙입니다.' },
      { text: '오타 한 글자 고치기', answer: 'manual', explain: '직접 고치는 편이 빠릅니다.' }
    ], note: '회사 환경에 따라 다른 도구가 더 나을 수 있습니다.'
  };
  A.practices['p08-design'] = {
    type: 'rubric', title: '실습 2. 자동화 설계하기', purpose: '안전장치가 있는 자동화를 설계합니다.', method: '가상의 반복 업무 자동화를 2~4문장으로 설계하세요.', placeholder: '예) 매주 월요일 CSV를 읽어...', minLength: 40,
    rules: [
      { label: '시작 조건이나 입력을 적었나요?', pattern: '매일|매주|매월|입력|파일|CSV|자료', hint: '언제 무엇으로 시작하는지 적으세요.' },
      { label: '승인이나 검토를 적었나요?', pattern: '승인|검토|확인|담당자', hint: '사람이 확인할 단계를 적으세요.' },
      { label: '실패나 기록을 적었나요?', pattern: '실패|오류|중단|멈추|로그|기록|알림', hint: '문제가 생겼을 때 할 일을 적으세요.' }
    ],
    modelAnswer: '매주 월요일 읽기 전용 CSV로 매출 보고서 초안을 만든다. 행 수와 합계를 검산하고 담당자가 승인한 뒤 공유한다. 오류가 있으면 중단하고 알림을 보내며, 실행 시각과 처리 건수를 로그에 남긴다.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
