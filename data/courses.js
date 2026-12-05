/* data/courses.js — 과정/모듈 메타데이터.
 * 모듈을 추가하면 진행률(전체/과정별)이 자동으로 다시 계산됩니다.
 * minutes는 '예상 소요 시간'입니다. */
(function (A) {
  'use strict';

  A.courses = [
    {
      id: 'c01', no: '01', title: 'AI Fundamentals',
      subtitle: 'AI가 무엇인지, 어떻게 작동하는지 이해하는 과정',
      modules: [
        { id: 'm01', no: 1, title: 'AI와 생성형 AI', minutes: 40, deep: ['concepts'],
          gist: '머신러닝은 데이터에서 패턴을 배우고, 생성형 AI는 배운 것으로 새 글과 그림을 만듭니다.',
          summary: 'AI·머신러닝·딥러닝·생성형 AI의 관계와 차이를 이해합니다.',
          topics: ['인공지능이란 무엇인가?', 'AI의 발전 과정', '머신러닝과 딥러닝', '생성형 AI의 개념', '기존 AI와 생성형 AI의 차이', '생활·업무 활용 사례'] },
        { id: 'm02', no: 2, title: 'LLM의 작동 원리', minutes: 40, deep: ['concepts', 'embedding', 'attention', 'generation', 'cases', 'visual'],
          gist: 'AI는 다음에 올 말을 확률로 하나씩 골라 이어 씁니다.',
          summary: 'AI가 다음 말을 골라 이어 쓰는 원리를 직접 눌러 보며 배웁니다.',
          topics: ['LLM이란 무엇인가?', 'Token의 개념', 'Embedding의 개념', 'Transformer와 Attention', 'Next Token Prediction', '다음 토큰 뽑기 체험', 'Context Window와 대화 맥락', '맥락 쌓임 체험', '답변 생성 과정'] },
        { id: 'm03', no: 3, title: 'AI의 가능성과 한계', minutes: 45, deep: ['concepts', 'why-wrong', 'freshness', 'responsible', 'cases', 'visual'],
          gist: 'AI는 틀려도 자신 있게 말합니다. 중요한 것은 원본에서 확인하세요.',
          summary: '환각과 한계를 이해하고, 안전하게 검증하며 쓰는 방법을 익힙니다.',
          topics: ['잘하는 일과 못하는 일', 'Hallucination(환각)', '틀린 답변을 만드는 이유', 'AI의 특성과 오해', '대화와 학습', '한 방향 생성', '맞장구 경향', '최신 정보와 학습 데이터', '개인정보·업무 데이터 보안', '결과물 검증 방법', '올바른 활용법'] }
      ]
    },
    {
      id: 'c02', no: '02', title: 'Claude Mastery',
      subtitle: 'Claude를 실제 업무에 활용하는 방법을 학습하는 과정',
      modules: [
        { id: 'm04', no: 4, title: 'Claude 시작하기', minutes: 40, deep: ['concepts', 'claude-code', 'cases', 'visual'],
          gist: '대화로 시작하고, 자주 쓰는 자료는 Projects에 모으세요.',
          summary: 'Claude의 기본 사용법과 주요 기능을 공식 문서 기준으로 익힙니다.',
          topics: ['Claude 소개', '기본 사용법', '모델 선택과 차이', '대화 관리', 'Projects', '파일 업로드·분석', 'Artifacts', '사용 시 주의사항'] },
        { id: 'm05', no: 5, title: '프롬프트 엔지니어링', minutes: 45, deep: ['concepts', 'cases', 'visual'],
          gist: '처음 온 동료에게 일을 맡기듯 상황, 할 일, 형식을 알려 주세요.',
          summary: '역할·맥락·과업·제약·형식·예시로 좋은 프롬프트를 작성합니다.',
          topics: ['프롬프트란?', '좋은 질문 vs 나쁜 질문', 'Role', 'Context', 'Task', 'Constraint', 'Output 형식', 'Example', '단계별 개선', '작성 실습'] },
        { id: 'm06', no: 6, title: '문서와 데이터 활용', minutes: 45, deep: ['concepts', 'excel', 'cases', 'visual'],
          gist: '요약은 쪽 번호로, 숫자는 다시 계산해서 확인하세요.',
          summary: '문서 요약·비교, 보고서, 회의록, CSV 분석과 결과 검증을 다룹니다.',
          topics: ['PDF 요약', '여러 문서 비교', '보고서 작성', '회의록 정리', 'CSV 데이터 분석', '엑셀 업무 활용', '결과 해석', '결과 검증'] }
      ]
    },
    {
      id: 'c03', no: '03', title: 'AI in Practice',
      subtitle: '실제 업무에 AI를 적용하는 과정',
      modules: [
        { id: 'm07', no: 7, title: '업무 생산성 향상', minutes: 40, deep: ['concepts', 'cases', 'visual'],
          gist: '자주 반복하고 확인하기 쉬운 일부터 맡기세요.',
          summary: '이메일·보고서·자료 조사 등 반복 업무에 AI를 적용합니다.',
          topics: ['이메일 작성', '보고서 작성', '회의록 정리', '자료 조사', 'AI 나눠 쓰기와 크로스 체크', '반복 업무 개선', '업무 프로세스 분석', '개선 사례'] },
        { id: 'm08', no: 8, title: '데이터 분석과 자동화', minutes: 40, deep: ['sql', 'python', 'debug', 'cases', 'visual'],
          gist: '원본은 그대로 두고, 작은 연습 자료로 먼저 시험하세요.',
          summary: '엑셀 함수, SQL, Python 코드 생성과 자동화 설계를 다룹니다.',
          topics: ['엑셀 함수 작성', 'SQL 쿼리 생성', '데이터 정제', 'Python 코드 생성', '코드 분석·디버깅', '업무 자동화 설계', '자동화 시 주의사항'] },
        { id: 'm09', no: 9, title: 'Claude와 함께 결과물 만들기', minutes: 50, deep: ['chart', 'tool', 'cases', 'visual'],
          gist: '누가 무엇을 넣고 무엇을 얻는지 정하면 작은 도구를 만들 수 있습니다.',
          summary: 'Claude와 함께 간단한 업무용 웹 도구를 만들고 검증합니다.',
          topics: ['HTML 제작', '업무용 계산기', '데이터 시각화', '웹 기반 업무 도구', '코드 수정·개선', '결과물 검증'] }
      ]
    },
    {
      /* optional 모듈은 전체 진행률 계산에서 제외된다 (progress.js) */
      id: 'c04', no: '04', title: 'Claude Code in Action (선택)',
      subtitle: '파일 정리, 웹 작업, 게임 만들기, 실제 대화, Skills·MCP 연결로 Claude Code를 익히는 선택 과정',
      modules: [
        { id: 'm10', no: 10, title: 'Claude Code로 파일 정리', minutes: 45, deep: ['concepts', 'cases', 'visual'],
          gist: '계획을 먼저 보고, 조금만 시험한 뒤 맡기세요.', optional: true,
          summary: '영수증과 바탕화면 정리 예제로 안전한 파일 작업을 익힙니다.',
          topics: ['파일 작업 안전 규칙', '영수증 사진 정리', '결과 검증', '바탕화면 정리'] },
        { id: 'm11', no: 11, title: '웹 작업 자동화', minutes: 50, deep: ['concepts', 'cases', 'visual'],
          gist: '보내기 같은 되돌리기 어려운 행동은 사람이 승인하세요.', optional: true,
          summary: '메일 작성·발송과 웹 자료 수집을 안전하게 맡기는 방법을 익힙니다.',
          topics: ['브라우저 연결', '메일 작성과 발송', '크롤링 전 확인', '웹 자료 수집', '프롬프트 인젝션'] },
        { id: 'm12', no: 12, title: '캐릭터 웹게임 만들기', minutes: 45, deep: ['concepts', 'cases', 'visual'],
          gist: '캐릭터와 규칙을 정하고, 하나씩 바꾸며 만드세요.', optional: true,
          summary: '나만의 캐릭터로 아이와 함께 즐길 간단한 웹게임을 만듭니다.',
          topics: ['게임 플레이', '캐릭터 만들기', '게임 규칙', 'Claude로 구현', '내 게임으로 바꾸기'] },
        { id: 'm13', no: 13, title: '실제 대화로 배우는 프롬프트', minutes: 40, deep: ['concepts', 'cases', 'patterns'],
          gist: '맞춤법보다 무엇을, 왜, 어디까지가 중요합니다.', optional: true,
          summary: '이 사이트를 만들며 실제로 보낸 요청으로 오해를 줄이는 말하기를 배웁니다.',
          topics: ['이 모듈을 읽는 법', 'AI가 오해하기 쉬운 요청', '맡기고 하나씩 더하기', '자리 비울 때 맡기기', '할 수 있는지 묻고 의심하기', '그림 그리듯 말하기', '배운 것을 나누기'] },
        { id: 'm14', no: 14, title: 'Skills·커넥터로 일 맡기기', minutes: 45, deep: ['concepts', 'schedule', 'cases', 'visual'],
          gist: '반복하는 일은 Skill로, 다른 서비스는 연결해서 읽기부터 시작하세요.', optional: true,
          summary: '회의록 Skill, 드라이브·슬랙 연결(MCP), Claude Design 발표 자료를 Claude Code와 Claude 앱에서 실습합니다.',
          topics: ['무엇을 언제 쓰나', '회의록 Skill 만들기', '드라이브 문서 요약', '커넥터와 MCP', '슬랙 연동', 'Claude Design 발표 자료', '예약 작업'] }
      ]
    }
  ];

  /* 헬퍼 */
  A.allModules = function () {
    var out = [];
    A.courses.forEach(function (c) {
      c.modules.forEach(function (m) { out.push({ module: m, course: c }); });
    });
    return out;
  };

  A.findModule = function (id) {
    var all = A.allModules();
    for (var i = 0; i < all.length; i++) {
      if (all[i].module.id === id) return all[i];
    }
    return null;
  };
})(window.AIYN = window.AIYN || {});
