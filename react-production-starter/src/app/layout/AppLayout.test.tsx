import { ThemeProvider } from '@mui/material'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createMemoryRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import { describe, expect, it } from 'vitest'
import { theme } from '../styles/theme'
import { routes } from '../router/routes'

function renderAt(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  render(
    <ThemeProvider theme={theme}>
      <RouterProvider router={router} />
    </ThemeProvider>,
  )
}

describe('navigation', () => {
  it('links to services, about us and contact us', async () => {
    renderAt('/')
    const nav = await screen.findByRole('navigation', { name: 'Main' })
    expect(nav.querySelector('a[href="/services"]')).toHaveTextContent(
      'Services',
    )
    expect(nav.querySelector('a[href="/about"]')).toHaveTextContent('About us')
    expect(nav.querySelector('a[href="/contact"]')).toHaveTextContent(
      'Contact us',
    )
  })

  it('opens the mobile menu and navigates to a page', async () => {
    renderAt('/')
    // jsdom ignores media queries, so the desktop-only hiding makes the
    // button inaccessible to role queries; look it up by label instead.
    await userEvent.click(await screen.findByLabelText('Open navigation menu'))
    const mobileNav = await screen.findByRole('navigation', { name: 'Mobile' })
    await userEvent.click(
      within(mobileNav).getByRole('link', { name: 'Contact us' }),
    )
    expect(
      await screen.findByRole('heading', { name: 'Contact us' }),
    ).toBeInTheDocument()
  })
})
