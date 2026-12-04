import assert from 'node:assert/strict';
import { BrowserLRUCache } from '../web/js/cache.js';

const cache = new BrowserLRUCache(2, 60);
cache.set('projects', [1, 2]);
cache.set('skills', [3, 4]);

assert.deepEqual(cache.get('projects'), [1, 2]);
cache.set('experience', [5, 6]); // should evict 'skills' as LRU
assert.equal(cache.get('skills'), undefined);
assert.deepEqual(cache.get('experience'), [5, 6]);
assert.equal(cache.getHitRate(), 67);

console.log('All BrowserLRUCache unit tests passed!');
