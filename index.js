const root = document.documentElement;
const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const themeToggle = document.querySelector('.theme-toggle');
const recruiterToggle = document.querySelector('.recruiter-toggle');
const recruiterBrief = document.getElementById('recruiterBrief');
const recruiterModeStatus = document.getElementById('recruiterModeStatus');
const filterButtons = [...document.querySelectorAll('.filter-btn')];
const projects = [...document.querySelectorAll('.project-card')];
const filterStatus = document.getElementById('filterStatus');
const revealItems = [...document.querySelectorAll('.reveal')];
const copyEmailButtons = [...document.querySelectorAll('.copy-email[data-email]')];
const certificateImages = [...document.querySelectorAll('[data-cert-image]')];
const certificateDialog = document.getElementById('certificateDialog');
const certificateDialogImage = document.querySelector('[data-certificate-preview]');
const certificateDialogTitle = document.querySelector('[data-certificate-title]');
const themeMeta = document.querySelector('meta[name="theme-color"]');
const labButtons = [...document.querySelectorAll('.lab-btn')];
const labOutput = document.getElementById('labOutput');
const labSeverity = document.getElementById('labSeverity');
const contactForm = document.querySelector('.contact-form');
const recruiterProfileDialog = document.getElementById('recruiterProfileDialog');
const recruiterProfileTriggers = [...document.querySelectorAll('.profile-md-trigger')];
const recruiterProfilePreview = document.querySelector('[data-readme-preview]');
const recruiterProfileRaw = document.querySelector('[data-readme-raw]');
const recruiterProfileToc = document.querySelector('[data-readme-toc]');
const recruiterProfileMeta = document.querySelector('[data-readme-meta]');
const recruiterProfileTabs = [...document.querySelectorAll('[data-readme-view]')];
const backToTopLinks = [...document.querySelectorAll('.footer-top')];

let activeProjectFilter = 'all';
let copyResetTimer;
let recruiterProfilePromise;
let recruiterProfileLastTrigger;
let recruiterProfileRequestId = 0;
let certificateLastTrigger;

function t(key, variables) {
  return window.NicoverseI18n?.t(key, variables) ?? key;
}

const labScenarios = {
  sql: {
    severity: 'SEVERITY::HIGH',
    level: 'high',
    output: `[00:00:01] initializing scanner...
[00:00:02] loading OWASP ruleset... OK
[00:00:03] testing input boundary...

RISK_DETECTED :: A03_INJECTION
CAUSE         :: raw input reached query layer

MITIGATION
  [✓] parameterized queries
  [✓] strict input validation
  [✓] database least privilege

SCAN_STATUS   :: ACTION_REQUIRED`
  },
  xss: {
    severity: 'SEVERITY::MEDIUM',
    level: 'medium',
    output: `[00:00:01] initializing browser sandbox...
[00:00:02] tracing untrusted output... OK
[00:00:03] injecting harmless test payload...

RISK_DETECTED :: CROSS_SITE_SCRIPTING
CAUSE         :: user content rendered without encoding

MITIGATION
  [✓] context-aware output encoding
  [✓] content security policy
  [✓] trusted sanitization library

SCAN_STATUS   :: HARDEN_OUTPUT_PIPELINE`
  },
  'weak-password': {
    severity: 'SEVERITY::MEDIUM',
    level: 'medium',
    output: `[00:00:01] loading authentication policy...
[00:00:02] simulating repeated attempts... RATE_UNLIMITED
[00:00:03] checking credential controls...

RISK_DETECTED :: A07_AUTH_FAILURE
CAUSE         :: weak policy and missing attempt throttling

MITIGATION
  [✓] modern password hashing
  [✓] rate limiting and lockout strategy
  [✓] multi-factor authentication

SCAN_STATUS   :: POLICY_UPDATE_REQUIRED`
  },
  idor: {
    severity: 'SEVERITY::HIGH',
    level: 'high',
    output: `[00:00:01] mapping object references...
[00:00:02] switching simulated identity... OK
[00:00:03] requesting foreign resource...

RISK_DETECTED :: A01_BROKEN_ACCESS_CONTROL
CAUSE         :: object ownership was not verified

MITIGATION
  [✓] object-level authorization
  [✓] deny-by-default access policy
  [✓] authorization tests and audit logs

SCAN_STATUS   :: ACCESS_RULE_BLOCKED`
  }
};

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // O site continua funcional se o navegador bloquear armazenamento local.
  }
}

