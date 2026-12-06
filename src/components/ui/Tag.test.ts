// SPDX-License-Identifier: AGPL-3.0-or-later
import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import Tag from './Tag.vue'

describe('Tag', () => {
  it('never lets a pill wrap: one line, cut with an ellipsis, inside its parent', () => {
    const w = mount(Tag, { props: { variant: 'pill' }, slots: { default: 'A very long value' } })
    expect(w.classes()).toEqual(expect.arrayContaining(['whitespace-nowrap', 'max-w-full']))
    expect(w.find('.truncate').text()).toBe('A very long value')
  })
})
