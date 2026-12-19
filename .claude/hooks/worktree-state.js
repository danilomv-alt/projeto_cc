const { execFileSync } = require('child_process')
const { createHash } = require('crypto')
const fs = require('fs')
const os = require('os')
const path = require('path')

const root = path.resolve(__dirname, '../..')
const git = (...args) =>
  execFileSync('git', args, { cwd: root, maxBuffer: 256 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] })

// Hash do commit atual + alterações rastreadas + conteúdo dos arquivos não rastreados
function getFingerprint() {
  const hash = createHash('sha256')
  hash.update(git('rev-parse', 'HEAD'))
  hash.update(git('diff', 'HEAD', '--binary'))
  const untracked = git('ls-files', '--others', '--exclude-standard', '-z').toString().split('\0').filter(Boolean)
  for (const file of untracked) {
    hash.update(file)
    try { hash.update(fs.readFileSync(path.join(root, file))) } catch (_) { }
  }
  return hash.digest('hex')
}

// O estado fica na pasta temporária do sistema, separado por sessão
const stateFile = (sessionId) =>
  path.join(os.tmpdir(), `claude-stop-${String(sessionId).replace(/[^\w-]/g, '')}.txt`)

function readState(sessionId) {
  try { return fs.readFileSync(stateFile(sessionId), 'utf8') } catch (_) { return null }
}

function saveState(sessionId, fingerprint) {
  fs.writeFileSync(stateFile(sessionId), fingerprint)
}

module.exports = { getFingerprint, readState, saveState }
