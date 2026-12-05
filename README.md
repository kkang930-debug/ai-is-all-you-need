# AI Is All You Need

> AI를 이해하고, 업무에 써먹어 보자!

AI를 제대로 쓰고 싶은 사람들을 위한 인터랙티브 안내서입니다. HTML5 · CSS3 · Vanilla JavaScript만 사용하며 서버와 DB가 없습니다. 학습 기록은 브라우저 LocalStorage에 저장됩니다.

## 실행 방법

1. 폴더를 내려받습니다.
2. `index.html`을 더블클릭해 브라우저(Chrome, Edge, Safari 등)에서 엽니다. 설치나 서버가 필요 없습니다.
3. 모바일에서 보려면 정적 호스팅(아래 배포 참고) 후 링크로 접속하세요.

## 현재 상태

| 항목 | 상태 |
|---|---|
| 대시보드 / 교육 과정 / 학습 / 결과 / 참고자료 화면 | 구현 |
| 과정·모듈 이동, 이전/다음, 학습 완료, 진행률 자동 계산 | 구현 |
| 퀴즈(4지선다, 정답 확인, 해설, 점수, 재도전) | 구현 |
| 실습(입력·실행·결과·모범 답안·다시 실행) | 구현 |
| 메모, 북마크, 전체 초기화, 새로고침 후 상태 유지 | 구현 |
| 반응형(PC 사이드바 / 모바일 접이식 목차) | 구현 |
| 필수 MODULE 01~09 콘텐츠 | 초안 작성 완료 (공개 전 담당자 검토 필요) |
| 선택 MODULE 10~14 콘텐츠 (Claude Code 파일 정리, 웹 작업 자동화, 캐릭터 웹게임, Skills·커넥터, 실제 대화로 배우는 프롬프트) | 초안 작성 완료 |

전체 진행률은 필수 9개 모듈로 계산합니다. `courses.js`에서 `optional: true`인 모듈은 빠집니다.

## 폴더 구조

```
ai-is-all-you-need/
├─ index.html
├─ css/        reset · variables(디자인 토큰) · layout · components · responsive
├─ js/
│  ├─ app.js        시작, 이벤트 처리
│  ├─ router.js     해시 라우터 (#/learn/m01/history)
│  ├─ storage.js    LocalStorage 래퍼
│  ├─ progress.js   진행률, 이전/다음, 이어하기
│  ├─ quiz.js       퀴즈 로직
│  ├─ practice.js   실습 로직
│  └─ ui.js         화면 렌더링
└─ data/       courses · contents(m01) · quizzes(m01) · practices(m01) · glossary · receipts
   └─ modules/ m02~m14 (모듈별 콘텐츠·퀴즈·실습), _helpers.js
```

콘텐츠(`data/`)와 렌더링 로직(`js/`)이 분리되어 있습니다.

## 모듈 추가·수정 방법

1. `data/courses.js` — 모듈 메타데이터 추가 (진행률 분모가 자동으로 늘어납니다)
2. `data/modules/mXX.js` — `A.contents.mXX`, `A.quizzes.mXX`, `A.practices[...]`를 한 파일에 작성하고 `index.html`에 추가
   (`type`: goals / concepts / article / cases / visual / practice / quiz / summary)
3. 퀴즈는 `{ q, options[4], answer, explain }` 5문항, 실습은 `classify` 또는 `rubric`

`data/modules/m05.js` 구조를 복사해서 시작하면 됩니다.

## 저장되는 데이터

LocalStorage 키 `aiyn:v1` 하나에 JSON으로 저장: 완료한 모듈, 현재 학습 위치, 퀴즈 결과, 메모, 북마크, 실습 입력, 마지막 접속 시각. 학습결과 화면의 **전체 학습 초기화**로 삭제할 수 있습니다.

## 배포 (GitHub Pages)

정적 사이트라 그대로 올리면 됩니다.

```bash
git init && git add . && git commit -m "init"
gh repo create ai-is-all-you-need --public --source=. --push
# 저장소 Settings → Pages → Branch: main / root
```

`샘플영수증/` 폴더의 사진에는 이름, 전화번호 등이 남아 있어 `.gitignore`에 넣었습니다. zip이나 웹서버로 배포할 때도 이 폴더는 빼세요.

사내 전용이라면 공개 저장소 대신 사내 웹서버에 폴더째 올리거나 zip으로 배포하세요.

## 콘텐츠 정확성 원칙

- 사실과 비유는 `사실` / `비유` 태그로 구분합니다.
- Claude 기능(모듈 04) 작성 시에는 공식 문서(https://support.claude.com, https://docs.claude.com)로 제공 범위를 확인합니다.
- 실습 2의 점검은 AI 채점이 아니라 키워드 포함 여부만 보는 간이 점검입니다.
- 개인정보·회사 기밀을 AI에 입력할 때의 주의사항은 모듈 03과 프롬프트 예제에 포함합니다.
