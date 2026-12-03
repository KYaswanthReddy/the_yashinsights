class TokenBucketLimiter {
  constructor(capacity = 3, refillRatePerSec = 0.1) {
    this.capacity = capacity;
    this.refillRate = refillRatePerSec;
    this.tokens = capacity;
    this.lastRefill = Date.now();
  }

  tryConsume(count = 1) {
    const now = Date.now();
    const elapsed = (now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.capacity, this.tokens + elapsed * this.refillRate);
    this.lastRefill = now;
    if (this.tokens >= count) {
      this.tokens -= count;
      return true;
    }
    return false;
  }
}

export function showToast(containerEl, message, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = message;
  containerEl.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

export function initContactForm(formEl, toastContainer) {
  const limiter = new TokenBucketLimiter(3, 0.1);

  formEl?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!limiter.tryConsume(1)) {
      showToast(toastContainer, 'Rate limit exceeded. Please wait before sending again.', 'error');
      return;
    }

    const name = formEl.name.value.trim();
    const email = formEl.email.value.trim();
    const message = formEl.message.value.trim();

    if (name.length < 2) {
      showToast(toastContainer, 'Please enter your name (at least 2 characters).', 'error');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast(toastContainer, 'Please enter a valid email address.', 'error');
      return;
    }
    if (message.length < 10) {
      showToast(toastContainer, 'Please include a message of at least 10 characters.', 'error');
      return;
    }

    showToast(toastContainer, `Thanks ${name}! Your message has been queued.`, 'success');
    formEl.reset();
  });
}
