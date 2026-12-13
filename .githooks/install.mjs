import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '..');

function runGit(args) {
  return execFileSync('git', args, { cwd: repoRoot, encoding: 'utf8' }).trim();
}

function main() {
  runGit(['config', 'core.hooksPath', '.githooks']);

  const hookFiles = ['pre-commit', 'commit-msg', 'pre-push'];
  for (const file of hookFiles) {
    const fullPath = path.join(__dirname, file);
    try {
      fs.chmodSync(fullPath, 0o755);
    } catch {
      // En Windows chmod puede no aplicar permisos POSIX; Git Bash los ejecuta igual
    }
  }

  const configured = runGit(['config', '--get', 'core.hooksPath']);
  console.log(`Git hooks instalados correctamente (core.hooksPath = ${configured}).`);

  let userName = '';
  let userEmail = '';
  try {
    userName = runGit(['config', '--get', 'user.name']);
  } catch {
    userName = '';
  }
  try {
    userEmail = runGit(['config', '--get', 'user.email']);
  } catch {
    userEmail = '';
  }

  if (!userName || !userEmail) {
    console.warn(
      '\n[AVISO] Falta configurar git user.name y/o git user.email.\n' +
        'Configuralos antes de hacer commits (Plan ACA Paso B):\n' +
        '  git config --global user.name "Nombre Apellido"\n' +
        '  git config --global user.email "correo_de_github@ejemplo.com"',
    );
  } else {
    console.log(`Identidad Git verificada: ${userName} <${userEmail}>`);
  }
}

main();
