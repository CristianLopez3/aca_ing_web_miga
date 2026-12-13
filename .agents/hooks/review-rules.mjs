import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

export const PROTECTED_BRANCHES = new Set(['main', 'master']);
export const BRANCH_REGEX = /^(feat|fix|docs|ci|deploy)\/[a-z0-9][a-z0-9._-]*$/;
export const COMMIT_REGEX = /^(feat|fix|docs|test|ci|chore)(\([a-zA-Z0-9._/-]+\))?:\s+.{3,}/;
export const MERGE_COMMIT_REGEX = /^Merge (branch|remote-tracking branch|pull request|tag) /;
export const PR_ISSUE_REGEX = /\b(Closes|Fixes|Resolves)\s+#\d+\b/i;

const ALLOWED_ENV_EXAMPLES = new Set(['.env.example', '.env.sample', '.env.template']);

const SECRET_SKIP_FILES = [
  /\.md$/i,
  /\.env\.example$/i,
  /\.env\.sample$/i,
  /\.env\.template$/i,
  /^\.agents\/hooks\//i,
  /^\.github\/workflows\/pr-review-gate\.yml$/i,
];

const PLACEHOLDER_SECRET_REGEX = /^(cambia|change|example|sample|placeholder|dummy|test|tu_|your_|fake|xxx|<.+>|\$\{\{)/i;

/**
 * Ejecuta un comando git de forma segura y retorna stdout recortado o null si falla.
 */
export function runGit(args, cwd) {
  try {
    return execFileSync('git', args, {
      cwd: cwd || process.cwd(),
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
    }).trimEnd();
  } catch {
    return null;
  }
}

export function getRepoRoot(cwd) {
  const out = runGit(['rev-parse', '--show-toplevel'], cwd);
  return out ? out.trim() : null;
}

export function getCurrentBranch(cwd) {
  const sym = runGit(['symbolic-ref', '--quiet', '--short', 'HEAD'], cwd);
  if (sym) return sym.trim();
  const rev = runGit(['rev-parse', '--abbrev-ref', 'HEAD'], cwd);
  return rev ? rev.trim() : null;
}

export function getGitIdentity(cwd) {
  const name = runGit(['config', '--get', 'user.name'], cwd);
  const email = runGit(['config', '--get', 'user.email'], cwd);
  return {
    name: name ? name.trim() : '',
    email: email ? email.trim() : '',
  };
}

export function getRemoteRepoUrl(cwd, remoteName = 'origin') {
  const raw = runGit(['remote', 'get-url', remoteName], cwd);
  if (!raw) return null;
  const trimmed = raw.trim();

  // HTTPS: https://github.com/owner/repo.git
  const httpsMatch = trimmed.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+?)(?:\.git)?\/?$/i);
  if (httpsMatch) {
    return `https://github.com/${httpsMatch[1]}/${httpsMatch[2]}`;
  }

  // SSH: git@github.com:owner/repo.git o ssh://git@github.com/owner/repo.git
  const sshMatch = trimmed.match(/^(?:ssh:\/\/)?git@github\.com[:/]([^/]+)\/([^/]+?)(?:\.git)?\/?$/i);
  if (sshMatch) {
    return `https://github.com/${sshMatch[1]}/${sshMatch[2]}`;
  }

  return null;
}

export function buildComparePrUrl(repoUrl, branch, base = 'main') {
  if (!repoUrl || !branch) return null;
  return `${repoUrl}/compare/${encodeURIComponent(base)}...${encodeURIComponent(branch)}?expand=1`;
}

export function getStagedFiles(cwd) {
  const out = runGit(['diff', '--cached', '--name-only', '--diff-filter=ACMR'], cwd);
  if (!out) return [];
  return out
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

export function getStagedDiff(cwd) {
  return runGit(['diff', '--cached', '-U0'], cwd) || '';
}

export function refExists(ref, cwd) {
  return runGit(['rev-parse', '--verify', '--quiet', ref], cwd) !== null;
}

export function validateBranchName(branch) {
  if (!branch) {
    return {
      ok: false,
      reason: 'No se pudo determinar la rama actual de Git.',
    };
  }
  if (branch === 'HEAD') {
    return {
      ok: false,
      reason: 'Estás en detached HEAD. Crea una rama de trabajo (ej: git checkout -b feat/mi-tarea).',
    };
  }
  if (PROTECTED_BRANCHES.has(branch)) {
    return {
      ok: false,
      reason: `Prohibido trabajar o subir cambios directos en '${branch}'. Crea una rama (ej: feat/, fix/, docs/, ci/, deploy/) y abre un Pull Request (Plan ACA §4).`,
    };
  }
  if (!BRANCH_REGEX.test(branch)) {
    return {
      ok: true,
      warning: `Nombre de rama recomendado: '${branch}' no sigue el patrón sugerido (minúsculas con prefijo feat/, fix/, docs/, ci/ o deploy/, ej: feat/crud-productos). Se permite continuar.`,
    };
  }
  return { ok: true };
}

export function validateCommitMessage(message) {
  if (!message || typeof message !== 'string') {
    return {
      ok: false,
      reason: 'Mensaje de commit vacío. Escribe una descripción breve de los cambios.',
    };
  }

  const firstLine = message
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => line.length > 0 && !line.startsWith('#'));

  if (!firstLine) {
    return {
      ok: false,
      reason: 'Mensaje de commit sin contenido válido. Escribe una descripción breve de los cambios.',
    };
  }

  if (MERGE_COMMIT_REGEX.test(firstLine)) {
    return { ok: true };
  }

  if (!COMMIT_REGEX.test(firstLine)) {
    return {
      ok: true,
      warning: `Formato de commit recomendado: '${firstLine}' no usa prefijo sugerido (feat:, fix:, docs:, test:, ci: o chore:, ej: feat: agrega endpoint de productos). Se permite continuar.`,
    };
  }

  return { ok: true };
}

