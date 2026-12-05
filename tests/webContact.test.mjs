import assert from 'node:assert/strict';
import { TokenBucketLimiter, validateContactInput } from '../web/js/contact.js';

const limiter = new TokenBucketLimiter(2, 0.01);
assert.equal(limiter.tryConsume(1), true);
assert.equal(limiter.tryConsume(1), true);
assert.equal(limiter.tryConsume(1), false);

assert.equal(validateContactInput({ name: 'A', email: 'a@b.com', message: 'hello world!' }).valid, false);
assert.equal(validateContactInput({ name: 'Yaswanth', email: 'bad-email', message: 'hello world!' }).valid, false);
assert.equal(validateContactInput({ name: 'Yaswanth', email: 'y@example.com', message: 'short' }).valid, false);
assert.equal(
  validateContactInput({ name: 'Yaswanth', email: 'y@example.com', message: 'Interested in your architecture!' }).valid,
  true
);

console.log('All webContact unit tests passed!');
