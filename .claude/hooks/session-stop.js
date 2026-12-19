const { getFingerprint, readState, saveState } = require('./worktree-state')

let input = {}
let hasChanges = false
try {
  input = JSON.parse(require('fs').readFileSync(0, 'utf8'))
  const previous = readState(input.session_id)
  const current = getFingerprint()
  hasChanges = previous !== null && previous !== current
  saveState(input.session_id, current)
} catch (_) { }

// Só pede revisão se algo mudou desde o início da sessão ou a última revisão
if (hasChanges && !input.stop_hook_active) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'Revise o que foi feito e confirme se tudo está correto antes de finalizar.'
  }))
}
