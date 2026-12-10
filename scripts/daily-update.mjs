import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { syncGithub } from './sync-github.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const devlogPath = path.join(rootDir, 'src', 'data', 'devlog.json');
const queuePath = path.join(rootDir, 'src', 'data', 'update-queue.json');

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const cur = argv[i];
    if (cur.startsWith('--')) {
      const key = cur.slice(2);
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) {
        args[key] = true;
      } else {
        args[key] = next;
        i++;
      }
    }
  }
  return args;
}

function slugify(str) {
  return str
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .slice(0, 42);
}

function readJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeJson(filePath, data) {
  fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
}

function prependDevlog(entry) {
  const list = readJson(devlogPath, []);
  const filtered = list.filter((item) => item.id !== entry.id);
  const next = [entry, ...filtered].slice(0, 60);
  writeJson(devlogPath, next);
}

function gitCommitAndPush(message) {
  try {
    execFileSync('git', ['add', 'src/data/devlog.json', 'src/data/github-pulse.json', 'src/data/update-queue.json'], {
      cwd: rootDir,
      stdio: 'inherit',
    });
    execFileSync('git', ['commit', '-m', message], { cwd: rootDir, stdio: 'inherit' });
    execFileSync('git', ['push'], { cwd: rootDir, stdio: 'inherit' });
    console.log('🚀 Cambios subidos a GitHub correctamente.');
  } catch (err) {
    console.error('⚠️  No se pudo completar git commit/push automáticamente:', err.message);
  }
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const today = new Date().toISOString().slice(0, 10);

  // 1. Always sync GitHub telemetry first
  const pulse = await syncGithub();

  // 2. Automated mode (used by GitHub Actions daily cron)
  if (args.auto) {
    const customTitle = (args.title || process.env.UPDATE_TITLE || '').trim();
    const customSummary = (args.summary || process.env.UPDATE_SUMMARY || '').trim();
    const customType = (args.type || process.env.UPDATE_TYPE || 'codigo').trim();
    const customTagsRaw = (args.tags || process.env.UPDATE_TAGS || '').trim();

    if (customTitle && customSummary) {
      const entry = {
        id: `${today}-${slugify(customTitle)}`,
        date: today,
        type: customType,
        title: customTitle,
        summary: customSummary,
        tags: customTagsRaw
          ? customTagsRaw.split(',').map((t) => t.trim()).filter(Boolean)
          : ['DevLog', 'GitHub'],
      };
      prependDevlog(entry);
      console.log(`📝 Entrada agregada desde workflow manual: ${entry.title}`);
      return;
    }

    // Pop one queued learning note if available
    const queue = readJson(queuePath, []);
    if (Array.isArray(queue) && queue.length > 0) {
      const [nextNote, ...rest] = queue;
      const entry = {
        id: `${today}-${slugify(nextNote.title)}`,
        date: today,
        type: nextNote.type || 'aprendizaje',
        title: nextNote.title,
        summary: nextNote.summary,
        tags: nextNote.tags || ['Aprendizaje', 'FullStack'],
      };
      prependDevlog(entry);
      writeJson(queuePath, rest);
      console.log(`📝 Nota diaria publicada desde update-queue.json: "${entry.title}" (${rest.length} restantes en cola).`);
      return;
    }

    // Otherwise, log a clean daily sync entry only if there isn't already a sync/update for today
    const devlog = readJson(devlogPath, []);
    const hasToday = devlog.some((item) => item.date === today);
    if (!hasToday) {
      const topRepo = pulse.recentRepos?.[0]?.name || 'Mi-Portfolio';
      prependDevlog({
        id: `${today}-sync-github`,
        date: today,
        type: 'sync',
        title: `Sincronización diaria de GitHub (${pulse.publicRepos} repos)`,
        summary: `Pulso automático actualizado: ${pulse.publicRepos} repositorios públicos sincronizados. Repositorio más reciente en foco: ${topRepo}.`,
        tags: ['GitHub Actions', 'AutoSync', pulse.topLanguages?.[0]?.name || 'JavaScript'],
      });
      console.log(`🔄 Pulso diario registrado en devlog.json (${today}).`);
    } else {
      console.log(`✅ Ya existía actividad para ${today}; solo se refrescó github-pulse.json.`);
    }
    return;
  }

  // 3. Direct CLI flag mode or interactive terminal mode
  let title = typeof args.title === 'string' ? args.title.trim() : '';
  let summary = typeof args.summary === 'string' ? args.summary.trim() : '';
  let type = typeof args.type === 'string' ? args.type.trim() : '';
  let tagsRaw = typeof args.tags === 'string' ? args.tags.trim() : '';
  let shouldPush = Boolean(args.push);

  if (!title || !summary) {
    const rl = readline.createInterface({ input, output });
    console.log('\n✨ Nuevo update diario para tu CV Dinámico (Brisa.dev)\n');
    type =
      type ||
      (await rl.question('Tipo (codigo / proyecto / aprendizaje) [codigo]: ')).trim() ||
      'codigo';
    title = title || (await rl.question('Título corto del avance de hoy: ')).trim();
    summary = summary || (await rl.question('Resumen en 1-2 frases: ')).trim();
    tagsRaw =
      tagsRaw ||
      (await rl.question('Tags separados por coma [React.js, GitHub]: ')).trim() ||
      'React.js, GitHub';

    if (!shouldPush) {
      const ans = (await rl.question('¿Hacer git commit & push ahora? (s/N): ')).trim().toLowerCase();
      shouldPush = ans === 's' || ans === 'si' || ans === 'y';
    }
    rl.close();
  }

  if (!title || !summary) {
    console.error('❌ Se necesita al menos título y resumen.');
    process.exit(1);
  }

  const entry = {
    id: `${today}-${slugify(title)}`,
    date: today,
    type: ['codigo', 'proyecto', 'aprendizaje', 'sync'].includes(type) ? type : 'codigo',
    title,
    summary,
    tags: tagsRaw
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean),
  };

  prependDevlog(entry);
  console.log(`\n✅ Entrada agregada a src/data/devlog.json: "${entry.title}" (${today})`);

  if (shouldPush) {
    gitCommitAndPush(`feat(devlog): ${today} - ${entry.title}`);
  } else {
    console.log('👉 Cuando quieras subirlo a GitHub:');
    console.log(`   git add . && git commit -m "feat(devlog): ${today} - ${entry.title}" && git push`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
