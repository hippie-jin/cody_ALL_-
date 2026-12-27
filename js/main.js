// 1. 요소 찾기
const helloText = document.querySelector('#hello-text');
const helloButton = document.querySelector('#hello-button');

// 2. 상태
let helloCount = 0;

// 3. 상태를 화면에 그리는 함수
const renderHello = () => {
  helloText.textContent = `Hello! ${helloCount}번 인사했어요.`;
};

// 4. 이벤트 연결
helloButton.addEventListener('click', () => {
  helloCount = helloCount + 1;
  console.log('현재 상태:', helloCount);
  renderHello();
});

// ===== 햄버거 메뉴 =====
const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

// 버튼 클릭: 열기/닫기
menuToggle.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  menuToggle.setAttribute('aria-expanded', isOpen);
});

// 메뉴 링크 클릭: 닫기
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
    menuToggle.setAttribute('aria-expanded', false);
  });
});

// ===== 다크 모드 =====
const themeToggle = document.querySelector('.theme-toggle');

// 상태: 저장된 값이 없으면 'light'
let theme = localStorage.getItem('theme') || 'light';

// 상태를 화면에 그리기
const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '라이트 모드' : '다크 모드';
};

// 이벤트: 상태 변경 → 저장 → 다시 그리기
themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', theme);
  renderTheme();
});

// 페이지를 열 때 한 번 실행: 저장된 테마 복원
renderTheme();

// ===== 스크롤 =====
const HEADER_SCROLL_Y = 60;
const TOP_BUTTON_SCROLL_Y = 300;

const siteHeader = 
document.querySelector('.site-header');
const scrollTopButton = document.querySelector('.scroll-top');

const updateScrollUI = () => {
  siteHeader.classList.toggle('scrolled', window.scrollY >= HEADER_SCROLL_Y);
  scrollTopButton.classList.toggle('visible', window.scrollY >= TOP_BUTTON_SCROLL_Y);
};

window.addEventListener('scroll', updateScrollUI);

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});

updateScrollUI();

// ===== 스크롤 애니메이션 =====
const REVEAL_THRESHOLD = 0.2;
const revealSections = document.querySelectorAll('section:not(#projects)');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(({ isIntersecting, target }) => {
    if (isIntersecting) {
      target.classList.add('show');
      revealObserver.unobserve(target);
    }
  });
}, { threshold: REVEAL_THRESHOLD });

revealSections.forEach((section) => {
  section.classList.add('reveal');
  revealObserver.observe(section);
});

// ===== 문의 폼 =====
const contactForm = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status'); // 새로
const FORM_FIELDS = ['name', 'email', 'message'];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; // 새로
const SUCCESS_MESSAGE = '입력 검증이 완료되었습니다. 실제 전송 기능은 연결되지 않았습니다.'; // 새로

const EMPTY_MESSAGES = {
  name: '이름을 입력해 주세요.',
  email: '이메일을 입력해 주세요.',
  message: '메시지를 입력해 주세요.',
};

// 상태: 칸별 에러 문구 + 성공 여부
const formState = {
  errors: { name: '', email: '', message: '' },
  isSuccess: false, // 새로
};

// 값 하나를 검사해 에러 문구를 돌려줌
const validateField = (fieldName, value) => {
  const trimmedValue = value.trim();

  if (trimmedValue === '') {
    return EMPTY_MESSAGES[fieldName];
  }
  // 새로: 이메일 형식 검사
  if (fieldName === 'email' && !EMAIL_PATTERN.test(trimmedValue)) {
    return '이메일 형식이 올바르지 않습니다. 예: hippie@example.com';
  }
  return '';
};

// 상태를 화면에 그리기
const renderForm = () => {
  FORM_FIELDS.forEach((fieldName) => {
    const input = document.querySelector(`#${fieldName}`);
    const errorText = document.querySelector(`#${fieldName}-error`);
    const errorMessage = formState.errors[fieldName];

    errorText.textContent = errorMessage;
    input.setAttribute('aria-invalid', errorMessage !== '');
  });

  // 새로: 성공 안내
  formStatus.textContent = formState.isSuccess ? SUCCESS_MESSAGE : '';
};