function closeMenu({ returnFocus = false } = {}) {
  if (!menuToggle || !nav) return;
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', t('menuOpen'));
  if (returnFocus) menuToggle.focus();
}

function setTheme(theme) {
  const isLight = theme === 'light';
  root.classList.toggle('light', isLight);
  savePreference('nicoverse-theme', isLight ? 'light' : 'dark');

  if (themeToggle) {
    themeToggle.textContent = isLight ? 'dark_mode' : 'light_mode';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute('aria-label', isLight ? t('themeDark') : t('themeLight'));
    themeToggle.setAttribute('title', isLight ? t('themeDark') : t('themeLight'));
  }

  themeMeta?.setAttribute('content', isLight ? '#f4f7fa' : '#0a0e14');
}

function updateProjectVisibility() {
  const recruiterMode = body.classList.contains('recruiter-mode');
  let visibleCount = 0;

  projects.forEach(project => {
    const categories = (project.dataset.category || '').split(' ');
    const matchesFilter = activeProjectFilter === 'all' || categories.includes(activeProjectFilter);
    const isRecruiterPrimary = project.hasAttribute('data-recruiter-primary');
    const allowedInRecruiterMode = !recruiterMode || isRecruiterPrimary || !project.hasAttribute('data-recruiter-secondary');
    const visible = matchesFilter && allowedInRecruiterMode;

    project.classList.toggle('hidden', !visible);
    project.setAttribute('aria-hidden', String(!visible));
    if (visible) visibleCount += 1;
  });

  if (filterStatus) {
    filterStatus.textContent = t(visibleCount === 1 ? 'filterOne' : 'filterMany', { count: visibleCount });
  }
}

function setRecruiterMode(enabled, { announce = true } = {}) {
  body.classList.toggle('recruiter-mode', enabled);
  savePreference('nicoverse-recruiter-mode', enabled ? 'on' : 'off');

  if (recruiterBrief) recruiterBrief.dataset.mode = enabled ? 'quick-scan' : 'full';
  if (recruiterToggle) {
    recruiterToggle.classList.toggle('active', enabled);
    recruiterToggle.setAttribute('aria-pressed', String(enabled));
    recruiterToggle.textContent = enabled ? 'recruiter_mode::ON' : 'recruiter_mode';
  }

  if (announce && recruiterModeStatus) {
    recruiterModeStatus.textContent = enabled ? t('recruiterOn') : t('recruiterOff');
  }

  updateProjectVisibility();
}

function initTheme() {
  setTheme(root.classList.contains('light') ? 'light' : 'dark');
  themeToggle?.addEventListener('click', () => {
    setTheme(root.classList.contains('light') ? 'dark' : 'light');
    closeMenu();
  });
}

function initRecruiterMode() {
  const queryMode = new URLSearchParams(window.location.search).get('mode');
  const enabled = queryMode === 'recruiter'
    || (queryMode !== 'full' && readPreference('nicoverse-recruiter-mode') === 'on');

  setRecruiterMode(enabled, { announce: false });
  recruiterToggle?.addEventListener('click', () => {
    const activate = !body.classList.contains('recruiter-mode');
    setRecruiterMode(activate);
    closeMenu();
    if (activate) recruiterBrief?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function initMenu() {
  if (!menuToggle || !nav) return;

  menuToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? t('menuClose') : t('menuOpen'));
  });

  navLinks.forEach(link => link.addEventListener('click', () => closeMenu()));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('open')) {
      closeMenu({ returnFocus: true });
    }
  });

  document.addEventListener('pointerdown', event => {
    if (nav.classList.contains('open') && !nav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  const desktopQuery = window.matchMedia('(min-width: 1101px)');
  const handleDesktop = event => {
    if (event.matches) closeMenu();
  };

  if (typeof desktopQuery.addEventListener === 'function') {
    desktopQuery.addEventListener('change', handleDesktop);
  } else if (typeof desktopQuery.addListener === 'function') {
    desktopQuery.addListener(handleDesktop);
  }
}

function initBackToTop() {
  backToTopLinks.forEach(link => {
    link.addEventListener('click', event => {
      event.preventDefault();

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });

      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}#top`);
    });
  });
}

function initProjectFilters() {
  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      activeProjectFilter = button.dataset.filter || 'all';
      filterButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      updateProjectVisibility();
    });
  });
}

