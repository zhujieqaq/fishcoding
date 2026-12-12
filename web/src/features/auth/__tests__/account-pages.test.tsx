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
  createRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, expect, it } from 'vitest'

import { STATUS_QUERY_KEY, type StatusData } from '@/lib/status-query'

import { SignIn } from '../sign-in'
import { SignUp } from '../sign-up'

let client: QueryClient

afterEach(() => {
  cleanup()
  client.clear()
  localStorage.clear()
})

async function renderAccountPage(
  path: '/sign-in' | '/sign-up',
  status: StatusData = {}
): Promise<void> {
  client = new QueryClient({
    defaultOptions: { queries: { enabled: false, retry: false } },
  })
  client.setQueryData(STATUS_QUERY_KEY, status)
  const root = createRootRoute()
  const auth = createRoute({ getParentRoute: () => root, id: '(auth)' })
  const login = createRoute({
    getParentRoute: () => auth,
    path: 'sign-in',
    component: SignIn,
  })
  const register = createRoute({
    getParentRoute: () => auth,
    path: 'sign-up',
    component: SignUp,
  })
  const router = createRouter({
    routeTree: root.addChildren([auth.addChildren([login, register])]),
    history: createMemoryHistory({ initialEntries: [path] }),
    defaultHashScrollIntoView: false,
  })
  await router.load()
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  await screen.findByRole('main')
}

it.each(['/sign-in', '/sign-up'] as const)(
  'centers a borderless form at %s with the brand outside the form',
  async (path) => {
    await renderAccountPage(path)
    const main = screen.getByRole('main')
    expect(main).toHaveClass(
      'mx-auto',
      'my-auto',
      'w-full',
      'max-w-[430px]',
      '[--radius:8px]'
    )
    expect(main.parentElement).toHaveClass('min-h-svh')
    expect(main.querySelector('[data-slot="card"]')).toBeNull()
    expect(within(main).getByRole('heading', { level: 1 })).toHaveClass(
      'text-start'
    )
    expect(main).toHaveAccessibleDescription(
      path === '/sign-in'
        ? 'Sign in to manage your API keys and models.'
        : 'Create your first API key and start using models.'
    )
    expect(
      within(screen.getByRole('banner')).getByRole('link', {
        name: 'Back to Home',
      })
    ).toHaveAttribute('href', '/')
    expect(main.querySelectorAll('form')).toHaveLength(1)
    expect(screen.getByRole('button', { name: 'Toggle theme' })).toBeVisible()
    expect(
      screen.getByRole('button', { name: 'Change language' })
    ).toBeVisible()
  }
)

it('keeps tab order, password masking, paste and the recovery link on sign-in', async () => {
  const user = userEvent.setup()
  await renderAccountPage('/sign-in')
  const username = screen.getByLabelText('Username or Email')
  expect(username).toHaveAttribute('autocomplete', 'username')
  await user.click(username)
  await user.tab()
  const password = screen.getByLabelText('Password')
  expect(password).toHaveFocus()
  expect(password).toHaveAttribute('autocomplete', 'current-password')
  expect(password).toHaveAttribute('type', 'password')
  await user.paste('demo input')
  expect(password).toHaveValue('demo input')
  await user.tab()
  expect(screen.getByRole('button', { name: 'Show password' })).toHaveFocus()
  await user.keyboard('{Enter}')
  expect(password).toHaveAttribute('type', 'text')
  await user.keyboard('{Enter}')
  expect(password).toHaveAttribute('type', 'password')
  await user.tab()
  expect(screen.getByRole('link', { name: 'Forgot password?' })).toHaveFocus()
  expect(
    screen.getByRole('link', { name: 'Forgot password?' })
  ).toHaveAttribute('href', '/forgot-password')
})

it('preserves navigation between the two centered forms', async () => {
  const user = userEvent.setup()
  await renderAccountPage('/sign-in')
  await user.click(screen.getByRole('link', { name: 'Sign up now' }))
  const main = await screen.findByRole('main', { name: 'Create an account' })
  expect(
    within(main).getByRole('link', { name: 'Sign in now' })
  ).toHaveAttribute('href', '/sign-in')
  expect(within(main).getByLabelText('Confirm password')).toHaveAttribute(
    'autocomplete',
    'new-password'
  )
})

it('shows only configured alternatives with no divider when password login and registration are off', async () => {
  await renderAccountPage('/sign-in', {
    password_login_enabled: false,
    github_oauth: true,
    register_enabled: false,
  })
  expect(
    screen.getByRole('button', { name: 'Continue with GitHub' })
  ).toBeVisible()
  expect(screen.queryByLabelText('Password')).not.toBeInTheDocument()
  expect(screen.queryByText('Or')).not.toBeInTheDocument()
  expect(
    screen.queryByRole('link', { name: 'Sign up now' })
  ).not.toBeInTheDocument()
})

it('keeps verification and consent controls accessible in the longer registration form', async () => {
  const user = userEvent.setup()
  await renderAccountPage('/sign-up', {
    email_verification: true,
    user_agreement_enabled: true,
    github_oauth: true,
  })
  expect(screen.getByLabelText('Verification code')).toHaveAttribute(
    'autocomplete',
    'one-time-code'
  )
  expect(screen.getByRole('button', { name: 'Send code' })).toBeDisabled()
  const submit = screen.getByRole('button', { name: 'Create account' })
  const provider = screen.getByRole('button', { name: 'Continue with GitHub' })
  expect(submit).toBeDisabled()
  expect(provider).toBeDisabled()
  await user.click(screen.getByRole('checkbox'))
  expect(submit).toBeEnabled()
  expect(provider).toBeEnabled()
})

it('groups configured login methods into a responsive row with short labels', async () => {
  await renderAccountPage('/sign-in', {
    passkey_login: true,
    github_oauth: true,
    linuxdo_oauth: true,
    oidc_enabled: true,
    oidc_display_name: 'ExampleIdentityProviderWithALongName',
  })
  const group = screen.getByRole('group', { name: 'Or continue with' })
  expect(group).toHaveClass(
    'grid',
    'grid-cols-[repeat(auto-fit,minmax(min(96px,100%),1fr))]'
  )
  expect(screen.getByText('Or')).toBeVisible()
  expect(within(group).getAllByRole('button')).toHaveLength(4)
  for (const label of [
    'Passkey',
    'GitHub',
    'ExampleIdentityProviderWithALongName',
    'LinuxDO',
  ]) {
    expect(within(group).getByText(label, { ignore: 'svg *' })).toBeVisible()
  }
  expect(
    within(group).getByRole('button', { name: 'Continue with GitHub' })
  ).toBeEnabled()
})

it('keeps recovery below the password and omits the separator without providers', async () => {
  await renderAccountPage('/sign-in')
  expect(screen.getByRole('link', { name: 'Forgot password?' })).toHaveClass(
    'justify-self-end'
  )
  expect(screen.queryByText('Or')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: 'Sign in' })).toHaveClass('sm:h-9')
})
