import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const contentRoot = 'src/content';
const outputPath = path.join(process.cwd(), 'src/data/content-last-modified.json');
const publicationOutputPath = path.join(process.cwd(), 'src/data/content-first-published.json');

function readSnapshot(filePath) {
  try {
    return JSON.parse(readFileSync(filePath, 'utf8'));
  } catch {
    // A missing snapshot is okay when building an older checkout.
    return {};
  }
}

const snapshot = readSnapshot(outputPath);
const publicationSnapshot = readSnapshot(publicationOutputPath);

async function git(args) {
  const { stdout } = await execFileAsync('git', args, { cwd: process.cwd(), encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
  return stdout;
}

let hasCompleteHistory = false;
try {
  hasCompleteHistory = (await git(['rev-parse', '--is-shallow-repository'])).trim() === 'false';
} catch {
  // Keep the checked-in snapshot when Git history is unavailable.
}

const historyTimestamps = new Map();
const historyPublicationDates = new Map();
if (hasCompleteHistory) {
  try {
    const files = (await git(['ls-files', '-z', '--', contentRoot])).split('\0').filter((file) => file.endsWith('.md'));
    const lastCommitDate = async (diffFilter, filePath) =>
      (await git(['log', '--follow', `--diff-filter=${diffFilter}`, '-1', '--format=%cI', '--', filePath])).trim();
    const readNext = async () => {
      for (let filePath = files.pop(); filePath; filePath = files.pop()) {
        const timestamp = await lastCommitDate('AMT', filePath);
        if (timestamp) historyTimestamps.set(filePath, timestamp);
        const publicationDate = await lastCommitDate('A', filePath);
        if (publicationDate) historyPublicationDates.set(filePath, publicationDate);
      }
    };
    await Promise.all(Array.from({ length: Math.min(8, availableParallelism()) }, readNext));
  } catch {
    // Preserve the checked-in snapshot if Git history cannot be read.
  }
}

const timestamps = new Map([...Object.entries(snapshot), ...historyTimestamps]);
const publicationDates = new Map([...Object.entries(publicationSnapshot), ...historyPublicationDates]);

// Workers Builds checks out limited Git history. Ask GitHub for the current
// commit's changed paths and committer time so only files changed in that
// commit get refreshed; the checked-in snapshot covers all other files.
if (process.env.WORKERS_CI_COMMIT_SHA) {
  try {
    const sha = process.env.WORKERS_CI_COMMIT_SHA;
    const response = await fetch(`https://api.github.com/repos/kmbzn/keybasezone/commits/${sha}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'User-Agent': 'keybasezone-timestamp-sync',
      },
    });
    if (response.ok) {
      const commit = await response.json();
      const commitTimestamp = commit.commit?.committer?.date;
      if (commitTimestamp) {
        for (const file of commit.files || []) {
          if (file.filename.startsWith(`${contentRoot}/`) && file.filename.endsWith('.md')) {
            if (file.status === 'renamed') {
              const previousDate = publicationDates.get(file.previous_filename);
              if (previousDate) publicationDates.set(file.filename, previousDate);
              continue;
            }
            timestamps.set(file.filename, commitTimestamp);
            if (file.status === 'added' && !publicationDates.has(file.filename)) {
              publicationDates.set(file.filename, commitTimestamp);
            }
          }
        }
      }
    }
  } catch {
    // Retain the committed per-document dates if GitHub's API is unavailable.
  }
}

// Drop deleted articles. A path still in HEAD may be an uncommitted rename whose
// original dates the next build needs, so keep it until the rename is committed.
let headFiles = new Set();
try {
  headFiles = new Set((await git(['ls-tree', '-r', '-z', '--name-only', 'HEAD', '--', contentRoot])).split('\0'));
} catch {
  // Without Git, only the files on disk decide.
}

function writeSnapshot(filePath, entries) {
  const current = [...entries]
    .filter(([file]) => existsSync(file) || headFiles.has(file))
    .sort(([a], [b]) => a.localeCompare(b));
  const content = `${JSON.stringify(Object.fromEntries(current), null, 2)}\n`;
  if (!existsSync(filePath) || readFileSync(filePath, 'utf8') !== content) writeFileSync(filePath, content);
}

writeSnapshot(outputPath, timestamps);
writeSnapshot(publicationOutputPath, publicationDates);
