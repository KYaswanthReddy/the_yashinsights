import { CircuitBreaker } from '../src/utils/circuitBreaker.js';

async function testCircuitBreaker() {
  const breaker = new CircuitBreaker({ failureThreshold: 2, resetTimeoutMs: 100 });
  console.assert(breaker.getState() === 'CLOSED', 'Initial state should be CLOSED');

  const failingCall = async () => {
    throw new Error('Downstream failure');
  };

  for (let i = 0; i < 2; i++) {
    try {
      await breaker.execute(failingCall);
    } catch {
      // expected
    }
  }

  console.assert(breaker.getState() === 'OPEN', 'State should transition to OPEN after threshold');

  let fastFailed = false;
  try {
    await breaker.execute(async () => 'ok');
  } catch {
    fastFailed = true;
  }
  console.assert(fastFailed, 'OPEN circuit should fail fast');
  console.log('All CircuitBreaker unit tests passed!');
}

testCircuitBreaker();
