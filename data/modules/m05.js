/* MODULE 05 : 프롬프트 엔지니어링 */
(function (A) {
  'use strict';
  var H = A.h;

  A.contents.m05 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      '역할, 맥락, 과업, 제약, 형식, 예시의 쓰임을 설명할 수 있다.',
      '모호한 요청을 구체적인 요청으로 바꿀 수 있다.',
      '결과를 보고 한 단계씩 개선할 수 있다.',
      '반복해서 쓸 업무 프롬프트를 만들 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: 'Role (역할)', desc: 'AI가 어떤 관점과 말투로 답할지 정합니다.' },
      { term: 'Context (맥락)', desc: '배경, 독자, 목적, 참고 자료입니다.' },
      { term: 'Task (과업)', desc: 'AI가 해야 할 일입니다.' },
      { term: 'Constraint (제약)', desc: '분량, 금지 사항, 기준입니다.' },
      { term: 'Output (형식)', desc: '표, 목록, 메일처럼 원하는 결과의 모양입니다.' },
      { term: 'Example (예시)', desc: '원하는 입력과 출력의 견본입니다.' }
    ] },
    { id: 'what', type: 'article', title: '프롬프트란?', html:
      '<p>프롬프트는 AI에게 주는 지시, 질문, 자료를 모두 포함합니다. 마법의 문장을 외우기보다 <strong>처음 온 동료에게 일을 맡기듯</strong> 필요한 정보를 주는 것이 중요합니다.</p>' +
      '<p>모든 요소를 항상 넣을 필요는 없습니다. 간단한 일은 과업과 형식만으로 충분하고, 중요한 일일수록 맥락과 제약을 더합니다.</p>' +
      H.source([['프롬프트 엔지니어링 개요', 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview']]) },
    { id: 'compare', type: 'article', title: '좋은 질문과 나쁜 질문', html:
      H.table(['모호한 요청', '구체적인 요청'], [['회의록 정리해 줘', '메모를 결정 사항, 담당자별 할 일, 미해결 이슈로 나눠 줘'], ['메일 좀 써 줘', '납기가 이틀 늦어진 사실을 거래처에 알리는 메일을 5문장으로 써 줘'], ['더 좋게 고쳐 줘', '전문 용어를 줄이고 첫 문장에 결론이 오게 고쳐 줘']]) +
      '<p>"좋게", "적당히", "깔끔하게"를 보면 스스로 물어보세요. <strong>무엇을 보면 잘됐다고 할 수 있나?</strong></p>' },
    { id: 'role-context', type: 'article', title: 'Role과 Context', html:
      '<h3>Role</h3><p>역할은 <strong>말투와 관점</strong>을 맞추는 데 씁니다. <strong>더 똑똑하게 만드는 주문은 아닙니다.</strong></p>' +
      H.table(['기대', '실제'], [['친절한 안내문 말투, 면접관 시점의 질문', '도움이 될 수 있음'], ['"세계 최고 전문가"라고 쓰면 사실을 더 잘 맞힘', '기대하기 어려움'], ['"변호사처럼"이라고 쓰면 자격이나 책임이 생김', '생기지 않음']]) +
      '<p>' + H.FACT + ' 2024년에 발표된 연구에서 162가지 역할을 사실 질문 2,410개로 시험했더니, 역할을 넣어도 정확도가 대체로 나아지지 않거나 조금 나빠졌습니다. 당시 모델 4개 계열의 결과입니다. Claude 공식 문서는 역할이 동작과 말투를 용도에 맞추는 데 도움이 된다고 안내합니다.</p>' +
      H.note('note', '우선순위', '시간이 없다면 역할보다 맥락, 할 일, 예시를 먼저 구체적으로 쓰세요.') +
      H.source([['역할 효과 연구', 'https://aclanthology.org/2024.findings-emnlp.888/'], ['Claude 프롬프트 모범 사례', 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices']]) +
      H.code('너는 처음 입사한 직원을 돕는 친절한 총무 담당자야.') +
      '<h3>Context</h3><p>누가, 왜, 어떤 상황에서 쓰는지 알려 줍니다.</p>' +
      H.code('독자는 AI를 처음 쓰는 영업팀 직원 15명이야. 30분짜리 교육 전에 읽을 안내문이고, 목적은 준비물을 빠뜨리지 않게 하는 거야.') },
    { id: 'task-constraint', type: 'article', title: 'Task와 Constraint', html:
      '<h3>Task</h3><p>한 문장에 여러 일을 섞지 말고 순서대로 적습니다.</p>' +
      H.code('1. 메모에서 결정 사항을 찾아 줘.\n2. 담당자와 기한을 연결해 줘.\n3. 빠진 정보는 질문 목록으로 만들어 줘.') +
      '<h3>Constraint</h3><p>금지 사항만 적기보다 대신 할 행동을 함께 적으면 분명해집니다.</p>' +
      H.table(['아쉬운 제약', '나은 제약'], [['추측하지 마', '자료에 없으면 "확인 필요"라고 써 줘'], ['너무 길지 않게', '200자 이내로 써 줘'], ['어렵지 않게', '전문 용어가 나오면 괄호로 풀어 줘']]) },
    { id: 'output-example', type: 'article', title: 'Output 형식과 Example', html:
      '<h3>Output</h3>' + H.code('다음 열이 있는 표로 정리해 줘: 할 일 | 담당자 | 기한 | 근거 문장') +
      '<h3>Example</h3><p>분류 기준이나 문체를 맞출 때 예시가 특히 유용합니다. 예시가 한쪽으로 치우치면 결과도 따라갈 수 있습니다.</p>' +
      H.code('고객 의견을 배송 / 품질 / 문의 중 하나로 분류해 줘. 애매하면 "확인 필요"로 표시해 줘.\n\n예시\n"상자가 이틀 늦게 왔어요" → 배송\n"손잡이가 흔들려요" → 품질\n"매장 운영 시간이 궁금해요" → 문의\n\n분류할 의견\n"뚜껑이 잘 닫히지 않아요"') +
      '<p>긴 자료는 지시와 자료를 구분해서 넣으세요.</p>' +
      H.code('아래 <메모> 안의 내용만 요약해 줘.\n\n<메모>\n[내용]\n</메모>') },
    { id: 'improve', type: 'article', title: '단계별 질문과 결과 개선', html:
      '<h3>처음</h3>' + H.code('교육 안내문 써 줘.') +
      '<h3>맥락과 형식 추가</h3>' + H.code('AI를 처음 쓰는 직원에게 보낼 30분 교육 안내문을 써 줘. 일시, 장소, 준비물을 목록으로 넣어 줘.') +
      '<h3>제약 추가</h3>' + H.code('AI를 처음 쓰는 직원에게 보낼 30분 교육 안내문을 써 줘.\n- 일시, 장소, 준비물을 목록으로 정리\n- 모르는 정보는 [확인 필요]로 표시\n- 회사 기밀을 입력하지 말라는 안내 포함\n- 200자 이내, 친절한 말투') +
      '<h3>결과를 보고 수정</h3>' + H.code('준비물이 눈에 띄지 않아. 준비물을 제목 바로 아래로 옮기고 나머지는 그대로 둬.') +
      H.note('note', '한 번에 하나씩', '한 번에 하나씩 바꾸면 무엇이 효과적이었는지 알 수 있습니다.') },
    { id: 'template', type: 'article', title: '업무용 프롬프트 틀', html:
      H.code('[맥락]\n독자는 ___이고 목적은 ___이야.\n\n[할 일]\n1. ___\n2. ___\n\n[제약]\n- 자료에 없으면 "확인 필요"로 표시\n- 분량은 ___ 이내\n\n[형식]\n___ 형식으로 작성\n\n[역할] (선택: 말투나 관점이 필요할 때)\n너는 ___이야.\n\n[자료]\n___') +
      '<h3>시작하기 전에 질문받기</h3>' + H.code('작업을 시작하기 전에 결과에 큰 영향을 주는 정보가 빠졌다면 최대 3개만 질문해 줘.') },
    { id: 'cases', type: 'cases', title: '실제 사례', groups: [
      { title: '요소를 더하면 달라지는 점', items: [
        { tag: 'Context', name: '제품 소개', desc: '독자가 개발자인지 구매 담당자인지에 따라 강조할 내용이 달라집니다.' },
        { tag: 'Constraint', name: '회의록', desc: '없는 내용은 확인 필요로 표시하게 해 추측을 줄입니다.' },
        { tag: 'Output', name: '업무 보고', desc: '표의 열을 정해 매주 같은 모양으로 만듭니다.' },
        { tag: 'Example', name: '고객 의견 분류', desc: '분류 견본을 주어 기준을 맞춥니다.' }
      ] }
    ], note: '프롬프트가 좋아도 결과 검증은 필요합니다.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>개선 순환</h3><div class="flow"><div>요청</div><span>→</span><div>결과 확인</div><span>→</span><div>부족한 점<br>찾기</div><span>→</span><div>하나 수정</div></div>' +
      '<h3>어디를 고칠까?</h3>' + H.table(['문제', '고칠 요소'], [['독자에게 너무 어렵다', 'Context'], ['할 일이 빠졌다', 'Task'], ['너무 길다', 'Constraint'], ['표가 아니다', 'Output'], ['분류 기준이 다르다', 'Example']]) },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p05-parts', 'p05-write'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '필요한 만큼 역할, 맥락, 과업, 제약, 형식, 예시를 넣습니다.',
      '"좋게" 대신 확인할 수 있는 기준을 적습니다.',
      '금지 사항에는 대신 할 행동을 함께 적습니다.',
      '결과를 보고 한 번에 하나씩 고칩니다.',
      '역할은 말투와 관점을 맞추는 선택 요소이며, 정확도나 자격을 보장하지 않습니다.'
    ] }
  ] };

  A.quizzes.m05 = [
    { q: '"독자는 신입 직원이고 첫날 읽을 안내문이야"는 어떤 요소인가요?', options: ['Example', 'Output', 'Context', 'Role'], answer: 2, explain: '독자와 사용 상황을 알려 주는 맥락입니다.' },
    { q: '가장 구체적인 요청은?', options: ['알아서 잘 써 줘', '전 직원용 점검 안내문을 3문장으로 쓰고 모르는 시간은 [확인 필요]로 표시해 줘', '안내문 멋지게', '짧고 좋게 부탁해'], answer: 1, explain: '독자, 할 일, 분량, 모르는 정보의 처리 방법이 있습니다.' },
    { q: '분류 기준을 맞추는 데 특히 도움이 되는 것은?', options: ['분류 예시', '느낌표 추가', '같은 문장 반복', '글꼴 변경'], answer: 0, explain: '입력과 원하는 분류를 견본으로 보여 주면 기준이 분명해집니다.' },
    { q: '"의사처럼 답해 줘"에 대한 설명으로 옳은 것은?', options: ['의사 면허가 생긴다', '진단이 정확해진다고 보장한다', '전문가 확인이 필요 없어진다', '관점과 말투에 영향을 줄 수 있지만 자격이나 정확성을 보장하지 않는다'], answer: 3, explain: '역할 지정은 실제 자격이나 책임을 만들지 않습니다.' },
    { q: '결과가 너무 길 때 가장 먼저 할 수정은?', options: ['모든 조건을 지운다', '새 컴퓨터를 산다', '원하는 분량을 숫자로 적는다', '역할을 여러 개 넣는다'], answer: 2, explain: '200자 이내처럼 확인할 수 있는 제약을 추가합니다.' }
  ];

  A.practices['p05-parts'] = {
    type: 'classify', title: '실습 1. 프롬프트 요소 찾기', purpose: '문장이 어떤 역할을 하는지 구분합니다.',
    method: '각 문장에 맞는 요소를 고르고 [실행하기]를 누르세요.',
    options: [{ value: 'role', label: 'Role' }, { value: 'context', label: 'Context' }, { value: 'task', label: 'Task' }, { value: 'constraint', label: 'Constraint' }, { value: 'output', label: 'Output' }],
    items: [
      { text: '너는 친절한 교육 담당자야.', answer: 'role', explain: '관점과 말투를 정합니다.' },
      { text: '독자는 AI를 처음 쓰는 직원이야.', answer: 'context', explain: '독자에 관한 배경입니다.' },
      { text: '아래 메모를 요약해 줘.', answer: 'task', explain: '해야 할 일입니다.' },
      { text: '메모에 없는 내용은 추가하지 마.', answer: 'constraint', explain: '지켜야 할 조건입니다.' },
      { text: '할 일과 기한이 있는 표로 보여 줘.', answer: 'output', explain: '결과의 형식입니다.' }
    ], note: '실제 문장은 여러 요소를 함께 담을 수 있습니다.'
  };
  A.practices['p05-write'] = {
    type: 'rubric', title: '실습 2. 업무 프롬프트 작성', purpose: '맥락, 과업, 제약, 형식이 있는 요청을 씁니다.',
    method: '가상의 업무로 프롬프트를 쓰고 점검한 뒤 claude.ai에서 실행해 보세요. 결과를 보고 한 가지를 고쳐 다시 실행합니다.', placeholder: '예) 독자는 신입 직원이야. 아래 메모를...', minLength: 50,
    rules: [
      { label: '맥락을 적었나요?', pattern: '독자|대상|목적|상황|에게|위해', hint: '누가 왜 쓰는지 적으세요.' },
      { label: '과업을 적었나요?', pattern: '작성|요약|정리|분류|비교|만들|써 ?줘|번역', hint: '할 일을 동사로 적으세요.' },
      { label: '제약을 적었나요?', pattern: '이내|이하|확인 필요|하지 마|말고|않|만 사용', hint: '분량이나 지킬 조건을 적으세요.' },
      { label: '형식을 적었나요?', pattern: '표|목록|항목|문장|메일|제목|열', hint: '결과의 모양을 적으세요.' }
    ],
    modelAnswer: '독자는 회의에 참석하지 못한 팀원이야. 아래 가상 메모를 요약해 줘. 할 일, 담당자, 기한이 있는 표로 만들고, 메모에 없는 내용은 추측하지 말고 "확인 필요"로 표시해 줘. 마지막 설명은 2문장 이내로 써 줘.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
