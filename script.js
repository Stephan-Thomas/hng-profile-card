const timeEl = document.querySelector('[data-testid="test-user-time"]');

setInterval(() => {
  timeEl.textContent = Date.now();
}, 1000);
