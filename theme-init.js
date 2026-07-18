document.documentElement.classList.add('js');

try {
  const savedTheme = localStorage.getItem('nicoverse-theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
    document.documentElement.classList.add('light');
  }
} catch {
  // O site continua funcional quando o navegador bloqueia armazenamento local.
}
