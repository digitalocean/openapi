const assert = require('node:assert/strict');
const { existsSync, readdirSync, readFileSync, statSync } = require('node:fs');
const { dirname, join, resolve } = require('node:path');
const { test } = require('node:test');

const root = resolve(__dirname, '..', 'specification');

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return /\.ya?ml$/.test(name) ? [path] : [];
  });

test('every relative $ref points to an existing file', () => {
  const missing = [];
  for (const file of walk(root)) {
    for (const line of readFileSync(file, 'utf8').split('\n')) {
      const m = line.match(/^\s*\$ref:\s*['"]?([^'"#\s]+\.ya?ml)/);
      if (m && !existsSync(resolve(dirname(file), m[1]))) {
        missing.push(`${file}: ${m[1]}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});
