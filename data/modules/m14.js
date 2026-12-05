/* MODULE 14 (선택) : Skills·커넥터로 일 맡기기 — 회의록 Skill, 드라이브·슬랙 연결, Claude Design, 예약 작업.
 * 기능·요금제는 공식 문서와 변경 기록으로 확인한 내용만 쓴다. 화면 이름은 자주 바뀌므로 위치보다 쓰임새를 설명한다. */
(function (A) {
  'use strict';
  var H = A.h;

  A.contents.m14 = { draft: false, pages: [
    { id: 'goals', type: 'goals', title: '학습 목표', items: [
      'Skills, 커넥터, Claude Design, 예약 작업이 각각 무엇을 하는지 구분할 수 있다.',
      '자주 하는 일을 Skill로 만들어 같은 형식으로 반복할 수 있다.',
      '드라이브나 슬랙을 연결할 때 읽기부터 시작하고 보내기는 직접 승인할 수 있다.',
      '연결한 서비스의 권한과 개인정보 위험을 설명할 수 있다.',
      'Claude Code에서 Skill 파일을 만들고 MCP로 서비스를 연결할 수 있다.'
    ] },
    { id: 'concepts', type: 'concepts', title: '핵심 개념', cards: [
      { term: 'Skill', desc: '자주 하는 일의 지침, 양식, 예시를 묶어 둔 것입니다. 필요할 때 Claude가 꺼내 씁니다.' },
      { term: '커넥터', desc: 'Google Drive, Slack 같은 다른 서비스를 Claude와 연결하는 기능입니다.' },
      { term: 'MCP', desc: 'AI와 다른 서비스를 연결하는 공개 표준입니다. 커넥터가 이 방식으로 동작합니다.' },
      { term: '플러그인', desc: 'Skill, 커넥터 등을 한 묶음으로 설치하는 꾸러미입니다.' },
      { term: 'Claude Design', desc: '대화로 발표 자료, 문서, 화면 시안을 만드는 기능입니다.' },
      { term: '예약 작업', desc: '정해 둔 시간에 같은 요청을 자동으로 실행하는 기능입니다.' },
      { term: 'Claude Tag', desc: '회사 슬랙 채널에서 Claude를 부르는 기능입니다. Team·Enterprise 전용 베타입니다.' }
    ] },
    { id: 'map', type: 'article', title: '무엇을 언제 쓰나', html:
      '<p>' + H.FACT + ' Skill, 커넥터, 플러그인은 한 화면에서 관리하도록 바뀌었습니다. 기능 이름과 메뉴 위치는 자주 바뀌므로 아래 표는 <strong>쓰임새</strong>로 보세요.</p>' +
      H.table(['기능', '언제 쓰나', '요금제'], [
        ['Skill', '같은 형식의 일을 반복할 때 (회의록, 주간 보고)', '무료 포함 전 요금제. 엑셀·워드·PPT·PDF용 Skill이 기본 제공'],
        ['커넥터', '드라이브 문서나 슬랙 대화를 읽어야 할 때', '전 요금제. 무료는 직접 추가하는 커넥터 1개까지'],
        ['Claude Design', '발표 자료나 한 장짜리 문서가 필요할 때', '무료 포함 전 요금제'],
        ['예약 작업', '매일·매주 같은 요약을 받고 싶을 때', '유료 요금제. 내 컴퓨터 파일을 쓰려면 데스크톱 앱이 켜져 있어야 함'],
        ['Claude Tag', '팀 슬랙 채널에서 함께 쓸 때', 'Team·Enterprise 베타']
      ]) +
      H.note('warn', '파일 만들기 설정', 'Skill은 설정의 파일 만들기·편집(Create and edit files)이 켜져 있어야 동작합니다.') +
      H.source([['Skills 사용하기', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'], ['커넥터', 'https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities'], ['Claude Design', 'https://claude.com/product/design'], ['Claude 변경 기록', 'https://claude.com/changelog']]) },
    { id: 'skill', type: 'article', title: '예제 1. 회의록 Skill 만들기', html:
      '<p>회의가 끝날 때마다 "결정 사항, 담당자, 마감일" 형식을 다시 설명하고 있다면 Skill로 만들 때입니다. 한 번 만들어 두면 "회의록 정리해 줘"만으로 같은 형식이 나옵니다.</p>' +
      '<h3>1단계. 대화로 만들기</h3>' +
      H.code('회의 메모를 회의록으로 정리하는 Skill을 만들어 줘.\n- 순서: 회의 정보(날짜, 참석자) → 결정 사항 → 할 일 표(담당자, 마감일) → 다음 회의 안건\n- 메모에 없는 담당자나 날짜는 지어내지 말고 [확인 필요]로 표시\n- 3쪽을 넘지 않게, 문장은 짧게\n- 완성된 예시 1개도 함께 넣어 줘') +
      '<h3>2단계. 시험하기</h3>' +
      H.code('어제 회의 메모야. 회의록 Skill로 정리해 줘.\n(메모 붙여넣기)') +
      '<h3>3단계. 고치기</h3>' +
      H.list(['결과에서 마음에 안 드는 점을 <strong>하나씩</strong> 말해 Skill을 고칩니다. 예) "할 일 표에 우선순위 열을 추가해 줘."', '다른 회의 메모 2~3개로 다시 시험합니다.', '[확인 필요]가 제대로 붙는지 꼭 봅니다. 지어낸 담당자가 가장 위험합니다.']) +
      '<h3>Claude Code에서 만들기</h3>' +
      '<p>' + H.FACT + ' Claude Code에서 Skill은 <strong>폴더 하나</strong>입니다. 폴더 안의 <code>SKILL.md</code> 파일에 이름, 설명, 지침을 적습니다.</p>' +
      H.table(['위치', '쓰이는 곳'], [['<code>.claude/skills/이름/SKILL.md</code>', '이 프로젝트 폴더에서만'], ['<code>~/.claude/skills/이름/SKILL.md</code>', '내 모든 프로젝트에서']]) +
      H.code('---\nname: meeting-notes\ndescription: 회의 메모를 회의록으로 정리할 때 사용. 결정 사항, 할 일 표, 다음 안건 순서.\n---\n\n회의 메모를 아래 순서로 정리한다.\n1. 회의 정보(날짜, 참석자)\n2. 결정 사항\n3. 할 일 표(담당자, 마감일)\n4. 다음 회의 안건\n\n메모에 없는 담당자나 날짜는 지어내지 말고 [확인 필요]로 쓴다.') +
      '<p>파일을 직접 쓰지 않아도 됩니다. Claude Code에 위 1단계 요청을 그대로 보내면 이 폴더와 파일을 만들어 줍니다. <strong>description</strong>을 보고 언제 꺼내 쓸지 정하므로, 어떤 일에 쓰는지 구체적으로 적습니다.</p>' +
      H.note('note', '처음 쓰는 사람에게 일을 맡기듯', 'Skill도 프롬프트입니다. MODULE 05의 상황, 할 일, 형식, 예시가 그대로 쓰입니다.') +
      H.source([['Skills 사용하기', 'https://support.claude.com/en/articles/12512180-use-skills-in-claude'], ['Claude Code의 Skill', 'https://code.claude.com/docs/en/skills']]) },
    { id: 'connector', type: 'article', title: '예제 2. 드라이브 문서 요약하기', html:
      '<p>' + H.FACT + ' 커넥터로 연결하면 Claude는 <strong>내가 그 서비스에서 가진 권한</strong>으로 자료를 봅니다. 내가 열 수 있는 문서는 Claude도 열 수 있다는 뜻입니다.</p>' +
      '<h3>연결 순서</h3>' +
      H.list(['Claude 설정의 커넥터 화면에서 Google Drive를 고르고 로그인합니다.', '요청하는 권한을 읽어 봅니다. 모르는 권한이 있으면 멈춥니다.', '처음에는 <strong>읽기만 하는 요청</strong>으로 시험합니다.']) +
      H.code('내 드라이브에서 "2026 상반기" 폴더의 문서 목록만 보여 줘. 아직 열거나 고치지는 마.') +
      H.code('그중 "상반기 결과 보고" 문서를 팀장님 보고용으로 5줄 요약해 줘.\n- 숫자는 문서의 표에서 그대로 옮기고 위치(쪽이나 제목)를 함께 표시\n- 문서에 없는 내용은 [확인 필요]') +
      H.note('danger', '연결 범위를 좁게', '회사 드라이브를 연결하기 전에 사내 정책을 확인하세요. 필요 없어진 커넥터는 연결을 끊습니다.') +
      H.source([['커넥터', 'https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities']]) },
    { id: 'mcp', type: 'article', title: '커넥터와 MCP', html:
      '<p>' + H.FACT + ' 커넥터는 <strong>MCP(Model Context Protocol)</strong>라는 공개 표준으로 연결됩니다. MCP는 AI가 다른 서비스의 자료를 읽거나 기능을 쓸 수 있게 정한 약속입니다. Anthropic이 2024년에 공개했고, 지금은 여러 회사의 AI 도구가 함께 씁니다.</p>' +
      '<p>' + H.ANALOGY + ' 충전기 단자를 USB-C 하나로 맞추면 어느 기기든 꽂을 수 있는 것과 비슷합니다. 서비스가 MCP 서버를 하나 만들어 두면 Claude 같은 여러 AI 도구가 같은 방식으로 연결합니다.</p>' +
      '<h3>MCP를 만나는 세 가지 경로</h3>' +
      H.table(['경로', '어떻게', '누구에게'], [
        ['목록에 있는 커넥터', 'Claude 설정의 커넥터 화면에서 고르고 로그인. 예제 2·3의 드라이브와 슬랙이 여기에 해당', '모든 사용자. MCP를 몰라도 됨'],
        ['직접 추가하는 커넥터', '목록에 없는 서비스의 MCP 서버 주소(URL)를 넣어 연결', '무료는 1개까지. 서비스가 MCP 서버 주소를 공개한 경우'],
        ['Claude Code', '터미널에서 <code>claude mcp add</code> 명령으로 연결', 'Claude Code 선택 과정(MODULE 10·11)을 해 본 사람']
      ]) +
      '<h3>Claude Code에서 연결해 보기</h3>' +
      '<p>서비스가 안내하는 MCP 서버 주소를 넣습니다. 이름은 내가 정합니다.</p>' +
      H.code('claude mcp add --transport http 이름 서버주소') +
      H.list(['연결한 뒤 Claude Code 안에서 <code>/mcp</code>를 입력하면 연결 상태를 보고 로그인할 수 있습니다.', '연결이 끝나면 "슬랙에서 오늘 나를 언급한 메시지 요약해 줘"처럼 평소 말로 요청합니다.']) +
      H.note('danger', '믿을 수 있는 서버만', 'MCP 서버는 내 자료를 읽고 행동할 수 있습니다. 서비스 회사가 직접 공개한 서버나 회사가 허락한 서버만 연결하세요. 서버가 가져온 글 속에 Claude에게 일을 시키는 문장이 숨어 있을 수 있습니다(MODULE 11의 프롬프트 인젝션).') +
      H.source([['MCP 소개', 'https://modelcontextprotocol.io/introduction'], ['직접 추가하는 커넥터', 'https://support.claude.com/en/articles/11175166-getting-started-with-custom-connectors-using-remote-mcp'], ['Claude Code의 MCP', 'https://code.claude.com/docs/en/mcp']]) },
    { id: 'slack', type: 'article', title: '예제 3. 슬랙 연동하기', html:
      '<p>슬랙은 세 가지 방법으로 연결합니다. 슬랙 커넥터도 앞에서 본 MCP로 연결됩니다. 어떤 계정을 쓰는지에 따라 고르세요.</p>' +
      H.table(['방법', '누가', '어떻게 쓰나'], [
        ['슬랙 커넥터', '개인 요금제(무료·Pro·Max 등)', 'Claude 대화에서 내 슬랙 채널과 메시지를 찾아 읽고 요약'],
        ['Claude Code + 슬랙 MCP', 'Claude Code 사용자', '앞의 "커넥터와 MCP"처럼 <code>claude mcp add</code>로 슬랙이 안내하는 MCP 서버를 연결. 아래 요청을 터미널에서 똑같이 씀'],
        ['Claude Tag', 'Team·Enterprise (베타)', '회사 슬랙 채널에서 Claude를 불러 팀이 함께 사용. 관리자가 설치']
      ]) +
      '<h3>개인 계정: 커넥터로 시작하기</h3>' +
      H.code('슬랙 #프로젝트-알파 채널에서 지난 3일 동안 나온 이야기를 정리해 줘.\n- 결정된 것, 아직 논의 중인 것, 나에게 온 질문으로 나눠서\n- 각 항목에 원래 메시지 작성자와 날짜를 표시') +
      H.code('나에게 온 질문 2개에 대한 답장 초안을 써 줘. 슬랙에 보내지는 말고 여기에만 보여 줘.') +
      H.note('danger', '보내기는 사람이', '메시지 보내기는 되돌리기 어렵습니다. 초안을 확인한 뒤 내가 직접 보내거나, Claude가 보내기 전에 승인을 묻는지 확인하세요. 채널에 올라온 글에 Claude에게 일을 시키는 문장이 섞여 있을 수 있습니다(MODULE 11의 프롬프트 인젝션).') +
      '<h3>함께 해 보기: 회의록을 슬랙 공지로</h3>' +
      H.code('예제 1의 회의록을 슬랙 공지용으로 바꿔 줘.\n- 5줄 이내, 할 일은 담당자 이름과 마감일만\n- 보내지 말고 초안만') +
      H.source([['커넥터', 'https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities'], ['Claude Tag', 'https://claude.com/product/tag']]) },
    { id: 'design', type: 'article', title: '예제 4. Claude Design으로 발표 자료 만들기', html:
      '<p>' + H.FACT + ' Claude Design은 무료 요금제를 포함한 모든 요금제에서 쓸 수 있습니다. 대화로 발표 자료를 만들고, 마음에 안 드는 부분을 말로 고칩니다.</p>' +
      H.code('팀 주간 회의용 발표 자료 5장을 만들어 줘.\n- 1장: 제목 / 2장: 이번 주 결과(숫자 3개) / 3장: 문제와 원인 / 4장: 다음 주 계획 / 5장: 도움이 필요한 것\n- 글은 한 장에 3줄 이내, 숫자는 크게\n- 아래 메모에 없는 숫자는 넣지 마\n(메모 붙여넣기)') +
      H.list(['숫자와 이름은 원래 메모와 대조합니다.', '"3장 그래프를 막대로 바꿔 줘"처럼 한 번에 하나씩 고칩니다.', '회사 로고나 고객 자료를 넣기 전에 공유 범위를 확인합니다.']) +
      H.source([['Claude Design', 'https://claude.com/product/design']]) },
    { id: 'schedule', type: 'article', title: '예약 작업으로 매일 받기', html:
      '<p>매일 아침 같은 요약을 받고 싶다면 예약 작업을 씁니다. 요금제와 앱에 따라 쓸 수 있는 범위가 다르니 내 화면에서 확인하세요.</p>' +
      H.code('평일 오전 8시 30분마다 아래를 정리해 줘.\n- 오늘 일정 3개\n- 슬랙에서 나를 언급한 메시지 요약\n- 마감이 3일 안에 있는 할 일\n결과는 이 대화에만 남기고, 아무에게도 보내지 마.') +
      H.list(['처음 1주일은 결과를 매일 확인합니다.', '빠지거나 틀린 것이 있으면 요청을 고칩니다.', '내 컴퓨터 파일을 쓰는 작업은 데스크톱 앱이 켜져 있어야 실행됩니다.']) +
      H.source([['Claude 변경 기록', 'https://claude.com/changelog']]) },
    { id: 'cases', type: 'cases', title: '실제 사례', groups: [
      { title: '비슷하게 응용하기', items: [
        { tag: 'Skill', name: '주간 보고 Skill', desc: '이번 주 한 일 메모를 정해진 보고 양식으로 바꿉니다.' },
        { tag: 'Skill', name: '고객 답변 Skill', desc: '자주 받는 문의에 회사 말투로 답장 초안을 씁니다. 보내기 전 사람이 확인합니다.' },
        { tag: '커넥터', name: '설문 결과 정리', desc: '드라이브의 설문 결과 시트를 읽어 항목별로 요약합니다.' },
        { tag: '디자인', name: '교육 안내 한 장', desc: '교육 일정과 준비물을 한 장짜리 안내문으로 만듭니다.' }
      ] }
    ], note: '연결한 서비스가 늘수록 Claude가 볼 수 있는 자료도 늘어납니다. 꼭 필요한 것만 연결하세요.' },
    { id: 'visual', type: 'visual', title: '시각적 예제', html:
      '<h3>안전한 연결 순서</h3><div class="flow"><div>필요한 것만 연결</div><span>→</span><div>읽기로 시험</div><span>→</span><div>초안 확인</div><span>→</span><div>보내기는 직접</div></div>' +
      '<h3>요청 비교</h3><div class="compare"><div><h4>위험한 요청</h4><p>"슬랙 확인해서 알아서 답장해 줘."</p><p class="muted">무엇을 누구에게 보낼지 모릅니다.</p></div><div><h4>안전한 요청</h4><p>"나에게 온 질문만 골라 답장 초안을 보여 줘. 보내지는 마."</p><p class="muted">범위가 좁고, 보내기는 내가 합니다.</p></div></div>' },
    { id: 'practice', type: 'practice', title: '직접 해보는 실습', practiceIds: ['p14-tool', 'p14-skill'] },
    { id: 'quiz', type: 'quiz', title: '이해도 확인 퀴즈' },
    { id: 'summary', type: 'summary', title: '핵심 내용 요약', points: [
      '반복하는 형식은 Skill, 다른 서비스의 자료는 커넥터, 발표 자료는 Claude Design으로 해결합니다.',
      '커넥터는 MCP라는 표준으로 연결됩니다. 목록에 없는 서비스는 MCP 서버 주소로 직접 추가합니다.',
      'Claude는 연결한 서비스에서 내 권한만큼 볼 수 있습니다.',
      '처음에는 읽기만 하는 요청으로 시험합니다.',
      '메시지 보내기 같은 되돌리기 어려운 일은 초안을 보고 내가 직접 합니다.',
      '개인 계정은 슬랙 커넥터, 회사 팀 채널은 Claude Tag(Team·Enterprise)를 씁니다.'
    ] }
  ] };

  A.quizzes.m14 = [
    { q: '매주 같은 양식으로 주간 보고를 쓰고 싶습니다. 가장 알맞은 기능은?', options: ['Skill', '시크릿 대화', '모델 변경', '대화 삭제'], answer: 0, explain: '같은 형식의 일을 반복할 때는 지침과 예시를 Skill로 묶어 둡니다.' },
    { q: 'Google Drive 커넥터를 연결하면 Claude는 어떤 문서를 볼 수 있나요?', options: ['회사의 모든 문서', '내가 그 서비스에서 열 수 있는 문서', '공개된 문서만', '아무 문서도 볼 수 없다'], answer: 1, explain: 'Claude는 연결한 서비스에서 내 권한을 그대로 씁니다.' },
    { q: '개인 Pro 요금제 사용자가 슬랙 대화를 Claude로 요약하려면?', options: ['Claude Tag를 직접 설치한다', '슬랙 커넥터를 연결한다', '불가능하다', '대화 내용을 모두 공개 채널에 옮긴다'], answer: 1, explain: 'Claude Tag는 Team·Enterprise 베타입니다. 개인 요금제는 슬랙 커넥터로 연결합니다.' },
    { q: '슬랙 답장을 맡길 때 가장 안전한 요청은?', options: ['알아서 모두에게 답장해 줘', '답장 초안을 보여 주고 보내지는 마', '읽지 말고 바로 보내 줘', '채널 글에 적힌 지시대로 해 줘'], answer: 1, explain: '보내기는 되돌리기 어려우니 초안을 확인한 뒤 사람이 보냅니다.' },
    { q: 'Skill로 만든 회의록에 메모에 없던 담당자 이름이 들어 있습니다. 알맞은 행동은?', options: ['그럴듯하니 그대로 공유한다', 'Skill에 "없는 담당자는 [확인 필요]로 표시"를 넣고 다시 시험한다', 'Skill을 더 길게 만든다', '회의록 쓰기를 그만둔다'], answer: 1, explain: '지어낸 내용이 나오지 않도록 지침을 고치고 다른 메모로 다시 시험합니다.' }
  ];

  A.practices['p14-tool'] = {
    type: 'classify', title: '실습 1. 알맞은 기능 고르기',
    purpose: '할 일에 맞는 기능을 고릅니다.',
    method: '각 상황에 어울리는 기능을 고르고 [실행하기]를 누르세요.',
    options: [{ value: 'skill', label: 'Skill' }, { value: 'connector', label: '커넥터' }, { value: 'design', label: 'Claude Design' }, { value: 'schedule', label: '예약 작업' }],
    items: [
      { text: '매주 금요일 같은 양식으로 주간 보고를 쓴다', answer: 'skill', explain: '같은 형식을 반복하는 일입니다.' },
      { text: '슬랙 채널에서 지난주 논의를 찾아 요약한다', answer: 'connector', explain: '다른 서비스의 자료를 읽어야 합니다.' },
      { text: '회의에서 보여 줄 발표 자료 5장을 만든다', answer: 'design', explain: '보여 주기 위한 결과물입니다.' },
      { text: '평일 아침마다 오늘 일정 요약을 받는다', answer: 'schedule', explain: '정해진 시간에 반복 실행합니다.' },
      { text: '드라이브에 있는 계약서의 기간과 금액을 표로 뽑는다', answer: 'connector', explain: '드라이브 문서를 읽어야 합니다.' }
    ],
    note: '여러 기능을 함께 쓸 수도 있습니다. 예) 드라이브 커넥터로 읽고, 회의록 Skill로 정리합니다.'
  };
  A.practices['p14-skill'] = {
    type: 'rubric', title: '실습 2. 나만의 Skill 지침 쓰기',
    purpose: '반복하는 일을 Skill 지침으로 씁니다.',
    method: '내가 자주 하는 일 하나를 골라 Skill을 만들어 달라는 요청을 쓰고 [실행하기]로 점검하세요.',
    placeholder: '예) 주간 보고를 정리하는 Skill을 만들어 줘. 순서는...',
    minLength: 40,
    rules: [
      { label: '결과의 순서나 형식을 정했나요?', pattern: '순서|형식|양식|표|목록|항목', hint: '어떤 순서와 형식으로 정리할지 적어 보세요.' },
      { label: '모르는 내용의 처리 방법을 적었나요?', pattern: '확인 ?필요|지어내|추측|없는|모르', hint: '자료에 없는 내용은 [확인 필요]로 표시하게 하세요.' },
      { label: '예시를 넣었나요?', pattern: '예시|예\\)|샘플|보기', hint: '완성된 예시를 함께 넣으면 결과가 고르게 나옵니다.' }
    ],
    modelAnswer: '주간 보고를 정리하는 Skill을 만들어 줘. 순서는 이번 주 한 일 → 숫자로 본 결과 → 문제 → 다음 주 계획. 각 항목은 3줄 이내로 쓰고, 메모에 없는 숫자나 날짜는 지어내지 말고 [확인 필요]로 표시해 줘. 완성된 예시 1개도 함께 넣어 줘.',
    note: 'AI 채점이 아니라 키워드 포함 여부만 확인하는 간이 점검입니다.'
  };
})(window.AIYN = window.AIYN || {});
