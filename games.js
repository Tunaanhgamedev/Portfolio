'use strict';

const strings = {
  en: {
    original: 'Main portfolio',
    backPortfolio: 'Back to portfolio',
    skip: 'Skip to projects', projects: 'Projects', about: 'About', skills: 'Skills', resume: 'Résumé',
    contact: 'Contact', language: 'Language', menu: 'Toggle navigation', status: 'Open to work',
    role: 'Game Developer', summary: 'Gameplay programmer in Da Nang, Vietnam. I build 2D combat systems in Unity and browser games with Phaser and PixiJS.',
    play: 'Play game', view: 'View projects', download: 'Download CV', pdf: 'Download CV (Vietnamese PDF)', prev: 'Previous game', next: 'Next game',
    showcase: 'Playable games', selected: 'Selected projects', filter: 'Filter projects',
    games: 'Games', web: 'Web & AI', tools: 'Apps & tools', all: 'All', details: 'Details',
    demo: 'Live demo', close: 'Close details', work: 'What I built', more: 'More on GitHub',
    repos: 'public repositories', stars: 'stars', saved: 'Saved GitHub data', live: 'GitHub data',
    other: 'Other repositories', showAll: 'View all', less: 'Show fewer',
    city: 'Da Nang, Vietnam', bioTitle: 'About me',
    about1: 'I study Information Technology at the University of Science and Education, the University of Danang. My favourite part of building a game is tuning the way it responds to the player.',
    about2: 'In Shadow Metroidvania, I let the player press jump a little before landing or just after leaving a ledge. Small changes like these make platforming feel more forgiving.',
    skillsTitle: 'Technical skills', engines: 'Game development', systems: 'Gameplay systems',
    dev: 'Languages & tools', extras: 'Web & data', education: 'Education',
    years: '2023 – Present', degree: 'Information Technology',
    school: 'University of Science and Education, The University of Danang',
    experience: 'Project experience', sayHello: 'Get in touch',
    invitation: 'Have a game in development or a role on your team? I’d love to hear about it.',
    copy: 'Copy email address', copied: 'Email address copied.', manual: 'Email selected. Use the copy command on your device.',
    email: 'Email me', top: 'Back to top', art: 'Project illustration',
    meta: 'Play Tuấn Anh’s browser games and explore gameplay systems built with Unity, C#, Phaser 3 and PixiJS in Da Nang, Vietnam.'
  },
  vi: {
    original: 'Trang chủ portfolio',
    backPortfolio: 'Về portfolio',
    skip: 'Đến phần dự án', projects: 'Dự án', about: 'Giới thiệu', skills: 'Kỹ năng', resume: 'Hồ sơ',
    contact: 'Liên hệ', language: 'Ngôn ngữ', menu: 'Mở hoặc đóng trình đơn', status: 'Sẵn sàng làm việc',
    role: 'Lập trình viên game', summary: 'Tôi làm game tại Đà Nẵng, tập trung vào hệ thống chiến đấu 2D với Unity và game trình duyệt với Phaser, PixiJS.',
    play: 'Chơi thử', view: 'Xem dự án', download: 'Tải CV', pdf: 'Tải CV tiếng Việt (PDF)', prev: 'Game trước', next: 'Game tiếp theo',
    showcase: 'Game có thể chơi thử', selected: 'Dự án nổi bật', filter: 'Lọc dự án',
    games: 'Game', web: 'Web & AI', tools: 'Ứng dụng & công cụ', all: 'Tất cả', details: 'Chi tiết',
    demo: 'Xem demo', close: 'Đóng chi tiết', work: 'Phần tôi thực hiện', more: 'Xem thêm trên GitHub',
    repos: 'kho mã công khai', stars: 'sao', saved: 'Dữ liệu GitHub lưu sẵn', live: 'Dữ liệu GitHub',
    other: 'Các kho mã khác', showAll: 'Xem tất cả', less: 'Thu gọn',
    city: 'Đà Nẵng, Việt Nam', bioTitle: 'Giới thiệu',
    about1: 'Tôi học Công nghệ thông tin tại Trường Đại học Sư phạm, Đại học Đà Nẵng. Điều tôi thích nhất khi làm game là tinh chỉnh cách nhân vật phản hồi thao tác của người chơi.',
    about2: 'Trong Shadow Metroidvania, tôi cho phép người chơi bấm nhảy sớm một chút trước khi chạm đất hoặc muộn một chút sau khi rời bệ. Nhờ vậy, những cú nhảy qua vực dễ căn thời điểm hơn.',
    skillsTitle: 'Kỹ năng kỹ thuật', engines: 'Phát triển game', systems: 'Hệ thống gameplay',
    dev: 'Ngôn ngữ & công cụ', extras: 'Web & dữ liệu', education: 'Học vấn',
    years: '2023 – nay', degree: 'Công nghệ thông tin',
    school: 'Trường Đại học Sư phạm, Đại học Đà Nẵng',
    experience: 'Kinh nghiệm dự án', sayHello: 'Liên hệ',
    invitation: 'Bạn đang làm game hoặc tìm đồng đội? Hãy gửi email cho tôi.',
    copy: 'Sao chép địa chỉ email', copied: 'Đã sao chép địa chỉ email.', manual: 'Đã chọn địa chỉ email. Hãy dùng lệnh sao chép trên thiết bị.',
    email: 'Gửi email', top: 'Về đầu trang', art: 'Ảnh minh họa dự án',
    meta: 'Chơi thử game và khám phá các dự án Unity, C#, Phaser 3 và PixiJS của Tuấn Anh, lập trình viên game tại Đà Nẵng.'
  }
};

