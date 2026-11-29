import { loadSettings } from './settings'

import type { Settings } from './settings'
import type { TerminalCommandHook } from '@codebuff/sdk'

/**
 * The user's opt-in Bash-tool pre-execution hook, from `bashCommandHook` in the
 * CLI's settings.json. Read from that file only -- never from the repository, so
 * a cloned project cannot make the agent run one -- and only when it is
 * switched on.
 *
 * The hook runs before each terminal command the agent asks for and may rewrite
 * it (Claude Code's `PreToolUse` contract), which is how RTK-style output
 * compression applies to every Bash call. `FREEBUFF_DISABLE_BASH_HOOK=1` skips
 * it for a session, and a hook that fails, times out or answers nothing usable
 * leaves the command unchanged.
 */
export const loadBashCommandHook = (
  settings: Settings = loadSettings(),
): TerminalCommandHook | undefined => {
  const config = settings.bashCommandHook
  if (!config?.enabled || !config.command.trim()) return undefined
  return {
    command: config.command,
    ...(config.timeoutMs !== undefined ? { timeoutMs: config.timeoutMs } : {}),
  }
}
