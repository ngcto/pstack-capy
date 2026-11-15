import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve } from 'node:path';
import { test } from 'node:test';
import { validatePlugin } from '../scripts/validate-plugin.mjs';

async function fixture(t) {
  const path = await mkdtemp(resolve(tmpdir(), 'pstack-capy-'));
  t.after(() => rm(path, { recursive: true, force: true }));
  await mkdir(resolve(path, 'skills/example'), { recursive: true });
  await writeFile(resolve(path, 'plugin.json'), JSON.stringify({
    $schema: 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json',
    name: 'example', version: '1.0.0',
  }));
  await writeFile(resolve(path, 'mcp.json'), JSON.stringify({
    $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
    mcpServers: {},
  }));
  await writeFile(resolve(path, 'skills/example/SKILL.md'), '---\nname: example\ndescription: Use for example tasks.\n---\n\n# Example\n');
  return path;
}

test('a discoverable skill-only plugin passes validation', async (t) => {
  const result = await validatePlugin(await fixture(t));
  assert.deepEqual(result.errors, []);
  assert.equal(result.skills, 1);
});

test('skill descriptions are required and bounded', async (t) => {
  const path = await fixture(t);
  for (const description of ['', 'a'.repeat(1025)]) {
    await writeFile(resolve(path, 'skills/example/SKILL.md'), `---\nname: example\ndescription: '${description}'\n---\n`);
    const result = await validatePlugin(path);
    assert.ok(result.errors.some((error) => error.includes('Description')));
  }
});

test('manifest schema rejects invalid component configuration', async (t) => {
  const path = await fixture(t);
  await writeFile(resolve(path, 'mcp.json'), JSON.stringify({
    $schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json',
    mcpServers: { example: { type: 'stdio' } },
  }));
  assert.ok((await validatePlugin(path)).errors.some((error) => error.startsWith('mcp.json:')));
});

test('local Markdown links resolve from their own files', async (t) => {
  const path = await fixture(t);
  const file = resolve(path, 'README.md');
  await writeFile(file, '[Example](skills/example/SKILL.md)\n');
  assert.deepEqual((await validatePlugin(path)).errors, []);
  await writeFile(file, '[Missing](missing.md)\n');
  assert.ok((await validatePlugin(path)).errors.some((error) => error.includes('broken link missing.md')));
});

test('package files cannot resolve outside the plugin', async (t) => {
  const path = await fixture(t);
  await symlink(resolve(path, '..'), resolve(path, 'outside'));
  assert.ok((await validatePlugin(path)).errors.some((error) => error.includes('outside the plugin')));
});

test('directory cycles are rejected without recursing indefinitely', async (t) => {
  const path = await fixture(t);
  await symlink(path, resolve(path, 'cycle'));
  assert.ok((await validatePlugin(path)).errors.some((error) => error.includes('directory cycle')));
});

test('the complete plugin is discoverable with valid local references', async () => {
  const path = new URL('../', import.meta.url).pathname;
  const result = await validatePlugin(path);
  assert.deepEqual(result.errors, []);
  assert.ok(result.skills > 0);
  const manifest = JSON.parse(await readFile(resolve(path, 'plugin.json'), 'utf8'));
  assert.equal(manifest.name, 'pstack');
  assert.equal(manifest.extensions['ai.capy'].displayName, 'pstack');
  assert.equal(manifest.repository, 'https://github.com/ngcto/pstack-capy');
});
