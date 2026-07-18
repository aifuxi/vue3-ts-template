import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import StarterCard from '../../src/components/StarterCard.vue'

describe('StarterCard', () => {
  it('increments the counter after a click', async () => {
    const wrapper = mount(StarterCard)
    const counter = wrapper.get('button')

    expect(counter.text()).toBe('Count is 0')

    await counter.trigger('click')

    expect(counter.text()).toBe('Count is 1')
  })
})
