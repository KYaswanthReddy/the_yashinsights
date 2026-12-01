import { EventBus } from '../src/utils/eventBus.js';

interface TestEvents {
  [key: string]: unknown;
  ping: { count: number };
}

function testEventBus() {
  const bus = new EventBus<TestEvents>();
  let received = 0;

  const unsubscribe = bus.subscribe('ping', (payload) => {
    received += payload.count;
  });

  bus.publish('ping', { count: 2 });
  console.assert(received === 2, 'Subscriber should receive published payload');

  unsubscribe();
  bus.publish('ping', { count: 5 });
  console.assert(received === 2, 'Unsubscribed listener should not receive events');

  console.log('All EventBus unit tests passed!');
}

testEventBus();
