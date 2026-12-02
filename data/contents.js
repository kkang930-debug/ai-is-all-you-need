/* data/contents.js — 모듈별 학습 콘텐츠.
 * 화면 렌더링 로직(js/ui.js)과 분리되어 있습니다.
 * page.type: goals | concepts | article | cases | visual | practice | quiz | summary | outline
 * draft: true 인 모듈은 아직 콘텐츠가 작성되지 않은 모듈입니다(학습 완료 처리 불가).
 * 본문 html 안에서는 사실/비유를 <span class="tag tag-fact">사실</span> / <span class="tag tag-analogy">비유</span> 로 구분합니다. */
(function (A) {
  'use strict';

  var FACT = '<span class="tag tag-fact">사실</span>';
  var ANALOGY = '<span class="tag tag-analogy">비유</span>';

  A.contents = {};

  /* ───────────── MODULE 01 : AI와 생성형 AI ───────────── */
  A.contents.m01 = {
    draft: false,
    pages: [
      {
        id: 'goals', type: 'goals', title: '학습 목표',
        items: [
          '인공지능(AI), 머신러닝, 딥러닝, 생성형 AI의 관계를 그림으로 설명할 수 있다.',
          '기존 AI(예측·분류형)와 생성형 AI의 차이를 구분할 수 있다.',
          'AI의 발전 흐름에서 생성형 AI가 대중화된 배경을 이해한다.',
          '생활과 업무에서 AI가 쓰이는 사례를 3가지 이상 말할 수 있다.'
        ]
      },
      {
        id: 'concepts', type: 'concepts', title: '핵심 개념',
        cards: [
          { term: '인공지능 (AI)', desc: '사람이 하는 지능적인 작업(인식, 언어 이해, 판단 등)을 컴퓨터가 수행하게 하는 기술과 연구 분야 전체를 가리키는 넓은 말입니다.' },
          { term: '머신러닝', desc: '사람이 규칙을 일일이 코딩하는 대신, 사람이 정한 학습 방법으로 데이터에서 패턴을 찾아 예측·분류하는 방식입니다.' },
          { term: '딥러닝', desc: '여러 층으로 쌓은 인공신경망을 사용하는 머신러닝의 한 갈래입니다. 이미지·음성·언어처럼 복잡한 데이터에 강합니다.' },
          { term: '생성형 AI', desc: '학습한 패턴을 바탕으로 문장, 이미지, 코드, 음성 같은 새로운 결과물을 만들어내는 AI입니다.' },
          { term: '기존 AI (예측·분류형)', desc: '입력을 보고 분류하거나(스팸/정상), 숫자를 예측하거나(수요량), 추천하는 데 초점을 둔 AI입니다.' }
        ]
      },
      {
        id: 'what-is-ai', type: 'article', title: '인공지능이란 무엇인가?',
        html:
          '<p><strong>인공지능(AI, Artificial Intelligence)</strong>은 사람이 하는 지능적인 작업 — 보고, 듣고, 말을 이해하고, 판단하는 일 — 을 컴퓨터가 수행하도록 만드는 <strong>기술과 연구 분야를 통칭</strong>하는 넓은 말입니다.</p>' +
          '<p>하나의 제품 이름이 아니라 <strong>우산 같은 용어</strong>라는 점이 중요합니다. 스팸 메일 필터, 지도 앱의 도착 시간 예측, 번역기, 그리고 Claude 같은 대화형 AI가 모두 이 우산 아래에 있습니다.</p>' +
          '<h3>규칙 기반 vs 학습 기반</h3>' +
          '<p>컴퓨터가 일을 하게 만드는 방식은 크게 두 가지로 나눌 수 있습니다.</p>' +
          '<div class="table-wrap"><table class="table"><thead><tr><th>구분</th><th>규칙 기반</th><th>학습 기반 (머신러닝)</th></tr></thead><tbody>' +
          '<tr><td>방식</td><td>사람이 규칙을 직접 작성</td><td>데이터 속 패턴을 모델이 학습</td></tr>' +
          '<tr><td>스팸 메일 예시</td><td>"제목에 \'당첨\'이 있으면 스팸" 같은 규칙을 사람이 추가</td><td>스팸/정상 메일 수많은 예시에서 특징을 학습</td></tr>' +
          '<tr><td>장점</td><td>동작이 투명하고 예측 가능</td><td>규칙으로 적기 어려운 복잡한 패턴 처리</td></tr>' +
          '<tr><td>한계</td><td>예외가 늘수록 규칙이 폭발적으로 증가</td><td>학습 데이터에 없는 상황에서는 틀릴 수 있음</td></tr>' +
          '</tbody></table></div>' +
          '<div class="callout callout-note"><strong>알아둘 점</strong> · 우리가 쓰는 대부분의 AI는 "사람처럼 생각하는 기계"가 아니라 <strong>특정 작업을 잘하도록 만들어진 소프트웨어</strong>입니다. 이 코스에서는 이 점을 계속 기억해 주세요.</div>'
      },
      {
        id: 'history', type: 'article', title: 'AI의 발전 과정',
        html:
          '<p>AI는 하루아침에 나타난 기술이 아닙니다. 아래는 큰 흐름을 이해하기 위한 <strong>단순화된 연표</strong>입니다.</p>' +
          '<div class="table-wrap"><table class="table"><thead><tr><th>시기</th><th>흐름</th><th>핵심 내용</th></tr></thead><tbody>' +
          '<tr><td>1950년대</td><td>AI 분야의 출발</td><td>1956년 다트머스 회의를 AI 연구의 출발점으로 보는 시각이 일반적입니다. 논리와 규칙 중심의 접근이 주를 이뤘습니다.</td></tr>' +
          '<tr><td>1980년대</td><td>전문가 시스템</td><td>전문가의 지식을 규칙으로 입력해 판단을 흉내 내는 시스템이 산업에 쓰였습니다.</td></tr>' +
          '<tr><td>1990~2000년대</td><td>머신러닝 확산</td><td>데이터에서 패턴을 학습하는 방식이 검색, 추천, 스팸 필터 등에 널리 쓰였습니다.</td></tr>' +
          '<tr><td>2012년</td><td>딥러닝의 도약</td><td>이미지 인식 대회(ImageNet)에서 딥러닝 모델이 성능을 크게 끌어올리며 딥러닝이 주목받았습니다.</td></tr>' +
          '<tr><td>2017년</td><td>Transformer 등장</td><td>"Attention Is All You Need" 논문이 Transformer 구조를 제안했고, 이후 대형 언어 모델의 기반이 되었습니다. (이 교육 이름이 이 논문 제목에서 따온 말장난인 이유입니다.)</td></tr>' +
          '<tr><td>2022년 이후</td><td>생성형 AI 대중화</td><td>2022년 말 ChatGPT 공개를 계기로 일반 사용자에게 널리 알려졌고, 이후 Claude를 비롯한 여러 서비스가 등장했습니다.</td></tr>' +
          '</tbody></table></div>' +
          '<div class="callout callout-warn"><strong>주의</strong> · 시기 구분은 이해를 돕기 위한 단순화입니다. 실제로는 여러 흐름이 겹쳐서 발전했고, 각 방식이 지금도 함께 쓰입니다.</div>'
      },
      {
        id: 'ml-dl', type: 'article', title: '머신러닝과 딥러닝',
        html:
          '<h3>머신러닝</h3>' +
          '<p>머신러닝은 <strong>데이터로부터 패턴을 학습</strong>하는 방식입니다. 예를 들어 "정상/스팸 라벨이 붙은 메일 수만 통"을 보여주면, 모델이 스팸에 자주 나타나는 특징을 스스로 잡아냅니다. 정답 예시를 주고 학습시키는 방식(지도학습), 정답 없이 구조를 찾는 방식(비지도학습), 시행착오와 보상으로 배우는 방식(강화학습) 등이 있습니다.</p>' +
          '<p>' + ANALOGY + ' 규칙 기반이 "요리 레시피를 사람이 전부 적어 주는 것"이라면, 머신러닝은 "수많은 요리 결과를 맛보며 감을 익히게 하는 것"에 가깝습니다. (비유일 뿐, 모델이 맛을 보는 것은 아닙니다.)</p>' +
          '<h3>딥러닝</h3>' +
          '<p>딥러닝은 <strong>인공신경망</strong>을 여러 층(deep) 쌓아 학습하는 머신러닝의 한 갈래입니다. 인공신경망은 뇌의 신경세포에서 영감을 받은 <strong>수학적 모델</strong>로, 숫자들의 계산을 층층이 거쳐 입력을 출력으로 바꿉니다.</p>' +
          '<p>' + FACT + ' 층이 깊을수록 단순한 특징(선, 모서리)에서 복잡한 특징(얼굴, 문장의 의미)까지 단계적으로 배울 수 있어 이미지·음성·언어 같은 복잡한 데이터에서 강점을 보입니다.</p>' +
          '<div class="callout callout-warn"><strong>오해 주의</strong> · "신경망"이라는 이름 때문에 사람 뇌와 같은 방식으로 작동한다고 생각하기 쉽지만, 인공신경망은 뇌를 그대로 모사한 것이 아닙니다. 영감을 받은 수학적 도구로 이해해 주세요.</div>' +
          '<h3>포함 관계</h3>' +
          '<p><strong>AI ⊃ 머신러닝 ⊃ 딥러닝</strong> 순서로 범위가 좁아집니다. 딥러닝은 머신러닝의 일부이고, 머신러닝은 AI의 일부입니다. 다음 페이지의 그림에서 직접 확인해 보세요.</p>'
      },
      {
        id: 'gen-ai', type: 'article', title: '생성형 AI와 기존 AI의 차이',
        html:
          '<h3>생성형 AI란?</h3>' +
          '<p><strong>생성형 AI(Generative AI)</strong>는 학습한 데이터의 패턴을 바탕으로 <strong>새로운 결과물</strong>(문장, 이미지, 코드, 음성, 영상 등)을 만들어내는 AI입니다. 텍스트를 다루는 <strong>대형 언어 모델(LLM)</strong>이 대표적이며 Claude도 여기에 속합니다. (LLM의 작동 원리는 다음 모듈에서 자세히 다룹니다.)</p>' +
          '<p>' + FACT + ' 생성형 AI는 보통 저장된 문장을 찾아 그대로 복사하지 않습니다. (학습한 글 일부가 비슷하게 나오거나, 검색 기능으로 원문을 인용할 때도 있습니다.) 학습한 패턴을 바탕으로 <strong>그럴듯한 결과를 그때그때 만들어</strong>냅니다. 그래서 자연스럽지만 틀린 내용이 나올 수도 있습니다(모듈 03에서 다룸).</p>' +
          '<h3>비교표</h3>' +
          '<div class="table-wrap"><table class="table"><thead><tr><th>구분</th><th>기존 AI (예측·분류형)</th><th>생성형 AI</th></tr></thead><tbody>' +
          '<tr><td>주된 목적</td><td>분류, 예측, 추천</td><td>새로운 결과물 생성</td></tr>' +
          '<tr><td>출력 형태</td><td>라벨, 점수, 숫자</td><td>문장, 이미지, 코드 등</td></tr>' +
          '<tr><td>업무 예시</td><td>스팸 분류, 이상 거래 탐지, 수요 예측</td><td>초안 작성, 요약, 번역, 코드 작성</td></tr>' +
          '<tr><td>입력 방식</td><td>정해진 형식의 데이터</td><td>자연어 지시문(프롬프트)도 가능</td></tr>' +
          '<tr><td>정답 확인</td><td>정답/오답이 비교적 명확</td><td>그럴듯해 보여도 틀릴 수 있어 사람의 검증이 중요</td></tr>' +
          '</tbody></table></div>' +
          '<div class="callout callout-note"><strong>정리</strong> · 둘은 경쟁 관계가 아닙니다. 생성형 AI도 학습된 모델이고, 실제 업무에서는 두 종류가 함께 쓰입니다. 경계가 애매한 경우도 있어서, 이 비교는 "주된 쓰임새" 기준입니다.</div>'
      },
      {
        id: 'cases', type: 'cases', title: '실제 사례',
        groups: [
          { title: '생활 속 AI', items: [
            { kind: 'legacy', name: '스팸 메일 분류', desc: '받은 메일이 스팸인지 정상인지 자동으로 분류합니다.' },
            { kind: 'legacy', name: '지도 앱 도착 시간 예측', desc: '교통 데이터를 바탕으로 도착 예상 시간을 계산합니다.' },
            { kind: 'gen', name: '번역·요약', desc: '긴 글을 다른 언어로 옮기거나 핵심만 요약합니다.' },
            { kind: 'gen', name: '여행 계획 초안', desc: '조건을 말하면 일정 초안을 만들어 줍니다. (실제 운영 시간과 가격은 확인 필요)' }
          ] },
          { title: '업무 속 AI', items: [
            { kind: 'gen', name: '이메일 초안 작성', desc: '상황과 요점을 주면 공손한 문체의 초안을 만듭니다.' },
            { kind: 'gen', name: '회의록 정리', desc: '회의 메모에서 결정 사항과 할 일을 뽑아 정리합니다.' },
            { kind: 'gen', name: '코드 작성 보조', desc: '엑셀 함수나 SQL, 스크립트 초안을 작성합니다.' },
            { kind: 'legacy', name: '이상 거래 탐지', desc: '평소와 다른 패턴의 거래를 찾아냅니다.' },
            { kind: 'legacy', name: '수요 예측', desc: '과거 데이터로 입고량이나 판매량을 예측합니다.' }
          ] }
        ],
        note: '생성형 AI가 만든 결과는 반드시 사람이 검토해야 합니다. 특히 숫자, 날짜, 규정, 고유명사는 원본과 대조하세요.'
      },
      {
        id: 'visual', type: 'visual', title: '시각적 예제',
        html:
          '<p>아래 그림은 용어들의 <strong>포함 관계</strong>를 나타냅니다. 바깥쪽이 더 넓은 개념입니다.</p>' +
          '<div class="nest nest-ai"><div class="nest-title">인공지능 (AI)</div><div class="nest-sub">규칙 기반 시스템, 전문가 시스템, 머신러닝 등을 모두 포함</div>' +
          '<div class="nest nest-ml"><div class="nest-title">머신러닝</div><div class="nest-sub">데이터에서 패턴을 학습</div>' +
          '<div class="nest nest-dl"><div class="nest-title">딥러닝</div><div class="nest-sub">여러 층의 인공신경망 사용</div>' +
          '<div class="nest nest-gen"><div class="nest-title">생성형 AI (대형 언어 모델 등)</div><div class="nest-sub">현재의 생성형 AI는 주로 딥러닝 기반</div></div></div></div></div>' +
          '<div class="callout callout-warn"><strong>읽는 법</strong> · 생성형 AI는 현재 주로 딥러닝으로 만들어지기 때문에 안쪽에 그렸습니다. 반대로 모든 딥러닝이 생성형 AI인 것은 아닙니다(예: 이미지 속 물체를 분류하는 딥러닝 모델).</div>' +
          '<h3>한눈에 비교</h3>' +
          '<div class="compare">' +
          '<div><h4>기존 AI</h4><div class="flow"><div>입력<br>(메일)</div><span>→</span><div>모델</div><span>→</span><div>라벨<br>(스팸/정상)</div></div></div>' +
          '<div><h4>생성형 AI</h4><div class="flow"><div>입력<br>(지시문)</div><span>→</span><div>모델</div><span>→</span><div>새 결과물<br>(문장·코드)</div></div></div>' +
          '</div>'
      },
      {
        id: 'practice', type: 'practice', title: '직접 해보는 실습',
        practiceIds: ['p01-classify', 'p01-idea']
      },
      { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
      {
        id: 'summary', type: 'summary', title: '핵심 내용 요약',
        points: [
          'AI는 우산 같은 넓은 용어이고, 머신러닝은 그 일부, 딥러닝은 머신러닝의 일부입니다.',
          '머신러닝은 규칙을 사람이 쓰는 대신 데이터에서 패턴을 학습합니다.',
          '기존 AI는 분류·예측·추천, 생성형 AI는 새로운 결과물 생성이 주된 쓰임새입니다.',
          '생성형 AI는 학습한 패턴으로 그럴듯한 결과를 만들기 때문에 틀릴 수 있고, 사람의 검증이 필요합니다.',
          '2017년 Transformer 구조와 2022년 이후 대화형 서비스의 확산이 생성형 AI 대중화의 배경입니다.'
        ]
      }
    ]
  };

  /* ───────────── 콘텐츠 작성 예정 모듈 (작성한 모듈은 data/modules/ 에 있음) ───────────── */
  [].forEach(function (id) {
    A.contents[id] = {
      draft: true,
      pages: [{ id: 'outline', type: 'outline', title: '학습 개요' }]
    };
  });
})(window.AIYN = window.AIYN || {});
