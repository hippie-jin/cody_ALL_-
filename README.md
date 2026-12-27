# Hippie 포트폴리오

순수 HTML, CSS, JavaScript로 만든 반응형 자기소개 웹사이트입니다.
코디세이 올인원 과정의 첫 번째 미션 "나를 소개하는 웹페이지 처음부터 만들기"의 결과물입니다.

- **배포 URL:** https://hippie-jin.github.io/cody_ALL_-/
- **저장소 URL:** https://github.com/hippie-jin/cody_ALL_-

## 학습 목표

결과물을 만드는 것에 그치지 않고, 아래 흐름을 내 코드로 설명할 수 있게 되는 것이 목표였습니다.

```
사용자 행동 또는 비동기 작업 → 이벤트/처리 함수 실행 → 상태 변경 → DOM 업데이트 → 화면 변화
```

## 사용 기술

| 구분 | 내용 |
|---|---|
| 언어 | HTML, CSS, JavaScript (외부 라이브러리와 프레임워크 사용 안 함) |
| API | GitHub REST API (`/users/{아이디}/repos`) |
| 저장 | 브라우저 `localStorage` |
| 개발 환경 | VS Code, Live Server, Chrome 개발자 도구 |
| 배포 | Git, GitHub, GitHub Pages |

## 폴더 구조

```
.
├── index.html        # 페이지 구조 (시맨틱 태그)
├── css/
│   └── style.css     # 변수, 다크 모드, 반응형 레이아웃
├── js/
│   └── main.js       # 이벤트, 상태, DOM 업데이트, GitHub API
├── images/
│   └── profile.jpg   # About 프로필 이미지
├── screenshots/      # README용 스크린샷
└── README.md
```

- CSS는 `<head>`에서 `<link>`로 연결했습니다.
- JS는 `<script src="js/main.js" defer>`로 연결했습니다. `defer`를 쓰면 HTML을 끝까지 읽은 뒤에 JS가 실행되므로, JS가 body 안의 요소를 찾을 수 있습니다.
- 모든 경로는 상대 경로(`css/style.css`)입니다. GitHub Pages 주소에는 `/cody_ALL_-/` 폴더가 붙기 때문에, `/`로 시작하는 경로를 쓰면 파일을 찾지 못합니다.

## 로컬 실행 방법

1. 저장소를 내려받습니다.
   ```bash
   git clone https://github.com/hippie-jin/cody_ALL_-.git
   ```
2. VS Code로 폴더를 열고, `index.html`에서 Live Server의 **Go Live**를 누릅니다.
3. 브라우저에서 `http://127.0.0.1:5500/index.html`이 열립니다.

GitHub API는 로그인 없이 시간당 60회까지 호출할 수 있으므로, 짧은 시간에 반복해서 새로고침하지 않습니다.

## 주요 기능

| 영역 | 기능 |
|---|---|
| 구조 | `header`, `nav`, `main`, `section`, `article`, `footer` 시맨틱 태그, h1 → h2 → h3 제목 계층 |
| 섹션 | Hero(인사말, CTA), About(소개글, 프로필 이미지), Skills, Projects(GitHub API), Contact(문의 폼), Footer |
| 반응형 | 모바일 퍼스트, 768px과 1024px 브레이크포인트, 모바일에서 햄버거 메뉴 |
| 레이아웃 | 네비게이션과 About은 Flexbox, Projects 카드는 Grid(`repeat(auto-fit, minmax(250px, 1fr))`) |
| 햄버거 메뉴 | `classList.toggle('active')`로 열고 닫기, `aria-expanded` 동기화, 링크 선택 시 닫기 |
| 스크롤 | 부드러운 스크롤, 고정 헤더가 제목을 가리지 않도록 `scroll-padding-top`, 헤더 배경 변경, 맨 위로 버튼 |
| 다크 모드 | `[data-theme="dark"]` 변수, `localStorage` 저장, 새로고침 후 복원 |
| 스크롤 애니메이션 | Intersection Observer로 섹션과 카드가 화면에 들어오면 나타남 |
| 문의 폼 | 필수값, 공백만 입력한 값, 이메일 형식 검사, 칸별 에러 문구, 입력 중 에러 갱신, 성공 안내 |
| Projects | 로딩, 성공, 에러(다시 시도), 빈 상태 표시, 설명이 있는 저장소만 표시(`filter`), 3개씩 더보기/접기 |
| 접근성 | label for-id 연결, 의미 있는 alt, 키보드 조작, `:focus-visible` 포커스 표시, 색 대비 4.5:1 이상, `prefers-reduced-motion` 대응 |

## 이벤트 → 상태 → 화면 업데이트 사례

### 1. 다크 모드

