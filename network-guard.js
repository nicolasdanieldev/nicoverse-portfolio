(function setupNicoverseNetworkGuard() {
  let initialized = false;
  let hideTimer;
  let previousFocus;

  function initNetworkGuard() {
    if (initialized) return;

    const modal = document.getElementById('network-guard-modal');
    const statusLabel = document.getElementById('net-status-label');
    const reconnectLabel = document.getElementById('net-reconnect-label');
    const content = modal?.querySelector('.net-guard-content');
    if (!modal) return;
    initialized = true;

    function showOfflineAlert() {
      window.clearTimeout(hideTimer);
      if (modal.hidden) previousFocus = document.activeElement;
      if (statusLabel) {
        statusLabel.textContent = 'DISCONNECTED';
        statusLabel.className = 'offline-text';
      }
      if (reconnectLabel) reconnectLabel.textContent = 'Aguardando reconexão...';
      modal.hidden = false;
      document.body.classList.add('network-guard-open');
      content?.focus({ preventScroll: true });
    }

    function showReconnectedStatus() {
      if (modal.hidden) return;
      if (statusLabel) {
        statusLabel.textContent = 'ONLINE // SECURE';
        statusLabel.className = 'online-text';
      }
      if (reconnectLabel) reconnectLabel.textContent = '[RECONNECTING...] Canal seguro restabelecido.';
      hideTimer = window.setTimeout(() => {
        modal.hidden = true;
        document.body.classList.remove('network-guard-open');
        if (previousFocus instanceof HTMLElement) previousFocus.focus({ preventScroll: true });
      }, 650);
    }

    function updateOnlineStatus() {
      if (navigator.onLine) showReconnectedStatus();
      else showOfflineAlert();
    }

    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus();
  }

  window.NicoverseNetworkGuard = { init: initNetworkGuard };
  document.addEventListener('DOMContentLoaded', initNetworkGuard, { once: true });
}());
