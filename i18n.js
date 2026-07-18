(() => {
  const ui = {
    pt: {
      brandHome: 'NICOVERSE_OS — voltar ao início',
      languageControl: 'Idioma',
      menuOpen: 'Abrir menu',
      menuClose: 'Fechar menu',
      themeLight: 'Ativar tema claro',
      themeDark: 'Ativar tema escuro',
      recruiterOn: 'Recruiter Mode ativado: projeto principal priorizado e conteúdo complementar reduzido.',
      recruiterOff: 'Recruiter Mode desativado: portfólio completo restaurado.',
      filterOne: '{count} registro encontrado',
      filterMany: '{count} registros encontrados',
      copied: 'copied_to_clipboard ✓',
      copiedStatus: 'E-mail copiado para a área de transferência.',
      copyEmail: 'copy --email',
      certificateExpandShort: 'ampliar ↗',
      certificateExpand: 'Ampliar {title}',
      certificateClose: 'Fechar certificado',
      formNameRequired: 'Informe seu nome.',
      formNameShort: 'O nome precisa ter pelo menos 2 caracteres.',
      formNameLong: 'Use no máximo 80 caracteres no nome.',
      formNameChars: 'Use apenas letras, espaços, hífen ou apóstrofo.',
      formNameInvalid: 'Informe um nome válido.',
      formNameRepeated: 'Evite caracteres repetidos no nome.',
      formEmailRequired: 'Informe um e-mail para receber a resposta.',
      formEmailLong: 'O e-mail ultrapassa o limite permitido.',
      formEmailInvalid: 'Informe um e-mail válido, como nome@dominio.com.',
      formEmailLocalLong: 'A parte anterior ao @ está muito longa.',
      formSubjectRequired: 'Informe o assunto da mensagem.',
      formSubjectShort: 'Resuma o assunto em pelo menos 5 caracteres.',
      formSubjectLong: 'Use no máximo 120 caracteres no assunto.',
      formSubjectInvalid: 'O assunto precisa conter informação legível.',
      formMessageRequired: 'Escreva uma mensagem antes de enviar.',
      formMessageShort: 'Inclua pelo menos 20 caracteres para dar contexto.',
      formMessageLong: 'A mensagem deve ter no máximo 2000 caracteres.',
      formMessageWords: 'Explique sua mensagem usando pelo menos 3 palavras.',
      formReady: 'PREFLIGHT_OK — canal liberado para transmissão.',
      formBlocked: 'TRANSMISSION_BLOCKED — corrija os campos marcados antes de enviar.',
      formSending: 'Abrindo canal seguro e enviando a mensagem…',
      formSuccess: 'TRANSMISSION_OK — mensagem enviada. Obrigado!',
      formError: 'CHANNEL_ERROR — use o link de e-mail ao lado para enviar diretamente.',
      submitIdle: 'encrypt_and_send ↗',
      submitBusy: 'encrypting_and_sending...',
      noSections: 'nenhuma seção encontrada',
      readmeError: 'PROFILE_LOAD_ERROR // execute o portfólio por um servidor local para carregar o arquivo Markdown.',
      readmeLines: '{lines} linhas // {sections} seções{updated}',
      readmeUpdated: ' // atualizado em {date}'
    },
    en: {
      brandHome: 'NICOVERSE_OS — back to top',
      languageControl: 'Language',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      themeLight: 'Enable light theme',
      themeDark: 'Enable dark theme',
      recruiterOn: 'Recruiter Mode enabled: primary project prioritized and complementary content reduced.',
      recruiterOff: 'Recruiter Mode disabled: full portfolio restored.',
      filterOne: '{count} record found',
      filterMany: '{count} records found',
      copied: 'copied_to_clipboard ✓',
      copiedStatus: 'Email copied to the clipboard.',
      copyEmail: 'copy --email',
      certificateExpandShort: 'open full size ↗',
      certificateExpand: 'Open {title} at full size',
      certificateClose: 'Close certificate',
      formNameRequired: 'Enter your name.',
      formNameShort: 'The name must contain at least 2 characters.',
      formNameLong: 'Use no more than 80 characters for the name.',
      formNameChars: 'Use only letters, spaces, hyphens, or apostrophes.',
      formNameInvalid: 'Enter a valid name.',
      formNameRepeated: 'Avoid repeated characters in the name.',
      formEmailRequired: 'Enter an email address so I can reply.',
      formEmailLong: 'The email exceeds the allowed length.',
      formEmailInvalid: 'Enter a valid email, such as name@domain.com.',
      formEmailLocalLong: 'The part before @ is too long.',
      formSubjectRequired: 'Enter a subject.',
      formSubjectShort: 'Summarize the subject in at least 5 characters.',
      formSubjectLong: 'Use no more than 120 characters for the subject.',
      formSubjectInvalid: 'The subject must contain readable information.',
      formMessageRequired: 'Write a message before sending.',
      formMessageShort: 'Include at least 20 characters to provide context.',
      formMessageLong: 'The message must contain no more than 2000 characters.',
      formMessageWords: 'Explain your message using at least 3 words.',
      formReady: 'PREFLIGHT_OK — channel cleared for transmission.',
      formBlocked: 'TRANSMISSION_BLOCKED — correct the highlighted fields before sending.',
      formSending: 'Opening a secure channel and sending the message…',
      formSuccess: 'TRANSMISSION_OK — message sent. Thank you!',
      formError: 'CHANNEL_ERROR — use the email link beside the form to send it directly.',
      submitIdle: 'encrypt_and_send ↗',
      submitBusy: 'encrypting_and_sending...',
      noSections: 'no sections found',
      readmeError: 'PROFILE_LOAD_ERROR // run the portfolio through a local server to load the Markdown file.',
      readmeLines: '{lines} lines // {sections} sections{updated}',
      readmeUpdated: ' // updated {date}'
    }
  };

  const targets = [
    { selector: 'meta[name="description"]', attr: 'content', en: 'Technical portfolio of Nicolas Daniel Santos: Full Stack development, applied security, APIs, data, and solutions focused on real problems.' },
    { selector: 'meta[property="og:description"]', attr: 'content', en: 'Projects, architecture, a security lab, and technical skills presented through a premium terminal interface.' },
    { selector: '.skip-link', en: 'Skip to main content' },
    { selector: '.brand', attr: 'aria-label', en: 'NICOVERSE_OS — back to top' },
    { selector: '.site-nav', attr: 'aria-label', en: 'Primary navigation' },
    { selector: '.language-switch', attr: 'aria-label', en: 'Language' },
    { selector: '.role-line', html: true, en: 'Full Stack Developer <span>//</span> Cybersecurity Student' },
    { selector: '.hero-text', en: 'I build complete web applications from interface to database, treating validation, authentication, access control, and documentation as part of the architecture, not as late fixes.' },
    { selector: '.hero-meta', attr: 'aria-label', en: 'Professional summary' },
    { selector: '.hero-actions .btn-primary', html: true, en: '<span aria-hidden="true">$</span> inspect_projects' },
    { selector: '.profile-md-trigger', en: 'cat recruiter_profile.md' },
    { selector: '.system-profile', attr: 'aria-label', en: 'Professional profile diagnostics' },
    { selector: '.identity-ring img', attr: 'alt', en: 'Technological serpent, NicoVerse visual symbol' },
    { selector: '.profile-table div:first-child dd', en: 'Full Stack Internship' },
    { selector: '.diagnostic-output', attr: 'aria-label', en: 'Technical indicators' },
    { selector: '.boot-metrics', attr: 'aria-label', en: 'Quick metrics' },
    { selector: '#recruiter-title', en: 'Professional audit log' },
    { selector: '#recruiter-title + p', en: 'A verifiable summary of my education, hands-on practice, and professional direction.' },
    { selector: '.quick-facts dd', en: [
      'My goal is to demonstrate cybersecurity skills through practical projects, vulnerability analysis, and secure development practices, showing my ability to identify risks, propose solutions, and contribute to safer digital environments.',
      'Systems Analysis and Development at the Federal Institute of São Paulo (IFSP), Campinas — expected graduation in 2027.',
      'Personal and academic projects with a security-first approach.',
      'User experience combined with validation, authorization, and defensive thinking.'
    ] },
    { selector: '.audit-log', attr: 'aria-label', en: 'Professional timeline' },
    { selector: '.audit-log p', en: [
      'IT training covering hardware, software, and networking fundamentals.',
      'Technical training in Systems Development covering web, databases, and programming logic.',
      'Started Systems Analysis and Development at IFSP Campinas.',
      'Continuous study of digital security, OWASP, and secure development.'
    ] },
    { selector: '#projects-title', en: 'Builds focused on real problems' },
    { selector: '#projects-title + p', en: 'Each record connects the problem, solution, technical responsibility, and technologies used.' },
    { selector: '.filter-bar', attr: 'aria-label', en: 'Filter projects' },
    { selector: '[data-project="salontech"] .project-media img', attr: 'alt', en: 'SalonTech management system screen' },
    { selector: '[data-project="salontech"] .project-content > p', html: true, en: [
      '<strong>problem://</strong> salons rely on spreadsheets, manual records, and scattered data.',
      '<strong>solution://</strong> a web system that centralizes customers, employees, services, and operations.'
    ] },
    { selector: '[data-project="salontech"] .case-grid span', en: ['Interface, workflow, and feature integration.', 'Validation, authentication, and access control.'] },
    { selector: '[data-project="salontech"] .stack-list li:last-child', en: 'Database (View) (Trigger)' },
    { selector: '[data-project="techfinance"] .project-media img', attr: 'alt', en: 'TechFinance financial dashboard' },
    { selector: '[data-project="techfinance"] .project-content > p', html: true, en: [
      '<strong>problem://</strong> limited visibility into spending, balances, and financial goals.',
      '<strong>solution://</strong> an application that turns transactions into organized, actionable data.'
    ] },
    { selector: '[data-project="techfinance"] .project-actions .repo-button:first-child', en: 'Open project ↗' },
    { selector: '[data-project="ecotrip"] .project-media img', attr: 'alt', en: 'EcoTrip environmental impact calculator' },
    { selector: '[data-project="ecotrip"] .project-content > p', html: true, en: [
      '<strong>problem://</strong> the environmental impact of routes and transportation is difficult to visualize.',
      '<strong>solution://</strong> a comparison calculator that turns emissions into understandable information.'
    ] },
    { selector: '[data-project="disparamotors"] .project-media img', attr: 'alt', en: 'DisparaMotors work-in-progress interface' },
    { selector: '[data-project="disparamotors"] .project-content > p', html: true, en: [
      '<strong>problem://</strong> sellers need a clearer way to manage listings and reach buyers.',
      '<strong>solution://</strong> a platform that connects both sides and centralizes interactions.',
      '<span aria-hidden="true">●</span> process_running — repository not published yet.'
    ] },
    { selector: '[data-project="gestures"] h3', en: 'Hand Gesture Recognition AI' },
    { selector: '[data-project="gestures"] .project-media img', attr: 'alt', en: 'Hand gesture recognition AI interface' },
    { selector: '[data-project="gestures"] .project-content > p', html: true, en: '<strong>objective://</strong> The main goal was not to program an AI model from scratch, but to understand in practice how a model learns from examples. The project was then evolved into a more professional local Python application with a visual interface, prediction smoothing, and result logging.' },
    { selector: '[data-project="gestures"] .repo-button', attr: 'aria-label', en: 'View the Hand Gesture Recognition AI repository on GitHub' },
    { selector: '[data-repo-label]', en: 'View Repository' },
    { selector: '#lab-title', en: 'Automated vulnerability sandbox' },
    { selector: '#lab-title + p', en: 'Select a threat to run a safe simulation of its detection, cause, and mitigation.' },
    { selector: '.lab-buttons', attr: 'aria-label', en: 'Choose a vulnerability' },
    { selector: '.lab-console', attr: 'aria-label', en: 'Security analysis result' },
    { selector: '#stack-title', en: 'Core competencies & secure tech stack' },
    { selector: '#stack-title + p', en: 'Tools and technologies organized by operational context and maturity level.' },
    { selector: '.language-skill-card .skill-label', en: ['English', 'Spanish', 'Portuguese'] },
    { selector: '.language-skill-card .language-level', html: true, en: ['<strong>B1</strong> // Intermediate', '<strong>Basic</strong> // Developing', '<strong>Native</strong> // Fluent'] },
    { selector: '#certifications-title', en: 'Verified learning vault' },
    { selector: '#certifications-title + p', en: 'Courses and certifications that support the practice demonstrated in my projects.' },
    { selector: '.credential-info h3', en: [
      'AWS Certified Cloud Practitioner',
      'Technology Solutions',
      'Python Development',
      'Cybersecurity',
      'Cybersecurity',
      'Information Security',
      'Big Data & Analytics',
      'Full Stack'
    ] },
    { selector: '.credential-img', attr: 'alt', en: [
      'AWS Certified Cloud Practitioner result with sensitive identifiers hidden',
      'FIAP Cloud Fundamentals certificate',
      'FIAP Python Development certificate',
      'SENAI Cybersecurity certificate',
      'SENAI Cybersecurity certificate with personal document hidden',
      'Information Security certificate with personal document hidden',
      'FIAP Big Data and Analytics certificate',
      'Rocketseat NLW Operator certificate'
    ] },
    { selector: '.credential-info p', en: [
      'Cloud, security, architecture, billing, and shared responsibility fundamentals.',
      'AI, blockchain, VR/AR, and IoT.',
      'Python, data structures, logic, and automation.',
      'Common threats, digital security practices, and data protection.',
      'Social engineering, malware prevention, and digital security fundamentals.',
      'Advanced study of information security fundamentals and practices.',
      'Governance, NoSQL, machine learning, and advanced analytics.',
      'Development of a complete project during Rocketseat NLW Operator.'
    ] },
    { selector: '#results-title + p', en: 'Objective indicators connected to my journey and public projects.' },
    { selector: '.result-card strong', en: ['2nd place', '17+', '3 areas', 'IFSP'] },
    { selector: '.result-card p', en: ['Show Rural Coopavel Hackathon', 'Personal and academic projects', 'Full Stack, AI, and Cybersecurity', 'Systems Analysis and Development — Campinas'] },
    { selector: '.result-card:nth-child(1)', attr: 'aria-label', en: 'View evidence from the Show Rural Coopavel Hackathon on GitHub' },
    { selector: '.result-card:nth-child(2)', attr: 'aria-label', en: 'View Nicolas Daniel public projects on GitHub' },
    { selector: '#contact-title + p', en: 'Available for internships, academic projects, and software development collaboration.' },
    { selector: '#contactName', attr: 'placeholder', en: 'your name' },
    { selector: '#contactEmail', attr: 'placeholder', en: 'email@domain.com' },
    { selector: '#contactSubject', attr: 'placeholder', en: 'opportunity, project, or collaboration' },
    { selector: '#contactMessage', attr: 'placeholder', en: 'Share the context, your goal, and the ideal next step...' },
    { selector: '.preflight-list', attr: 'aria-label', en: 'Field validation status' },
    { selector: '#messageBrief', en: 'brief_hint:// context + goal + next step help me provide a more useful answer.' },
    { selector: '.form-privacy', en: 'privacy_notice:// data is processed by Formspree only so I can reply to your message.' },
    { selector: '.readme-tabs', attr: 'aria-label', en: 'View mode' },
    { selector: '.readme-download', en: 'download .md' },
    { selector: '.readme-close', attr: 'aria-label', en: 'Close recruiter_profile.md' },
    { selector: '.readme-toc', attr: 'aria-label', en: 'Professional profile index' },
    { selector: '.readme-toc > strong', en: 'ON_THIS_PAGE' },
    { selector: '.footer-github', attr: 'aria-label', en: 'Open Nicolas Daniel GitHub profile' },
    { selector: '.footer-top', attr: 'aria-label', en: 'Back to top' },
    { selector: '.footer-top-label', en: 'Back to top' }
  ];

  let language = 'pt';

  function format(value, variables = {}) {
    return String(value).replace(/\{(\w+)\}/g, (_, key) => variables[key] ?? `{${key}}`);
  }

  function t(key, variables) {
    return format(ui[language]?.[key] ?? ui.pt[key] ?? key, variables);
  }

  function readLanguagePreference() {
    try {
      return localStorage.getItem('nicoverse-language');
    } catch {
      return null;
    }
  }

  function saveLanguagePreference(value) {
    try {
      localStorage.setItem('nicoverse-language', value);
    } catch {
      // The language mode still works when storage is unavailable.
    }
  }

  function captureTarget(target, nodes) {
    if (target.original) return;
    target.original = nodes.map(node => {
      if (target.attr) return node.getAttribute(target.attr) || '';
      return target.html ? node.innerHTML : node.textContent;
    });
  }

  function translateTargets(nextLanguage) {
    targets.forEach(target => {
      const nodes = [...document.querySelectorAll(target.selector)];
      if (!nodes.length) return;
      captureTarget(target, nodes);
      const translated = Array.isArray(target.en) ? target.en : nodes.map(() => target.en);
      const values = nextLanguage === 'en' ? translated : target.original;

      nodes.forEach((node, index) => {
        const value = values[index] ?? values[values.length - 1] ?? '';
        if (target.attr) node.setAttribute(target.attr, value);
        else if (target.html) node.innerHTML = value;
        else node.textContent = value;
      });
    });
  }

  function translateRepositoryLabels(nextLanguage) {
    document.querySelectorAll('.repo-button .repo-icon').forEach(icon => {
      const labelNode = [...icon.parentElement.childNodes].find(node => node.nodeType === Node.TEXT_NODE && node.nodeValue.trim());
      if (!labelNode) return;
      if (!labelNode.__ptLabel) labelNode.__ptLabel = labelNode.nodeValue;
      labelNode.nodeValue = nextLanguage === 'en' ? 'View Repository' : labelNode.__ptLabel;
    });
  }

  function setLanguage(nextLanguage, { persist = true, updateUrl = true } = {}) {
    language = nextLanguage === 'en' ? 'en' : 'pt';
    document.documentElement.lang = language === 'en' ? 'en' : 'pt-BR';
    document.documentElement.dataset.language = language;
    translateTargets(language);
    translateRepositoryLabels(language);

    document.querySelectorAll('.language-option[data-language]').forEach(button => {
      const active = button.dataset.language === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });

    const download = document.querySelector('.readme-download');
    if (download) download.href = language === 'en'
      ? 'assets/docs/recruiter_profile.en.md'
      : 'assets/docs/recruiter_profile.md';

    if (persist) saveLanguagePreference(language);
    if (updateUrl && window.history?.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', language);
      window.history.replaceState({}, '', url);
    }

    window.dispatchEvent(new CustomEvent('nicoverse:languagechange', { detail: { language } }));
  }

  function init() {
    const queryLanguage = new URLSearchParams(window.location.search).get('lang');
    const storedLanguage = readLanguagePreference();
    const browserLanguage = navigator.language?.toLowerCase().startsWith('pt') ? 'pt' : 'en';
    const initialLanguage = ['pt', 'en'].includes(queryLanguage)
      ? queryLanguage
      : (['pt', 'en'].includes(storedLanguage) ? storedLanguage : browserLanguage);

    document.querySelectorAll('.language-option[data-language]').forEach(button => {
      button.addEventListener('click', () => setLanguage(button.dataset.language));
    });
    setLanguage(initialLanguage, { persist: false, updateUrl: false });
  }

  window.NicoverseI18n = {
    init,
    setLanguage,
    t,
    get language() {
      return language;
    }
  };
})();