| 단계 | 코드 |
|---|---|
| 시작점 | 테마 버튼 `click` |
| 상태 | `theme` (`'light'` 또는 `'dark'`) |
| 상태 변경 | `theme = theme === 'dark' ? 'light' : 'dark'`, `localStorage.setItem('theme', theme)` |
| DOM 업데이트 | `renderTheme()`이 `<html>`의 `data-theme`과 버튼 문구를 바꿈 |
| 화면 변화 | `[data-theme="dark"]`의 CSS 변수가 적용되어 전체 색상이 바뀜 |

페이지를 열 때 `localStorage.getItem('theme')`으로 저장된 값을 읽고 `renderTheme()`을 한 번 실행해서 테마를 복원합니다.

### 2. GitHub 프로젝트 불러오기

| 단계 | 코드 |
|---|---|
| 시작점 | 페이지를 열 때, 또는 다시 시도 버튼 `click` → `loadProjects()` |
| 상태 | `projectState.status`, `projectState.repos`, `projectState.showAll` |
| 상태 변경 | `'loading'` → 응답에 따라 `'success'`, `'empty'`, `'error'` 중 하나 |
| DOM 업데이트 | `renderProjects()`가 안내 문구, 다시 시도 버튼, 카드 목록, 더보기 버튼을 바꿈 |
| 화면 변화 | 로딩 문구 → 카드 목록 또는 에러 문구와 다시 시도 버튼 또는 빈 목록 문구 |

### 3. 문의 폼 검증

| 단계 | 코드 |
|---|---|
| 시작점 | 폼 `submit`, 입력 칸 `input` |
| 상태 | `formState.errors`(칸별 에러 문구), `formState.isSuccess` |
| 상태 변경 | `validateField()`의 결과를 `formState.errors[fieldName]`에 저장 |
| DOM 업데이트 | `renderForm()`이 에러 문구(`textContent`)와 `aria-invalid`, 성공 안내를 바꿈 |
| 화면 변화 | 칸 아래 빨간 에러 문구와 테두리, 통과하면 성공 안내 |

### DOM 자체를 상태로 쓰는 경우

햄버거 메뉴와 스크롤 애니메이션은 별도 변수 없이 **요소의 클래스**(`active`, `show`)를 상태로 씁니다. 열림/닫힘, 보임/숨김처럼 두 가지뿐이라 이 방식으로 충분하다고 판단했습니다. 스크롤 기능은 브라우저가 가진 `window.scrollY` 값을 읽어 화면을 맞춥니다.

## GitHub API 사용 방법과 상태별 처리

```js
https://api.github.com/users/hippie-jin/repos?sort=pushed&per_page=100
```

- `fetch`와 `async/await`로 요청합니다.
- `fetch`는 404나 403 응답도 오류로 보지 않습니다. 그래서 `response.ok`를 검사하고, 실패하면 `throw`로 직접 오류를 일으켜 `catch`에서 에러 상태로 바꿉니다. 요청 제한을 넘겼을 때의 403 응답도 같은 경로로 에러 화면을 보여 줍니다.
- **조회 범위:** 한 번에 최대 100개를 받고, 다음 페이지는 요청하지 않습니다. 코드를 마지막으로 push한 순서(`sort=pushed`)로 정렬합니다. 처음에는 `sort=updated`를 썼는데, 저장소 설명을 수정해도 순서가 바뀌어서 변경했습니다.
- **표시 범위:** 설명이 입력된 저장소만 `filter`로 남깁니다. 처음에는 3개만 보여 주고 더보기로 전체를 펼칩니다.
- **반복 호출 방지:** 페이지를 열 때 한 번, 다시 시도 버튼을 누를 때만 요청합니다. 더보기와 접기는 받아 둔 데이터로 다시 그리기만 합니다.
- **보안:** 공개 코드에는 토큰을 넣지 않았습니다. 저장소 이름, 설명, 언어처럼 외부에서 받은 글자는 `escapeHTML()`로 특수 문자를 바꾼 뒤 `innerHTML`에 넣습니다. 링크는 `https://github.com/` 주소만 허용합니다.

| 상태 | 화면 |
|---|---|
| 로딩 | "프로젝트를 불러오는 중..." |
| 성공 | 저장소 카드(이름, 설명, 언어, 별 개수, 링크) |
| 에러 | "프로젝트를 불러올 수 없습니다." + 다시 시도 버튼 |
| 빈 목록 | "표시할 프로젝트가 없습니다." |

에러는 개발자 도구의 요청 차단과 Offline 기능으로, 빈 목록은 Console에서 `projectState.status = 'empty'` 후 `renderProjects()`를 실행해 확인했습니다. 요청 제한을 일부러 소진하지 않았습니다.

## 기준값

| 항목 | 값 | 위치 |
|---|---|---|
| 헤더 배경 변경 | 스크롤 60px 이상 | `HEADER_SCROLL_Y` |
| 맨 위로 버튼 표시 | 스크롤 300px 이상 | `TOP_BUTTON_SCROLL_Y` |
| Intersection Observer threshold | 0.2 | `REVEAL_THRESHOLD` |
| 처음에 보이는 카드 수 | 3개 | `INITIAL_VISIBLE_COUNT` |
| 브레이크포인트 | 768px, 1024px | `style.css` 미디어 쿼리 |

