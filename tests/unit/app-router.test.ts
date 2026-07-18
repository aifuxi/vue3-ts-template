import { describe, expect, it } from 'vitest'
import { appRouter } from '../../src/router/app-router'

describe('app router', () => {
  it('provides the template routes', () => {
    const routes = appRouter.getRoutes()

    expect(routes).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'home', path: '/' }),
      expect.objectContaining({ name: 'about', path: '/about' }),
    ]))
  })
})
