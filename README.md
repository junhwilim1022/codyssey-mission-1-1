# 임준휘 | 레쥬메 & 포트폴리오

코디세이 AI 올인원 본과정 미션 1-1 실습 프로젝트입니다. 개인 이력과 프로젝트를 소개하는 한국어 반응형 웹사이트를 순수 HTML, CSS, JavaScript로 구성했습니다.

## 배포 URL

- GitHub 저장소: **배포 후 실제 주소를 입력하세요.**
- GitHub Pages: **배포 후 실제 주소를 입력하세요.**

## 기술 및 기능

- HTML5: header, nav, main, section, article, footer, label과 alt 속성
- CSS3: CSS 변수, Flexbox, Grid(auto-fit/minmax), 모바일 퍼스트, 768px·1024px 브레이크포인트
- JavaScript: DOM 선택, 이벤트, ES6+, 배열 메서드, fetch, async/await, try/catch
- 햄버거 메뉴, 부드러운 앵커 스크롤, 상단 이동, 헤더 변화, 스크롤 애니메이션
- 다크 모드 저장(localStorage), 시스템 테마 감지(보너스)
- GitHub 공개 저장소 API: 로딩, 성공, 오류, 빈 상태, 재시도, 언어별 필터(보너스)
- 이름·이메일·메시지 입력 검증 및 성공 메시지(실제 이메일 전송 없음)

## 실행 방법

1. VS Code에서 프로젝트 폴더를 연다.
2. Live Server 확장 프로그램을 설치한다.
3. index.html 우클릭 → Open with Live Server.
4. Chrome에서 화면을 확인한다. 별도의 서버, npm, 데이터베이스는 필요 없다.

## 폴더 구성

```text
junhwi-portfolio/
├── index.html
├── css/style.css
├── js/main.js
├── images/Junhwi_Profile.png
├── screenshots/
├── README.md
├── STUDY.md
└── TEST.md
```

## 상태 관리

| 이벤트 | 상태 변경 | 화면 갱신 |
| --- | --- | --- |
| 테마 버튼 클릭 | state.theme 변경, localStorage 저장 | renderTheme()으로 data-theme 변경 |
| API 호출 | state.projects.status 변경 | renderProjects()에서 로딩/성공/오류/빈 UI 출력 |
| 폼 입력/제출 | state.form.errors, submitted 변경 | renderField()로 오류 표시, 결과 문구 갱신 |
| 필터 클릭 | state.projects.language 변경 | filter + map으로 카드 재렌더링 |

## 구현 기준

- 스크롤 상단 버튼: 300px 이상
- 헤더 스타일 변경: 60px 이상
- Intersection Observer: threshold 0.2 (아주 긴 섹션은 별도 가시성 보완)
- 모바일: 768px 미만 / 태블릿: 768px 이상 / 데스크톱: 1024px 이상
- GitHub API: `https://api.github.com/users/junhwilim1022/repos?sort=updated&per_page=30`
- 인증 없이 호출하며 403/429 등 오류는 재시도 UI로 처리한다. 공개 저장소 최대 30개를 최근 갱신 순으로 표시한다.

## 스크린샷 (직접 촬영 후 추가)

아래 파일명으로 screenshots 폴더에 실제 작동 화면을 저장한 뒤, 주석을 제거하면 이미지가 표시됩니다.

<!--
### 데스크톱
![데스크톱 화면](screenshots/desktop.png)
### 모바일
![모바일 화면](screenshots/mobile.png)
### 다크 모드
![다크 모드](screenshots/dark-mode.png)
### 추가 테스트 (선택)
![햄버거 메뉴](screenshots/hamburger-menu.png)
![폼 검증](screenshots/form-validation.png)
![API 성공](screenshots/api-success.png)
![API 오류](screenshots/api-error.png)
-->

## 배포 방법

GitHub에서 새 공개 저장소 생성 → 프로젝트 파일 업로드/커밋 → Settings → Pages → Deploy from a branch → main / (root) 선택 → Save. 생성된 주소에서 기능을 다시 테스트하고 위 배포 URL을 갱신한다.

## 제출 전 확인

- 개인 이력, GitHub 아이디, 공개 가능한 정보 및 프로필 이미지 검토
- 프로필 SVG는 임시 이니셜 이미지로, 실제 사진 사용 시 images 폴더와 alt 수정
- 코디세이의 AI 활용 및 제출 규정 확인, 본인이 코드의 작동 원리를 설명할 수 있도록 학습
- 실제 배포 및 스크린샷 추가, TEST.md에 따라 검증

이 프로젝트는 학습용 초안이며, 직접 수정·검증한 후 제출합니다.
