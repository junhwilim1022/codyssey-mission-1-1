'use strict';
// 1. DOM 선택: HTML 요소를 JavaScript에서 사용할 변수에 저장한다.
const root = document.documentElement;
const header = document.querySelector('#header');
const menu = document.querySelector('#nav-menu');
const menuButton = document.querySelector('#menu-toggle');
const themeButton = document.querySelector('#theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const topButton = document.querySelector('#scroll-top');
const projectList = document.querySelector('#project-list');
const projectStatus = document.querySelector('#project-status');
const filters = document.querySelector('#project-filters');
const retryButton = document.querySelector('#retry-button');
const form = document.querySelector('#contact-form');
const formResult = document.querySelector('#form-result');
const fields = form.querySelectorAll('input, textarea');
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const GITHUB_USER = 'junhwilim1022';
const HEADER_THRESHOLD = 60;
const TOP_THRESHOLD = 300;
const REVEAL_THRESHOLD = 0.2;

// 2. 상태: 화면을 결정하는 값을 한곳에 관리한다.
const state = {
  theme: 'light',
  projects: { status: 'loading', repos: [], language: '', error: '' },
  form: { errors: {}, submitted: false }
};

// 3. 햄버거 메뉴: 클릭 → active 클래스 변경 → 화면 표시 변경.
function closeMenu() {
  menu.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', '메뉴 열기');
}
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('active');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);

// 4. 부드러운 스크롤, 헤더 변화, 맨 위 이동.
// 앵커 이동은 CSS scroll-behavior: smooth가 담당한다.
function updateScrollUI() {
  header.classList.toggle('scrolled', window.scrollY >= HEADER_THRESHOLD);
  topButton.hidden = window.scrollY < TOP_THRESHOLD;
}
window.addEventListener('scroll', updateScrollUI, { passive: true });
topButton.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion.matches ? 'instant' : 'smooth' });
});
updateScrollUI();

// 5. 다크 모드: 상태 → DOM 속성 변경 → CSS 변수 적용.
// localStorage는 브라우저에 저장하며 서버나 DB가 필요 없다.
function readTheme() {
  try { return localStorage.getItem('portfolio-theme'); }
  catch (error) { return null; }
}
function renderTheme() {
  root.dataset.theme = state.theme;
  const isDark = state.theme === 'dark';
  themeButton.setAttribute('aria-pressed', String(isDark));
  themeIcon.textContent = isDark ? '☀' : '☾';
}
const savedTheme = readTheme();
state.theme = ['light', 'dark'].includes(savedTheme) ? savedTheme : (systemTheme.matches ? 'dark' : 'light');
let manualTheme = ['light', 'dark'].includes(savedTheme);
renderTheme();
themeButton.addEventListener('click', () => {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  manualTheme = true;
  try { localStorage.setItem('portfolio-theme', state.theme); }
  catch (error) { console.warn('테마를 저장하지 못했습니다.', error); }
  renderTheme();
});
// 보너스: 직접 선택하지 않은 경우 시스템 테마 변경을 반영한다.
systemTheme.addEventListener('change', event => {
  if (!manualTheme) {
    state.theme = event.matches ? 'dark' : 'light';
    renderTheme();
  }
});

// 6. 화면에 들어오는 섹션을 감지해 애니메이션을 실행한다.
const revealSections = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion.matches) {
  root.classList.add('js');
  const observer = new IntersectionObserver((entries, observerInstance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observerInstance.unobserve(entry.target);
      }
    });
  }, { threshold: REVEAL_THRESHOLD });
  revealSections.forEach(section => observer.observe(section));
  // 매우 긴 섹션도 화면 일부가 보이면 표시하도록 보완한다.
  const tallObserver = new IntersectionObserver((entries, instance) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.target.getBoundingClientRect().height * REVEAL_THRESHOLD > window.innerHeight) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
        instance.unobserve(entry.target);
      }
    });
  }, { threshold: 0 });
  revealSections.forEach(section => tallObserver.observe(section));
  // 키보드로 이동하는 경우에도 즉시 보이게 한다.
  revealSections.forEach(section => section.addEventListener('focusin', () => section.classList.add('visible')));
}

