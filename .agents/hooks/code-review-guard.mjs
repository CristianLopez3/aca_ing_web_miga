import fs from 'node:fs';
import path from 'node:path';
import {
  PROTECTED_BRANCHES,
  findProhibitedFiles,
  getCurrentBranch,
  getGitIdentity,
  getRepoRoot,
  getStagedDiff,
  getStagedFiles,
  refExists,
  runGit,
  scanDiffForSecrets,
  validateBranchName,
  validateCommitMessage,
} from './review-rules.mjs';

function readStdin() {
  return new Promise((resolve) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', (chunk) => {
      data += chunk;
    });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', () => resolve(data));
  });
}

function outputJson(obj) {
  process.stdout.write(`${JSON.stringify(obj)}\n`);
}

function deny(reason) {
  outputJson({ decision: 'deny', reason });
}

function allow() {
  outputJson({ decision: 'allow' });
}

/**
 * Divide una línea de comandos por ;, &&, || o saltos de línea respetando comillas.
 */
function splitCommandSegments(commandLine) {
  const segments = [];
  let current = '';
  let quote = null;

  for (let i = 0; i < commandLine.length; i += 1) {
    const ch = commandLine[i];
    const next = commandLine[i + 1];

    if (quote) {
      if (ch === '\\' && quote === '"' && i + 1 < commandLine.length) {
        current += ch + next;
        i += 1;
        continue;
      }
      if (ch === quote) {
        quote = null;
      }
      current += ch;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
      continue;
    }

    if (ch === ';' || ch === '\n' || ch === '\r') {
      if (current.trim()) segments.push(current.trim());
      current = '';
      continue;
    }

    if ((ch === '&' && next === '&') || (ch === '|' && next === '|')) {
      if (current.trim()) segments.push(current.trim());
      current = '';
      i += 1;
      continue;
    }

    current += ch;
  }

  if (current.trim()) segments.push(current.trim());
  return segments;
}

/**
 * Tokeniza un segmento respetando comillas simples y dobles.
 */
function tokenizeSegment(segment) {
  const tokens = [];
  let current = '';
  let quote = null;
  let hasToken = false;

  for (let i = 0; i < segment.length; i += 1) {
    const ch = segment[i];
    const next = segment[i + 1];

    if (quote) {
      if (ch === '\\' && quote === '"' && i + 1 < segment.length) {
        current += next;
        i += 1;
        hasToken = true;
        continue;
      }
      if (ch === quote) {
        quote = null;
        continue;
      }
      current += ch;
      hasToken = true;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      hasToken = true;
      continue;
    }

    if (/\s/.test(ch)) {
      if (hasToken) {
        tokens.push(current);
        current = '';
        hasToken = false;
      }
      continue;
    }

    current += ch;
    hasToken = true;
  }

  if (hasToken) tokens.push(current);
  return tokens;
}

/**
 * Extrae el subcomando git y sus argumentos (soporta `git -C dir commit ...`).
 */
function parseGitTokens(tokens) {
  if (tokens.length === 0) return null;
  const bin = path.basename(tokens[0]).toLowerCase();
  if (bin !== 'git' && bin !== 'git.exe') return null;

  let idx = 1;
  let gitDirOverride = null;

  while (idx < tokens.length && tokens[idx].startsWith('-')) {
    const flag = tokens[idx];
    if (flag === '-C' && idx + 1 < tokens.length) {
      gitDirOverride = tokens[idx + 1];
      idx += 2;
      continue;
    }
    if (flag === '-c' || flag === '--git-dir' || flag === '--work-tree') {
      idx += 2;
      continue;
    }
    idx += 1;
  }

  if (idx >= tokens.length) return null;
  return {
    subcommand: tokens[idx].toLowerCase(),
    args: tokens.slice(idx + 1),
    gitDirOverride,
  };
}

function extractCommitMessage(args) {
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '-m' || arg === '--message') {
      return args[i + 1] ?? '';
    }
    if (arg.startsWith('--message=')) {
      return arg.slice('--message='.length);
    }
    if (/^-[a-zA-Z]*m$/.test(arg)) {
      return args[i + 1] ?? '';
    }
  }
  return null;
}

function hasNoVerifyFlag(args, allowShortN = false) {
  return args.some(
    (arg) => arg === '--no-verify' || (allowShortN && (arg === '-n' || /^-[a-zA-Z]*n[a-zA-Z]*$/.test(arg))),
  );
}

