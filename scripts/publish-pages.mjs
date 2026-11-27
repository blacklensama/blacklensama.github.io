import { cp, mkdtemp, writeFile } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import path from 'node:path';

if (process.env.RUNNER_ENVIRONMENT !== 'self-hosted') throw new Error('Branch publishing requires the authorized local runner');
if (process.env.GITHUB_REF !== 'refs/heads/main') throw new Error('Only main can publish');
const repo = process.env.GITHUB_REPOSITORY;
const sha = process.env.GITHUB_SHA;
if (repo !== 'blacklensama/blacklensama.github.io' || !/^[a-f0-9]{40}$/.test(sha || '')) throw new Error('Invalid publication target');
const gh = process.platform === 'win32' ? path.join(process.env.LOCALAPPDATA, 'Programs', 'blog-tools', 'gh', 'bin', 'gh.exe') : 'gh';
execFileSync(gh, ['auth', 'status', '--hostname', 'github.com'], { stdio: 'ignore' });
const staging = await mkdtemp(path.join(process.env.RUNNER_TEMP, 'blog-pages-'));
const quote = value => "'" + value.replaceAll("'", "'\\''") + "'";
const helper = `!${quote(gh.replaceAll('\\', '/'))} auth git-credential`;
const options = { cwd: staging, stdio: 'inherit' };
function git(...args) {
  // GitHub CLI retrieves the owner's existing login from the OS credential store.
  // No credential is written to source, arguments, or environment variables.
  execFileSync('git', ['-c', 'credential.helper=', '-c', `credential.helper=${helper}`, ...args], options);
}
git('init', '--quiet', '-b', 'gh-pages');
git('config', 'core.autocrlf', 'false');
git('config', 'user.name', 'github-actions[bot]');
git('config', 'user.email', '41898282+github-actions[bot]@users.noreply.github.com');
git('remote', 'add', 'origin', `https://github.com/${repo}.git`);
git('fetch', '--quiet', '--depth=1', 'origin', 'gh-pages');
// Set the parent without checking out old files, so removed assets stay removed.
git('reset', '--quiet', '--mixed', 'FETCH_HEAD');
await cp(path.resolve('public'), staging, { recursive: true });
await writeFile(path.join(staging, '.nojekyll'), '');
// Preserve bytes: changing line endings breaks Hugo's fingerprint/SRI hashes.
await writeFile(path.join(staging, '.gitattributes'), '* -text\n');
await writeFile(path.join(staging, '.build-revision'), `${sha}\n`);
git('add', '--all');
const diff = spawnSync('git', ['diff', '--cached', '--quiet'], { cwd: staging });
if (diff.status === 0) {
  console.log('Published content is already up to date.');
} else if (diff.status === 1) {
  git('commit', '--quiet', '-m', `Publish source ${sha.slice(0, 12)}`);
  git('push', 'origin', 'gh-pages');
  console.log(`Published verified source ${sha} to gh-pages.`);
} else {
  throw new Error('Unable to compare generated output');
}
