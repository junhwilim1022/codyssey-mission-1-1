# 임준휘 | 레쥬메 & 포트폴리오

## 프로젝트 소개

코디세이 AI 올인원 미션 1-1 프로젝트입니다.

외부 라이브러리 없이 순수 HTML, CSS, JavaScript를 활용하여 제작한 반응형 포트폴리오 웹사이트입니다.

## 배포 URL

- GitHub: https://github.com/junhwilim1022/codyssey-mission-1-1
- GitHub Pages: https://junhwilim1022.github.io/codyssey-mission-1-1/

## 사용 기술

- HTML5: 시맨틱 마크업
- CSS3: Flexbox, Grid, CSS 변수, 미디어 쿼리
- JavaScript ES6+: DOM 조작, 이벤트 처리, 비동기 프로그래밍
- GitHub REST API
- LocalStorage
- Intersection Observer API

## 주요 기능

- 모바일, 태블릿, 데스크톱 반응형 디자인
- 햄버거 메뉴 및 부드러운 스크롤
- 다크 모드 및 사용자 설정 유지
- 스크롤에 따른 네비게이션 스타일 변경
- 상단 이동 버튼 및 스크롤 애니메이션
- GitHub 저장소 동적 렌더링
- 로딩, 성공, 에러, 빈 데이터 상태 처리
- API 재시도 버튼
- 언어별 프로젝트 필터링
- 문의 폼 유효성 검사

## 실행 방법

1. GitHub 저장소를 Clone합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. Live Server 확장 프로그램을 설치합니다.
4. index.html을 Open with Live Server로 실행합니다.

## 폴더 구조

    codyssey-mission-1-1/
    ├── index.html
    ├── css/style.css
    ├── js/main.js
    ├── images/Junhwi_Profile.png
    ├── screenshots/
    │   ├── desktop.png
    │   ├── mobile.png
    │   └── dark-mode.png
    ├── README.md
    ├── STUDY.md
    └── TEST.md

## 상태 관리

| 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | 테마 상태 변경 | 다크 모드 전환 |
| GitHub API 호출 | API 상태 변경 | 프로젝트 목록 렌더링 |
| 문의 폼 입력 | 유효성 상태 변경 | 오류 메시지 표시 |
| 필터 버튼 클릭 | 필터 상태 변경 | 프로젝트 목록 갱신 |

## 구현 기준

- 네비게이션 스타일 변경: 60px
- 상단 이동 버튼 표시: 300px
- Intersection Observer threshold: 0.2
- 태블릿 브레이크포인트: 768px
- 데스크톱 브레이크포인트: 1024px
- GitHub API: 공개 저장소 최대 30개 조회
- HTTP 403 및 429 오류 처리

문의 폼은 유효성 검사를 구현하며 실제 이메일을 전송하지 않습니다.

## 스크린샷

### 데스크톱

![데스크톱 화면](screenshots/desktop.png)

### 모바일

![모바일 화면](screenshots/mobile.png)

### 다크 모드

![다크 모드 화면](screenshots/dark-mode.png)

## 제작자

임준휘 (Junhwi Lim)

CODYSSEY AI All-in-One Mission 1-1