function initScrollSpy() {
  if (!('IntersectionObserver' in window)) return;

  const sections = navLinks
    .map(link => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);
  const visibility = new Map();

  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      visibility.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
    });

    const active = [...visibility.entries()].sort((a, b) => b[1] - a[1])[0];
    if (!active || active[1] === 0) return;

    navLinks.forEach(link => {
      const current = link.getAttribute('href') === `#${active[0]}`;
      link.classList.toggle('active', current);
      if (current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { threshold: [0.12, 0.3, 0.55], rootMargin: '-18% 0px -58% 0px' });

  sections.forEach(section => spy.observe(section));
}

function initReveal() {
  if (!('IntersectionObserver' in window)) {
    revealItems.forEach(item => item.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px' });

  revealItems.forEach(item => observer.observe(item));
}

function initSecurityLab() {
  labButtons.forEach(button => {
    button.addEventListener('click', () => {
      const scenario = labScenarios[button.dataset.risk] || labScenarios.sql;
      labButtons.forEach(item => {
        const active = item === button;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      if (labSeverity) {
        labSeverity.textContent = scenario.severity;
        labSeverity.dataset.level = scenario.level;
      }
      if (labOutput) labOutput.textContent = scenario.output;
    });
  });
}

function initCertificateImages() {
  certificateImages.forEach(image => {
    const card = image.closest('.credential-card');
    const showImage = () => card?.classList.add('has-certificate-image');
    const showFallback = () => {
      card?.classList.remove('has-certificate-image');
      image.hidden = true;
    };

    image.addEventListener('load', showImage, { once: true });
    image.addEventListener('error', showFallback, { once: true });

    if (image.complete) {
      if (image.naturalWidth > 0) showImage();
      else showFallback();
    }
  });
}

function initCertificateViewer() {
  if (!certificateDialog || !certificateDialogImage || !certificateImages.length) return;
  const closeButton = certificateDialog.querySelector('.certificate-viewer-close');
  const controls = [];

  const updateControlLabels = () => {
    controls.forEach(({ button, image }) => {
      button.textContent = t('certificateExpandShort');
      button.setAttribute('aria-label', t('certificateExpand', { title: image.alt }));
    });
    closeButton?.setAttribute('aria-label', t('certificateClose'));
  };

  certificateImages.forEach(image => {
    const container = image.closest('.credential-img-container');
    if (!container) return;

    const button = document.createElement('button');
    button.className = 'certificate-zoom';
    button.type = 'button';
    button.addEventListener('click', () => {
      certificateLastTrigger = button;
      certificateDialogImage.src = image.currentSrc || image.src;
      certificateDialogImage.alt = image.alt;
      if (certificateDialogTitle) certificateDialogTitle.textContent = image.alt;
      body.classList.add('certificate-open');
      if (typeof certificateDialog.showModal === 'function') certificateDialog.showModal();
      else certificateDialog.setAttribute('open', '');
    });
    container.append(button);
    controls.push({ button, image });
  });

  updateControlLabels();
  closeButton?.addEventListener('click', () => certificateDialog.close());
  certificateDialog.addEventListener('click', event => {
    if (event.target === certificateDialog) certificateDialog.close();
  });
  certificateDialog.addEventListener('close', () => {
    body.classList.remove('certificate-open');
    certificateLastTrigger?.focus();
  });
  window.addEventListener('nicoverse:languagechange', updateControlLabels);
}

function initCopyEmail() {
  copyEmailButtons.forEach(button => {
    button.addEventListener('click', async () => {
      const email = button.dataset.email || 'nicolas.d.daniell@gmail.com';
      const status = button.parentElement?.querySelector('.copy-status');

      try {
        if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
        await navigator.clipboard.writeText(email);
        clearTimeout(copyResetTimer);
        button.textContent = t('copied');
        if (status) status.textContent = t('copiedStatus');
        copyResetTimer = setTimeout(() => {
          button.textContent = t('copyEmail');
          if (status) status.textContent = '';
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  });
}

function initContactForm() {
  if (!contactForm) return;

  const submitButton = contactForm.querySelector('.form-submit');
  const status = contactForm.querySelector('.form-status');
  const readiness = contactForm.querySelector('[data-form-readiness]');
  const messageCount = contactForm.querySelector('[data-message-count]');
  const honeypot = contactForm.querySelector('.honeypot');
  const normalizeSingleLine = value => value.normalize('NFC').trim().replace(/\s+/g, ' ');
  const normalizeMessage = value => value.normalize('NFC').trim();
  const namePattern = /^[\p{L}\p{M}]+(?:[ '’\-][\p{L}\p{M}]+)*$/u;
  const emailPattern = /^[A-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?(?:\.[A-Z0-9](?:[A-Z0-9-]{0,61}[A-Z0-9])?)+$/i;

  const fields = {
    name: {
      input: contactForm.querySelector('#contactName'),
      error: contactForm.querySelector('#contactNameError'),
      check: contactForm.querySelector('[data-check="name"]'),
      normalize: normalizeSingleLine,
      validate(value) {
        if (!value) return t('formNameRequired');
        if (value.length < 2) return t('formNameShort');
        if (value.length > 80) return t('formNameLong');
        if (!namePattern.test(value)) return t('formNameChars');
        if ((value.match(/\p{L}/gu) || []).length < 2) return t('formNameInvalid');
        if (/([\p{L}\p{N}])\1{3,}/iu.test(value)) return t('formNameRepeated');
        return '';
      }
    },
    email: {
      input: contactForm.querySelector('#contactEmail'),
      error: contactForm.querySelector('#contactEmailError'),
      check: contactForm.querySelector('[data-check="email"]'),
      normalize: value => value.trim(),
      validate(value) {
        if (!value) return t('formEmailRequired');
        if (value.length > 254) return t('formEmailLong');
        if (value.includes('..') || !emailPattern.test(value)) return t('formEmailInvalid');
        if (value.split('@')[0].length > 64) return t('formEmailLocalLong');
        return '';
      }
    },
    subject: {
      input: contactForm.querySelector('#contactSubject'),
      error: contactForm.querySelector('#contactSubjectError'),
      check: contactForm.querySelector('[data-check="subject"]'),
      normalize: normalizeSingleLine,
      validate(value) {
        if (!value) return t('formSubjectRequired');
        if (value.length < 5) return t('formSubjectShort');
        if (value.length > 120) return t('formSubjectLong');
        if ((value.match(/[\p{L}\p{N}]/gu) || []).length < 3) return t('formSubjectInvalid');
        return '';
      }
    },
    message: {
      input: contactForm.querySelector('#contactMessage'),
      error: contactForm.querySelector('#contactMessageError'),
      check: contactForm.querySelector('[data-check="message"]'),
      normalize: normalizeMessage,
      validate(value) {
        if (!value) return t('formMessageRequired');
        if (value.length < 20) return t('formMessageShort');
        if (value.length > 2000) return t('formMessageLong');
        const words = value.match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}'’_-]*/gu) || [];
        if (words.length < 3) return t('formMessageWords');
        return '';
      }
    }
  };

  if (Object.values(fields).some(field => !field.input || !field.error || !field.check)) return;

  function updateReadiness() {
    const readyCount = Object.values(fields).filter(field => field.isValid).length;
    if (readiness) {
      readiness.textContent = `${readyCount}/4 READY`;
      readiness.classList.toggle('is-ready', readyCount === 4);
    }

    if (contactForm.dataset.validationBlocked === 'true' && readyCount === 4 && status) {
      status.textContent = t('formReady');
      status.className = 'form-status success';
      delete contactForm.dataset.validationBlocked;
    }
  }

  function updateMessageCount() {
    if (!messageCount) return;
    messageCount.textContent = `${fields.message.input.value.length}/2000`;
  }

  function validateField(key, forceError = false) {
    const field = fields[key];
    const value = field.normalize(field.input.value);
    const errorMessage = field.validate(value);
    const showError = forceError || field.input.dataset.touched === 'true' || contactForm.dataset.submitted === 'true';

    field.isValid = !errorMessage;
    field.input.setCustomValidity(errorMessage);
    field.input.classList.toggle('is-invalid', showError && Boolean(errorMessage));
    field.input.classList.toggle('is-valid', Boolean(value) && !errorMessage);
    field.input.setAttribute('aria-invalid', String(showError && Boolean(errorMessage)));
    field.error.textContent = showError ? errorMessage : '';
    field.check.classList.toggle('is-ready', field.isValid);

    const checkState = field.check.querySelector('[data-check-state]');
    if (checkState) checkState.textContent = field.isValid ? 'READY' : 'PENDING';

    updateReadiness();
    return field.isValid;
  }

  Object.entries(fields).forEach(([key, field]) => {
    field.isValid = false;
    field.input.addEventListener('input', () => {
      if (key === 'message') updateMessageCount();
      validateField(key);
    });
    field.input.addEventListener('blur', () => {
      field.input.dataset.touched = 'true';
      field.input.value = field.normalize(field.input.value);
      if (key === 'message') updateMessageCount();
      validateField(key, true);
    });
    validateField(key);
  });

  updateMessageCount();

  window.addEventListener('nicoverse:languagechange', () => {
    Object.keys(fields).forEach(key => validateField(key));
    if (submitButton && !submitButton.disabled) submitButton.textContent = t('submitIdle');
  });

  contactForm.addEventListener('invalid', event => {
    const key = Object.keys(fields).find(fieldKey => fields[fieldKey].input === event.target);
    if (!key) return;

    fields[key].input.dataset.touched = 'true';
    validateField(key, true);
    contactForm.dataset.validationBlocked = 'true';
    if (status) {
      status.textContent = t('formBlocked');
      status.className = 'form-status error';
    }
  }, true);

  contactForm.addEventListener('submit', async event => {
    event.preventDefault();
    contactForm.dataset.submitted = 'true';

    const validationResults = Object.keys(fields).map(key => validateField(key, true));
    const formIsValid = validationResults.every(Boolean) && contactForm.checkValidity();

    if (!formIsValid) {
      contactForm.dataset.validationBlocked = 'true';
      if (status) {
        status.textContent = t('formBlocked');
        status.className = 'form-status error';
      }
      Object.values(fields).find(field => !field.isValid)?.input.focus();
      contactForm.reportValidity();
      return;
    }

    if (honeypot?.value.trim()) return;
    delete contactForm.dataset.validationBlocked;

    Object.values(fields).forEach(field => {
      field.input.value = field.normalize(field.input.value);
    });

    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
      submitButton.textContent = t('submitBusy');
    }
    if (status) {
      status.textContent = t('formSending');
      status.className = 'form-status';
    }

    try {
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: new FormData(contactForm),
        headers: { Accept: 'application/json' }
      });

      if (!response.ok) throw new Error('Form submission failed');
      contactForm.reset();
      delete contactForm.dataset.submitted;
      Object.values(fields).forEach(field => {
        delete field.input.dataset.touched;
        field.input.setCustomValidity('');
        field.input.classList.remove('is-valid', 'is-invalid');
        field.input.setAttribute('aria-invalid', 'false');
        field.error.textContent = '';
        field.isValid = false;
      });
      Object.keys(fields).forEach(key => validateField(key));
      updateMessageCount();
      if (status) {
        status.textContent = t('formSuccess');
        status.className = 'form-status success';
      }
    } catch {
      if (status) {
        status.textContent = t('formError');
        status.className = 'form-status error';
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.textContent = t('submitIdle');
      }
    }
  });
}

function escapeMarkdownHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeMarkdownUrl(value) {
  const url = String(value).trim();
  return /^(https?:\/\/|mailto:|#)/i.test(url) ? url : null;
}

function renderInlineMarkdown(value) {
  const codeTokens = [];
  const linkTokens = [];
  let output = String(value);

  output = output.replace(/`([^`\n]+)`/g, (_, code) => {
    const token = `NICO_CODE_TOKEN_${codeTokens.length}_END`;
    codeTokens.push({ token, code });
    return token;
  });

  output = output.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, label, href) => {
    const token = `NICO_LINK_TOKEN_${linkTokens.length}_END`;
    linkTokens.push({ token, label, href });
    return token;
  });

  output = escapeMarkdownHtml(output)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  codeTokens.forEach(({ token, code }) => {
    output = output.replaceAll(token, `<code>${escapeMarkdownHtml(code)}</code>`);
  });

  linkTokens.forEach(({ token, label, href }) => {
    const safeUrl = safeMarkdownUrl(href);
    const safeLabel = escapeMarkdownHtml(label).replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    const renderedLink = safeUrl
      ? `<a href="${escapeMarkdownHtml(safeUrl)}"${/^https?:\/\//i.test(safeUrl) ? ' target="_blank" rel="noopener noreferrer"' : ''}>${safeLabel}</a>`
      : safeLabel;
    output = output.replaceAll(token, renderedLink);
  });

  return output;
}

function plainMarkdownText(value) {
  return String(value)
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`]/g, '')
    .trim();
}

function markdownSlug(value, usedSlugs) {
  const base = plainMarkdownText(value)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'section';
  const count = usedSlugs.get(base) || 0;
  usedSlugs.set(base, count + 1);
  return count ? `${base}-${count + 1}` : base;
}

function renderMarkdownDocument(source) {
  const normalized = String(source).replace(/\r\n?/g, '\n');
  const frontmatterMatch = normalized.match(/^---\n([\s\S]*?)\n---(?:\n|$)/);
  const frontmatter = frontmatterMatch?.[1] || '';
  const markdown = frontmatterMatch ? normalized.slice(frontmatterMatch[0].length) : normalized;
  const lines = markdown.split('\n');
  const html = [];
  const headings = [];
  const usedSlugs = new Map();
  let paragraph = [];
  let quote = [];
  let listType = '';
  let listItems = [];
  let detailsOpen = false;

  const renderLines = blockLines => blockLines.map(line => {
    const hardBreak = / {2}$/.test(line);
    return `${renderInlineMarkdown(line.trim())}${hardBreak ? '<br>' : ' '}`;
  }).join('').trim();

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${renderLines(paragraph)}</p>`);
    paragraph = [];
  };

  const flushQuote = () => {
    if (!quote.length) return;
    html.push(`<blockquote><p>${renderLines(quote)}</p></blockquote>`);
    quote = [];
  };

  const flushList = () => {
    if (!listItems.length || !listType) return;
    html.push(`<${listType}>${listItems.map(item => `<li>${renderInlineMarkdown(item)}</li>`).join('')}</${listType}>`);
    listType = '';
    listItems = [];
  };

  const flushBlocks = () => {
    flushParagraph();
    flushQuote();
    flushList();
  };

  lines.forEach(line => {
    const heading = line.match(/^(#{1,3})\s+(.+)$/);
    const unorderedItem = line.match(/^[-*]\s+(.+)$/);
    const orderedItem = line.match(/^\d+\.\s+(.+)$/);
    const quoteLine = line.match(/^>\s?(.*)$/);
    const summary = line.match(/^<summary>([\s\S]*)<\/summary>$/i);

    if (!line.trim()) {
      flushBlocks();
      return;
    }

    if (/^<details>$/i.test(line.trim())) {
      flushBlocks();
      html.push('<details>');
      detailsOpen = true;
      return;
    }

    if (/^<\/details>$/i.test(line.trim())) {
      flushBlocks();
      if (detailsOpen) html.push('</details>');
      detailsOpen = false;
      return;
    }

    if (summary && detailsOpen) {
      flushBlocks();
      const summaryText = summary[1].replace(/<[^>]+>/g, '').trim();
      html.push(`<summary><strong>${escapeMarkdownHtml(summaryText)}</strong></summary>`);
      return;
    }

    if (heading) {
      flushBlocks();
      const level = heading[1].length;
      const label = heading[2].trim();
      const id = markdownSlug(label, usedSlugs);
      html.push(`<h${level} id="${id}">${renderInlineMarkdown(label)}</h${level}>`);
      if (level === 2) headings.push({ id, label: plainMarkdownText(label) });
      return;
    }

    if (/^-{3,}$/.test(line.trim())) {
      flushBlocks();
      html.push('<hr>');
      return;
    }

    if (quoteLine) {
      flushParagraph();
      flushList();
      quote.push(quoteLine[1]);
      return;
    }

    if (unorderedItem || orderedItem) {
      flushParagraph();
      flushQuote();
      const nextListType = unorderedItem ? 'ul' : 'ol';
      if (listType && listType !== nextListType) flushList();
      listType = nextListType;
      listItems.push((unorderedItem || orderedItem)[1]);
      return;
    }

    flushQuote();
    flushList();
    paragraph.push(line);
  });

  flushBlocks();
  if (detailsOpen) html.push('</details>');

  const lastUpdated = frontmatter.match(/^last_updated:\s*["']?([^"'\n]+)["']?/m)?.[1]?.trim();
  return { html: html.join('\n'), headings, lastUpdated };
}

function buildRecruiterProfileToc(headings) {
  if (!recruiterProfileToc) return;
  recruiterProfileToc.replaceChildren();

  if (!headings.length) {
    const emptyState = document.createElement('span');
    emptyState.textContent = t('noSections');
    recruiterProfileToc.append(emptyState);
    return;
  }

  headings.forEach(({ id, label }) => {
    const link = document.createElement('a');
    link.href = `#${id}`;
    link.textContent = label;
    link.addEventListener('click', event => {
      event.preventDefault();
      recruiterProfileToc.querySelectorAll('a').forEach(item => item.classList.toggle('active', item === link));
      recruiterProfilePreview?.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
    recruiterProfileToc.append(link);
  });
}

function setRecruiterProfileView(view) {
  const nextView = view === 'raw' ? 'raw' : 'preview';
  if (recruiterProfileDialog) recruiterProfileDialog.dataset.view = nextView;
  if (recruiterProfilePreview) recruiterProfilePreview.hidden = nextView !== 'preview';
  const rawPanel = recruiterProfileRaw?.closest('.markdown-raw');
  if (rawPanel) rawPanel.hidden = nextView !== 'raw';

  recruiterProfileTabs.forEach(tab => {
    const active = tab.dataset.readmeView === nextView;
    tab.classList.toggle('active', active);
    tab.setAttribute('aria-selected', String(active));
    tab.tabIndex = active ? 0 : -1;
  });
}

function loadRecruiterProfile() {
  if (recruiterProfilePromise) return recruiterProfilePromise;

  const requestId = ++recruiterProfileRequestId;
  const profilePath = window.NicoverseI18n?.language === 'en'
    ? 'assets/docs/recruiter_profile.en.md'
    : 'assets/docs/recruiter_profile.md';

  recruiterProfilePromise = fetch(profilePath, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.text();
    })
    .then(source => {
      if (requestId !== recruiterProfileRequestId) return;
      const rendered = renderMarkdownDocument(source);
      if (recruiterProfilePreview) recruiterProfilePreview.innerHTML = rendered.html;
      if (recruiterProfileRaw) recruiterProfileRaw.textContent = source;
      buildRecruiterProfileToc(rendered.headings);

      if (recruiterProfileMeta) {
        const lineCount = source.trimEnd().split(/\r?\n/).length;
        const updated = rendered.lastUpdated ? t('readmeUpdated', { date: rendered.lastUpdated }) : '';
        recruiterProfileMeta.textContent = t('readmeLines', {
          lines: lineCount,
          sections: rendered.headings.length,
          updated
        });
      }
    })
    .catch(() => {
      if (requestId !== recruiterProfileRequestId) return;
      recruiterProfilePromise = null;
      if (recruiterProfilePreview) {
        recruiterProfilePreview.innerHTML = `<p class="readme-error">${escapeMarkdownHtml(t('readmeError'))}</p>`;
      }
      if (recruiterProfileMeta) recruiterProfileMeta.textContent = 'render_error';
    });

  return recruiterProfilePromise;
}

function initRecruiterProfile() {
  if (!recruiterProfileDialog || !recruiterProfileTriggers.length) return;
  const closeButton = recruiterProfileDialog.querySelector('.readme-close');

  recruiterProfileTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      recruiterProfileLastTrigger = trigger;
      setRecruiterProfileView('preview');
      body.classList.add('readme-open');
      if (typeof recruiterProfileDialog.showModal === 'function') recruiterProfileDialog.showModal();
      else recruiterProfileDialog.setAttribute('open', '');
      loadRecruiterProfile();
    });
  });

  closeButton?.addEventListener('click', () => recruiterProfileDialog.close());
  recruiterProfileDialog.addEventListener('click', event => {
    if (event.target === recruiterProfileDialog) recruiterProfileDialog.close();
  });
  recruiterProfileDialog.addEventListener('close', () => {
    body.classList.remove('readme-open');
    recruiterProfileLastTrigger?.focus();
  });

  recruiterProfileTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => setRecruiterProfileView(tab.dataset.readmeView));
    tab.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const direction = event.key === 'ArrowRight' ? 1 : -1;
      const nextTab = recruiterProfileTabs[(index + direction + recruiterProfileTabs.length) % recruiterProfileTabs.length];
      nextTab.click();
      nextTab.focus();
    });
  });

  window.addEventListener('nicoverse:languagechange', () => {
    recruiterProfileRequestId += 1;
    recruiterProfilePromise = null;
    if (recruiterProfileDialog.open) loadRecruiterProfile();
  });
}

