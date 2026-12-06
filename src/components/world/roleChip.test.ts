// SPDX-License-Identifier: AGPL-3.0-or-later
import { describe, expect, it } from 'vitest'
import { isPillRole } from './roleChip'

describe('isPillRole', () => {
  it('keeps a word or two a pill', () => {
    expect(isPillRole('Protagonist')).toBe(true)
    expect(isPillRole('Best friend')).toBe(true)
  })
  it('turns a sentence or a long value into text', () => {
    expect(isPillRole('Best friend and comic relief. In the group he spots more.')).toBe(false)
    expect(isPillRole('Sidekick.')).toBe(false)
    expect(isPillRole('x'.repeat(25))).toBe(false)
    expect(isPillRole('x'.repeat(24))).toBe(true)
  })
})
