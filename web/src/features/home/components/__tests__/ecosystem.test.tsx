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
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { expect, it } from 'vitest'

import { Ecosystem } from '../sections/ecosystem'

it('exposes only one list of models even when the visual strip loops', () => {
  render(<Ecosystem />)
  expect(screen.getAllByRole('list')).toHaveLength(1)
  expect(screen.getByRole('list')).toHaveTextContent('OpenAI')
})

it('lets keyboard users pause and resume the model strip without losing focus', async () => {
  const user = userEvent.setup()
  render(<Ecosystem />)
  const pause = screen.getByRole('button', { name: 'Pause scrolling' })
  pause.focus()
  await user.keyboard('{Enter}')
  expect(screen.getByRole('button', { name: 'Resume scrolling' })).toHaveFocus()
  await user.keyboard(' ')
  expect(screen.getByRole('button', { name: 'Pause scrolling' })).toHaveFocus()
})