/* ==========================================================================
   CYBERSECURITY LOADER LOGIC
   ========================================================================== */
function initCyberLoader() {
  const loader = document.getElementById('cyber-loader');
  if (!loader) return;

  const forceBoot = new URLSearchParams(window.location.search).get('boot') === 'true';
  let hasBooted = false;
  try {
    hasBooted = sessionStorage.getItem('nicoverse-booted') === 'true';
  } catch {
    // A sequência ainda funciona quando o armazenamento da sessão é bloqueado.
  }

  if (hasBooted && !forceBoot) return;
  if (!navigator.onLine) return;

  const logBox = document.getElementById('loader-log');
  const progressBar = document.getElementById('loader-bar');
  const progressTrack = loader.querySelector('[role="progressbar"]');
  const percentText = document.getElementById('loader-percent');
  const statusText = document.getElementById('loader-status-text');
  const skipButton = document.getElementById('skip-loader-btn');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const previousFocus = document.activeElement;
  const timers = new Set();
  let currentStep = 0;
  let finished = false;

  const bootLogs = [
    { text: '[SYS_INIT] Loading Security Kernel v2.4...', status: 'Inicializando módulos principais', progress: 15 },
    { text: '[NET_CONN] Establishing TLS 1.3 encrypted tunnel...', status: 'Protegendo handshake', progress: 35 },
    { text: '[FIREWALL] Validating simulated WAF rules...', status: 'Verificando integridade', progress: 55 },
    { text: '[DECRYPT] Decompressing UI components & SVG assets...', status: 'Renderizando nós da interface', progress: 80 },
    { text: '[ACCESS_GRANTED] Clearance level 5 verified. Welcome, Agent.', status: 'Sequência concluída', progress: 100 }
  ];

  function schedule(callback, delay) {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
  }

  function handleEscape(event) {
    if (event.key === 'Escape') finishLoader();
  }

  function finishLoader() {
    if (finished) return;
    finished = true;
    timers.forEach(timer => window.clearTimeout(timer));
    timers.clear();
    document.removeEventListener('keydown', handleEscape);
    loader.classList.add('is-loaded');
    loader.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('cyber-boot-active');

    try {
      sessionStorage.setItem('nicoverse-booted', 'true');
    } catch {
      // Não impedir o acesso quando o armazenamento da sessão estiver indisponível.
    }

    schedule(() => {
      loader.hidden = true;
      loader.classList.remove('is-active');
      if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
    }, reduceMotion ? 0 : 520);
  }

  function runNextStep() {
    if (finished) return;
    if (currentStep >= bootLogs.length) {
      schedule(finishLoader, reduceMotion ? 50 : 400);
      return;
    }

    const step = bootLogs[currentStep];
    if (logBox) {
      const line = document.createElement('span');
      const prefix = document.createElement('span');
      const message = document.createElement('span');
      line.className = 'log-line';
      prefix.className = 'prefix';
      prefix.textContent = '> ';
      message.className = currentStep === bootLogs.length - 1 ? 'success' : 'warn';
      message.textContent = step.text;
      line.append(prefix, message);
      logBox.appendChild(line);
      logBox.scrollTop = logBox.scrollHeight;
    }

    if (progressBar) progressBar.style.width = `${step.progress}%`;
    if (progressTrack) progressTrack.setAttribute('aria-valuenow', String(step.progress));
    if (percentText) percentText.textContent = `${step.progress}%`;
    if (statusText) statusText.textContent = step.status;
    currentStep += 1;
    schedule(runNextStep, reduceMotion ? 60 : Math.floor(Math.random() * 250) + 300);
  }

  loader.hidden = false;
  loader.setAttribute('aria-hidden', 'false');
  loader.classList.add('is-active');
  document.body.classList.add('cyber-boot-active');
  skipButton?.addEventListener('click', finishLoader, { once: true });
  document.addEventListener('keydown', handleEscape);
  skipButton?.focus({ preventScroll: true });
  schedule(runNextStep, reduceMotion ? 0 : 100);
}

function init() {
  initCyberLoader();
  window.NicoverseNetworkGuard?.init();
  window.NicoverseI18n?.init();
  initTheme();
  initRecruiterMode();
  initMenu();
  initBackToTop();
  initProjectFilters();
  initScrollSpy();
  initReveal();
  initSecurityLab();
  initCertificateImages();
  initCertificateViewer();
  initCopyEmail();
  initContactForm();
  initRecruiterProfile();

  window.addEventListener('nicoverse:languagechange', () => {
    setTheme(root.classList.contains('light') ? 'light' : 'dark');
    setRecruiterMode(body.classList.contains('recruiter-mode'), { announce: false });
    closeMenu();
  });
}

document.addEventListener('DOMContentLoaded', init);
