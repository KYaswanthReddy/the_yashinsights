import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';

const port = 4319;
const proc = spawn('node', ['server.mjs'], { env: { ...process.env, PORT: String(port) } });

await new Promise((resolve) => setTimeout(resolve, 400));

try {
  const healthRes = await fetch(`http://localhost:${port}/healthz`);
  assert.equal(healthRes.status, 200);
  const health = await healthRes.json();
  assert.equal(health.status, 'ok');

  const homeRes = await fetch(`http://localhost:${port}/`);
  assert.equal(homeRes.status, 200);
  assert.match(homeRes.headers.get('content-type') || '', /text\/html/);

  const missingRes = await fetch(`http://localhost:${port}/does-not-exist.txt`);
  assert.equal(missingRes.status, 404);

  console.log('All server integration tests passed!');
} finally {
  proc.kill('SIGTERM');
}
