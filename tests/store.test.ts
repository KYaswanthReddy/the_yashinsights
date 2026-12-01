import { Store } from '../src/state/store.js';

function testStore() {
  const store = new Store({ count: 0, label: 'init' });
  let latestCount = -1;

  const unsubscribe = store.subscribe((state) => {
    latestCount = state.count;
  });

  store.setState({ count: 1 });
  console.assert(store.getState().count === 1, 'State count should update to 1');
  console.assert(latestCount === 1, 'Subscriber should observe updated count');

  store.setState((prev) => ({ count: prev.count + 4 }));
  console.assert(store.getState().count === 5, 'Functional updater should increment count');

  unsubscribe();
  store.setState({ count: 10 });
  console.assert(latestCount === 5, 'Unsubscribed listener should not update');

  console.log('All Store unit tests passed!');
}

testStore();
