# 학습 가이드 — 기존 25페이지 PDF와 실제 코드 연결

완성 코드를 그대로 읽기보다 기능 하나를 실행하고, 해당 코드를 찾고, 수정하고, 다시 설명한다.

| PDF 범위 | 실제 파일에서 찾을 내용 | 직접 실습 |
|---|---|---|
| 2~5쪽 | index.html의 link, script defer, header/nav/main/section/article/footer, label | 자기소개 문장 변경, label과 input id 확인 |
| 6~9쪽 | style.css의 :root, .nav, .project-grid, @media | 강조색 변경, 화면 폭 줄여 카드 열 확인 |
| 10~13쪽 | main.js의 const/let, state, 화살표 함수, 구조분해, map/filter/forEach | 각 변수의 자료형과 사용 위치 설명 |
| 14쪽 | 메뉴 버튼 click, updateScrollUI, scroll | TOP_THRESHOLD를 300→600으로 변경 |
| 15쪽 | state.theme, renderTheme, localStorage | 새로고침 후 테마 유지 확인, DevTools Application에서 저장값 확인 |
| 16쪽 | IntersectionObserver, REVEAL_THRESHOLD | 0.2→0.4 변경 후 작동 시점 비교, 되돌리기 |
| 17쪽 | validateField, renderField, submit 이벤트 | 빈칸/잘못된 이메일/정상 값 비교 |
| 18~19쪽 | async function loadProjects, await fetch, response.ok, try/catch | Network에서 요청 URL과 응답 확인 |
| 20~21쪽 | renderProjects, makeRepoCard, renderFilters | 언어 필터 사용, map으로 카드 생성 흐름 설명 |
| 22~23쪽 | TEST.md, README.md | 오류 테스트, 실제 배포, 스크린샷 첨부 |
| 24~25쪽 | 시스템 테마 및 언어 필터, 전체 코드 | 다크 모드 또는 메뉴를 빈 파일에서 다시 구현 |

## 핵심 질문

1. HTML/CSS/JS 연결은 어디에 있는가? defer는 왜 쓰는가?
2. Flexbox와 Grid를 각각 어디에 적용했고 왜 선택했는가?
3. 메뉴 버튼을 클릭하면 어떤 클래스와 속성이 변경되는가?
4. 다크 모드 상태의 값과 화면의 data-theme 속성은 어떻게 연결되는가?
5. localStorage에 저장되는 키와 값은 무엇인가? 어디에 저장되는가?
6. HTTP 403에서 fetch가 자동으로 catch로 이동하지 않는 이유는?
7. JSON 응답을 map으로 바꾸고 join으로 연결하는 이유는?
8. 외부 문자열을 escapeHTML로 처리하는 이유는?
9. 폼에서 preventDefault가 없으면 어떤 문제가 생기는가?
10. API의 4가지 상태를 각각 어느 함수가 화면에 표시하는가?

## 직접 구현 도전

기존 코드의 사본을 만든 뒤 main.js의 메뉴 부분을 지우고, querySelector → addEventListener → classList.toggle 순서로 다시 작성한다. 다크 모드와 폼 검사도 같은 방법으로 연습한다. 원본을 보지 않고 기능을 설명하고 최소한의 코드를 다시 작성하는 것을 목표로 한다.