function normalizeTargetBranch(refspec) {
  const cleaned = refspec.replace(/^\+/, '');
  const colonIdx = cleaned.indexOf(':');
  const dest = colonIdx >= 0 ? cleaned.slice(colonIdx + 1) : cleaned;
  return dest.replace(/^refs\/heads\//, '');
}

function extractSwitchTarget(subcommand, args) {
  if (subcommand === 'checkout') {
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '-b' || args[i] === '-B') {
        return args[i + 1] || null;
      }
    }
    const positional = args.filter((a) => !a.startsWith('-'));
    return positional[0] || null;
  }
  if (subcommand === 'switch') {
    for (let i = 0; i < args.length; i += 1) {
      if (args[i] === '-c' || args[i] === '-C') {
        return args[i + 1] || null;
      }
    }
    const positional = args.filter((a) => !a.startsWith('-'));
    return positional[0] || null;
  }
  return null;
}

function checkPushTargets(args, currentBranch) {
  if (hasNoVerifyFlag(args, false)) {
    return 'No se permite usar --no-verify en git push. Los checks del equipo son obligatorios.';
  }

  if (args.includes('--all') || args.includes('--mirror')) {
    return 'No se permite git push --all o --mirror porque puede intentar subir cambios a main.';
  }

  const positional = [];
  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === '--repo' || arg === '--receive-pack' || arg === '--exec' || arg === '-o' || arg === '--push-option') {
      i += 1;
      continue;
    }
    if (arg.startsWith('-')) continue;
    positional.push(arg);
  }

  // positional[0] suele ser el remote (origin), positional[1..] son refspecs
  const refspecs = positional.slice(1);
  for (const refspec of refspecs) {
    const target = normalizeTargetBranch(refspec);
    if (PROTECTED_BRANCHES.has(target)) {
      const hintBranch =
        currentBranch && !PROTECTED_BRANCHES.has(currentBranch) ? currentBranch : 'feat/...';
      return `Prohibido hacer push directo a '${target}'. Sube tu rama (${hintBranch}) y abre un Pull Request con 'Closes #<issue>'.`;
    }
  }

  return null;
}

function checkPendingPushSecurity(cwd, currentBranch) {
  const stagedFiles = getStagedFiles(cwd);
  const stagedProhibited = findProhibitedFiles(stagedFiles);
  if (stagedProhibited.length > 0) {
    return `Archivos prohibidos en staging: ${stagedProhibited.map((p) => `${p.file} (${p.rule})`).join(', ')}.`;
  }

  const baseRef = refExists('origin/main', cwd)
    ? 'origin/main'
    : refExists('main', cwd)
      ? 'main'
      : null;

  if (baseRef && currentBranch && !PROTECTED_BRANCHES.has(currentBranch)) {
    const changedOut = runGit(['diff', '--name-only', `${baseRef}...HEAD`], cwd);
    if (changedOut) {
      const changedFiles = changedOut
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean);
      const prohibited = findProhibitedFiles(changedFiles);
      if (prohibited.length > 0) {
        return `La rama contiene archivos prohibidos respecto a ${baseRef}: ${prohibited.map((p) => `${p.file} (${p.rule})`).join(', ')}.`;
      }
    }

    const diffOut = runGit(['diff', '-U0', `${baseRef}...HEAD`], cwd);
    if (diffOut) {
      const secrets = scanDiffForSecrets(diffOut);
      if (secrets.length > 0) {
        return `Posibles secretos detectados en commits de la rama: ${secrets.map((s) => `${s.file}: ${s.type}`).join(', ')}.`;
      }
    }
  }

  return null;
}

function handleSessionStart() {
  const reminder = [
    '[Code Review Guard - Plan ACA Miga Madre]',
    'Reglas bloqueantes de Git y PR:',
    '1. PROHIBIDO hacer commit, push o merge directo en main.',
    '2. Todo cambio sube por Pull Request (vincular issue con Closes #<numero> es opcional si aplica) y requiere minimo 1 Approve de otro integrante.',
    '3. Nunca subir .env reales, *.pem, *.key, node_modules/ ni secretos.',
    'Regla estandar para agentes IA (ver AGENTS.md; para humanos son warnings no bloqueantes):',
    '4. Como agente IA, usa SIEMPRE ramas con prefijo feat/, fix/, docs/, ci/ o deploy/ y commits con prefijo feat:, fix:, docs:, test:, ci: o chore:.',
    '5. Activa la skill code-review antes de hacer commit/push o al revisar el PR de un companero.',
  ].join('\n');

  outputJson({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: reminder,
        },
      },
    ],
  });
}

