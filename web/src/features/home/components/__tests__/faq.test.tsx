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
import { afterEach, expect, it } from 'vitest'

import { STATUS_QUERY_KEY, type StatusData } from '@/lib/status-query'

import { HomeFAQ } from '../sections/faq'

let client: QueryClient

afterEach(() => {
  cleanup()
  client.clear()
})

async function renderFAQ(status: StatusData): Promise<void> {
  client = new QueryClient({ defaultOptions: { queries: { enabled: false } } })
  client.setQueryData(STATUS_QUERY_KEY, status)
  const router = createRouter({
    routeTree: createRootRoute({ component: HomeFAQ }),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  })
  await router.load()
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
}

it('lets keyboard users expand and close a default question when no FAQ is configured', async () => {
  const user = userEvent.setup()
  await renderFAQ({ faq: [] })
  const question = await screen.findByRole('button', {
    name: 'Which models can I use?',
  })
  expect(question).toHaveAttribute('aria-expanded', 'false')
  question.focus()
  await user.keyboard('{Enter}')
  expect(question).toHaveAttribute('aria-expanded', 'true')
  expect(await screen.findByText(/Check the pricing page/)).toBeVisible()
  await user.keyboard(' ')
  expect(question).toHaveAttribute('aria-expanded', 'false')
})

it('shows configured questions and answers instead of defaults', async () => {
  const user = userEvent.setup()
  await renderFAQ({
    faq: [{ question: 'Where is support?', answer: 'Open **Help**.' }],
  })
  await user.click(
    await screen.findByRole('button', { name: 'Where is support?' })
  )
  expect(await screen.findByText('Help')).toBeVisible()
  expect(screen.queryByText('Which models can I use?')).not.toBeInTheDocument()
})

it('omits the whole section when FAQ is disabled', async () => {
  await renderFAQ({
    faq_enabled: false,
    faq: [{ question: 'Is this shown?', answer: 'No' }],
  })
  expect(screen.queryByRole('region', { name: 'FAQ' })).not.toBeInTheDocument()
})
