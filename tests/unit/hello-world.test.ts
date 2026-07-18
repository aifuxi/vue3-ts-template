import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import HelloWorld from '../../src/components/HelloWorld.vue'

describe('HelloWorld', () => {
  it('increments the counter after a click', async () => {
    const wrapper = mount(HelloWorld)
    const counter = wrapper.get('button.counter')

    expect(counter.text()).toBe('Count is 0')

    await counter.trigger('click')

    expect(counter.text()).toBe('Count is 1')
  })
})
