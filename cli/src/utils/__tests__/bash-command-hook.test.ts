import { describe, expect, test } from 'bun:test'

import { loadBashCommandHook } from '../bash-command-hook'

describe('loadBashCommandHook', () => {
  test('is off without a setting, when switched off, and with no command', () => {
    expect(loadBashCommandHook({})).toBeUndefined()
    expect(
      loadBashCommandHook({
        bashCommandHook: { enabled: false, command: 'rtk hook' },
      }),
    ).toBeUndefined()
    expect(
      loadBashCommandHook({
        bashCommandHook: { enabled: true, command: '  ' },
      }),
    ).toBeUndefined()
  })

  test('passes an enabled hook and its timeout through', () => {
    expect(
      loadBashCommandHook({
        bashCommandHook: {
          enabled: true,
          command: 'rtk hook',
          timeoutMs: 500,
        },
      }),
    ).toEqual({ command: 'rtk hook', timeoutMs: 500 })
  })

  test('leaves the timeout to the SDK default when the setting has none', () => {
    expect(
      loadBashCommandHook({
        bashCommandHook: { enabled: true, command: 'rtk hook' },
      }),
    ).toEqual({ command: 'rtk hook' })
  })
})
