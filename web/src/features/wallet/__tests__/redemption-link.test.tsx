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
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { ComponentProps } from 'react'
import { afterEach, expect, it, vi } from 'vitest'

import { RechargeFormCard } from '../components/recharge-form-card'
import type { TopupInfo } from '../types'

afterEach(cleanup)

const shop = 'https://shop.example.com/codes?plan=basic'
const topupInfo: TopupInfo = {
  enable_online_topup: false,
  enable_stripe_topup: false,
  pay_methods: [],
  min_topup: 1,
  stripe_min_topup: 1,
  amount_options: [],
  discount: {},
}

function renderWallet(
  overrides: Partial<ComponentProps<typeof RechargeFormCard>> = {}
): void {
  render(
    <RechargeFormCard
      topupInfo={topupInfo}
      topupLink={shop}
      presetAmounts={[]}
      selectedPreset={null}
      topupAmount={1}
      paymentAmount={1}
      calculating={false}
      paymentLoading={null}
      redemptionCode=''
      redeeming={false}
      onSelectPreset={vi.fn()}
      onTopupAmountChange={vi.fn()}
      onPaymentMethodSelect={vi.fn()}
      onRedemptionCodeChange={vi.fn()}
      onRedeem={vi.fn()}
      {...overrides}
    />
  )
}

it('puts a full-width mobile purchase link before the code input instead of the unavailable payment notice', async () => {
  const user = userEvent.setup()
  renderWallet()
  const buy = screen.getByRole('link', { name: 'Buy a redemption code' })
  expect(buy).toHaveClass('w-full', 'sm:w-auto')
  expect(
    screen.getByText(
      'After purchase, return here and enter your code to add funds.'
    )
  ).toBeVisible()
  expect(buy).toHaveAttribute('href', shop)
  expect(buy).toHaveAttribute('target', '_blank')
  expect(buy).toHaveAttribute('rel', 'noopener noreferrer')
  expect(
    screen.queryByText(/Online topup is not enabled/)
  ).not.toBeInTheDocument()
  await user.tab()
  expect(buy).toHaveFocus()
  await user.tab()
  expect(screen.getByRole('textbox', { name: 'Redemption Code' })).toHaveFocus()
})

it.each([undefined, '  ', 'data:text/plain,invalid'])(
  'keeps manual redemption and fallback guidance without a usable shop URL (%s)',
  async (topupLink) => {
    const user = userEvent.setup()
    const onRedeem = vi.fn()
    renderWallet({ topupLink, redemptionCode: 'sample-code', onRedeem })
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(screen.getByText(/Online topup is not enabled/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Redeem' }))
    expect(onRedeem).toHaveBeenCalledOnce()
  }
)

it('hides purchase and redemption when the administrator disables codes', () => {
  renderWallet({ topupInfo: { ...topupInfo, enable_redemption: false } })
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.queryByRole('textbox')).not.toBeInTheDocument()
  expect(screen.getByText(/Redemption codes are disabled/)).toBeVisible()
})

it('keeps both online top-up and the shop available while a redemption is pending', () => {
  renderWallet({
    topupInfo: { ...topupInfo, enable_online_topup: true },
    redeeming: true,
  })
  expect(screen.getByPlaceholderText('Minimum 1')).toBeVisible()
  expect(
    screen.getByRole('link', { name: 'Buy a redemption code' })
  ).toBeVisible()
  expect(screen.getByRole('button', { name: 'Redeem' })).toBeDisabled()
})
