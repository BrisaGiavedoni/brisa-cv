import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const pulsePath = path.join(rootDir, 'src', 'data', 'github-pulse.json');

const username = process.env.GITHUB_USERNAME || 'BrisaGiavedoni';
const token = process.env.GITHUB_TOKEN || '';

const headers = {
  'User-Agent': 'brisa-cv-daily-sync',
  Accept: 'application/vnd.github+json',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} on ${url}: ${await res.text()}`);
  }
  return res.json();
}

export async function syncGithub() {
  let existing = {};
  if (fs.existsSync(pulsePath)) {
    existing = JSON.parse(fs.readFileSync(pulsePath, 'utf8'));
  }

  const today = new Date().toISOString().slice(0, 10);
  const pulseSet = new Set(existing.pulseHistory || []);
  pulseSet.add(today);
  const pulseHistory = [...pulseSet].sort().slice(-90);

  let user;
  let repos;

  try {
    [user, repos] = await Promise.all([
      fetchJson(`https://api.github.com/users/${username}`),
      fetchJson(`https://api.github.com/users/${username}/repos?sort=updated&per_page=100`),
    ]);
  } catch (err) {
    console.warn(`⚠️  No se pudo consultar GitHub API (${err.message}). Manteniendo cache previo.`);
    const fallback = {
      ...existing,
      username,
      lastSyncedAt: new Date().toISOString(),
      pulseHistory,
    };
    fs.writeFileSync(pulsePath, `${JSON.stringify(fallback, null, 2)}\n`, 'utf8');
    return fallback;
  }

  const ownRepos = Array.isArray(repos) ? repos.filter((r) => !r.fork) : [];

  // Aggregate primary languages
  const langCounts = new Map();
  for (const repo of ownRepos) {
    if (!repo.language) continue;
    langCounts.set(repo.language, (langCounts.get(repo.language) || 0) + 1);
  }
  const totalWithLang = [...langCounts.values()].reduce((acc, n) => acc + n, 0) || 1;
  const topLanguages = [...langCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({
      name,
      count,
      percent: Math.max(5, Math.round((count / totalWithLang) * 100)),
    }));

  const recentRepos = ownRepos
    .filter((r) => r.name.toLowerCase() !== username.toLowerCase())
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description || 'Repositorio público en desarrollo continuo.',
      language: r.language || 'Web',
      url: r.html_url,
      homepage: r.homepage || '',
      stars: r.stargazers_count || 0,
      updatedAt: r.updated_at,
    }));

  const nextPulse = {
    username: user.login || username,
    lastSyncedAt: new Date().toISOString(),
    publicRepos: user.public_repos ?? ownRepos.length,
    followers: user.followers ?? 0,
    following: user.following ?? 0,
    avatarUrl: user.avatar_url || existing.avatarUrl || '',
    topLanguages: topLanguages.length ? topLanguages : existing.topLanguages || [],
    recentRepos: recentRepos.length ? recentRepos : existing.recentRepos || [],
    pulseHistory,
  };

  fs.writeFileSync(pulsePath, `${JSON.stringify(nextPulse, null, 2)}\n`, 'utf8');
  console.log(
    `✅ GitHub sincronizado para @${nextPulse.username}: ${nextPulse.publicRepos} repos públicos (${today}).`
  );
  return nextPulse;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  syncGithub().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
