import { computeBackoffDelay, withRetry } from '../src/utils/retryPolicy.js';

async function testRetryPolicy() {
  const delay0 = computeBackoffDelay(0, { maxAttempts: 3, baseDelayMs: 100, maxDelayMs: 1000, jitter: false });
  const delay2 = computeBackoffDelay(2, { maxAttempts: 3, baseDelayMs: 100, maxDelayMs: 1000, jitter: false });
  const capped = computeBackoffDelay(5, { maxAttempts: 6, baseDelayMs: 100, maxDelayMs: 1000, jitter: false });

  console.assert(delay0 === 100, 'Attempt 0 delay should equal baseDelayMs');
  console.assert(delay2 === 400, 'Attempt 2 delay should scale exponentially');
  console.assert(capped === 1000, 'Delay should be capped at maxDelayMs');

  let attempts = 0;
  const result = await withRetry(
    async () => {
      attempts += 1;
      if (attempts < 2) throw new Error('Transient error');
      return 'recovered';
    },
    { maxAttempts: 3, baseDelayMs: 1, maxDelayMs: 10, jitter: false }
  );

  console.assert(result === 'recovered' && attempts === 2, 'withRetry should recover on second attempt');
  console.log('All RetryPolicy unit tests passed!');
}

testRetryPolicy();