function handlePreToolUse(payload) {
  const toolName = payload?.toolCall?.name;
  if (toolName !== 'run_command') {
    allow();
    return;
  }

  const commandLine = payload?.toolCall?.args?.CommandLine ?? payload?.toolCall?.args?.commandLine ?? '';
  if (!commandLine || typeof commandLine !== 'string') {
    allow();
    return;
  }

  const baseCwd = payload?.cwd && fs.existsSync(payload.cwd) ? payload.cwd : process.cwd();
  let currentCwd = baseCwd;
  let simulatedBranch = null;

  const segments = splitCommandSegments(commandLine);

  for (const segment of segments) {
    const tokens = tokenizeSegment(segment);
    if (tokens.length === 0) continue;

    // Seguimiento básico de `cd` dentro de la misma línea de comando
    if ((tokens[0] === 'cd' || tokens[0] === 'Set-Location') && tokens[1]) {
      const nextCwd = path.resolve(currentCwd, tokens[1]);
      if (fs.existsSync(nextCwd)) {
        currentCwd = nextCwd;
      }
      continue;
    }

    const parsed = parseGitTokens(tokens);
    if (!parsed) continue;

    const cmdCwd = parsed.gitDirOverride
      ? path.resolve(currentCwd, parsed.gitDirOverride)
      : currentCwd;

    // Verificar si estamos dentro de un repo git
    const repoRoot = getRepoRoot(cmdCwd);
    if (!repoRoot) continue;

    const effectiveBranch = simulatedBranch || getCurrentBranch(cmdCwd);

    if (parsed.subcommand === 'checkout' || parsed.subcommand === 'switch') {
      const target = extractSwitchTarget(parsed.subcommand, parsed.args);
      if (target) {
        simulatedBranch = target;
      }
      continue;
    }

    if (parsed.subcommand === 'commit') {
      if (hasNoVerifyFlag(parsed.args, true)) {
        deny('Bloqueado por Code Review Guard: no se permite usar --no-verify / -n en git commit.');
        return;
      }

      const branchCheck = validateBranchName(effectiveBranch);
      if (!branchCheck.ok) {
        deny(`Bloqueado por Code Review Guard: ${branchCheck.reason}`);
        return;
      }
      if (branchCheck.warning) {
        process.stderr.write(`[ACA Code Review Guard] WARNING (no bloqueante): ${branchCheck.warning}\n`);
      }

      const identity = getGitIdentity(cmdCwd);
      if (!identity.name || !identity.email) {
        deny('Bloqueado por Code Review Guard: debes configurar git user.name y git user.email (Plan ACA Paso B) para que tus commits cuenten en el historial.');
        return;
      }

      const msg = extractCommitMessage(parsed.args);
      if (msg !== null) {
        const msgCheck = validateCommitMessage(msg);
        if (!msgCheck.ok) {
          deny(`Bloqueado por Code Review Guard: ${msgCheck.reason}`);
          return;
        }
        if (msgCheck.warning) {
          process.stderr.write(`[ACA Code Review Guard] WARNING (no bloqueante): ${msgCheck.warning}\n`);
        }
      }

      const stagedFiles = getStagedFiles(cmdCwd);
      const prohibited = findProhibitedFiles(stagedFiles);
      if (prohibited.length > 0) {
        deny(`Bloqueado por Code Review Guard: archivos prohibidos en staging (${prohibited.map((p) => `${p.file}: ${p.rule}`).join('; ')}).`);
        return;
      }

      const diffText = getStagedDiff(cmdCwd);
      const secrets = scanDiffForSecrets(diffText);
      if (secrets.length > 0) {
        deny(`Bloqueado por Code Review Guard: posibles secretos detectados (${secrets.map((s) => `${s.file}: ${s.type}`).join('; ')}).`);
        return;
      }
      continue;
    }

    if (parsed.subcommand === 'push') {
      const pushTargetError = checkPushTargets(parsed.args, effectiveBranch);
      if (pushTargetError) {
        deny(`Bloqueado por Code Review Guard: ${pushTargetError}`);
        return;
      }

      const branchCheck = validateBranchName(effectiveBranch);
      if (!branchCheck.ok) {
        deny(`Bloqueado por Code Review Guard: ${branchCheck.reason}`);
        return;
      }
      if (branchCheck.warning) {
        process.stderr.write(`[ACA Code Review Guard] WARNING (no bloqueante): ${branchCheck.warning}\n`);
      }

      const securityError = checkPendingPushSecurity(cmdCwd, effectiveBranch);
      if (securityError) {
        deny(`Bloqueado por Code Review Guard: ${securityError}`);
        return;
      }
      continue;
    }

    if (parsed.subcommand === 'merge') {
      if (PROTECTED_BRANCHES.has(effectiveBranch)) {
        deny(`Bloqueado por Code Review Guard: no se permite hacer git merge directo sobre '${effectiveBranch}'. Los merges a ${effectiveBranch} deben realizarse mediante Pull Request aprobado en GitHub.`);
        return;
      }
    }
  }

  allow();
}

async function main() {
  try {
    const raw = await readStdin();
    if (!raw || !raw.trim()) {
      allow();
      return;
    }
    const payload = JSON.parse(raw);
    const event = payload?.hookEventName;

    if (event === 'SessionStart') {
      handleSessionStart();
      return;
    }

    if (event === 'PreToolUse') {
      handlePreToolUse(payload);
      return;
    }

    outputJson({});
  } catch {
    // Fail-open seguro en caso de payload malformado
    allow();
  }
}

main();
