import { render, screen } from '@testing-library/react'
import { createMemoryRouter, type RouteObject } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it, vi } from 'vitest'
import { RouteError } from '../../shared/ui'
import { routes } from './routes'

function renderAt(path: string, routeList: RouteObject[] = routes) {
  const router = createMemoryRouter(routeList, { initialEntries: [path] })
  render(<RouterProvider router={router} />)
}

describe('routes', () => {
  it('shows the home page', async () => {
    renderAt('/')
    expect(
      await screen.findByRole('heading', {
        name: "Welcome to Nick's SpeakerBox",
      }),
    ).toBeInTheDocument()
  })

  it("sends the Doctor's Voice button to the services page", async () => {
    renderAt('/')
    const heading = await screen.findByRole('heading', {
      name: "The Doctor's Voice",
    })
    const button = heading
      .closest('section')!
      .querySelector('a[href="/services"]')
    expect(button).toHaveTextContent('Explore our services')
  })

  it('shows the detail page for a service', async () => {
    renderAt('/services/the-doctors-content')
    expect(
      await screen.findByRole('heading', { name: "The Doctor's Content" }),
    ).toBeInTheDocument()
  })

  it('shows a not found message for an unknown service', async () => {
    renderAt('/services/unknown-service')
    expect(
      await screen.findByRole('heading', { name: 'Service not found' }),
    ).toBeInTheDocument()
  })

  it('shows a not found page for unknown paths', async () => {
    renderAt('/does-not-exist')
    expect(
      await screen.findByRole('heading', { name: 'Page not found' }),
    ).toBeInTheDocument()
  })

  it('shows a fallback when a page throws', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})

    function Broken(): never {
      throw new Error('boom')
    }
    renderAt('/', [{ path: '/', Component: Broken, ErrorBoundary: RouteError }])

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Something went wrong',
    )
    log.mockRestore()
  })
})
