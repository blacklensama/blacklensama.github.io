import { readFile, writeFile, mkdir, appendFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import path from 'node:path';

const version = (await readFile('.hugo-version', 'utf8')).trim();
if (!/^\d+\.\d+\.\d+$/.test(version)) throw new Error('Invalid pinned Hugo version');
const windows = process.platform === 'win32';
if (!windows && process.platform !== 'linux') throw new Error('Unsupported runner OS');
const archive = `hugo_extended_${version}_${windows ? 'windows-amd64.zip' : 'linux-amd64.tar.gz'}`;
const base = `https://github.com/gohugoio/hugo/releases/download/v${version}`;
const temp = process.env.RUNNER_TEMP;
if (!temp || !process.env.GITHUB_PATH) throw new Error('Run this installer inside GitHub Actions');
async function download(name) {
  // Windows web requests use the machine's network/proxy settings.
  if (windows) {
    const destination = path.join(temp, name);
    const quote = value => "'" + value.replaceAll("'", "''") + "'";
    const command = "$ErrorActionPreference='Stop'; [Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; Invoke-WebRequest -UseBasicParsing -TimeoutSec 120 -Uri " + quote(`${base}/${name}`) + ' -OutFile ' + quote(destination);
    const powershell = path.join(process.env.SystemRoot, 'System32', 'WindowsPowerShell', 'v1.0', 'powershell.exe');
    execFileSync(powershell, ['-NoProfile', '-NonInteractive', '-Command', command], { stdio: 'inherit' });
    return readFile(destination);
  }
  let lastError;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(`${base}/${name}`, { signal: AbortSignal.timeout(120000) });
      if (!response.ok) throw new Error(`Download failed: ${response.status} ${name}`);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) { lastError = error; }
  }
  throw lastError;
}
const checksums = (await download(`hugo_${version}_checksums.txt`)).toString('utf8');
const expected = checksums.split('\n').map(line => line.trim().split(/\s+/)).find(parts => parts[1] === archive)?.[0];
if (!expected) throw new Error('Hugo checksum not found');
const data = await download(archive);
const actual = createHash('sha256').update(data).digest('hex');
if (actual !== expected.toLowerCase()) throw new Error('Hugo SHA256 mismatch');
const archivePath = path.join(temp, archive);
const bin = path.join(temp, 'hugo-bin');
await writeFile(archivePath, data);
await mkdir(bin, { recursive: true });
const tar = windows ? path.join(process.env.SystemRoot, 'System32', 'tar.exe') : 'tar';
execFileSync(tar, ['-xf', archivePath, '-C', bin], { stdio: 'inherit' });
const paths = [bin];
if (windows) {
  const git = execFileSync('where.exe', ['git'], { encoding: 'utf8' }).trim().split(/\r?\n/)[0];
  const gitRoot = path.dirname(path.dirname(git));
  paths.push(path.join(gitRoot, 'bin'), path.join(gitRoot, 'usr', 'bin'));
}
await appendFile(process.env.GITHUB_PATH, paths.join('\n') + '\n', 'utf8');
console.log(`Verified Hugo ${version} SHA256 ${actual}`);
