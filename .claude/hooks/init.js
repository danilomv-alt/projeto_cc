const { execFileSync } = require('child_process')
const path = require('path')

const root = path.resolve(__dirname, '../..')
const git = (...args) =>
  execFileSync('git', args, { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()

const dia = new Date().toLocaleString('pt-BR')

let branch = 'desconhecido'
let commit = 'sem commits'

try {
  branch = git('rev-parse', '--abbrev-ref', 'HEAD')
  commit = git('log', '-1', '--pretty=format:%h %s')
} catch (_) { }

const context = `Sessão iniciada em: ${dia}\nBranch: ${branch}\nÚltimo commit: ${commit}`

console.log(JSON.stringify({
  hookSpecificOutput: {
    hookEventName: 'SessionStart',
    additionalContext: context
  }
}))

// Registra o estado inicial dos arquivos para o hook de Stop comparar
try {
  const { getFingerprint, saveState } = require('./worktree-state')
  const input = JSON.parse(require('fs').readFileSync(0, 'utf8'))
  saveState(input.session_id, getFingerprint())
} catch (_) { }
