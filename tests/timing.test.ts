import { debounce, throttle } from '../src/utils/timing.js';

function testTimingUtils() {
  let debounceCount = 0;
  const debounced = debounce(() => { debounceCount++; }, 50);

  debounced();
  debounced();
  debounced();
  console.assert(debounceCount === 0, 'Debounced function should not have executed immediately');

  let throttleCount = 0;
  const throttled = throttle(() => { throttleCount++; }, 100);

  throttled();
  throttled();
  console.assert(throttleCount === 1, 'Throttled function should only execute once within limit');

  console.log('All timing utility unit tests passed!');
}

testTimingUtils();
