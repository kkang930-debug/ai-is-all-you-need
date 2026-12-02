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
        { id: 'm01', no: 1, title: 'AI와 생성형 AI', minutes: 40,
          summary: 'AI·머신러닝·딥러닝·생성형 AI의 관계와 차이를 이해합니다.',
          topics: ['인공지능이란 무엇인가?', 'AI의 발전 과정', '머신러닝과 딥러닝', '생성형 AI의 개념', '기존 AI와 생성형 AI의 차이', '생활·업무 활용 사례'] },
        { id: 'm02', no: 2, title: 'LLM의 작동 원리', minutes: 50,
          summary: '토큰, 임베딩, 어텐션, 다음 토큰 예측으로 답변이 만들어지는 과정을 이해합니다.',
          topics: ['LLM이란 무엇인가?', 'Token의 개념', 'Embedding의 개념', 'Transformer와 Attention', 'Next Token Prediction', 'Context Window와 대화 맥락', '답변 생성 과정'] },
        { id: 'm03', no: 3, title: 'AI의 가능성과 한계', minutes: 40,
          summary: '환각과 한계를 이해하고, 안전하게 검증하며 쓰는 방법을 익힙니다.',
          topics: ['잘하는 일과 못하는 일', 'Hallucination(환각)', '틀린 답변을 만드는 이유', '최신 정보와 학습 데이터', '개인정보·업무 데이터 보안', '결과물 검증 방법', '올바른 활용법'] }
      ]
    },
    {
      id: 'c02', no: '02', title: 'Claude Mastery',
      subtitle: 'Claude를 실제 업무에 활용하는 방법을 학습하는 과정',
      modules: [
        { id: 'm04', no: 4, title: 'Claude 시작하기', minutes: 45,
          summary: 'Claude의 기본 사용법과 주요 기능을 공식 문서 기준으로 익힙니다.',
          topics: ['Claude 소개', '기본 사용법', '모델 선택과 차이', '대화 관리', 'Projects', '파일 업로드·분석', 'Artifacts', '사용 시 주의사항'] },
        { id: 'm05', no: 5, title: '프롬프트 엔지니어링', minutes: 60,
          summary: '역할·맥락·과업·제약·형식·예시로 좋은 프롬프트를 작성합니다.',
          topics: ['프롬프트란?', '좋은 질문 vs 나쁜 질문', 'Role', 'Context', 'Task', 'Constraint', 'Output 형식', 'Example', '단계별 개선', '작성 실습'] },
        { id: 'm06', no: 6, title: '문서와 데이터 활용', minutes: 60,
          summary: '문서 요약·비교, 보고서, 회의록, CSV 분석과 결과 검증을 다룹니다.',
          topics: ['PDF 요약', '여러 문서 비교', '보고서 작성', '회의록 정리', 'CSV 데이터 분석', '엑셀 업무 활용', '결과 해석', '결과 검증'] }
      ]
    },
    {
      id: 'c03', no: '03', title: 'AI in Practice',
      subtitle: '실제 업무에 AI를 적용하는 과정',
      modules: [
        { id: 'm07', no: 7, title: '업무 생산성 향상', minutes: 50,
          summary: '이메일·보고서·자료 조사 등 반복 업무에 AI를 적용합니다.',
          topics: ['이메일 작성', '보고서 작성', '회의록 정리', '자료 조사', '반복 업무 개선', '업무 프로세스 분석', '개선 사례'] },
        { id: 'm08', no: 8, title: '데이터 분석과 자동화', minutes: 60,
          summary: '엑셀 함수, SQL, Python 코드 생성과 자동화 설계를 다룹니다.',
          topics: ['엑셀 함수 작성', 'SQL 쿼리 생성', '데이터 정제', 'Python 코드 생성', '코드 분석·디버깅', '업무 자동화 설계', '자동화 시 주의사항'] },
        { id: 'm09', no: 9, title: 'Claude와 함께 결과물 만들기', minutes: 70,
          summary: 'Claude와 함께 간단한 업무용 웹 도구를 만들고 검증합니다.',
          topics: ['HTML 제작', '업무용 계산기', '데이터 시각화', '웹 기반 업무 도구', '코드 수정·개선', '결과물 검증'] }
      ]
    },
    {
      /* optional 모듈은 전체 진행률 계산에서 제외된다 (progress.js) */
      id: 'c04', no: '04', title: 'Claude Code in Action (선택)',
      subtitle: '파일 정리, 웹 작업, 게임 만들기를 실습하는 선택 과정',
      modules: [
        { id: 'm10', no: 10, title: 'Claude Code로 파일 정리', minutes: 50, optional: true,
          summary: '영수증과 바탕화면 정리 예제로 안전한 파일 작업을 익힙니다.',
          topics: ['파일 작업 안전 규칙', '영수증 사진 정리', '결과 검증', '바탕화면 정리'] },
        { id: 'm11', no: 11, title: '웹 작업 자동화', minutes: 60, optional: true,
          summary: '메일 작성·발송과 웹 자료 수집을 안전하게 맡기는 방법을 익힙니다.',
          topics: ['브라우저 연결', '메일 작성과 발송', '크롤링 전 확인', '웹 자료 수집', '프롬프트 인젝션'] },
        { id: 'm12', no: 12, title: '캐릭터 웹게임 만들기', minutes: 50, optional: true,
          summary: '나만의 캐릭터로 아이와 함께 즐길 간단한 웹게임을 만듭니다.',
          topics: ['게임 플레이', '캐릭터 만들기', '게임 규칙', 'Claude로 구현', '내 게임으로 바꾸기'] }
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