Projects 섹션은 카드가 많아지면 화면보다 몇 배 길어집니다. 이 경우 섹션 높이의 20%가 한 화면에 들어올 수 없어서 섹션이 나타나지 않았습니다. 그래서 Projects는 섹션 대신 **카드 하나하나를** threshold 0.2로 관찰합니다.

**스크롤 이벤트와 Intersection Observer의 차이:** 스크롤 이벤트는 스크롤하는 동안 계속 실행되며 "얼마나 내려왔는가"를 직접 비교합니다. Intersection Observer는 요소가 화면에 보이는 비율이 기준을 넘을 때만 브라우저가 알려 줍니다. 그래서 헤더와 맨 위로 버튼에는 스크롤 이벤트를, 나타나는 애니메이션에는 Intersection Observer를 사용했습니다.

## 문의 폼의 실제 전송 여부

**실제로 전송하지 않습니다.** 서버나 이메일 전송 기능을 연결하지 않았으며, 입력 검증만 합니다. 검증을 통과하면 다음 문구를 보여 줍니다.

> 입력 검증이 완료되었습니다. 실제 전송 기능은 연결되지 않았습니다.

## 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
|---|---|---|
| ![데스크톱 화면](screenshots/desktop.png) | ![모바일 화면](screenshots/mobile.png) | ![다크 모드 화면](screenshots/dark.png) |

## 어려웠던 점과 해결 과정

1. **띄어쓰기 하나로 메뉴 스타일이 적용되지 않음**
   `<ulclass="nav-menu">`처럼 태그 이름과 속성 사이의 띄어쓰기가 빠져서, 브라우저가 `ul`이 아닌 다른 태그로 읽었습니다. 오류 메시지가 없어서 Elements 탭으로 실제 구조를 보고 원인을 찾았습니다. HTML은 틀려도 조용히 넘어간다는 것을 배웠습니다.

2. **같은 id가 두 번 들어감**
   안내 문구의 범위 표시(`~`)를 코드에 그대로 넣어서 `id="hero"` 등이 중복됐습니다. id는 한 페이지에 하나만 있어야 하므로 해당 줄을 지워 해결했습니다.

3. **고정 헤더가 제목을 가리는지 확인하기**
   Contact로 이동해 확인했을 때는 차이가 없었습니다. 페이지 끝에 가까운 섹션은 화면 맨 위까지 올라올 수 없기 때문이었습니다. About으로 다시 확인해서 `scroll-padding-top`이 필요하다는 것을 확인했습니다.

4. **스크롤 애니메이션이 동작하지 않는 것처럼 보임**
   Chrome이 새로고침할 때 이전 스크롤 위치를 복원해서, 섹션이 처음부터 화면에 있는 것으로 처리됐습니다. 맨 위에서 다시 시작하고, 움직임을 크게 바꿔서 동작을 확인했습니다.

5. **긴 Projects 섹션이 나타나지 않음**
   저장소 카드 19개를 1열로 쌓자 섹션 높이의 20%가 한 화면보다 커졌습니다. 관찰 대상을 섹션에서 카드로 바꿔 해결했습니다.

6. **커밋에 개인 이메일이 남음**
   공개 저장소의 커밋 기록에 작성자 이메일이 남는다는 것을 알게 됐습니다. GitHub의 noreply 주소로 바꾸고, 기존 커밋의 작성자를 다시 쓴 뒤 `--force-with-lease`로 올렸습니다.

7. **Live Server 자동 새로고침이 되지 않음**
   처음에는 `<body>`가 없어서 Live Server의 스크립트가 들어갈 자리가 없었습니다. 골격을 갖춘 뒤에도 저장 감지가 되지 않아, 저장 후 수동으로 새로고침하는 방식으로 진행했습니다. (미해결)

## 남은 한계와 개선할 점

- 저장된 테마가 다크 모드여도, 페이지를 열 때 밝은 화면이 잠깐 보일 수 있습니다. `defer`로 연결한 JS가 HTML을 다 읽은 뒤에 실행되기 때문입니다.
- 저장소가 100개를 넘으면 그 이후는 표시하지 않습니다.
- 더보기와 접기를 누르면 카드를 모두 새로 그려서, 이미 보이던 카드도 다시 나타나는 애니메이션이 실행됩니다.
- 문의 폼은 실제로 전송하지 않습니다. 보너스 과제인 Formspree나 EmailJS로 전송 기능을 연결할 수 있습니다.
- 보너스 과제 중 언어별 필터, 타이핑 효과, 시스템 다크 모드 감지(`prefers-color-scheme`)는 구현하지 않았습니다.
- Skills 섹션은 목록만 있어서 내용과 디자인을 보강할 수 있습니다.