// 7. 외부 데이터는 HTML로 해석되지 않도록 특수문자를 변환한다.
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[char]);
function safeRepoURL(url) {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname === 'github.com' ? parsed.href : 'https://github.com/' + GITHUB_USER;
  } catch (error) { return 'https://github.com/' + GITHUB_USER; }
}
// 구조분해 할당, 템플릿 리터럴, map을 실제 카드 생성에 활용한다.
function makeRepoCard(repo) {
  const { name, description, language, stargazers_count, html_url } = repo;
  return `<article class="panel repo-card">
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description || '등록된 설명이 없습니다.')}</p>
    <div class="repo-meta"><span>${escapeHTML(language || '언어 미지정')}</span><span>★ ${escapeHTML(stargazers_count ?? 0)}</span></div>
    <a class="text-link" href="${escapeHTML(safeRepoURL(html_url))}" target="_blank" rel="noopener noreferrer">저장소 보기 ↗</a>
  </article>`;
}
function renderFilters() {
  // Set으로 중복 언어 제거, filter로 비어 있는 언어 제거.
  const languages = [...new Set(state.projects.repos.map(repo => repo.language).filter(Boolean))].sort();
  filters.innerHTML = '';
  const options = ['', ...languages];
  options.forEach(language => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = language || '전체';
    button.dataset.language = language;
    const selected = language === state.projects.language;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
    filters.append(button);
  });
  filters.hidden = languages.length === 0;
}
// 이벤트 위임: 필터마다 별도 이벤트를 등록하지 않고 부모에서 처리한다.
filters.addEventListener('click', event => {
  const button = event.target.closest('button[data-language]');
  if (!button) return;
  state.projects.language = button.dataset.language;
  renderProjects();
  Array.from(filters.children).find(item => item.dataset.language === state.projects.language)?.focus();
});
function renderProjects() {
  const { status, repos, language, error } = state.projects;
  projectList.innerHTML = '';
  projectStatus.classList.remove('error');
  retryButton.hidden = status !== 'error';
  filters.hidden = true;
  projectList.setAttribute('aria-busy', String(status === 'loading'));
  if (status === 'loading') {
    projectStatus.textContent = '로딩 중...';
  } else if (status === 'error') {
    projectStatus.textContent = '프로젝트를 불러올 수 없습니다. ' + error;
    projectStatus.classList.add('error');
  } else if (status === 'empty') {
    projectStatus.textContent = '표시할 프로젝트가 없습니다.';
  } else {
    renderFilters();
    const visibleRepos = language ? repos.filter(repo => repo.language === language) : repos;
    projectStatus.textContent = visibleRepos.length ? `${visibleRepos.length}개의 프로젝트` : '표시할 프로젝트가 없습니다.';
    projectList.innerHTML = visibleRepos.map(makeRepoCard).join('');
  }
}
// 8. 비동기 API: 로딩 → 성공/빈 상태/실패 → 화면 업데이트.
async function loadProjects() {
  state.projects = { status: 'loading', repos: [], language: '', error: '' };
  renderProjects();
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`);
    // fetch는 HTTP 403/404/500에서 자동으로 예외를 발생시키지 않는다.
    if (!response.ok) {
      if (response.status === 403 || response.status === 429) throw new Error('API 요청 제한 또는 접근 제한입니다. 잠시 후 다시 시도하세요.');
      throw new Error(`HTTP 오류 (${response.status})`);
    }
    const data = await response.json();
    if (!Array.isArray(data)) throw new Error('응답 데이터 형식이 올바르지 않습니다.');
    state.projects.repos = data;
    state.projects.status = data.length ? 'success' : 'empty';
  } catch (error) {
    state.projects.status = 'error';
    state.projects.error = error.message;
  }
  renderProjects();
}
retryButton.addEventListener('click', loadProjects);
loadProjects();

// 9. 문의 폼: 입력 → 검증 상태 변경 → 오류 메시지 렌더링.
function validateField(field) {
  const value = field.value.trim();
  const { name } = field;
  let error = '';
  if (!value) {
    const labels = { name: '이름', email: '이메일', message: '메시지' };
    error = `${labels[name]}을(를) 입력해 주세요.`;
  } else if (name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    error = '올바른 이메일 형식으로 입력해 주세요.';
  }
  state.form.errors[name] = error;
  return !error;
}
function renderField(field) {
  const error = state.form.errors[field.name] || '';
  document.querySelector(`#${field.id}-error`).textContent = error;
  field.setAttribute('aria-invalid', String(Boolean(error)));
}
fields.forEach(field => field.addEventListener('input', () => {
  validateField(field);
  renderField(field);
  state.form.submitted = false;
  formResult.textContent = '';
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  let firstInvalid = null;
  fields.forEach(field => {
    if (!validateField(field) && !firstInvalid) firstInvalid = field;
    renderField(field);
  });
  if (firstInvalid) {
    state.form.submitted = false;
    formResult.textContent = '';
    firstInvalid.focus();
    return;
  }
  state.form.submitted = true;
  formResult.textContent = '입력 확인 완료! 모든 항목이 유효합니다. (실제 전송되지 않습니다.)';
  form.reset();
});