const $ = selector => document.querySelector(selector);
const $$ = selector => document.querySelectorAll(selector);
const findProject = id => projects.find(p => p.id === id);
const playable = ['shadow', 'astro', 'neon'].map(findProject);
const dialog = $('#project');
let lang = 'en';
try {
  if (localStorage.getItem('portfolio_lang') === 'vi') lang = 'vi';
} catch { /* Storage can be unavailable in a private window. */ }
let t = strings[lang];
let slide = 0;
let filter = 'game';
let repoList = snapshot;
let expanded = false;
let feedback = '';

function icon(name) {
  return `<svg class="icon" aria-hidden="true"><use href="assets/icons.svg#${name}"/></svg>`;
}

function renderSlide() {
  const game = playable[slide];
  const preview = $('#preview');
  for (const link of [preview, $('#play')]) {
    link.href = game.demo;
    link.setAttribute('aria-label', t.play + ' · ' + game.title);
  }
  preview.dataset.id = game.id;
  const image = preview.querySelector('img');
  if (image.getAttribute('src') !== game.image) image.src = game.image;
  image.alt = game.title;
  $('.caption strong').textContent = game.title;
  $('.caption span').textContent = game.tags.slice(0, 2).join(' · ');
  $('#counter').textContent = [slide + 1, playable.length].map(n => String(n).padStart(2, '0')).join(' / ');
}

function step(delta) {
  slide = (slide + delta + playable.length) % playable.length;
  renderSlide();
}

$('#next').onclick = () => step(1);
$('#previous').onclick = () => step(-1);
$('.showcase').addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') step(1);
  if (event.key === 'ArrowLeft') step(-1);
});

// Only local project data is used in markup. GitHub API values use textContent below.
function cover(p) {
  if (!p.image) return `<span class="wordmark" aria-hidden="true">${p.title}</span>`;
  const alt = p.image.endsWith('.svg') ? t.art + ' · ' + p.title : p.title;
  return `<img loading="${p.id === 'topdown' ? 'eager' : 'lazy'}" src="${p.image}" alt="${alt}" width="640" height="360">`;
}

function tags(p) {
  return `<ul class="tags">${p.tags.map(tag => `<li>${tag}</li>`).join('')}</ul>`;
}

function projectLinks(p) {
  const label = p.category === 'game' ? t.play : t.demo;
  const link = 'target="_blank" rel="noopener noreferrer"';
  return `<a href="${p.source}" ${link} aria-label="GitHub · ${p.title}">${icon('github')}GitHub</a>
    ${p.demo ? `<a class="live" href="${p.demo}" ${link} aria-label="${label} · ${p.title}">${label}${icon('external')}</a>` : ''}`;
}

