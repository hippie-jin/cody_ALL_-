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
const revealSections = document.querySelectorAll('section');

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