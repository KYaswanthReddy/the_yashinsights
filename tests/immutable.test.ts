import { deepFreeze, deepClone } from '../src/utils/immutable.js';

function testImmutabilityUtils() {
  const original = { a: 1, nested: { b: 2 } };
  const cloned = deepClone(original);

  console.assert(cloned.nested.b === 2, 'Clone should copy nested properties');
  cloned.nested.b = 99;
  console.assert(original.nested.b === 2, 'Mutation on clone should not alter original');

  const frozen = deepFreeze({ x: 10, inner: { y: 20 } });
  let threw = false;
  try {
    (frozen as any).inner.y = 30;
  } catch (e) {
    threw = true;
  }
  console.assert(frozen.inner.y === 20 || threw, 'Frozen object should resist nested mutation');

  console.log('All immutability utility unit tests passed!');
}

testImmutabilityUtils();