function renderCards() {
  const list = projects.filter(p => filter === 'all' || p.category === filter);
  $('#cards').innerHTML = list.map(p => `
    <article data-id="${p.id}">
      <button class="cover" data-detail="${p.id}" aria-label="${t.details} · ${p.title}">${cover(p)}</button>
      <div class="card-body">
        <h3>${p.title}</h3>
        ${tags(p)}
        <p>${p[lang][0]}</p>
        <div class="card-links">
          <button data-detail="${p.id}" aria-label="${t.details} · ${p.title}">${t.details}${icon('right')}</button>
          ${projectLinks(p)}
        </div>
      </div>
    </article>`).join('');
}

function showDetails(id) {
  const p = findProject(id);
  $('#detail').innerHTML = `
    <div class="cover" data-id="${id}">${cover(p)}</div>
    <div class="detail-body">
      <h2 id="detail-title">${p.title}</h2>${tags(p)}
      <p>${p[lang][0]}</p><h3>${t.work}</h3>
      ${p[lang].slice(1).map(line => `<p>${line}</p>`).join('')}
      <div class="card-links">${projectLinks(p)}</div>
    </div>`;
  dialog.showModal();
  dialog.scrollTop = 0;
}

document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-detail]');
  if (trigger) showDetails(trigger.dataset.detail);
});
$('#close').onclick = () => dialog.close();
dialog.onclick = event => { if (event.target === dialog) dialog.close(); };
$$('[data-filter]').forEach(button => {
  button.onclick = () => {
    filter = button.dataset.filter;
    $$('[data-filter]').forEach(b => b.setAttribute('aria-pressed', b === button));
    renderCards();
  };
});

function renderProfile() {
  const skills = {
    engines: 'Unity · Godot · Phaser 3 · PixiJS · Physics2D · Tiled',
    systems: lang === 'vi' ? 'AI kẻ địch · Máy trạng thái · Va chạm · Tái sử dụng đối tượng · ScriptableObjects'
      : 'Enemy AI · State machines · Collision detection · Object pooling · ScriptableObjects',
    dev: 'C# · TypeScript · JavaScript · C++ · Java · Kotlin · Python · PHP · Git · GitHub · Docker',
    extras: 'React · Next.js · Node.js · Firebase · MySQL · PostgreSQL · MongoDB · Redis'
  };
  $('#skill-grid').innerHTML = Object.entries(skills).map(([key, value]) =>
    `<div><h3>${t[key]}</h3><p>${value}</p></div>`).join('');
  $('#timeline').innerHTML = ['topdown', 'shadow', 'astro', 'shooter'].map(findProject)
    .map(p => `<div><h4><button data-detail="${p.id}">${p.title}${icon('right')}</button></h4>
      <p>${p[lang][1]}</p></div>`).join('');
}

function renderRepositories() {
  const featured = new Set(projects.map(p => p.repo).concat(['Portfolio', 'Tunaanhgamedev']));
  const remaining = repoList.filter(repo => !repo.fork && !featured.has(repo.name));
  const stars = repoList.reduce((total, repo) => total + repo.stargazers_count, 0);
  $('#stats-total').textContent = `${repoList.length} ${t.repos}`;
  $('#repo-status').textContent = `${repoList === snapshot ? t.saved : t.live} · ${stars} ${t.stars} · ${t.other} (${remaining.length})`;
  const grid = $('#repos');
  const date = new Intl.DateTimeFormat(lang, {month: 'short', year: 'numeric'});
  grid.replaceChildren();
  for (const repo of expanded ? remaining : remaining.slice(0, 6)) {
    const link = document.createElement('a');
    link.href = github + '/' + encodeURIComponent(repo.name);
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const name = document.createElement('strong');
    name.textContent = repo.name;
    const info = document.createElement('small');
    info.textContent = [repo.language, date.format(new Date(repo.pushed_at)), '★ ' + repo.stargazers_count].filter(Boolean).join(' · ');
    link.append(name, info);
    grid.append(link);
  }
  const button = $('#expand');
  button.hidden = remaining.length <= 6;
  button.textContent = expanded ? t.less : `${t.showAll} (${remaining.length})`;
  button.setAttribute('aria-expanded', expanded);
}

