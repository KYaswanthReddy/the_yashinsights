import assert from 'node:assert/strict';
import { estimateSystemCapacity } from '../web/js/estimator.js';

const highCache = estimateSystemCapacity({ rps: 10000, cacheHitPct: 90, payloadKb: 10 });
assert.equal(highCache.originRps, 1000);
assert.equal(highCache.bandwidthMbps, 800);
assert.equal(highCache.recommendedNodes, 2);

const lowCache = estimateSystemCapacity({ rps: 10000, cacheHitPct: 0, payloadKb: 10 });
assert.equal(lowCache.originRps, 10000);
assert.ok(lowCache.estimatedP95Ms > highCache.estimatedP95Ms);
assert.ok(lowCache.recommendedNodes >= 7);

console.log('All webEstimator unit tests passed!');
