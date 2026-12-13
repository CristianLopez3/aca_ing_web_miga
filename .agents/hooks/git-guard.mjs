import fs from 'node:fs';
import {
  PROTECTED_BRANCHES,
  buildComparePrUrl,
  findProhibitedFiles,
  getCurrentBranch,
  getGitIdentity,
  getRemoteRepoUrl,
  getRepoRoot,
  getStagedDiff,
  getStagedFiles,
  readFileSafe,
  runGit,
  scanDiffForSecrets,
  validateBranchName,
  validateCommitMessage,
} from './review-rules.mjs';

const ZERO_SHA = /^0+$/;

function fail(message) {
  console.error(`\n[ACA Code Review Guard] BLOQUEADO:\n${message}\n`);
  process.exit(1);
}

function warn(message) {
  console.warn(`\n[ACA Code Review Guard] WARNING (no bloqueante):\n${message}\n`);
}

function readStdinSync() {
  try {
    return fs.readFileSync(0, 'utf8');
  } catch {
    return '';
  }
}

function handlePreCommit(cwd) {
  const branch = getCurrentBranch(cwd);
  const branchCheck = validateBranchName(branch);
  if (!branchCheck.ok) {
    fail(branchCheck.reason);
  }
  if (branchCheck.warning) {
    warn(branchCheck.warning);
  }

  const identity = getGitIdentity(cwd);
  if (!identity.name || !identity.email) {
    fail(
      'Falta configurar git user.name o git user.email (Plan ACA Paso B).\n' +
        'Ejecuta:\n' +
        '  git config --global user.name "Tu Nombre"\n' +
        '  git config --global user.email "tu_correo_github@ejemplo.com"',
    );
  }

  const stagedFiles = getStagedFiles(cwd);
  const prohibited = findProhibitedFiles(stagedFiles);
  if (prohibited.length > 0) {
    const details = prohibited.map((p) => `  - ${p.file}: ${p.rule}`).join('\n');
    fail(`Se detectaron archivos prohibidos en staging:\n${details}`);
  }

  const diffText = getStagedDiff(cwd);
  const secrets = scanDiffForSecrets(diffText);
  if (secrets.length > 0) {
    const details = secrets.map((s) => `  - ${s.file}: ${s.type}`).join('\n');
    fail(`Se detectaron posibles secretos o llaves en el diff:\n${details}`);
  }
}

function handleCommitMsg(msgFilePath) {
  if (!msgFilePath) {
    fail('No se recibió la ruta del mensaje de commit.');
  }
  const content = readFileSafe(msgFilePath);
  if (content === null) {
    fail(`No se pudo leer el archivo de mensaje de commit: ${msgFilePath}`);
  }
  const check = validateCommitMessage(content);
  if (!check.ok) {
    fail(check.reason);
  }
  if (check.warning) {
    warn(check.warning);
  }
}

function handlePrePush(cwd, remoteName = 'origin') {
  const stdin = readStdinSync();
  const branch = getCurrentBranch(cwd);

  const branchCheck = validateBranchName(branch);
  if (!branchCheck.ok) {
    fail(branchCheck.reason);
  }
  if (branchCheck.warning) {
    warn(branchCheck.warning);
  }

  const updates = stdin
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [localRef, localSha, remoteRef, remoteSha] = line.split(/\s+/);
      return { localRef, localSha, remoteRef, remoteSha };
    });

  for (const upd of updates) {
    const remoteBranch = (upd.remoteRef || '').replace(/^refs\/heads\//, '');
    if (PROTECTED_BRANCHES.has(remoteBranch)) {
      fail(
        `Prohibido hacer push directo a '${remoteBranch}'.\n` +
          `Sube tu rama '${branch}' y abre un Pull Request con 'Closes #<issue>'.`,
      );
    }

    if (!upd.localSha || ZERO_SHA.test(upd.localSha)) {
      continue;
    }

    const range =
      upd.remoteSha && !ZERO_SHA.test(upd.remoteSha)
        ? `${upd.remoteSha}..${upd.localSha}`
        : upd.localSha;

    const changedOut = runGit(['diff-tree', '--no-commit-id', '--name-only', '-r', range], cwd);
    if (changedOut) {
      const files = changedOut
        .split(/\r?\n/)
        .map((f) => f.trim())
        .filter(Boolean);
      const prohibited = findProhibitedFiles(files);
      if (prohibited.length > 0) {
        const details = prohibited.map((p) => `  - ${p.file}: ${p.rule}`).join('\n');
        fail(`Los commits a subir contienen archivos prohibidos:\n${details}`);
      }
    }

    const commitSubjects = runGit(['log', '--format=%s', range], cwd);
    if (commitSubjects) {
      const commitWarnings = [];
      for (const subject of commitSubjects.split(/\r?\n/).filter(Boolean)) {
        const msgCheck = validateCommitMessage(subject);
        if (!msgCheck.ok) {
          fail(msgCheck.reason);
        }
        if (msgCheck.warning) {
          commitWarnings.push(`  - ${subject}`);
        }
      }
      if (commitWarnings.length > 0) {
        warn(
          'Algunos commits a subir no siguen el prefijo recomendado (feat:, fix:, docs:, test:, ci:, chore:):\n' +
            commitWarnings.join('\n') +
            '\nSe permite continuar con el push.',
        );
      }
    }
  }

  const repoUrl = getRemoteRepoUrl(cwd, remoteName);
  const prUrl = buildComparePrUrl(repoUrl, branch, 'main');

  console.log('\n==============================================================');
  console.log(' [ACA Code Review] Push permitido en rama:', branch);
  console.log('--------------------------------------------------------------');
  console.log(' OBLIGATORIO: Abre tu Pull Request hacia main ahora:');
  if (prUrl) {
    console.log(`  -> URL directa PR: ${prUrl}`);
  }
  console.log('  1. Escribe un titulo claro (recomendado: feat: descripcion corta).');
  console.log('  2. Si aplica a un issue, incluye en la descripcion: Closes #<numero-del-issue> (opcional).');
  console.log('  3. Asigna 1 Reviewer del equipo (meta: revisar en < 10 min).');
  console.log('  4. Espera minimo 1 Approve y checks en verde antes del merge.');
  console.log('==============================================================\n');
}

function main() {
  const [, , hookName, ...rest] = process.argv;
  const cwd = getRepoRoot(process.cwd()) || process.cwd();

  if (hookName === 'pre-commit') {
    handlePreCommit(cwd);
    return;
  }
  if (hookName === 'commit-msg') {
    handleCommitMsg(rest[0]);
    return;
  }
  if (hookName === 'pre-push') {
    handlePrePush(cwd, rest[0] || 'origin');
    return;
  }

  fail(`Hook desconocido: ${hookName || '(vacio)'}`);
}

main();