async function refreshRepositories() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const byName = new Map();
    for (let page = 1; ; page++) {
      const response = await fetch(`https://api.github.com/users/Tunaanhgamedev/repos?per_page=100&sort=pushed&page=${page}`, {signal: controller.signal});
      if (!response.ok) return;
      const rows = await response.json();
      if (!Array.isArray(rows)) return;
      for (const row of rows) {
        if (!row.name || !Number.isFinite(Date.parse(row.pushed_at)) || !Number.isInteger(row.stargazers_count)) return;
        byName.set(row.name, row);
      }
      if (rows.length < 100) break;
    }
    if (byName.size) {
      repoList = [...byName.values()];
      renderRepositories();
    }
  } catch {
    // The bundled list is already visible, even when offline or rate limited.
  } finally {
    clearTimeout(timer);
  }
}
$('#expand').onclick = () => {
  expanded = !expanded;
  renderRepositories();
  if (!expanded) $('#stats').scrollIntoView({block: 'nearest'});
};
if (location.hash === '#stats') $('#stats').open = true;

function applyLanguage() {
  t = strings[lang];
  document.documentElement.lang = lang;
  document.title = 'Tuấn Anh | ' + (lang === 'vi' ? 'Lập trình game & gameplay' : 'Game Developer & Gameplay Programmer');
  $('meta[name="description"]').content = t.meta;
  $$('[data-t]').forEach(el => { el.textContent = t[el.dataset.t]; });
  $$('[data-label]').forEach(el => {
    el.setAttribute('aria-label', t[el.dataset.label]);
    el.title = t[el.dataset.label];
  });
  $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  $('#feedback').textContent = t[feedback] || '';
  renderSlide();
  renderCards();
  renderProfile();
  renderRepositories();
  if (dialog.open) showDetails($('#detail [data-id]').dataset.id);
}

// A history restore can reuse the old DOM without running the scripts again.
function syncGameLanguage() {
  let saved;
  try { saved = localStorage.getItem('portfolio_lang'); } catch { return; }
  if ((saved === 'vi' || saved === 'en') && saved !== lang) {
    lang = saved;
    applyLanguage();
  }
}
window.addEventListener('pageshow', syncGameLanguage);
window.addEventListener('storage', event => {
  if (event.key === 'portfolio_lang') syncGameLanguage();
});

$$('[data-lang]').forEach(b => {
  b.onclick = () => {
    if (lang === b.dataset.lang) return;
    lang = b.dataset.lang;
    try { localStorage.setItem('portfolio_lang', lang); } catch { /* Session only */ }
    applyLanguage();
  };
});

const menu = $('#menu');
const nav = $('#main-navigation');
const sections = Array.from(nav.querySelectorAll('a'), link => [link, $(link.hash)]);
function highlightSection() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  let current = null;
  for (const [link, section] of sections) {
    if (atBottom || section.getBoundingClientRect().top <= 120) current = link;
  }
  if (nav.querySelector('[aria-current]') === current) return;
  nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
  current?.setAttribute('aria-current', 'location');
}

window.addEventListener('scroll', highlightSection, {passive: true});
window.addEventListener('resize', highlightSection);
function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  menu.querySelector('use').setAttribute('href', 'assets/icons.svg#' + (open ? 'close' : 'menu'));
  nav.classList.toggle('open', open);
}
menu.onclick = () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) nav.querySelector('a').focus({preventScroll: true});
};
document.addEventListener('click', event => {
  if (!menu.contains(event.target) && nav.classList.contains('open')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 800px)').addEventListener('change', () => setMenu(false));

$('#copy').onclick = async () => {
  const email = $('.email');
  try {
    await navigator.clipboard.writeText(email.textContent);
    feedback = 'copied';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(email);
    selection.removeAllRanges();
    selection.addRange(range);
    feedback = 'manual';
  }
  $('#feedback').textContent = t[feedback];
};

applyLanguage();
highlightSection();
refreshRepositories();
