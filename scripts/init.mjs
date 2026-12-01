#!/usr/bin/env node
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';

const __dirname = path.dirname(new URL(import.meta.url).pathname);
const toolkitRoot = path.resolve(__dirname, '..');

function parseArgs(argv) {
  const out = {
    command: 'init',
    target: process.cwd(),
    mode: 'init',
    profile: 'auto',
    withBridges: true,
    exportPrompts: false,
  };

  const args = [...argv];
  if (args[0] && !args[0].startsWith('--')) out.command = args.shift();

  for (let i = 0; i < args.length; i += 1) {
    const a = args[i];
    const next = args[i + 1];

    if (a === '--target' && next) {
      out.target = path.resolve(next);
      i += 1;
    } else if (a === '--mode' && next) {
      out.mode = next;
      i += 1;
    } else if (a === '--profile' && next) {
      out.profile = next;
      i += 1;
    } else if (a === '--with-bridges' && next) {
      out.withBridges = next !== 'false';
      i += 1;
    } else if (a === '--export-prompts' && next) {
      out.exportPrompts = next === 'true';
      i += 1;
    }
  }

  return out;
}

async function exists(p) {
  try {
    await fsp.access(p);
    return true;
  } catch {
    return false;
  }
}

async function ensureDir(p) {
  await fsp.mkdir(p, { recursive: true });
}

async function copyRecursive(src, dst, overwrite) {
  const stat = await fsp.stat(src);

  if (stat.isDirectory()) {
    await ensureDir(dst);
    const entries = await fsp.readdir(src);
    for (const entry of entries) {
      await copyRecursive(path.join(src, entry), path.join(dst, entry), overwrite);
    }
    return;
  }

  if (!overwrite && (await exists(dst))) return;

  await ensureDir(path.dirname(dst));
  await fsp.copyFile(src, dst);
}

function detectProfile(target) {
  const hasPackageJson = fs.existsSync(path.join(target, 'package.json'));
  const hasGraphqlConfig = fs.existsSync(path.join(target, 'graphql.config.yml'));
  const hasRootPom = fs.existsSync(path.join(target, 'pom.xml'));
  const hasFrontendWorkspace = fs.existsSync(path.join(target, 'frontend', 'pnpm-workspace.yaml'));

  if (hasPackageJson && hasGraphqlConfig) return 'react-headless';
  if (hasRootPom && hasFrontendWorkspace) return 'freemarker-blueprint';
  return 'react-headless';
}

async function writeIfMissing(filePath, content) {
  if (await exists(filePath)) return false;
  await ensureDir(path.dirname(filePath));
  await fsp.writeFile(filePath, content, 'utf8');
  return true;
}

async function writeWithMode(filePath, content, overwrite) {
  if (!overwrite) return writeIfMissing(filePath, content);
  await ensureDir(path.dirname(filePath));
  await fsp.writeFile(filePath, content, 'utf8');
  return true;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!['init', 'update'].includes(opts.command)) {
    console.error('Unsupported command. Use: init or update');
    process.exit(1);
  }

  const overwrite = opts.command === 'update' || opts.mode === 'update';
  const targetRepo = opts.target;
  const destinationRoot = path.join(targetRepo, '.ai', 'coremedia-copilot-toolkit');

  const payload = [
    '.github',
    'config',
    'knowledge',
    'templates',
    'profiles',
    'README.md',
    'CONTRIBUTING.md',
  ];

  const copied = [];
  for (const item of payload) {
    const src = path.join(toolkitRoot, item);
    const dst = path.join(destinationRoot, item);
    await copyRecursive(src, dst, overwrite);
    copied.push(item);
  }

  const resolvedProfile = opts.profile === 'auto' ? detectProfile(targetRepo) : opts.profile;
  const configExample = path.join(destinationRoot, 'config', 'examples', `${resolvedProfile}.yml`);
  const localConfig = path.join(destinationRoot, 'project-config.local.yml');

  if (await exists(configExample)) {
    const exampleContent = await fsp.readFile(configExample, 'utf8');
    await writeWithMode(localConfig, exampleContent, overwrite);
  }

  if (opts.withBridges) {
    const bridgePrimary = path.join(targetRepo, '.github', 'copilot-instructions.md');
    const bridgeSecondary = path.join(targetRepo, '.github', 'copilot-instructions.coremedia-toolkit.md');

    const bridgeText = [
      '# CoreMedia Toolkit Bridge',
      '',
      'This repository uses centralized toolkit guidance at:',
      '- .ai/coremedia-copilot-toolkit/.github/instructions/',
      '- .ai/coremedia-copilot-toolkit/knowledge/coremedia/',
      '- .ai/coremedia-copilot-toolkit/project-config.local.yml',
      '',
      'When working on CoreMedia tasks:',
      '1. Read the project config first.',
      '2. Apply architecture-specific instructions.',
      '3. Run and report real validation commands.',
      '4. Do not claim unexecuted checks as passed.',
      '',
    ].join('\n');

    if (await exists(bridgePrimary)) {
      await writeIfMissing(bridgeSecondary, bridgeText);
    } else {
      await writeIfMissing(bridgePrimary, bridgeText);
    }
  }

  if (opts.exportPrompts) {
    const srcPrompts = path.join(destinationRoot, '.github', 'prompts');
    const dstPrompts = path.join(targetRepo, '.github', 'prompts');
    await copyRecursive(srcPrompts, dstPrompts, false);
  }

  console.log('CoreMedia Copilot Toolkit setup complete.');
  console.log(`Target: ${targetRepo}`);
  console.log(`Destination: ${destinationRoot}`);
  console.log(`Profile: ${resolvedProfile}`);
  console.log(`Mode: ${overwrite ? 'update' : 'init'}`);
  console.log(`Copied: ${copied.join(', ')}`);
  console.log('Next: review .ai/coremedia-copilot-toolkit/project-config.local.yml and adjust unresolved fields.');
}

main().catch(err => {
  console.error('Toolkit initialization failed:', err);
  process.exit(1);
});