export function findProhibitedFiles(filePaths) {
  const prohibited = [];
  for (const rawPath of filePaths || []) {
    const normalized = String(rawPath).replace(/\\/g, '/').replace(/^\.\//, '');
    if (!normalized) continue;
    const base = path.posix.basename(normalized);

    if (normalized === 'node_modules' || /(^|\/)node_modules(\/|$)/.test(normalized)) {
      prohibited.push({ file: normalized, rule: 'No se permite subir node_modules/' });
      continue;
    }

    if ((base === '.env' || base.startsWith('.env.')) && !ALLOWED_ENV_EXAMPLES.has(base)) {
      prohibited.push({ file: normalized, rule: 'No se permite subir archivos .env reales (solo .env.example)' });
      continue;
    }

    if (/\.(pem|key)$/i.test(base)) {
      prohibited.push({ file: normalized, rule: 'No se permite subir llaves privadas (*.pem, *.key)' });
    }
  }
  return prohibited;
}

function shouldSkipSecretScan(filePath) {
  const normalized = String(filePath || '').replace(/\\/g, '/').replace(/^\.\//, '');
  return SECRET_SKIP_FILES.some((regex) => regex.test(normalized));
}

function isTestFile(filePath) {
  const normalized = String(filePath || '').replace(/\\/g, '/');
  return /(^|\/)(tests?|__tests__)(\/|$)|\.(test|spec)\.[cm]?[jt]sx?$/i.test(normalized);
}

/**
 * Escanea únicamente líneas agregadas (+) de un diff unificado en busca de secretos.
 */
export function scanDiffForSecrets(diffText) {
  if (!diffText || typeof diffText !== 'string') return [];

  const findings = [];
  let currentFile = '';
  const lines = diffText.split(/\r?\n/);

  for (const line of lines) {
    if (line.startsWith('diff --git ')) {
      const match = line.match(/^diff --git a\/.+ b\/(.+)$/);
      currentFile = match ? match[1] : '';
      continue;
    }
    if (line.startsWith('+++ ')) {
      const filePart = line.slice(4).trim();
      if (filePart !== '/dev/null') {
        currentFile = filePart.replace(/^b\//, '');
      }
      continue;
    }
    if (!line.startsWith('+') || line.startsWith('+++')) continue;
    if (shouldSkipSecretScan(currentFile)) continue;

    const added = line.slice(1);

    if (/AKIA[0-9A-Z]{16}/.test(added)) {
      findings.push({
        file: currentFile || '(diff)',
        type: 'AWS Access Key ID (AKIA...)',
      });
    }

    if (/-----BEGIN (RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/.test(added)) {
      findings.push({
        file: currentFile || '(diff)',
        type: 'Clave privada PEM/SSH',
      });
    }

    const awsSecretMatch = added.match(/AWS_SECRET_ACCESS_KEY\s*[:=]\s*['"]?([A-Za-z0-9/+=]{30,})['"]?/);
    if (awsSecretMatch && !PLACEHOLDER_SECRET_REGEX.test(awsSecretMatch[1])) {
      findings.push({
        file: currentFile || '(diff)',
        type: 'Posible AWS_SECRET_ACCESS_KEY real',
      });
    }

    if (!isTestFile(currentFile)) {
      const jwtMatch = added.match(/jwt\.sign\([^,\n]+,\s*(['"`])([^'"`\n]+)\1/);
      if (jwtMatch && !PLACEHOLDER_SECRET_REGEX.test(jwtMatch[2])) {
        findings.push({
          file: currentFile || '(diff)',
          type: 'JWT secret hardcodeado en jwt.sign()',
        });
      }
    }
  }

  return findings;
}

export function validatePrBodyHasIssue(body) {
  if (!body || !PR_ISSUE_REGEX.test(body)) {
    return {
      ok: true,
      warning: 'Sin issue vinculado (opcional). Si este PR cierra un issue, agrega `Closes #<numero>` en la descripción.',
    };
  }
  return { ok: true };
}

export function readFileSafe(filePath) {
  try {
    return fs.readFileSync(filePath, 'utf8');
  } catch {
    return null;
  }
}
