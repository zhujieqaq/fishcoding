/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'

import { STATUS_QUERY_KEY, type StatusData } from '@/lib/status-query'

import { Hero } from '../sections/hero'

let client: QueryClient

beforeEach(() => {
  localStorage.clear()
  client = new QueryClient({
    defaultOptions: { queries: { enabled: false, retry: false } },
  })
})

afterEach(() => {
  cleanup()
  client.clear()
  localStorage.clear()
  vi.restoreAllMocks()
})

async function renderHero(
  status: StatusData,
  authenticated = false
): Promise<void> {
  client.setQueryData(STATUS_QUERY_KEY, status)
  const router = createRouter({
    routeTree: createRootRoute({
      component: () => <Hero isAuthenticated={authenticated} />,
    }),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  await screen.findByRole('heading', { level: 1 })
}

it('copies the configured API address without changing its path or trailing slash', async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, 'writeText')
  const url = 'https://gateway.example.com/proxy/v1/'
  await renderHero({ server_address: `  ${url}  ` })

  expect(screen.getByText(url)).toBeVisible()
  await user.click(screen.getByRole('button', { name: `Copy API URL: ${url}` }))

  expect(writeText).toHaveBeenCalledWith(url)
  expect(await screen.findByRole('button', { name: 'Copied' })).toBeVisible()
})

it('uses the current origin when the API address is blank and supports keyboard copying', async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, 'writeText')
  await renderHero({ server_address: '  ' })
  const copyButton = screen.getByRole('button', {
    name: `Copy API URL: ${window.location.origin}`,
  })

  copyButton.focus()
  await user.keyboard('{Enter}')

  expect(writeText).toHaveBeenCalledWith(window.location.origin)
  expect(await screen.findByRole('button', { name: 'Copied' })).toHaveFocus()
})

it('retains the complete text and copy value for a long configured address', async () => {
  const user = userEvent.setup()
  const writeText = vi.spyOn(navigator.clipboard, 'writeText')
  const url =
    'https://gateway.example.com/organization/regional-routing/team-development/openai-compatible/v1/'
  await renderHero({ server_address: url })

  expect(screen.getByText(url)).toBeVisible()
  await user.click(screen.getByRole('button', { name: `Copy API URL: ${url}` }))
  expect(writeText).toHaveBeenCalledWith(url)
})

it('keeps registration and pricing links available for visitors', async () => {
  await renderHero({})

  expect(screen.getByRole('link', { name: 'Get Started' })).toHaveAttribute(
    'href',
    '/sign-up'
  )
  expect(screen.getByRole('link', { name: 'View Pricing' })).toHaveAttribute(
    'href',
    '/pricing'
  )
  expect(
    screen.queryByRole('link', { name: 'Go to Dashboard' })
  ).not.toBeInTheDocument()
})

it('links authenticated users to the existing dashboard instead of registration', async () => {
  await renderHero({}, true)

  expect(screen.getByRole('link', { name: 'Go to Dashboard' })).toHaveAttribute(
    'href',
    '/dashboard'
  )
  expect(
    screen.queryByRole('link', { name: 'Get Started' })
  ).not.toBeInTheDocument()
})

it('preserves the configured external documentation link', async () => {
  await renderHero({ docs_link: 'https://docs.example.com/start' })

  const docs = screen.getByRole('link', { name: 'Docs' })
  expect(docs).toHaveAttribute('href', 'https://docs.example.com/start')
  expect(docs).toHaveAttribute('target', '_blank')
  expect(docs).toHaveAttribute('rel', 'noopener noreferrer')
})

it('preserves internal documentation routing without opening a new window', async () => {
  await renderHero({ docs_link: '/about' })

  const docs = screen.getByRole('link', { name: 'Docs' })
  expect(docs).toHaveAttribute('href', '/about')
  expect(docs).not.toHaveAttribute('target')
})

it('keeps decorative samples out of the reading order while exposing the configured endpoint', async () => {
  await renderHero({ server_address: 'https://example.org/api' })
  expect(screen.getByRole('heading', { level: 1 })).toHaveAccessibleName(
    'One API for leading AI models'
  )
  expect(screen.queryByRole('list')).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', {
      name: 'Copy API URL: https://example.org/api',
    })
  ).toBeVisible()
})
