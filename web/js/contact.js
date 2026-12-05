export class TokenBucketLimiter {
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

export function validateContactInput({ name, email, message }) {
  if (!name || name.trim().length < 2) {
    return { valid: false, error: 'Please enter your name (at least 2 characters).' };
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  if (!message || message.trim().length < 10) {
    return { valid: false, error: 'Please include a message of at least 10 characters.' };
  }
  return { valid: true };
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
    const check = validateContactInput({ name, email, message });

    if (!check.valid) {
      showToast(toastContainer, check.error, 'error');
      return;
    }

    showToast(toastContainer, `Thanks ${name}! Your message has been queued.`, 'success');
    formEl.reset();
  });
}
