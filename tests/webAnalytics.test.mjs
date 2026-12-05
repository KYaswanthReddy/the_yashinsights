import assert from 'node:assert/strict';
import { ClientAnalytics } from '../web/js/analytics.js';

const tracker = new ClientAnalytics();
for (let i = 1; i <= 7; i++) {
  tracker.track(`event_${i}`, { index: i });
}

const summary = tracker.getSummary();
assert.equal(summary.totalEvents, 7);
assert.equal(summary.recent.length, 5);
assert.equal(summary.recent[0].name, 'event_3');
assert.equal(summary.recent[4].name, 'event_7');

console.log('All webAnalytics unit tests passed!');
