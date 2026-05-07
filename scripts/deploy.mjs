import { spawn } from 'node:child_process';
import fs from 'node:fs';

const defaultProjectName = 'responsive-restaurant-menu-cloudflare-pages';
const projectName =
  process.env.CF_PAGES_PROJECT_NAME ||
  process.env.CLOUDFLARE_PAGES_PROJECT_NAME ||
  process.env.CLOUDFLARE_PROJECT_NAME ||
  defaultProjectName;

function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: 'inherit',
      shell: process.platform === 'win32',
      ...options
    });

    child.on('exit', code => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(' ')} failed with exit code ${code}`));
    });
  });
}

if (!fs.existsSync('public')) {
  console.error('Missing public folder. Run this command from the project root.');
  process.exit(1);
}

if (!fs.existsSync('functions')) {
  console.error('Missing functions folder. Cloudflare Pages Functions must be in the project root.');
  process.exit(1);
}

console.log(`Deploying to Cloudflare Pages project: ${projectName}`);
console.log('Tip: change the project name by setting CF_PAGES_PROJECT_NAME in Cloudflare/GitHub environment variables.');

await run('node', ['scripts/validate.mjs']);
await run('wrangler', [
  'pages',
  'deploy',
  'public',
  '--project-name',
  projectName
]);
