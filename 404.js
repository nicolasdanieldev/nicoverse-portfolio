const diagnosticTerminal = document.getElementById('diagnostic-terminal');
const diagnosticButtons = document.querySelectorAll('[data-diagnostic]');
const historyBackButton = document.getElementById('history-back');

const diagnosticOutput = {
  ping: [
    '[PING] Resolving home node... 127.0.0.1',
    '[OK] home responded in 1ms // secure route available'
  ],
  trace: [
    '[TRACE] current_uri → routing_table → null',
    '[WARN] hop_03 unreachable // fallback route: index.html'
  ]
};

function appendDiagnosticLine(text, className = 'term-response') {
  if (!diagnosticTerminal) return;
  const line = document.createElement('p');
  line.className = className;
  line.textContent = text;
  diagnosticTerminal.appendChild(line);
  diagnosticTerminal.scrollTop = diagnosticTerminal.scrollHeight;
}

diagnosticButtons.forEach(button => {
  button.addEventListener('click', () => {
    const command = button.dataset.diagnostic;
    appendDiagnosticLine(`root@nicoverse:~$ run ${command}`, 'prompt');

    if (command === 'home') {
      appendDiagnosticLine('[ROUTE] Returning to trusted base node...');
      window.setTimeout(() => window.location.assign('index.html'), 350);
      return;
    }

    diagnosticOutput[command]?.forEach((line, index) => {
      window.setTimeout(() => appendDiagnosticLine(line), (index + 1) * 180);
    });
  });
});

historyBackButton?.addEventListener('click', () => {
  if (window.history.length > 1) window.history.back();
  else window.location.assign('index.html');
});
