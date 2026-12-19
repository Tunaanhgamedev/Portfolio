// Loaded after the original app and before its DOMContentLoaded handlers.
(() => {
  const email = document.querySelector('.contact-list a[href^="mailto:"]').textContent.trim();
  Object.assign(TRANSLATIONS.en, {
    game_gallery: 'Play games',
    form_info: 'The original form simulates sending. Open an email draft below to send your message through your email app.',
    draft_email: 'Open email draft',
    copy_email: 'Copy email address',
    email_copied: 'Email address copied',
    copy_manually: 'Email selected. Copy it on your device.'
  });
  Object.assign(TRANSLATIONS.vi, {
    game_gallery: 'Chơi thử',
    form_info: 'Nút gửi gốc chỉ mô phỏng thao tác gửi. Để gửi thư thật, hãy mở bản nháp bên dưới và gửi trong ứng dụng email.',
    draft_email: 'Mở bản nháp email',
    copy_email: 'Sao chép địa chỉ email',
    email_copied: 'Đã sao chép địa chỉ email',
    copy_manually: 'Đã chọn địa chỉ email. Hãy sao chép trên thiết bị.'
  });

  // Append to the existing filters and detail dialog without replacing existing cards.
  for (const p of projects) {
    const existing = FEATURED_PROJECTS.find(item => item.repoName === p.repo);
    if (existing && p.id !== 'shadow') {
      if (p.demo && !existing.liveUrl) existing.liveUrl = p.demo;
      continue;
    }
    FEATURED_PROJECTS.push({
      id: p.id, name: p.title, repoName: p.repo, category: p.category,
      githubUrl: p.source, liveUrl: p.demo, image: p.image,
      icon: p.image ? undefined : 'fa-chart-line',
      language: p.tags.find(tag => ['C#', 'TypeScript', 'Python'].includes(tag)),
      customTags: p.tags,
      description: { en: p.en[0], vi: p.vi[0] },
      longDescription: { en: p.en[0], vi: p.vi[0] },
      features: { en: p.en.slice(1), vi: p.vi.slice(1) }
    });
  }

  const form = document.getElementById('contact-form');
  document.getElementById('draft-email').onclick = () => {
    if (!form.reportValidity()) return;
    const fields = new FormData(form);
    const body = fields.get('message') + '\n\n' + fields.get('name') + ' <' + fields.get('email') + '>';
    location.href = 'mailto:' + email + '?subject=' + encodeURIComponent(fields.get('subject')) +
      '&body=' + encodeURIComponent(body);
  };
  const copy = document.getElementById('copy-email');
  const status = document.createElement('p');
  status.setAttribute('role', 'status');
  copy.parentElement.after(status);
  function updateLabel() {
    copy.title = TRANSLATIONS[currentLang].copy_email;
    copy.setAttribute('aria-label', copy.title);
    status.textContent = '';
  }
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('lang-toggle');
    function syncPortfolioLanguage() {
      let saved;
      try { saved = localStorage.getItem('portfolio_lang'); } catch { /* Use the current language. */ }
      if ((saved === 'vi' || saved === 'en') && saved !== currentLang) {
        currentLang = saved;
        applyLanguage(currentLang);
      }
      document.documentElement.lang = currentLang;
      toggle.setAttribute('aria-label', currentLang === 'vi' ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese');
      updateLabel();
    }
    syncPortfolioLanguage();
    toggle.addEventListener('click', syncPortfolioLanguage);
    window.addEventListener('pageshow', syncPortfolioLanguage);
    window.addEventListener('storage', event => {
      if (event.key === 'portfolio_lang') syncPortfolioLanguage();
    });
  });
  copy.onclick = async () => {
    try {
      await navigator.clipboard.writeText(email);
      status.textContent = TRANSLATIONS[currentLang].email_copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.querySelector('.contact-list a[href^="mailto:"]'));
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = TRANSLATIONS[currentLang].copy_manually;
    }
  };
})();
