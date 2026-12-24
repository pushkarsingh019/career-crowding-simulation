import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

test('the production page loads a compiled entry point', () => {
  const html = readFileSync('build/index.html', 'utf8');
  assert.match(html, /id=["']root["']/);
  assert.doesNotMatch(html, /%PUBLIC_URL%|src="\/src\//);
  const assets = Array.from(html.matchAll(/(?:href|src)="[^"]*?\/(assets\/[^"]+\.(?:js|css))"/g), m => m[1]);
  assert.ok(assets.some(path => path.endsWith('.js')));
  for (const path of assets) assert.ok(statSync(join('build', path)).size > 0, path);
});
