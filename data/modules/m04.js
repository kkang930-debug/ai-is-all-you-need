/* MODULE 04 : Claude 시작하기. 기능·요금제는 공식 문서로 확인한 내용만 쓴다(확인일 표기). */
(function (A) {
  'use strict';
  var H = A.h;

  A.contents.m04 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      'Claude에서 대화를 시작하고 후속 질문으로 결과를 다듬을 수 있다.',
      '모델 선택기, Projects, 파일 업로드, Artifacts의 쓰임새를 구분할 수 있다.',
      '대화 관리와 개인정보 설정을 확인할 수 있다.',
      '(선택) Claude Code가 무엇이고 어떻게 설치하는지 설명할 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: 'Claude', desc: 'Anthropic이 만든 AI 어시스턴트입니다. 웹, 데스크톱 앱, 모바일 앱에서 대화하며 쓸 수 있습니다.' },
      { term: '모델', desc: '답변을 만드는 AI의 종류입니다. 쓸 수 있는 모델은 요금제와 시점에 따라 달라집니다.' },
      { term: 'Projects', desc: '한 주제의 대화, 참고 파일, 지침을 모아 두는 작업 공간입니다.' },
      { term: 'Artifacts', desc: '문서, 발표 자료, 작은 도구처럼 대화 옆에 따로 열리는 결과물입니다.' },
      { term: '시크릿 대화', desc: '대화 기록과 메모리에 저장되지 않는 임시 대화(Incognito chat)입니다.' },
      { term: 'Claude Code', desc: '내 컴퓨터의 폴더에서 파일을 읽고 고치고 명령을 실행하는 작업형 도구입니다.' }
    ] },
    { id: 'first-chat', type: 'article', title: 'Claude 소개와 기본 사용법', html:
      '<p>Claude는 <a href="https://claude.ai" target="_blank" rel="noopener noreferrer">claude.ai ↗</a>, Mac·Windows 데스크톱 앱, iOS·Android 앱에서 쓸 수 있습니다. 만 18세 이상이고 지원 지역에 있어야 합니다.</p>' +
      '<h3>첫 대화 3단계</h3>' +
      H.list(['<strong>요청하기</strong>: 하고 싶은 일을 구체적으로 적습니다.', '<strong>확인하기</strong>: 숫자, 날짜, 이름을 원본과 대조합니다.', '<strong>다듬기</strong>: "더 짧게", "표로 바꿔 줘"처럼 이어서 요청합니다.']) +
      H.code('나는 총무 담당자야. 사내 정수기 교체 안내문을 써 줘.\n- 대상: 전 직원\n- 일시: 다음 주 화요일 오전 10~12시\n- 톤: 친절하고 간결하게, 5문장 이내') +
      '<p>이어서 이렇게 요청해 보세요.</p>' +
      H.code('좋아. 제목을 3개 제안하고, 본문은 메신저 공지용으로 더 짧게 줄여 줘.') +
      H.note('note', '화면이 바뀌고 있습니다', '대화(Chat)와 Cowork가 하나로 합쳐지고 있습니다. 모드를 고르지 않고 한 대화에서 보고서, 엑셀, 발표 자료까지 맡길 수 있습니다. Pro·Max·Ultra부터 차례로 적용되므로 내 화면에 아직 없으면 지금 화면대로 따라 하면 됩니다. Skills, 커넥터, Claude Design은 선택 모듈 13에서 다룹니다.') +
      H.source([['Claude 시작하기', 'https://support.claude.com/en/articles/8114491-get-started-with-claude'], ['Claude 변경 기록', 'https://claude.com/changelog']]) },
    { id: 'models', type: 'article', title: '모델 선택', html:
      '<p>현재 모델은 웹과 데스크톱에서는 입력창 아래, 모바일에서는 메시지 상자에 표시됩니다. 누르면 쓸 수 있는 다른 모델로 바꿀 수 있고, 답변에 들이는 노력(effort)과 확장 사고(extended thinking) 사용 여부도 정할 수 있습니다.</p>' +
      H.note('warn', '모델 이름을 외우지 마세요', '모델은 새로 나오고 사라집니다. 이 교재는 모델별 성능을 비교하지 않습니다. 내 화면의 모델 선택기가 가장 정확합니다.') +
      '<h3>고르는 방법</h3>' +
      H.list(['처음에는 기본 모델로 시작합니다.', '결과가 아쉬우면 먼저 요청을 더 구체적으로 고칩니다.', '그래도 부족하면 같은 요청을 다른 모델로 시험해 비교합니다.']) +
      H.source([['Claude 시작하기', 'https://support.claude.com/en/articles/8114491-get-started-with-claude']]) },
    { id: 'manage', type: 'article', title: '대화 관리와 개인정보 설정', html:
      H.list(['<strong>주제마다 새 대화</strong>를 시작하면 앞 내용이 덜 섞입니다. 개인 요금제는 메모리가 기본으로 켜져 있어 이전 대화에서 정리된 정보가 쓰일 수 있습니다. 설정의 Your Claude(이전 화면은 Memory)에서 확인하세요.', '대화 <strong>이름을 바꿔</strong> 두면 나중에 찾기 쉽습니다.', '개인 요금제에서 <strong>삭제</strong>한 대화는 기록에서 바로 사라지고, 백엔드 시스템에서는 30일 안에 삭제됩니다. 예외도 있습니다.']) +
      H.fold('삭제해도 더 오래 보관될 수 있는 경우', H.list(['모델 개선을 허용한 대화: 비식별 형태로 최대 5년', '정책 위반으로 표시된 대화: 최대 2년', '좋아요·싫어요 등 의견과 함께 보낸 데이터: 5년', '법에서 요구하는 경우 등']) ) +
      '<h3>시크릿 대화</h3><p>모든 요금제에서 쓸 수 있습니다. 대화 기록과 메모리에 저장되지 않고 모델 학습에도 쓰이지 않습니다. 하지만 <strong>완전히 사라지는 것은 아닙니다.</strong> 기본 30일 동안 보관되며, Team·Enterprise에서는 조직의 데이터 내보내기에 포함될 수 있습니다. 닫으면 다시 열 수 없습니다. 새 화면에서는 시크릿 대화에서 파일 만들기와 코드 실행을 쓸 수 없습니다.</p>' +
      '<h3>학습에 쓰이나요?</h3><p>개인 요금제에서 모델 개선 설정을 허용하면 대화가 학습에 쓰일 수 있습니다. 안전 검토 대상이 되거나 별도로 동의한 경우에도 쓰일 수 있고, 답변에 남긴 평가(좋아요·싫어요)도 학습에 쓰일 수 있습니다. 설정은 <strong>개인정보 설정</strong>에서 확인하세요. 회사용 요금제는 정책이 따로 있습니다.</p>' +
      H.note('danger', '회사 자료', '설정과 관계없이 회사 자료를 입력해도 되는지 사내 정책을 먼저 확인하세요.') +
      H.source([['대화 삭제·이름 변경', 'https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation'], ['보관 기간', 'https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data'], ['메모리', 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context'], ['시크릿 대화', 'https://support.claude.com/en/articles/12260368-use-incognito-chats'], ['학습 사용 여부', 'https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training']]) },
    { id: 'projects', type: 'article', title: 'Projects 활용', html:
      '<p>' + H.ANALOGY + ' Projects는 업무별 서류철과 비슷합니다. 참고 자료와 작업 규칙을 넣어 두고 그 안에서 대화합니다.</p>' +
      H.list(['<strong>파일</strong>: 자주 참고하는 문서를 올려 둡니다.', '<strong>지침</strong>: 말투, 역할, 형식을 정해 둡니다.', '무료 계정도 쓸 수 있고 <strong>최대 5개</strong>까지 만들 수 있습니다.']) +
      H.code('이 프로젝트에서는 다음을 지켜 줘.\n- 올려 둔 문서에 있는 내용만 근거로 답하기\n- 근거 문서 이름을 함께 적기\n- 문서에 없으면 "문서에서 확인되지 않음"이라고 쓰기') +
      H.note('note', '화면이 다를 수 있어요', '새로운 방식의 Projects(베타)가 단계적으로 제공되고 있어 계정마다 화면과 공유 기능이 다를 수 있습니다.') +
      H.source([['Projects란?', 'https://support.claude.com/en/articles/9517075-what-are-projects']]) },
    { id: 'files', type: 'article', title: '파일 업로드와 분석', html:
      '<p>입력창 왼쪽 아래 <strong>+</strong> 버튼에서 파일이나 사진을 추가하거나, 파일을 대화 창으로 끌어다 놓습니다.</p>' +
      H.table(['구분', '대화에 올리기', 'Projects에 올리기'], [['파일 크기', '파일당 500MB', '파일당 30MB'], ['개수', '대화당 최대 20개', '제한 없음(전체 내용이 컨텍스트 윈도우에 들어가야 함)']]) +
      H.list(['문서: PDF, DOCX, CSV, TXT, HTML, XLSX 등. XLSX는 코드 실행 및 파일 생성 기능이 켜져 있어야 합니다.', '이미지: JPEG, PNG, GIF, WebP', 'PDF는 100쪽 이하면 글과 그림을 함께, 101~1000쪽은 글만 분석합니다.']) +
      H.note('warn', '아이폰 사진', 'HEIC는 공식 지원 이미지 목록에 없습니다. JPEG나 PNG로 바꿔 올리세요.') +
      '<p>사진을 읽어도 작은 글씨, 흐린 스캔, 복잡한 표는 틀릴 수 있습니다. 숫자는 원본과 대조하세요.</p>' +
      H.code('첨부한 파일을 읽고 핵심을 5줄로 요약해 줘.\n각 줄 끝에 근거가 있는 쪽 번호를 적고, 읽기 어려운 부분은 추측하지 말고 "확인 필요"로 표시해 줘.') +
      H.source([['파일 업로드', 'https://support.claude.com/en/articles/8241126-upload-files-to-claude']]) },
    { id: 'artifacts', type: 'article', title: 'Artifacts 활용', html:
      '<p>문서, 발표 자료, 디자인, 간단한 도구를 만들면 대화 옆에 결과물이 열립니다. 내용이 충분히 길고 독립적이며 다시 쓸 만할 때 만들어집니다.</p>' +
      H.list(['대화에서 만들어 달라고 요청하고, 이어서 수정을 요청합니다.', '처음에는 비공개이며 직접 공유해야 다른 사람이 볼 수 있습니다.', '설정에서 파일 만들기·편집(Create and edit files, 이전 화면은 Cloud code execution and file creation)이 켜져 있어야 합니다.', '일부 템플릿은 요금제에 따라 쓸 수 없습니다.']) +
      H.code('팀 점심 비용을 사람 수로 나누는 계산기를 Artifact로 만들어 줘.\n- 입력: 총금액, 사람 수\n- 결과: 1인당 금액(10원 단위 올림)과 더 걷는 금액\n- 사람 수가 0이면 안내 문구 표시') +
      H.source([['Artifacts란?', 'https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them']]) },
    { id: 'claude-code', type: 'article', title: '[선택] Claude Code 시작하기', html:
      H.note('note', '선택 내용', '이 페이지는 건너뛰어도 됩니다. 실습은 선택 과정 MODULE 10, 11에 있습니다.') +
      '<p>채팅은 주로 답변을 주고받지만, Claude Code는 내가 연 폴더에서 <strong>파일을 읽고 고치고 명령을 실행</strong>합니다. 그만큼 권한과 확인이 중요합니다.</p>' +
      '<h3>준비물</h3>' +
      H.list(['Windows 10 1809 이상, macOS 13 이상 또는 지원 Linux, 메모리 4GB 이상', 'Pro, Max, Ultra, Team, Enterprise 또는 Console 계정 등. <strong>무료 요금제에는 포함되지 않습니다.</strong>', '회사 PC라면 설치 전에 사내 정책 확인']) +
      '<h3>방법 1. 데스크톱 앱 (터미널이 낯설다면)</h3><p>Claude 데스크톱 앱을 설치하고 로그인한 뒤 사이드바 위쪽 <strong>Code</strong> 탭에서 작업할 폴더를 고릅니다. 이 방법은 Pro, Max, Ultra, Team, Enterprise 구독이 필요합니다.</p>' +
      '<h3>방법 2. 터미널</h3><p>Windows PowerShell</p>' + H.code('irm https://claude.ai/install.ps1 | iex') +
      '<p>macOS, Linux, WSL</p>' + H.code('curl -fsSL https://claude.ai/install.sh | bash') +
      '<p>설치 후 <strong>새 터미널</strong>에서 버전을 확인하고, 작업할 폴더로 이동해 실행합니다. 처음 실행하면 브라우저에서 로그인합니다.</p>' +
      H.code('claude --version\ncd 작업할폴더\nclaude') +
      '<h3>권한 모드</h3>' +
      H.table(['모드', '묻지 않고 하는 일'], [['Manual', '작업 폴더의 파일 읽기 등. 수정과 명령은 확인을 받음'], ['Accept edits', '작업 폴더 안의 파일 수정과 이동·<strong>삭제</strong> 같은 기본 파일 명령. 그 밖의 명령은 대부분 확인을 받음'], ['Plan', '파일을 읽고 탐색용 명령을 실행해 계획을 제안. 승인 전에는 소스 파일을 고치지 않음'], ['Auto', '별도 분류 모델이 위험한 작업을 막으면서 진행. 안전을 보장하지는 않음']]) +
      '<p>터미널에서는 <code>Shift+Tab</code>으로 바꿉니다. 최신 버전은 Auto로 시작할 수 있으니, 처음에는 Plan이나 Manual로 바꿔 쓰기를 추천합니다. 확인을 모두 끄는 bypassPermissions는 격리된 환경 전용입니다.</p>' +
      H.source([['설치', 'https://code.claude.com/docs/en/setup'], ['빠른 시작', 'https://code.claude.com/docs/en/quickstart'], ['데스크톱 앱', 'https://code.claude.com/docs/en/desktop-quickstart'], ['권한 모드', 'https://code.claude.com/docs/en/permission-modes']]) },
    { id: 'cautions', type: 'article', title: '사용 시 주의사항', html:
      H.list(['답변이 자연스러워도 틀릴 수 있습니다. 중요한 내용은 원본이나 공식 자료로 확인합니다.', '주민등록번호, 비밀번호, 카드번호, 고객 정보는 입력하지 않습니다.', '공유하기 전에 대화와 결과물에 민감한 내용이 없는지 봅니다.', '사용량 한도는 요금제와 시점에 따라 다릅니다.']) +
      H.note('danger', '사진도 데이터입니다', '영수증이나 화면 캡처에는 이름, 전화번호, 승인번호, 배경의 서류까지 찍혀 있을 수 있습니다. 올리기 전에 가리거나 잘라 내세요.') },
    { id: 'cases', type: 'cases', title: '실제 사례', groups: [
      { title: '어떤 기능이 어울릴까?', items: [
        { tag: '대화', name: '메일 문장 다듬기', desc: '한 번으로 끝나는 짧은 작업은 일반 대화로 충분합니다.' },
        { tag: 'Projects', name: '사내 규정 질의응답', desc: '같은 문서를 계속 참고한다면 프로젝트에 모아 둡니다. 사내 정책 확인이 먼저입니다.' },
        { tag: '파일 업로드', name: '설문 결과 CSV 요약', desc: '개인정보 열을 지운 뒤 올리고 합계를 원본과 대조합니다.' },
        { tag: 'Artifacts', name: '비용 나누기 계산기', desc: '다시 쓸 작은 도구는 결과물로 만들어 둡니다.' },
        { tag: 'Claude Code', name: '폴더 속 파일 정리', desc: '여러 파일의 이름을 바꾸고 목록을 만드는 작업에 어울립니다.' }
      ] }
    ], note: '기능보다 먼저 "이 자료를 입력해도 되는가?"를 확인하세요.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>작업 흐름</h3><div class="flow"><div>자료 확인<br>(민감 정보 제거)</div><span>→</span><div>요청</div><span>→</span><div>검증</div><span>→</span><div>수정·활용</div></div>' +
      '<h3>채팅과 Claude Code</h3><div class="compare"><div><h4>Claude 채팅</h4><ul><li>대화와 올린 파일 중심</li><li>글, 요약, 아이디어, Artifacts</li><li>무료 요금제로 시작 가능</li></ul></div><div><h4>Claude Code</h4><ul><li>내 컴퓨터의 폴더 중심</li><li>파일 수정, 명령 실행</li><li>유료 구독 또는 Console 계정 등 필요</li></ul></div></div>' },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p04-feature', 'p04-firstchat'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '구체적으로 요청하고, 확인하고, 이어서 다듬습니다.',
      '쓸 수 있는 모델은 내 화면의 모델 선택기에서 확인합니다.',
      'Projects는 자료와 지침을 모으는 공간, Artifacts는 따로 열리는 결과물입니다.',
      '시크릿 대화도 기본 30일 동안 보관됩니다. 민감한 자료를 넣어도 된다는 뜻이 아닙니다.',
      'Claude Code는 파일을 실제로 바꾸므로 Plan이나 Manual 모드로 시작합니다.'
    ] }
  ] };

  A.quizzes.m04 = [
    { q: '지금 내가 쓸 수 있는 Claude 모델을 확인하는 가장 정확한 방법은?', options: ['작년 블로그 글을 본다', '내 화면의 모델 선택기를 연다', '동료의 화면과 같다고 생각한다', '모델은 바뀌지 않으므로 외운다'], answer: 1, explain: '모델은 요금제와 시점에 따라 달라지므로 내 계정의 모델 선택기를 확인하는 것이 정확합니다.' },
    { q: '같은 문서 묶음과 작업 지침을 여러 대화에서 계속 쓰려면 무엇이 어울릴까요?', options: ['시크릿 대화', '답변 복사', 'Projects', '모델 변경'], answer: 2, explain: 'Projects에는 파일과 지침을 함께 모아 둘 수 있습니다. 시크릿 대화는 프로젝트 안에서 쓸 수 없습니다.' },
    { q: '시크릿 대화에 대한 설명으로 옳은 것은?', options: ['기본 30일 동안 보관된다', '닫은 뒤에도 다시 열 수 있다', '무료 요금제에서는 쓸 수 없다', '회사 기밀을 넣어도 항상 안전하다'], answer: 0, explain: '대화 기록에는 남지 않지만 기본 30일 동안 보관됩니다. 닫으면 다시 열 수 없고, 사내 정책도 지켜야 합니다.' },
    { q: '120쪽짜리 PDF를 대화에 올렸습니다. 공식 문서 기준으로 옳은 것은?', options: ['올릴 수 없다', '글과 그림을 모두 분석한다', '그림만 분석한다', '글만 분석한다'], answer: 3, explain: '100쪽 이하는 글과 그림을, 101~1000쪽은 글만 분석합니다.' },
    { q: '앞 주제와 관계없는 일을 시작하려고 합니다. 알맞은 방법은?', options: ['긴 대화에 계속 이어 쓴다', '모든 파일을 다시 올린다', '새 대화를 시작하고 필요한 조건만 적는다', '답변을 전부 복사해 붙인다'], answer: 2, explain: '새 대화는 앞의 내용이 덜 섞이고 매번 읽는 양도 줄어듭니다.' }
  ];

  A.practices['p04-feature'] = {
    type: 'classify', title: '실습 1. 상황에 맞는 기능 고르기',
    purpose: '업무 상황에 어울리는 Claude 기능을 구분합니다.',
    method: '각 상황에 가장 어울리는 기능을 고르고 [실행하기]를 누르세요.',
    options: [{ value: 'chat', label: '일반 대화' }, { value: 'project', label: 'Projects' }, { value: 'artifact', label: 'Artifacts' }, { value: 'code', label: 'Claude Code' }],
    items: [
      { text: '메일 한 문장을 공손하게 고치기', answer: 'chat', explain: '짧고 한 번으로 끝나는 작업입니다.' },
      { text: '같은 매뉴얼을 참고해 매주 질문하기', answer: 'project', explain: '자료와 지침을 계속 쓰므로 Projects가 어울립니다.' },
      { text: '다시 쓸 비용 계산기를 화면에 띄우기', answer: 'artifact', explain: '대화 옆에 열리는 작은 도구입니다.' },
      { text: '내 폴더의 파일 50개 이름을 규칙대로 바꾸기', answer: 'code', explain: '내 컴퓨터의 파일을 직접 다루는 작업입니다.' }
    ],
    note: '실제로는 여러 기능을 함께 쓸 수 있습니다. 가장 먼저 떠올릴 기능을 기준으로 채점합니다.'
  };
  A.practices['p04-firstchat'] = {
    type: 'rubric', title: '실습 2. 첫 요청 쓰고 Claude에서 실행하기',
    purpose: '대상, 할 일, 형식이 있는 요청을 씁니다.',
    method: '업무 요청을 2~4문장으로 쓰고 [실행하기]로 점검한 뒤, 복사해 claude.ai에서 실행해 보세요. 실제 개인정보나 회사 기밀은 쓰지 마세요.',
    placeholder: '예) 신입 사원에게 보낼 주차장 이용 안내문을 작성해 줘. 5문장 이내로 친절하게 써 줘.',
    minLength: 30,
    rules: [
      { label: '대상이나 상황을 적었나요?', pattern: '에게|대상|직원|고객|팀|상황|담당', hint: '누가 읽는지 적어 보세요.' },
      { label: '할 일을 적었나요?', pattern: '작성|요약|정리|번역|만들|써 ?줘|제안|비교', hint: '무엇을 해 달라고 할지 적어 보세요.' },
      { label: '형식이나 분량을 적었나요?', pattern: '문장|줄|표|목록|이내|글자|항목|개로|톤|말투', hint: '표, 5문장 이내처럼 형식을 적어 보세요.' }
    ],
    modelAnswer: '신입 사원에게 보낼 주차장 이용 안내문을 작성해 줘. 이용 시간과 등록 방법은 [확인 필요]로 비워 두고, 친절한 말투로 5문장 이내로 써 줘.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
