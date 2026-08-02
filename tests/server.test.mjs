import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import test from 'node:test';

const { version } = createRequire(import.meta.url)('../package.json');

function startServer() {
  const child = spawn(process.execPath, ['dist/index.js'], {
    env: {
      ...process.env,
      GOOGLE_API_KEY: 'test-key',
      SEARCH_ENGINE_ID: 'test-engine',
    },
    stdio: ['pipe', 'pipe', 'pipe'],
  });
  const pending = new Map();
  let buffer = '';
  let nextId = 1;

  child.stdout.setEncoding('utf8');
  child.stdout.on('data', (chunk) => {
    buffer += chunk;
    const lines = buffer.split('\n');
    buffer = lines.pop() ?? '';
    for (const line of lines) {
      if (!line.trim()) continue;
      const message = JSON.parse(line);
      const request = pending.get(message.id);
      if (!request) continue;
      pending.delete(message.id);
      message.error ? request.reject(message.error) : request.resolve(message.result);
    }
  });

  return {
    child,
    notify(method) {
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method })}\n`);
    },
    request(method, params = {}) {
      const id = nextId++;
      child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
      return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
    },
  };
}

test('the packaged server exposes the search tools', { timeout: 5000 }, async (t) => {
  const server = startServer();
  t.after(() => server.child.kill());

  const initialized = await server.request('initialize', {
    protocolVersion: '2024-11-05',
    capabilities: {},
    clientInfo: { name: 'efficient-search-test', version: '1.0.0' },
  });
  server.notify('notifications/initialized');

  assert.equal(initialized.serverInfo.version, version);

  const { tools } = await server.request('tools/list');
  assert.deepEqual(
    tools.map(({ name }) => name).sort(),
    ['clear_cache', 'get_cache_stats', 'web_search']
  );
});