// 이벤트 1: 제출 → 기본 동작 막기 → 전체 검사 → 다시 그리기
contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  FORM_FIELDS.forEach((fieldName) => {
    const { value } = document.querySelector(`#${fieldName}`);
    formState.errors[fieldName] = validateField(fieldName, value);
  });

  // 새로: 에러가 하나도 없으면 성공
  formState.isSuccess = FORM_FIELDS.every(
    (fieldName) => formState.errors[fieldName] === ''
  );

  if (formState.isSuccess) {
    contactForm.reset();
  }

  renderForm();
});

// 새로: 이벤트 2: 입력 중 → 에러가 있던 칸만 다시 검사
FORM_FIELDS.forEach((fieldName) => {
  const input = document.querySelector(`#${fieldName}`);

  input.addEventListener('input', () => {
    formState.isSuccess = false;

    if (formState.errors[fieldName] !== '') {
      formState.errors[fieldName] = validateField(fieldName, input.value);
    }

    renderForm();
  });
});

// ===== GitHub 프로젝트 =====
const GITHUB_USERNAME = 'hippie-jin';
const REPOS_URL = `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`;

const projectStatus = document.querySelector('#project-status');
const projectGrid = document.querySelector('#project-grid');
const retryButton = document.querySelector('#retry-button');

const STATUS_MESSAGES = {
  loading: '프로젝트를 불러오는 중...',
  success: '',
  error: '프로젝트를 불러올 수 없습니다.',
  empty: '표시할 프로젝트가 없습니다.',
};

// 상태: 요청 단계와 받은 저장소 목록
const projectState = {
  status: 'loading',
  repos: [],
};

// 외부 글자의 특수 문자를 안전한 기호로 바꿈
const escapeHTML = (text) =>
  String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

// https://github.com/ 주소만 허용
const getSafeUrl = (url) => {
  try {
    const parsedUrl = new URL(url);
    if (parsedUrl.protocol === 'https:' && parsedUrl.hostname === 'github.com') {
      return parsedUrl.href;
    }
  } catch (error) {
    // 주소 형식이 아니면 아래의 '#'을 사용
  }
  return '#';
};

// 저장소 객체 하나 → 카드 HTML 글자
const createProjectCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="project-card">
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description || '설명이 없습니다.')}</p>
    <p class="project-meta">언어: ${escapeHTML(language || '정보 없음')} · ⭐ ${Number(stargazers_count)}</p>
    <a href="${escapeHTML(getSafeUrl(html_url))}" target="_blank" rel="noopener noreferrer">GitHub에서 보기</a>
  </article>
`;

// 상태를 화면에 그리기
const renderProjects = () => {
  const { status, repos } = projectState;

  projectStatus.textContent = STATUS_MESSAGES[status];
  retryButton.hidden = status !== 'error';
  projectGrid.innerHTML = status === 'success'
    ? repos.map(createProjectCard).join('')
    : '';
    // 새로 그린 카드를 하나씩 관찰
  projectGrid.querySelectorAll('.project-card').forEach((card) => {
    card.classList.add('reveal');
    revealObserver.observe(card);
  });
};

// 요청 → 응답 확인 → JSON으로 변환
const fetchRepos = async () => {
  const response = await fetch(REPOS_URL);

  if (!response.ok) {
    throw new Error(`GitHub API 요청 실패: ${response.status}`);
  }

  return response.json();
};

// 불러오기 전체 흐름: 로딩 → (성공 | 빈 목록 | 에러)
const loadProjects = async () => {
  projectState.status = 'loading';
  renderProjects();

  try {
    const repos = await fetchRepos();
    const describedRepos = repos.filter(({ description }) => description);
    projectState.repos = describedRepos;
    projectState.status = describedRepos.length === 0 ? 'empty' : 'success';
  } catch (error) {
    console.error('불러오기 실패:', error.message);
    projectState.status = 'error';
  }

  renderProjects();
};

retryButton.addEventListener('click', loadProjects);

// 페이지를 열 때 한 번만 요청
loadProjects();