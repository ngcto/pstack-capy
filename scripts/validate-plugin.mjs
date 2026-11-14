import { lstat, readFile, readdir, realpath, stat } from 'node:fs/promises';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import Ajv2020 from 'ajv/dist/2020.js';
import { parse } from 'yaml';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ignored = new Set(['.git', 'node_modules']);

export async function validatePlugin(directory) {
  directory = await realpath(directory);
  const errors = [];
  const files = [];
  let bytes = 0;
  const inside = (path) => {
    const rel = relative(directory, path);
    return rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel);
  };
  async function walk(path, ancestors = new Set()) {
    const target = await realpath(path);
    if (!inside(target)) {
      errors.push(`${relative(directory, path)} resolves outside the plugin`);
      return;
    }
    const info = await stat(path);
    if (info.isDirectory()) {
      if (ancestors.has(target)) {
        errors.push(`${relative(directory, path)} contains a directory cycle`);
        return;
      }
      const next = new Set([...ancestors, target]);
      for (const name of await readdir(path)) {
        if (!ignored.has(name)) await walk(resolve(path, name), next);
      }
    } else if (info.isFile()) {
      files.push(path);
      bytes += info.size;
    }
  }
  await walk(directory);
  if (files.length > 2000) errors.push(`Package has ${files.length} files; limit is 2000`);
  if (bytes > 20 * 1024 * 1024) errors.push(`Package is ${bytes} bytes; limit is 20 MiB`);
  const ajv = new Ajv2020({ allErrors: true });
  const manifests = {};
  for (const name of ['plugin', 'mcp']) {
    try {
      const path = resolve(directory, `${name}.json`);
      if (!inside(await realpath(path))) throw new Error('Manifest resolves outside the plugin');
      const value = JSON.parse(await readFile(path, 'utf8'));
      const schema = JSON.parse(await readFile(resolve(root, `tests/schemas/${name}.schema.json`), 'utf8'));
      const validate = ajv.compile(schema);
      if (!validate(value)) errors.push(`${name}.json: ${ajv.errorsText(validate.errors)}`);
      manifests[name] = value;
    } catch (error) {
      errors.push(`${name}.json: ${error.message}`);
    }
  }
  const plugin = manifests.plugin;
  if (plugin && !/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/.test(plugin.version ?? '')) {
    errors.push('plugin.json needs a semantic version');
  }
  const icon = plugin?.extensions?.['ai.capy']?.icon;
  if (icon) {
    try {
      const path = resolve(directory, icon);
      if (!inside(await realpath(path))) throw new Error('Icon resolves outside the plugin');
      if ((await stat(path)).size > 256 * 1024) throw new Error('Icon exceeds 256 KiB');
    } catch (error) {
      errors.push(`icon: ${error.message}`);
    }
  }
  let skills = 0;
  const skillsRoot = resolve(directory, 'skills');
  try {
    for (const entry of await readdir(skillsRoot, { withFileTypes: true })) {
      if (!entry.isDirectory() && !entry.isSymbolicLink()) continue;
      const name = entry.name;
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 64) {
        errors.push(`Invalid skill folder: ${name}`);
      }
      try {
        const path = resolve(skillsRoot, name, 'SKILL.md');
        if (!inside(await realpath(path))) throw new Error('Skill resolves outside the plugin');
        const text = await readFile(path, 'utf8');
        const frontmatter = text.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
        if (!frontmatter) throw new Error('Missing YAML frontmatter');
        const metadata = parse(frontmatter[1]);
        if (metadata?.name !== name) throw new Error('Frontmatter name must match the folder');
        if (typeof metadata.description !== 'string' || !metadata.description.trim() || metadata.description.length > 1024) {
          throw new Error('Description must contain 1–1024 characters');
        }
        skills++;
      } catch (error) {
        errors.push(`skills/${name}: ${error.message}`);
      }
    }
  } catch (error) {
    errors.push(`skills: ${error.message}`);
  }
  for (const path of files.filter((path) => path.endsWith('.md'))) {
    const text = (await readFile(path, 'utf8')).replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm, '');
    for (const match of text.matchAll(/!?\[[^\]\n]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
      let link = match[1].replace(/^<|>$/g, '');
      if (/^(?:[a-z][a-z0-9+.-]*:|\/|#)/i.test(link)) continue;
      link = link.split(/[?#]/)[0];
      if (!link || /[<>{}*`]/.test(link)) continue;
      try {
        const target = resolve(dirname(path), decodeURIComponent(link));
        await lstat(target);
        if (!inside(await realpath(target))) throw new Error('Link resolves outside the plugin');
      } catch (error) {
        errors.push(`${relative(directory, path)}: broken link ${match[1]} (${error.code ?? error.message})`);
      }
    }
  }
  return { errors, skills, files: files.length, bytes };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = await validatePlugin(process.argv[2] ?? root);
  if (result.errors.length) {
    console.error(result.errors.join('\n'));
    process.exitCode = 1;
  } else {
    console.log(`Valid pstack-capy plugin: ${result.skills} skills, ${result.files} files, ${result.bytes} bytes`);
  }
}
